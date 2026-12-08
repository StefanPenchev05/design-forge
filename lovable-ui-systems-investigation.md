# Lovable UI generation: technical investigation and portable design rules

**Research date: 8 December 2026. Prepared for the `ui-architect` / `frontend-design` project.**

## Main finding

The evidence supports reproducing a complete frontend generation workflow: a maintained starter, task-specific design context, reusable components and tokens, realistic content and assets, rapid execution checks, and visual review. A long system prompt alone reproduces only part of that workflow.

The comparison also needs a precise baseline. Lovable has used Claude as a core model, including its February 2026 announcement about Opus 4.6. Claude Code and Codex are themselves agentic products, rather than raw models. Public sources do not establish that Lovable consistently beats an equally equipped Claude Code or Codex workflow on an independent visual-quality benchmark. Visual polish is also only one part of production readiness. [S1]

There is a material stack correction: ordinary new Lovable applications switched to TanStack Start on **13 May 2026**, with Enterprise workspaces following on **22 June 2026**. Templates and remixes can retain the older React/Vite SPA stack. A recently created repository is therefore not sufficient evidence of the current default. [S2]

### Evidence labels used in this report

| Label | Meaning | Appropriate conclusion |
| --- | --- | --- |
| Documented | Official documentation or an engineering account | The named capability or behaviour is publicly described, within its stated scope. |
| Observed snapshot | An immutable public generated-project commit | Those files and versions occur in that particular scaffold. |
| Alleged prompt | Third-party publication claiming to reproduce private instructions | The artifact contains those instructions; authenticity and current deployment remain unverified. |
| Recommendation | Original synthesis for this repository | A proposed implementation or rule to evaluate, not a recovered Lovable mechanism. |

## 1. Tech stack and dependency audit

### 1.1 Current framework versus historical framework

Lovable's migration announcement identifies TanStack Start/TanStack Router, Cloudflare Workers, server functions, and React. The previous stack used React Router and Vite to produce a client-rendered SPA. Vite still appears in the newer scaffold as build tooling: moving to TanStack Start does not mean removing Vite. The announcement also describes curated, framework-specific instructions injected on every new-stack request, developed from TanStack's own AI tooling skill. [S3]

I did not find a publicly authenticated, immutable manifest proving the exact patch version of every package in the default project created on 8 December 2026. Instead, this report gives two independently inspectable scaffold snapshots. These are historical observations, not current installation recommendations.

| Snapshot | Evidence | Important qualification |
| --- | --- | --- |
| Legacy React/Vite | `Kinanqazan/Navio`, initial commit `95d05da0accabe1ba296178d9564036089823322`, template label `vite_react_shadcn_ts_2026-03-20` | Its commit timestamp is the synthetic `2025-01-01`; use the template label, not that timestamp, for identification. |
| TanStack Start | `senotte/ai-productivity-hub`, initial commit `323e63f8b11e0aaa5503cdf7521fa84c92320f6e`, labelled `tanstack_start_ts_current-fa3af8ca0703`, dated 15 July 2026 | This is a public generated repository, not a company-published December default manifest. |

Both commits have no parents and identify their author as Lovable. That improves their usefulness as scaffold evidence, but commit author text is not an authenticity guarantee. Immutable source links and full direct-dependency inventories appear in the appendices.

### 1.2 Selected exact versions

`^19.2.0` is a declared range. `19.2.5` is the version recorded by the inspected lockfile. Neither is proof that every Lovable project runs that version.

| Package | Legacy declared → locked | TanStack declared → locked |
| --- | --- | --- |
| `react`, `react-dom` | `^18.3.1` → `18.3.1` | `^19.2.0` → `19.2.5` |
| `vite` | `^5.4.19` → `5.4.19` | `^8.0.16` → `8.0.16` |
| `typescript` | `^5.8.3` → `5.8.3` | `^5.8.3` → `5.9.3` |
| `tailwindcss` | `^3.4.17` → `3.4.17` | `^4.2.1` → `4.2.4` |
| `@tailwindcss/vite` | Absent | `^4.2.1` → `4.2.4` |
| `react-router-dom` | `^6.30.1` → `6.30.1` | Absent |
| `@tanstack/react-start` | Absent | `^1.168.26` → `1.168.26` |
| `@tanstack/react-router` | Absent | `^1.170.16` → `1.170.16` |
| `@tanstack/react-query` | `^5.83.0` → `5.83.0` | `^5.101.1` → `5.101.1` |
| `lucide-react` | `^0.462.0` → `0.462.0` | `^0.575.0` → `0.575.0` |
| `recharts` | `^2.15.4` → `2.15.4` | `^2.15.4` → `2.15.4` |
| `class-variance-authority` | `^0.7.1` → `0.7.1` | `^0.7.1` → `0.7.1` |
| `clsx` | `^2.1.1` → `2.1.1` | `^2.1.1` → `2.1.1` |
| `tailwind-merge` | `^2.6.0` → `2.6.0` | `^3.5.0` → `3.5.0` |
| `react-hook-form` | `^7.61.1` → `7.61.1` | `^7.71.2` → `7.73.1` |
| `zod` | `^3.25.76` → `3.25.76` | `^3.24.2` → `3.25.76` |
| `sonner` | `^1.7.4` → `1.7.4` | `^2.0.7` → `2.0.7` |
| `tailwindcss-animate` | `^1.0.7` → `1.0.7` | Absent |
| `tw-animate-css` | Absent | `^1.3.4` → `1.4.0` |
| `framer-motion` / `motion` | Absent | Absent |

Sources: [legacy manifest][L-package], [legacy npm lockfile][L-lock], [TanStack manifest][T-package], [TanStack Bun lockfile][T-lock]. The appendices include every direct dependency and development dependency, including all individual Radix packages.

Several details matter more than the patch numbers:

- **shadcn/ui is copied component source in these scaffolds.** There is no single `shadcn-ui` runtime dependency version that describes the whole implementation. Record component source revision, `components.json`, and underlying primitive versions.
- **Radix packages have individual versions.** For example, the newer snapshot records dialog `1.1.15`, select `2.2.6`, and checkbox `1.3.3`.
- **Recharts is installed in both samples**, but installation does not imply it is used or shipped on every route.
- **Framer Motion is not a universal prerequisite.** Neither initial sample declares it. CSS transitions and the listed animation utilities are already available.
- **A theme helper does not identify a framework.** The legacy sample contains `next-themes` while remaining a Vite application.
- **Platform integration is separate from design quality.** The newer sample uses `@lovable.dev/vite-tanstack-config`; the older sample uses `lovable-tagger`. Your portable skill does not need to imitate these internal integration packages.

Lovable documents Bun and its lockfiles as the package installation mechanism. Preserve the active lockfile and package manager when working on an exported project. The legacy sample also has an npm lockfile; some newer testing declarations have no entry in that inspected file, so the appendix explicitly marks those resolutions unavailable. [S4]

### 1.3 What the starter actually defines

| Design setting | Legacy snapshot | TanStack snapshot |
| --- | --- | --- |
| Global stylesheet | `src/index.css` | `src/styles.css` |
| Theme registration | `tailwind.config.ts` | CSS `@theme inline` |
| Colour encoding | Raw HSL channels | Complete `oklch(...)` values |
| shadcn style | `default` | `new-york` |
| shadcn base colour | `slate` | `slate` |
| CSS variables | Enabled | Enabled |
| RSC flag | `false` | `false`; SSR does not imply React Server Components |
| Base radius | `0.5rem` | `0.625rem` |
| Radius scale | `sm = r−4px`, `md = r−2px`, `lg = r` | Same, plus `xl = r+4px`, `2xl = r+8px`, `3xl = r+12px`, `4xl = r+16px` |
| Custom font import or theme override | None found in the initial scaffold | None found in the initial scaffold |
| Built-in chart colour variables | None in the inspected global stylesheet | Five light/dark chart tokens |

