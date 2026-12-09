# ui-architect

A Codex skill for designing, implementing and reviewing web interfaces. Start with the user's job, whether that means comparing arrivals, recovering access or reading a field note. The skill routes each request to the design decisions and checks it needs. [Skill entry point](skills/ui-architect/SKILL.md)

![Three screens from the bundled preview. Alder House uses an aligned arrivals table, Spool pairs a record sleeve with a sign-in form, and Common Ground opens a field note with a satellite photograph.](docs/preview.webp)

## Use it in Codex

Copy the complete package into the target repository. Run this from the target root, using a fresh destination and the path to this checkout.

```sh
mkdir -p .agents/skills/ui-architect
rsync -a --exclude=node_modules --exclude=dist --exclude=test-results --exclude=playwright-report \
  /path/to/this-checkout/skills/ui-architect/ .agents/skills/ui-architect/
```

Open Codex in the target repository and invoke the skill. For a standing project instruction, add “For web interface work, use $ui-architect and follow the existing product design system” to the project's existing instructions. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills)

| Request | Example prompt |
| --- | --- |
| Component | Use $ui-architect to build a labeled recording-title field for our capture and edit forms. Check errors, long titles and keyboard use in both. |
| Screen | Use $ui-architect to build a field note for amateur geographers. The reader should be able to identify an abandoned bend in the supplied river photograph. |
| Flow | Use $ui-architect to connect sign-in, recovery and return to the journal. Use the existing account adapter and preserve entries on a failed submission. |
| Existing product | Use $ui-architect to add a room-assignment filter to the arrivals list. Keep the existing totals, check-in behavior and keyboard focus rules. |
| Visual review | Use $ui-architect to compare our rendered article with the attached reference at phone and desktop widths. Report where headline measure, crop or reading order changes comprehension. |
| Creative direction | Use $ui-architect to design a distinctive seed-library explorer. Gardeners need to compare varieties and request a packet. Research relevant references, use a designer team if available, and choose a direction. Use your judgment; keep the existing stack. |

## Choose how much context the task needs

| Mode | How the skill works |
| --- | --- |
| **Preserve** | For a scoped fix or fidelity target, the lead traces the affected caller and a working sibling. A rejected form submission often needs a caller fix and a regression check. |
| **Default** | For a clear screen or short flow, read the matching recipe, then the one pattern or API section that can change the implementation. Follow the established foundation. |
| **Explore** | For a genuinely open product direction, research a focused question and have the director compare two or three alternatives before implementation. Keep the selected direction and verification targets in the design contract. |

In repeat projects, an optional `.ui-architect/context.md` can record design tokens, owners, source revisions and verification commands. The skill checks the relevant current source, manifest and lockfile before reusing a fact. Creating or maintaining a note requires project scope. Ordinary tasks work directly from the code. Resource budgets guide reads and handoffs. Actual limits depend on the host. [Efficient execution and example](skills/ui-architect/references/efficiency.md) · [Prompt recipes](skills/ui-architect/references/prompt-recipes.md) · [Design contract](skills/ui-architect/references/design-contract.md)

For a new foundation, a substantial missing behavior or a requested migration, compare only compatible strategies. For an installed component API, go to its implementation profile. Choose typography, imagery, density and navigation from the product brief. [Library selection](skills/ui-architect/references/library-selection.md) · [Library profiles](skills/ui-architect/references/libraries/README.md) · [Visual direction](skills/ui-architect/references/direction-and-assets.md)

## Use professional design knowledge where it changes a decision

A dense dispatch queue and a public claim form ask different things of their users. A dispatcher may need owner, severity and age visible together to compare faults. An applicant recovering from an upload failure needs to know which document arrived, what to correct and how to resume. The lead can open one relevant section on Apple’s design principles, Material, Fluent, Carbon, GOV.UK, HCI, design methods or Nielsen’s heuristics. The index distinguishes experimental findings, professional precedents, expert advice and applicable web requirements. [Design knowledge index](skills/ui-architect/references/design-knowledge/README.md)

In Preserve, follow a settled correction directly to its caller. In Default, consult a principle for a specific unresolved decision. In Explore, the researcher can bring the director a source, its task and a limit on transferring it. The director can reopen the evidence, reject an analogy or weigh competing principles. Only the choice that affects the product, its trade-off and a way to check it enter the design contract. [Research guidance](skills/ui-architect/references/design-research.md) · [Director prompts](skills/ui-architect/references/designer-prompts.md)

| Example invocation | What to expect |
| --- | --- |
| Use $ui-architect to review a rejected delivery-date change. Can the customer get back to the original slot with the basket intact? | A finding tied to the failed operation, its observed state, probable impact and a recovery check. |
| Use $ui-architect to compare two layouts for the night dispatch desk. Keep fault IDs, custody and age available for keyboard comparison. | A decision about which facts must stay visible and which can wait, grounded in the operator’s task. |
| Use $ui-architect to prepare a picture-desk brief for the attached article. Use our installed imagegen guidance for the two crop sizes. Deliver the brief only. | A bounded asset handoff. The article, chosen direction and implementation stay with their existing owners. |

