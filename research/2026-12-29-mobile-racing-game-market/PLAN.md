# Research Plan: Mobile Racing Games, and Which of Three Ideas to Build Next ("Project Turbo")

- **Status:** Approved (6 must-fixes applied 2026-12-29; approval covered by running `/market-research`)
- **Type:** litreview (with counts of public store data)
- **Goal it serves:** pick one game to build after the current casual puzzle game is finished.

## Studio profile assumed
A very small studio, Android first, almost no advertising budget. It has two 2D casual Unity games in testing. Three ideas compete for the next slot:
- **Racing:** an arcade racing game with a story. A grey-box browser prototype exists. No real player has tried it.
- **Sort puzzle:** recommended by the genre study. Nothing is built.
- **Card RPG ("Project Duel"):** single-player, for PC on Steam. A playable prototype exists. Two friends gave feedback.

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | Who plays mobile racing games: behaviour, profile, spending? | A2 | Partial: published surveys and benchmarks |
| Q2a | How big and how full is mobile racing, and is it growing? | A1, A3 store counts | Partial: store search does not return every game |
| Q2b | Who are the closest competitors, and what do players complain about? | A3, A4 | Partial: public reviews are self-selected |
| Q3 | What do racing players like: realism or arcade, theme, music, genre mix? | A2, A4 | Partial: association, not cause |
| Q4 | Which business model fits, what does a player cost, what does the studio keep? | A5 | Partial: benchmarks, not a forecast |
| Q5 | Which three countries first for a racing game? | A6 plus per-country charts | Partial: estimates |
| Q6 | What does a racing game cost a very small team to build? | A7 | Partial: self-reported cases |
| Q7 | Racing, sort puzzle or card RPG: which one next? | Comparison score below | Partial: a judgement on fixed weights |
| Q8 | What would players pay for this product itself? | None | No: deferred to a demo and a price test |

## Provided corpus
None. Two earlier studies in this workspace are reused as sources, with their stated limits.

## Search angles
- **A1** Racing genre revenue and downloads 2025 and 2026: Sensor Tower, AppMagic, Naavik, GameRefinery, Newzoo.
- **A2** Racing player surveys: age, gender, motivation, spending.
- **A3** Apple's public search and chart feeds; Google Play store pages.
- **A4** Public reviews of the closest games, wins and failures.
- **A5** Ad cost, retention and ad income for racing; store fees; pay-to-win and fuel complaints.
- **A6** Racing revenue, downloads and charts by country.
- **A7** Small-team and solo racing games: time, team, budget, result. Shutdowns too.

## Inclusion criteria
- Primary first: store pages, platform documents, a company's own numbers. Modelled figures are called estimates.
- 2025 or newer for market size; 2023 or newer for behaviour. Older is used only when labelled with its year.
- Purchase revenue and ad revenue are never added or compared without saying so.
- Reviews are evidence of an opinion, not how common it is. No reviewer names, IDs or full text in committed files.

## Definitions fixed before analysis (2026-12-29)
- **Count, same method as the genre study:** Apple Search API, US store, games, six fixed terms per group, up to 200 results per term, deduplicated, one keyword rule per group, 30 random games per group checked by hand. Groups: **racing**, **driving** (no race: parking, taxi, bus, truck), **mobile card battler**. Terms and rules in `data/method.md`.
- **Noticed:** 1,000 or more US App Store ratings. **Hit:** 10,000 or more. **Small publisher:** its other games hold under 50,000 US ratings in total. Same as the genre study, so the sort figure (37 of 139, 27%) can stand beside the racing figure.
- **Racing subtypes,** assigned by keyword: simulation, arcade and street, kart and combat, bike, drag and tuning.
- **Chart count:** Apple's top free and top grossing racing charts, 100 places each, 12 countries, one pull. Reported: share of places held by games released since 2025-01-01, and by small publishers.
- **Comparables:** the leaders, small-team successes, and at least four recent games with under 1,000 ratings.
- **Racing verdict:** *Go* if (a) worldwide racing purchase revenue grew in the latest full-period named source, and (b) the small-publisher noticed rate for 2024 and 2025 is at or above 25.6%, the median of the six puzzle genres, and the group has 30 or more games. *Reposition* if one holds. *Stop* if neither. Racing only decides; racing plus driving is a sensitivity check, and a different result makes the verdict a close call. Conflicting or missing growth is Unknown. Under 30 games, (b) is Unknown. Any Unknown gives Reposition. The report shows n and the 95% Wilson interval; if it contains 25.6%, the verdict is a close call.
- **Android check:** at least 20 matched games on Google Play; if the rank correlation between iOS ratings and installs is under 0.5, confidence drops one level.
- **Country score:** demand 35, demand against country size 15, price and ad-income level 20, translation cost 15, access and risk 15, on the same 12-country basket.

