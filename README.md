# Giskard Docs (Starlight)

Documentation site built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), deployed to Cloudflare Workers at `docs.giskard.ai`.

## Requirements

- Node.js 22.12+ (CI uses Node.js 24)
- [pnpm](https://pnpm.io/) (auto-managed via the `packageManager` field in `package.json`; enable with `corepack enable`)
- Python 3 + `black` (optional, only needed for `pnpm run format`)

## Commands

| Command                | Description                                                           |
| :--------------------- | :-------------------------------------------------------------------- |
| `pnpm install`         | Install dependencies                                                  |
| `pnpm dev`             | Start local dev server at `localhost:4321` (converts notebooks first) |
| `pnpm build`           | Format, convert notebooks, and build production site to `dist/`       |
| `pnpm build:ci`        | Convert notebooks and build without formatting (use this in CI)       |
| `pnpm preview`         | Preview the production build locally                                  |
| `pnpm format`          | Run Prettier + black on all `.md`/`.mdx` files                        |
| `pnpm format:prose`    | Run Prettier only                                                     |
| `pnpm format:code`     | Run black on Python code blocks only                                  |

## Project structure

```
├── public/               # Static assets (fonts, favicon, og image)
├── scripts/
│   ├── convert-notebooks.mjs   # Converts .ipynb -> .mdx at build time
│   └── format-code-blocks.mjs  # Formats Python blocks with black
├── src/
│   ├── assets/           # Images and logos
│   ├── components/       # Starlight component overrides
│   ├── content/
│   │   └── docs/
│   │       ├── start/    # Overview pages (comparison, trial, glossary)
│   │       ├── hub/      # Hub documentation (new tree)
│   │       ├── hub/ui/   # Legacy Hub UI pages, to be moved into the new tree
│   │       ├── hub/sdk/  # Legacy Hub SDK pages, to be moved into the new tree
│   │       └── oss/      # Open Source (Checks) documentation
│   └── styles/custom.css # Global CSS overrides
├── astro.config.mjs      # Astro + Starlight configuration
└── package.json
```

## Adding content

- **Markdown/MDX pages**: drop `.md` or `.mdx` files into `src/content/docs/`. The URL mirrors the file path.
- **Jupyter notebooks**: add `.ipynb` files alongside other content. Running `pnpm dev` or `pnpm build:ci` converts them to `.mdx` automatically. The generated `.mdx` files are git-ignored — do not commit them.
- **Sidebar ordering**: controlled by `_meta.yaml` files in each content directory (via `starlight-auto-sidebar`).

## Notebook conventions

- First cell must be a `raw` cell starting with `---` (YAML frontmatter).
- Include a `description:` field in the frontmatter (build will warn if missing).
- Cells whose first line is `# colab-only` are excluded from the rendered docs.
- Generated `.mdx` files are written next to their `.ipynb` source and are git-ignored.

## Testing notebooks

Notebook tests are run with [nbmake](https://github.com/treebeardtech/nbmake) via pytest. Tests require an `OPENAI_API_KEY` in the environment (notebooks that need no key are listed in `NO_API_NOTEBOOKS` in `tests/test_docs_nb.py`).

| Command | Description |
| :--- | :--- |
| `make test-docs-nb` | Run all notebooks and write fresh outputs back into `.ipynb` files (default) |
| `make test-docs-nb-readonly` | Run notebooks without overwriting outputs (`OVERWRITE_NB=0`) |
| `make regen-mdx` | Regenerate `.mdx` files from `.ipynb` notebooks (run after updating outputs) |

**Output overwrite behaviour** — by default (`OVERWRITE_NB` unset or `1`) each notebook's outputs are written back into the `.ipynb` file after a successful run. Pass `OVERWRITE_NB=0` to run in read-only mode without touching the source files.

**Typical workflow for updating a notebook:**

```bash
# 1. Edit the .ipynb file
# 2. Run tests — outputs are refreshed automatically
make test-docs-nb

# 3. Regenerate the .mdx files from the updated notebooks
make regen-mdx

# 4. Commit both the .ipynb and any hand-written .mdx changes
#    (generated .mdx files in oss/checks/ are git-ignored — CI regenerates them)
```

On CI, output overwrite and `.mdx` regeneration only happen on pushes to `main`. Pull-request runs execute notebooks in read-only mode (`OVERWRITE_NB=0`).

## Updating the skill discovery index

The catalog at `public/.well-known/agent-skills/index.json` and its archives are generated from a published commit of [giskard-skills](https://github.com/Giskard-AI/giskard-skills). After installing the Node dependencies, refresh them from a local checkout:

```bash
node scripts/sync-agent-skills.mjs ../giskard-skills <published-commit-or-tag>
node scripts/sync-agent-skills.mjs ../giskard-skills <published-commit-or-tag> --check
```

The command discovers every committed `SKILL.md`, reads its current name and description, bundles each skill with its supporting files and license, and recalculates the SHA-256 digests. Fixed archive timestamps make repeated runs reproducible. It does not fetch, commit, or push. Use a commit that is available upstream; uncommitted skill edits are not included. If a skill is removed or renamed, remove its obsolete archive when reviewing the generated changes.

When adding a skill, also update `src/content/docs/oss/agent-skills.mdx` and any relevant setup guides. The Markdown page endpoints and `llms-full.txt` and `llms.txt` files are generated from those pages. The `llms.txt` introductions, including the link to the discovery index, are written in `src/llms/intro.md`.

## Deployment

Deployed automatically via Cloudflare Workers Builds on push to `main`. Preview builds run for pull requests.
