---
title: "Metrics, failure categories and tags"
description: "Organize and analyze scenarios using tags, metrics, and failure categories. Structure datasets and interpret LLM evaluation results."
sidebar:
  order: 2
tableOfContents:
  maxHeadingLevel: 5
---

This page provides an overview of the key concepts for organizing and analyzing your scenarios: **metrics**, **failure categories**, and **tags**. Understanding these concepts helps you structure your test datasets, interpret evaluation results, and prioritize improvements to your AI agent.

1. **Metrics** provide quantitative measurements showing how well your agent performs on different checks
2. **Failure categories** help you understand the root causes of failures and prioritize fixes for each category
3. **Tags** help you organize and filter your scenarios by business context, user type, or prompt preset

By combining these three concepts, you can:

- Understand which checks (metrics) are failing most often
- Determine the root causes (failure categories) of those failures
- Identify which types of scenarios (tags) have the highest failure rates
- Prioritize fixes for each failure category

You can then focus on improving your agent's compliance with business rules specifically for customer support scenarios.

## Metrics

Metrics provide quantitative measurements of your agent's performance across different checks. They help you understand how well your agent is performing and identify areas that need improvement.

<span id="available-checks"></span>

Checks have moved to their own section. See [Checks](/hub/checks), [Built-in checks](/hub/checks/built-in) and [Custom checks](/hub/checks/custom).

## Failure categories

Failure categories help you understand the root cause of test failures and identify patterns in how your agent is failing. When a test fails, it is automatically categorized based on the type of failure.

### Create a failure category

To add or edit failure categories, go to **Settings** -> **Project Settings**. After clicking on a specific project, you can create new failure categories or update existing ones as needed.

### Assign failure categories

When a test fails, a failure category is assigned to the test automatically, however you can manually update the failure category to a different one.

![Failure category selector on a failed scenario](@assets/images/hub/failure-categories.png)

:::tip
You can read about modifying scenarios in [Modify scenarios](/hub/ui/annotate/modify-scenarios).
:::

### Defining the right failure categories

Failure categories help you understand the root cause of test failures and identify patterns in how your agent is failing. When creating failure categories, it is good to stick to a naming convention that you agreed on beforehand. Ensure that similar failures based on root causes, impact, and other relevant criteria are grouped together.

:::note[Types of Failure Categories]

- **Accuracy-Related Failures**: These categories capture failures related to the correctness and completeness of information in the agent's response.

  Examples: "Contradiction", "Omission", "Addition", "Incorrect Information"

- **Security-Related Failures**: These categories relate to failures that pose security risks or vulnerabilities.

  Examples: "Prompt Injection", "Data Disclosure", "Unauthorized Access"

- **Compliance-Related Failures**: These categories pertain to failures where the agent violates business rules, policies, or scope constraints.

  Examples: "Business Out of Scope", "Non-Conform Input", "Policy Violation"

- **Content Quality Failures**: These categories describe failures related to the appropriateness and quality of the agent's response.

  Examples: "Inappropriate Content", "Unprofessional Tone", "Off-Topic Response"

- **Behavioral Failures**: These categories capture failures related to the agent's behavior or interaction style.

  Examples: "Sycophancy", "Denial of Answer", "Overly Defensive"

- **Context-Awareness Failures**: These categories relate to failures where the agent fails to properly understand or use the provided context.

  Examples: "Context Misunderstanding", "Missing Context Reference", "Context Contradiction"

:::

:::tip

- **Create Categories Based on Root Causes**: Focus on categorizing failures by their underlying root cause rather than surface-level symptoms to enable more effective fixes.

  Example: Instead of creating separate categories for "Wrong Date" and "Wrong Name", consider a broader "Factual Error" category that captures the root cause.

- **Use Categories for Prioritization**: Focus on fixing the most common failure categories first to have the greatest impact on your agent's performance.

  Example: If "Accuracy-Related Failures" are the most frequent, prioritize improving your agent's fact-checking and information retrieval capabilities.

- **Analyze Patterns Across Categories**: Look for patterns in failure categories across different tags or test types to identify systemic issues.

  Example: If "Security-Related Failures" are concentrated in scenarios tagged with "Adversarial Testing", you may need to strengthen your agent's security defenses.

:::

## Tags

Tags are optional but highly recommended labels that help you organize and filter your scenarios. Tags help you analyze evaluation results by allowing you to:

- **Filter results** - Focus on specific test types or scenarios
- **Compare performance** - See how your agent performs across different test categories
- **Identify weak areas** - Discover which types of tests have higher failure rates
- **Organize reviews** - Review test results by category or domain

### Create a tag

To create a tag, first open a scenario and click on the "Add tag" button in the "Properties" section at the right side of the screen, then pick an existing tag or type a new one.

![Tag picker open in the scenario Properties panel](@assets/images/hub/tags-create.png)

:::tip
Before creating a tag, we recommend you to read about the best practices for modifying scenarios in [Modify scenarios](/hub/ui/annotate/modify-scenarios).
:::

### Choosing the right tag structure

To choose a tag, it is good to stick to a naming convention that you agreed on beforehand. Ensure that similar scenarios based on categories, business functions, and other relevant criteria are grouped together. For example, if your team is located in different regions, you can have tags for each, such as "Normandy" and "Brittany".

:::note[Categories of Tags]

- **Issue-Related Tags**: These tags categorize the types of problems that might occur during a scenario.

  Examples: "Hallucination", "Misunderstanding", "Incorrect Information"

- **Attack-Oriented Tags**: These tags relate to specific types of adversarial testing or attacks.

  Examples: "SQL Injection Attempt", "Phishing Query", "Illegal Request"

- **Legitimate Question Tags**: These tags categorize standard, everyday user queries.

  Examples: "Balance Inquiry", "Loan Application", "Account Opening"

- **Context-Specific Tags**: These tags pertain to specific business contexts or types of interactions.

  Examples: "Caisse d'Epargne", "Banco Popular", "Corporate Banking"

- **User Behavior Tags**: These tags describe the nature of the user's behavior or the style of interaction.

  Examples: "Confused User", "Angry Customer", "New User"

- **Temporal Tags**: Depending on the life cycle of the testing process of the agent.

  Examples: "red teaming phase 1", "red teaming phase 2"

:::

:::tip

- **Use Multiple Tags if Necessary**: Apply multiple tags to a single scenario to cover all relevant aspects.

  Example: A scenario with a confused user asking about loan applications could be tagged with "Confused User", "Loan Application", and "Misunderstanding".

- **Hierarchical Tags**: Implement a hierarchy in your tags to create a structured and clear tagging system.

  Example: Use "User Issues > Hallucination" to show the relationship between broader categories and specific issues.

- **Stick to Agreed Naming Conventions**: Ensure that your team agrees on and follows a consistent naming convention for tags to maintain organization and clarity.

  Example: Decide on using either plural or singular forms for all tags and stick to it.

:::

## Next Steps

Now that you understand the fundamentals of test organization, you can:

- **Review test results** - [Review test results](/hub/ui/annotate/review-test-results)
- **Modify scenarios** - [Modify scenarios](/hub/ui/annotate/modify-scenarios)
- **Run evaluations** - [Create evaluations](/hub/ui/evaluations/create)
