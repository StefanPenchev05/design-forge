![DesignForge — Think like a designer. Build like an architect.](docs/brand/banner.png)

# DesignForge

*Where creative intelligence meets engineering.*

DesignForge is an intelligent multi-agent design and frontend engineering skill for Codex. Give it a user task and a codebase. For a rejected form submission, it traces the caller that lost the draft. For an open-ended redesign, it can have a researcher examine relevant precedents and a design director challenge them before the lead writes code. Decisions about layout, components and state ownership stay tied to the same user task.

## Install in Codex

After accepting your repository invitation, authenticate Git with your GitHub account. Clone the release with `git clone --branch v1.0.0 --single-branch https://github.com/StefanPenchev05/design-forge.git`. From the **target application’s repository root**, set the source checkout path and choose a fresh destination. The archive copies only the tracked portable package, including its notices. Git, tar and a shell are sufficient. No application dependencies are needed for skill discovery.

```sh
checkout="/absolute/path/to/DesignForge-checkout"
destination=".agents/skills/design-forge"
( set -eu
  test ! -e "$destination"
  archive=$(mktemp)
  trap 'rm -f "$archive"' EXIT
  git -C "$checkout" archive v1.0.0:skills/design-forge > "$archive"
  mkdir -p "$destination"
  tar -xf "$archive" -C "$destination"
)
```

For a personal installation across projects, set `destination="$HOME/.agents/skills/design-forge"` and run the same copy block. Choose one scope for this version. Open Codex in the target application and type `$design-forge` followed by your task. If you have an earlier installation, update project instructions that invoke `$ui-architect`. An approved project context note can move from `.ui-architect/context.md` to `.design-forge/context.md` after checking its references against the current project. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills) · [Installation exercise](docs/release/installation.md)

## How the team works

| Mode | When DesignForge uses it | What the lead does |
| --- | --- | --- |
| **Preserve** | A known pattern, fixed visual target or scoped defect | Trace the affected caller and a working sibling. Change the owner of the defect and verify both paths. |
| **Default** | A defined screen or short flow | Read the matching recipe, reuse the foundation and open an implementation reference only for an unresolved decision. |
| **Explore** | Substantial uncertainty about audience, structure or direction | Clarify requirements that change the outcome. The researcher gathers evidence and the director compares alternatives, checks transfer limits and selects a direction. |

```mermaid
flowchart TD
    Requirements[Developer requirements] --> Lead[Lead agent]
    Lead -->|Explore| Research[Design researcher]
    Research --> Director[Design director]
    Director --> Contract[Shared design contract]
    Lead -->|Default| Contract
    Contract --> Select[Component and architecture selection]
    Select --> Build[Implementation]
    Lead -->|Preserve · settled caller fix| Build
    Build --> Check[Functional and rendered verification]
```

The lead owns scope, integration and verification. Research and direction can run as distinct agent sessions when the host permits delegation. Otherwise the lead performs both roles and identifies the self-review. The design contract records the consequential choice, its trade-off and a way to check it. [Team workflow](skills/design-forge/references/design-team.md) · [Context management](skills/design-forge/references/efficiency.md)

## Try a task

| Deliverable | Example invocation |
| --- | --- |
| Component correction | Use $design-forge to preserve the typed recording title after a rejected save. Check the original caller and the batch editor. |
| New screen | Use $design-forge to add a searchable stock list to the print desk. Keep paper names and weights paired on a phone. |
| New application | Use $design-forge to build a seed library. Gardeners compare varieties and reserve a packet. Keep the reservation recoverable when stock changes. |
| Creative redesign | Use $design-forge to redesign this print exhibition. Compare two ways a first-time visitor could identify the shifted ink. Use the supplied proofs and credit lines. |
| React architecture | Use $design-forge to locate ownership of dispatch selection, server data and assignment rules before adding a bulk assignment flow. |
| Visual and UX review | Use $design-forge to review the declined-transfer state at phone and desktop widths. Report what happened, the probable impact and how to verify the correction. |

## What ships in the skill

**Design and implementation.** Modular prompts cover discovery, components, screens, flows and review. For a live design question, the researcher can consult Apple HIG, Material Design, Fluent, Carbon, GOV.UK, HCI research or Nielsen’s usability heuristics. The director weighs what transfers to this product. Optional installed specialists can inspect an authorized Figma file, diagnose a browser interaction or prepare an illustration. [Recipes](skills/design-forge/references/prompt-recipes.md) · [Professional knowledge](skills/design-forge/references/design-knowledge/README.md) · [External skills and ownership](skills/design-forge/references/design-knowledge/external-skills.md)

