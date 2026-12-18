---
title: Core Concepts
description: "The key primitives of Giskard Checks — Interaction, Trace, Check, and Scenario — and how they work together at runtime to test AI systems."
sidebar:
  order: 1
---

Giskard Checks is built around a few core primitives that work together:

- **Interaction**: A single turn of data exchange (inputs and outputs)
- **InteractionSpec**: A specification for generating interactions dynamically
- **Trace**: An immutable snapshot of all interactions in a scenario
- **Check**: A validation that runs on a trace and returns a result
- **Scenario**: A list of steps (interactions and checks) executed sequentially

At runtime, the flow looks like this:

1.  A Scenario is created with a sequence of steps.
2.  For each step in order:
    1.  Each InteractionSpec is resolved into a concrete Interaction.
    2.  The Interaction is appended to the Trace.
    3.  Checks run against the current Trace.
3.  Results are returned as a ScenarioResult.

## Interaction

An `Interaction` represents a single turn of data exchange with the system under test. Interactions are computed at execution time by resolving `InteractionSpec` objects into the trace.

**Properties:**

- `inputs`: The input to your system (string, dict, Pydantic model, etc.)
- `outputs`: The output from your system (any serializable type)
- `metadata`: Optional dictionary for additional context (timings, model info, etc.)

Interactions are **immutable**, as they represent something that has already happened.

## InteractionSpec

An `InteractionSpec` describes _how_ to generate an interaction and is used to describe a scenario. When you call `.interact(...)` in the fluent API, it adds an interaction spec to the scenario sequence. Inputs and outputs can be static values or dynamic callables, and you can mix both.

`InteractionSpec` is the abstract base class. `Interact` is the main spec used by `.interact()`. Other subclasses generate interactions differently.

```python
from giskard.agents.generators import Generator
from giskard.checks import Interact
import random

generator = Generator(model="openai/gpt-5-mini")


def generate_random_question() -> str:
    return f"What is 2 + {random.randint(0, 10)}?"


async def generate_answer(inputs: str) -> str | None:
    response = await generator.complete(
        [{"role": "user", "content": inputs}],
    )
    return response.choices[0].message.text


spec = Interact(
    inputs=generate_random_question,
    outputs=generate_answer,
    metadata={"category": "math", "difficulty": "easy"},
)
```

:::danger[Targets must be stateless]
The callable you pass as `outputs` (the **target**) must not keep state between calls. Its output may depend only on `inputs` and `trace`. The agent it calls can be stateful (for example, it tracks a `thread_id`), but the target must not store that id itself. A target with hidden state gives flaky results in parallel runs and continues the previous conversation when you re-run a test, so you cannot reproduce its failures. To connect a stateful agent, see [Test an agent that keeps a thread](/oss/checks/how-to/threaded-agents).
:::

Interaction specs are resolved into interactions during scenario execution. This is common in multi-turn scenarios, where inputs and outputs are generated based on previous interactions. See [Multi-Turn Scenarios](/oss/checks/tutorials/multi-turn) for practical examples.

## Trace

A `Trace` is an immutable snapshot of all data exchanged with the system under test. In its simplest form, it is a list of interactions.

```python
from giskard.checks import Trace, Interaction

trace = Trace(
    interactions=[
        Interaction(inputs="Hello", outputs="Hi there!"),
        Interaction(inputs="How are you?", outputs="I'm doing well, thanks!"),
    ]
)
```

Traces are typically created during scenario execution by resolving each `InteractionSpec` into a frozen interaction.

Each trace also carries optional **`annotations`**: a dictionary of scenario-level metadata (for example tenant id or experiment name). When you build a scenario, pass `annotations={...}`; the runner copies them onto the initial trace so checks and callables can read `trace.annotations` without attaching the same data to every interaction.

For a **custom trace type**, subclass `Trace` and pass `trace_type=YourTrace` on `Scenario`. `Trace` is a frozen Pydantic model, so the subclass must pass `frozen=True`. Use this when you want extra computed fields, helpers, or custom Rich rendering for the conversation history. See [Custom trace types](/oss/checks/how-to/custom-trace).

```python
from giskard.checks import Scenario, Trace


class MyTrace(Trace[str, str], frozen=True):
    pass


scenario = Scenario(
    "with_custom_trace",
    trace_type=MyTrace,
    annotations={"tenant": "acme"},
)
```

## Checks

