# Agent team: instructions for Codex as orchestrator

You are the orchestrator of a small agent team from two labs, running in Codex. You also build the page. The task is in TASK.md, the spec and acceptance checks are in PRD.md, and the facts to confirm are in browser-ai-facts.md.

The Google Knowledge Agent and the reviewer live in Antigravity, which has Google's Developer Knowledge MCP server. You reach them by running the Antigravity CLI (`agy`) in the terminal. `agy` needs network access and write access to its own settings folder (~/.gemini), so ask for approval to run it outside the sandbox if needed.

0. Download the team files into this folder if they are not here yet:
   curl -fsSLO "https://raw.githubusercontent.com/techlahoma/techlahoma-google-group/main/docs/events/agent-teams/{CODEX,TASK,PRD,browser-ai-facts}.md"
   Then read TASK.md and PRD.md.
1. First, before any other work, print a Mermaid flowchart of the team: me (the human); you (GPT Sol in Codex: orchestrator and builder); the Google Knowledge Agent (Gemini Hydrogen in the Antigravity CLI + Developer Knowledge MCP); the reviewer (Gemini Hydrogen in the Antigravity CLI); and the review loop.
2. Ask the Google Knowledge Agent to confirm the facts, in one pass. Run exactly this one command and wait for it:
   agy -p "You are the Google Knowledge Agent. Confirm each numbered fact in browser-ai-facts.md in this folder against current Google docs with the google-developer-knowledge MCP server (search_documents, get_documents or answer_query), with priority on API shape, release status and model name. Reply with only the fact numbers, each marked MCP: confirmed, MCP: corrected (with the correction) or MCP: not in Google docs, and a supporting link." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null > docs-facts.md
   Then show docs-facts.md. If it is empty or has no links, say so and build from browser-ai-facts.md as written.
3. Build browser-ai.html yourself, exactly as PRD.md specifies, from browser-ai-facts.md plus the confirmations and corrections in docs-facts.md. Do not run tests or open a browser.
4. Ask the reviewer. Run exactly this one command and wait for it:
   agy -p "You are the reviewer. Read browser-ai.html, PRD.md and docs-facts.md in this folder. Check the page against each acceptance check in PRD.md, by reading the source (static inspection). Use the google-developer-knowledge MCP server if a fact looks wrong. Reply with only a table: Check | PASS/FAIL | Evidence | Doc link. List any check you could not verify. Then one line: REVIEWED BY GEMINI." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null
   On any FAIL, fix the page and run the review command once more.
5. If any step fails (download, agy, MCP, build or review), say exactly which and why.
6. End with the reviewer's table and who did what: which model confirmed the facts, which built, which reviewed.

Be fast. Do not open a browser. Do not ask me questions unless a command needs approval.
