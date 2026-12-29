# Method, frozen 2026-12-29 before ratings were joined

**Source.** Raw App Store pull of the genre study (`../../2026-12-29-next-mobile-game-genre/data/method.md`), plus 14 extra US searches (200 results each): sort merge puzzle, sort and decorate, sorting story game, tidy up game, organize game, packing puzzle, restock shelves, restaurant sort, sort tycoon, sort rpg, sort logic puzzle, conveyor sort, block sort puzzle, cozy sorting.

## Candidates: rule family and search definition
Search runs on the title and first 600 characters, lower case. A game counts if it matches SORT (`sort|organi[sz]|tidy|declutter|restock`) **and** the added pattern, was released from 2022 on, and Apple lists it as a game. Matches are then read by hand and wrong ones removed.

| Candidate | Rule family (axis 1) | Added pattern |
|---|---|---|
| Shop queue orders | shelf | `customer|orders?\b|serve|queue` |
| Tidy a room | place | `tidy|declutter|messy|clean up|organi[sz]e (the|your|every)? ?(room|house|home|closet|drawer)` |
| Logic clues | tube | `clue|deduc|logic grid|riddle|rules? (for|of) each` |
| Merge | stack | `merge|merging` |
| Block placing | stack | `block` with `place|drag|grid|board` |
| Decorating | tube | `decorat|renovat|design your|restore` |
| Story | tube | `story|storyline|chapter|character` |
| Idle or tycoon | shelf | `idle|tycoon|manage your|upgrade your (shop|store)` |
| Battle or runs | tube | `battle|enem|monster|hero|roguelike|rpg` |
| Moving belt | flow | `conveyor|belt|moving track|loop` |
| New skin on tube sort (control) | tube | tube-rule games with a material other than liquid or ball |

The control's search definition is axis 1 = tube and axis 2 other than liquid or ball, from the blind codes.

---

# Added after the freeze (disclosed, 2026-12-29)

- **Tighter search patterns.** The frozen patterns matched text such as "in order to" and "observe". They were narrowed before scoring, and the noticed small games were then read by hand. The new patterns are in `corpus/cand.py`; the main one, orders, became `customer`, or fill/complete/finish/fulfil/prepare/pack followed within 25 characters by `order`, or `serve` followed by a person word. "Tried" counts were **not** cleaned one by one, so shares per candidate are approximate.
- **Fresh material against plain material** (liquid, ball, shop goods) was **not planned**. We saw the pattern in the coded table and then tested it. Treat it as a lead, not as proof.
- **Ownership.** One publisher (IEC Holding) belongs to the same group as the owner of a 324,000-rating water sort game and is removed from the main count. For every noticed small game we compared the public in-app price lists: 83 App Store pages. Two sets match on at least 7 items (name and price). Four companies match each other and Falcon Games, and those four use the same privacy-page template. Two more companies match each other and pass 50,000 ratings together. One game shows the copyright of a larger publisher. **This suggests a shared operator; it does not prove one.** `noticed-rates.csv` gives every rate with and without them.
- **Food-material search.** Ten extra US searches on 29 December (skewer, kebab, satay, dim sum, lunch box, tiffin, bento, ice cream, dango, steamer, each with "sort" except tiffin). Not used in any rate.
- **Agreement of the two coders on 60 games:** rule 96.7% (kappa 0.95), material 95% (kappa 0.94), combination 83%. Both coders are AI models, and the first already knew some of the games.
- **Two scorers** worked from `evidence-sheet.md`. The second was not told about the earlier preference. Both are AI models too.
- **Reviews.** 30 games were chosen by the rule in the plan and 29 returned reviews: 1,191 in total, 595 with three stars or fewer. Word patterns are in `review-themes.csv`. A word match is not a judgement of meaning: "ads" also counts a player who says ads are fine.
- **Our own puzzle tests.** `corpus/tube_sim.py`: 300 random boards each for 4, 6, 8, 10 and 12 colours, height 4. Two empty tubes: 1,499 of 1,500 solvable. One: 198 of 1,500. An earlier run without a saved script gave 1,500 and 200; the evidence sheet shows that first run. `corpus/queue2.py`: the queue rule of prototype 2.
- **Tea café idea (added after scoring and after the peer review).** Suggested by the user. Unscored, as the plan requires for new candidates. Ten extra App Store searches on 29 December 2026: matcha sort, tea sort puzzle, boba sort, bubble tea sort, matcha cafe game, tea shop puzzle, drink mixing puzzle, color mixing sort, potion mixing sort, cafe order sort puzzle. Rivals were read by hand. Rule tests: `corpus/mix_sim.py` (single layers) and `corpus/mix2_sim.py` (double layers). The careless player had five tries per winnable board; a try that did not finish within 150 moves counts as a failure.
- **Open space of the control.** The sheet lists 30 small games plus several large ones, while other candidates count every publisher. A broad title search finds 54 more, not checked for the tube rule. If the control scored 0 there instead of 1, it would have 77 and 75 points and still come first.
- **Prices.** `in-app-prices.csv` covers 75 of 83 pages; Apple shows about ten items per game, so the lists are partial.
- **Store screens.** `store-screens.csv`: 24 hand-picked games, first three store pictures each, one reader. Store pictures are advertising.
- **Chart table.** `sort-chart-places.csv`: rule families were assigned by hand to the sort games on the US top 100 earning puzzle chart of 28 December 2026, then looked up in three other countries. Games that chart elsewhere but not in the US are missing, so do not read totals for other countries.
