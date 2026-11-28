[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/piratedyan-02/makefun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/piratedyan-02/makefun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Really a Deal? — Black Friday Deal Finder

Entry for the make.fun bounty **"Build the best real Black Friday deal finder"**
($250, https://make.fun/bounty/black-friday-deal-finder-01),
by @piratedyan-02.

A static deal finder that answers the question in its name: 20 real Black Friday
deals, each checked on the store's own page on 28 Nov 2026 and cross-checked
against two or more deal roundups, with a verdict badge on every deal —
**REAL DEAL**, **ALL-TIME LOW** / **LOWEST EVER**, or **SMALL CUT** where the cut
is real but modest and flagged instead of oversold. Searchable and filterable
by category, store and discount; works offline from static files, on desktop
and on a phone.

Headline deals: Apple AirPods Pro 3 at Best Buy **$149.99** (usual $249.99,
−40%, all-time low), Sony WH-1000XM5 **$169.99** (usual $398), Hisense 98"
QD5 4K Fire TV **$799.99** (usual $2,499.99), Fire TV Stick 4K **$19.99**
(usual $59.99, lowest ever).

## Play

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` from any static server. No network request, no build
step. Search, category, store and discount filters all work offline.

## Screenshots

Real renders of the site's own code:

- `screenshots/1-deals.png` — the deal list, desktop
- `screenshots/2-deal.png` — AirPods Pro 3 detail page, desktop
- `screenshots/3-deal-phone.png` — the deal list on a phone (390 x 844)

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (copied from the kit, unchanged).

## Files

- `app/data.js` — the 20 deals, each with store, sale price, usual price,
  store link, check time (2026-11-28 11:50 UTC) and source
- `app/views.js`, `app/main.js` — list, filters and deal pages
- `app/style.css`, `app/index.html` — the site shell
