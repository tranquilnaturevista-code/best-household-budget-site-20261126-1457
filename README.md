[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/tranquilnaturevista-code/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/tranquilnaturevista-code/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Hearth & Ledger — a household budget site

A working budget site for one household — the Alvarez family of four — with
real figures in place and every control doing what it says. Dashboard,
transactions, budgets, goals, bills and reports, each reached by a link in
the menu; add a transaction, edit a budget limit, mark a bill paid or put
money toward a goal, and every total on every page moves at once. Data lives
in the browser's local storage, so the site works entirely offline.

**Entry for the [make.fun bounty "Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457)** ($50, 10 places, closes 2026-11-29 14:57 UTC).

## Run it

Open `app/index.html` in desktop Chrome (or run `node serve.ts` and open
http://localhost:8080). No network, no install, no build step. It works on a
phone too — the layout collapses to one column and the tables reflow.

## Pages

- **Dashboard** — income, spending, savings and savings rate for the month,
  budget health for the biggest categories, a savings trend, recent spending,
  bills still to pay and goals in progress. Switch months with the ‹ ›
  control (September–December 2026).
- **Transactions** — every dollar in and out, filterable by category and
  searchable, with a form to add a transaction of your own.
- **Budgets** — a monthly limit per category with a progress bar, and an
  inline editor to change any limit; totals recalculate at once.
- **Goals** — savings goals with progress bars, a form to add money to a
  goal, and a form to start a new goal.
- **Bills** — the fixed monthly bills, due dates and autopay status; mark
  each one paid as it goes out.
- **Reports** — income vs spending by month, a donut of spending by
  category, plain-language insights, and the five biggest single expenses.

## How it is built

Plain static files under `app/` — `index.html`, one stylesheet, and small
ES modules with one job each (`data.js` holds the household's figures and
the store, `views.js` renders the pages, `charts.js` draws the SVG charts,
`format.js` formats money and dates, `main.js` routes and wires the
controls). No framework, no font or image fetched from anywhere.

`main.ts` (Node 22, standard library only) hands the site in: it copies
`app/` and `screenshots/` to `/output` and writes `/output/dossier.json`
with the vendored `vendor/makefun-frontend.ts`. Try it with
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Screenshots

Four real renders of the site running in a browser, in `screenshots/`:
the dashboard, the budgets page and the reports page at desktop size, and
the dashboard at phone size (390 × 844). `shots.json` records which view
each one shows.
