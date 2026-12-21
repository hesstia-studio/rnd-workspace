# Notes: AdVenture Capitalist (Hyper Hippo) (cross-genre anchor; capped)

Source: documentary. Confidence: **low-medium**. No official help page or patch note on leaderboards was found; the official voice is two developer replies on Steam (2017, 2019) [AC4, AC6]. The wiki rules are 2017 to 2018 snippets [AC1, AC2]. The 2024 guide [AC3] and 2025 thread [AC7] confirm the goal-points-rank loop still runs. Genre fit: idle tycoon, Warung's genre, labelled as an anchor.

## Observations (capped to Q1, Q4, Q5; Q6 recorded because the plan names it)

- **Q1 Topology.** Metric = event points from completing goals [AC1, AC3], not the game's core currency. Scope = a bracket ("block") of players [AC5, AC7]; size undocumented. In 2018 the board ran to rank 1,000,000, i.e. effectively global [AC2]; a 2019 developer post tests shorter boards [AC6]. Time frame = one event, about 2 to 4 days [AC3]. Reset = every event, on a fresh bonus planet [AC3].
- **Q4 Loop closure.** Two reward tracks: 12 point-threshold rewards during the event (rank-independent) [AC3], and rank-banded tiers at the end [AC2, AC3]. The threshold track pays any participant who reaches a threshold, whatever their rank; the rank track pays position.
- **Q5 Gating.** No gate documented; goals scale to the player's progress [AC3], so a new player's points are plausibly comparable to a veteran's (inferred). Not-ranked state: not documented.
- **Q6 Others and fairness (player reports, not fact).** Generic-named accounts suspected as bots [AC5]; implausible top scores reported 2017 to 2025 [AC4, AC7]. Documented control: the developer says it removes cheaters near event end [AC4]. Bracket draw is reported to decide outcomes [AC5].

## Back-end requirement
**Server of its own.** Bracket assignment, per-event points, rank-tier payout and cheat removal are studio-side. The threshold-reward track alone is **client logic** (points vs fixed thresholds) and needs no service.

## For the synthesis
- **Scaled goals as the metric** [AC3]: points come from tasks scaled to each player's progress, which plausibly normalises a tycoon's exponential economy (inferred). Directly relevant to Warung, whose lifetime Tabungan ranking favours long-tenure players (inferred).
- **Two reward tracks** [AC3]: threshold rewards (reachable regardless of rank) beside rank tiers (position). A pattern that pays the low-ranked player without a cohort service.
- **Global board shrank to brackets** (2018 rank-to-1M tiers [AC2] → 2019 "shorter leaderboards" test [AC6] → 2025 "my block" [AC7]): a dated trajectory, from player and developer posts, not an official announcement.
- Q6 trust cost: generic names and unexplained top scores erode belief in the board [AC5, AC7]. Warung's spec risk (cheating becomes the studio's problem) is visible here.
