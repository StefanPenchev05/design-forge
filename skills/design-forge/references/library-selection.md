# Choose a component strategy

## A. Understand the application

Start with the task. Who uses this product, what must they accomplish, and which interactions make it possible? Record density, keyboard and accessibility needs, languages, text direction, calendars, brand customization, performance budget and licensing constraints where they affect the choice. Separate confirmed requirements from assumptions.

Inspect the framework, manifest, resolved versions in the active package manager's lockfile, installed component, icon and animation libraries, local wrappers and representative callers. Trace CSS, tokens, theme providers and the primitive handling each difficult interaction. Identify where HTML renders, where interactivity starts, and which routes share providers or styles. For a small change, inspect only the relevant caller, wrapper, styling and dependency evidence. If they cover the task, reuse or extend them and stop.

## B. Identify the missing capability

Describe the gap as an operation, such as editing a range of cells by keyboard. Distinguish the existing system and native HTML/CSS, source-owned components, unstyled interaction primitives, styled systems, specialist packages (tables, grids, calendars, charts, motion) and optional expressive components.

These roles can overlap. A locally owned dialog can delegate focus management to an unstyled primitive. A styled foundation can host a chart that answers one comparison question. Give each addition a bounded responsibility. Keep one owner for shared tokens, theme state and each interaction, including focus and dismissal across portals.

## C. Gate candidates on compatibility

For each plausible addition, use installed source and callers, the lockfile, the exact release's package metadata and version-matched official documentation. For a new app, check the proposed versions together. Record the evidence that decides each applicable gate.

| Gate | What to establish |
| --- | --- |
| Framework and versions | Match the framework or adapter, runtime, resolved majors and styling prerequisites. Read the release's full peer list, including non-framework packages. Identify required additions or unresolved ranges that affect adoption. Inspect actual exports or copied source before naming an API. |
| Capability and access | Required components, states, keyboard model, focus, accessible names and locale behavior. Identify what the app must supply and later test in context. |
| Rendering | Fit with the app's static, client or server rendering, hydration, client boundaries and portal placement. |
| License | Check the selected release, asset and edition against the intended use. Map required features to commercial tiers and the developer's approved budget. |
| Integration | Identify provider, CSS/reset order, token mapping, bundle or data-loading implications and the ownership of future updates. |

Reject a failed gate. Reconsider a conflicting stack only as part of an explicitly requested migration whose consequences the developer accepts. Mark missing evidence **unverified**, say what would resolve it and keep the recommendation conditional. Never fill gaps with guessed package names, exports, supported versions, license permissions or accessibility guarantees.

## D. Compare only suitable options

Preserve an established foundation that meets the brief, including its wrappers, tokens, provider and conventions. For a new app, choose a coherent foundation before implementation. Native semantics and local CSS can be the entire strategy. Add a dependency only for a named capability. A minor gap never justifies a second full system.

When there is a real choice, compare up to three viable strategies, including no new dependency where it fits. Weigh task and component coverage, customization, source ownership, consistency, accessibility, localization, integration effort, ongoing maintenance and runtime cost. Identify the trade-off that changes the decision. For example, headless table state buys markup control while leaving the team responsible for cell editors and keyboard traversal.

Honor user technology choices and repository constraints. Popularity, a familiar default theme or a label such as “enterprise” cannot establish fit. Preserve working frameworks and design systems. Ask only when a consequential decision remains with the developer, such as approving a migration or a paid feature.

## E. Record the choice and carry it into design

For an architectural choice, capture the following in a short internal note or the response. A routine reuse decision needs only one or two sentences.

| Decision record | Include |
| --- | --- |
| Context | Application purpose, existing foundation and required capabilities. |
| Choice | Selected foundation, any specialists and exactly what each owns. |
| Rationale | Decisive evidence and trade-offs, alternatives considered and why they fell short. |
| Consequences | Integration and verification work, unverified assumptions and any decision still needed. |

Use the strategy in the [design contract](design-contract.md) and [component implementation](components.md). Set hierarchy, typography, density, imagery and motion from the audience, content and [visual brief](direction-and-assets.md). A library theme is a starting point. Verify the resulting interface using the [rendered review](visual-review.md).

