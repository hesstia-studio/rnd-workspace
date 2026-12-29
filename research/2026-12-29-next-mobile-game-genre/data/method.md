# Counting method, frozen 2026-12-29 before the first pull

**Seen beforehand:** the heatmap picture, the first three names on the US puzzle charts (a feed test), and this workspace's earlier SEA puzzle studies.

**Source.** Apple's documented Search and Lookup API and its App Store chart feeds, US store for the search count. One request every 3.2 seconds. Apple's robots.txt tells web crawlers to skip these paths; we use them as the documented API and feed they are, at low volume, not to crawl the site.

## Search terms (six per genre, 200 results each)
| Genre | Terms |
|---|---|
| sort | sort puzzle, color sort, water sort, ball sort, goods sort, sorting games |
| match3 | match 3, match 3 puzzle, match three games, swap match puzzle, blast puzzle, jewel match |
| merge | merge game, merge puzzle, merge story, merge 2, merge mansion games, merge items |
| block | block puzzle, block blast, wood block puzzle, block puzzle game, cube block puzzle, blocks grid puzzle |
| jam | screw puzzle, jam puzzle, color block jam, bus jam, parking jam, nuts and bolts puzzle |
| tile | tile match, triple tile, match tile puzzle, tile master, triple match 3d, mahjong match |

## One genre per game
Kept only if Apple lists it as a game. Checked in this order, first match wins. First on the title; if no title rule matches, on the first 400 characters of the description.
1. jam: `screw`, `\bjam\b`, `nuts`, `bolts`, `traffic`, `unblock`
2. sort: `sort`
3. merge: `merge`, `merging`
4. tile: `tile`, `triple match`, `match 3d`, `mahjong`
5. block: `block`, `cube blast`, `woodoku`
6. match3: `match[- ]?3`, `match three`, `match-three`, `blast`, `jewel`, `swap`, `crush`
Excluded: titles with `slots`, `casino`, `solitaire`, `sudoku`, `minecraft`, `craft`.

If more than 10% of a genre's 30-game random sample (seed 7) is wrong, the rule is revised once for all genres and both error rates are reported.

## Score anchors, 0 to 5 (1, 2 and 4 are in between)
| Criterion | 0 | 3 | 5 |
|---|---|---|---|
| Room: small-publisher noticed rate, 2024-25 | under 2% | 8 to 12% | 20% or more |
| Room: share of US free+grossing puzzle chart places in that genre held by small publishers | none | 15 to 25% | 40% or more |
| Growth, purchase revenue, latest year | falling over 10% | +5 to +20% | over +60% |
| Earns without a big ad budget | leaders need heavy paid ads and long payback | mixed; ad income can carry a small game | small teams with named, sourced cases of profit on small spend |
| Build cost for one person | live events, story and thousands of levels at launch | a few hundred levels, some art, no live events | rules plus generated levels, little art |
| Fit with the 12-country basket | in the puzzle charts of under 3 countries | 6 to 8 countries | all 12 |

Room is the average of its two parts. Missing evidence scores 2, is marked Low, and is re-run at 0 and 5.
Build cost uses a checklist: core systems, launch levels, art volume, live events, server needs, reuse from the two existing games.

**Country basket (chosen beforehand):** US, UK, Canada, Germany, France, Japan, South Korea, Brazil, Mexico, Indonesia, Philippines, Thailand. Others are pulled for context only.

| Country criterion | 0 | 3 | 5 |
|---|---|---|---|
| Demand (35) | smallest in basket | middle | largest |
| Demand against size (15) | far below population share | equal | far above |
| Price and ad-income level (20) | lowest in basket | middle | highest |
| Translation cost (15) | full translation and cultural work | one easy language | none (English or Indonesian) |
| Access and risk (15) | licence or local company needed | some duties | none beyond the store's |

## Changes after the first pull
**Rule revision (the one allowed).** Hand check of 30 games per genre. First version wrong: jam 3, sort 2, tile 1, merge about 16, block about 5, match-3 4. Merge caught 2048-style number games instead of merge-2. Revised for all genres: merge now needs a story, design, restore or order cue and drops number, idle, car and battle games; block drops brick breakers and sends sliding blocks to jam; match-3 drops bubble shooters and arrow games; word games are excluded. Wrong after revision: jam 2, merge 2, match-3 1, block 4 (still 13%), sort and tile unchanged. The raw pull did not change.

**US chart labels.** The keyword rule misses "flow" and tidy-up games that never say "sort". The 156 games on the two US puzzle charts were therefore labelled by hand, with the same labels reused for other countries. New labels: tidy, logic, word, hole.

**Logic puzzles added late.** They were not on the first list. The US free chart showed 8 of 100 places, so they were added as a screened genre and counted the same way. This rule was written before their counts were seen, but after their chart places were seen. Terms: logic puzzle, queens puzzle, sudoku, nonogram, arrow puzzle, star battle puzzle. Kept if the title, or else the first 400 characters, has `sudoku|nonogram|picross|queens|crowns|star battle|arrow|logic puzzle|logic grid`. Excluded: `\bword|solitaire|slots|casino|archer|\bbow\b|sort|merge`.

**Correction at review.** Pixel Flow passed the small-publisher rule, but Scopely owns its studio. It was removed from sort's small-publisher chart places: 8 of 36, or 22%, instead of 28%.
