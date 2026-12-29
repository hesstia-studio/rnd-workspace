# Research Plan: Which Genre for Our Next Mobile Game ("Project Next")

- **Status:** Approved (7 must-fixes applied 2026-12-29; approval covered by running `/market-research`)
- **Type:** litreview (with counts of public store data)
- **Goal it serves:** choose the genre, target player, business model and first three countries for the studio's next mobile game.

## Studio profile assumed
A very small studio, Android first, almost no advertising budget. A casual puzzle game and a tycoon game are already in testing. Nothing about the next game is fixed.

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | What does the heatmap really show: period, stores, ads or purchases only, growth base? Do independent sources agree? | A1 | Partial: AppMagic's full data is paid |
| Q2 | Who plays these genres: behaviour, profile, spending? | A2, prior studies | Partial: published surveys only |
| Q3a | How full is each candidate genre: new games per year, share that gets noticed, share of chart places held by new games and by small publishers? | A3 store counts | Partial: store search does not return every game |
| Q3b | Who are the closest competitors in the leading candidates, and what do players complain about? | A3, A4 | Partial: public reviews are self-selected |
| Q4 | What do players like: theme, art, sound, genre mix? | A2, A4 | Partial: association, not cause |
| Q5 | Which business model fits, what does advertising cost, what does the studio keep? | A5 | Partial: benchmarks, not a forecast |
| Q6 | Which three countries first? | A6 plus per-country charts | Partial: estimates |
| Q7 | Which genre should this studio build? | Scoring rule below | Partial: a judgement on fixed weights |
| Q8 | What would players pay for this product itself? | None | No: deferred to a demo and a price test |

## Provided corpus
- `corpus/appmagic-heatmap-2026.png`: the picture that started the study.

## Search angles
- **A1** AppMagic, Sensor Tower, Naavik, Deconstructor of Fun, GameRefinery on 2025 and 2026 genre revenue.
- **A2** Player surveys, motivation studies, sort and match-3 audience data.
- **A3** Apple's public search and chart feeds; Google Play store pages.
- **A4** Public reviews of the closest games, wins and failures.
- **A5** Ad cost, retention and ad income benchmarks; publisher terms; store fees; small-team reports.
- **A6** Revenue, downloads, ad income and ad cost by country.

## Inclusion criteria
- Primary first: store pages, platform documentation, a company's own published numbers. Modelled figures are called estimates.
- 2025 or newer for market size; 2023 or newer for behaviour.
- Purchase revenue and ad revenue are never added or compared without saying so.
- Reviews are evidence of an opinion, not how common it is. No reviewer names, IDs or full text in committed files.

## Definitions fixed before analysis (2026-12-29)
- **Candidates in depth:** colour/goods sort, match-3, merge-2, block puzzle, screw/jam puzzle, tile match. **Screened only:** idle RPG, tycoon/idle simulation, farming, arcade, tabletop and word.
- **Search count:** Apple Search API, US store, games, fixed search terms per genre (listed in `data/method.md`), up to 200 results per term, deduplicated by app ID. A game belongs to a genre only if a fixed keyword rule matches its title or description. A random sample of 30 per genre is checked by hand and the error rate reported.
- **Noticed:** 1,000 or more US App Store ratings. **Hit:** 10,000 or more. Reported by release year for 2022 to 2026. Games under 12 months old are flagged.
- **Small publisher:** all the publisher's other games returned by Apple's lookup hold under 50,000 US ratings in total. A backing publisher can be hidden, so this overstates true independents.
- **Chart count:** Apple's top free and top grossing puzzle charts, 100 places each, 12 countries, pulled once. Reported: share of places held by games released since 2025-01-01, by small publishers, and by genre.
- **Comparables:** per leading candidate, the top games, plus recent small-publisher successes, plus at least four recent games with under 1,000 ratings, so failures count.
- **Genre score, weights fixed now:** room for a new small team 30 (share of 2024 and 2025 small-publisher games that got noticed, and new games' share of chart places); growth 20 (direction and size in at least one named source); can earn without a big ad budget 20; build and content cost for one person 20; fit with a fixed 12-country basket 10. Each is scored 0 to 5 with its reason. Ranking is re-run with equal weights and with each criterion removed.
- **Decision rule, per genre:** *Go* if it is growing AND its small-publisher noticed rate (2024 and 2025 releases pooled, search count) is at or above the median of the six in-depth candidates and at least 5%. *Reposition* if only one of the two is true, or if it passes both but is ad-dependent. *Stop* if neither is true.
- **Growing:** worldwide purchase revenue above 0% year over year in the latest full-period figure from a named source whose definition matches the genre. Sources that disagree on direction give Mixed; no genre-level figure gives Unknown. Both cap the genre at Reposition. Disclosure: the heatmap's growth figures were seen before this rule was written.
- **Noticed-rate detail:** show n and a 95% Wilson interval. Under 30 qualifying games is Insufficient and caps the genre at Reposition. Re-run at 500 and 2,000 ratings. The 5% floor is a judgement. The rate describes games returned by search, not a chance of success.
- **Ad-dependent:** at least three of the genre's five highest US grossing games have a named-source report of heavy paid advertising. If fewer than three can be checked, "not established" and no downgrade.
- **Eligibility and ranking:** the decision rule sets eligibility; the score ranks eligible genres. Recommend the highest-scoring Go; if none, the highest-scoring Reposition with the change it needs; if all Stop, build none now. A gap within 5 of 100 points, or a winner that changes in any re-run, is a close call.
- **Screened genres** are scored on growth, earning without a big ad budget and build cost, rescaled to 100, beside the six. The best one gets full analysis if it beats the median of the six.
- **Chart snapshot:** one pull, a holiday-week snapshot. The overall games charts are pulled too.
- **Android check:** at least 20 matched games per leading candidate on Google Play; if install bands do not support the iOS order, confidence drops one level.
- Terms, keyword rules and score anchors: `data/method.md`.
- **Country score, weights fixed now:** demand 35 (puzzle downloads or revenue), demand against country size 15, price and ad-income level 20, low translation cost 15, access and risk 15. Re-run with equal weights and with each criterion removed.
- **Money output:** income per 1,000 installs and the most the studio can pay per install. No revenue forecast.

## Success criteria
- Every figure in the report opened at its source or marked "summary only".
- First-party counts may stand alone with method and date. Interpretive claims need two independent sources or are marked Low.
- At most four personas; every assumed trait marked.

## Known risks
- Apple ratings are not installs; the audience differs from Android.
- Store search favours popular games, so failure rates are understated.
- Most benchmarks come from firms that sell advertising.
- A growing genre may be growing because of a few heavily funded games.

## Principal Researcher review
Mode A, 2026-12-29. Verdict: needs revision, 7 must-fixes: which rule decides, define growth, a path for screened genres, an absolute floor, freeze terms, score anchors, a checkable ad-dependence test. All applied, with all five should-fixes. The charts are labelled a holiday-week snapshot instead of being pulled twice.
