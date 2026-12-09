# Implement the selected component

Start from the existing caller or the [selection decision](../library-selection.md). Follow an import from the feature into its local wrapper and then to the part that implements keyboard or focus behavior. Read the profile for the layer being changed. For a copied shadcn component, read the source-ownership profile and consult its actual primitive only if that behavior is involved. For an existing styled system, resolve its provider, styling entry and nearest shared variant. Open only its profile when the change depends on the system. A native control or ordinary local component can proceed directly to the [component contract](../components.md).

| What the implementation uses | Profile |
| --- | --- |
| Registry source owned and changed by the application | [shadcn/ui](shadcn.md) |
| Base UI parts and render composition | [Base UI](base-ui.md) |
| Radix primitive parts and slot composition | [Radix Primitives](radix.md) |
| React Aria Components, slots and collection identities | [React Aria Components](react-aria.md) |
| Mantine provider, component styles and scheme variables | [Mantine](mantine.md) |
| Material UI theme, styling engine and component slots | [Material UI](material-ui.md) |
| Ant Design tokens, forms, tables and contextual feedback | [Ant Design](ant-design.md) |
| Chakra UI system, semantic tokens and recipes | [Chakra UI](chakra-ui.md) |
| HeroUI major, CSS theme and compound parts | [HeroUI](heroui.md) |
| Headless table state with local markup | [TanStack Table](tanstack-table.md) |
| Module-based operational grid and row models | [AG Grid](ag-grid.md) |
| A specific Material grid, picker, chart or tree | [MUI X](mui-x.md) |
| Responsive React chart and equivalent exact values | [Recharts](recharts.md) |
| Coordinated layout, presence or gesture | [Motion](motion.md) |
| Individual registry pattern or effect | [Magic UI](magic-ui.md) or [Aceternity UI](aceternity-ui.md), according to item provenance |

**Before adapting an example.** Resolve the package and subpath in the consuming workspace. Check the active lockfile, installed manifest, exports, declarations, all peer ranges and optional-peer metadata, including peers of any newly added transitive dependency. With npm, inspect the installed tree with `npm ls --all` and use `npm explain <package>` for duplicates. Compare exact versions with the published release. A snippet matching one release does not establish support in another. Keep the existing package manager, rendering boundaries, wrapper API and theme provider.

**Ownership.** The design contract supplies visual roles, reading order, responsive behavior and motion. Primitives can implement focus, keyboard navigation or selection mechanics. The app supplies labels, domain values, validation, effects of actions, integration and a surviving focus destination. Keep behavior props and refs attached to the actual interactive node when introducing a local visual wrapper.

**Exit check.** Exercise a representative caller and an existing caller that shares the primitive. Test the actual supported themes, short viewports, keyboard paths and relevant failure states. Type checking can verify a prop signature. Focus restoration, hydration and announcement quality need their own evidence. If a capability fails, return that constraint to the affected [design decision](../design-contract.md).
