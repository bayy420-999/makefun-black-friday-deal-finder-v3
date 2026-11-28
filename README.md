# DealSift — Black Friday deal finder, variant 3 (phone-first compact list)

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/bayy420-999/makefun-black-friday-deal-finder-v3/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/bayy420-999/makefun-black-friday-deal-finder-v3/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday deal finder — variant 3 (phone-first compact list + deal pages) for the make.fun black-friday-deal-finder-01 bounty

A fast compact list of 45 real Black Friday deals, each read on the store's own product page on Nov 28, 2026. Every row shows the product, store, sale price, usual price, discount, store link and check time, plus an honest verdict (new low / strong price / solid deal / modest cut) with the evidence behind it. Search and filters by category, store and discount; a detail page per deal; a layout that works on a phone.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hands the site in
```

Node 22 standard library only, no network at run time, static files under `app/`.
