# Interactive Event Portal Template

A reusable, parameterised template for running live interactive **quiz and hands-on workshop sessions** at technology events. Built originally for the IBM Bob session at UKI QE QUALICON 2026; designed to be adapted for **any technology topic** — IBM Bob, GitHub Copilot, Anthropic Claude, Playwright, watsonx, Azure DevOps, or anything else.

## What you get

| Feature | Description |
|---|---|
| **Timed knowledge quiz** | Multiple-choice, server-side clock, live leaderboard, one attempt per person |
| **Big-screen presenter view** | Live counters, top-10 leaderboard, F1-style P3→P2→P1 podium ceremony |
| **Hands-on workshop** | Step-by-step guide, two-path design (live integration + repo fallback) |
| **Workshop live monitor** | Big-screen view of workshop progress, path split, fastest finishers |
| **Unified home page** | One registration covers quiz and workshop; workshop unlocks after quiz |
| **Self-paced URL** | Post-event open-access link — no timer, no login |
| **Privacy by design** | Emails HMAC-hashed and never stored; data deleted after configurable days |
| **Stakeholder reports** | Built-in SQL views for completion rates, scores, question accuracy |

## Quick start

### 1. Use this as a template

Click **Use this template** on GitHub, then clone your new repo:

```bash
git clone https://github.com/YOUR-ORG/YOUR-REPO.git
cd YOUR-REPO
```

### 2. Run the setup wizard

Requires Node.js 18+.

```bash
node template/setup.js
```

The wizard asks you seven sets of questions and writes `config.js`, `assets/event-theme.css`, `supabase/seed_questions.sql` and `.env.example`. No secrets are written anywhere.

### 3. Set up Supabase

1. Create a free project at https://supabase.com.
2. In the SQL Editor, run `supabase/schema.sql`.
3. Set your secrets in the SQL Editor:

```sql
insert into quiz.config (key, value) values
  ('email_hmac_key', 'A-LONG-RANDOM-SECRET-16-CHARS-MINIMUM'),
  ('host_code',      'YOUR-PRIVATE-HOST-CODE')
on conflict (key) do update set value = excluded.value;
```

4. Edit `supabase/seed_questions.sql` and run it to add your questions.

### 4. Replace assets

| File | Replace with |
|---|---|
| `assets/bob-logo.png` | Your technology logo |
| `assets/qualicon-badge.svg` | Your event badge |

### 5. Deploy to GitHub Pages

Push to `main`. In repo Settings → Pages, set source to branch `main`, folder `/ (root)`.

**Full instructions:** [template/TEMPLATE_GUIDE.md](template/TEMPLATE_GUIDE.md)

## Adapting for different technologies

| Technology | Quiz topic areas | Workshop idea |
|---|---|---|
| IBM Bob | Modes, Bobalytics, pricing, MCP, Bobcoins | Generate and run Playwright tests from a Jira user story |
| GitHub Copilot | Chat commands, slash commands, model selection | Write and explain a REST API test suite |
| Anthropic Claude | Pricing tiers, context window, tool use, safety | Build a prompt chain that reads a spec and writes unit tests |
| Playwright | Locator types, trace viewer, fixtures, parallelism | Fix three intentionally broken tests |
| IBM watsonx | Models, Prompt Lab, tuning studio, deployments | Summarise a requirements document with watsonx.ai |

## Hosting options

| Option | URL pattern | Cost |
|---|---|---|
| GitHub Pages — personal | `username.github.io/repo` | Free |
| GitHub Pages — org | `org.github.io/repo` | Free |
| IBM Enterprise GitHub | `pages.github.ibm.com/org/repo` | Internal |
| Netlify / Vercel | Custom domain | Free tier |

## Colour themes

The setup wizard offers four presets: **Synthwave** (neon night sky), **Corporate blue** (IBM-style), **Forest green** (accessible), **Warm amber** (high-energy). All are overridable via CSS custom properties in `assets/event-theme.css`.

## Security

- IBM / corporate emails validated by configurable regex; set to `""` for any address.
- Supabase keys: only the `anon` (publishable) key goes in `config.js`. The `service_role` key never leaves Supabase.
- Quiz answer key is git-ignored; held in `supabase/seed_questions.sql` locally only.
- All participant data deleted after a configurable number of days (default: 7).

## Credits

Originally designed and built for the [UKI QE QUALICON 2026](https://uki-qualicon-26.github.io/) IBM Bob session by [Satishkumar Sarathi Pillai](mailto:satishkumar.pillai@ibm.com), developed iteratively with IBM Bob.

## Licence

MIT
