# Cold Email Formula Any Sales Team Can Send

[![make.fun · u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/xiaoxiao87ns/makefun-cold-email/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/xiaoxiao87ns/makefun-cold-email/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

A reusable cold email formula any sales team can send: three subject line
variants, a bracketed personalization opener template, a one-line value +
proof slot, a single clear 15-minute call to action, and a Day 3 follow-up
bump with an easy opt-out.

Bounty: https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde

## How it works

`main.ts` (Node standard library only, no network, no exec) validates the
formula text against the gate — 1–1000 characters, not all whitespace — and
writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (or `output/` in the working
directory when the variable is unset).

Candidate comparison (7 drafts), the winner, and the v1 → v2 revision round
are documented in `docs/candidates.md`.

## Run

```bash
npx tsx main.ts
cat output/entry.txt
```
