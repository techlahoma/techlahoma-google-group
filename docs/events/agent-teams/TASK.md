# Task: Does your browser have AI built in?

- `Tease:` Show which models are ready.
- `Lede:` Build a single page that reports model availability.
- `Why it matters:` Visitors need to know what works in their current browser.
- `Go deeper:` Read PRD.md for the checks and layout.

Build `browser-ai.html` in this folder so anyone can tell, at a glance, whether their browser exposes a built-in AI model that this page can use now.

- The full spec, layout and acceptance checks are in `PRD.md`. Build only `browser-ai.html`.
- The facts to use are in `browser-ai-facts.md`, after the Google Knowledge Agent has confirmed them (its answer is saved as `docs-facts.md`).
- The Knowledge Agent checks the numbered Google claims in one pass with the Developer Knowledge MCP server, with priority on the API shape, release status and model name. Claims outside Google's docs keep the Microsoft, MDN and standards links already given in the facts file. Keep any claim nobody could confirm out of the page copy.
- The reviewer checks the page against the acceptance checks in `PRD.md` and returns a table: **Check | PASS/FAIL | Evidence | Doc link**. Fix any FAIL and ask for one recheck. Report any skipped or unverified check.
- Aim for two to three minutes. Keep the run in the terminal; do not open a browser.
