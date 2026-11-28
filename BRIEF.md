# Builder brief — best-household-budget-site-20261126-1457 (v1, BUILD + GRADE-LOCAL ONLY)

```
WINNER PATTERN (from the live board, 2026-11-28 ~11:40 +07):
- Competition: best-household-budget-site-20261126-1457 — $50 — closes 21:57 +07 29/11 — entries so far: UNKNOWN (blind rounds: leaderboard returns 0 visible entries, scores withheld)
- Type: judge (site) — pairwise AI judge, win rate, top 10 x $5 each; final: top-40 dev -> screen at 40th-best low -> 3 Swiss rounds -> racing -> playoff top 12
- Top entry: NONE VISIBLE (blind). House sites weak->strong, strengths fixed, unknown. No competitor artifacts to download yet (board empty) -> blind panel vs real rivals NOT possible this round; substitute: criteria checklist + first-glance test at 300px + cover-vs-starter baseline pair.
- Paid line: rank 10 = $5.00; screening line: dev interval HIGH must reach 40th-best interval low (unknown until judged)
- Our dev interval: none yet — first entry is a PROBE (per §12.1 rule 3: probe allowed if title passes + local gate 100% + all other checks green)
- Title rule: content + working-proof in the title (technique/format, not a bare name)
- Title (draft): "HomeLedger v1: a working household budget site — live dashboard, budgets, goals & reports, zero network"
- Version: v1 (probe; iterate to v2/v3 only if parent asks / time allows before blind round 3 cutoff 03:57 +07 29/11)
- Type-specific gate: screen-first design (§11): cover = dashboard with REAL figures, headline legible at 510px judge view; density: fill the frame; thesis one sentence; criterion #1 is the gate
- What NOT to copy: starter recipe site; flat empty dashboard with placeholder $0.00s; screenshots of the bounty page; a bare-name title ("HomeLedger", "Budget Site")
```

## Thesis (one sentence, §13.3)
This entry is a household budget site that lets a family see where every dollar goes and act on it, with the twist that every number on screen is live — add a transaction and the dashboard, budgets, goals and reports all move at once.

## Criterion #1, rewritten in my own words
The screenshots must PROVE a working budget site: the pages, tools and sections a household needs, each reached by a real link, with real figures in place and every control doing what it says — nothing empty, broken or placeholder. A page with no code behind it counts for nothing.

## Judge criteria (in order, from competition.yaml)
1. Working site shown in screenshots (pages/tools/sections via links, real figures, controls work, nothing empty/placeholder; screenshots and outline must agree)
2. Content & usefulness: written for people managing household money, complete and specific, actionable
3. Ease of use: clear nav/hierarchy, main things at a glance, phone layout, readable type/contrast
4. Look & originality: own identity, coherent palette/type, charts/layout suited to budgeting
5. Speed & structure: small first load (Totals line), no heavy framework, source split into one-job files named for what they do

## Build plan
- Static site under app/, no network refs, no build step. Hash-routed SPA, localStorage persistence.
- Pages (all linked in nav): #/ Dashboard, #/transactions, #/budgets, #/goals, #/reports
- Seed data: Rivera family, November 2026, income $6,850/mo, ~40 real transactions, category budgets with progress bars, 3 savings goals, canvas donut + monthly bar chart, insights.
- Working controls: add/delete transaction, category filter + search, month prev/next, budget edit, goal "add money", all updating every view live.
- Files (one job each, numbered read order per §13.2): 1-household-data.js (seed data), 2-budget-store.js (state + persistence + math), 3-budget-charts.js (canvas charts), 4-budget-views.js (page renderers), 5-budget-app.js (router + wiring); style.css; index.html.
- Screenshots (4): 1-dashboard.jpg (cover, 1280x800), 2-transactions.jpg, 3-budgets-goals.jpg, 4-phone.jpg (390x844). Real renders via headless Chromium, JPEG <=256 KiB each, long side <=1280, short side >=360.
- main.ts: own rewrite of the starter hand-in (copy app/ + screenshots/ to /output, buildDossier). vendor/makefun-frontend.ts unchanged. LICENSE MIT already in repo.
- README.md with make.fun badges (for later submit; NO git/submit in this task).

## Gates (this task)
- grade-local >=3 runs, all Valid=1, deterministic (two runs same bytes)
- cases: gate checks pass; screenshots real renders, unedited
- First-glance test: cover readable at 300px wide; headline >=30px in original
- NO submit, NO git, NO repo creation, NO register/login. Build + grade-local only.
