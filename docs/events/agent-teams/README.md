# Agent team demo: Does your browser have AI built in?

- `Tease:` Run the DevFest agent team demo.
- `Lede:` Use Codex and Antigravity to build a browser AI checker.
- `Why it matters:` You can compare the finished page with the evidence behind it.
- `Go deeper:` Follow the setup and launch instructions below.

From the GDG Tulsa × Techlahoma DevFest talk on agent teams, December 11, 2026, by Sam Carlton.

One prompt in Codex starts a small team from two labs:

- **GPT Sol in Codex** orchestrates: it downloads the files below, draws the team as a Mermaid diagram, and builds `browser-ai.html`, a one-file page that answers YES or NO and names the built-in AI APIs your browser exposes.
- A **Google Knowledge Agent** (Gemini Hydrogen, run through the Antigravity CLI) confirms the facts with Google's Developer Knowledge MCP server.
- A **reviewer** (Gemini Hydrogen, through the Antigravity CLI) checks the page against the acceptance checks and returns a PASS/FAIL table with doc links.

## Files (Codex team, "Does your browser have AI?")

- [`CODEX.md`](CODEX.md): the team and its steps, for Codex as orchestrator.
- [`TASK.md`](TASK.md): the task.
- [`PRD.md`](PRD.md): the page spec and acceptance checks.
- [`browser-ai-facts.md`](browser-ai-facts.md): the numbered facts the Knowledge Agent confirms.

## What you need (Codex team)

- The [Codex CLI](https://github.com/openai/codex), installed and signed in.
- [Antigravity](https://antigravity.google/) with its CLI (`agy`) signed in, and Google's Developer Knowledge MCP server connected, as set up in Google's codelab: [sam.lc/lab](https://sam.lc/lab).

## Run it (Codex team)

Open Codex in a new, empty folder and paste:

```text
Run the agent team at github.com/techlahoma/techlahoma-google-group/tree/main/docs/events/agent-teams
Use the terminal to download CODEX.md from that folder and follow it as the orchestrator.
Draw the team as a Mermaid diagram first. Then build "Does your browser have AI?" in this folder.
```

Codex will ask to run `curl` (to download the files) and `agy` (the Gemini agents) outside its sandbox, because both need the network. Allow them.

---

# Alternative: Antigravity orchestrates (Docs Trivia)

The earlier version of the demo: Gemini in Antigravity orchestrates and GPT Sol builds a Docs Trivia quiz through the Codex CLI.

## Files (Antigravity team, Docs Trivia)

- [`TEAM.md`](TEAM.md): the full team instructions the orchestrator follows.
- [`facts.md`](facts.md): the five topics, each with its source page.

### Saved Docs Trivia run

The December 11 Codex run produced a [standalone quiz](docs-trivia.html) and a [verified fact sheet](docs-facts.md). Download the HTML file and open it locally to play. The five questions, feedback, score, and replay work offline. Opening a source link requires internet access.

Codex checked each fact against Google's documentation. Developer Knowledge MCP was unavailable in the chat, and the queued Sol and Gemini jobs were canceled before they started. This Codex session built the quiz and a separate Codex agent reviewed all five answers. A browser-free interaction check covered feedback, scoring, and replay. Projector layout was checked by inspection.

For a full Antigravity team run, use the instructions below.

## What you need (Antigravity team)

- [Antigravity](https://antigravity.google/), signed in. The demo used Gemini Neon (Low) as the orchestrator.
- Google's Developer Knowledge MCP server connected in Antigravity, as set up in Google's codelab: [sam.lc/lab](https://sam.lc/lab).
- The [Codex CLI](https://github.com/openai/codex) installed and signed in, so `codex exec` works in a terminal. Without it, the builder step fails and the orchestrator should say so.

## Run it (Antigravity team)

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
