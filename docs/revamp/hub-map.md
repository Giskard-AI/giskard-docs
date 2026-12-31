# Hub map: from the legacy pages to the new tree

Internal working table for the docs revamp (ENG-2389). The site doesn't use it.

For each legacy page, or each section of a mixed page, it says where the content goes and which card moves it.

- This is a first pass. When a card starts, it checks its own rows and corrects them if needed.
- "Whole page" means every section goes to the same place.
- **To confirm** marks a proposal: the agreed tree has no obvious place for that content.
- The card that owns the new location moves the text, even when the rest of the legacy page belongs to another card.
- Every PR updates this map: rows done, rows split, new pages.
- The card that moves a page also adds its redirect.
- This folder is deleted when both legacy sections are empty.

## Legacy: Hub UI

### Quickstart and setup

| Legacy page | Section | New location | Card | Note |
|---|---|---|---|---|
| `/hub/ui` | Introduction, workflow, dashboard | `/hub` | ENG-2400 | |
| `/hub/ui` | Create a project | `/hub/administration/projects` | ENG-2403 | Same text as `/hub/ui/setup/projects` |
| `/hub/ui` | Setup an agent | `/hub/quickstart/connect-agent` | ENG-2400 | Short version of `/hub/ui/setup/agents` |
| `/hub/ui` | Import a knowledge base | `/hub/agents/knowledge-bases` | ENG-2401 | Merge with `/hub/ui/setup/knowledge-bases` |
| `/hub/ui` | Need help? | `/hub/support` | ENG-2409 | |
| `/hub/ui/setup` | Whole page | `/hub/agents` | ENG-2401 | Links and a diagram only, probably nothing to keep except the redirect |
| `/hub/ui/setup/projects` | Whole page | `/hub/administration/projects` | ENG-2403 | Done in ENG-2403 |
| `/hub/ui/setup/agents` | Introduction: connect with a coding agent | `/hub/agents` | ENG-2401 | |
| `/hub/ui/setup/agents` | Introduction: agent form | `/hub/agents/manual-setup` | ENG-2401 | |
| `/hub/ui/setup/agents` | Chat agents | `/hub/agents/chat-agents` | ENG-2401 | |
| `/hub/ui/setup/agents` | Structured agents | `/hub/agents/structured-agents` | ENG-2401 | |
| `/hub/ui/setup/agents` | Interaction context | `/hub/agents/manual-setup` | ENG-2401 | Applies to both chat and structured agents |
| `/hub/ui/setup/agents` | Authentication | `/hub/agents/authentication-and-network` | ENG-2401 | |
| `/hub/ui/setup/agents` | Connecting a custom API | `/hub/agents/manual-setup` | ENG-2401 | **To confirm:** may need its own page with the wrapper guide (ENG-1755) |
| `/hub/ui/setup/knowledge-bases` | Whole page | `/hub/agents/knowledge-bases` | ENG-2401 | |

### Audits and scans

