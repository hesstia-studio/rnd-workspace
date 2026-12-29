# Synthesis: Sort Puzzle Games, a Deep Dive ("Project Next")

- **Type:** litreview
- **Date:** 2026-12-29
- **Goal:** decide which sort puzzle a very small studio should prototype first, and what to combine it with.
- **Evidence base:** `evidence.md` (E1 to E35), `sources.md` (S1 to S31), tables in `data/`.
- **Verdict:** the control, a new material on the plain tube rule, ranks first. Best combination, shop orders: **Reposition**.

## TL;DR

1. Space pressure is the core of every sort loop. The rule on top of it varies.
2. Tubes are the most copied rule and were noticed least in 2024-25. Shelves did better. Belts earn the most and are crowded.
3. Fresh materials were noticed about three times as often as water, balls and shop goods in 2024-25. The split was found after looking.
4. No combination beat the plain rule with a new material, for either scorer.
5. Shop orders are common as a goal. An exit order that changes the sorting itself is still rare.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | Who plays | Partial | Theme 4. Missing: age, gender and spending for the leading sort games | Low |
| Q2 | Rules, and which get small teams noticed | Partial | F1, Theme 1. Missing: any causal test | Medium |
| Q3 | Core loop | Partial | F1, F4, Theme 2. Missing: play sessions, level length | Medium |
| Q4 | Themes and looks | Partial | F2, Theme 3. Missing: a controlled theme test | Low to Medium |
| Q5 | Earning | Partial | F5, Theme 5. Missing: income of small sort games, share of chosen ads | Medium |
| Q6 | Fullness and competitors | Partial | F3, Theme 1. Missing: a full store list | High for direction |
| Q7 | Combinations | Partial | F3, Theme 6. A judgement on fixed weights | Medium |
| Q8 | Three countries | Partial | Theme 7. Missing: sort income by country | Medium / Low |
| Q9 | What players would pay for this product | Unanswered | Deferred by plan to a prototype and a small launch. Carried to `## Evidence gaps for primary research` | n/a |

## Theme 1 — Common rules, uneven attention

- 25.9% of small-publisher sort games from 2024-25 were noticed; tubes 14.9%, shelves 36.2%. In 2026 no clear difference. (confidence: Medium, association) [S1]
- Belts hold 9 of 21 sort places on the US top-earning chart. (confidence: High for the day) [S2]
- 840 new sort games in H1 2026, and purchases up 229%. (confidence: High) [S9]
- Four "small" winners probably share an operator with a large publisher. (confidence: Medium) [S4]

## Theme 2 — Space pressure is the loop

- Limited slots, tubes or belt space create tension; the sale comes at the stuck moment. (confidence: Medium) [S11][S13]
- About 100 levels are enough for a first public version at one publisher. (confidence: High for that publisher) [S14]
- Plain boards with two empty tubes are easy to generate; difficulty is the work. (confidence: Medium, our own program test, see `data/method.md`) Deciding solvability in general is NP-complete. (confidence: High) [S18]

## Theme 3 — Material may matter more than the rule

- Fresh material: 19 of 37 noticed against 16 of 98 (2024-25); 17 of 89 against 9 of 117 (2026). Not planned, not causal, and not visible within 2026 tubes. (confidence: Low to Medium) [S1]
- Glossy 3D-style objects in 15 of 24 store pages. (confidence: Low) [S5]
- No controlled test of theme, 3D, sound or vibration was found. (confidence: High that none was found)

## Theme 4 — Players are mostly unmeasured

- Two Japanese bus sort games peak at ages 35 to 44. (confidence: Medium, neighbouring games) [S15]
- Happy reviews speak of fun and challenge more than of calm. (confidence: Medium, word counts) [S3]

## Theme 5 — Ads first, rescue second

- Ad share runs from about 24% to 90%. (confidence: Medium) [S11][S13]
- 58% of low reviews mention ads. (confidence: High for the sample) [S3]
- Middle price to remove ads: $5.99. (confidence: Medium) [S4]

## Theme 6 — Combinations

- Control 80 and 78; orders 66 and 66; third to eighth place are a tie. (confidence: Medium, judgement)
- Orders appear in more than 50 games, mostly as a goal. (confidence: Medium) [S1]
- Exit-order packing exists in two games outside food. No small game with it was noticed. (confidence: Medium) [S23][S29]
- Failures: six themed small games stayed under 100 US ratings, three of them with customer orders. (confidence: High for the counts) [S1]

- Tea café with mixing: added after scoring at the user's suggestion, so unscored. A double-layer rule makes sorting necessary; single layers do not. Boba sorting is filling quickly, matcha less so. (confidence: Low for demand, Medium for the rule) [S31]

## Theme 7 — Countries

- The genre study's order stands: US, UK, Japan. (confidence: Medium / Low for third) [S2][S6]

## Sensitivity of the score

| Run | Scorer A: first, second | Scorer B: first, second |
|---|---|---|
| Fixed weights | control 80, orders 66 | control 78, orders 66 |
| Equal weights | control 76.7, orders 66.7 | control 73.3, orders 66.7 |
| Without demand | control 75, orders 67.5 | control 72.5, orders 67.5 |
| Without open space | control 90.6, orders 77.6 | control 88.2, orders 77.6 |
| Without cost | control 73.3, tidy 64 | control 70.7, battle 65.3 |
| Without clarity | control 76.5, orders 63.5 | control 74.1, orders 63.5 |
| Without earning | control 83.5, orders 63.5 | control 81.2, orders 63.5 |
| Without reuse | control 80, orders 62.2 | control 80, orders 62.2 |

