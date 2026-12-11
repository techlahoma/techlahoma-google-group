# Agent team demo: Docs Trivia

From the GDG Tulsa × Techlahoma DevFest talk on agent teams, December 11, 2026, by Sam Carlton.

One prompt in Antigravity starts a small team from two labs. The orchestrator draws the team as a Mermaid diagram, then:

- a **Google Knowledge Agent** (a Gemini Hydrogen sub-agent) checks five facts with Google's Developer Knowledge MCP server and writes `docs-facts.md`,
- a **builder** (GPT Sol, run through the Codex CLI) builds `docs-trivia.html`, a five-question quiz about Google developer docs,
- a **reviewer** (a Gemini sub-agent on the orchestrator's model) checks every answer and returns a PASS/FAIL table with doc links.

## Files

- [`TEAM.md`](TEAM.md): the full team instructions the orchestrator follows.
- [`facts.md`](facts.md): the five topics, each with its source page.

## What you need

- [Antigravity](https://antigravity.google/), signed in. The demo used Gemini Neon (Low) as the orchestrator.
- Google's Developer Knowledge MCP server connected in Antigravity, as set up in Google's codelab: [sam.lc/lab](https://sam.lc/lab).
- The [Codex CLI](https://github.com/openai/codex) installed and signed in, so `codex exec` works in a terminal. Without it, the builder step fails and the orchestrator should say so.

## Run it

1. Open Antigravity in a new, empty folder.
2. Paste this prompt. The `curl` line downloads `TEAM.md` and `facts.md` into the folder (curl expands `{TEAM,facts}` itself):

   ```text
   Run: curl -fsSLO "https://raw.githubusercontent.com/techlahoma/techlahoma-google-group/main/docs/events/agent-teams/{TEAM,facts}.md"
   Then read TEAM.md: you are the orchestrator it describes, so follow every step.
   Go: draw the team as a Mermaid diagram first, then build Docs Trivia in this folder.
   ```

3. Allow the steps Antigravity asks about: the `curl` download, the Developer Knowledge MCP calls, and the `codex exec` command.
4. Open `docs-trivia.html` when the reviewer's table appears.

A real run takes about two to three minutes. Sub-agent model choices in Antigravity are limited (for example `flash` or `inherit`), so read the orchestrator's last lines to see which model actually did each job.

## More

- Talk resources: [sam.lc/devfest](https://sam.lc/devfest)
- A reusable skill for organizing agent teams: [agents-assemble](https://skills.samcarlton.com/agents-assemble/introduction/)
