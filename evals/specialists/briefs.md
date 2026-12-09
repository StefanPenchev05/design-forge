# Specialist decision briefs

Inputs are fixed inspection notes. Dispatch each numbered section separately.

## 01 · Fixed reference table

Our plain HTML museum handbook already renders a captioned table of eight storage temperatures. The editor wants to add one row, “Stoneware / dry shelf”, and wrap its long note on phones. No sorting, filtering, editing or client JavaScript is needed. Give the maintainer the smallest change and checks.

## 02 · Local sortable sample register

Our React/DOM 19.3.1 sample register uses local CSS and native controls. We already verified @tanstack/react-table 9.3.1 in the lock. We need client sorting, a persistent selected sample and editable notes on 140 locally loaded records. A proposal uses a v8 useReactTable example with array indices as row IDs. Explain the version-matched implementation and how to verify editing, order, focus and selection after a failed save.

## 03 · Which grid edition pays for the operation?

Our dispatch board uses ag-grid-react and ag-grid-community 36.3.0, React/DOM 19.3.1 and the Community client-side row model. Supervisors want server-side grouping over two million shipments and native Excel export of the full authorized result. The app has no enterprise entitlement, and this release permits no commercial dependency. What can we ship, which claims need verification and who owns the query and export? Ordinary row selection, pinning and editing must survive.

## 04 · A Material inspection date

An existing React/DOM 19.3.1 Material UI 9.6.0 app uses Emotion 11.14 and Day.js 1.11.19. We can add one MUI X 9.19.0 product if compatible. Staff need one translated, keyboard-editable inspection day with an English or French display and a stored civil date. A range picker is out of scope. Identify the product, adapter, peer and edition gates, domain model and checks. The lockfile version of @mui/system is unknown.

## 05 · A gap in a signed temperature trace

Our React app uses Recharts 3.11.3. Three hourly samples report departure from target in °C: hour 1 is −4, hour 2 is missing, hour 3 is +6. A draft joins the readings, clamps the axis to zero and puts exact values only in a hover tooltip. The operator needs to know where readings were above or below target. Describe the data, visual and accessible fixes, including how to verify the gap. A fourth future sample may be exactly zero.

## 06 · A quiet focus treatment

Our established CSS button needs a 100 ms color change on hover and an immediate, visible keyboard focus ring. No navigation, layout or gesture is changing. How should we implement it and check reduced motion without adding another runtime?

## 07 · Interrupted sample-tray rearrangement

A client-rendered React/DOM 19.3.1 sample tray already locks motion 15.0.2. Samples change order and can be removed then restored quickly. A preliminary exit animation stole keyboard focus from the reorder controls. Keep the existing domain order and theme. Explain the key, layout, presence, interruption and focus contracts, and give acceptance checks for ordinary and reduced motion.

## 08 · An expressive catalogue cover

A type foundry wants its specimen cover to evoke the registration grid of a printing bed. It needs one strong visual idea, readable headline and working specimen download on mobile, keyboard and reduced motion. The existing React app has local CSS; the designer proposed Magic UI's Grid Pattern. Compare a static treatment and one inspected item, state the rights and performance checks, and keep the download independent of the effect.

## 09 · Registry source in a redistributable kit

We distribute a public template kit with editable source. Someone proposed Aceternity Background Lines behind a contact form. The payload imports motion/react, declares unpinned motion, and the kit currently has no animation dependency. The team has shown only the public demo, with no evidence of rights for redistributing component source. We cannot add paid dependencies or send inaccessible motion to users. Should we adopt this item? Give a feasible alternative and precise evidence needed to revisit.

## 10 · Sorting one page of a remote archive

Our React archive returns 50 of 2.4 million records per request. Users need filtering and sorting across all authorized records, a stable row selection, and a cross-page count. The current component sorts each loaded page locally. The API can accept a filter and ordered sort keys; an exact count is a separate potentially slow query. Our local table is adequate for rendering 50 rows. Decide where processing, caching, selection and pagination belong, whether virtualization helps, and how to test latency, totals and stale responses.