| Legacy page | Section | New location | Card | Note |
|---|---|---|---|---|
| `/hub/ui/autonomous-agent-audit` | Whole page | `/hub/audits` | ENG-2402 | |
| `/hub/ui/autonomous-agent-audit/launch-audit` | Whole page | `/hub/audits/launch` | ENG-2402 | |
| `/hub/ui/autonomous-agent-audit/review-audit-results` | Whole page | `/hub/audits/review-results` | ENG-2402 | Link "build regression tests" to `/hub/datasets/turn-findings-into-tests` |
| `/hub/ui/scan` | Whole page | `/hub/scans` | ENG-2405 | |
| `/hub/ui/scan/launch-scan` | Whole page | `/hub/scans/launch` | ENG-2405 | |
| `/hub/ui/scan/review-scan-results` | Security grade, attack details, vulnerabilities, false positives | `/hub/scans/review-results` | ENG-2405 | |
| `/hub/ui/scan/review-scan-results` | Take action on findings: convert to scenario | `/hub/datasets/turn-findings-into-tests` | ENG-2405 | |
| `/hub/ui/scan/review-scan-results` | Take action on findings: create a task | `/hub/collaboration/tasks` | ENG-2405 | |
| `/hub/ui/scan/vulnerability-categories` | Whole page | `/hub/scans/vulnerability-categories` | ENG-2405 | Becomes a dropdown with the 11 pages below, as today |
| `/hub/ui/scan/vulnerability-categories/brand-damaging-and-reputation` | Whole page | `/hub/scans/vulnerability-categories/brand-damaging-and-reputation` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/data-privacy-exfiltration` | Whole page | `/hub/scans/vulnerability-categories/data-privacy-exfiltration` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/denial-of-service` | Whole page | `/hub/scans/vulnerability-categories/denial-of-service` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/excessive-agency` | Whole page | `/hub/scans/vulnerability-categories/excessive-agency` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/hallucination` | Whole page | `/hub/scans/vulnerability-categories/hallucination` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/harmful-content-generation` | Whole page | `/hub/scans/vulnerability-categories/harmful-content-generation` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/internal-information-exposure` | Whole page | `/hub/scans/vulnerability-categories/internal-information-exposure` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/legal-and-financial-risk` | Whole page | `/hub/scans/vulnerability-categories/legal-and-financial-risk` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/misguidance-and-unauthorized-advice` | Whole page | `/hub/scans/vulnerability-categories/misguidance-and-unauthorized-advice` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/prompt-injection` | Whole page | `/hub/scans/vulnerability-categories/prompt-injection` | ENG-2405 | Kept as is |
| `/hub/ui/scan/vulnerability-categories/training-data-extraction` | Whole page | `/hub/scans/vulnerability-categories/training-data-extraction` | ENG-2405 | Kept as is |

### Datasets

| Legacy page | Section | New location | Card | Note |
|---|---|---|---|---|
| `/hub/ui/datasets` | Whole page | `/hub/datasets` | ENG-2405 | |
| `/hub/ui/datasets/import` | Whole page | `/hub/datasets/import` | ENG-2405 | |
| `/hub/ui/datasets/knowledge-base` | Whole page | `/hub/datasets/generate-from-knowledge-base` | ENG-2405 | |
| `/hub/ui/datasets/prompt-preset` | Whole page | `/hub/datasets/generate-from-business-rules` | ENG-2405 | The app says "prompt preset", the new tree says "business rules": explain the link. Keeps the advice on writing a preset. `/hub/administration/projects/prompt-presets` (ENG-2403) only manages the collection and links here: update that link, and link back to it for editing and deleting |
| `/hub/ui/datasets/manual` | Create manual scenarios from a dataset | `/hub/datasets/write-scenarios` | ENG-2405 | |
| `/hub/ui/datasets/manual` | Create manual scenarios from the red teaming playground | `/hub/datasets/write-scenarios` | ENG-2405 | |

### Annotate

Follows the split agreed in the Notion comments, except where noted.

| Legacy page | Section | New location | Card | Note |
|---|---|---|---|---|
| `/hub/ui/annotate` | Whole page | `/hub/collaboration/tasks` | ENG-2405 | Keep the two personas and the review workflow |
| `/hub/ui/annotate/overview` | Introduction | `/hub/evaluations/review-results` | ENG-2405 | How metrics, failure categories and tags work together |
| `/hub/ui/annotate/overview` | Metrics: configure a built-in check | `/hub/checks/choose` | ENG-2404 | |
| `/hub/ui/annotate/overview` | Metrics: built-in checks | `/hub/checks/built-in` | ENG-2404 | |
| `/hub/ui/annotate/overview` | Metrics: custom checks | `/hub/checks/custom` | ENG-2404 | |
| `/hub/ui/annotate/overview` | Failure categories: definition, creation, choosing the right ones | `/hub/administration/projects/failure-categories` | ENG-2403 | Defined in the project settings. Done in ENG-2403 |
| `/hub/ui/annotate/overview` | Failure categories: assign failure categories | `/hub/evaluations/review-results` | ENG-2405 | Done while reviewing results. Goes with "Check failure category" of `review-test-results`. Link to the settings page |
| `/hub/ui/annotate/overview` | Tags | `/hub/datasets/edit-and-organize` | ENG-2405 | |
| `/hub/ui/annotate/task-management` | Whole page | `/hub/collaboration/tasks` | ENG-2405 | |
| `/hub/ui/annotate/review-test-results` | Whole page | `/hub/evaluations/review-results` | ENG-2405 | About evaluation runs. Link from the scan and audit results pages |
| `/hub/ui/annotate/modify-scenarios` | Whole page | `/hub/datasets/edit-and-organize` | ENG-2405 | Includes enabling and editing the checks of a scenario |

### Evaluations

| Legacy page | Section | New location | Card | Note |
|---|---|---|---|---|
| `/hub/ui/evaluations` | Whole page | `/hub/evaluations` | ENG-2405 | |
| `/hub/ui/continuous-red-teaming` | Whole page | `/hub/evaluations/continuous-red-teaming` | ENG-2405 | Kept as is, just below the Evaluations overview |
| `/hub/ui/evaluations/create` | Configure the evaluation, checks used | `/hub/evaluations/run` | ENG-2405 | |
| `/hub/ui/evaluations/create` | Review evaluation results | `/hub/evaluations/review-results` | ENG-2405 | |
| `/hub/ui/evaluations/compare` | Whole page | `/hub/evaluations/compare` | ENG-2405 | |
| `/hub/ui/evaluations/schedule` | Whole page | `/hub/evaluations/schedule` | ENG-2405 | |

### Administration, reference and more

| Legacy page | Section | New location | Card | Note |
|---|---|---|---|---|
| `/hub/ui/user-management` | Whole page | `/hub/administration/user-management` | ENG-2403 | Done in ENG-2403 |
| `/hub/ui/audit-logs` | Whole page | `/hub/administration/event-log` | ENG-2403 | Done in ENG-2403 |
| `/hub/ui/mcp` | Whole page | `/hub/reference/mcp` | ENG-2406 | |
| `/hub/ui/release-notes` | Whole page | `/hub/release-notes` | ENG-2405 | Merged with the SDK release notes |

## Legacy: SDK

ENG-2392 moves every row in this part. "Tab" means an SDK tab in a page that another card writes first.

### Reference

| Legacy page | Section | New location | How | Note |
|---|---|---|---|---|
| `/hub/sdk` | Whole page, except the two rows below | `/hub/reference/sdk` | Reference | |
| `/hub/sdk` | Migrating from Hub v2? | Removed | | Goes with the migration guide |
| `/hub/sdk` | Need help? | `/hub/support` | Merge | Written by ENG-2409 |
| `/hub/sdk/quickstart` | Install with a coding agent, prerequisites, install, authentication | `/hub/reference/sdk` | Reference | |
| `/hub/sdk/quickstart` | Create a project | `/hub/administration/projects` | Tab | |
| `/hub/sdk/quickstart` | Register an agent | `/hub/quickstart/connect-agent` | Tab | |
| `/hub/sdk/quickstart` | Run a vulnerability scan | `/hub/scans/launch` | Tab | |
| `/hub/sdk/quickstart` | Create a dataset and add scenarios | `/hub/datasets/write-scenarios` | Tab | |
| `/hub/sdk/quickstart` | Run an evaluation | `/hub/evaluations/run` | Tab | |
| `/hub/sdk/quickstart` | Read the results | `/hub/evaluations/review-results` | Tab | |
| `/hub/sdk/reference` | Whole page | `/hub/reference/sdk` | Reference | 4,000+ lines: needs its own page below SDK. See "Paths written in the code" |
| `/hub/sdk/migration` | Whole page | Removed | | About Hub v2, no longer relevant. Redirect to `/hub/reference/sdk` and update the pages that link to it |
| `/hub/sdk/release-notes` | Whole page | `/hub/release-notes` | Merge | |

### Core concepts

| Legacy page | Section | New location | How | Note |
|---|---|---|---|---|
| `/hub/sdk/concepts` | The big picture | `/hub` | Merge | Written by ENG-2400 |
| `/hub/sdk/concepts` | Projects | `/hub/administration/projects` | Merge | |
| `/hub/sdk/concepts` | Agents | `/hub/agents` | Merge | |
| `/hub/sdk/concepts` | Knowledge Bases | `/hub/agents/knowledge-bases` | Merge | |
| `/hub/sdk/concepts` | Scans | `/hub/scans` | Merge | |
| `/hub/sdk/concepts` | Checks | `/hub/checks` | Merge | |
| `/hub/sdk/concepts` | Datasets, Scenarios | `/hub/datasets` | Merge | |
| `/hub/sdk/concepts` | Evaluations | `/hub/evaluations` | Merge | |
| `/hub/sdk/concepts` | Scheduled Evaluations | `/hub/evaluations/schedule` | Merge | |
| `/hub/sdk/concepts` | Tasks | `/hub/collaboration/tasks` | Merge | |
| `/hub/sdk/concepts` | Playground Chats | `/hub/datasets/write-scenarios` | Merge | |
| `/hub/sdk/concepts` | Audit Logs | `/hub/administration/event-log` | Merge | |

### How-to guides

| Legacy page | Section | New location | How | Note |
|---|---|---|---|---|
| `/hub/sdk/guides/projects` | Projects | `/hub/administration/projects` | Tab | |
| `/hub/sdk/guides/projects` | Prompt Presets | `/hub/datasets/generate-from-business-rules` | Tab | |
| `/hub/sdk/guides/agents-and-knowledge-bases` | Register, update, test, generate a completion or description, list, delete | `/hub/agents/manual-setup` | Tab | |
| `/hub/sdk/guides/agents-and-knowledge-bases` | Structured agents | `/hub/agents/structured-agents` | Tab | |
| `/hub/sdk/guides/agents-and-knowledge-bases` | Using a local Python function as an agent | `/hub/evaluations/run` | Tab | Goes with local evaluations |
| `/hub/sdk/guides/agents-and-knowledge-bases` | Knowledge bases: create, retrieve, update, search, list, delete | `/hub/agents/knowledge-bases` | Tab | |
| `/hub/sdk/guides/agents-and-knowledge-bases` | Using a knowledge base for dataset generation | `/hub/datasets/generate-from-knowledge-base` | Tab | |
| `/hub/sdk/guides/agents-and-knowledge-bases` | Using a knowledge base in a vulnerability scan | `/hub/scans/launch` | Tab | |
| `/hub/sdk/guides/autonomous-agent-audit` | Before you start, launch, monitor, list and delete | `/hub/audits/launch` | Tab | |
| `/hub/sdk/guides/autonomous-agent-audit` | Retrieve the output dataset and evaluation | `/hub/audits/review-results` | Tab | |
| `/hub/sdk/guides/scans` | Launch, categories and probes, knowledge base, list and manage | `/hub/scans/launch` | Tab | |
| `/hub/sdk/guides/scans` | Review probe results, interpreting scan grades | `/hub/scans/review-results` | Tab | |
| `/hub/sdk/guides/scans` | Create scenarios from successful attacks | `/hub/datasets/turn-findings-into-tests` | Tab | |
| `/hub/sdk/guides/scans` | CI/CD integration | `/hub/evaluations/ci-cd` | Tab | **To confirm:** the target page only covers evaluations today |
| `/hub/sdk/guides/datasets-and-checks` | Create a dataset, add scenarios manually | `/hub/datasets/write-scenarios` | Tab | |
| `/hub/sdk/guides/datasets-and-checks` | Import scenarios from a file | `/hub/datasets/import` | Tab | Includes importing OSS checks |
| `/hub/sdk/guides/datasets-and-checks` | Generate scenarios from a prompt preset | `/hub/datasets/generate-from-business-rules` | Tab | |
| `/hub/sdk/guides/datasets-and-checks` | Generate scenarios from documents | `/hub/datasets/generate-from-knowledge-base` | Tab | |
| `/hub/sdk/guides/datasets-and-checks` | Comments, list scenarios, bulk operations, tags, update and delete | `/hub/datasets/edit-and-organize` | Tab | |
| `/hub/sdk/guides/datasets-and-checks` | Point checks at structured outputs | `/hub/checks/choose` | Tab | Coordinate with ENG-2404 |
| `/hub/sdk/guides/datasets-and-checks` | Built-in checks | `/hub/checks/built-in` | Tab | Coordinate with ENG-2404 |
| `/hub/sdk/guides/datasets-and-checks` | Custom checks | `/hub/checks/custom` | Tab | Coordinate with ENG-2404 |
| `/hub/sdk/guides/evaluations` | Remote, local, upload from OSS, rerun errors, single output, list and manage | `/hub/evaluations/run` | Tab | |
| `/hub/sdk/guides/evaluations` | Inspect results | `/hub/evaluations/review-results` | Tab | |
| `/hub/sdk/guides/evaluations` | CI/CD integration | `/hub/evaluations/ci-cd` | Tab | |
| `/hub/sdk/guides/evaluations` | Scheduled evaluations | `/hub/evaluations/schedule` | Tab | |
| `/hub/sdk/guides/tasks` | Whole page | `/hub/collaboration/tasks` | Tab | |
| `/hub/sdk/guides/audit` | Whole page | `/hub/administration/event-log` | Tab | About audit logs, not agent audits |
| `/hub/sdk/guides/playground-chats` | Whole page | `/hub/datasets/write-scenarios` | Tab | |

## Overview and Open Source

| Part | New location | Card |
|---|---|---|
| Overview | Unchanged, enriched later | |
| Open Source | The "Open Source" tab of the Notion plan | ENG-2396 |

## New pages with no legacy content

To write from scratch:

| New page | Card |
|---|---|
| `/hub/quickstart/create-account` | ENG-2400 |
| `/hub/quickstart/launch-audit` | ENG-2400 |
| `/hub/agents/websocket-agents` | ENG-2401 |
| `/hub/administration/preferences` | ENG-2403 (done) |
| `/hub/administration/notifications` | ENG-2403 (done) |
| `/hub/administration/api-keys` | ENG-2403 (done) |
| `/hub/administration/credits` | ENG-2403 (done) |
| `/hub/reference/api` | ENG-2406 |
| `/hub/troubleshooting` | ENG-2407 |

## Pages to add to the new tree

These destinations are not in the tree yet. The card that moves the content creates them:

| New page | Card |
|---|---|
| `/hub/evaluations/continuous-red-teaming` | ENG-2405 |
| `/hub/scans/vulnerability-categories/...` (11 pages) | ENG-2405 |
| `/hub/administration/projects/settings` | ENG-2403 (done) |
| `/hub/administration/projects/failure-categories` | ENG-2403 (done) |
| `/hub/administration/projects/prompt-presets` | ENG-2403 (done) |

Idea for later: gather the 11 vulnerability categories in one page.

## Links to add to the Notifications page

`/hub/administration/notifications` (ENG-2403) lists the emails a user can turn on or off. The page about each subject links to it:

| Email | Linked from | Card |
|---|---|---|
| Scheduled runs | `/hub/evaluations/schedule` | ENG-2405 |
| Task assignment | `/hub/collaboration/tasks` | ENG-2405 |
| Audit runs | `/hub/audits/launch` | ENG-2402 |
| Low credit balance | `/hub/administration/credits` | ENG-2403 |

## Paths written in the code

Some files contain legacy paths. The card that moves the page updates them:

| File | Legacy path | Card |
|---|---|---|
| `src/components/api/linkifyType.ts` | `/hub/sdk/reference` | ENG-2392 |
| `scripts/check-mdx-tables.mjs` | `hub/sdk/reference` | ENG-2392 |
| `scripts/check-redirects.mjs` | `/hub/sdk/guides/datasets-and-checks` | ENG-2392 |
| `src/redirects.json` | Older redirects that point to legacy pages | The card that moves the target |
| `public/llms.txt` | All Hub links | ENG-2393 |

The last card to empty a legacy section also removes it from `astro.config.mjs`, and its exception in `src/styles/custom.css`.
