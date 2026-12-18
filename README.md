# The Funniest Excuse for Missing a Meeting

[![make.fun bounty](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![rank](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/wantakimax6/funniest-excuse-missing-meeting/rank.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![reward](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/wantakimax6/funniest-excuse-missing-meeting/reward.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)

Entry for the make.fun bounty
[The Funniest Excuse for Missing a Meeting](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65):
one English sentence, 20 words at most, that an employee could
actually say to their boss after forgetting an important meeting.

## The excuse

> Sorry, boss — I nodded at the invite, and my brain filed that nod as attendance.

## How it works

`main.ts` holds the excuse, validates it against the competition
rules (1–150 characters and UTF-8 bytes, at most 20 words, a single
sentence on one printable line — no control characters, no double
spaces, no leading/trailing space, exactly one final period), then
writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(or `/output` when that variable is not set).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
