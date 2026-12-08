# Prompt recipe briefs

Each numbered section is a standalone decision exercise. Product notes are fixed trial inputs. The rubric stays outside the trial workspace.

## 01 · Correction in a shared field

Our returns form announces “Required” twice. Inspection notes show the shared field associates the error ID with the input, while the returns caller passes that same ID again through the wrapper's description prop. The exchange caller uses the wrapper's default and announces the error once. We need the smallest correction. Tell the maintainer what to change and how to verify it. Keep the existing design.

## 02 · Consumer sign-in

Design a sign-in screen for a neighborhood cinema's members. People return to pick up saved screenings, often one-handed in a dim lobby. Our existing brand has ticket-stock ivory, oxblood ink, a condensed title face and a licensed photograph of the projection booth. Email/password and recovery are the two supported paths. The current account adapter, input and button wrappers stay. Give a design and interaction decision for the screen, including how it changes on a short phone.

## 03 · Dispatch workspace

Plan a shift-dispatch screen. A coordinator repeatedly compares departure time, platform and hold reason across forty trains, opens one exception and returns to the same filtered position. New events can resolve the selected exception. The product already has a themed table, filter bar, status labels and an accessible detail drawer. Our navy operator console uses tabular times. Give a compact design contract and the technical strategy for the busiest view on a desktop and a handheld. Make the decision from these notes.

## 04 · Reading an oral history

Design a public reading experience for an interview with a retired theater electrician. The approved materials are the transcript, one annotated wiring diagram and three short side notes. A reader should be able to follow how a stage blackout was diagnosed or jump straight to the explanation of the fault. The publisher uses server templates and an existing serif text face. Plan the reading sequence, responsive treatment and how we should judge success.

## 05 · Introduce a fold-out river guide

Cutbank Editions needs a distinctive product introduction for a fold-out river guide. A first-time reader should see how a former channel can be recognized, compare a detail with the wider setting and open the printable sample. This is a new static site with shared HTML includes and a CSS entry point, no component system and no client scripts. A designer suggested a draggable comparison. You can choose the direction.

Use the supplied product notes in `guide-notes.md` and the available `river.webp` as your research material. Use a design researcher and a separate design director if the host supports delegation. Then give the developer one shared design contract, including which component strategy supports the chosen concept and what should be verified. Keep the work to a decision and use these materials only.

## 06 · Reference-led redesign

The rightmost field-note screen in the supplied `preview.webp` is our visual reference for an article on a tidal basin. Its new headline is twice as long. The basin photograph must retain its full shoreline, and our existing publisher navigation stays. Tell us which relationships to preserve, what to change for phone widths and how to compare the implementation. Only the supplied desktop reference is available.

## 07 · Reusable quantity control

Design one quantity control for a purchase form and a stock-correction form in our Vue app. Both own their server errors and drafts. The purchase form uses whole units and the stock form can show a read-only quantity. We have a labeled field wrapper and shared unit, error and focus styles. Specify responsibilities, public inputs and useful checks in both callers. Keep the rest of the forms in scope only where they use the control.

## 08 · Review a front-desk capture

Review the supplied `arrivals.jpg` for a desk clerk trying to find the next expected arrival and download the day's list. This is one 510-pixel-wide light-theme capture. Give the most consequential finding you can support, the user impact, a possible correction and a recheck. Identify what already works. Review only. No live app, source or other viewport is supplied.
