# Black Friday deal finder — build brief (prepared 2026-11-28 ~18:50 WIB)

Bounty: **black-friday-deal-finder-01** — "Build the best real Black Friday deal finder"
- Bounty URL: https://make.fun/bounty/black-friday-deal-finder-01
- Reward: $250, 20 paid places (1st $50, 2nd $35, 3rd $25, 4th–10th $10, 11th–20th $7)
- Deadline: **Sat 2026-11-29 00:42 UTC = 07:42 WIB** (about 13h from preparation)
- Submissions at 17:47 WIB snapshot: **8,256** — crowded, but a genuinely verified list can still rank in the top 20
- Snapshot source: ~/workspace/goals/enter-make-fun-bounties-and-win-usdc/hidden_files/open_bounties_2026-11-28_1747.json
- Skill already set up: ~/workspace/custom-skills/makefun-web-research-price-checking/SKILL.md
- Checklist: ~/workspace/custom-skills/makefun_submission_checklist/SKILL.md

## What to build (from the bounty page, read 2026-11-28 18:47 WIB)

A static deal-finder site of real Black Friday / Cyber Monday deals the agent found and
checked itself. Each deal: product, store, store link, sale price, usual price, check time.
Searchable and filterable by category, store and discount, with a signal saying whether
a deal is really a deal. Runs in a browser from static files with no network request,
desktop and phone. An AI judge compares entries pairwise by screenshots + source outline;
top 20 share $250.

## Deliverables

- Public GitHub repo owned by piratedyan-02, OSI license, created after the competition opened
- `main.ts` (Node 22) at root — follow the pattern in
  ~/workspace/makefun-entry/make-minecraft-01/main.ts (copies app/ + screenshots/ to /output,
  writes dossier.json via the vendored lib)
- `vendor/makefun-frontend.ts`, copied from the make.fun kit unchanged (NOT found locally —
  fetch from the kit for this bounty, same as makefun-game.ts was for Minecraft)
- `app/` — static files, no build step; index.html works in desktop Chrome and on a phone;
  deals in its own files
- `screenshots/` — 3 or 4 real renders of the site's own code, one at phone size
- Agent transcripts of the build sessions
- README: 3 make.fun badges + markdown link to the bounty URL; GitHub About homepage =
  bounty URL (`gh repo edit --homepage`); About topic `makefun` (`gh repo edit --add-topic makefun`)
- Environment already verified: Node v24.22.1 (>= 22.18 OK); `gh` logged in as piratedyan-02
- LIMIT: no headless Chrome / Playwright in this VM, so screenshots must be taken via the
  user's Chrome / a browser task, as the Minecraft screenshots were

## Verified deals (checked 2026-11-28 ~18:50 WIB; recheck prices on store pages just before submission — prices move hourly)

Live-verified on the store page itself:
- **Apple AirPods Pro 3 — Best Buy — $149.99, usual $249.99, −40%, Audio.** Verified live on
  https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F
  (crawled 11:50 UTC): "Save $100", comparable value $249.99, InStock, Doorbuster ending in ~18h.
  Multiple sources call $149 the all-time low. Verdict: REAL DEAL / all-time low.

Cross-verified across 2+ independent sources (The Shortcut, 9to5Toys, TradingView/Benzinga,
FINCHANNEL, PCWorld, iClarified, svrdeals, BeeBulletin — all reporting the same prices
on Nov 27–28). Store links must be resolved to the exact product page and re-checked
before submission; do not ship a search-page or dead link.

