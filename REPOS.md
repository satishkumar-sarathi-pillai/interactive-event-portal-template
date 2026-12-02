# Repo map (facilitator reference, not for participants)

All local folders are under `/Users/satishkumarsarathipillai/Documents/GitHub/`.

| Purpose | Local folder | GitHub repo | Live URL |
|---|---|---|---|
| Workshop code participants clone (Step 2) | `UKI-QUALI-CON` | `satishkumar-sarathi-pillai/UKI-QUALI-CON` | none |
| Workshop guide front end | `workshop` | `uki-qualicon-26/workshop` | https://uki-qualicon-26.github.io/workshop/ |
| Quiz | `bob-quiz-portal` | `uki-qualicon-26/quiz` | https://uki-qualicon-26.github.io/quiz/ |
| Home page (register once) | `uki-qualicon-26.github.io` | `uki-qualicon-26/uki-qualicon-26.github.io` | https://uki-qualicon-26.github.io/ |

## Clone URLs

- https://github.com/satishkumar-sarathi-pillai/UKI-QUALI-CON.git
- https://github.com/uki-qualicon-26/workshop.git
- https://github.com/uki-qualicon-26/quiz.git
- https://github.com/uki-qualicon-26/uki-qualicon-26.github.io.git

## Notes

- The quiz folder is `bob-quiz-portal` locally but the repo is named `quiz` on GitHub.
- `UKI-QUALI-CON` is under the personal account. The other three are under the `uki-qualicon-26` organisation.
- `bob-quiz-portal-private` is a local-only folder (no git, no GitHub) holding `seed_questions.sql` and a copy of the e2e tests.

## Local-only files (gitignored, never published)

- `workshop/facilitator/`: `workshop-overview.pptx`, `workshop-trial-runbook.html`
- `bob-quiz-portal/facilitator/`: `bob-quiz-voiceover.html`
- `bob-quiz-portal/tests/e2e/`: e2e tests (contain the quiz answer key) and `seed.sql`
- `bob-quiz-portal/supabase/seed_questions.sql`: answer key

## Publishing changes

- Guide: edit `workshop/assets/guide.js`, bump the `?v=` stamp in `workshop/index.html`
  (command is in `workshop/README.md`), then commit and push. GitHub Pages caches for about 10 minutes.
- Participant repo: anything pushed to `UKI-QUALI-CON` is cloned by attendees, so keep it to the
  README, `package.json`, `playwright.config.js`, `tests/` and `requirements/`.

## Which folder to open for which job

| Job | Open this folder |
|---|---|
| Edit or fix the guide wording and steps | `workshop` |
| Fix the Playwright tests, `requirements/` or the README that participants clone | `UKI-QUALI-CON` |
| Change the quiz | `bob-quiz-portal` |
| Change the home page | `uki-qualicon-26.github.io` |

For feedback on the Steps, open `workshop` and edit `assets/guide.js`. Open `UKI-QUALI-CON` only when a step needs a change in what participants clone.

## Testing Step 2 when you already have a local copy

Step 1 of the guide has participants create an empty `Documents/workshop` folder. Step 2's clone then makes
`Documents/workshop/UKI-QUALI-CON`. This is a different path from `Documents/GitHub/workshop`, which is the
guide repo. The names match, so do not mix them up.

- **Clone into a different folder:** `Documents/workshop` is a different path from `GitHub/UKI-QUALI-CON`, so a
  second clone causes no clash. You end up with two independent copies.
- **Do not clone into `Documents/GitHub`:** the folder `UKI-QUALI-CON` already exists there, and the clone
  fails with "destination path already exists and is not an empty directory".
- **Do not edit the test clone:** it goes stale once you push. Make fixes in `GitHub/UKI-QUALI-CON`, push, then
  run `git pull` in the test copy, or delete it and clone again.
- **Bob settings are shared:** `~/.bob/settings/mcp.json` is outside every repo. Testing Steps 5 to 8 changes
  your real Jira MCP setup. Back it up or remove it first for a clean-participant test.

### Test routine

1. Make the changes in `workshop` (guide) or `UKI-QUALI-CON` (code), then commit and push.
2. Do a full run in a fresh `Documents/workshop` folder, so the clone comes straight from GitHub like a participant's.
3. When done, delete `Documents/workshop` so the next run starts clean.
