# Notes: Candy Crush Saga (King)

Source: documentary. Two fetched official sources (the 2012 Meta developer spotlight [C1] and the current App Store listing [C2]); every King KB rule [C4 to C9] rests on a search-engine excerpt because King's site could not be fetched from this network on 2026-12-21. Confidence: **low-medium**. Q1 has official support (C1, C2 fetched; C4 to C9 official but snippet-only); Q3 and Q5 not-ranked states are undocumented. Re-fetch C4 to C9 from another network before synthesis cites them as rules.

## Comparison fields (Q1 to Q6 + back end)

| Field | Candy Crush Saga |
|---|---|
| **Q1 Metric** | Per-level score (friends level board) [C1]; current level and weekly level completions (avatar board) [C3, snippet]; episode finish order (Episode/Fast Race) [C5]; levels in a row without losing a life (Candy Royale) [C4]; event-candy count (Lucky Lantern, Winter Cup, All Stars) [C2, C7, C8]. |
| **Q1 Scope / cohort size** | Facebook friends (standing boards) [C1, C2]; 5 players who started the same episode (race) [C5]; 99 recorded players (Royale) [C4]; tournament boards per stage, size not in excerpts [C7, C8]. |
| **Q1 Time frame / reset** | Standing per-level boards with no reset [C1]; weekly completions [C3]; per race; weekly race feeding a weekly Champions Race [C6]; seasonal tournaments [C2, C7, C8]. |
| **Q1 Tiers** | Qualification ladders rather than leagues: Weekly Race top 3 → Champions Race [C6]; All Stars stages advancing the top 5 [C8]; Regular vs Elite Candy Royale (player report) [C10]. |
| **Q2 Entry / placement** | The saga map itself carries friends' positions [C1]; per-level board at the level (timing undocumented) [C1]; own avatar opens the comparison [C3]; events appear on the map [C6]. The leaderboard is placed inside the core loop: the level node. |
| **Q3 Own position** | Own marker on the map among friends' markers [C1, C3]. Rank row display, distance to the next friend: not documented (the "pass a friend" share moment [C1] implies the game computes it, inferred). |
| **Q4 Loop closure** | Share prompt on passing a friend [C1]; rewards by place in races [C11]; Golden Ticket into the next week's Champions Race [C6]; prize tournaments with real-money finals [C2, C8]. |
| **Q5 Gating / not ranked** | Facebook connect for friends boards [C2]; matching wait at high levels [C5]; prize tournaments gate on age 18+, country, level 25+ (Music) or level 5+ (All Stars) [C8, C9]; automatic enrolment, Royale cannot be opted out of [C4, C7, C9]. Friend-less state: player reports only [C3]. |
| **Q6 Others / fairness** | Friends shown by Facebook face and name [C1]. **Candy Royale opponents are "data from 99 players that played that level"** [C4, snippet]: recorded runs, not live players. Account removal for rule breaks in All Stars [C8]. Zero-value friends hidden from the avatar board [C3]. |
| **Back-end requirement** | **A server of the studio's own** for race matchmaking, recorded-run cohorts, qualification ladders and tournaments. The **friends level board** maps onto a platform service: a per-level board with a friends collection (PGS has both, up to 70 boards; see `warung-tycoon/notes.md`), with the Facebook graph replaced by Play Games friends and its consent prompt. |

## Observations
- **The map is the leaderboard** (Q2, Q3). Friends' faces sit on the level path [C1], so position is visible on the screen the player opens every session, with no separate board to open. This is the structural opposite of Warung's Profil-only entry.
- **A friends board is scoped per level, which keeps comparisons fair** (Q1). Comparing a score on the same level removes tenure from the comparison; comparing current level does not (C1 vs C3).
- **A friends board depends on having friends** (Q5). The friend-less player has nothing to compare against (player report, C3); King's later event boards use strangers or recorded data instead [C4, C5].
- **Recorded-run cohorts are disclosed** (Q6). Candy Royale's 99 opponents are data from earlier players of that level [C4], the same approach Royal Match discloses for Lava Quest (Royal Match R7). Two studios fill large single-player cohorts with recorded runs, not live opponents.
- **Weekly ladders chain** (Q4). A top-3 weekly finish earns entry to a higher weekly race [C6]: promotion without a league table.

## For the synthesis
- Strongest for Q2 (board placed on the map, inside the core loop), Q6 (recorded-run cohort disclosure), and as the only in-batch example of a standing **per-level friends** board, the topology closest to what PGS supports natively.
- Caveat: rules rest on snippets of King's KB; the friends-board description is from 2012 (C1) and a 2017-era wiki (C3). Do not present current screen behaviour as documented.
