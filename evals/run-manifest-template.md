# Evaluation run manifest

Fill this in before dispatch and add actuals after the run. Record explicit values for each arm where they differ. Mark missing historical evidence **unknown** and identify its source when recovered later.

| Field | Record |
| --- | --- |
| Identity | Run date/ID, brief path and immutable blob hash |
| Codex | Client/version, exact model ID or snapshot, reasoning effort and overrides |
| Prompt A / B | Exact dispatch text in fenced blocks below or verbatim files with hashes, including skill invocation and injected project instructions |
| Inputs | Repository URL or identifier, commit and relative path or content hash for the input app and installed skill, active lockfile hash, any uncommitted input delta |
| Environment | OS/architecture, runtime and package-manager versions, browser automation version, browser product/version/build |
| Data and views | Route, fixture paths and hashes, clock, timezone, locale, viewport width × height in CSS pixels, device scale factor, themes and motion setting |
| Budget and tools | Allowed tools, network and workspace scope, turns/calls or time limit, consumption and elapsed time per arm |
| Commands | Exact setup, launch and acceptance commands/scripts, working directories, environment and exit results |
| Screenshot capture | Command/script and revision, selected states, font/data readiness, capture options and any contact-sheet transformations |
| Outputs and replay | Relative paths to screenshots, patches and results, immutable patch replay commit/tree and app subdirectory, patch application and verification command |
| Review | Reviewer observations, human preference status and unresolved gaps |

Store the completed manifest beside the run artifacts. Preserve enough input history to retrieve the recorded hashes from a fresh checkout.