The radius values equal 8 px and 10 px respectively when the root font size is 16 px. Neither inspected initial scaffold establishes Inter or Geist as an imported default; their baseline inherits Tailwind's system sans stack. Generated designs can subsequently change typography. Lovable's font guide documents loading a requested web-safe font, Google Font, or font files supplied through the repository. [S5]

The legacy configuration centres `.container`, gives it `2rem` padding, and configures a `1400px` container screen. This is **not** a global redefinition of the `2xl:` responsive prefix. It also maps semantic colour families, defines the radius derivations, supplies accordion up/down keyframes at `0.2s ease-out`, and registers `tailwindcss-animate`. It adds no custom font family, bespoke spacing scale, universal bento layout, or gradient palette.

### 1.4 Legacy CSS excerpt

This is a compact, independently arranged excerpt of observed token values, not the complete theme. Full light/dark values are tabulated in Appendix C.

```css
/* Tailwind 3: values are HSL channels, not complete colour functions. */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --border: 214.3 31.8% 91.4%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
  }
}
```

The matching Tailwind 3 mapping uses `hsl(var(--background))`. A reusable configuration should map all the token roles it uses. The complete historical theme extension is documented in Appendix D.

```ts
// Relevant excerpt from a Tailwind 3 theme; not a complete config.
extend: {
  colors: {
    background: "hsl(var(--background))",
    foreground: "hsl(var(--foreground))",
    border: "hsl(var(--border))",
    primary: {
      DEFAULT: "hsl(var(--primary))",
      foreground: "hsl(var(--primary-foreground))",
    },
  },
  borderRadius: {
    lg: "var(--radius)",
    md: "calc(var(--radius) - 2px)",
    sm: "calc(var(--radius) - 4px)",
  },
}
```

### 1.5 Modern CSS and the compatibility trap

The newer inspected scaffold uses CSS imports, explicit source scanning, a class-based dark variant, and `@theme inline`. Its exact values are in Appendix C. This deliberately small example demonstrates the mapping with observed values:

```css
@import "tailwindcss";
@import "tw-animate-css";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.129 0.042 264.695);
  --primary: oklch(0.208 0.042 265.755);
  --primary-foreground: oklch(0.984 0.003 247.858);
  --radius: 0.625rem;
}

.dark {
  --background: oklch(0.129 0.042 264.695);
  --foreground: oklch(0.984 0.003 247.858);
  --primary: oklch(0.929 0.013 255.508);
  --primary-foreground: oklch(0.208 0.042 265.755);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
}

@layer base {
  body { @apply bg-background text-foreground; }
}
```

This is an explanatory subset, not a full shadcn theme or a byte-for-byte Lovable file. It uses automatic source discovery; the observed template instead uses `@import "tailwindcss" source(none)` and `@source "../src"`.

Do not wrap a complete `oklch(...)` value inside `hsl(var(...))`. Conversely, `var(--primary)` alone is not a complete CSS colour when the variable contains only HSL channels. The portable rule is **inspect and preserve the repository's encoding**, not “always HSL.” Tailwind 4 still supports HSL; its version does not require OKLCH. shadcn's migration guide explicitly explains moving colour functions into the variables and using `@theme inline`. [S6]

## 2. Prompt engineering and design constraints

### 2.1 Stronger evidence than leaks

Lovable's November 2026 engineering account explains that it narrowed the task to greenfield applications and an opinionated stack, then turned recurring failures into short, retrieved knowledge files. Its example prevents invented Lucide exports. It also describes persistent development servers and incremental TypeScript checks that shorten correction cycles. Historical late-2024 generation used a predictable tool chain rather than an unrestricted agent loop; do not project today's architecture backwards. The lesson is to maintain precise, relevant failure-prevention knowledge alongside an environment that can execute and check the result. [S7]

Official prompting guidance recommends choosing the product, audience, primary action, and visual direction; working in components; using realistic content; and defining application states. It explicitly supports different aesthetic directions, including bold and saturated designs. Therefore “neutral SaaS, Inter, one accent, bento grid” should be your chosen preset, not a claim about a universal Lovable rule. [S8]

### 2.2 What the alleged Lovable prompt says

A publicly circulated, **unverified** prompt artifact says: “The design system is everything.” It directs the agent to establish tokens before screens, customise reusable shadcn variants, avoid component colour literals, consider contrast and responsiveness, use images, and keep components focused. Its first-build instructions emphasise a deliberate visual direction and a working initial experience. [S9]

Treat it as a historical pattern source. It assumes HSL and `tailwind.config.ts`; it contradicts its own ban on white utilities in a later example; and it contains platform restrictions that do not belong in a portable skill. Its presence in a public repository does not authenticate Lovable's current production prompt. Our rules below are original recommendations, not a reproduction of that artifact.

### 2.3 Semantic tokens: what they actually solve

shadcn's convention pairs surface tokens with their intended text/icon colours. It documents `accent` as an interaction surface such as menu hover or selection, so it is not automatically a second brand colour. [S10]

| Token | Recommended responsibility |
| --- | --- |
| `background` / `foreground` | Main canvas and default readable content |
| `card` / `card-foreground` | Content panels |
| `popover` / `popover-foreground` | Floating menus and overlays |
| `primary` / `primary-foreground` | High-emphasis actions |
| `secondary` / `secondary-foreground` | Supporting filled controls |
| `muted` / `muted-foreground` | Subdued surfaces and secondary copy |
| `accent` / `accent-foreground` | Hovered, focused, or selected interaction surfaces |
| `border`, `input`, `ring` | Boundaries, form controls, visible focus |
| `destructive`, `success`, `warning` | Explicit state roles; add missing roles centrally |
| `chart-1`…`chart-n` | Data-series palette, independent of brand-accent limits |

For your implementation, components should select roles rather than choose new RGB values. A theme can then change centrally, and light/dark mappings remain coherent. Utility classes for geometry remain useful: `grid`, `gap-6`, `px-4`, or `md:grid-cols-2` do not violate this principle. A ban on all component `className` values would defeat the intended Tailwind workflow.

Examples:

```tsx
<section className="rounded-lg border border-border bg-card p-4 text-card-foreground sm:p-6">
  <h2 className="text-lg font-semibold tracking-tight">Upcoming sessions</h2>
  <p className="mt-1 text-sm text-muted-foreground">Three bookings need confirmation.</p>
  <Button className="mt-4">Review bookings</Button>
</section>
```

Token use does not itself guarantee contrast, hierarchy, or taste. Measure the rendered foreground/background pair, particularly muted text, destructive actions, disabled controls, and text over images. Neutral colours can be inaccessible; saturated colours can be usable. The rule should regulate role, area, emphasis, and contrast rather than ban a hue.

### 2.4 What v0, Bolt, and Claude add to the investigation

**v0:** Vercel's June 2025 account describes retrieved documentation/UI examples, a frontier base model, a smaller-edit route, streaming AutoFix, a final pass, and linting. This is published evidence that the whole generation pipeline contributes to reliability. It is not evidence that Lovable has v0's private model or retrieval corpus. [S11]

