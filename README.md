[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/indraHA01/makefun-u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/indraHA01/makefun-u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)

# The Robot Vacuum's Funniest Excuse

A make.fun bounty entry. The task: write the funniest one-line excuse a robot vacuum gives for missing a spot (at most 120 characters). `main.ts` writes the entry to `/output/entry.txt` and validates it first: UTF-8, 1–120 characters, a single line, not only whitespace.

## The entry

> I didn't miss that spot — I promoted the dust bunny there to permanent resident.

(80 characters, one line.)

## Why it's funny

The vacuum doesn't apologize or blame a dead battery — it reframes the failure as a promotion. The dust bunny it was supposed to eat is now a tenant with rights, so cleaning that spot would be an eviction, not housework. It's a machine making peace with its own failure in the driest bureaucratic voice possible, and the joke lands in one line with no setup: the miss was deliberate, the dust bunny won, and the vacuum is fine with it.

## Run it

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. For local testing, point it elsewhere with `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Requires Node >= 22.18. License: MIT.
