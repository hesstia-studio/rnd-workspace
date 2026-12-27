# Research Plan: Steam Market for Single-Player Card RPGs ("Project Duel")

- **Status:** Approved (all 7 must-fixes applied 2026-12-27; user approval covered by the autonomy given in the request)
- **Type:** litreview (with a data census of public Steam store pages)
- **Goal it serves:** decide target player, positioning, business model and first three countries for Project Duel on Steam.

## Design profile assumed (generic; details are private)
Single-player card battler with RPG progression on PC. Fixed campaign, a deck the player keeps. Not online, not a roguelike. Other details are private (text shortened on 2026-12-27 for privacy).

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | Who plays these games on Steam: behaviour, playtime, library size, motivations, demographics? | A1: metadata of public Steam reviews; A5: surveys, motivation research, community threads | Partial: reviewers are not all players; Steam publishes no age or gender by genre |
| Q2 | How do they spend: prices accepted, discount behaviour, DLC? | A2: store prices; A5 | Partial: revealed list prices and reactions, not individual spending |
| Q3a | How saturated is the market: releases per year and share that gets traction, by sub-genre? | A2: census of Steam store by tag | Yes |
| Q3b | What do games in this market sell? | A4 estimates and published developer figures | Partial: estimates only |
| Q4a | Who are the closest released competitors, and what do reviewers praise and complain about? | A1 review text; A3; A5 forums | Partial: reviewer opinion, self-selected |
| Q4b | Which unreleased games aim at the same gap? | A3 store pages | Partial: listings only, no reviews exist |
| Q5 | Which themes, art styles, music and genre combinations do players respond to? | A2 traction by tag; A1 review text; A4 | Partial: association, not cause; music evidence is likely thin |
| Q6 | How willing are players to play a fixed-campaign card RPG with a combine mechanic? | Traction of closest comparables; unreleased competitors; community demand | Partial: stated and proxy demand; needs a demo and wishlists to confirm |
| Q7 | Which business model and price suit it, and what is kept after fees? | A2, A4: prices, developer post-mortems, Steamworks documentation | Partial: a scenario, not a forecast |
| Q7b | How do playtime and content length relate to price, refunds and value complaints? | A1 playtime and review text | Partial: playtime is not campaign length; refund evidence is anecdotal |
| Q8 | Which three countries first? | A1 review languages per comparable; Steam survey; regional price guidance; localization cost; market data | Partial: review language is a proxy for country |
| Q9 | What would players pay for Project Duel itself? | None in this study | No: deferred to a demo, wishlists and a price survey |

## Provided corpus
- `corpus/PRIVATE-game-facts.md`: private summary of the user's design. Never cited as market evidence.

## Search angles
- **A1 Steam reviews:** language split, playtime, review text for about 20 comparables.
- **A2 Store census:** every game under the Card Battler, Deckbuilding, Card Game and Roguelike Deckbuilder tags: release date, price, review count, tags.
- **A3 Closest competitors:** fixed-campaign card RPGs and fusion card games, released and upcoming.
- **A4 Business:** developer post-mortems, wishlist conversion, revenue estimates, Steam fees, regional pricing, demos and Next Fest.
- **A5 Players:** Reddit and forum threads, motivation studies, demographic surveys.
- **A6 Countries:** Steam language survey, spending per market, localization, China and Japan specifics.

## Inclusion criteria
- Primary first: Steam, Valve documentation, developers' own published numbers.
- Estimates (SteamSpy, Gamalytic, VG Insights, review multipliers) are labelled as estimates.
- The two-source rule does not apply to the census. The census and the comparables may include older games.
- 2023 or newer for market size and behaviour; older only for genre history.
- Forum comments are evidence of an opinion, never of how common it is. No usernames or profile data stored.

## Success criteria
- First-party counts may stand alone, with method and date. Interpretive claims need two independent sources or are marked Low. Estimates derived from the same review counts count as one source.
- Personas: three or four at most, each tied to cited evidence.
- Personas state which traits are measured and which are inferred.
- The country ranking shows its criteria and what would change it.

## Definitions fixed before analysis
- **Census:** Steam store search, US store, category Games, tags Card Battler (791774), Deckbuilding (32322), Card Game (1666), Roguelike Deckbuilder (1091588), Trading Card Game (9271). Pulled 2026-12-27, deduplicated by app ID. DLC, demos and soundtracks excluded. Unreleased games counted separately. Release years 2018 to 2026 for trends.
- **Traction:** all-language review count in bands: under 10, 10-49, 50-499, 500 or more. Reported by release year; games under 12 months old are flagged as still growing.
- **Fixed-campaign card RPG** (no tag exists): hand-coded. The player keeps one deck or collection through an authored campaign; losing does not restart the campaign.
- **Price:** full list price in US dollars. The pull falls in the Steam Winter Sale, so discounted prices are ignored.
- **Comparables, chosen before reading reviews:** (a) 8 or more fixed-campaign or fusion card RPGs; (b) 6 to 8 leading roguelike deckbuilders as the adjacent market; (c) at least 4 fixed-campaign titles with under 500 reviews, against survivorship bias.
- **Review sample:** per game, up to 100 recent positive and 100 recent negative reviews in all languages for behaviour metadata; English text for coding complaints. No usernames or IDs stored.
- **Fallback:** if review text or language cannot be read for a game, it is dropped and Q1, Q4a, Q5 and Q8 are downgraded.
- **Country score, weights fixed now:** genre demand (language share of reviews in comparables) 35, over-index against Steam's language survey 15, spending power and price level 20, low localization cost 15, low access and competition risk 15. Language maps to country only where one country dominates; English, Spanish and Portuguese need extra evidence. Ranking is re-run with equal weights and with each criterion removed.
- **Decision rule:** *Go* if fixed-campaign titles reach 500 reviews at least as often as roguelike deckbuilders do; *Reposition* if they do so less often but some recent small-team titles succeed; *Stop* if no small-team title since 2020 succeeded.
- **Reddit** is read through web search or a browser, with a link logged per thread.
- **Money output** is limited to net revenue per copy and copies needed at several budget levels.

## Known risks
- Tags are chosen by users and developers, so the census has noise.
- Survivorship bias: famous hits distort taste. Report medians and failure rates.
- Review language is not nationality (English and Spanish especially).

## Principal Researcher review
Mode A, 2026-12-27. Verdict: needs revision, 7 must-fixes: define traction, make the census reproducible, confirm the review source, fix the comparables rule, fix country weights in advance, correct the two-source rule, add content length. All applied. Review API confirmed working on a pilot game; the store's older review endpoint is not used. Should-fixes applied: split Q3 and Q4, date exemption, Reddit access, money scope, persona cap, decision rule.
