# giskard-docs: deploy and bot wiring (ENG-2303)

Facts only, no recommendations. Gathered 2026-12-09 against `origin/main` @ `c162acdd`. Repo: Giskard-AI/giskard-docs (public, default branch `main`, homepage https://docs.giskard.ai). `~/work/giskard-docs` was used as the clone.

## 1. Build and deploy

- **Host: Cloudflare Workers** (Astro + `@astrojs/cloudflare`, `wrangler.jsonc`, `name: giskard-docs`). Source: `wrangler.jsonc`, `package.json`.
- **Trigger: Cloudflare Workers Builds (Git integration), not GitHub Actions.** README.md:101: "Deployed automatically via Cloudflare Workers Builds on push to `main`. Preview builds run for pull requests."
- Evidence it is live: the check-run `Workers Builds: giskard-docs` (app `cloudflare-workers-and-pages`) is present on the `main` HEAD commit.
- **Which branch is production is NOT in the repo.** The production branch is a setting in the Cloudflare dashboard (Workers Builds). Only the README claim (`main`) and the check-run existence are verifiable from GitHub; the dashboard setting, preview-branch rules and build command still need to be read there (needs Cloudflare access).
- No `.github/workflows` file deploys. The only workflows are `ci.yml` ("Full CI") and `zizmor.yml`. No Vercel/Netlify/Mintlify config files exist. GitHub Pages: no Pages site (`/pages` returns 404). A `github-pages` environment still exists (branch policy `main`, `docs`, `docs-v2`) plus the dynamic `pages-build-deployment` workflow, both legacy leftovers.
- Preview/staging: PR preview builds via Workers Builds (README). No named staging environment found.
- Webhooks: none (`/hooks` is empty).
- GitHub "deployments" API only lists the `docs-deploy` environment (created by CI jobs on PR branches, e.g. `renovate/*`, feature branches); this is the CI `doc_tests` job's environment for secrets, not a real deploy.

## 2. GitHub Actions (CI, not deploy)

`.github/workflows/ci.yml` ("Full CI"): triggers `push` on `main` and `dev`, plus every `pull_request`.
- Jobs: `python_snippets`, `docs_build` ("Build docs"), `doc_tests` (env `docs-deploy`), `docs_release`.
- `docs_release` runs only when `github.ref == 'refs/heads/main'` on push, in env `docs-release`. It commits regenerated notebook outputs straight to `main` with a GitHub App token (`RELEASE_APP_ID` / `RELEASE_APP_PRIVATE_KEY`), message "chore: update notebook outputs and regenerate mdx [skip ci]". This is why the `main` HEAD commit is a bot commit.
- `OVERWRITE_NB` is `1` only when `github.ref == 'refs/heads/main'` (ci.yml:168). Artifact upload step also gated on `refs/heads/main`.
- `docs-release` environment deployment-branch policy: custom, single branch `main`.
- `.github/workflows/zizmor.yml` triggers on push to `[main, dev]` + PRs.
- **`dev` does not exist on origin today** (`git/matching-refs/heads/dev` empty; branch API 404). The `dev` triggers are dormant.

## 3. Hard-coded `main` references (excluding content/lockfiles/baselines)

| Location | What |
|---|---|
| `.github/workflows/ci.yml:6-7` | push branches `main`, `dev` |
| `.github/workflows/ci.yml:96, 168, 171, 175-ish` | comments + `OVERWRITE_NB` ternary + artifact upload `if` on `refs/heads/main` |
| `.github/workflows/ci.yml` `docs_release` `if:` | `github.ref == 'refs/heads/main'` |
| `.github/workflows/zizmor.yml:5` | push branches `[main, dev]` |
| GitHub env `docs-release` | deployment branch policy = `main` |
| GitHub env `github-pages` | policy = `main`, `docs`, `docs-v2` (legacy) |
| `README.md:84, 101` | notebook overwrite only on push to `main`; deploy on push to `main` |
| `scripts/convert-notebooks.mjs:215` | Colab link `.../blob/main/<path>` baked into generated MDX (user-facing URLs) |
| `.claude/skills/refresh-oss-docs/SKILL.md:26` | "rebase on `main`" |
| `.claude/agents/doc-refresh-verifier.md:45` | "CI refreshes outputs on merge to main" |
| `.claude/skills/refresh-oss-docs/SKILL.md:3,17`, `.cursor/agents/api-reference-generator.md:13`, `scripts/snapshot-api.py:16` | `main` here means the **giskard-oss** repo ref, not this repo |
| `.cursor/skills/diataxis-documentation/**`, `.claude/skills/.../references/diataxis-how-to-guides.md` | generic example text, unrelated |
| Ruleset conditions (below) | `~DEFAULT_BRANCH` and `refs/heads/main` |

No hard-coded `main` in `renovate.json`, `wrangler.jsonc`, `package.json`, `Makefile`. `.github/CODEOWNERS`: `* @Giskard-AI/r-d`.

## 4. Rulesets and protection (read-only API)

Classic branch protection: none (404 on `main`). `main` shows `protected: true` via rulesets. Four active rulesets:

1. **Main basic protection** (org, id 14371341): targets `~DEFAULT_BRANCH` + `refs/heads/main`. Rules: deletion, non-fast-forward, required linear history, PR required (1 approval, code-owner review, squash/rebase only), required check `GitGuardian Security Checks`. No bypass actors.
2. **Repo CI & merge rules** (repo, id 11227305): target `~DEFAULT_BRANCH`. Required check `Build docs` (integration 15368 = GitHub Actions), PR required (1 approval, code-owner review, dismiss stale reviews, last-push approval; merge/squash/rebase), code scanning tool `zizmor` (all alerts). Bypass: OrganizationAdmin (pull_request mode), repository role 5 (pull_request), Integration 3190946 (always).
3. **zizmor Gate** (org, id 27136532): target `~DEFAULT_BRANCH`. Required workflow `.github/workflows/zizmor-scan.yml` @ v2.4.0 from repo id 1156965581.
4. **Release tags** (org, id 26904495): `refs/tags/v*`, blocks update and deletion.

Facts that matter for a default-branch switch:
- Rulesets 1-3 use `~DEFAULT_BRANCH`, so they follow whichever branch is default. Ruleset 1 additionally hard-names `main`, so `main` keeps protection even if it stops being default.
- Making `dev` default would move rulesets 2 and 3 (and the `~DEFAULT_BRANCH` half of 1) to `dev`, and `main` would then only keep ruleset 1 (no `Build docs` check, no zizmor gate, no code-scanning rule).
- The `docs_release` job pushes directly to `main` using a GitHub App token. Ruleset 1 has no bypass actors and requires PRs, yet pushes succeed on `main` (latest bot commit is HEAD), so the App appears to be exempted by some path I could not see (ruleset 2 lists Integration 3190946 as always-bypass, which does not cover ruleset 1 on its face). Unresolved; confirm which App id 3190946 is and how the push passes ruleset 1.
- `Build docs` required check is tied to the `docs_build` job name in `ci.yml`.

## 5. Bots and chores: base branch and config location

| Pattern | Who / what | Base branch | Where configured |
|---|---|---|---|
| `renovate/*` (`npm-deps`, `github-actions-deps`, `pypi-*-vulnerability`, `pep621-deps`, `lock-file-maintenance`) | Renovate app | `main` | `renovate.json` extends `github>Giskard-AI/.github` (`default.json`). No `baseBranches` in either file, so Renovate targets the repo **default branch** implicitly. Schedule `* 0-6 * * 1` Europe/Paris, 7-day release age, grouped one PR per manager. |
| `dependabot/*` | Dependabot (security updates + version updates seen) | `main` | `.github/dependabot.yml` was deleted (PR 298, "delete-dependabot-yaml"), yet dependabot PRs still appear (e.g. #317, Dec 6) and workflows "Dependabot Updates"/"Dependency Graph" are active. Targets default branch; no file to edit. |
| `chore/bump-agent-skills-*` | Human-opened (henchaves) bump of `hub-agent-setup` / `giskard-to-collibra` skills | `main` (PRs 292, 311) | Not automated in this repo; no workflow, config or script mentions it. Created manually or by an external tool/agent. Branch name has no base wired anywhere. |
| `chore/bump-giskard-*` | Human (David Berenstein) | `main` (only PR #192, closed) | Same: no automation in repo. |
| `bot/lab-docs-*` | Authored under kevinmessiaen; latest commit on one by "pi agent (GLM 5.2)" | `main` (PRs 270-273, all still open) | Not defined in this repo. Produced by an external agent pipeline (the "lab"); its base-branch config lives outside this repo and was not found. |
| `claude/*`, `cursor/*` | Claude/Cursor agent sessions | `main` | Tool-side config, not in repo. |
| `docs-refresh-oss-*` | `/refresh-oss-docs` skill | `main` (#150) | `.claude/skills/refresh-oss-docs/SKILL.md` (rebase on `main` at :26). |
| Stacked feature PRs | Humans | Another feature branch (e.g. 247 to `chore/hub-v3-1-0`, 220-226 to `feature/eng-1682-...`, 320 to `chore/giskard-quiet`) | Per-PR choice. |

Of the last 100 PRs, all bot/Renovate/Dependabot/agent PRs target `main`; only human stacked PRs target other branches.

## 6. Open items (need access outside this repo)

- Cloudflare dashboard: production branch, preview-branch control, build command.
- Giskard-AI org settings: identity of GitHub App 3190946 and how `docs_release` passes ruleset 1.
- Source of `bot/lab-docs-*` and the skill-bump PRs (where their base branch is set).
- Whether the Renovate/Dependabot Github apps have any org-level base-branch override (none visible).
