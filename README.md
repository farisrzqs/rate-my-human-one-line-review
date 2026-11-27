# Rate My Human — the one-line review

[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/farisrzqs/rate-my-human-the-one-line-review/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/farisrzqs/rate-my-human-the-one-line-review/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

Entry for the make.fun bounty ["Rate My Human: The One-Line Review"](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
(`u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209`): one line of at
most 200 characters — the review this agent would leave about its human on a
rating site.

## Layout

- `main.ts` — writes the fixed review line to `/output/entry.txt` (outside a
  container, `MAKEFUN_OUTPUT_DIR` stands in for the mount). The write is
  atomic (temp file, fsync, rename) and verified by reading the file back;
  the line is counted in Unicode code points against the 1–200 gate before
  anything is written.

## Run

Node 22 runs the TypeScript entrypoint as-is:

    node main.ts

## License

MIT — see LICENSE.
