# Synthesis: Mobile Racing Games, and Which of Three Ideas to Build Next ("Project Turbo")

- **Type:** litreview
- **Date:** 2026-12-29
- **Goal:** choose one game for a very small studio to build after its current casual puzzle game.
- **Evidence base:** `evidence.md` (E1 to E35), `sources.md` (S1 to S35, S33 withdrawn), tables in `data/`.
- **Verdict:** Racing: **Stop** as the next game. Pick: **the sort puzzle** (84), then the card RPG (68), then racing (58).

## TL;DR

1. Racing purchases shrink in both vendors' figures, and old games hold 94% of them.
2. Small racing games get noticed less often than small sort games: 11% against 27%, same method.
3. Local vehicle games in Indonesia are a real exception by installs. Their income is unknown.
4. Racing is the dearest of the three to finish. With the scores fixed beforehand it could reach 74 at most.
5. Sort wins every planned re-run. Two large errors, or three small ones, would put the card RPG first.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | Who plays | Partial | F3, Theme 2. Missing: spending, payer share, Indonesian racing players | Medium |
| Q2a | Size, saturation, growth | Partial | F1, Theme 1. Missing: growth by arcade, simulation and kart; a full store list | High for direction |
| Q2b | Competitors and complaints | Partial | F2, F4, Theme 1. Missing: a representative review sample | Medium |
| Q3 | Taste | Partial | F2, Theme 3. Missing: any survey on realism, controls, story or music | Low |
| Q4 | Business model and cost of a player | Partial | F4, Theme 4. Missing: racing income per player, install cost by country | Low to Medium |
| Q5 | Three countries | Partial | F5, Theme 5. Missing: racing income in 5 of 12 countries | Low to Medium |
| Q6 | Cost to build | Partial | F1, Theme 4. Missing: a case that matches the design | Low |
| Q7 | Which idea next | Partial | F1. A judgement on fixed weights | Medium |
| Q8 | What players would pay for this product | Unanswered | Deferred by plan to a demo and price test. Carried to `## Evidence gaps for primary research` | n/a |

## Theme 1 — A shrinking genre with one hot corner

- Purchases fell 11.4% in 2025, and again in 2026 on another base. Casual racing grew 8.6% to $55.0M. Many vehicle games are filed under simulation or arcade and are not covered. (confidence: High) [S7][S8][S10]
- 5 of 44 small-publisher racing games from 2024 and 2025 were noticed; 29 of 94 from 2022 and 2023, when sort had 18 of 80. (confidence: Medium) [S1]
- Small publishers hold 55 of 100 US racing grossing places, so the charts are open but small. (confidence: High for the day) [S2]
- Indonesian vehicle games reached 1 to 19 million installs within weeks to months. One studio's two games differ 400 times. (confidence: High for installs) [S4][S15][S16]

## Theme 2 — Easy to attract, hard to keep

- Best ad-to-install rate of all genres, and about 17% return the next day. (confidence: Medium) [S12]
- US players are about 57% men, about 77% aged 18 to 44. (confidence: Medium) [S8]

## Theme 3 — Taste is mostly unmeasured

- No credible survey on realism, controls, story or music was found. (confidence: High that none was found)
- Local hits combine a vehicle, an open town and customising. This is association, not cause. (confidence: Low to Medium) [S4]

## Theme 4 — Cost and income

- Two-person racing projects ran from 11 person-months with an engine in hand to nearly two years at a loss. (confidence: Medium) [S19][S20]
- About $30 of ad income per 1,000 casual players in Southeast Asia in 30 days. (confidence: Low) [S25]

## Theme 5 — Countries

- The US leads every weighting for racing. Third place is a one-point gap between Indonesia and Canada. (confidence: Medium / Low) [S2][S4][S31]

## Sensitivity of the comparison

| Run | Sort | Card | Racing |
|---|---|---|---|
| Base weights | 84 | 68 | 58 |
| Equal weights | 80 | 70 | 60 |
| Without cost | 78.7 | 70.7 | 64 |
| Without fit | 81.2 | 69.4 | 61.2 |
| Cost, fit and test merged at 25 | 79.1 | 69.8 | 63.1 |
| Card room at 5 | 84 | 76 | 58 |
| Racing cost at 3 | 84 | 68 | 63 |
| Not planned: card room 5, card cost 4, sort cost 4 | 79 | **81** | 58 |
| Not planned: card room 5, sort cost 3 | 74 | **76** | 58 |

All runs: `data/three-idea-score.csv`.

## Design implications