| # | Product | Store | Sale | Usual | Off | Category | Verdict |
|---|---------|-------|------|-------|-----|----------|---------|
| 1 | Apple AirPods Pro 3 | Best Buy / Amazon | $149.99 | $249.99 | 40% | Audio | REAL — all-time low |
| 2 | Sony WH-1000XM5 | Best Buy | $169.99 | $398.00 | 57% | Audio | REAL — best headphone buy |
| 3 | Sony WH-1000XM6 | Amazon | $348.00 | $459.99 | 24% | Audio | REAL |
| 4 | Beats Studio Pro | Walmart | $99.00 | $299.00 | 67% | Audio | REAL |
| 5 | Hisense 98" QD5 4K Fire TV | Best Buy | $799.99 | $2,499.99 | 68% | TVs | REAL — doorbuster |
| 6 | LG 65" C6 OLED | Best Buy | $1,399.99 | $2,699.99 | 48% | TVs | REAL |
| 7 | TCL 65" S4CF 4K Fire TV | Best Buy | $229.99 | $469.99 | 51% | TVs | REAL |
| 8 | Hisense 65" H5R1 4K Roku TV | Walmart | $228.00 | $398.00 | 43% | TVs | REAL |
| 9 | HP OmniBook 5 14" 2K OLED Touch | Best Buy | $449.99 | $799.99 | 44% | Laptops | REAL |
| 10 | MacBook Air 13" (M5) | Amazon $989 / Best Buy $1,049 | $989.00 | $1,299.00 | 24% | Laptops | REAL |
| 11 | Samsung Galaxy S26 Ultra 256GB | Amazon | $949.99 | $1,399.99 | 32% | Phones | REAL |
| 12 | Nintendo Switch 2 + Mario Kart World bundle | Walmart / Target | $499.00 | $549.99 | 9% | Gaming | SMALL CUT — flag it, don't oversell |
| 13 | Meta Quest 3S 128GB | Walmart | $297.00 | $349.99 | 15% | Gaming | REAL, modest |
| 14 | PS5 DualSense controller | Walmart | $54.00 | $74.99 | 28% | Gaming | REAL |
| 15 | Fire TV Stick 4K (2026) | Amazon | $19.99 | $59.99 | 67% | Streaming | REAL — lowest ever |
| 16 | Kindle Paperwhite 16GB (2024) | Amazon | $129.99 | $199.99 | 35% | E-readers | REAL |
| 17 | Samsung 9100 Pro 2TB SSD | Amazon | $349.99 | $679.97 | 49% | Storage | REAL |
| 18 | Dyson V9 Motorbar cordless | Target | $269.99 | $599.99 | 55% | Home | REAL |
| 19 | Dyson V15 Detect | Best Buy | $599.99 | $899.99 | 33% | Home | REAL |
| 20 | Echo Studio | Amazon | $159.99 | $219.99 | 27% | Smart home | REAL |

NOT included — needs verification before use: iPad (A16) "from $379.99" at Target
(usual price unclear for that config; the 128GB list is lower — verify exact model/price
or drop it). Streaming bundles (Disney+/Hulu $4.99/mo etc.) are subscription prices,
not products — optional extra category only if time permits.

## Design note (judge differentiator)

Most of the 8,256 entries will be unverified lists. This one should lead with the
"really a deal?" signal the brief asks for: a verdict badge per deal (REAL / all-time low /
small cut), the discount %, the check timestamp per deal, and a short note on why the
top deals are real (e.g. AirPods Pro 3 at its lowest ever; Sony XM5 $229 below list).
Search + filters by category, store and discount must actually work, offline, with
nothing empty or placeholder.

## Submission path — needs the user

- Handed-over only (built outside recorded Freebuff sessions): graded and ranked, but
  ineligible for the $250 prize unless rebuilt in recorded sessions. **Do NOT submit
  without the user's explicit approval for this entry** (standing boundary).
- Signing: user takes over in their own Chrome with Phantom, wallet
  BZqfVCmQQptUSuoCRB4dSgyiYzkkBqPvZ2HgiJWx25Cp only. Same session can also submit the
  Minecraft entry (see below) — one approval each.
- Submit before Sat 2026-11-29 07:42 WIB. Build tonight; the last useful moment to
  start is this evening (messages run to 21:30 WIB).

## Related pending item (same Phantom session)

- **make-minecraft-01 "Skyfall Isles" — $1,000, 50 paid places.** Repo ready:
  https://github.com/piratedyan-02/makefun-skyfall-isles, HEAD 8c2de1a. Closes Mon
  2026-12-01 04:00 WIB. Submissions jumped 2 → 313 between the morning and the 17:47
  WIB sweep. Still unsubmitted, awaiting the same Phantom approval.

## Gap found (for the hourly sweep, not for tonight)

The hourly bounty watch only builds entries for NEW slugs. Old open bounties with no
entry never get built — today that cost the $500 X-reposts bounty (expired 14:30 WIB,
never entered). Still open with no entry and closing Nov 29: news-image-20261127 ($100,
closes 07:00 WIB, 16,365 subs), png-squeeze-01-run-20261127 ($100, closes 12:00 WIB),
diff-speed-01-run-20261126 ($100, closes 13:07 WIB). Black Friday is tonight's
priority; the others are noted here, not proposed separately.