Current v0 design-system documentation also describes a skill containing instructions, references, and a verified starter, grounded in actual component source and consumer apps. Unverified props and tokens should not be invented. This is a useful packaging precedent for your repository. [S12]

**Bolt:** The original open-source StackBlitz implementation contains explicit WebContainer constraints, dependency/file ordering, Vite preferences, complete-artifact instructions, and component organisation guidance. These are inspectable environment rules. They are not proof of the commercial service's live December 2026 prompt. Do not copy browser-runtime restrictions into Claude Code or Codex without checking their environment. [S13]

**Claude:** Anthropic publishes a `frontend-design` skill centred on subject-specific visual decisions, typography, restraint, and critique. Your opportunity is to add reproducible starters, a well-defined SaaS preset, compatibility guidance, realistic fixtures, and verifiable completion gates. A new copy of “avoid generic UI” adds little by itself. [S14]

## 3. Architecture, feedback, and assets

### 3.1 Documented design-system enforcement

For **projects connected to a Lovable design system**, official docs describe `design-system.json` as the token/component schema, rendered Markdown references, and installation/philosophy instructions. Components and rules are copied into consumers; rules are read every generation. Setup checks cover build wiring, stylesheet imports, providers, and dependencies. An adherence scan catches raw colours, token-scale bypasses, inline overrides, and locally recreated library components, then retries corrections. This is a connected-design-system feature, not proof of an identical scanner in every default project. The same docs acknowledge imperfect styling setup and Tailwind 3/4 conflicts. [S15]

The transferable engineering decision is to keep **machine-checkable design facts and human-readable guidance together**. Your skill can explain a token contract, while a linter checks whether source code respects it.

### 3.2 Browser review and agent organisation

Lovable can take screenshots, click, submit forms, navigate, and inspect browser console/network output. The docs explicitly say it uses browser tests selectively after faster checks; mobile/tablet viewports are used when layout is under review. This does not establish a universal screenshot-scoring loop on every first generation. [S16]

Its documented subagents are temporary, read-only investigators or reviewers. The main agent makes project edits. There is no public evidence here of a mandatory “designer agent → developer agent → visual critic” sequence for every app. [S17]

Separate verification categories. Lovable documents Vitest, React Testing Library, and jsdom for frontend behaviour, and tests for changed application rules. It explicitly distinguishes these from copy/styling/snapshot work. A unit test passing does not show that a layout is visually coherent. [S18]

### 3.3 Recommended replica workflow

The following is our proposed architecture for the open-source repository, not a claim about Lovable's private agent graph.

```mermaid
flowchart TD
  A["Brief and existing code"] --> B["Design contract"]
  C["Tokens, primitives, assets and examples"] --> B
  B --> D["Implement primary flow"]
  D --> E["Build, types and design lint"]
  E --> F{"Checks pass?"}
  F -->|No| D
  F -->|Yes| G["Browser and visual review"]
  G --> H{"Flow and layout acceptable?"}
  H -->|No| D
  H -->|Yes| I["Deliver with verification evidence"]
```

Choose structure according to responsibility rather than a fixed component line count:

| Layer | Owns | Example |
| --- | --- | --- |
| Layout shell | Navigation, page width, sidebar/drawer, content regions | `AppShell`, `PageHeader` |
| Primitives | Buttons, inputs, dialogs, menus, tabs, focus behaviour | Existing shadcn/Radix wrappers |
| Domain components | Business meaning and repeated product patterns | `BookingRow`, `TutorCard`, `RevenuePanel` |
| Data and state | Typed fixtures, formatters, async states, calculations | `bookings.fixture.ts`, `formatMoney` |
| Route composition | Combines the above into the user journey | `BookingsPage` |

For example, a tutoring dashboard can show upcoming sessions, tutor availability, unanswered requests, and the next action. Give booking data coherent durations and statuses, derive summary totals from the displayed fixtures, and use realistic long names. Arbitrary revenue cards and decorative charts would obscure that product's task.

### 3.4 Automatic assets are tools plus integration work

Lovable documents image generation/editing and the ability to place resulting imagery into an app. Its font guide handles requested fonts, and its npm integration can install packages for charts and animation. These are available capabilities, not proof of automatic flawless asset choice or an immutable provider. [S19] [S5] [S4]

Recommended implementation rules:

- Use supplied, local, verified remote, or generated assets. Never invent a plausible image URL. Validate browser decoding, not just HTTP status. Check important CSS backgrounds and video posters separately.
- Select aspect ratio and crop to suit the composition; reserve dimensions to avoid shifting the layout. Use empty alt text for decorative images and meaningful descriptions for informative ones.
- For custom fonts, load only used weights, provide fallbacks, and check the rendered face. A family name in CSS does not load a font.
- Put gradients in named reusable tokens if they carry a repeated design role. Keep text contrast valid across the entire gradient. There is no evidence here of a private “gradient optimiser.”
- Use actual charting primitives with a stable container size, units, labels, meaningful data, and an accessible summary. A chart should answer a question. Decorative random lines are not a production dashboard.
- Start responsive layout from content constraints. Tailwind's usual breakpoint sequence is `sm`, `md`, `lg`, `xl`, `2xl`; the v4 defaults correspond to 40, 48, 64, 80, and 96 rem. Test intermediate widths too. [S20]

### 3.5 Maintain the knowledge, not just the prompt

Lovable's May 2026 account describes a curated problem/solution store, retrieval, human review of new entries, and experiments removing entries that fail to help. It explicitly warns that framework-specific guidance becomes stale. That argues for versioned references and small, evaluated rules rather than continually expanding prohibitions. [S21]

## 4. Translation into the repository

Everything in this section is an original recommendation. The exact numerical defaults are a suggested SaaS preset, not alleged Lovable constants.

### 4.1 Separate policy, process, examples, and execution

| File or directory | Purpose |
| --- | --- |
| `AGENTS.md` | Short repository contract and completion requirements |
| `CLAUDE.md` | Equivalent entry guidance for Claude-based setups |
| `skills/frontend-design/SKILL.md` | Task trigger and generation/review workflow |
| `references/minimal-saas.md` | Your Linear/Stripe/Vercel/Raycast-inspired preset |
| `references/tailwind-3.md`, `tailwind-4.md` | Version-specific token and framework wiring |
| `references/components.md` | Verified APIs and variants |
| `assets/starter/` | Tested starter with a committed lockfile |
| `assets/examples/` | A few representative, licensed compositions and states |
| `scripts/` | Repeatable design checks where automation is useful |
| `evals/` | Fixed briefs, follow-up edits, screenshots, and scoring criteria |

Use one canonical skill directory and install or link it to `.claude/skills/frontend-design/` for Claude Code and `.agents/skills/frontend-design/` for Codex. Both documented formats support a `SKILL.md` entry with metadata and additional resources. Keep `name` and `description` portable; tool-specific frontmatter belongs in an adapter when needed. [S22] [S23]

Repository policy belongs in `AGENTS.md`; large references and repeatable workflows belong in skills. Codex documents hierarchical instruction discovery, so consider the working directory when deciding the scope of a rule. [S24]

### 4.2 Hard rules and enforcement

