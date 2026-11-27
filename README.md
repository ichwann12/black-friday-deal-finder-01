# Friday Finds — Black Friday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun · rank](https://make.fun/badge/black-friday-deal-finder-01/ichwann12/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun · reward](https://make.fun/badge/black-friday-deal-finder-01/ichwann12/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: **38 real deals**, each found and checked by hand on 27 Nov 2026 (17:05 WIB) in deals roundups and store announcements — TVs, laptops, headphones, phones, wearables, smart home, gaming, kitchen and toys from Amazon, Best Buy, Walmart and Target.

Every card shows the product, store, store link, sale price, usual price, discount (computed from the two prices), when the price was checked, where it was read, and an honest verdict: **NEW LOW**, **STRONG PRICE** or **ROUTINE SALE**, with the evidence for it.

## Use it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Search by name, store or category; filter by category, store, discount (30%+ / 50%+) and verdict; sort by best deals first, biggest discount, lowest price or biggest saving. Best deals first is the default. Works on desktop and on a phone, with no network requests at runtime — the deals live in `app/data.js`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
