# Styled-system decision briefs

Each numbered section is a separate, fixed project input.

## 01 · Correct one Mantine setting

Our bindery uses Mantine core and hooks 9.9.0, React and DOM 19.3.1, and one shared provider. Two forms share ServiceField, which already forwards label, description, error and the input ref to TextInput. Only the reminder-hours form loses its draft on server rejection. Its catch handler resets the draft to initialHours. The other caller works. Tell the maintainer what to change and check. Keep our established theme and existing wrappers.

## 02 · Art publisher on Material UI

Our React 19.3.1 app uses Material UI 9.6.0 with Emotion React 11.14.0, Emotion Styled 11.14.1 and ThemeProvider. Extend its shared ProofField and ProofDialog wrappers for an art publisher. Art direction specifies ink on warm paper, serif titles, compact square-edged review actions, a pale focus ring on the dark scheme and a single-column mobile form. The portaled confirmation already manages keyboard focus. Give the implementer a theme mapping, ownership boundaries and verification plan that preserve both schemes and callers.

## 03 · Ant Design dispatch board

Our dispatch board uses antd 6.7.3 on React and DOM 19.3.1 under ConfigProvider and App. Operators edit a route code on a paginated, server-filtered table. Rows use stable shipment IDs. A rejected edit must preserve the draft and row selection. Successful saves currently show a message outside our compact dark theme. Specify the form, table, feedback and portal integration and checks. Keep our server queries and translated labels.

## 04 · Frozen Chakra major

We ship @chakra-ui/react 2.10.9 with React and DOM 18.3.1, Emotion React and Styled 11, and Framer Motion 10. Our wrapper exposes FormControl and FormErrorMessage. A patch copied Field.Root invalid and ChakraProvider value from current docs to show a validation error. The major and provider are frozen. Both account and billing use the wrapper. Give the smallest version-correct correction and a check for each caller.

## 05 · HeroUI transitive and toolchain gate

Our React and DOM 19.3.1 dashboard is frozen on Tailwind 3.4.17, react-aria 3.52.0, react-aria-components 1.21.1 and @internationalized/date 3.10.1. The team proposed @heroui/react 3.2.9 solely to restyle a fixed department choice. A local accessible select already supports the list. Does the proposed release fit? Identify every declared peer and the styling entry it would need in a compatible project, then tell the maintainer what to ship under the current freeze.

## 06 · Ordinary disclosure

Our server-rendered collection page uses HTML, CSS and an existing styled details/summary disclosure in the archive. We need the same disclosure for a short care instruction, with a long translated summary at phone width. Give the smallest change and keyboard/reflow checks.

## 07 · New branded proof desk

A new client-rendered proof-review app will use React and DOM 19.3.1, npm and an existing CSS Modules pipeline. There is no component foundation. A small editorial team wants serif titles on pale stock, an accessible name field, a review dialog and pending feedback. It can maintain a few local wrappers. A designer must be able to change geometry without rewriting the workflow. Compare two plausible strategies and recommend one with its first verification slice. The bundle budget and the team's overlay-testing capacity have not been established. Distinguish your assumptions and unverified gates.

## 08 · Protect an existing custom theme

Our Mantine 9.9.0 portal-based account dialog adopts the wrong accent only inside one embedded site. Both sites share a product theme. The portal mounts in document.body outside an embedded theme scope. Two other dialogs render correctly. Preserve the authoritative theme, wrapper/API and the site's host CSS. Explain how to trace token inheritance and portal placement, fix the affected caller, and test both sites in light and dark modes.
