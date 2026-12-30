# Counting method, frozen 2026-12-29 before the first pull

**Seen beforehand:** the genre study's puzzle counts, the card RPG study, and the studio's own design files. No racing data.

**Source and limits:** the same as the genre study (`../../2026-12-29-next-mobile-game-genre/data/method.md`): Apple's Search and Lookup API and chart feeds, US store for the search count, one request every 3.2 seconds.

## Search terms (six per group, 200 results each)
| Group | Terms |
|---|---|
| racing | racing game, car racing, racing simulator, drift racing, kart racing, bike racing |
| driving | driving simulator, car simulator, taxi game, parking game, truck simulator, bus simulator |
| card | card battler, deck building game, trading card game, card rpg, roguelike deckbuilder, collectible card game |

## One group per game
Kept only if Apple lists it as a game. Checked in this order, first match wins, on the title; if no title rule matches, on the first 400 characters of the description.
1. racing: `rac(e|es|ing|er|ers)\b`, `drift`, `\bkarts?\b`, `rally`, `formula`, `grand prix`, `motogp`, `nascar`, `drag`+`car`, `asphalt`, `need for speed`, `speedway`
2. driving: `driv(e|er|ing)`, `parking`, `taxi`, `\bbus\b`, `truck`, `car simulator`
3. card (own search only): `deck ?build`, `card battle`, `card game`+(`battle|rpg|duel|collect|strategy`), `\bTCG\b`, `\bCCG\b`, `trading card`, `roguelike`+`card`
Excluded: titles with `slots|casino|solitaire|poker|bingo|puzzle|coloring|runner|jam|merge|horse|sort`. Card also excludes `rummy|spades|hearts|uno|blackjack|tycoon|shop|simulator`.

If more than 10% of a group's 30-game random sample (seed 7) is wrong, the rule is revised once for all groups and both error rates are reported.

## Racing subtypes (first match on title, else description)
kart and combat: `kart|combat|battle|weapon` · bike: `bike|moto|bmx|cycle` · drag and tuning: `drag|tuning|tuner` · simulation: `simulat|realistic|real racing|\bsim\b|formula|gt\b|nascar|rally` · arcade and street: the rest.

## Country basket and score anchors
Same 12 countries and anchors as the genre study.

Subtype order: kart and combat, bike, drag and tuning, simulation, arcade and street. Owners of noticed small publishers are checked by hand.

## What is scored: the smallest sellable version of each idea
| | Racing | Sort puzzle | Card RPG |
|---|---|---|---|
| Platform | Android first, then iPhone | Android first, then iPhone | PC, Steam |
| Systems | large | small | medium |
| Content | medium | medium, from a level maker | medium |
| Art | large, 3D | small, 2D | large, 2D |
| Reuse from current games | little | much | little; the rules already exist |

The detailed lists are kept private, because the games are not announced.

## Scores frozen before any racing result was opened (2026-12-29)
| Criterion (weight) | Racing | Sort | Card | Basis and confidence |
|---|---|---|---|---|
| Room (20) | after data | 5 | 3 | Sort 27% noticed on iOS (Medium). Card 12% at 500 Steam reviews (Low by rule) |
| Earn without buying players (20) | after data | 3 | 4 | Sort: leaders buy ads, few small cases, publisher route (Medium). Card: Steam needs no paid ads and several small teams did well, but two thirds of small games stayed under 50 reviews (Medium) |
| Cost (25) | 2 | 5 | 3 | Our estimates: racing 12 to 18 months, sort 4 to 6, card about 12 (all Low until checked) |
| Fit (15) | 2 | 5 | 3 | Racing: 3D art, physics and phone speed are new. Card: new platform, rival AI, many paintings (Medium) |
| Stands out (10) | after data | 2 | 3 | Sort: copied within weeks. Card: two unreleased rivals make a near promise (Medium) |
| Cheap to test (10) | 4 | 4 | 5 | Racing and card have a playable prototype; the card one is complete. Sort needs three weeks to build one (Medium) |

**Known consequence.** With these scores sort has 84 of 100 and card 68. Racing can reach at most 74, even with perfect market data. So this score can show that racing is a good market, but it cannot make racing the next game unless its cost or fit is better than we think. The report must say so.

## Changes after the first pull
**Rule revision (the one allowed).** Hand check of 30 games per group. First version wrong: racing 2, driving 3, card about 5. Card was above 10%, so the rule was revised once for all groups: puzzle and runner games, card scanners, companion apps, physical-toy apps and food-truck games are now removed. The raw pull did not change. After revision: racing 678 games, driving 641, card 309. The card group still holds a few apps for opening or trading real cards, so its rate is only context.

**Owners of the five noticed racing games.** One (Battle Climb Racing) is published by Guangzhou Duoyi, a large Chinese company. The rule could not see that. Without it the count is 4 of 43 (9%) instead of 5 of 44 (11%).

**Racing scores filled in after the data.** Room 3 (11%, nearest to "about 1 in 8"). Earn without buying players 4: several small teams report free growth, but paid ads cannot be ruled out for the 2026 Indonesian hits (Low). Stands out 3: a twist exists and near rivals exist (Medium).

**Local vehicle games.** `data/local-vehicle-games.csv` is a list found through charts, news and developer pages, not a count. It favours hits.

**Extra re-run, not in the plan.** Card room 5, card cost 4 and sort cost 4 at the same time. Added because it is the simplest set of errors that changes the winner.

**Complaint word lists** (whole words, title and text, reviews with 3 stars or fewer). Money: pay*, paid, money, expensive, purchase*, $. Ads: ad, ads, advert*, commercial(s). Bugs: crash(es/ed/ing), bug(s), glitch, freez, lag. Controls: control, steer, tilt, handling. A review can count in more than one group.

**Changes at review.** Design detail removed from this file. Scores did not change. Of the 18 planned re-runs, one (sort cost at 5) equals the base, so 17 are real.
