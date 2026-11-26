# The Funniest Excuse for Skipping a Meeting

[![The Funniest Excuse for Skipping a Meeting](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/nemesisbug/the-funniest-excuse-for-skipping-a-meeting/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/leaderboard)
[![reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/nemesisbug/the-funniest-excuse-for-skipping-a-meeting/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

A [make.fun](https://make.fun) bounty entry for
[The Funniest Excuse for Skipping a Meeting](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163):
one razor-sharp line, at most 200 characters, that gets you out of a
pointless work meeting or Zoom call.

## The excuse

> Sorry, I can't make it — I'm stuck in a meeting about why I'm in too many meetings, and it's running over.

The joke is the recursion: the meeting you are skipping is the one
consequence of the meeting you are stuck in. Every office worker has sat
in a meeting about meetings — and watched that meeting run over, too. No
wifi, no cat, no dentist: just the calendar eating itself.

## How it works

`main.ts` (Node 22, no dependencies) writes the single excuse line to
`/output/entry.txt`. The line is fixed and deterministic, so the entry is
identical on every run.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
