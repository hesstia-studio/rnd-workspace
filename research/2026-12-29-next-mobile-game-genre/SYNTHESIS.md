# Synthesis: Which Genre for Our Next Mobile Game ("Project Next")

- **Type:** litreview
- **Date:** 2026-12-29
- **Goal:** choose the genre, target player, business model and first three countries for a very small studio's next mobile game.
- **Evidence base:** `evidence.md` (E1 to E53), `sources.md` (S1 to S59), tables in `data/`.
- **Verdict:** Reposition. Build a sort puzzle with a changed core rule, tested cheaply before any launch. Match-3 and merge are out of reach. **Departure declared:** under the strict reading of the plan's rule no genre is a Go and the highest-scoring Reposition is block (86), not sort (82). Under the hand labels sort is the only Go. The gap is inside the plan's 5-point close-call range, for which the plan gives no tie-breaker.

## TL;DR

1. The heatmap's directions hold, its dollar sizes do not reconcile with AppMagic's own table, and it leaves out ad income.
2. Sort is the best fit by growth and by turnover at the top. Room for small teams does not separate the genres.
3. Block scores 86 and sort 82, a close call. Sort is chosen on judgement: the studio already has a casual puzzle in testing, and block releases nearly doubled. Doing nothing new until the current launches finish is a fair alternative.
4. Bought players lose money in every country with data. Growth has to come from free channels or a publisher.
5. The most repeated complaint is ads, and one paid product design makes it worse.
6. Test in Indonesia, earn in the US and UK, then decide on Japan.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | What the heatmap shows | Partial | F1, Theme 1. Missing: its months, stores and definitions | High for direction |
| Q2 | Who plays | Partial | F3, Theme 2. Missing: any data on sort, jam or tile players | Medium for puzzle, none for sort |
| Q3a | How full each genre is | Partial | F1, Theme 3. Missing: a full store list; search favours popular games | High as a count, Medium as a comparison |
| Q3b | Closest competitors and complaints | Partial | F2, F3, Theme 3. Missing: a representative review sample | Medium |
| Q4 | What players like | Partial | F2, Theme 4. Missing: controlled tests of theme, sound or story in sort games | Low to Medium |
| Q5 | Business model, ad cost, what is kept | Partial | F3, F4, Theme 5. Missing: current publisher terms, ad income of a small sort game | Medium for direction, Low for size |
| Q6 | First three countries | Partial | F5, Theme 6. Missing: puzzle income by country, rules in Canada and Japan | Medium |
| Q7 | Which genre to build | Partial | F1. A judgement on fixed weights; tied with block | Medium |
| Q8 | What players would pay for this product | Unanswered | Deferred by plan to a demo and price test. Carried to `## Evidence gaps for primary research` | n/a |

## Theme 1 — Growth is real, but it is not the same as an opening

- Sort purchases grew in every source, from +170% to +229% depending on period. (confidence: High) [S7][S9][S11]
- Match-3 is flat to falling, and no new release from H1 2026 reached $100,000 in a month. (confidence: High) [S8][S11]
- Merge grows, but its leader took about a third of 2025 income and a typical project needs 8 to 12 people. (confidence: Medium) [S6][S48]
- The picture is a consultant's post, not an AppMagic report. (confidence: High) [S5]

## Theme 2 — The known player is a puzzle player, not a sort player

- US puzzle users are about 76% women and 72% aged 35 or over. (confidence: Medium) [S27]
- Relaxation leads as a motive, and the right level of challenge still matters. (confidence: Low to Medium) [S29][S30]
- No source profiles sort players. (confidence: High that none was found)

## Theme 3 — Crowded everywhere, with fast copying

- Noticed rates for small publishers run from 21% to 32% with overlapping ranges. (confidence: Medium) [S1]
- 14 of 18 sort games on the US grossing chart are from 2025 or 2026, against 0 of 17 for match-3. (confidence: High for the day) [S2]
- Four similar tidy-up games on the US charts came out within a week of Tidy Room. The dates suggest parallel development, not proven copying. (confidence: High) [S2]
- Logic puzzles went from 64 found games to 431 in a year, and almost none of the Queens, nonogram or sudoku games were noticed. Arrow puzzles were (18%, against 13% for sort in 2026). (confidence: High as a count) [S1]

## Sensitivity of the genre score

| Run | First | Second | Third |
|---|---|---|---|
| Base weights | block 86 | sort 82 | jam 76 |
| Equal weights | block 88 | sort 84 | logic 78 |
| Without room | block 88.6 | sort 82.9 | logic 77.1 |
| Without growth | logic 83.8 | block 82.5 | sort and tile 77.5 |
| Without ad budget | block 92.5 | sort 87.5 | jam 85 |
| Without build cost | sort and block 82.5 | | jam 80 |
| Without basket fit | block 84.4 | sort 80 | jam 73.3 |
| Logic growth at 0 / 5 (missing evidence) | logic 67 / 87 | | |

Sort never wins alone. Match-3 is last or near last in every run.

## Theme 4 — Taste evidence is thin

- A theme change on ads and store page alone improved install results in one agency case. (confidence: Low to Medium) [S32]
- Easier levels for players about to leave brought more back. (confidence: Medium) [S56]
- AI use puts off about 4 in 10 gamers in a general sample. (confidence: Medium) [S33]

## Theme 5 — The money does not cover paid growth

- US Android: about $4.81 to buy a puzzle player, against an estimated $0.28 to $0.78 earned. (confidence: Medium for direction, Low for size) [S17][S18][S19]
- A two-person studio reached the top of the genre with a publisher. (confidence: Medium) [S25][S7]
- Published solo results run from about $120 in total to over $10,000 a month. (confidence: Medium, self-reported) [S21][S22]