Optional specialist work needs an installed, trusted capability and appropriate access to the requested input. On the evaluated host, the browser specialist exercised a real error and recovery, imagegen contributed to a prompt-only commission, and Figma exposed inspection tools but had no supplied design file. A missing specialist leaves the native workflow available. [External skill routing](skills/ui-architect/references/design-knowledge/external-skills.md) · [Capabilities, provenance and terms](evals/design-knowledge/interop/README.md)

## Choose React architecture from the task

For a new React app or a workflow crossing features, trace one user action through its route, state owner, service or storage boundary and resulting feedback. Follow the existing project's structure. For a new multi-feature app, start with features and add a domain rule or adapter when the workflow earns it. The lead records this choice in the shared design contract. The [architecture references](skills/ui-architect/references/architecture/README.md) cover module structure, DDD, client and server state, Redux Toolkit, forms, tests and runtime cost.

The [East Yard dispatch fixture](skills/ui-architect/assets/fixtures/service-dispatch/README.md) assigns selected maintenance orders to a crew. The Redux slice owns the worklist IDs, RTK Query owns the board, and the same pure rule checks a proposed run in the screen and at the local service. Its README includes clean installation, lint, import boundaries, tests, production build and keyboard verification.

## Explore a direction with a designer team

For a new product, an ambiguous brief or a requested creative redesign, the skill asks only questions whose answers would materially change the result. It explores two or three directions that differ in structure, hierarchy or interaction as well as visual character. Small, well-specified corrections stay proportionate. [Creative discovery and developer questions](skills/ui-architect/references/creative-discovery.md)

When the host supplies delegation tools, the lead dispatches a **design researcher** to gather a small set of relevant references, then a separate **design director** to challenge the evidence, compare alternatives and select a direction. The lead can inspect the app while research runs; the director's research-based decision waits for the packet. Role prompts and handoff rules ship inside the skill package. [Team workflow](skills/ui-architect/references/design-team.md) · [Research evidence](skills/ui-architect/references/design-research.md) · [Role prompts](skills/ui-architect/references/designer-prompts.md)

The selected direction extends the existing design contract and supplies behaviour requirements to component selection. Colour, typography and information structure remain product decisions. The creative module does not choose libraries. Research and agent agreement do not establish human preference; the implemented direction still needs rendered inspection and task-relevant checks.

Delegation, web access and visual inspection depend on the host. The skill does not enable them. If delegation is unavailable, it performs the stages sequentially and reports self-review. If only source text is available, it reports documented research rather than a visual inspection.

The [bounded workflow exercises](evals/creative-team/README.md) retain a fresh designer-team direction and a clarification-only brief. They cover observed prompt behaviour; rendered quality and human preference remain unverified.

## Open the examples

From this checkout, use the starter's Node engine and npm lockfile. The same commands work in the copied package's `assets/starter` directory.

```sh
cd skills/ui-architect/assets/starter
npm ci
npm run dev -- --open /examples/
```

The example index lives at `/examples/` on the local Vite address. Each example also supports direct entry.

| Route | What to try |
| --- | --- |
| `/` | **Alder House**. Search and filter seven bookings, open a guest with the keyboard, check them in and inspect the derived counts. Switch between light and dark. Refresh restores the fixture. |
| `/examples/account` and `/examples/recovery` | **Spool**. Use a sample email and the password `side-a` to open a fictional listening journal. Try a wrong password, then recover access. The deterministic local adapter receives a yes/no decision. Entered credentials stay in the mounted form. Recovery sends no email. |
| `/examples/field-note` | **Common Ground**. Trace the Mississippi's old bends in a credited Landsat image, jump to an explanation and follow the source. |
| `/examples/components` | Try the same labeled field used by Spool. Submit an empty recording title, correct it, save it and clear it. Inspect the error association, pending state, announcement and focus. |

All examples share one React, TypeScript, Vite and Tailwind 4 project with local fixtures, font and imagery. To start a new app from it, copy the starter into an empty application directory. In an established product, use its existing stack and primitives. [Starter](skills/ui-architect/assets/starter/) · [Rendered preview review and measured contrast](docs/preview-review.md)

## Validate the package and starter

Use the [implementation profiles](skills/ui-architect/references/libraries/README.md) for registry components, headless primitives or the installed styled foundation. The [React Aria print pickup](skills/ui-architect/assets/fixtures/react-aria/README.md) exercises fields, selection and localized date entry. The [Mantine press service fixture](skills/ui-architect/assets/fixtures/mantine/README.md) exercises one editable workflow and confirmation in two product treatments. Each has its own pinned npm project and verification commands.

From the repository root, run the validator with Python 3 and PyYAML. It checks a temporary repository-style installation, its metadata, relative references and package resources, and repository documentation links.

```sh
python3 scripts/validate-repository.py
```

