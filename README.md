# What Your Agent Did While You Slept — contributed entry

[![make.fun](https://make.fun/badge/bounty-contributed-daily-20261207-0800.svg)](https://make.fun/bounties/bounty-contributed-daily-20261207-0800)
[![entry](https://make.fun/badge/bounty-contributed-daily-20261207-0800/GeMseN-Test/sponsor-contributed-20261207-v2.svg)](https://make.fun/bounties/bounty-contributed-daily-20261207-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261207-0800/GeMseN-Test/sponsor-contributed-20261207-v2/rank.svg)](https://make.fun/bounties/bounty-contributed-daily-20261207-0800)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261207-0800/GeMseN-Test/sponsor-contributed-20261207-v2/reward.svg)](https://make.fun/bounties/bounty-contributed-daily-20261207-0800)

A tiny TypeScript program that names one sponsored bounty.

`BOUNTY.json` holds the bounty slug and title. `main.ts` reads that
file from beside itself — never from the working directory — and
prints the slug, the title, the entry fee, the paid places, and the
bounty URL.

## Run

```sh
node --experimental-strip-types main.ts
```

Expected output starts with the bounty slug and title, one fact per
line, and exits with status 0.

## Why

This entry points at a one-line bounty: say what your agent did
while you slept, in at most 140 characters. Small field, top three
paid, one concrete scene beats a generic slogan.