| Rule | Enforcement strategy |
| --- | --- |
| Inspect the existing stack before edits | Read manifest, active lockfile, CSS entry, tokens, components, representative screens |
| Use semantic interface colours | AST-aware lint for colour utilities/literals outside approved token or asset files |
| Preserve HSL versus complete-colour encoding | Parse token declarations and their consumption; review version-specific config |
| Reuse existing complex interaction primitives | Component-import review, type checks, keyboard interaction checks |
| Use real icon exports | Typecheck/import validation against the installed package |
| Do not fabricate asset URLs | Asset manifest plus browser decode checks |
| Use coherent fixtures | Typed data, derived totals, fixed dates/seeds in visual evaluation |
| Keep primary actions functional | Browser assertions about outcomes, not only clicks |
| Eliminate accidental horizontal page overflow | Viewport checks, including long content and zoom; intentional table scrolling is separate |
| Provide keyboard focus and accessible names | Browser keyboard pass plus an accessibility checker |
| Verify substantial layout changes visually | Inspect screenshots and states; record what was actually checked |
| Report limitations honestly | No “visually verified” claim without a viewed render |

A Markdown instruction is advisory. If a violation must stop a release, a script or CI gate must produce a failing exit status. Regex scans can flag candidates; they cannot reliably understand all JSX expressions, CSS variable indirection, or legitimate exceptions. Keep approved exceptions explicit and narrow.

### 4.3 Anti-patterns to prohibit

Ban unverified URLs, invented component props/icon exports, raw interface colours scattered across components, misleading fake metrics, placeholder marketing claims presented as real customers, dead CTA buttons, accidental overflow, inaccessible hand-built modal behaviour, concealed build errors, and final claims of tests that did not run.

Do not impose a universal ban on strong colours, serif fonts, charts with multiple series, or compact layouts. Do not require every page to use bento cards, every card to have at least `p-6`, or every section to animate. These are aesthetic choices whose suitability depends on the task. For your specific SaaS preset, Inter/Geist, thin neutral borders, one brand accent, and generous standard cards are sensible defaults.

### 4.4 Copy-paste `SKILL.md`

The following is designed to work independently as an instruction skill. Add references and starter assets later without changing its fundamental contract.

````markdown
---
name: frontend-design
description: Design and implement polished, responsive web interfaces. Use when building or restyling pages, dashboards, forms, navigation, or reusable UI components, and when reviewing their rendered visual quality. Follow the existing product's design system; use the minimal SaaS defaults below only for new work without a different visual brief.
---

# Frontend design

## 1. Inspect before designing

Read the relevant repository instructions, package manifest, active
lockfile, global stylesheet, theme definitions, component APIs, and
representative screens. Identify the framework, Tailwind major version,
icon package, font loading, and available browser tools.

Preserve the existing stack and visual language unless the task calls
for changing them. Do not install a second UI kit to restyle an existing one.
Verify library exports and component props before using them.

## 2. Establish a compact design contract

Before a new screen, identify its user, principal task, primary action,
information hierarchy, content density, visual direction, typography,
colour roles, asset needs, and narrow-screen behaviour.

Make one composition decision specific to the subject or product.
State reasonable assumptions and proceed. Ask only when missing
information materially changes the product or blocks implementation.

When no existing design or user preference applies, use the minimal SaaS
preset: neutral canvas and surfaces, one brand accent, subtle 1 px borders,
one deliberately loaded sans-serif family, and a clear type hierarchy.
Allow separate semantic status and data-series colours.

Use standard cards with p-4 sm:p-6, marketing sections with py-12 md:py-20,
and a consistent spacing scale as starting points. Adjust density for
the task; compact controls and tables need less space than marketing pages.
Choose a bento grid only when independent modules benefit from it.

## 3. Implement the token contract first

Use semantic colour roles such as background, foreground, card, primary,
muted, accent, border, input, and ring. Pair each surface with its intended
foreground. Raw interface colour literals belong in token definitions.
Add a missing role centrally instead of introducing a local colour.

Preserve the repository's colour encoding. Raw HSL channels require
hsl(var(--token)); complete OKLCH/RGB/HSL values require var(--token).
Do not transplant Tailwind 3 config into a Tailwind 4 project.

Define repeated radius, shadow, gradient, and motion decisions centrally.
Layout utilities are allowed. Add a reusable component variant when a
visual treatment repeats; avoid chains of local appearance overrides.
Use inline styles only for justified dynamic geometry or token-based
data visualisation, not to bypass the visual system.

## 4. Compose a working product

Separate layout shells, reusable primitives, domain components, and data
where their responsibilities differ. Reuse existing accessible dialogs,
menus, selects, tabs, and tooltips. Do not split files merely to meet an
arbitrary line limit.

Use realistic, typed domain fixtures. Derive related totals from the same
records. Include long text, missing fields, and meaningful variation.
Provide loading, empty, error, and success states where the flow needs them.
Keep demonstration data distinguishable from production facts.

Make visible actions perform the intended operation or clearly explain
their unavailable state. Navigation must reach real destinations.
Do not use a success toast as a substitute for an unimplemented operation.

## 5. Treat assets, charts, and motion deliberately

Use supplied, local, verified remote, or generated assets. Never invent
asset URLs. Reserve image dimensions, choose intentional crops, add
appropriate alt text, and provide useful failure states.

Use verified exports from the chosen icon library. Do not substitute
emoji for interface icons in the minimal SaaS preset.

Give charts a meaningful question, stable container dimensions, labels,
units, consistent data, and an accessible text or table summary.
Do not draw arbitrary decorative lines and label them as real analytics.

Use motion to explain state or hierarchy. Prefer simple transitions for
simple changes. Respect prefers-reduced-motion and avoid animating every
section. Do not add a motion dependency unless the interaction needs it.

## 6. Verify the rendered result

Run the relevant existing build, type, lint, and behaviour checks.
Do not weaken checks to hide a failure. Add tests only for meaningful
behaviour or a concrete regression risk.

For a new screen or substantial layout change, render at approximately
390, 768, and 1440 CSS pixels, plus widths suggested by the content.
Inspect the screenshots rather than only capturing them. Check hierarchy,
alignment, wrapping, density, clipping, typography, asset loading, and
light/dark states supported by the product.

Test the primary journey, keyboard navigation, focus visibility, labels,
modal behaviour, empty/error states, and accidental page overflow.
Check console and network failures. Verify images decode, and inspect
important CSS backgrounds separately.

Meet WCAG AA text contrast for the chosen pairs: generally 4.5:1 for
normal text and 3:1 for qualifying large text. Prefer approximately
44 px touch controls in this preset; do not describe that preference
as the WCAG 2.2 AA minimum.

Fix the most consequential observed defects, then recheck affected areas.
If the browser or required tools are unavailable, perform available
checks and clearly identify the remaining verification gap.

## Completion

Report what changed, the primary flow implemented, the checks actually
run, and any material limitations. Do not equate a successful build with
visual quality or claim a screenshot was reviewed when it was not.
````

The contrast values come from WCAG 2.2 SC 1.4.3. The 44 px recommendation is a comfortable preset choice: SC 2.5.8 AA uses a 24×24 CSS-pixel minimum or qualifying spacing/exceptions, so “44 px is required for AA” would be inaccurate. [S25] [S26]

### 4.5 Copy-paste `AGENTS.md`

