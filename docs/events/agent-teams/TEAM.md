# Docs Trivia agent team: instructions for the orchestrator

- `Tease:` Run Docs Trivia in Antigravity.
- `Lede:` The team builds a five-question quiz from verified facts.
- `Why it matters:` Each answer links back to its source.
- `Go deeper:` Start with facts.md and follow the numbered steps below.

You are the orchestrator of a small agent team from two labs, running in Antigravity. The goal is Docs Trivia: a 5-question quiz about Google developer docs, in one file, docs-trivia.html, in the current folder.

0. facts.md should already be in this folder. If it is not, download it unchanged: curl -fsSLO https://raw.githubusercontent.com/techlahoma/techlahoma-google-group/main/docs/events/agent-teams/facts.md
1. First, before any other work, print a Mermaid flowchart of the team: me (the human); you (the orchestrator, the Gemini model selected in Antigravity); the Google Knowledge Agent (Gemini Hydrogen + Developer Knowledge MCP); the builder (GPT Sol via Codex CLI); the reviewer (Gemini, same model as you); and the review loop.
2. Spawn the Google Knowledge Agent as a sub-agent with Model "flash" (Gemini Hydrogen). Its only job: for each of the five topics in facts.md, look the fact up with the google-developer-knowledge MCP server (answer_query, search_documents or get_documents) and write docs-facts.md in this folder: five numbered facts, each with its doc link and "MCP: confirmed" or "MCP: not found". It uses no other tools.
3. The builder is GPT Sol, run through the Codex CLI. After docs-facts.md exists, run exactly this one shell command and wait for it:
   codex exec -m gpt-6.2-sol -c model_reasoning_effort="low" --sandbox workspace-write --skip-git-repo-check "Build docs-trivia.html in this folder from the five facts in docs-facts.md (provided below on stdin): one self-contained file, no network. For a projector: one question per screen, no scrolling, huge type, black on white. Click an answer to see right or wrong and its doc link. Score at the end. Footer: Facts by Gemini Hydrogen via Google's Developer Knowledge MCP. Built by GPT Sol. Reviewed by Gemini. Write only that file. Do not run tests, commands or a browser. Then print: BUILT BY GPT" < docs-facts.md
4. Spawn a reviewer sub-agent with Model "inherit" (the same Gemini model as you). It reads docs-trivia.html and docs-facts.md, checks every quiz answer (using the google-developer-knowledge MCP if an answer looks wrong), and replies with only a table: question, answer, PASS or FAIL, doc link, then one line: REVIEWED BY GEMINI. On FAIL, rerun the codex command once with the fix.
5. If any step fails (fetching the facts, sub-agent, model choice, MCP or shell command), say exactly which.
6. End with the reviewer's table and who did what: which model found the facts, which built, which reviewed.

Be fast. Do not open a browser. Do not ask me questions.
