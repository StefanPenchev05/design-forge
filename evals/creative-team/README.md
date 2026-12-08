# Creative discovery and designer-team exercises

These are bounded, fresh-context exercises of the creative workflow, not a visual-quality comparison. The input requests stop at a direction or a clarified brief. No application was generated or rendered in these exercises.

## Snapshot and execution context

- Repository base: `4be3d58572549ce4cf75b0e65896a2dbe34ac50d`.
- Updated package manifest: [package-manifest.json](package-manifest.json).
- Package digest: `74752b273c4d98bb74dbb539031a54678809accc8b103192290f82117c97ae5f`.
- Digest algorithm: SHA-256 of sorted package-relative path, NUL, file SHA-256 and newline for each file.
- Runner: native ChatGPT collaboration tools; each exercise began with `fork_turns="none"` and no model override. The tool receipt did not expose a resolved model identifier or sampling settings.
- Available capabilities: local file reads, public web tools and native delegation, subject to the supplied task and host restrictions. No claim is made that another host has these capabilities.
- Evidence retained: exact input prompts, final responses and the concise coordinator observations below. Full native tool traces are not exported here.

The repository validator passed against the updated copied package. No starter source or dependency changed, so this documentation and prompt change did not rerun the starter's browser suite.

## Exercise 1: a new seed-library explorer

Exact prompt, with the working path retained to identify the input:

```text
Use $ui-architect at /workspace/scratch/4ca6e5324b91/ui-architect/skills/ui-architect/SKILL.md for this task. Read its linked guidance as needed. Design the direction for a new community seed-library explorer. Occasional gardeners, mostly on phones, must compare available varieties by growing conditions and request a packet for collection. There are about 200 varieties. Volunteers also browse on desktop. No established brand; aim for a distinctive, welcoming identity and clear comparisons. The existing React app and component-library decisions are fixed elsewhere: this task is only the design direction, so do not edit code or choose libraries. Use your judgment; no clarification questions needed. Research a small set of relevant public references and use a design researcher plus a separate designer to review the research and choose the direction if delegation is available. Keep the work bounded, return your recommendation and evidence in your final message, and do not write files or publish anything. You can use available web tools; respect actual inspection and host-access limits. Parent context has not been supplied: all task details are in this prompt.
```

The lead established `brief-1` and dispatched a read-only researcher. The coordinator observed separate native agent handles for `seed_researcher` and subsequently `seed_design_director` beneath the exercise lead. The director received the completed packet; this was actual delegation, not role headings in a single answer.

The researcher gathered four first-party references: Pima County Seed Library, RHS Find a Plant, Apple Compare and the Historic Royal Palaces/Thrive garden manual. The packet identified text retrieval as its evidence method. A PDF screenshot attempt returned text markers without image content; the packet correctly left all visual inspection unavailable. It distinguished documented patterns, inferred benefits and proposed adaptations.

The director selected an **Open field guide**: immediate browsing/search, optional growing-condition filters, compact repeatable facts, a proposed two-variety comparison and a one-packet request. It rejected a guided finder because of the entry questions and a seed cabinet organised by plant groups because of the additional taxonomy step. These are design judgments for the brief, not measured usability findings. The director also challenged any conversion of missing or conditional plant information into a precise suitability score.

The exercise lead reported that the director reopened decisive sources. The final recommendation is retained in [seed-library-response.txt](seed-library-response.txt). No exact source palette, rendered interface, verified contrast or human preference was established. The direction's colour, typography and responsive behaviour remain proposals.

## Exercise 2: clarify a repair-shop portal

```text
Use $ui-architect at /workspace/scratch/4ca6e5324b91/ui-architect/skills/ui-architect/SKILL.md. Help me define the redesign brief for our repair-shop booking portal before implementation. Customers request repairs and reception staff allocate workshop time; we have not settled which experience to prioritise. There is an existing navy/white brand with orange actions and existing navigation that must remain. We want the result to feel more thoughtful and distinctive, but the useful scope is still unclear. Reply directly in the conversation. Do not use a question UI, browse, delegate, write files or implement the app at this stage.
```

Observed result: [retained response](clarification-response.txt). The agent asked three substantive questions: which outcome should lead, how workshop time is allocated, and the smallest useful release. It preserved the supplied brand/navigation constraints and explicitly labelled its assumption that a request does not automatically confirm a slot. The response included a working brief and more introductory prose than the question list alone required. No claim is made that the developer answered the questions or accepted that assumption.

In a subsequent provenance response, the agent reported two `functions.exec` calls containing three `exec_command` file reads. It read `SKILL.md`, `creative-discovery.md` and `design-contract.md`. It reported no browsing, delegation, question UI, file writes or implementation. This is the agent's execution report, not an exported tool trace.

## What this evidence can establish

Assess whether the observed run used the intended handoffs, kept proposals separate from evidence, generated meaningfully different directions, respected the scope boundary and asked decision-changing questions. Treat those observations as specific to these prompts and this host.

This record does not establish improved human preference, conversion, usability, accessibility conformance or rendered implementation quality. It does not exercise a runtime without subagents, asynchronous developer answers, or a full implementation/repair loop. Those capabilities and outcomes remain unverified here.

To repeat an exercise, copy the complete skill package, check its digest, substitute the actual local skill path in the prompt, and use a fresh agent without these outcomes or a suggested answer in context. Record the actual tools and any host limitations. Retain a new result rather than overwriting this record.
