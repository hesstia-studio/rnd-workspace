# Synthesis: Steam Market for Single-Player Card RPGs ("Project Duel")

## TL;DR
**Verdict: Reposition, a close call** (rule in `PLAN.md`). All fixed-campaign titles reach 500 reviews as often as tagged roguelike deckbuilders (10 of 59 and 77 of 460, both 17%), which read literally is a Go. Small teams alone reach 12% (6 of 49). The careful reading is used because Project Duel is a small-team game. Demand is voiced, its size is unknown, and the median small game gets 12 reviews. Structural lever for each finding is in brackets.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | Who plays, and how | Partial | F1, F4. Behaviour measured from reviews; age and gender only from wider samples; library size no longer published by Steam | Medium |
| Q2 | Spending habits | Partial | F5. List prices and refunds; no individual spending | Medium |
| Q3a | Market saturation | Answered | F1, F2. Full tag census | High |
| Q3b | Sales and revenue levels | Partial | F2, F5. Estimates only | Low |
| Q4a | What closest games get right and wrong | Partial | F2, F3. Reviewer opinion only | Medium |
| Q4b | Upcoming competitors | Partial | F1. Store listings only | High for listings |
| Q5 | Theme, art, music and genre taste | Partial | F4. Association only; music evidence is thin | Low to Medium |
| Q6 | Willingness to play | Partial | F1, F2. Demand voiced, size unknown | Medium |
| Q7 | Monetization | Partial | F5. Scenario, not a forecast | Medium |
| Q7b | Content length and price | Partial | F3, F5. Playtime, not campaign length | Medium |
| Q8 | Countries to target first | Partial | F6. Review language is a proxy for country | Medium |
| Q9 | What players would pay for this game | Unanswered | Needs a demo, wishlists and a price survey; see `## Evidence gaps for primary research` | n/a |

## Theme 1: An underserved request in a crowded store
**(F1) Position the game by its structure: you keep your deck, and losing never resets you.** [Core Interaction Paradigm] Players of the closest games ask for exactly this (Med) [S2][S23][S24]. Both announced Forbidden Memories-like rivals are roguelikes (High) [S26][S27]. An established brand returns first: Yu-Gi-Oh! TAG FORCE GX, 16 February 2027, $49.99 (High) [S36]. Do not promise free fusion unless the game has it: that is what those fans praise (Low) [S25].

**(F2) The niche does not sell a game by itself.** [Time-to-Aha] 41% of the 49 small titles have under 10 reviews (Med) [S1]. Two similar games released in October 2026 have 1 and 0 reviews (High) [S28][S29].

## Theme 2: What breaks these games
**(F3) Build for a long middle: several winning decks, a fair and competent AI, no sudden walls, enough length.** [Flow Topology, Cognitive Load] The closest games lose reviewers on length, weak AI and single best decks (Med) [S2]. About 12 hours is a design inference from a median 15.8 hours at review, not a minimum: Kabuto Park, the biggest success, has a median of 3 hours and costs $4.99.

**(F4) Story and music carry more weight here than in roguelikes.** [Core Interaction Paradigm] Story is mentioned three times as often in positive reviews, music more than twice (Med) [S2]. Story-led games naturally attract story comments, so this is not proof of preference. No art style is a proven winner (Low to Med) [S1].

## Theme 3: Business and launch
**(F5) Sell it once, with a free demo.** [Time-to-Aha] Premium at $14.99 if the campaign gives about 12 hours, $9.99 if it is nearer 6, about $5 if it is 3 to 4. $14.99 is a starting guess. No paid packs or currency (Med on model, Low on price) [S1][S2][S34].

**(F6) Launch in English for the US and UK, then translate to Simplified Chinese.** [Flow Topology] The locked score ranks US 96, UK 68, Canada 64, China 56, France 51. Canada is covered by the English launch, so third place goes to China, second on expected revenue. This is a judgement: with equal weights China is sixth (Med for English first, Low to Med for China) [S2][S3][S4].

## Design implications

Each one names its structural lever, as the coverage contract requires.

1. **F1 — Sell the structure, not the genre:** the promise is a deck the player keeps and losses that never reset progress. Say it in the first store line and the first seconds of the trailer. Lever: Core Interaction Paradigm.
2. **F2 — Prove the loop before scaling content:** test the demo for a "one more duel" pull before producing art at scale, because the niche alone does not bring players. Lever: Value Delivery & Time-to-Aha.
3. **F3 — Build for the long middle:** give each boss a problem that at least two kinds of deck can solve, add difficulty settings, retune the AI before adding cards, and give a reason to continue after the last boss. Lever: System Architecture & Flow Topology; Cognitive Load & Mental Models.
4. **F4 — Decide the story before the store page:** story is part of what is sold here, and music carries more weight than in roguelikes. Lever: Core Interaction Paradigm.
5. **F5 — One price, set after measuring playtime:** premium with a free demo that ends on a high point. Set the price after new players finish the game. Lever: Value Delivery & Time-to-Aha.
6. **F6 — Build for translation from the first day:** keep all text in translation files so Simplified Chinese can follow the English launch. Lever: System Architecture & Flow Topology.

## Refuted / weak claims
See `evidence.md`. Most important: the 7,000-wishlist rule is outdated, and price is associated with success but not shown to cause it.

## Evidence gaps for primary research
- What players would pay for this game, and whether the combine rule is fun for new players (Q9).
- Age, gender and country of this exact audience.
- Whether the art stands out: test two or three capsule images.
- Reddit was not reachable.

## Gaps & caveats
- Reddit was not reachable, so player opinion comes from Steam reviews and forums.
- The 49 small games were hand-coded once, from store descriptions.
- Review counts stand in for sales; review language stands in for country.
- Reviewers play more than ordinary buyers.

## Peer Review
**2026-12-27, one independent agent covering the Skeptic, Domain Expert and Evidence Auditor roles.** This was a combined pass, not the usual chained panel. Verdict: revise; all nine must-fixes handled.

| Finding | Verdict | Change made |
|---|---|---|
| F1 | Strengthen | Verdict shown as a close call, with both readings of the rule |
| F2 | Robust | None |
| F3 | Strengthen | 12 hours marked as inference; Kabuto Park added |
| F4 | Strengthen | Limit on story mentions added |
| F5 | Strengthen | Bundle prices replaced by single-game prices for 92 games; all price figures rerun |
| F6 | Strengthen | China marked as judgement |

One review point was not adopted: the reviewer counted 304 reviews for the nostalgia figure; the rerun with the stated length filter confirms 97 of 258.

## Sources table (S1..Sn)
See `sources.md` (S1 to S39).