## Theme 6 — Cheap countries teach, rich countries pay

- The US leads every weighting of the country score. (confidence: Medium) [S6][S59]
- Indonesian puzzle installs cost $0.26. (confidence: High as published) [S17]

## Design implications

1. **F1 — Choose sort, and change the rule instead of the skin.**
   - **Lever:** Core Interaction Paradigm.
   - **Evidence:** [S1][S2][S7][S8][S13]
   - **Recommendation:** keep the one-tap sorting rule and add one planning rule, such as order of delivery. Sort is preferred to block, which scores four points more, because the studio already has a casual puzzle in testing and new block games grew 89% in a year. Sort also passed the room test that block missed, by one point each, which is noise.
   - **Validation:** three grey prototypes; 5 of 8 testers continue past level 20 unasked.
   - **Confidence:** Medium for sort over match-3 and merge. Low for sort over block.
2. **F2 — Prove the loop before the wrapping.**
   - **Lever:** Value Delivery & Time-to-Aha.
   - **Evidence:** [S25][S32][S30]
   - **Recommendation:** order the work as loop, then theme test, then levels. No story, decoration or events before day-7 return is known.
   - **Validation:** 500 new players; 30% on day 1 and 8% on day 7.
   - **Confidence:** Medium for the order, Low for the thresholds.
3. **F3 — Separate forced ads from chosen ads in the system, not only in the shop text.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** [S3][S30][S34][S35]
   - **Recommendation:** "no ads" removes forced ads only. Reward ads stay. Every level is solvable without a paid item.
   - **Validation:** share of reviews that mention ads; return rate of buyers.
   - **Confidence:** Medium. Matches the prior tycoon monetization study.
4. **F4 — Design for free discovery or a publisher, because paid growth does not pay back.**
   - **Lever:** System Architecture & Flow Topology (the path from video or store page to the first level).
   - **Evidence:** [S15][S16][S17][S18][S24]
   - **Recommendation:** the first ten seconds of play must be the video. Send a prototype to publishers early and treat a refusal as information.
   - **Validation:** installs per channel; publisher test results.
   - **Confidence:** Medium.
5. **F5 — Split test countries from earning countries.**
   - **Lever:** System Architecture & Flow Topology (one build, staged release).
   - **Evidence:** [S6][S17][S20][S59]
   - **Recommendation:** Indonesia and the Philippines first, then the US and UK on both stores, then Japan or Canada.
   - **Validation:** compare day-7 return between the two groups before translating.
   - **Confidence:** Medium; Low for third place.

## Refuted / weak claims

Reproduced from `evidence.md`: the picture is not an AppMagic publication; "build match-3 because the money is there"; "sort is open to anyone"; "logic puzzles are the safe solo choice"; Pixel Flow's total ad spend; "$3 to $30 a day" for solo games; 85% dislike of AI (core PC and console sample).

## Evidence gaps for primary research

| Gap | What would answer it |
|---|---|
| Q8: price and willingness to pay | Soft launch with a price test |
| Who plays sort games | A short survey inside the soft launch |
| Which theme wins | Two store pages or two videos for one prototype |
| Return rate of an ordinary sort game | Our own first 500 players |
| Publisher terms | Asking two or three publishers |

## Sources table (S1..Sn)

See `sources.md`, S1 to S59.

## Gaps & caveats

- The Android check matched 22 of 75 sort games tried, so it covers the more successful ones.
- Sources draw genre borders differently. AppMagic counts Block Out as block, we count it as sort. With keyword labels alone, 10 of 15 sort games on the US grossing chart are from 2025 or 2026.

- Store search returns popular games first, so noticed rates are too high. Publisher size cannot reveal hidden owners.
- One day of charts, in a holiday week, puzzle category only for the genre tables.
- The block keyword rule still mislabels about 13% of its games.
- The logic genre was added after seeing its chart places.
- The room criterion did not separate the genres: all six reached the top of its first anchor.
- Income figures join sources with different players and years.
- Scores are one researcher's judgement on fixed anchors.
- Apple's robots.txt asks crawlers to skip the API paths used here; see `data/method.md`.

## Peer Review

2026-12-29. **One combined pass** by a single independent reviewer in three roles (skeptic, domain expert, evidence auditor), not a debate between three people. First verdict: revise. The counts, scores and money arithmetic were re-run and matched, except the review count.

| Objection | Action |
|---|---|
| The strict rule points to block; not disclosed | Accepted. Stated on the first page and in the verdict |
| Sensitivity results missing | Accepted. Table added |
| Block growth shown selectively | Accepted. Both figures shown for both genres |
| Sort's third test fails only on Match Factory | Accepted. Both readings shown |
| Crowns income credited to one game | Accepted. Checked at the source and corrected |
| Logic compared unfairly; arrow puzzles beat sort in 2026 | Accepted. 2026 rates shown for sort, block, jam and tile; arrow named as the next option |
| Pixel Flow is owned by Scopely | Accepted. Sort's room score cut, total 85 to 82 |
| "105 mention ads" did not reproduce | Accepted. Corrected to 91, with word list |
| Tidy-up games not shown to be copies | Accepted. Reworded |
| Building nothing not argued | Accepted. Named on the first page |
| Smaller points (genre borders, Fallmatch, Android sample, wording) | Accepted |

The reviewer could not open S5 and S25. We opened both earlier the same day and checked the quoted figures.