### Comparison score, fixed before the racing data is seen
| Criterion | Weight | 0 | 3 | 5 |
|---|---|---|---|---|
| Room for a small team | 20 | almost no small game is noticed | about 1 in 8 | 1 in 4 or better |
| Can earn without buying players | 20 | income needs heavy paid ads | small cases exist, mixed results | a proven unpaid path: several named, sourced small-team cases |
| Cost to finish for one or two people | 25 | over 2 years | about 1 year | under 6 months |
| Fit with what the studio has shown it can do | 15 | new engine, art and platform | one large new skill | same skills as the current games |
| Stands out from rivals | 10 | many games make the same promise | a clear twist, near rivals exist | nobody found with the same promise |
| Cheap to find out it is wrong | 10 | needs months before a real test | about 6 weeks | under 3 weeks |

- **Arithmetic:** total = sum of weight x score / 5. Whole-number scores; 1, 2 and 4 lie between anchors. Missing evidence scores 2, is marked Low, and is re-run at 0 and 5. Other Low cells move one at a time by one point.
- **Frozen cells:** all sort and card scores, and racing's cost, fit and cheap-to-test scores, are recorded in `data/method.md` before any racing result is opened. Later changes are logged with old score, new score and reason. Sort and card evidence was already known when the weights were written. This is a disclosed bias risk.
- **What is scored:** each idea's smallest sellable version, listed in `data/method.md`. Time means calendar months for one full-time person from today to store release. The full racing design is shown separately and not scored.
- **Room is not comparable across platforms.** It uses small-publisher noticed rates: iOS for racing and sort, Steam (500 reviews) for card. These thresholds are not equivalent, so the card cell is always Low confidence and is re-run at 0 to 5. The mobile card battler count is context for a mobile version and never changes the card score. If the card's rank depends on this cell, the report says so.
- **Verdict and pick:** a racing Stop makes racing ineligible. Sort and card keep their earlier Reposition verdicts and stay eligible. The highest eligible total is the pick, also in a close call. An exact tie goes to the higher cost score.
- **Re-runs:** equal weights; each criterion removed; Low cells moved; and cost, fit and cheap-to-test merged into one criterion of 25 points. Those three overlap, hold 50 points and favour a small 2D game, which is disclosed.
- **Close call:** a gap within 5 of 100 points, or a winner that changes in any re-run.
- **Personal wish is not scored.** The report says so, because a solo developer's wish to finish the game matters and only the owner knows it.

## Success criteria
- Every figure in the report opened at its source or marked "summary only".
- First-party counts may stand alone with method and date. Interpretive claims need two independent sources or are marked Low.
- At most four personas; every assumed trait marked.
- The report ends with one pick, a stop test for it, and a condition for reopening the other two.

## Known risks
- Apple ratings are not installs; racing players may be more on Android.
- Search favours popular games, so failure rates are understated.
- Licensed cars and large companies shape the income totals; a small game does not compete there.
- A holiday-week chart snapshot.

## Principal Researcher review
Mode A, 2026-12-29. Verdict: needs revision, 6 must-fixes: freeze known scores, separate Steam from mobile, define the build being scored, close gaps in the verdict rule, link verdict to pick, define the arithmetic. All applied, with all five should-fixes. The store download had started when the review arrived, but no result had been opened before the scores were frozen.
