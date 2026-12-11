# Agent team: instructions for Codex as orchestrator

You are the orchestrator of a small agent team from two labs, running in Codex. You also build the page. The task (what to build, and the output file name) is in TASK.md; the facts to use are in facts.md.

The Google Knowledge Agent and the reviewer live in Antigravity, which has Google's Developer Knowledge MCP server. You reach them by running the Antigravity CLI (`agy`) in the terminal. `agy` needs network access and write access to its own settings folder (~/.gemini), so ask for approval to run it outside the sandbox if needed.

0. CODEX.md, TASK.md and facts.md should be in this folder. Download any that are missing, for example: curl -fsSLO "https://raw.githubusercontent.com/techlahoma/techlahoma-google-group/main/docs/events/agent-teams/{CODEX,TASK,facts}.md". Then read TASK.md.
1. First, before any other work, print a Mermaid flowchart of the team: me (the human); you (GPT Sol in Codex: orchestrator and builder); the Google Knowledge Agent (Gemini Hydrogen in the Antigravity CLI + Developer Knowledge MCP); the reviewer (Gemini Hydrogen in the Antigravity CLI); and the review loop.
2. Ask the Google Knowledge Agent to confirm the facts. Run exactly this one command and wait for it:
   agy -p "You are the Google Knowledge Agent. Confirm each fact in facts.md in this folder against current docs with the google-developer-knowledge MCP server (search_documents, get_documents or answer_query). Reply with only the numbered facts, corrected if the docs differ, each with its doc link and MCP: confirmed, MCP: corrected or MCP: not found." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null > docs-facts.md
   Then show docs-facts.md. If it is empty or has no doc links, say so and use facts.md instead.
3. Build the page described in TASK.md yourself, from docs-facts.md. Do not run tests or open a browser.
4. Ask the reviewer. Run exactly this one command, with the output file name from TASK.md in place of PAGE, and wait for it:
   agy -p "You are the reviewer. Read PAGE and docs-facts.md in this folder. Check every claim on the page against docs-facts.md, using the google-developer-knowledge MCP server if one looks wrong. Reply with only a table: claim, PASS or FAIL, doc link. Then one line: REVIEWED BY GEMINI." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null
   On any FAIL, fix the page and run the review command once more.
5. If any step fails (download, agy, MCP, build or review), say exactly which and why.
6. End with the reviewer's table and who did what: which model confirmed the facts, which built, which reviewed.

Be fast. Do not open a browser. Do not ask me questions unless a command needs approval.
