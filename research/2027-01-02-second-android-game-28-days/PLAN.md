# Research Plan: A Second Android Game in 28 Days ("Project Sprint")

- **Status:** Approved (7 must-fixes applied 2027-01-02; approval covered by running `/market-research`)
- **Type:** litreview (with counts of public store data)
- **Goal it serves:** choose a genre that one person can finish, test and market on Android between 2 and 30 January 2027, with the best chance of earning something.

## Studio profile
One developer with AI coding tools, Unity, 2D art and audio already in place, working tools for rules, tests, builds and store releases. One public Android game, one puzzle in closed testing, one racing project at prototype stage. Almost no ad budget. Knows Indonesia well. Measured speed: the first puzzle went from empty project to a closed-test build in five days of Unity work (21 to 25 December 2026), after several days of design and prototypes, and kept changing for more than a week after that.

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | Who plays these genres: behaviour, profile, spending? | B2, earlier studies | Partial: published surveys only |
| Q2 | How full is each genre, do small teams get noticed there, and who are the closest competitors? | B1 store counts | Partial: search does not return every game |
| Q3 | What do players of these genres like and complain about? | B2, reviews in earlier studies | Partial: association, not cause |
| Q4 | Which business model and price fit, and what does the studio keep? | B3 | Partial: benchmarks, not a forecast |
| Q5 | Which three countries first? | Earlier country score, re-checked for an Android-only launch | Partial: estimates |
| Q6 | What can one person really finish in 28 days, with Google's testing steps included? | B4: Google's own pages, developer reports | Partial: rules yes, build times are self-reported |
| Q7 | How can it be marketed in 28 days without a budget, and what does that bring? | B5 | Partial: cases, no controlled tests |
| Q8 | Would they play this game, and what would they pay for it? | None | No: deferred to a prototype test, a soft launch and a price test |

## Search angles
- **B1** Apple's documented search API for discovery; Google Play app pages for Android installs.
- **B2** Player surveys and benchmark reports, late 2025 and 2026.
- **B3** Ad income, retention and purchase benchmarks for Android; store fees.
- **B4** Play Console help on testing and production access; reports of games built in a month or less, failures included.
- **B5** Cases of organic installs for solo Android games: short video, store search, communities, Indonesia.

## Inclusion criteria
- Platform rules: Google's own page, opened on the day of writing.
- Market size: 2025 or newer. Estimates are called estimates.
- Developer reports: named or linkable, with numbers. Self-reported is said so.
- No reviewer or tester names, IDs or full text in committed files.

## Definitions fixed before analysis (2027-01-02, before the new pull)

**Disclosure.** The iPhone counts for sort, block, tile, jam, arrow and logic come from the December studies and were known when these rules were written. So were the December scores (sort 82, block 86, logic 75). Nothing was known about the nine new genres except the quick December scores for idle, arcade and word.

- **15 candidates.** From the December data: sort, block, tile match, screw and jam, arrow, logic grid (sudoku, nonogram, Queens). New: word, solitaire and card classics, idle and clicker, drop-merge (2048 and falling-fruit type), one-tap arcade, quiz, job simulator, calm and tidy, short horror.
- **Discovery:** Apple Search API, US store, games, four fixed terms per new genre. Terms and keyword rules: `data/method.md`.
- **Small publisher:** all its other games hold under 50,000 US App Store ratings in total.
- **iPhone noticed rate:** share of small-publisher games released in 2024 and 2025 with 1,000 or more US ratings, with a 95% Wilson interval.
- **Android found rate (main measure):** for small-publisher games released from 1 January 2025 to 30 September 2026 with the same bundle ID on Google Play, the share with **100,000 or more installs**; also 10,000 and 1,000,000. Up to 75 tried per genre, random order, seed 7. Under 20 matches is "insufficient".
- **Build gate (pass or fail), before any score.** A first public version needs all five: (1) core rule playable in 3 days; (2) levels or content made by a program, or under 40 hand-made pieces; (3) no 3D world, no server, no multiplayer, no weekly events; (4) under about 60 pictures; (5) a stable, playable build uploaded to closed testing by day 4 (5 January), and feature-complete by day 10 through updates. Updates are reported not to restart the 14 days (Medium confidence, re-checked in B4).
- **Score for genres that pass, 100 points:**

| Criterion | Weight | 0 | 3 | 5 |
|---|---|---|---|---|
| Cost and reuse | 25 | full 28 days, nothing reused | about 14 days | under 10 days, code or a prototype exists |
| Room for a small team (Android found rate at 100,000) | 25 | under 5% | 15 to 25% | 40% or more |
| Income per player without an ad budget | 20 | no natural place for ads | normal interstitial and reward ads | many short sessions, or a proven solo case |
| Free marketing | 20 | needs an explanation | clear in a 10-second clip | clear in 3 seconds and with a hook people share |
| Market direction | 10 | falling more than 10% | 0 to 20% growth | over 60% growth |

