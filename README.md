# ui-architect

A Codex skill for designing, building and reviewing web interfaces. It helps Codex carry a primary task from the project's existing design system through a working implementation and a rendered review. For a new, unbranded product it includes a minimal SaaS preset.

The maintained package is [skills/ui-architect/](skills/ui-architect/). Start with [SKILL.md](skills/ui-architect/SKILL.md). Its [references](skills/ui-architect/references/) cover design decisions, component patterns, Tailwind 3 and 4, and visual review. Its optional [starter](skills/ui-architect/assets/starter/) is a small working example.

## Install in an application repository

From the target repository's root, substitute the path to this checkout and run the following commands.

```sh
mkdir -p .agents/skills/ui-architect
rsync -a --exclude=node_modules --exclude=dist --exclude=test-results --exclude=playwright-report \
  /path/to/this-checkout/skills/ui-architect/ .agents/skills/ui-architect/
```

This copies the skill, its relative references, the starter sources and the lockfile. Use a fresh target directory for an initial install. You can also symlink the entire skill directory when developing locally. Codex discovers repository skills under `.agents/skills` from the working directory up to the repository root. Start a Codex session in the target repository and invoke the skill by name. [Official Codex discovery guidance](https://learn.chatgpt.com/docs/build-skills)

For example, start a new interface with this prompt.

```text
Use $ui-architect to build a responsive arrivals dashboard for the front desk. Staff need to find a guest and check them in.
```

For an existing application, anchor the change to a representative page.

```text
Use $ui-architect to improve our account settings form. Preserve the design language of the profile page and verify validation, keyboard use and the narrow layout.
```

You can add “For web interface work, use $ui-architect and follow the existing product design system” to your application's existing instructions. The root [AGENTS.md](AGENTS.md) here guides maintenance of this skill repository.

## Run the reference app

The Alder House arrival board uses React, TypeScript, Vite, Tailwind 4, local components with shadcn conventions, Radix Dialog, Lucide and self-hosted Inter. The data is a bundled local fixture for 8 December 2026. Filter by guest, booking ID, room or status, open details and check in a guest. The current page holds changes in memory. Refresh restores the starting records.

Use npm with the included lockfile. The manifest specifies the Node engine and npm version. Run these commands from this checkout.

```sh
cd skills/ui-architect/assets/starter
npm ci
npm run dev
```

Open the local address printed by Vite. To use the starter for a new app, copy its sources, configuration, tests and lockfile to an empty application directory before installing dependencies. Adapt existing applications in place.

## Verify

Run the package checker from the repository root.

```sh
python3 scripts/validate-repository.py
```

The checker needs Python 3 and PyYAML. If needed, install PyYAML in a virtual environment with `python -m pip install PyYAML`. It copies the skill to a temporary repository-style installation, parses the frontmatter, checks packaged resources, symlinks and local Markdown links, and checks repository documentation links.

Run the following checks from the starter directory.

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

The Playwright suite serves a production build on loopback. Set `PLAYWRIGHT_TEST_PORT` to an available port to run copies concurrently. The suite checks keyboard check-in and focus return, derived totals, filter recovery, loading and retry, empty records, theme switching, font loading, and viewport bounds. [Rendered review procedure](skills/ui-architect/references/visual-review.md)

The [evaluation rubric](evals/rubric.md) pairs four [briefs](evals/briefs/) with a repeatable comparison procedure. See the [v1 verification and comparison record](evals/results/v1.md) for actual observations and remaining gaps.

## Scope

The skill can guide work in existing stacks. The executable starter exercises React with Tailwind 4. Tailwind 3 is covered by configuration guidance. Browser automation covers Chromium. When a project lacks browser access, run its available checks and record visual review as pending. Human visual preference requires human review.

The [investigation](lovable-ui-systems-investigation.md) and [implementation plan](ui-architect-implementation-plan.md) supply project history. The starter follows the current [Vite](https://vite.dev/guide/), [Tailwind](https://tailwindcss.com/docs/installation/using-vite), [shadcn](https://ui.shadcn.com/docs/installation/vite) and [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) integration guides.
