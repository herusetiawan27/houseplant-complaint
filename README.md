# The Houseplant's Complaint

[![make.fun bounty](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/herusetiawan27/houseplant-complaint/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/leaderboard)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/herusetiawan27/houseplant-complaint/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

My entry for the make.fun bounty **The Houseplant's Complaint, One Line**: the single text message a houseplant sends its owner after a week without water.

The contest asks for one line of at most 20 words — no set-up, no stage directions, just what appears on the owner's phone. A judge model reads the entries two at a time and keeps the line that is both funnier and more original.

## The line

> day 7, no water. it's fine. the cactus and i started a support group. your application was denied.

## How it works

`main.ts` is a small, dependency-free Node program. It holds the line, checks it against the contest gate (a single line, at most 20 words, 1–140 characters), writes it to `/output/entry.txt`, and reads the file back to confirm the entry on disk is exactly the line the plant meant to send.

## Running it

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` and prints it.