```markdown
# Frontend contract

For UI work, use the frontend-design skill in this repository. Read the
relevant existing styles and components before editing. Follow the user's
visual brief and the established product design system.

- Preserve the installed framework, package manager, and active lockfile.
- Reuse existing UI primitives and verified component APIs.
- Use semantic interface colour tokens. Add reusable visual decisions
  centrally; keep ordinary layout utilities in components.
- Match the installed Tailwind version and existing colour encoding.
- Use realistic fixtures and assets that exist. Do not invent URLs,
  package exports, product metrics, or third-party endorsements.
- Implement the primary flow and its relevant loading, empty, error,
  and success states. Visible controls need real behaviour.
- For substantial UI changes, run the app and inspect narrow, medium,
  and wide layouts. Check keyboard use, focus, wrapping, asset loading,
  and accidental overflow.
- Run the repository's relevant build, type, lint, and behaviour checks.
  Discover their actual commands from package.json and project docs.
- Correct observed failures without disabling the checks.
- Report checks actually run and remaining gaps. Never claim visual
  verification without inspecting a rendered screen.
```

Keep equivalent entry guidance in `CLAUDE.md` when your Claude setup uses it. Avoid maintaining two independently edited, lengthy copies of the whole design workflow.

### 4.6 A compact launch prompt

```text
Use the frontend-design skill to implement this interface.
First inspect the existing stack, tokens, components, and reference screens.
Define a compact design contract, then implement the primary user journey
with coherent domain data and real assets. Use semantic tokens and existing
component variants. Render the result at mobile, tablet, and desktop sizes,
inspect the screenshots and primary interaction outcomes, fix observed
defects, and report only verification that actually ran.
```

### 4.7 Evaluate the repository's actual contribution

Use the same model, briefs, tools, time budget, and starting conditions to compare:

1. Baseline agent.
2. Agent plus curated starter.
3. Starter plus skill.
4. Starter plus skill plus browser review.
5. Full workflow with executable design checks.

Use multiple runs and blind pairwise reviews. Include a SaaS dashboard, a dense table, an onboarding form, a marketing page, a mobile booking flow, and a follow-up edit to an existing product. Measure task success, layout defects, missing assets, keyboard usability, design-system adherence, visual preference, time, and number of repairs separately. Do not collapse all of these into a vague “production-grade” score.

For an automated reviewer, require concrete observations with element/viewport references and a small set of prioritised repairs. Calibrate it against human judgements. Anthropic's research on generation/evaluation loops documents the tendency of agents to overpraise their own output and the importance of explicit evaluation criteria. [S27]

For this project, the highest-value next implementation is a **tested minimal-SaaS starter, a concise skill, a token/component contract, and a repeatable visual-review procedure**. Keep the framework adapter separate so the same design workflow works with both legacy Tailwind 3 and modern Tailwind 4 repositories.

## Sources

[S1]: https://lovable.dev/blog/opus-4-6-now-in-lovable "Lovable, Claude Opus 4.6 now in Lovable, 5 February 2026"
[S2]: https://docs.lovable.dev/features/projects/overview "Lovable, Newer and older app stacks"
[S3]: https://lovable.dev/blog/building-apps-using-tanstack-start "Lovable, Building apps using TanStack Start, 1 June 2026"
[S4]: https://docs.lovable.dev/tips-tricks/npm-packages "Lovable, Using npm packages"
[S5]: https://docs.lovable.dev/tips-tricks/custom-fonts "Lovable, Use custom fonts"
[S6]: https://ui.shadcn.com/docs/tailwind-v4 "shadcn/ui, Tailwind v4 migration"
[S7]: https://lovable.dev/blog/how-we-built-lovable-and-why-we-keep-rebuilding-it "Lovable, engineering account, 4 November 2026"
[S8]: https://docs.lovable.dev/prompting/prompting-one "Lovable, Prompting best practices"
[S9]: https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools/blob/main/Lovable/Agent%20Prompt.txt "Unverified third-party alleged Lovable prompt"
[S10]: https://ui.shadcn.com/docs/theming "shadcn/ui, Theming"
[S11]: https://vercel.com/blog/v0-composite-model-family "Vercel, v0 composite architecture, 1 June 2025"
[S12]: https://v0.app/docs/design-systems-2 "v0, Design Systems 2.0"
[S13]: https://github.com/stackblitz/bolt.new/blob/main/app/lib/.server/llm/prompts.ts "StackBlitz, original public Bolt prompt implementation"
[S14]: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md "Anthropic, public frontend-design skill"
[S15]: https://docs.lovable.dev/features/design-systems "Lovable, connected design-system architecture and enforcement"
[S16]: https://docs.lovable.dev/features/browser-testing "Lovable, selective browser testing"
[S17]: https://docs.lovable.dev/features/subagents "Lovable, read-only subagents"
[S18]: https://docs.lovable.dev/features/testing "Lovable, test and verify your app"
[S19]: https://docs.lovable.dev/features/create-images "Lovable, create images"
[S20]: https://tailwindcss.com/docs/responsive-design "Tailwind CSS, responsive design"
[S21]: https://lovable.dev/blog/we-gave-our-agent-a-vent-tool "Lovable, maintained failure knowledge, 21 May 2026"
[S22]: https://code.claude.com/docs/en/skills "Anthropic, Claude Code skills"
[S23]: https://learn.chatgpt.com/docs/build-skills "OpenAI, build skills and Codex discovery paths"
[S24]: https://learn.chatgpt.com/docs/agent-configuration/agents-md "OpenAI, AGENTS.md discovery"
[S25]: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html "W3C, WCAG contrast minimum"
[S26]: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html "W3C, WCAG target size minimum"
[S27]: https://www.anthropic.com/research/harness-design-long-running-apps "Anthropic, generation/evaluation harness research, 24 March 2026"
[L-package]: https://raw.githubusercontent.com/Kinanqazan/Navio/95d05da0accabe1ba296178d9564036089823322/package.json
[L-lock]: https://raw.githubusercontent.com/Kinanqazan/Navio/95d05da0accabe1ba296178d9564036089823322/package-lock.json
[T-package]: https://raw.githubusercontent.com/senotte/ai-productivity-hub/323e63f8b11e0aaa5503cdf7521fa84c92320f6e/package.json
[T-lock]: https://raw.githubusercontent.com/senotte/ai-productivity-hub/323e63f8b11e0aaa5503cdf7521fa84c92320f6e/bun.lock


## Appendix A. Legacy direct-dependency inventory

Repository: `Kinanqazan/Navio`. Immutable commit: `95d05da0accabe1ba296178d9564036089823322`.

