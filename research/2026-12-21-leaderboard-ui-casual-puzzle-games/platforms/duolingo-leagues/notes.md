# Notes: Duolingo Leagues (cross-genre anchor; capped)

Source: documentary. Confidence: **medium-high for the loop shape** (official blog DL1 and the former CPO DL2 agree on weekly, activity-matched, tiered promotion), **medium for numbers** (cohort of 30 and per-tier cut-offs come from one undated analyst page, DL3). Transfer: mechanics only; flag every row "learning app, not a game".

## Observations (capped to Q1, Q4, Q5)

- **Q1 Topology.** Metric = XP earned this week [DL3]. Scope = a cohort of ~30 [DL3] matched on prior-week engagement and time zone [DL1, DL2]. Time frame = 7 days, Sunday start in local time [DL1]. Tiers = 10 (Bronze to Diamond) [DL1, DL3]. Reset = weekly; tier persists, weekly XP does not.
- **Q4 Loop closure.** Promotion and demotion one tier per week; promotion share shrinks with tier height (two-thirds at Bronze, zero at Diamond) [DL3]. Rewards: gems for top 3, a periodic Diamond Tournament for the top 10 [DL1, DL3]. A paid "League Repair" sells back a lost tier [DL3]. Results arrive as a Monday sequence [DL3].
- **Q5 Gating and opt-out.** Auto opt-in, no level gate, first league winnable by regular study [DL2]. Opt-out is indirect: making the profile private [DL1]. Not-ranked state for private profiles: not documented.
- **Q6 (from the official source, not in the cap but recorded):** cheaters are removed [DL1]; matching on similar activity is the documented fairness control [DL1, DL2]. Bots: not documented.

## Reported effects (as reported; for the litreview, not findings here)
- "Overall learning time increased by 17%"; highly engaged learners "tripled"; D1/D7 retention improved with statistical significance, no figures [DL2, former CPO, 2023].
- "+25% Lesson Completion" [DL3] has no stated source and is **not used**.

## Back-end requirement
**Server of its own.** Weekly cohort assignment by prior-week activity and time zone, per-tier promotion counts, results processing and cheat removal all run studio-side. PGS v2 has time-spanned boards (daily, weekly, all-time) but no cohort bucketing or tier persistence, so this pattern is not native to PGS.

## For the synthesis
- **Reference implementation of the cohort-league option** for Q8: weekly reset, ~30 matched peers, 10 tiers, one-step movement. Its documented cost is a cohort service, which Warung's spec rejects.
- **Matching on prior activity** [DL1, DL2] is the mechanism that keeps a low-activity player from facing heavy players; without a server, the nearest substitute is a time-spanned board (weekly), which resets but does not match.
- Effect figures [DL2] are an insider report; route them to the litreview's Q4/Q10 rather than citing them as benchmark evidence.
