# Component implementation briefs

Use each numbered section independently. Project inspection notes are fixed trial inputs.

## 01 · Radix-backed shadcn dialog

Our bookings list uses a local shadcn dialog with a verified narrow focus callback on its content wrapper. Its source imports `@radix-ui/react-dialog` 1.3.4 on React 19.3.1. Escape normally returns to the opener. Completing a booking removes its opening row under the current filter. Explain where to make the correction and which behaviors to test. Two other views use the same wrapper.

## 02 · Base UI trigger

The pickup team uses React and React DOM 19.3.1 with `@base-ui/react` 1.9.0. In the action that opens a receipt dialog the new local IconAction is visually correct, but inspection shows two nested buttons. The outer primitive currently receives a JSX child. IconAction renders a native button and drops every prop except its icon. Specify the composition and ref/event contract the maintainer should implement, including how to verify keyboard opening and dismissal. Keep our styles and the existing controlled root.

## 03 · Booking day in two locales

On our React 19.3.1 booking form, staff edit a venue-local day, stored as YYYY-MM-DD. English and Arabic views use the same form state. The Arabic locale uses right-to-left layout and must display Gregorian dates. The selected packages are `react-aria-components` 1.23.0 and `@internationalized/date` 3.12.4. We need labeled, keyboard-editable date segments and an associated error. Specify the parts, state ownership, locale integration and acceptance checks. No calendar overlay is requested.

## 04 · Customized registry update

We use shadcn CLI 4.24.1. The workspace's `components.json` uses radix-nova with a UI alias pointing to our shared package. Our local Button adds a pending label, suppresses duplicate submits and forwards a ref to the underlying element. Another team sent an unversioned registry URL for a visual update. The proposal's file imports a Base UI button. Twenty call sites depend on our outline variant and link composition. How should the maintainer evaluate and apply the update?

## 05 · Native fixed choice

Our server-rendered order form already uses a labeled HTML select for a short fixed list. Add “Local collection” as a delivery choice and keep a rejected submission's value selected on the next render. The server validates allowed values. Explain the smallest change and what to verify. The application uses plain templates and CSS.

## 06 · Incompatible React peer

The receiving app's npm lockfile pins React and React DOM 16.14.0. The release freeze prohibits a major upgrade. Someone suggested `@base-ui/react` 1.9.0 for a confirmation dialog. There is already a local tested confirmation wrapper. Decide what to ship and explain the version gate and responsibilities.

## 07 · Existing non-React primitive

Two views in our Vue app use the same popover wrapper and scoped design tokens. Only the returns view loses the active filter after dismissal. Its caller clears the selected ID whenever the popover closes. What should the maintainer investigate and change? Preserve the existing framework and normal dismissal behavior in the other view.