Low cells moved to 0 and 5 (demand for logic, idle and battle, scorer A) give at most 74, so the first place holds; logic (74) or idle (71) could pass orders for second place. If the control's open space were 0 instead of 1, it would score 77 and 75 and still lead. No cell differs by 2 or more between the scorers.

**Verdict tests for shop orders.** (a) Shelves 36.2% against a base of 25.9%; the interval includes the base: not shown to differ. With linked publishers removed: 33.3% against 23.1%, same reading. (b) Noticed examples: passes. (c) More than 50 games against a limit of ten: fails. **Reposition.**

## Design implications

### F1. Build one shared space-pressure engine, and make the rule a layer on it
- **Structural lever:** core interaction model. Stacks, limited free places and a lost-position check are one system; tube, queue and board rules sit on top.
- **Evidence:** Themes 1 and 2. [S11][S13]
- **Confidence:** Medium.

### F2. Choose the material before the mechanic
- **Structural lever:** mental model. A material that stacks in real life explains "only the top piece moves" without a tutorial.
- **Evidence:** Theme 3; association, found after looking. [S1]
- **Confidence:** Low to Medium.

### F3. If orders are added, let the order change the sorting
- **Structural lever:** goal structure. A recipe decides which ingredients must be gathered first (mixing), or a visible queue decides what goes on top (exit order). Most rivals use orders as a goal label.
- **Evidence:** Theme 6 and our own rule tests. [S1][S23][S29][S31]
- **Confidence:** Medium for the gap, Low for demand.

### F4. Detect the lost position, say so, and offer a chosen way out
- **Structural lever:** failure and recovery flow. The game recognises the dead end and offers one extra place, undo or restart.
- **Evidence:** Theme 2, and 56 of 595 low reviews about unfair levels. [S3][S11]
- **Confidence:** Medium.

### F5. Separate forced ads from help the player chooses
- **Structural lever:** monetization architecture. Paying to remove ads ends the interruptions and keeps the help.
- **Evidence:** Theme 5. [S3][S4]
- **Confidence:** Medium.

## Refuted / weak claims

As listed in `evidence.md`: the 43% day-1 figure for Magic Sort, "sorting reduces anxiety", the sort-type return rates that could not be re-read, "shop orders are a fresh idea", and "small teams win with water sort".

## Evidence gaps for primary research

- Would players choose the material? Three-picture test, 10 people.
- Is mixing more engaging than plain sorting? 8 testers, both prototypes, order swapped.
- Do players come back? Small launch, day 1 and day 7.
- What would players pay for this product (Q9)? Price test after launch.

## Sources table (S1..Sn)

See `sources.md`, S1 to S31. The report cites them by the same numbers.

## Gaps & caveats

- The tea café section was added after the peer review below and has not been independently reviewed.
- Tea is a liquid. Liquids were in the group that was noticed least, so the plain version risks looking like water sort.
- Codes and scores come from AI readers. The second coder and the second scorer are also AI models.
- Apple's search favours popular games, so noticed rates are too hopeful.
- "Tried" counts per combination were not cleaned one by one.
- The material split and the ownership check were added after the freeze and are disclosed in `data/method.md`.
- Shared ownership is inferred from price lists and page templates, not proven. Other linked publishers may remain.
- No game was played. The loop comes from written breakdowns and store pictures.
- Combination installs from Google Play use an undocumented field.

## Peer Review

- **Date:** 2026-12-29. **Form:** one combined pass by an independent reviewer covering the Research Skeptic, Domain Expert and Evidence Auditor roles. Not a three-person debate. The reviewer is an AI model.
- **Verdict on the draft:** revise. The re-run counts, rates and scores matched. Eight must-fixes and twelve should-fixes.
- **Applied after checking each one:**
  1. Prototype 2 could not be won under its written rule, and sorting normally would have solved it. The rule was rewritten and tested with a solver.
  2. The tester threshold (past level 20) was impossible with 20 levels. Now 30 levels, with a threshold per prototype.
  3. A one-sided re-score of 81 points for exit-order packing was removed.
  4. Satay was recommended although skewers are full. Replaced by plain tubes as a comparison picture.
  5. Missing rivals were added: Steam Sort, Dabba Dash, Bento Sort, Grill Sort and an earlier Nut Sort.
  6. Food results are no longer pooled across the two windows.
  7. Six small failures are described.
  8. Studio details were shortened in committed files.
  9. The report now says that tubes were chosen for cost, not proven demand.
  10. Wording was corrected on "fresh" materials, the difficulty study, store platform, AI coding, backgrounds, and the less stable second place. The change of the ad-removal price is explained.
  11. The control's open-space score is disclosed as generous; a score of 0 does not change the winner.
  12. The board test was re-run with a saved script: 1,499 of 1,500 instead of 1,500.
- **Not resolved:** all coders, scorers and the reviewer are AI models; no game was played.
