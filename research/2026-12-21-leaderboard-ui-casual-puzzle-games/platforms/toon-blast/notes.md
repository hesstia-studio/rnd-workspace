# Notes: Toon Blast (Peak)

Source: documentary, the official Peak Help Center [T1 to T11] plus one fan answer read as a snippet [T12]. Confidence: **medium-high for rules (Q1, Q4, Q5)**, but most pages were last updated about 2025-09 (stamped 465d), so current numbers may have moved; **none for screens (Q3)**.

## Comparison fields (Q1 to Q6 + back end)

| Field | Toon Blast |
|---|---|
| **Q1 Metric** | Stars earned from ordinary levels during the event (Star and Team Tournament) [T1, T3]; weekly level progress (Weekly Contest) [T5]; speed over 15 levels (Toon Race) [T6]; trophies (Champions League) [T7]; team points from islands and milestones (Gnome Battle) [T9, T10]. |
| **Q1 Scope / cohort size** | 50 players on similar levels (Star Tournament) [T1]; 10 teams of ≥ 10 on similar levels (Team Tournament) [T3]; 10 players incl. in-game and Facebook friends (Weekly Contest) [T5]; 5 (Toon Race) [T6]; a league of unstated size (Champions League) [T7]. |
| **Q1 Time frame / reset** | Per-event, reset to zero [T1, T3]; weekly from Monday (Weekly Contest) [T5]; two weeks or until new levels (Champions League) [T7, T8]; per race (Toon Race) [T6]. Team Tournament weekend schedule is a player report only [T12]. |
| **Q1 Tiers** | None documented for tournaments. Champions League has stages that are cleared at season end [T8]. |
| **Q2 Entry / placement** | Star Tournament icon on the Home menu [T2]. Entry is a side effect of passing a level [T2]. |
| **Q3 Own position** | Not documented (no shipped gallery screen; help centre describes rules only). |
| **Q4 Loop closure** | Top scores rewarded (Star) [T1]; top 5 teams, prize divided per player, claim needs ≥ 1 level beaten (Team) [T3]; top 3 (Weekly, Race) [T5, T6]; earlier join = better prizes (Champions League) [T7]. Ties: first to reach the count wins [T4]. |
| **Q5 Gating / not ranked** | Level gates 25 / 29 / > 74 / end-game [T1, T5, T6, T7]; team of ≥ 10 [T3]; online for Toon Race [T6]; offline play counts up to 30 stars [T1, T3]. Not-ranked screens: not documented. |
| **Q6 Others / fairness** | Groups formed by similar level [T1, T3]; Facebook and in-game friends mixed into Weekly Contest groups [T5]; multi-accounting is a fair-play violation with a permanent ban [T3]; offline star cap limits offline-score abuse (inferred purpose). Bots: not documented. |
| **Back-end requirement** | **A server of the studio's own**: level-matched cohort grouping, team aggregation, friend-mixed groups, offline caps reconciled on sync, and end-of-event rewards are not platform-service features (see the PGS sheet in `warung-tycoon/notes.md`). |

## Observations
- **Cohorts are matched by level, stated in the rule text** (Q1, Q6). "50 players who are on similar levels" [T1] is the only explicit matching rule in this batch. It keeps a late-game player out of a beginner's group, so rank reflects recent effort among peers (inferred).
- **Same score unit as the core loop** (Q1, Q2). Tournament score is stars, the game's own level reward, so the board needs no new currency [T1]. Warung's stars are the closest analogue, but Warung stars are capped at 20 per player lifetime, so they cannot feed a per-event count.
- **Friends are mixed into a small group, not shown as a separate board** (Q1, Q6). Weekly Contest groups of 10 "can include" friends [T5]: a friends board that never runs empty because strangers fill the rest (inferred from group size + friends rule).
- **Two documented fairness rules a single-player PGS board lacks** (Q6): ties broken by time reached [T4], and an offline cap [T1, T3].
- **Claim needs participation** (Q4). A team reward requires beating at least one level in the event [T3]; free-riding on a team is limited without demanding equal effort.
- **Peak and Dream Games run near-identical end-game leagues** (Q4). Toon Blast's Champions League and Royal Match's Royal League both start after the last level, run until new levels ship, and pay more for an early join [T7; Royal Match R1].

## For the synthesis
- Strongest for Q1 (level-matched cohort of 50, friends mixed into 10), Q4 (tie rule, participation rule), Q6 (offline cap, multi-account ban).
- Transfer to Warung: level-matched cohorts and team boards need a server; "score = the game's own progress unit earned this period" transfers to a PGS weekly board only if Warung has a per-period unit (stars do not, see baseline notes).
- Gap: Q3 own-position display is not documented; currency of 465d pages is unverified.