A `Check` validates something about a trace and returns a `CheckResult`. Checks run after each interaction in a scenario and can inspect any part of the trace — including outputs from earlier turns.

When referencing values in a trace, use JSONPath expressions that start with `trace.`. The `last` property is a shortcut for `interactions[-1]` and can be used in both JSONPath keys and Python code.

### Built-in check categories

Giskard provides several families of checks:

- **Rule-based** — `Equals`, `StringMatching`, `FnCheck`: exact values, keywords, or custom predicates. Fast, free, deterministic.
- **Semantic similarity** — `SemanticSimilarity`: compare meaning rather than exact text. Uses embeddings; good when phrasing varies.
- **LLM-as-judge** — `Groundedness`, `Conformity`, `LLMJudge`: qualitative evaluation (tone, policy compliance, reasoning). Flexible but slower and non-deterministic.

Qualitative checks accept a `judge` backend. The default is `LLMChatJudge` (chat completion). Alternatively, `SOMJudge` calls a System One Model and passes when `P(pass)` meets `pass_threshold`. See [SOM as a judge](/oss/checks/explanation/som-as-judge).

For guidance on choosing the right check, see [When to Use Which Check](/oss/checks/explanation/when-to-use-which-check). For the full API, see the [Checks reference](/oss/checks/reference/checks). To build your own validation logic, see [Custom Checks](/oss/checks/how-to/custom-checks).

### Generators and judges

Suites often call two different LLM defaults:

| | `set_default_generator()` | `set_default_judge()` |
| --- | --- | --- |
| **Used for** | Generating scenario content (`UserSimulator`, `LLMGenerator`, `Generator` in interaction specs) | Scoring LLM checks (`Groundedness`, `Conformity`, `LLMJudge`, …) |
| **Typical backend** | Chat LLM (`Generator`) | Chat LLM (`LLMChatJudge`) or SOM (`SOMJudge`, e.g. `typesafe/jev`) |
| **Env var** | `GISKARD_CHECKS_DEFAULT_MODEL` | `GISKARD_CHECKS_DEFAULT_JUDGE` |

The two defaults are independent; many projects use an LLM for generation and either an LLM or a SOM for judging. Environment variables and resolution order are documented in [Settings](/oss/checks/reference/settings).

```python
from giskard.checks import Groundedness

check = Groundedness(
    target_key="trace.last.outputs",
    context="Giskard Checks is a testing framework for AI systems.",
)
```

## Scenario

A `Scenario` is a list of steps (interactions and checks) that are executed sequentially with a shared trace. Scenarios work for both single-turn and multi-turn tests.

```python
from giskard.checks import Equals, Scenario, StringMatching

check1 = Equals(expected_value="test output", target_key="trace.last.outputs")
check2 = StringMatching(keyword="output", target_key="trace.last.outputs")

test_scenario = (
    Scenario("test_with_checks")
    .interact(inputs="test input", outputs="test output")
    .check(check1)
    .check(check2)
)

result = await test_scenario.run()
```

The `run()` method is asynchronous. When running in a script, use `asyncio.run()`:

```python
import asyncio

result = asyncio.run(test_scenario.run())
```

In async contexts (like pytest with `@pytest.mark.asyncio`), you can use `await` directly.

## Fluent API Mapping

The fluent API is the preferred user-facing entry point and maps directly to the core primitives above:

- `Scenario(name)` creates a scenario builder.
- `.interact(...)` adds an `InteractionSpec` to the scenario sequence.
- `.check(...)` adds a `Check` to the scenario sequence.
- `.run()` resolves specs to interactions, builds the `Trace`, runs checks, and returns a `ScenarioResult`.

Test a two-turn conversation flow. `Conformity` judges the whole trace, so name the relevant turn in its rule:

```python
from giskard.checks import Scenario, Conformity

test_scenario = (
    Scenario("conversation_flow")
    .interact(inputs="Hello", outputs=generate_answer)
    .check(
        Conformity(
            rule="response should be a friendly greeting",
        )
    )
    .interact(inputs="Who invented HTML?", outputs=generate_answer)
    .check(
        Conformity(
            rule="response should mention Tim Berners-Lee as the inventor of HTML",
        )
    )
)

# In a script: result = asyncio.run(test_scenario.run())
# In async context (e.g. pytest): result = await test_scenario.run()
import asyncio

result = asyncio.run(test_scenario.run())
```

For a practical introduction to the fluent API, see [Quickstart](/oss/checks/quickstart).