1. **F1 — Choose the next game by the price of one try, not by the size of the idea.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** [S1][S5][S6][S7][S20]
   - **Recommendation:** build the sort puzzle. The typical small result is tiny in all three genres, so the shortest honest test wins.
   - **Validation:** three prototypes (two sort, one arrow puzzle); at least 5 of 8 testers continue past level 20 unasked. If none passes, open the card RPG.
   - **Confidence:** Medium for sort over racing. Low to Medium for sort over card.
2. **F2 — In a local vehicle game, the familiar world comes first and the race second.**
   - **Lever:** Core Interaction Paradigm.
   - **Evidence:** [S4][S15]
   - **Recommendation:** if racing is reopened, start from one familiar vehicle and one area, with short races.
   - **Validation:** two short videos, everyday riding against racing; compare interest before building.
   - **Confidence:** Low to Medium.
3. **F3 — Design the second day before the first race.**
   - **Lever:** Value Delivery & Time-to-Aha.
   - **Evidence:** [S12]
   - **Recommendation:** a racing game must show a reason to return in its first session, because attracting players is the easy part.
   - **Validation:** day-1 return against the 17% genre figure.
   - **Confidence:** Medium for the problem, Low for the remedy.
4. **F4 — Keep money out of the win condition.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** [S3]
   - **Recommendation:** purchases change looks or remove ads, never speed or entry to races.
   - **Validation:** share of low reviews that mention money.
   - **Confidence:** Medium. Matches the genre study's finding on ads and the tycoon study.
5. **F5 — Match the launch country to the theme.**
   - **Lever:** System Architecture & Flow Topology (staged release).
   - **Evidence:** [S2][S4][S31]
   - **Recommendation:** a local vehicle theme launches in Indonesia first. Use a local street theme as one of two themes in the sort test.
   - **Validation:** theme test with two store pages or videos.
   - **Confidence:** Low to Medium. The step from vehicle games to a sort puzzle is our inference.

## Refuted / weak claims

Reproduced from `evidence.md`: racing is a growing genre; cheap installs make racing players worth buying; the local wave is an easy win; Highway Racer Pro had no paid marketing; Turboprop Flight Simulator's income (source not re-opened).

## Evidence gaps for primary research

| Gap | What would answer it |
|---|---|
| Q8: price and willingness to pay | A demo or soft launch with a price test |
| Whether strangers enjoy any of the three ideas | 5 to 8 new players per prototype |
| Income and ad spending of the Indonesian hits | Asking their developers |
| Racing players' spending and taste | A short survey of racing players in Indonesia |

## Sources table (S1..Sn)

See `sources.md`, S1 to S35 (S33 withdrawn at review).

## Gaps & caveats

- The weights were written with the sort and card results known. Racing could reach at most 74, so the score could not have picked it.
- Cost, fit and cheap-to-test overlap and hold 50 of 100 points.
- The Stop rests on a small count: with 6 of 44 the range would reach 26.7% and the verdict would be a close call.
- Small mobile card games: 11 of 52 noticed (21%, range 12 to 34%). Context only, by plan.
- Noticed rates use US iPhone ratings. Racing is an Android genre, and the rule cannot see ad-funded hits in Indonesia.
- The local vehicle list was found through charts and news, so it favours hits.
- One day of charts, in a holiday week. Install counts come from Google Play's page data.
- Steam and mobile numbers are not equivalent.
- Build times are our judgement around a few self-reported cases.
- No racing income data for Canada, South Korea, Indonesia, the Philippines or Thailand.
- The Drag Bike and bicycle games' use of paid ads is unknown.

## Peer Review

2026-12-29. **One combined pass** by a single independent reviewer in three roles (skeptic, domain expert, evidence auditor), not a debate between three people. First verdict: revise. Counts, chart places, scores and money arithmetic were re-run and matched. The pick did not change.

| Objection | Action |
|---|---|
| Design detail in committed files | Accepted. Removed or generalised |
| A shorter build estimate was not shown | Accepted. Range now 8 to 18 months; racing stays third at 63 |
| Growth of casual racing, and vehicle games filed elsewhere, left out | Accepted. Both added |
| Mobile card count missing | Accepted. Added as context |
| Income table compared unlike things | Accepted. Same ad basis for both in Indonesia |
| Robustness overstated | Accepted. 17 real re-runs; the two-error case is now on the first page |
| Backup plan differed from the genre study | Accepted. An arrow puzzle is now one of the three prototypes |
| Noticed rate is fragile; racing led in 2022 and 2023 | Accepted. Both stated |
| Local vehicle list leaves out weak results | Accepted. Stated |
| Complaint counts not reproducible | Accepted. Word lists added to `data/method.md` |
| Planned failures not shown | Accepted. Four named in the report |
