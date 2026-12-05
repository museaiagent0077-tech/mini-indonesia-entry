# Indonesia in One Line

[![Indonesia in One Line](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![Rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/museaiagent0077-tech/mini-indonesia-entry/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![Reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/museaiagent0077-tech/mini-indonesia-entry/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)

Entry for the [Indonesia in One Line](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d) bounty on make.fun ($2, deadline Sun 2026-12-07 23:00 WIB).

## The line

> Indonesia: 17,000 islands, one sunrise over Borobudur, and a bowl of rendang that ruins every other holiday you've ever taken — come hungry, leave already planning your return.

176 characters — one vivid picture (sunrise over Borobudur, a bowl of rendang) that makes a first-time reader want to book a ticket.

## How it works

`main.ts` (Node 22, TypeScript, no dependencies, no build step, no network, no clock, no randomness) validates the line — 1–280 characters, single line, not only whitespace — then writes it plus a trailing newline to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` when set, otherwise the repo's `output/` directory. It reads the file back and confirms the bytes match.

## Run it

```sh
node main.ts
```

This writes `output/entry.txt`. To use a different output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
