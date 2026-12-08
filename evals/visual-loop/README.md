# Visual feedback loop follow-up

The audit baseline was `58177f4b97fa2c8f60de17f9681f09a317c4b644`. All seven original agents reported blocked preview or browser access. Their patches and later external inspections establish what was generated and how those outputs behaved under review. They leave the generation agents’ visual feedback loop unverified. The historical 49/50 functional and layout result, original switch click failure and 320px clipped repair-note placeholder are retained. [v2 findings](../v2/findings.md) · [Immutable runner and reviewer](../v2/runs.md#retrieve-the-historical-programs)

## Component preflight · 8 December 2026

The runner prepared the same neutral app used for the workshop brief, installed a frozen copy of the updated skill, and dispatched a preflight in that app's Git root. It used the same Codex CLI executable, command arguments, workspace-write sandbox, environment and installed Playwright path as the intended generation turn. The model was `gpt-6.2-astra` with medium reasoning. The budget was 180 seconds for preflight and 720 seconds for the conditional component turn. The preflight finished in 11.9 seconds. [Exact prompt, command, context audit and step outcomes](results/component/04-component--skill/preflight.json) · [Frozen skill delta](results/component/installed-skill.patch.gz)

| Agent-side step | Observed outcome |
| --- | --- |
| Build the input app | Passed. The input tree was `c597c4dbc872b897491b21551bb9f94991a8f3f4`. |
| Start the preview | Vite received `listen EPERM` when binding to `127.0.0.1:4514`. |
| Launch the supported browser | macOS denied Chromium’s Mach-port registration with `Permission denied (1100)`. |
| Navigate, save and open the screenshot | Unexecuted because the preview and browser could not start. No screenshot was produced. |

**Component trial status: unexecuted.** The generation prompt was never dispatched. There is no new component patch, viewed screenshot, or observed repair. The original component remains available with its [retained 320px render](../v2/results/04-component--skill/review/320-light.jpg). The external reviewer’s successful Chromium launch is separate from the generation preflight.

The [probe](probe.mjs) builds the actual trial input, starts its Vite preview, launches its installed Chromium and navigates to the app. On success it saves a screenshot under the trial's ignored `test-results/preflight/` directory. A random code appears only in the rendered capture. The agent opens the image and reads it back; the runner checks its digest. Both stages use the same CLI invocation in distinct turns. A failure at any required step keeps the visual generation prompt undispatched. Use a fresh workspace and results directory for a new attempt in an environment configured to support this workflow.

```sh
trials=$(mktemp -d)
results=$(mktemp -d)
python3 evals/v2/run.py prepare "$trials" "$results" --arm 04-component--skill
python3 evals/v2/run.py generate "$trials" "$results" --arm 04-component--skill --seconds 720
```

## Supplemental external reviewer checks

A fresh replay reproduced the frozen kiln output tree `29906ffc3a70e4811b40faa0175b25656b8a795c`, and its production build and type check passed. In Chromium 159.0.8154.6, Space on “Ready only” filtered the queue. Enter on the first firing action changed Ash glaze tests to Firing and returned focus to the filter. Clicking the visible checkbox label restored the full queue with one eligible load and 30 total pieces. All seven assertions passed with zero observed page or resource errors. [Revision 2 report and captures](results/operations/checks.json)

A controlled copy of the built output exercised the same action and injected three errors only when the checkbox changed. The new reviewer recorded a JavaScript exception, a failed request and an HTTP 404 on the interaction page at 390 × 844. All seven case assertions still passed, and the reviewer exited 1 because of the recorded errors. The test verifies both the outcome and the phase and state attributed to each event. [Regression result](results/post-action-errors.json) · [Focused test](test-reviewer.mjs)

The revised reviewer also exercised the four other skill-assisted v2 outputs with disposable captures. The account flow passed eight checks, reading passed six, the component passed seven and the CSV change passed eight. Each output matched its recorded Git tree. These automated checks leave the observed component placeholder clipping and the human preference decision open.

Reproduce from the repository root with Python 3.12+, npm and the locked Playwright Chromium installed. Use fresh destinations for the captures and result.

```sh
trials=$(mktemp -d)
output=$(mktemp -d)
python3 evals/v2/run.py prepare "$trials" evals/v2/results --arm 01-operations--skill
python3 evals/v2/run.py replay "$trials" evals/v2/results --arm 01-operations--skill
app="$trials/01-operations--skill"
(cd "$app" && npm run build)
node evals/v2/reviewer.mjs 01-operations "$app" "$output/operations"
node evals/visual-loop/test-reviewer.mjs "$app" "$output/post-action-errors.json"
```

Human preference remains pending. The [anonymous reading decision sheet](reading-decision.md) uses the retained reading pair and leaves the decision to the reviewer.