For implementation, open the [profile for the selected or already installed layer](libraries/README.md). Start with local source when a registry item is involved. Follow only the underlying primitive whose behavior needs work. For a styled foundation, resolve the provider and CSS integration, then [map the design contract to its theme](design-contract.md#translate-the-contract-into-the-installed-theme). For a specialist, record the missing operation, existing foundation, selected release and dependencies, one owner for each state/query, theme and portal scope, feature edition and terms, expected cost and the first verification slice. Load only the chosen profile. A native or non-React solution can continue with its own framework and component contract.

## Candidate catalog

Read only the rows relevant to the gap. This is an open list. In a Vue, Svelte, server-template or other project, start with that ecosystem's components and apply the same gates to any additional candidate. Keep the existing CSS approach unless a justified change is part of the strategy.

**Evidence.** Official documentation checked 9 December 2026. The starter exercises its own Radix Dialog and native/local controls. The [React Aria fixture](../assets/fixtures/react-aria/) exercises fields, selection and localized date entry. The profiles distinguish source inspection, type checking and browser evidence. Recheck the target release and deployment before selection.

| Role | Candidate | Consider it for | Check in the target project | Source |
| --- | --- | --- | --- | --- |
| Existing | Application system and local wrappers | Shared fields, dialogs, layout and repeated product behavior | Read project docs, implementation, tests and a caller. Extend the public contract only as needed. | Target repository's component docs and source. [Bundled example](components.md) |
| Native | Semantic HTML and CSS | Content, navigation, ordinary forms and simple disclosure | Check browser targets, semantics, keyboard behavior and how far the native control can be styled. | [HTML Standard](https://html.spec.whatwg.org/multipage/forms.html) · [W3C CSS](https://www.w3.org/Style/CSS/Overview.en.html) |
| Source-owned | shadcn/ui | Editable component source for a team that owns variants and updates | Inspect the actual registry item, local edits, underlying primitive and styling dependencies before adding or updating it. | [Introduction](https://ui.shadcn.com/docs) |
| Unstyled | Base UI | Compose a custom React combobox, menu or overlay | Budget for local styles and verify portal placement and the required interaction. | [Quick start](https://base-ui.com/react/overview/quick-start) |
| Unstyled | Radix Primitives | Dialog and menu behavior underneath local wrappers | Verify the particular primitive, wrapper and focus contract. Earlier starter checks cover its booking dialog only. | [Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) · [Starter dialog checks](../assets/starter/tests/arrivals.spec.ts) |
| Unstyled | React Aria Components | Custom keyboard-driven collections and localized date controls | Check the specific composition, locale, calendar system and date-value model. | [Date range picker](https://react-aria.adobe.com/DateRangePicker) |
| Styled | Mantine | Themed form, layout and overlay components | Inspect installed packages, theme provider, stylesheet order and local variants. | [Core components](https://mantine.dev/core/package/) |
| Styled | Material UI | Broad React control coverage with Material conventions | Check theme overrides, styling engine and rendering integration. Assess advanced widgets separately. | [Material UI overview](https://mui.com/material-ui/getting-started/) |
| Styled | Ant Design | Coordinated forms, tables and selection controls | Check locale configuration, token mapping and the exact table interactions needed. | [Ant Design of React](https://ant.design/docs/react/introduce/) |
| Styled | Chakra UI | Themed React controls and composable layout | Check the installed major's composition API, styling runtime and provider setup. | [Components](https://chakra-ui.com/docs/components/concepts/overview) · [Setup](https://chakra-ui.com/docs/get-started/installation) |
| Styled | HeroUI | Coordinated React fields, collections and overlays | Match the chosen major's React, CSS tooling and style import requirements. | [Quick start](https://heroui.com/en/docs/react/getting-started/quick-start) |
| Specialist | TanStack Table | Headless table state and data processing with custom markup | Verify the framework adapter and account for rendering, editing and keyboard behavior the app owns. | [Overview](https://tanstack.com/table/latest/docs/overview) |
| Specialist | AG Grid | An interactive data grid for substantial cell and row operations | Map each required operation to a supported adapter, row model and licensed edition. | [Community and Enterprise features](https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise/) |
| Specialist | MUI X | A specific grid, picker or chart in a React product | Check that package's peers, date adapter if needed, and feature tier. | [Products and licensing](https://mui.com/x/introduction/licensing/) |
| Specialist | Recharts | Composable React charts for a defined question | Verify chart sizing, rendering boundaries and access to values without hover. | [Recharts](https://recharts.github.io/en-US/) |
| Specialist | Motion | Coordinated layout or gesture animation beyond existing CSS | Choose the framework-specific entry and check runtime cost and reduced motion. | [Motion documentation](https://motion.dev/docs) |
| Expressive | Magic UI | An isolated animated brand detail | Inspect that item's source, dependencies and terms. Retain the content with motion reduced. | [Magic UI components](https://magicui.design/docs) |
| Expressive | Aceternity UI | A particular background, reveal or interactive visual section | Verify the asset's terms, styling and client requirements. Check legibility and a static fallback. | [Aceternity UI components](https://ui.aceternity.com/components) |
