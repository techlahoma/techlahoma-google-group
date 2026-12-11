# Build a small ChatGPT + Gemini team

Use the same goal, context, and acceptance checks in both apps. Start with the team diagram, then run one small build-and-review loop. You can do this with two browser chats; no local installation is needed for that path. Account access and available tools vary.

This is a text artifact exercise: the deliverable is a complete set of PB&J sandwich instructions. Nobody is claiming an AI physically made a sandwich.

## Starter prompt

Paste this into ChatGPT or Gemini. If the app cannot open GitHub, paste this whole START.md instead.

> Act as coordinator for this demo. Read https://github.com/techlahoma/techlahoma-google-group/blob/main/docs/events/agent-teams/START.md and first say whether you actually read it. If you cannot access it, ask me to paste START.md and wait; do not invent its contents. Draw a planned Mermaid org chart including me, the coordinator, a ChatGPT builder, and a Gemini reviewer. Prepare one copy-ready packet labelled “Destination: new ChatGPT builder chat” with the full contract and builder instructions. When I return the exact output, prepare one packet labelled “Destination: new Gemini reviewer chat” with the same full contract, reviewer instructions and exact candidate. I will carry the packets and return responses to you. Track candidate versions; return the final artifact with its matching review, or report where the run stopped. Never simulate an independent reviewer. Keep the demo to one small artifact and show evidence for every claimed result.

For local rehearsal, paste this entire file followed by “Begin now as coordinator using the starter prompt above.” The stage route is manual across separate chats. An automated extension requires a verified connection that actually invokes both providers and captures their responses; this package does not configure that connection.

## Demo contract

Contract ID: PBJ-CONTRACT-v1. Carry this unchanged in every packet.

Goal: produce concise instructions a first-time sandwich maker can follow to finish one PB&J sandwich. Intended audience: an adult who can safely use ordinary kitchen utensils. This is synthetic teaching material, with no private input data.

Assumptions: bread, peanut butter, jelly, plate, and clean utensils are available; no relevant dietary restriction has been specified. State those assumptions. Do not claim dietary suitability for everyone.

Acceptance checks:

1. Uses two slices of bread, peanut butter, and jelly.
2. Specifies opening the bread packaging and both filling containers, and using appropriate clean utensils.
3. Spreads the fillings on inward-facing bread surfaces.
4. Assembles the two slices with the fillings inside.
5. Finishes with one assembled sandwich on a plate; ingredients or a plan alone do not pass.
6. Uses a numbered sequence of at most 150 words, plus a separate assumptions line. This check covers format and length; checks 4 and 5 cover completion.

Roles:

- Human: owns the goal and constraints; carries packets between apps when needed.
- Coordinator: preserves the contract, requests work, tracks the artifact version, and integrates findings.
- ChatGPT builder: writes and revises the artifact. One writer owns it.
- Gemini reviewer: checks the exact version against all six criteria, independently of the builder.

These role choices are for the exercise. They are not a model ranking. Swap the providers and compare the findings if you want another round.

## First show the team

```mermaid
flowchart TD
    H["Human: goal and constraints"] --> C["Coordinator: handoffs and final result"]
    C --> B["ChatGPT: builder"]
    C --> R["Gemini: independent reviewer"]
```

This chart describes roles and reporting relationships. It does not prove that agents ran or reveal a model's private reasoning.

## Builder packet

Copy this section AND the complete demo contract above into ChatGPT:

> You are the sole builder. Produce artifact PBJ-v1: complete numbered sandwich instructions meeting the attached contract. Output the version label, assumptions line, and numbered instructions. Do not grade yourself or invent another agent's response. After actual reviewer feedback arrives, produce a new version label and the complete revised artifact.

Keep the exact output. Send the original criteria with the artifact to the reviewer; the reviewer should not have to trust the builder's summary.

## Reviewer packet

Copy this section AND the complete demo contract above AND the exact PBJ-v1 output into Gemini:

> You are an independent reviewer. First identify the attached artifact ID and contract ID. Review only that exact artifact version against the six criteria. For each criterion return PASS or FAIL and a short piece of evidence from the artifact. Give blocking findings with a specific requested correction. End with ACCEPT <attached artifact ID> or REVISE <attached artifact ID>, substituting the actual ID, including FIXTURE-v1 or a later PBJ version when applicable. Missing evidence is not a pass. Do not write a replacement artifact and do not claim any physical action occurred. If the artifact version or contract is missing, request it before reviewing.

The coordinator should label every packet with the destination app and role, and produce one copy-ready block containing the complete contract and role instruction. The reviewer packet includes the exact candidate. A revision packet includes the exact prior candidate and all reviewer findings. Use separate builder and reviewer chats. Give the reviewer findings to the coordinator and builder. After revision, send the COMPLETE new version and original contract back to the reviewer. Earlier acceptance does not carry forward to a changed version. Finish only on explicit acceptance of the actual final version. If access fails or the same finding repeats without progress, report the block; do not invent acceptance.

## Then show the work

```mermaid
flowchart LR
    C["Contract"] --> B["Builder: PBJ-v1"]
    B --> R["Reviewer: criteria and exact artifact"]
    R --> D{"Accepted?"}
    D -- No --> F["Builder revises: PBJ-v2"]
    F --> R
    D -- Yes --> O["Coordinator returns accepted artifact and review"]
```

The build and its review are sequential: the reviewer needs an artifact. Separate research questions could run in parallel. More agents do not remove dependencies.

## Evidence to show at the end

Return the complete final artifact, version, actual app/model labels if visible, reviewer verdict tied to that version, and any unresolved failures. Say whether execution was manual across apps or automated through a verified tool connection. If you only drew a team, report a plan. Multiple roles written in one chat are a role-play, not independent agents.

For a predictable stage example, open [EXAMPLES.md](EXAMPLES.md). Its outputs are authored fixtures, not observed model results.

## Reusable orchestration rules

This public teaching adaptation captures the core workflow from Sam’s Orchestration:

- Define the goal, original inputs, allowed work, evidence for completion, and stop condition.
- Choose roles based on actual tools, access and task fit. Check each relevant allowance before adding elective seats.
- Give one writer ownership of each artifact. Give the reviewer the original criteria and exact candidate.
- Separate advisory feedback from required acceptance. For required review, fix substantive findings and obtain fresh acceptance of the changed candidate from every required reviewer.
- Have the coordinator return the result with its matching evidence and any unresolved gaps. Report an unavailable seat instead of inventing its contribution.

These rules can be reused with other providers and real weekly tasks. The fixture is a small way to inspect the handoffs before expanding the work.
