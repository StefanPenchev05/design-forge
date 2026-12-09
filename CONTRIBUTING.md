# Contributing to DesignForge

Start with the user task and an observable result. A useful bug report gives the affected caller, installed versions, the expected behavior and a small reproduction. For a design change, name the product constraint and the action or comparison the proposed direction makes possible. Use fictional fixtures for public reports.

## Where to work

| Location | Responsibility |
| --- | --- |
| `skills/design-forge/SKILL.md` | Discovery metadata, mode selection and lead responsibilities |
| `skills/design-forge/references/` | Selectively loaded design, library and engineering guidance |
| `skills/design-forge/assets/` | Installable starter and four independently locked examples |
| `scripts/` | Current validation, clean package and historical verification |
| `evals/` | Frozen briefs, receipts, screenshots, manifests and replay tools |
| `docs/brand/` and `docs/release/` | Approved identity, installation observations and release review |

Keep operational instructions and their links inside the package. Inspect the nearest caller, component API and lockfile before proposing a change. Retain the single skill entry point and the framework and package manager of the affected example. Cite third-party facts, identify the license of contributed assets, and keep notices with any reused material. PRs should say which checks ran, what failed and which conclusions require human review. [Maintainer instructions](AGENTS.md) · [Attribution](THIRD_PARTY_NOTICES.md)

## Run the checks

Use a checkout with the full Git history, Python 3.12+ with PyYAML, Git, Node and npm matching the example manifests, and Playwright's matching Chromium. The copied-app checks install the locked dependencies and browser when necessary. The current-package and history scripts exercise committed Git trees, so checkpoint the intended changes locally first. Run from the repository root.

```sh
python3 scripts/validate-repository.py
python3.12 -B scripts/check-package.py
python3.12 -B scripts/verify-history.py
git diff --check
git diff --cached --check
```

For a starter change, also run the normal application entry points from `skills/design-forge/assets/starter`:

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Inspect the affected task at narrow, medium and wide widths. Include keyboard, focus, wrapping, real assets and relevant empty, pending or error states. Report viewport, interaction and result. Keep any observed preference tied to its human reviewer and brief. [Visual review](skills/design-forge/references/visual-review.md)

## Preserve experiments

Historical manifests identify the Git tree, package name and inputs the original sessions saw. Replay them in their recorded checkout. For a new observation, add a separate record with its source revision, exact inputs and limitations. Retain first deliveries, including failed gates. Keep private user data, credentials and third-party instruction bodies out of new records. [History verification](docs/release/verification.md) · [Release audit](docs/release/audit.md)
