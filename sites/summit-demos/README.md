# summit-demos.web.app

The demo pages for "AI in Plain Language" at the NE Oklahoma AI Transformation Summit (Dec 1, 2026). It is a copy of wit-demos.web.app (the Nov 19, 2026 workshop) with every prompt cut to 50 to 100 words. Each short prompt states a goal, three steps and a few rules, and points the AI at the full instructions in this repository.

- `overlay/` holds the site's pages, styles and script. They were copied from the live wit-demos site on 2026-11-30, because that site's generator is not in this repository, and then edited by hand.
- `build.sh` copies `demos/` and then `overlay/` into `dist/` (ignored by Git).
- The short prompts live in each `overlay/<demo>/index.html`. Keep the section names they quote in step with `demos/*/PROMPT.md`.

Deploy (Firebase project `sam-carlton-creative`, site `summit-demos`):

```sh
bash sites/summit-demos/build.sh
firebase deploy --only hosting --config sites/summit-demos/firebase.json --project sam-carlton-creative
```

wit-demos.web.app stays as it is. The prompt files still open its hosted inbox and dashboard.
