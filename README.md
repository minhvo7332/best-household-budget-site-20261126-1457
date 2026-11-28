# HomeLedger v1 — a working household budget site

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site for the Rivera family (Maya & Daniel, Sofia and Leo):
a live dashboard, a full transaction ledger, monthly budgets, savings goals
and four-month reports. Every number on screen is computed from the family's
real seeded data — add a transaction and the dashboard, budgets, goals and
reports all move at once. It runs offline from static files, on a desktop
and on a phone, with no network request.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

## What's inside

- `app/index.html` — the shell: header, five-section nav, footer
- `app/1-household-data.js` — the family's seed data (Aug–Nov 2026)
- `app/2-budget-store.js` — state, persistence (localStorage) and money math
- `app/3-budget-charts.js` — hand-drawn canvas donut + month bars, no library
- `app/4-budget-views.js` — the five pages
- `app/5-budget-app.js` — hash router and control wiring
- `app/style.css` — one stylesheet, warm paper + deep green
- `main.ts` — hands the site in: copies `app/` + `screenshots/` to `/output` and writes `dossier.json`

## License

MIT — see [LICENSE](LICENSE).
