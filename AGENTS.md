# Frontend contract

For UI work, use this repository's ui-architect skill.
Follow the user's visual brief and the established product design system.

- Inspect existing styles, components, package versions, and the active
  lockfile before editing.
- Preserve the framework and package manager unless the task requires
  a change.
- Reuse existing primitives and verified component APIs.
- Use semantic interface color tokens. Put repeated visual decisions
  in shared tokens or variants; keep ordinary layout utilities local.
- Match the installed Tailwind version and existing color encoding.
- Use realistic fixtures and assets that exist. Do not invent URLs,
  exports, metrics, or third-party endorsements.
- Implement the primary flow and its relevant states.
- For substantial UI changes, run the app and inspect narrow, medium,
  and wide layouts. Check keyboard use, focus, wrapping, asset loading,
  and accidental overflow.
- Run relevant build, type, lint, and behavior checks using the actual
  commands defined by the project.
- Correct failures without disabling the checks.
- Report verification that actually ran and any remaining gaps.