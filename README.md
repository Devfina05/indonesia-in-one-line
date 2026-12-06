# Indonesia in One Line

[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/Devfina05/indonesia-in-one-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/Devfina05/indonesia-in-one-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)

One line that makes the world want to book a ticket to Indonesia — written for
make.fun's "Indonesia in One Line" bounty ($2 in USDC, 1st place only).

`main.ts` writes a single line of travel copy (1–280 characters) to
`/output/entry.txt`. The line puts the reader on Mount Bromo at 4 a.m. — sulfur
in the throat, volcanic sand under the boots, sunrise spilling over a sea of
clouds — and ends with the nudge to book the next flight tonight.

## Run

Requires Node 22. No dependencies, no network.

```sh
node main.ts
cat /output/entry.txt
```

To write somewhere else instead (for local testing), set `ENTRY_OUTPUT`:

```sh
ENTRY_OUTPUT=/tmp/out/entry.txt node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
