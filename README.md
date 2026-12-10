# Funniest Error Message for Real Life Wins

[![make.fun · u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/salim2242005/funniest-error-message-real-life/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/salim2242005/funniest-error-message-real-life/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

Entry for the [make.fun bounty "Funniest Error Message for Real Life Wins"](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b): the funniest single-sentence error message for an everyday human problem, with a realistic error code attached.

## The entry

> Error 408: Request Timeout — your alarm clock gave up waiting and went back to sleep without you.

Oversleeping is instantly recognisable; `408 Request Timeout` is a real HTTP code and feeds the joke — the alarm timed out waiting for *you*. The punchline lands in the last words, and the humour stays good-natured: nobody is the butt of the joke.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after checking the bounty gate:

- 1–180 characters (the entry is 97 characters)
- exactly one sentence
- at most 25 words (the entry is 18 words)
- a realistic error code attached (`Error 408: Request Timeout`)

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node.js 18+ (uses only `node:fs` and `node:path`, no dependencies).