**Sixteen implementation profiles.** Component selection begins with the existing foundation, lockfile, required behavior and ownership of the source. These profiles load selectively. A native element or an existing project component may already meet the requirement. [Selection policy](skills/design-forge/references/library-selection.md) · [Individual profiles](skills/design-forge/references/libraries/README.md)

| Role | Profiles |
| --- | --- |
| Source-owned components and headless interactions | shadcn/ui, Base UI, Radix Primitives, React Aria Components |
| Styled foundations | Mantine, Material UI, Ant Design, Chakra UI, HeroUI |
| Tables, operational data and charts | TanStack Table, AG Grid, MUI X, Recharts |
| Motion and expressive registry components | Motion, Magic UI, Aceternity UI |

**React architecture.** Follow a user action through its route, state owner, domain rule and service boundary. DDD-inspired boundaries, Redux Toolkit and RTK Query become relevant when the workflow earns them. The dispatch fixture exercises a shared assignment rule, local selection and server-owned board data. [Architecture guide](skills/design-forge/references/architecture/README.md) · [Dispatch fixture](skills/design-forge/assets/fixtures/service-dispatch/README.md)

**Working examples.** The starter contains a booking desk, sign-in and recovery, a field note and a shared recording-title field. To explore them, run `npm ci` and `npm run dev -- --open /examples/` inside `skills/design-forge/assets/starter` using its declared Node engine. [Starter](skills/design-forge/assets/starter/) · [Verification commands](CONTRIBUTING.md)

## Evidence and limits

The nine development phases ran under the former name **ui-architect**. The final Part 9 comparison used the final Part 8 skill on the same briefs. Total input includes cached tokens and, for the exhibition, both design agents. Each row represents one first delivery per revision. [Full matched results](evals/design-knowledge/matched/results.md)

| Task | Part 8 → final Part 9 input | Observed outcome |
| --- | ---: | --- |
| Caller repair | 72,734 → 73,018 (+0.4%) | Both preserved the rejected value and sibling draft. |
| Stock screen | 133,167 → 100,777 (−24.3%) | Both passed the functional gates, including search and empty-state recovery. |
| Creative exhibition | 635,787 → 428,390 (−32.6%) | Both rendered at three widths. Both failed lint on an unsupported ARIA label. |

<img src="evals/design-knowledge/matched/supplemental/C-9-final/320-two-pulls.png" width="235" alt="At 320 CSS pixels, the final exhibition presents both arch proofs and their captions side by side.">

On the phone, the final exhibition kept both proofs visible at about 126 CSS pixels each. The control stacked 256-pixel proofs, leaving more detail in each image. The captures document that trade-off. Visitor comprehension and preference were not measured. [Control capture](evals/design-knowledge/matched/supplemental/C-8/320-two-pulls.png) · [Rendered observations](evals/design-knowledge/matched/results.md)

Independent decision sessions met 19 of 20 rubric judgments in each of two five-case rounds. The operations proposal identified a custody block but omitted the clerk’s next action. Historical maintained examples passed 35 Chromium and eight boundary or unit tests. Static checks also verified package metadata, references and clean copies. Browser permissions and delegation vary by host. These observations leave assistive-technology coverage, full accessibility conformance, relative tool quality and general token savings unresolved. [Decision results](evals/design-knowledge/decisions/results.md) · [Historical release review](evals/design-knowledge/README.md) · [Rebrand verification](docs/release/verification.md)

## Contributing and license

The portable skill lives in `skills/design-forge/`. Maintainer tools live in `scripts/`, release material in `docs/release/`, and historical experiments in `evals/`. Historical documents retain their original paths and commit identities. For historical links into the former package, browse the frozen checkout. [Part 9 checkpoint](https://github.com/StefanPenchev05/design-forge/tree/861cfe7) · [Contribution guide](CONTRIBUTING.md)

Original work is available under MIT. Dependencies, fonts, images and external reference material retain their applicable terms. The first private release is **v1.0.0**. [License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [Release notes and publication checklist](docs/release/v1.0.0.md)