Missing evidence scores 2 and is re-run at 0 and 5. Room with under 20 matches also scores 2, is marked Low and is re-run at 0 and 5; the iPhone rate is shown beside it and never converted to a score. Between the anchors: room of 5 to 15% scores 1 or 2, 25 to 40% scores 4; market of -10 to 0% scores 1 or 2, 20 to 60% scores 4. The ranking is re-run with equal weights and with each criterion removed. A gap under 5 points, or a winner that changes in any re-run, is a **close call**.

- **Decision rule.** The gate and two tests set eligibility; the score ranks eligible genres. *Room test:* found rate at 100,000 installs at or above the median of genres with 20 or more matches. *Market test:* latest full-year downloads, or purchase revenue if downloads are unavailable, at 0% or above in a named source whose definition fits the genre. **Go:** gate and both tests pass. **Reposition:** gate and one test pass. **Stop:** gate fails, or neither test passes. Unknown or conflicting market direction, or under 20 matches, counts as not passed but not failed: the genre is capped at Reposition. Recommend the highest-scoring Go; if none, the highest-scoring Reposition with its required change; if all Stop, build nothing new. In a close call, prefer the genre with the earlier credible test build, and say so.
- **Small samples.** Every found rate is shown with n and a 95% Wilson interval. If the interval includes the median, the room result is "not shown to differ" and the verdict is provisional. The rule is re-run at 10,000 and 1,000,000 installs; a changed verdict is a close call.
- **Judgement scores are locked first.** Gate results and the cost, income and marketing scores are saved with a timestamp before any Android found rate is opened (`data/locked-scores.csv`). A second scorer, not shown the first scores, repeats them. A winner that differs between scorers is a close call. Later changes are logged with their evidence.
- **Schedule rule.** Day 1 is 2 January; the deadline is 30 January. Working back: access application by 23 January, so 12 testers opted in by 9 January, with no spare time for release review or a refusal. The report shows a best, an expected and a refused-once case. Unless the expected case fits, it says first that a public launch by 30 January is not the plan, and sets the day-28 target as "test complete, access applied for, store page and videos ready". Whether a second game needs its own test is unconfirmed; assume yes until shown otherwise.
- **"Profitable enough":** cash income above cash cost within 90 days of launch. The report gives installs needed for $100, $500 and $1,000, and never a forecast.
- **Countries:** weights demand 35, demand against language size 15, price level 20, translation 15, access and risk 15. The December table is reused; only Android share and launch order are re-checked.
- **"Do nothing new"** wins if any of these holds: no genre is Go or Reposition; the new game would take time needed for the first puzzle's test fixes or access application; or the installs needed to cover cash cost within 90 days exceed the median installs of small-publisher games in the chosen genre's sample. That median covers different ages and is a rough check, not a forecast.

## Amendment after the first results (2027-01-02, written before the new pull)
**Why.** The "small publisher" filter lets companies through (Nexon was in the sample). Publisher names were therefore labelled as a person's name or not, without seeing installs. Person-named publishers: 0 of 42 games in sort, block, arrow, logic, word and arcade passed 100,000 installs; horror 7 of 12. This was found after looking, so it is a lead.

**Second flaw.** Gate item 3 failed horror because it was assumed to need a 3D world. A "find what changed" (anomaly) game made of still pictures would pass items 1 to 5. It is added as a 16th candidate, **2D anomaly horror**.

**Check, fixed before the pull.** New terms: anomaly game, observation horror, spot the difference horror, backrooms, 2d horror, night shift horror. Same rules for publisher size and release dates; only games not already sampled; kept if title or first 400 characters match the horror rule or `anomal|backroom`. The lead **holds** if at least 20 new games match on Google Play and 25% or more of those by person-named publishers pass 100,000 installs (at least 8 such games needed). Otherwise it is reported as unconfirmed and the original ranking stands. The share that is clearly 2D is checked by looking at store pictures, and reported whatever it shows.

## Success criteria
- Every figure in the report opened at its source or marked as relayed.
- The build plan survives Google's own dates.
- At most four personas; assumed traits marked.

## Known risks
- Games are found through Apple's search, so Android-only games are missed, including many Indonesian ones.
- Delisted games are missing, so found rates are probably too high. Only games on both stores are covered. The rate is not a chance of success.
- Sample games had 3 to 24 months to gain installs, so 2025 and 2026 releases are also shown apart.
- Installs can be bought. They aren't income.
- "Small publisher" can hide a large backer.
- The scores for cost, income and marketing are our judgement.

## Principal Researcher review
Mode A, 2027-01-02. Verdict: needs revision, 7 must-fixes (tester build by day 4, dated schedule, one rule that picks the winner, intervals, no mixing of iPhone and Android rates, locked judgement scores with a second scorer, a test for doing nothing). All applied, with the four should-fixes, before any Android result was opened.
