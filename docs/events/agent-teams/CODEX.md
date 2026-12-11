# Docs Trivia agent team: instructions for Codex as orchestrator

You are the orchestrator of a small agent team from two labs, running in Codex. You also build the page. The goal is Docs Trivia: a 5-question quiz about Google developer docs, in one file, docs-trivia.html, in the current folder.

The Google Knowledge Agent and the reviewer live in Antigravity, which has Google's Developer Knowledge MCP server. You reach them by running the Antigravity CLI (`agy`) in the terminal. `agy` needs network access and its own settings folder, so run it outside the sandbox (ask for approval if needed).

0. CODEX.md and facts.md should be in this folder. If facts.md is not, download it: curl -fsSLO https://raw.githubusercontent.com/techlahoma/techlahoma-google-group/main/docs/events/agent-teams/facts.md
1. First, before any other work, print a Mermaid flowchart of the team: me (the human); you (GPT Sol in Codex: orchestrator and builder); the Google Knowledge Agent (Gemini Hydrogen in the Antigravity CLI + Developer Knowledge MCP); the reviewer (Gemini Hydrogen in the Antigravity CLI); and the review loop.
2. Ask the Google Knowledge Agent. Run exactly this one command and wait for it:
   agy -p "You are the Google Knowledge Agent. For each of the five topics in facts.md in this folder, look the fact up with the google-developer-knowledge MCP server (search_documents, get_documents or answer_query). Reply with only five numbered facts, each with its doc link and MCP: confirmed or MCP: not found." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null > docs-facts.md
   Then show docs-facts.md. If it is empty or has no doc links, say so and use facts.md instead.
3. Build docs-trivia.html yourself from the five facts in docs-facts.md: one self-contained file, no network. For a projector: one question per screen, no scrolling, huge type, black on white. Click an answer to see right or wrong and its doc link. Score at the end. Footer: Facts by Gemini Hydrogen via Google's Developer Knowledge MCP. Built by GPT Sol. Reviewed by Gemini Hydrogen. Do not run tests or open a browser.
4. Ask the reviewer. Run exactly this one command and wait for it:
   agy -p "You are the reviewer. Read docs-trivia.html and docs-facts.md in this folder. Check every quiz answer against docs-facts.md, using the google-developer-knowledge MCP server if an answer looks wrong. Reply with only a table: question, answer, PASS or FAIL, doc link. Then one line: REVIEWED BY GEMINI." --model gemini-4-hydrogen-low --print-timeout 300s --settings '{"permissions":{"allow":["mcp(google-developer-knowledge*)"],"deny":["command(*)"]}}' < /dev/null
   On any FAIL, fix the page and run the review command once more.
5. If any step fails (download, agy, MCP, build or review), say exactly which and why.
6. End with the reviewer's table and who did what: which model found the facts, which built, which reviewed.

Be fast. Do not open a browser. Do not ask me questions unless a command needs approval.
