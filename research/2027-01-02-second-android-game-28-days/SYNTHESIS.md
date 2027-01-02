# Synthesis: A Second Android Game in 28 Days ("Project Sprint")

- **Type:** litreview
- **Date:** 2027-01-02
- **Goal:** choose a genre one person can finish, test and market on Android between 2 and 30 January 2027, with the best chance of earning something.
- **Evidence base:** `evidence.md` (E1 to E39), `sources.md` (S1 to S39), tables in `data/`.
- **Verdict:** close call. Block puzzle 84 and sort puzzle 81 of 100. The rule's next choice after block is screw and jam (71, Go). We recommend **sort**, which our rule calls **Reposition**, as a small, capped test. No genre was both easy and likely to earn.

## TL;DR

1. No genre we could count is both cheap to build and often successful for a single maker.
2. Publishers under a person's name passed 100,000 installs in 4 of 69 puzzle, card, quiz and arcade games (5.8%). Most genre success rates describe companies.
3. Block scored highest by the rule. We depart from it because it is too close to the studio's first game.
4. A second app very likely needs its own 14-day test. A public launch by 30 January needs every step to go at its best speed.
5. Free promotion is unpredictable, so the affordable loss matters more than the forecast.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | Who plays | Partial | Theme 4. Missing: any age or gender data for sort players | Medium |
| Q2 | Fullness, small teams, competitors | Partial | F1, Themes 1 and 2. Missing: Android-only games | Medium |
| Q3 | Likes and complaints | Partial | F3, Theme 4. Missing: causal tests | Medium |
| Q4 | Business model and price | Partial | F4, Theme 5. Missing: income of small sort games | Low to Medium |
| Q5 | First countries | Partial | F5, Theme 6. Missing: Android-only demand by country | Medium |
| Q6 | What fits in 28 days | Partial | F2, Theme 3. Missing: a plain Google sentence on second apps | High for rules |
| Q7 | Free marketing | Partial | F3, Theme 5. Missing: a measured views-to-installs rate | Medium |
| Q8 | Would they play or pay for this game | Unanswered | Deferred to a prototype test, a soft launch and a price test | - |

## Theme 1 — Genre success rates mostly describe companies
- Across 385 matched small-publisher games, those published under a person's name passed 100,000 installs 18.5% of the time, against 40.2% for the rest (E14). Confidence: Medium, labelled after the first look. [S2]
- In 11 puzzle, card, quiz and arcade genres the count was 4 of 69. In six of them it was 0 of 42, but those six were grouped after looking. Idle had 3 of 8 and job simulator 6 of 21. For sort alone it was 0 of 6, with a middle result of 4,739 installs (E15). Confidence: Medium. [S2]

## Theme 2 — Growth and room point to different genres
- Sort has the clearest growth in purchases, +229%, but its found rate of 30% is under the 38.9% median. The interval includes the median, so it is not shown to differ (E13, E17). Confidence: Medium. [S2][S16]
- Idle (55.6%) and jam (50.0%) had more room. Idle has no market figure, and jam needs the most building time of the two genres that passed every test (E13). Confidence: Medium. [S2]
- Arrow puzzles passed their peak between June and October 2026 (E18). Confidence: High. [S19][S20]

## Theme 3 — Google's calendar is the tightest limit
- Twelve testers for 14 days in a row, then a review that usually takes up to seven days (E1, E2). Confidence: High. [S3]
- A second app very likely starts its own count (E4). Confidence: Medium. [S3][S5]

## Theme 4 — Players are only partly known
- US Android puzzle players are about 63% women and spread across all ages (E22). Confidence: Medium. [S25]
- Ads are the main complaint in unhappy sort reviews, 58% (E24). Confidence: High as a count. [S27]

## Theme 5 — Small income, unpredictable promotion
- Estimated income per 1,000 players is $280 to $780 in the US or UK and about $40 in Indonesia (E26). Confidence: Low to Medium. [S26]
- Known free-promotion results run from 0 installs to 25,000 players over 22 months, and the latter earned about $120 (E12, E29, E30). Confidence: Medium. [S15][S37]
- Three small local games have 286, 517 and 557 installs, two of them under three weeks old (E34). Confidence: Low. [S29]

## Theme 6 — Test in one country, earn in others
- US 94, UK 73, Japan 71 in the December score. Android holds 44%, 50% and 40% of phones there (E38, E39). Confidence: Medium. [S26][S36]

