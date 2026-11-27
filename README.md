# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Siksuk72/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Siksuk72/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealHound** — a Black Friday deal finder with 35 real deals from Target, Best Buy,
Amazon and Walmart. Every price was read on 27 November 2026 (Black Friday itself),
either on the store's own product page or in a deals roundup that names the store
and the price. Each deal shows the sale price, the usual price, the discount, the
store link and the check time — plus an honest verdict: NEW LOW, REAL DEAL, STRONG,
ROUTINE or INFLATED, with the evidence for it.

Search, category / store / discount filters and sorting all work on the page, and a
"Same product, two stores" strip shows where the same item is cheaper elsewhere
(including one "deal" that only returns a bundle to its launch price).

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — no build step, no network requests, plain static
files under `app/`. The entry point is `main.ts`, which copies `app/` and
`screenshots/` to the output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=lucky-kestrel-62&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
