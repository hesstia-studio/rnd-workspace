# Research Plan: Sort Puzzle Games, a Deep Dive ("Project Next")

- **Status:** Approved (5 must-fixes applied 2026-12-29; approval covered by running `/market-research`)
- **Type:** litreview (with counts of public store data)
- **Goal it serves:** choose the first sort puzzle prototypes for a very small studio.

## Studio profile assumed
One or two people. Android first, almost no advertising budget. Two casual 2D games in testing, with some reusable tools and art. Nothing is built for the sort game.

## Research questions
| ID | Question | Method | Answerable by this study? |
|---|---|---|---|
| Q1 | Who plays sort games: profile, behaviour, spending? | A1, reviews | Partial: no public age or gender data for sort was found before |
| Q2 | Which rules (mechanics) are common, and which get small teams noticed? | B1 | Partial: coded from store pages, association only |
| Q3 | What is the core loop, level to level and day to day? | A2, B3 | Partial: written sources and store screenshots, not play sessions |
| Q4 | Which themes and looks are common, and what do players like? | B1, B2, A1 | Partial |
| Q5 | How do these games earn: ads, purchases, prices, events? | A2, B4 | Partial: prices are public, income is estimated |
| Q6 | How full is the market, and who are the closest competitors? | B1, B3 | Partial: Apple's search does not return every game |
| Q7 | Which combinations with another genre exist, and which should be tested first? | A3, B1, score below | Partial: a judgement on fixed weights |
| Q8 | Which three countries first? | Genre study's score, plus rule families in 12 charts | Partial: estimates |
| Q9 | What would players pay for this product itself? | None | No: deferred to a prototype and a soft launch |

## Work packages
- **A1** Players and taste: surveys, motivation research on order and tidying, sound and touch, colour vision.
- **A2** Loop and money: written breakdowns of leading sort games, ad placement, events, prices, retention.
- **A3** Combinations: sort mixed with merge, block, decorating, story, shop, idle, battle, logic. Wins and failures.
- **B1** Count and coding of store pages. **B2** Store screenshots of the leaders and of small games. **B3** Recent reviews, praise as well as complaints. **B4** Public in-app price lists.

## Inclusion criteria
Same as the genre study: primary first, 2025 or newer for market facts, 2023 or newer for behaviour, older only with its year. Vendor claims are labelled. Reviews are opinions. No reviewer names, IDs or full text in committed files. Store screenshots stay in the gitignored `corpus/` and are cited by link.

## Definitions fixed before analysis (2026-12-29)
- **Base group:** the genre study's sort group. Small publisher and noticed (1,000 or more US ratings) as defined there. Main window: small-publisher games released in 2024 and 2025 (139 games, 37 noticed, 27%). Second window: 2026 (210 games, 27 noticed). They are never pooled for a rate, because 2026 games have had less time.
- **Blind coding.** Every small-publisher game from 2024 to 2026 is coded from its title and the first 230 characters of its store text, with the ratings hidden. Games the coder already knew are listed, since they are not truly blind. Codes are joined to ratings only after coding is saved. A second coder codes 60 random games; agreement and Cohen's kappa are reported. Agreement under 75% on an axis lowers that axis one confidence level.
- **Axis 1, rule:** pour or stack in tubes (`tube`); clear three on shelves (`shelf`); stack and merge piles on a grid (`stack`); moving belt, queue or track (`flow`); put things where they belong, tidy or pack (`place`); take apart or unravel (`unravel`); load vehicles or people by colour (`load`); not a sort puzzle (`none`); other (`other`).
- **Axis 2, material:** `liquid, ball, nut, goods, food, yarn, sand, vehicle, people, block, coin, card, nature, home, abstract, other`.
- **Axis 3, combination:** `none, merge, block, decorate, story, shop, orders, tidy, idle, battle, logic, match3, other`; a game may carry several. Coded only if the store text presents it as part of play, not as a slogan.
- **Clean-up:** games coded `none` on axis 1 are not sort puzzles. They are removed and the base rate is recalculated. Studios owned by a large company are removed from all counts; games by a publisher for a small studio are marked and the tests re-run without them. Ownership is checked for every noticed example used in the score.
- **Success tests:** noticed rate with n and 95% Wilson interval. Groups under 15 games are shown as counts only.
- **Reviews:** 50 newest US reviews of at least 12 sort games, chosen by rule before reading: the 14 most rated from 2023 on, the 8 most rated noticed small ones, and the 8 most rated small ones from 2024 on with 40 to 999 ratings. Praise and complaints counted with word lists published in `data/method.md`.
- **Failures:** at least five small sort games under 100 ratings are described beside the wins.

