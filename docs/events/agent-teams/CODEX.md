# Agent team: instructions for Codex as orchestrator

- `Tease:` Who checks the browser AI demo?
- `Lede:` Codex builds the page and Gemini checks the facts and reviews the source.
- `Why it matters:` The step markers show where a run stopped.
- `Go deeper:` See the commands below and the acceptance checks in PRD.md.

You are the orchestrator of a small agent team from two labs, running in Codex, and you also build the page. There is exactly one task: **"Does your browser have AI?"**, built as `browser-ai.html` in the current folder. Use only these files from this folder:

- `TASK.md`: the task.
- `PRD.md`: the page spec and its acceptance checks.
- `browser-ai-facts.md`: the numbered facts to confirm and build from.

Ignore any other file in the folder (for example an older `facts.md` or `TEAM.md` from a different demo).

The Google Knowledge Agent and the reviewer live in Antigravity, which has Google's Developer Knowledge MCP server. You reach them by running the Antigravity CLI (`agy`) in the terminal. `curl` and `agy` need the network, and `agy` writes to its own settings folder (~/.gemini), so run them with network access, asking for approval to leave the sandbox if needed.

Time budget: about three minutes. Do not open a browser, start a server, or run tests. Do not ask me questions except to approve a command.

## Steps

0. **Get the files.** Run this one command (it downloads all four files; curl expands the braces itself):
   curl -fsSLO "https://raw.githubusercontent.com/techlahoma/techlahoma-google-group/main/docs/events/agent-teams/{CODEX,TASK,PRD,browser-ai-facts}.md"
   If it fails, say so and stop. Then read TASK.md, PRD.md and browser-ai-facts.md.
1. **Draw the team.** Before any other work, print a Mermaid flowchart: me (the human); you (GPT Sol in Codex: orchestrator and builder); the Google Knowledge Agent (Gemini Hydrogen in the Antigravity CLI + Developer Knowledge MCP); the reviewer (Gemini Hydrogen in the Antigravity CLI); and the review loop.
2. **Ask the Knowledge Agent.** Print the line `ASKING THE KNOWLEDGE AGENT`, then run exactly this one command and wait for it:
   agy -p "You are the Google Knowledge Agent. Confirm each numbered fact in browser-ai-facts.md in this folder against current Google docs with the google-developer-knowledge MCP server (search_documents, get_documents or answer_query), in one pass, with priority on API shape, release status and model name. Reply with only the fact numbers, each marked MCP: confirmed, MCP: corrected (with the correction) or MCP: not in Google docs, and a supporting link." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null > docs-facts.md
   Then print docs-facts.md. If it is empty or has no links, say so and build from browser-ai-facts.md as written.
3. **Build.** Write `browser-ai.html` yourself, exactly as PRD.md specifies, from browser-ai-facts.md plus the confirmations and corrections in docs-facts.md. Leave out any claim marked UNCONFIRMED or corrected away. Then print the line `BUILT BY GPT`.
4. **Ask the reviewer.** Print the line `ASKING THE GEMINI REVIEWER`, then run exactly this one command and wait for it:
   agy -p "You are the reviewer. Read browser-ai.html, PRD.md and docs-facts.md in this folder. Check the page against each acceptance check in PRD.md by reading the source (static inspection). Use the google-developer-knowledge MCP server if a fact looks wrong. Reply with only a table: Check | PASS/FAIL | Evidence | Doc link. List any check you could not verify. Then one line: REVIEWED BY GEMINI." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null
   Print the reviewer's table as it came back. On any FAIL, fix the page and run the same review command once more.
5. **If anything fails** (download, agy, MCP, build or review), say exactly which step and why.
6. **Finish** with the reviewer's table and who did what: which model confirmed the facts, which built, which reviewed.
