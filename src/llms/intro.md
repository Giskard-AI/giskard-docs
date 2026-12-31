<!--
Introductions of the llms.txt files, written for AI agents. Edit them here.
The page lists under them are generated from the docs pages: do not add them.
The text before the first marker opens /llms.txt; the two others open
/hub/llms.txt and /oss/llms.txt.
-->
# Giskard Documentation

> Giskard is an AI testing and evaluation platform. This is the official documentation site for Giskard products.

## For LLMs

- **Agent skill discovery index:** https://docs.giskard.ai/.well-known/agent-skills/index.json
- **Full content in a single file:** https://docs.giskard.ai/llms-full.txt
- **Giskard Hub pages:** https://docs.giskard.ai/hub/llms.txt
- **Open-source pages:** https://docs.giskard.ai/oss/llms.txt
- Every documentation page is also available as raw Markdown by appending `.md` to any URL. All page links point directly to the Markdown version.

## About Giskard

Giskard provides tools for testing, evaluating, and red-teaming LLM-based applications. The company offers an enterprise platform (Giskard Hub) and an open-source Python library (Giskard Checks) for AI quality assurance.

- Website: https://giskard.ai
- Documentation: https://docs.giskard.ai
- GitHub: https://github.com/Giskard-AI/giskard-oss
- Discord: https://discord.com/invite/ABvfpbu69R

## Products

### Giskard Hub
Enterprise platform for testing, evaluating, and red teaming agentic applications. It complements the open-source library and goes further on every axis. Its scans detect more vulnerabilities and business failures than the open-source scan, and continuous red teaming runs them on a schedule with alerting. Teams share projects, datasets, and evaluation dashboards under role-based access. Business users create and annotate tests in a web UI without code, while developers automate the same work through the SDK. It also adds synthetic test generation from knowledge bases, tool-calling tests, evaluation comparison and scheduling, SSO, 2FA, audit trails, and SOC 2 compliance. Test datasets import from the open-source library, so teams start local and scale up.

### Giskard OSS
Open-source Python library (the `giskard` package, Apache-2.0) for testing, evaluating, and red teaming agentic applications, such as LLM-based chatbots, RAGs, and classification systems. It has two parts, Checks and Scan.

Checks is pytest-native behavioral testing. A scenario is one test case sent to the agent. A check is a rule its reply must satisfy, written in Python or in natural language and graded by an LLM judge. Checks pass or fail, so a suite can gate a pull request like unit tests. The target under test is any async callable, from any framework. Judged checks call your own LLM provider with your keys.

Scan, installed through the `scan` extra, is red teaming. `vulnerability_scan()` probes an agent with generated adversarial inputs and returns a re-runnable suite for regression testing. `third_party_scan()` runs garak or deepteam against the same agent.

Install with `pip install "giskard[scan,openai]"` (Python 3.12+). Swap `openai` for `google`, `anthropic`, `azure`, or `litellm`. Use the library for tests that run in CI. Use the Hub for a UI, shared datasets, more powerful checks and scanners, and continuous red teaming and evaluation.

### Giskard Research
Open research on AI safety and security, including the Phare multilingual benchmark, RealHarm incident dataset, and RealPerformance functional issues dataset.

<!-- hub -->

# Giskard Hub Documentation

> Enterprise platform for testing, evaluating, and red teaming agentic applications. It complements the open-source library and goes further on every axis. Its scans detect more vulnerabilities and business failures than the open-source scan, and continuous red teaming runs them on a schedule with alerting. Teams share projects, datasets, and evaluation dashboards under role-based access. Business users create and annotate tests in a web UI without code, while developers automate the same work through the SDK. It also adds synthetic test generation from knowledge bases, tool-calling tests, evaluation comparison and scheduling, SSO, 2FA, audit trails, and SOC 2 compliance. Test datasets import from the open-source library, so teams start local and scale up.

Typical entry points:

- Hub Introduction: https://docs.giskard.ai/hub.md
- Hub SDK Quickstart: https://docs.giskard.ai/hub/sdk/quickstart.md
- Open Source vs Hub: https://docs.giskard.ai/start/comparison.md

<!-- oss -->

# Giskard Open Source Documentation

> Open-source Python library (the `giskard` package, Apache-2.0) for testing, evaluating, and red teaming agentic applications, such as LLM-based chatbots, RAGs, and classification systems. It has two parts, Checks and Scan.

Checks is pytest-native behavioral testing. A scenario is one test case sent to the agent. A check is a rule its reply must satisfy, written in Python or in natural language and graded by an LLM judge. Checks pass or fail, so a suite can gate a pull request like unit tests. The target under test is any async callable, from any framework. Judged checks call your own LLM provider with your keys.

Scan, installed through the `scan` extra, is red teaming. `vulnerability_scan()` probes an agent with generated adversarial inputs and returns a re-runnable suite for regression testing. `third_party_scan()` runs garak or deepteam against the same agent.

Install with `pip install "giskard[scan,openai]"` (Python 3.12+). Swap `openai` for `google`, `anthropic`, `azure`, or `litellm`. Use the library for tests that run in CI. Use the Hub for a UI, shared datasets, more powerful checks and scanners, and continuous red teaming and evaluation.

Typical entry points:

- Install & Configure: https://docs.giskard.ai/oss/checks/installation.md
- Quickstart: https://docs.giskard.ai/oss/checks/quickstart.md
- Write Your First Test: https://docs.giskard.ai/oss/checks/tutorials/your-first-test.md
- Run Tests with pytest: https://docs.giskard.ai/oss/checks/how-to/run-in-pytest.md
- Scan for Vulnerabilities: https://docs.giskard.ai/oss/solutions/scan-vulnerabilities.md
