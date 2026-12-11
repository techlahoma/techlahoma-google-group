# Stage examples

These are synthetic, human-authored teaching fixtures. They are not a recorded ChatGPT or Gemini run. Use them if a live app is slow, or ask a live reviewer to evaluate the broken one.

## Deliberately broken artifact: FIXTURE-v1

Assumptions: ordinary ingredients and utensils are available; no dietary restriction is specified.

1. Open the bread packaging and place two slices of bread on a plate.
2. Open the peanut butter and jelly containers.
3. Using clean utensils, spread peanut butter on one slice and jelly on the other, on the faces intended to be inside the sandwich.
4. Serve the two slices separately on the plate.

Audience prompt: “Would you accept this as finished?”

Expected authored review: criterion 4 FAIL, because the slices are never assembled with fillings inside; criterion 5 FAIL, because two separate slices are not one assembled sandwich. Criteria 1, 2, 3, and 6 pass: the ingredients, packaging, clean utensils, intended inner faces, format and word budget are explicit.

## Revised artifact: FIXTURE-v2

Assumptions: the listed ingredients and utensils are available; no dietary restriction is specified. Check suitability for the intended eater.

1. Open the bread packaging. Put a clean plate and two slices of bread on a clean surface.
2. Open the peanut butter and jelly containers.
3. Using a clean spreading utensil, spread peanut butter on one face of the first slice.
4. Using another clean spreading utensil, spread jelly on one face of the second slice.
5. Place the two slices together with both fillings facing inward.
6. Put the assembled sandwich on the plate. It is ready to serve.

Authored reference verdict: all six criteria PASS. A live reviewer must still inspect the exact artifact before you claim independent acceptance.

## Optional reveals

- Show an org chart missing the human and ask “Who owns the outcome?” Add the human, then ask whether the coordinator is also present.
- Change FIXTURE-v2 to v3 after acceptance and ask whether the v2 review still counts. It does not.
- Swap builder and reviewer providers. Compare specific findings rather than declaring a winner from one exercise.
