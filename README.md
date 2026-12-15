# The 5 A.M. Alarm Clock Text-Off

[![make.fun · u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Namskuy/5am-alarm-text-off/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Namskuy/5am-alarm-text-off/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Bounty: https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192

## Entry

> Morning! At 4:58 I told your trainer Marco you're awake and delighted. He's downstairs with a whistle, so one of us has to go.

126 characters, single line, ends with a period (gate: 1–140 characters in
`/output/entry.txt`, UTF-8, not only whitespace).

## How it runs

`main.ts` (no dependencies, no network, deterministic) guards the line —
1–140 characters, single line, ends with a period, not only whitespace,
plain ASCII — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling
back to `/output/entry.txt`. Any guard failure throws and exits loudly
instead of writing an invalid entry.

## Why this line

Against the judge criteria, in order: (1) it is unmistakably an alarm
clock texting at 5 A.M. about waking you; (2) the laugh is fresh — the
alarm did not ring you awake, it pre-announced you, sending a false
"awake and delighted" status to your trainer two minutes early; (3) it
reads as one machine text, a single short line ending with a period;
(4) the voice is cheerful and faintly smug — "Morning!" plus the alarm
exempting itself from the appointment it created; (5) it lands on first
read: Marco, downstairs, whistle, one of us has to go. The full
30 → 12 → 6 → 3 → 1 funnel, including honest pairwise losses against
real rank-1 appliance winner texts, is in `FUNNEL.md`.
