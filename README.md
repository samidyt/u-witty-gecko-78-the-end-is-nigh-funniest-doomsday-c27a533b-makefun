# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun competition](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/competitions/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/samidyt/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b-makefun/rank.svg)](https://make.fun/competitions/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/samidyt/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b-makefun/reward.svg)](https://make.fun/competitions/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

A one-line doomsday prediction for the [make.fun](https://make.fun) competition
**u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b** — "The End Is
Nigh: Funniest Doomsday Prediction". Free to enter, 1st place wins $2. The
entry is a single line naming the day the world ends, with a short funny
reason, under 200 characters, and nothing else.

## The entry

> February 29, 2028: leap day comes to collect the extra day it lent us, plus interest, and repossesses the Earth.

112 characters, one line, no title, no explanation.

Why this line: the date *is* the joke. February 29 is the one day the
calendar only lends us every four years, so it is the one day that can
plausibly come back to collect — with interest — and repossess the planet
when we can't pay. The day and the reason are a single idea, and the twist
(a debt collector, not a disaster) is one no asteroid or robot uprising
can offer.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is, no dependencies) writes exactly
the line above to `/output/entry.txt` — no trailing newline — and self-checks
the sealed gate first: 1–200 characters, not only whitespace, a single line.
It then reads the file back and refuses to exit cleanly unless what landed
on disk is byte-identical to the reviewed line. `OUTPUT_DIR` env override
exists only for local verification; the default is `/output`, as the rules
require. `package.json` (`"type": "module"`) keeps Node from emitting a
module-type warning.

Local check:

```sh
OUTPUT_DIR=/tmp/doomsday-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