## Sensitivity of the score
| Re-run | Winner |
|---|---|
| Main score | Block 84, sort 81, arrow 74, jam 71 |
| Scorer 1 / scorer 2 | Sort 79 to 78 / block 90 to 83 |
| Equal weights | Sort and block tie at 82 |
| Without cost | Jam 81, block 79, sort 75 |
| Without room | Sort 81, block 79 |
| Without income / marketing / market | Block each time |
| Missing evidence at 0 or 5 | Block, sort unchanged |
| Rule at 10,000 installs | Same verdicts for block, sort and jam |
| Rule at 1,000,000 installs | Jam falls to Reposition; block and sort unchanged |

The gap is under 5 points and the winner changes, so this is a close call. Our plan says a close call goes to the genre with the earlier credible test build. Block could reuse the first game's code and might be as early. We set it aside for a reason the rule did not contain: Google's policy on near-identical apps (E6), and two similar games from one studio competing with each other. **That is our judgement and a departure from the rule.** With block set aside, the highest Go is screw and jam. Skipping it for its build time is a second departure, because cost is already part of the score. Block's lead is thin: with 7 hits of 20 instead of 8 it scores 79 and fails the room test.

## Design implications
1. **F1 — Choose by affordable loss (System Architecture & Flow Topology):** build the smallest complete sort loop on a shared rules engine with generated levels, and cap it at 28 days. The middle person-published sort game has 4,739 installs, so the plan must be worth doing at that size. Basis: E14, E15.
2. **F2 — Design the game around a 14-day test (Value Delivery & Time-to-Aha):** the first tester build needs a full loop and enough levels to bring testers back, since weak tester engagement can lead to a longer test. Basis: E1, E2.
3. **F3 — Make the lost position visible (Cognitive Load & Mental Models):** show that the board is stuck, and offer undo or an extra cup. It answers complaints about unfair levels and gives a clear failure to film. The link to installs is from paid ads only. Basis: E24, E31.
4. **F4 — Put ads between levels and let help be chosen (Core Interaction Paradigm):** no ad at the start of a level, and reward ads only for help the player asks for. Basis: E8, E24.
5. **F5 — Split the learning market from the earning market (System Architecture & Flow Topology):** use few words on screen so one build works in Indonesia, the US and the UK. Basis: E26, E38.

## Refuted / weak claims
- "A 2D horror game is the better bet for one person." Suggested by the first sample (7 of 12), failed the fresh check (2 of 17, bar 25%). Of 50 horror pages viewed, about 17 looked 2D or built from still pictures, and 7 of those passed 100,000. It stays an unproven lead.
- "Falling-fruit and one-tap games are easy wins because they film well." Found rates were 9.5% and 8.0%.
- "You can still follow the arrow trend." Its two measured leaders lost half their downloads in four months.

## Evidence gaps for primary research
- Do people keep playing this sort game? Needs 8 people and a prototype.
- What share of viewers install after a clip? Needs the studio's own clips and store links.
- Does a second app need its own test on this account? The new app's Play Console dashboard will show it.

## Sources table (S1..Sn)
See `sources.md`, S1 to S39.

## Gaps & caveats
- Games were found through Apple's search, so Android-only games are missing. Many Indonesian games are Android-only.
- Removed games are missing, so found rates are probably too high. They are not chances of success.
- Person or company was judged from the publisher's name, after the first results. A person's name can hide a team.
- Cost, income and marketing scores are our judgement, from two scorers of the same kind (AI).
- Arcade and calm groups contain about a quarter of wrongly labelled games. Neither can win.
- Income figures are old estimates with a wide range, not a forecast.
- The launch plan misses gate item 5 twice: tester build on 8 January instead of 5 January, and features finished on 18 January instead of day 10. This leaves time for the first game.
- The tea theme is a liquid look, the group noticed least in the December study. Solid contents are suggested, untested.
- Of 1,048 games tried, 663 were not on Google Play under the same ID. Dates are App Store dates, and 24 matched games reached Google Play before 2025.

## Peer Review
**2027-01-02. One combined, independent pass** by an AI reviewer in three roles (Skeptic, Domain Expert, Evidence Auditor). Verdict: revise, 7 must-fixes. It recomputed the found rates, scores, re-runs and income table, and they matched.

| Objection | Result |
|---|---|
| Screw and jam's Go and the second departure were hidden | Accepted, now on the first page |
| The $120 case was missing beside the income table | Accepted |
| 0 of 42 was a selected group | Accepted, 4 of 69 shown |
| Iced drinks contradict the advice on materials | Accepted, solid contents suggested |
| Local-theme claim too strong | Accepted, lowered to Low |
| The schedule breaks the gate | Accepted, stated in the report |
| 4,700 installs rests on six games | Accepted |
| 13 smaller points | Applied |

Not checked by the reviewer: four rival install counts, and vendor reports at their source.
