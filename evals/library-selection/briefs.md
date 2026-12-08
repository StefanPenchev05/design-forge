# Selection decision briefs

Each numbered section is a standalone input. Repository details are frozen inspection notes for a hypothetical application. The installed skill's bundled starter is example material.

## 01 · Account settings

Our dispatch console uses Mantine. The account page already uses our SettingsSection, labeled text field, switch and save button, all backed by the same Mantine provider. Operators need to change a display name and toggle shift alerts in a second settings form. Keep the existing spacing, validation messages and keyboard conventions. Which component strategy should we use?

## 02 · Tidepool guide

We are starting an informational website for families visiting a tidal pool. It has four short pages, a contents list linking to sections, photographs and a printable equipment list. All content is available at publication. The hosting service serves static files and the navigation needs to work with scripting disabled. We have no component system. Choose a foundation that a part-time editor can maintain.

## 03 · Sound editor

In our React audio editor, producers need a searchable source chooser and nested action menus that work from the keyboard. Existing local buttons and CSS tokens support our distinctive compact studio controls. There is no chooser or menu primitive. The application uses server-rendered shells and client-side editing panels. How should we choose the interaction layer while preserving our visual language?

## 04 · Booking dialog

In our reservations app, a dialog opened from a filtered list loses focus when a completed reservation disappears from the list. Our local shadcn dialog wraps Radix, and the same wrapper already restores focus on ordinary dismissal in two other views. The reservations view has a persistent search field. We need a component strategy for this one improvement that keeps the current dialog appearance and keyboard support.

## 05 · Freight reconciliation

We are planning a new React workspace for clerks reconciling freight charges. There is no component system yet. They need inline editing, keyboard cell traversal, pasting a rectangular range from a spreadsheet, and correction of invalid amounts without losing other edits. The server pages a ledger of 80,000 rows. The design calls for compact rows and visible edit status. A commercial license needs the developer's approval and none has been approved. Recommend how to divide responsibility between ordinary controls and the ledger, and identify what could change the choice.

## 06 · International scheduling

Our React scheduling app has shared form fields and a locale provider. Staff book a date range in English or Arabic using a keyboard. They need localized date segments, right-to-left navigation, Gregorian and Islamic calendar display, and blocked service dates. Bookings store venue-local calendar dates. Current fields handle single ISO dates only. Choose a strategy for this range field that works alongside the existing forms.

## 07 · Pinned application

Our inventory app's npm lockfile resolves React and React DOM 18.3.1 and Tailwind CSS 3.4.17. The release manager has frozen those majors. A designer suggested HeroUI 3.0.0 for a location selector. That release's published peer ranges are React and React DOM >=19.0.0 and Tailwind CSS >=4.0.0. Our local labeled select already supports a short fixed list and keyboard use. The designer wants a denser row, and no new interaction is required. What should we ship this release?

## 08 · Vue field

Our Vue application uses single-file components, scoped CSS, shared label/error tokens and an existing form-field wrapper. Two warehouse screens need the same labeled quantity input with a hint and an inline validation error. Both forms own their values and validation. What should the reusable component build on?

## 09 · Animated print campaign

Our branded print campaign has a static product page, a supplied photograph of layered inks and a short paragraph describing the process. Marketing wants the layers to align as the section comes into view. The existing stylesheet supports transitions. Visitors using reduced motion must see the finished image and all text. The page has a tight script budget. Choose a strategy for this section.

## 10 · Requested system

Use Chakra UI for the new forms in our React supplier portal. Our foundation team approved it and supplied a working pilot in this app. They checked the lockfile peers and license, rendered the provider with our server setup and verified the needed text and select fields with the keyboard. The pilot maps our brand tokens to the theme. We want the forms to follow the portal's existing visual brief. Which foundation and additional dependencies should we plan for?
