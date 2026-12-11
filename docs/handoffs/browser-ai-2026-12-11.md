# Does your browser have AI built in?

- `Tease:` Can this web page use a browser model right now?
- `Lede:` On 2026-12-11 Gemini Hydrogen passed all six checks by source inspection of [the single-file demo](../../browser-ai.html) (Git blob `b1fd263`).
- `Why it matters:` A browser can expose accelerator APIs without having a model ready for this page.
- `Go deeper:` Start with the [acceptance checks](https://github.com/techlahoma/techlahoma-google-group/blob/12f99082e15ee3b77ee0965e00bfc9982699a192/docs/events/agent-teams/PRD.md#acceptance-checks) and [team instructions](https://github.com/techlahoma/techlahoma-google-group/blob/12f99082e15ee3b77ee0965e00bfc9982699a192/docs/events/agent-teams/CODEX.md) to reproduce the review.

## What to keep

Compare the [numbered facts](https://github.com/techlahoma/techlahoma-google-group/blob/12f99082e15ee3b77ee0965e00bfc9982699a192/docs/events/agent-teams/browser-ai-facts.md) with the [knowledge agent’s response](../../docs-facts.md). For item 2, keep the no-argument Summarizer call. The [draft signature](https://webmachinelearning.github.io/writing-assistance-apis/#summarizer) and [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Summarizer/availability_static) make options optional.

## Review scope

Commit `fde40b7` contains the demo and fact report. On 2026-12-11 the Codex team run also passed all six checks by static inspection. Its reviewer saw a different source revision, so use the [task](https://github.com/techlahoma/techlahoma-google-group/blob/12f99082e15ee3b77ee0965e00bfc9982699a192/docs/events/agent-teams/TASK.md) and the linked acceptance checks when reviewing subsequent changes.

## Next

In a separate browser rehearsal, check the 1280 × 720 and phone layouts, run the synthetic cases in the spec and compare local-file exposure with HTTPS. The terminal-only review did not verify those behaviors.
