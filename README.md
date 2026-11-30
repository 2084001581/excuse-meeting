[![make.fun · u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/2084001581/excuse-meeting/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/2084001581/excuse-meeting/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

# The Funniest Excuse for Skipping a Meeting

One line, 136 characters: the funniest excuse for skipping a meeting, judged by a deadpan comedy judge in pairwise duels. The entry:

> Sorry, I can't make it — my headphones just paired with the neighbour's TV and I'm already halfway through their true-crime documentary.

## Why this line

The judge's brief (published in full in the kit) weighs, in order: (1) is it really an excuse for skipping a meeting, (2) biggest laugh from the line alone, (3) sounds like something a person would really say, (4) fresh, (5) lands in one line with no wasted words.

- **It is an excuse.** It opens "Sorry, I can't make it" and gives the reason — it never stops being a message to the team.
- **The laugh is earned, not announced.** The setup is a real everyday mishap — Bluetooth headphones pairing with the wrong device genuinely happens. The twist is quiet: "already halfway through" confesses the speaker isn't fighting the mishap at all, they've settled in to watch. No punchline voice, no "you won't believe this".
- **It sounds like a real text.** Apology, gadget complaint, neighbour's TV — ordinary words a person would actually type at the last minute.
- **It is fresh.** No cat, no traffic jam, no dead Wi-Fi, no alarm clock. A Bluetooth accident hijacked by a true-crime documentary is not an excuse anyone has heard a hundred times.
- **It is tight.** 136 of the allowed 140 characters; every clause does work and there is nothing before the joke that the joke doesn't need.

## Candidate lines considered

Scored 1–5 against the judge's five criteria, in the brief's order (excuse / laugh / sounds real / fresh / tight):

| # | Line (characters) | ① | ② | ③ | ④ | ⑤ | Verdict |
|---|---|---|---|---|---|---|---|
| A2 | Sorry, I can't make it — my headphones just paired with the neighbour's TV and I'm already halfway through their true-crime documentary. (136) | 5 | 5 | 5 | 5 | 5 | **Chosen.** The "already halfway through" twist earns the laugh; the Bluetooth detail is specific and true. |
| A | Same line, "the meeting" instead of "it", "just"/"already" kept (146) | 5 | 5 | 5 | 5 | 5 | Same joke, but 146 characters — over the 140 gate, rejected. |
| B | Can't join — my train is delayed because a swan is sitting on the track and the driver says the swan has right of way. (118) | 5 | 4 | 4 | 4 | 5 | Strong runner-up. The swan detail is real (swans do stop trains), but "right of way" leans on British rail context and the laugh is thinner than A2's. |
| C | Sorry, skipping this one — the delivery driver took my keys as proof of delivery and now I can't get back into my own flat. (123) | 5 | 4 | 3 | 5 | 5 | Absurd and fresh, but a driver taking keys as "proof of delivery" strains belief — criterion 3 is the weak link. |
| D | Can't make it — my calendar booked me into a meeting with myself at the same time, and I don't want to let myself down. (119) | 5 | 4 | 3 | 4 | 5 | Clever, but reads like a joke told about meetings rather than an excuse a person would send to skip one. |
| E2 | Sorry, I have to miss this one — the fire alarm test started and the warden won't let me back in until someone finds the clipboard. (131) | 5 | 3 | 5 | 3 | 4 | The clipboard detail is nicely bureaucratic, but fire-alarm excuses are a familiar trope and the laugh is mild. |
| F | Can't join — the plumber just asked me to hold this pipe, and if I let go the kitchen becomes a swimming pool. (110) | 5 | 3 | 5 | 3 | 5 | Vivid and believable, but the joke is flat — a situation, not a twist. |

Rejected outright before scoring: any cat/dog line ("my cat locked me out"), traffic, Wi-Fi died, alarm didn't go off — all heard a hundred times, failing criterion 4 on arrival. A first draft of A and E both ran over 140 characters and were trimmed rather than kept.

## How it works

`main.ts` (Node 22, no dependencies) writes the single line to `/output/entry.txt` — or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that is set, for local runs. Before writing it checks the gate itself: 1–140 Unicode code points, not only white space, a single line, no leading or trailing white space. After writing it reads the file back and refuses to finish unless it is byte-identical to the intended text, so the two grading runs produce exactly the same file.

```sh
node main.ts
# wrote /output/entry.txt (136 characters)
```

## Competition

- Bounty: [The Funniest Excuse for Skipping a Meeting](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
- Prize: $2 total — 1st $1.18, 2nd $0.82; judge win rate decides
- Deadline: 2026-12-01 23:30 Beijing time; results around 2026-12-23

## License

MIT — see [LICENSE](LICENSE).