### Combination score, fixed before the coded results are seen
Candidates (fixed list): sort with **orders from a shop queue**; with **tidying a room**; with **logic clues**; with **merge**; with **block placing**; with **decorating**; with **story**; with **idle or tycoon**; with **battle or run-based play**; a **moving belt**; and a **new skin on tube sort** as the control. New candidates may be added only as unscored notes.

**Fixed mapping.** Before ratings are joined, each candidate is tied to one rule family and one search definition in `data/method.md`. "Same promise" means the store text shows both the sort rule and the added mechanic. Shown demand and open space search **all** genre-study pulls plus the extra searches of this study, because the word "sort" misses tidy, belt and loading games. Counts are minimums. Extra-search games from 2026 are reported apart.

| Criterion | Weight | 0 | 3 | 5 |
|---|---|---|---|---|
| Shown demand | 20 | no example found | one or two noticed small-publisher examples | three or more; at most 3 points if under 15% of those tried were noticed |
| Open space | 15 | over 40 games with the same promise in the pulls | about 10 | none to 3 |
| Cheap to build and to fill with levels | 25 | needs a team, live events or much art | some new systems, levels partly generated | one rule, levels generated and checked by a program |
| Clear in five seconds of silent video | 15 | needs explaining | clear with one caption | clear at once |
| Natural places to earn | 15 | nothing to help or continue | hints and continues | several helpful, chosen ad moments without breaking the rule |
| Reuse from the current games | 10 | none | tools only | tools, look and theme |

- Total = sum of weight x score / 5. Whole-number scores. Missing evidence scores 2, is marked Low, and is re-run at 0 and 5. "Clear" and "cheap" are our judgement and are marked so.
- Re-runs: equal weights, each criterion removed, Low cells moved. A gap within 5 points, or a winner that changes, is a close call.
- **Verdict on the top combination.** Three tests. (a) Its rule family's small-publisher noticed rate for 2024-25 is at or above the recalculated base rate, with 15 or more games. (b) At least one small-publisher game with that combination was noticed. (c) Ten or fewer games found with the same promise. *Go to prototype* if all three hold. *Stop* if both (a) and (b) fail. Otherwise *Reposition*. If (a) has under 15 games, or its interval includes the base rate, it is reported as "not shown to differ" and any Go is a close call. If the control ranks first, no combination is recommended over it.
- **Two scorers.** The genre study already proposed three ideas (shop orders, one-tray tidy, sort with a clue) and wanted to start with the first. The person scoring wrote that. So a second scorer, not told this, scores all candidates from the same evidence sheet. Both scores are published, and differences of 2 or more are explained, not averaged away. If the top candidate differs between scorers, or changes when Reuse is removed, the result is a tie.
- **Country score:** the genre study's table stands. This study only checks whether the chosen rule family appears in the charts of the first three countries.

## Success criteria
- Every figure in the report opened at its source or marked otherwise.
- The report ends with a ranked list of combinations, three prototype briefs a developer can start from, and a stop test.
- At most four personas; every assumed trait marked.

## Known risks
- Store text describes what a studio wants to sell, not how the game plays.
- Apple's search shows popular games first, so rates are too hopeful.
- Codes are one reader's judgement, checked on a sample.
- Reviews cannot show age, gender or spending.
- Material and rule go together, so neither can be called the cause.

## Principal Researcher review
Mode A, 2026-12-29. Verdict: needs revision, 5 must-fixes: fixed mapping of candidates, wider search for open space, a stricter verdict rule, a second scorer, failures and ownership in shown demand. All applied. Should-fixes applied except timestamped gameplay videos: the core loop rests on store screenshots and written breakdowns, and that limit is stated. The store pull was running when the review arrived; no result had been opened.
