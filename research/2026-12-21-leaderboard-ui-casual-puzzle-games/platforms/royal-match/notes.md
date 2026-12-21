# Notes: Royal Match (Dream Games)

Source: documentary, mostly the official Dream Games Help Center (updated about 2026-11-24) [R1 to R13]; one dated analyst newsletter [R14], one vendor doc [R15], one blocked community page [R16]. Confidence: **high for topology rules (Q1, Q4, Q5)**, which are stated consistently across nine official FAQs; **none for screens (Q3)**: no shipped gallery screen was found, so own-position display is "not documented".

## Comparison fields (Q1 to Q6 + back end)

| Field | Royal Match |
|---|---|
| **Q1 Metric** | An event currency earned from ordinary level wins (cups, crowns, shields, lances, Gold Balls), weighted up on Hard levels [R1 to R4, R9]; plain weekly progress (Weekly Contest) [R5]; speed over a level run (Sky Race) [R6]; a 7-level no-fail streak (Lava Quest) [R7]. |
| **Q1 Scope / cohort size** | Small fixed cohorts: 5 (Sky Race), 10 (Weekly Contest, Facebook friends when connected), 20 (Royal League), 50 (King's Cup), 100 simulated (Lava Quest), 8-player bracket (Champions Clash); 20 teams of ≥ 10 (Team Battle, Team Tournament); country-wide then 100-player knockouts (Royal Cup) [R1 to R9]. |
| **Q1 Time frame / reset** | Time-limited events with no stated length [R2, R3, R4, R6]; weekly (Weekly Contest) [R5]; 24 h window (Lava Quest) [R7]; Royal League runs until the next level release [R1]. Every event resets to zero; nothing carries over [R1 to R4]. |
| **Q1 Tiers** | Royal League stages Gold → Emerald → Diamond, with steps and rewards per step, by crown total [R1]. Team Tournament titles Knight / Grand Knight, shown until the next event [R4]. Royal Cup stages qualifiers → knockouts → finals [R9]. No persistent league tier across events is documented. |
| **Q2 Entry / placement** | Home-screen event icon (documented for King's Cup) [R2]; event screen with a globe icon for country ranks (Royal Cup) [R9]. Entry is folded into the core loop: beating any level enters you [R2, R3, R4, R9]. |
| **Q3 Own position** | Not documented (no shipped gallery screen; help centre describes rules only). Team boards rank contributors within the team (top 3 rewarded) [R3, R4]; Royal Cup shows "contributions of players in your country" [R9]. |
| **Q4 Loop closure** | Reward by final rank (King's Cup, Sky Race), top 3 of 10 (Weekly Contest), top 5 teams with equal member reward + top 3 contributors (teams), shared pot (Lava Quest), step rewards plus early-join-weighted rank rewards (Royal League) [R1 to R7]. Then a fresh event. |
| **Q5 Gating / not ranked** | Per-event level gate from 23 to 96, end-game only for Royal League [R1 to R9]; online required [R2, R3, R6 to R9]; country availability (Royal Cup) [R9]; team of ≥ 10 for team events [R3, R4]; "beat at least one level" to earn a team reward [R3]. Not-ranked and offline screens: not documented. |
| **Q6 Others / fairness** | Profile sets how the player "appear[s] on the leaderboard and in event scenes" (username, frame) [R11]. **Lava Quest opponents are disclosed as simulated from historical data** [R7]; for other boards the help centre is silent on bots. Fair Play: zero tolerance, action on detected manipulated progress [R12]. Team switching mid-event removes the switcher's score [R3, R4]. Parental controls section exists [R13]. |
| **Back-end requirement** | **A server of the studio's own.** Cohort matchmaking into fixed groups, team aggregation, country aggregation, simulated cohorts from historical data and end-of-event reward grants are not platform-service features (see the PGS sheet in `warung-tycoon/notes.md`). R15 shows the same shape sold as a backend product (cohorts per tier, change zones), naming Sky Race. |

## Observations
- **Many short boards instead of one long board** (Q1). R10 lists 37 events; at least nine of them rank players. Each board lives days, not years, and starts every player at zero, so rank reflects recent play, not tenure. This is the opposite of Warung's single all-time board.
- **Cohort size is chosen per job** (Q1, Q3). 5 for a sprint, 10 for a weekly friends race, 20 for a league, 50 for a cup. In a group of 5 to 20 every player is visible on one screen, so "around me" is the whole board (inferred; no screen documents it).
- **The board rides the core loop** (Q2). The currency comes from ordinary levels and entry happens by beating a level [R2, R3]. A board adds a reason to play the next level without adding a task (inferred).
- **Teams split reward into equal team payout plus individual top 3** (Q4, Q6). This rewards low contributors (equal share) and high contributors (bonus) at once [R3, R4].
- **Royal League rewards arrival time, not only rank** (Q4). "The earlier you join the League, the higher the rewards" [R1]: an end-game board for players waiting for new levels, which pays for coming back fast after a release.
- **Simulated cohorts are disclosed in one place** (Q6). Lava Quest says opponents are "simulated scenarios based on historical data" [R7]. This is the only official bot disclosure in this batch and the precedent for a single-player game filling a cohort without live opponents.
- **A standing leaderboard is implied but undocumented** (Q1, Q2). The Profile FAQ refers to "the leaderboard" [R11], yet no FAQ describes one [R10]. Recorded as an open gap, not as presence or absence.

## For the synthesis
- Strongest for Q1 (cohort sizes by job), Q4 (reward structures: rank, top-N, team equal + contributor, shared pot, early-join weighting), Q6 (disclosed simulated cohort).
- Transfer to Warung: the topology needs a server (cohorts, rewards); the "currency from ordinary play, reset each period" idea transfers to PGS only as a separate per-period board without cohorts.
- Gap: Q3 own-position display is not documented for any Royal Match board.