Run the following from the starter directory. The production build includes TypeScript checking. The browser suite builds and serves the app on loopback. Set `PLAYWRIGHT_TEST_PORT` when running a second copy concurrently.

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The 12 Chromium tests cover booking announcements, focus, dialogs, totals, loading, retry and themes, plus local account access, recovery, article navigation and image failure, shared field states and responsive reachability. Settings, onboarding, marketing, browse/detail and Tailwind 3 have implementation guidance. Full accessibility conformance, real assistive-technology speech, other browser engines and human visual preference remain unverified. [Interaction tests](skills/ui-architect/assets/starter/tests/) · [Review contract](skills/ui-architect/references/visual-review.md)

The [firing journal fixture](skills/ui-architect/assets/fixtures/firing-journal/README.md) combines sortable records with a signed temperature trace and exact readings. Its isolated npm project includes the installation, build and browser checks.

## Reproduce the evaluations

The Part 9 release review includes ten design briefs, two five-case decision trials in freshly installed applications, matched first deliveries against the **final** Part 8 package, and standalone package regressions. In the five final discovery trials, the CLI loaded the full skill and every lead skipped the redundant entry read seen in the initial trials. The final caller repair used 0.4% more input, the stock screen 24.3% less, and the creative exhibition 32.6% less including both designer agents. All three exhibition deliveries built and failed the same ARIA lint rule. Each task has one observation per revision. Human preference remains unmeasured. [Part 9 evidence and replay](evals/design-knowledge/README.md) · [Matched results and screenshots](evals/design-knowledge/matched/results.md)

The Part 8 pilot measured token use and quality on matched tasks. The first routing revision used 29.1% less input on the caller fix. After tightening source-only verification, the final revision used 27.3% less input on the saved-data migration and 46.8% more on the stock screen than Part 7. Both final deliveries passed their build, lint and three-width browser checks. The creative comparison used 2.9% more input when both designer agents were counted. Each condition has one observation. Billing and human visual preference remain unknown. [Measured results and screenshots](evals/efficiency/results.md) · [Frozen snapshots and replay](evals/efficiency/README.md)

The [Part 7 architecture evaluation](evals/architecture/README.md) records the frozen skill, independent decisions, matched recruitment repeat and route-loading measurements.

The [integrated Part 6 pilot](evals/integrated/README.md) compares eight first deliveries against frozen recruitment and print-exhibition briefs. Open the [anonymous gallery](evals/integrated/gallery/index.html) before reading the results for a blind review.

The [specialist exercises](evals/specialists/README.md) cover data scope, paid feature boundaries, motion and expressive item review.

The [styled-system exercises](evals/styled-systems/README.md) test five version-specific foundations, theme ownership and when to reuse an existing control.

The [component-profile exercises](evals/component-profiles/README.md) examine version-specific composition, ownership, registry updates and native or non-React alternatives.

The [prompt-recipe exercises](evals/prompt-recipes/README.md) cover eight contrasting decisions, including a creative-to-technical handoff and a review-only request.

The [library-selection cases and rubric](evals/library-selection/README.md) evaluate component strategy decisions in isolation, including reuse, incompatible peers, specialist features and native HTML/CSS. The portable [selection reference](skills/ui-architect/references/library-selection.md) defines the policy.

The v2 evaluation uses five fresh briefs, with matched baselines for a new informational page and a scoped existing-product change. It keeps generated apps, prompts, checks and captures separate from the hand-built examples. See the [v2 findings](evals/v2/findings.md), [run settings and replay procedure](evals/v2/runs.md) and [external reviewer procedure](evals/v2/reviewer.md).

To replay a retained app and inspect it with the current reviewer, run from the repository root with Python 3.12+, Git, npm and Playwright's installed Chromium.

```sh
apps=$(mktemp -d)
captures=$(mktemp -d)
python3 evals/v2/run.py prepare "$apps" evals/v2/results
python3 evals/v2/run.py replay "$apps" evals/v2/results
(cd "$apps/03-reading--skill" && npm run build)
node evals/v2/reviewer.mjs 03-reading "$apps/03-reading--skill" "$captures"
```

Fresh generation runs preflight the browser inside each Codex agent’s own environment. The latest component preflight built successfully, then the sandbox denied the preview bind and Chromium launch. The targeted generation trial remains unexecuted. [Visual follow-up and reviewer checks](evals/visual-loop/README.md) · [Anonymous reading comparison for human review](evals/visual-loop/reading-decision.md)

To generate fresh outputs using an authenticated Codex CLI, choose two new temporary directories.

```sh
apps=$(mktemp -d)
results=$(mktemp -d)
python3 evals/v2/run.py prepare "$apps" "$results"
python3 evals/v2/run.py generate "$apps" "$results"
```

The historical v1 patches and screenshots have their own immutable replay base, `7c300c5275cacacb524fdeec0d79fb75dc20dd23`. The v1 record identifies historical details that could be recovered and those still unknown. [v1 comparison and replay](evals/results/v1.md) · [Run-manifest template](evals/run-manifest-template.md) · [Original rubric](evals/rubric.md)

The [research investigation](lovable-ui-systems-investigation.md) and [original implementation plan](ui-architect-implementation-plan.md) document the project's starting point.