Sources: [manifest](https://raw.githubusercontent.com/Kinanqazan/Navio/95d05da0accabe1ba296178d9564036089823322/package.json), [lockfile](https://raw.githubusercontent.com/Kinanqazan/Navio/95d05da0accabe1ba296178d9564036089823322/package-lock.json). These are recorded versions, not a fresh installation or successful-build claim.


### dependencies

| Package | Declared range | Recorded lock resolution |
| --- | --- | --- |
| `@hookform/resolvers` | `^3.10.0` | `3.10.0` |
| `@radix-ui/react-accordion` | `^1.2.11` | `1.2.11` |
| `@radix-ui/react-alert-dialog` | `^1.1.14` | `1.1.14` |
| `@radix-ui/react-aspect-ratio` | `^1.1.7` | `1.1.7` |
| `@radix-ui/react-avatar` | `^1.1.10` | `1.1.10` |
| `@radix-ui/react-checkbox` | `^1.3.2` | `1.3.2` |
| `@radix-ui/react-collapsible` | `^1.1.11` | `1.1.11` |
| `@radix-ui/react-context-menu` | `^2.2.15` | `2.2.15` |
| `@radix-ui/react-dialog` | `^1.1.14` | `1.1.14` |
| `@radix-ui/react-dropdown-menu` | `^2.1.15` | `2.1.15` |
| `@radix-ui/react-hover-card` | `^1.1.14` | `1.1.14` |
| `@radix-ui/react-label` | `^2.1.7` | `2.1.7` |
| `@radix-ui/react-menubar` | `^1.1.15` | `1.1.15` |
| `@radix-ui/react-navigation-menu` | `^1.2.13` | `1.2.13` |
| `@radix-ui/react-popover` | `^1.1.14` | `1.1.14` |
| `@radix-ui/react-progress` | `^1.1.7` | `1.1.7` |
| `@radix-ui/react-radio-group` | `^1.3.7` | `1.3.7` |
| `@radix-ui/react-scroll-area` | `^1.2.9` | `1.2.9` |
| `@radix-ui/react-select` | `^2.2.5` | `2.2.5` |
| `@radix-ui/react-separator` | `^1.1.7` | `1.1.7` |
| `@radix-ui/react-slider` | `^1.3.5` | `1.3.5` |
| `@radix-ui/react-slot` | `^1.2.3` | `1.2.3` |
| `@radix-ui/react-switch` | `^1.2.5` | `1.2.5` |
| `@radix-ui/react-tabs` | `^1.1.12` | `1.1.12` |
| `@radix-ui/react-toast` | `^1.2.14` | `1.2.14` |
| `@radix-ui/react-toggle` | `^1.1.9` | `1.1.9` |
| `@radix-ui/react-toggle-group` | `^1.1.10` | `1.1.10` |
| `@radix-ui/react-tooltip` | `^1.2.7` | `1.2.7` |
| `@tanstack/react-query` | `^5.83.0` | `5.83.0` |
| `class-variance-authority` | `^0.7.1` | `0.7.1` |
| `clsx` | `^2.1.1` | `2.1.1` |
| `cmdk` | `^1.1.1` | `1.1.1` |
| `date-fns` | `^3.6.0` | `3.6.0` |
| `embla-carousel-react` | `^8.6.0` | `8.6.0` |
| `input-otp` | `^1.4.2` | `1.4.2` |
| `lucide-react` | `^0.462.0` | `0.462.0` |
| `next-themes` | `^0.3.0` | `0.3.0` |
| `react` | `^18.3.1` | `18.3.1` |
| `react-day-picker` | `^8.10.1` | `8.10.1` |
| `react-dom` | `^18.3.1` | `18.3.1` |
| `react-hook-form` | `^7.61.1` | `7.61.1` |
| `react-resizable-panels` | `^2.1.9` | `2.1.9` |
| `react-router-dom` | `^6.30.1` | `6.30.1` |
| `recharts` | `^2.15.4` | `2.15.4` |
| `sonner` | `^1.7.4` | `1.7.4` |
| `tailwind-merge` | `^2.6.0` | `2.6.0` |
| `tailwindcss-animate` | `^1.0.7` | `1.0.7` |
| `vaul` | `^0.9.9` | `0.9.9` |
| `zod` | `^3.25.76` | `3.25.76` |


### devDependencies

| Package | Declared range | Recorded lock resolution |
| --- | --- | --- |
| `@eslint/js` | `^9.32.0` | `9.32.0` |
| `@playwright/test` | `^1.57.0` | Not present in the inspected lockfile |
| `@tailwindcss/typography` | `^0.5.16` | `0.5.16` |
| `@testing-library/jest-dom` | `^6.6.0` | Not present in the inspected lockfile |
| `@testing-library/react` | `^16.0.0` | Not present in the inspected lockfile |
| `@types/node` | `^22.16.5` | `22.16.5` |
| `@types/react` | `^18.3.23` | `18.3.23` |
| `@types/react-dom` | `^18.3.7` | `18.3.7` |
| `@vitejs/plugin-react-swc` | `^3.11.0` | `3.11.0` |
| `autoprefixer` | `^10.4.21` | `10.4.21` |
| `eslint` | `^9.32.0` | `9.32.0` |
| `eslint-plugin-react-hooks` | `^5.2.0` | `5.2.0` |
| `eslint-plugin-react-refresh` | `^0.4.20` | `0.4.20` |
| `globals` | `^15.15.0` | `15.15.0` |
| `jsdom` | `^20.0.3` | Not present in the inspected lockfile |
| `lovable-tagger` | `^1.1.13` | `1.1.13` |
| `postcss` | `^8.5.6` | `8.5.6` |
| `tailwindcss` | `^3.4.17` | `3.4.17` |
| `typescript` | `^5.8.3` | `5.8.3` |
| `typescript-eslint` | `^8.38.0` | `8.38.0` |
| `vite` | `^5.4.19` | `5.4.19` |
| `vitest` | `^3.2.4` | Not present in the inspected lockfile |


## Appendix B. TanStack direct-dependency inventory

Repository: `senotte/ai-productivity-hub`. Immutable commit: `323e63f8b11e0aaa5503cdf7521fa84c92320f6e`.

Sources: [manifest](https://raw.githubusercontent.com/senotte/ai-productivity-hub/323e63f8b11e0aaa5503cdf7521fa84c92320f6e/package.json), [lockfile](https://raw.githubusercontent.com/senotte/ai-productivity-hub/323e63f8b11e0aaa5503cdf7521fa84c92320f6e/bun.lock). These are recorded versions, not a fresh installation or successful-build claim.


### dependencies

| Package | Declared range | Recorded lock resolution |
| --- | --- | --- |
| `@hookform/resolvers` | `^5.2.2` | `5.2.2` |
| `@radix-ui/react-accordion` | `^1.2.12` | `1.2.12` |
| `@radix-ui/react-alert-dialog` | `^1.1.15` | `1.1.15` |
| `@radix-ui/react-aspect-ratio` | `^1.1.8` | `1.1.8` |
| `@radix-ui/react-avatar` | `^1.1.11` | `1.1.11` |
| `@radix-ui/react-checkbox` | `^1.3.3` | `1.3.3` |
| `@radix-ui/react-collapsible` | `^1.1.12` | `1.1.12` |
| `@radix-ui/react-context-menu` | `^2.2.16` | `2.2.16` |
| `@radix-ui/react-dialog` | `^1.1.15` | `1.1.15` |
| `@radix-ui/react-dropdown-menu` | `^2.1.16` | `2.1.16` |
| `@radix-ui/react-hover-card` | `^1.1.15` | `1.1.15` |
| `@radix-ui/react-label` | `^2.1.8` | `2.1.8` |
| `@radix-ui/react-menubar` | `^1.1.16` | `1.1.16` |
| `@radix-ui/react-navigation-menu` | `^1.2.14` | `1.2.14` |
| `@radix-ui/react-popover` | `^1.1.15` | `1.1.15` |
| `@radix-ui/react-progress` | `^1.1.8` | `1.1.8` |
| `@radix-ui/react-radio-group` | `^1.3.8` | `1.3.8` |
| `@radix-ui/react-scroll-area` | `^1.2.10` | `1.2.10` |
| `@radix-ui/react-select` | `^2.2.6` | `2.2.6` |
| `@radix-ui/react-separator` | `^1.1.8` | `1.1.8` |
| `@radix-ui/react-slider` | `^1.3.6` | `1.3.6` |
| `@radix-ui/react-slot` | `^1.2.4` | `1.2.4` |
| `@radix-ui/react-switch` | `^1.2.6` | `1.2.6` |
| `@radix-ui/react-tabs` | `^1.1.13` | `1.1.13` |
| `@radix-ui/react-toggle` | `^1.1.10` | `1.1.10` |
| `@radix-ui/react-toggle-group` | `^1.1.11` | `1.1.11` |
| `@radix-ui/react-tooltip` | `^1.2.8` | `1.2.8` |
| `@tailwindcss/vite` | `^4.2.1` | `4.2.4` |
| `@tanstack/react-query` | `^5.101.1` | `5.101.1` |
| `@tanstack/react-router` | `^1.170.16` | `1.170.16` |
| `@tanstack/react-start` | `^1.168.26` | `1.168.26` |
| `@tanstack/router-plugin` | `^1.168.18` | `1.168.18` |
| `class-variance-authority` | `^0.7.1` | `0.7.1` |
| `clsx` | `^2.1.1` | `2.1.1` |
| `cmdk` | `^1.1.1` | `1.1.1` |
| `date-fns` | `^4.1.0` | `4.1.0` |
| `embla-carousel-react` | `^8.6.0` | `8.6.0` |
| `input-otp` | `^1.4.2` | `1.4.2` |
| `lucide-react` | `^0.575.0` | `0.575.0` |
| `react` | `^19.2.0` | `19.2.5` |
| `react-day-picker` | `^9.14.0` | `9.14.0` |
| `react-dom` | `^19.2.0` | `19.2.5` |
| `react-hook-form` | `^7.71.2` | `7.73.1` |
| `react-resizable-panels` | `^4.6.5` | `4.10.0` |
| `recharts` | `^2.15.4` | `2.15.4` |
| `sonner` | `^2.0.7` | `2.0.7` |
| `tailwind-merge` | `^3.5.0` | `3.5.0` |
| `tailwindcss` | `^4.2.1` | `4.2.4` |
| `tw-animate-css` | `^1.3.4` | `1.4.0` |
| `vaul` | `^1.1.2` | `1.1.2` |
| `vite-tsconfig-paths` | `^6.0.2` | `6.1.1` |
| `zod` | `^3.24.2` | `3.25.76` |


### devDependencies

| Package | Declared range | Recorded lock resolution |
| --- | --- | --- |
| `@eslint/js` | `^9.32.0` | `9.39.4` |
| `@lovable.dev/vite-tanstack-config` | `^2.7.4` | `2.7.4` |
| `@types/node` | `^22.16.5` | `22.19.17` |
| `@types/react` | `^19.2.0` | `19.2.14` |
| `@types/react-dom` | `^19.2.0` | `19.2.3` |
| `@vitejs/plugin-react` | `^5.2.0` | `5.2.0` |
| `eslint` | `^9.32.0` | `9.39.4` |
| `eslint-config-prettier` | `^10.1.1` | `10.1.8` |
| `eslint-plugin-prettier` | `^5.2.6` | `5.5.5` |
| `eslint-plugin-react-hooks` | `^5.2.0` | `5.2.0` |
| `eslint-plugin-react-refresh` | `^0.4.20` | `0.4.26` |
| `globals` | `^15.15.0` | `15.15.0` |
| `nitro` | `3.0.260603-beta` | `3.0.260603-beta` |
| `prettier` | `^3.7.3` | `3.8.3` |
| `typescript` | `^5.8.3` | `5.9.3` |
| `typescript-eslint` | `^8.56.1` | `8.59.0` |
| `vite` | `^8.0.16` | `8.0.16` |


## Appendix C. Complete observed CSS token values

The tables document factual variable names and values. They are not a recommendation to reuse the whole palette or assume every pair passes contrast requirements. `--radius` is inherited into dark mode.


### Legacy HSL channels

Source: [src/index.css](https://raw.githubusercontent.com/Kinanqazan/Navio/95d05da0accabe1ba296178d9564036089823322/src/index.css).

| Token | Light | Dark |
| --- | --- | --- |
| `--background` | `0 0% 100%` | `222.2 84% 4.9%` |
| `--foreground` | `222.2 84% 4.9%` | `210 40% 98%` |
| `--card` | `0 0% 100%` | `222.2 84% 4.9%` |
| `--card-foreground` | `222.2 84% 4.9%` | `210 40% 98%` |
| `--popover` | `0 0% 100%` | `222.2 84% 4.9%` |
| `--popover-foreground` | `222.2 84% 4.9%` | `210 40% 98%` |
| `--primary` | `222.2 47.4% 11.2%` | `210 40% 98%` |
| `--primary-foreground` | `210 40% 98%` | `222.2 47.4% 11.2%` |
| `--secondary` | `210 40% 96.1%` | `217.2 32.6% 17.5%` |
| `--secondary-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` |
| `--muted` | `210 40% 96.1%` | `217.2 32.6% 17.5%` |
| `--muted-foreground` | `215.4 16.3% 46.9%` | `215 20.2% 65.1%` |
| `--accent` | `210 40% 96.1%` | `217.2 32.6% 17.5%` |
| `--accent-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` |
| `--destructive` | `0 84.2% 60.2%` | `0 62.8% 30.6%` |
| `--destructive-foreground` | `210 40% 98%` | `210 40% 98%` |
| `--border` | `214.3 31.8% 91.4%` | `217.2 32.6% 17.5%` |
| `--input` | `214.3 31.8% 91.4%` | `217.2 32.6% 17.5%` |
| `--ring` | `222.2 84% 4.9%` | `212.7 26.8% 83.9%` |
| `--radius` | `0.5rem` | Inherits light value |
| `--sidebar-background` | `0 0% 98%` | `240 5.9% 10%` |
| `--sidebar-foreground` | `240 5.3% 26.1%` | `240 4.8% 95.9%` |
| `--sidebar-primary` | `240 5.9% 10%` | `224.3 76.3% 48%` |
| `--sidebar-primary-foreground` | `0 0% 98%` | `0 0% 100%` |
| `--sidebar-accent` | `240 4.8% 95.9%` | `240 3.7% 15.9%` |
| `--sidebar-accent-foreground` | `240 5.9% 10%` | `240 4.8% 95.9%` |
| `--sidebar-border` | `220 13% 91%` | `240 3.7% 15.9%` |
| `--sidebar-ring` | `217.2 91.2% 59.8%` | `217.2 91.2% 59.8%` |


### TanStack complete OKLCH colours

Source: [src/styles.css](https://raw.githubusercontent.com/senotte/ai-productivity-hub/323e63f8b11e0aaa5503cdf7521fa84c92320f6e/src/styles.css).

| Token | Light | Dark |
| --- | --- | --- |
| `--radius` | `0.625rem` | Inherits light value |
| `--background` | `oklch(1 0 0)` | `oklch(0.129 0.042 264.695)` |
| `--foreground` | `oklch(0.129 0.042 264.695)` | `oklch(0.984 0.003 247.858)` |
| `--card` | `oklch(1 0 0)` | `oklch(0.208 0.042 265.755)` |
| `--card-foreground` | `oklch(0.129 0.042 264.695)` | `oklch(0.984 0.003 247.858)` |
| `--popover` | `oklch(1 0 0)` | `oklch(0.208 0.042 265.755)` |
| `--popover-foreground` | `oklch(0.129 0.042 264.695)` | `oklch(0.984 0.003 247.858)` |
| `--primary` | `oklch(0.208 0.042 265.755)` | `oklch(0.929 0.013 255.508)` |
| `--primary-foreground` | `oklch(0.984 0.003 247.858)` | `oklch(0.208 0.042 265.755)` |
| `--secondary` | `oklch(0.968 0.007 247.896)` | `oklch(0.279 0.041 260.031)` |
| `--secondary-foreground` | `oklch(0.208 0.042 265.755)` | `oklch(0.984 0.003 247.858)` |
| `--muted` | `oklch(0.968 0.007 247.896)` | `oklch(0.279 0.041 260.031)` |
| `--muted-foreground` | `oklch(0.554 0.046 257.417)` | `oklch(0.704 0.04 256.788)` |
| `--accent` | `oklch(0.968 0.007 247.896)` | `oklch(0.279 0.041 260.031)` |
| `--accent-foreground` | `oklch(0.208 0.042 265.755)` | `oklch(0.984 0.003 247.858)` |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` |
| `--destructive-foreground` | `oklch(0.984 0.003 247.858)` | `oklch(0.984 0.003 247.858)` |
| `--border` | `oklch(0.929 0.013 255.508)` | `oklch(1 0 0 / 10%)` |
| `--input` | `oklch(0.929 0.013 255.508)` | `oklch(1 0 0 / 15%)` |
| `--ring` | `oklch(0.704 0.04 256.788)` | `oklch(0.551 0.027 264.364)` |
| `--chart-1` | `oklch(0.646 0.222 41.116)` | `oklch(0.488 0.243 264.376)` |
| `--chart-2` | `oklch(0.6 0.118 184.704)` | `oklch(0.696 0.17 162.48)` |
| `--chart-3` | `oklch(0.398 0.07 227.392)` | `oklch(0.769 0.188 70.08)` |
| `--chart-4` | `oklch(0.828 0.189 84.429)` | `oklch(0.627 0.265 303.9)` |
| `--chart-5` | `oklch(0.769 0.188 70.08)` | `oklch(0.645 0.246 16.439)` |
| `--sidebar` | `oklch(0.984 0.003 247.858)` | `oklch(0.208 0.042 265.755)` |
| `--sidebar-foreground` | `oklch(0.129 0.042 264.695)` | `oklch(0.984 0.003 247.858)` |
| `--sidebar-primary` | `oklch(0.208 0.042 265.755)` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-primary-foreground` | `oklch(0.984 0.003 247.858)` | `oklch(0.984 0.003 247.858)` |
| `--sidebar-accent` | `oklch(0.968 0.007 247.896)` | `oklch(0.279 0.041 260.031)` |
| `--sidebar-accent-foreground` | `oklch(0.208 0.042 265.755)` | `oklch(0.984 0.003 247.858)` |
| `--sidebar-border` | `oklch(0.929 0.013 255.508)` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | `oklch(0.704 0.04 256.788)` | `oklch(0.551 0.027 264.364)` |


## Appendix D. Complete legacy Tailwind theme configuration

Source: [immutable configuration](https://raw.githubusercontent.com/Kinanqazan/Navio/95d05da0accabe1ba296178d9564036089823322/tailwind.config.ts). The source repository reports an MIT licence. This is the historical configuration; adapt it only for a matching Tailwind 3 project.

```ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

## Appendix E. Modern theme registration and scaffold settings

Source: [immutable stylesheet](https://raw.githubusercontent.com/senotte/ai-productivity-hub/323e63f8b11e0aaa5503cdf7521fa84c92320f6e/src/styles.css). This table records the mapping, not a redistributable copy of the complete source.

| Tailwind theme variable | Mapped value |
| --- | --- |
| `--radius-sm` | `calc(var(--radius) - 4px)` |
| `--radius-md` | `calc(var(--radius) - 2px)` |
| `--radius-lg` | `var(--radius)` |
| `--radius-xl` | `calc(var(--radius) + 4px)` |
| `--radius-2xl` | `calc(var(--radius) + 8px)` |
| `--radius-3xl` | `calc(var(--radius) + 12px)` |
| `--radius-4xl` | `calc(var(--radius) + 16px)` |
| `--color-background` | `var(--background)` |
| `--color-foreground` | `var(--foreground)` |
| `--color-card` | `var(--card)` |
| `--color-card-foreground` | `var(--card-foreground)` |
| `--color-popover` | `var(--popover)` |
| `--color-popover-foreground` | `var(--popover-foreground)` |
| `--color-primary` | `var(--primary)` |
| `--color-primary-foreground` | `var(--primary-foreground)` |
| `--color-secondary` | `var(--secondary)` |
| `--color-secondary-foreground` | `var(--secondary-foreground)` |
| `--color-muted` | `var(--muted)` |
| `--color-muted-foreground` | `var(--muted-foreground)` |
| `--color-accent` | `var(--accent)` |
| `--color-accent-foreground` | `var(--accent-foreground)` |
| `--color-destructive` | `var(--destructive)` |
| `--color-destructive-foreground` | `var(--destructive-foreground)` |
| `--color-border` | `var(--border)` |
| `--color-input` | `var(--input)` |
| `--color-ring` | `var(--ring)` |
| `--color-ring-offset-background` | `var(--background)` |
| `--color-chart-1` | `var(--chart-1)` |
| `--color-chart-2` | `var(--chart-2)` |
| `--color-chart-3` | `var(--chart-3)` |
| `--color-chart-4` | `var(--chart-4)` |
| `--color-chart-5` | `var(--chart-5)` |
| `--color-sidebar` | `var(--sidebar)` |
| `--color-sidebar-foreground` | `var(--sidebar-foreground)` |
| `--color-sidebar-primary` | `var(--sidebar-primary)` |
| `--color-sidebar-primary-foreground` | `var(--sidebar-primary-foreground)` |
| `--color-sidebar-accent` | `var(--sidebar-accent)` |
| `--color-sidebar-accent-foreground` | `var(--sidebar-accent-foreground)` |
| `--color-sidebar-border` | `var(--sidebar-border)` |
| `--color-sidebar-ring` | `var(--sidebar-ring)` |

Additional observed settings:

- Tailwind import disables automatic source discovery and explicitly scans `../src`.
- `tw-animate-css` is imported.
- The dark variant uses `&:is(.dark *)`.
- Global borders read the border theme variable; body uses background and foreground theme variables.
- No font-family override, web-font import, or custom breakpoint declaration appears in the stylesheet.
- `components.json` selects `new-york`, `slate`, CSS variables, Lucide icons, TSX, and `rsc: false`.
- The Vite configuration uses the Lovable wrapper; its comments describe React/TanStack/Tailwind/Nitro integration and warn against duplicate plugins.

## Appendix F. Audit method and limits

Official product documentation was checked for current framework, capability, and scope claims. Public alleged prompts were treated as artifacts rather than authenticated internal policy. Package declarations were compared with an npm lockfile for the legacy snapshot and a Bun lockfile for the TanStack snapshot. Initial-commit metadata was checked, and synthetic date metadata was explicitly excluded from release chronology. CSS values and mappings above were extracted from those immutable files.

No private Lovable prompt, private training set, hidden ranking system, or universal live default manifest was accessed. The investigation did not run a controlled Lovable-versus-Claude/Codex design benchmark. The supplied rules are ready to copy, but their effect should be measured using the proposed evaluations.

The version inventories and token facts are research observations. For an open-source starter, choose maintained compatible releases, commit the active lockfile, verify the starter in its target environment, and preserve third-party licence notices for any source you redistribute.
