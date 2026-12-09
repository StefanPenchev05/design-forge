# Maintaining design-forge

Maintain the Codex skill in [skills/design-forge/SKILL.md](skills/design-forge/SKILL.md). Keep operational references and starter assets inside that package so a repository-local installation can stand alone. Preserve the investigation as historical evidence.

For UI work, use this repository's design-forge skill. Follow the user's visual brief and the established product design system.

- Inspect existing styles, components, package versions, and the active lockfile before editing.
- Preserve the framework and package manager unless the task requires a change.
- Reuse existing primitives and verified component APIs.
- Use semantic interface color tokens. Put repeated visual decisions in shared tokens or variants and keep ordinary layout utilities local.
- Match the installed Tailwind version and existing color encoding.
- Use realistic fixtures and assets that exist. Verify URLs, exports, metrics and third-party claims.
- Implement the primary flow and its relevant states.
- For substantial UI changes, run the app and inspect narrow, medium and wide layouts. Check keyboard use, focus, wrapping, asset loading and accidental overflow.
- Run the commands in [README.md](README.md) for affected deliverables. Correct failures without disabling checks and report what actually ran and any gaps.

Keep evaluation results tied to a specific brief, input and run. Record human preferences only after human review.
