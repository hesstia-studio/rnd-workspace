# Notes: Wordscapes (PeopleFun)

Source: documentary. Confidence: **medium for Q1/Q4/Q5, low for Q2/Q3/Q6**. Schedule, scoring, gate and team rules come from official help-centre pages (2024 to 2025); the group size of 100 and the crown-credit bands come from community sources, two of them blocked snippets. The App Store listing (v3.14.80, Dec 2026) confirms tournaments and Teams still ship. No `shipped` gallery screen of the leaderboard was found.

## Observations by question

- **Q1 Topology.** Three boards. (a) **Solo tournament**: metric = words found during the window; cohort = randomly assigned group of 100 [WS5]; time frame = Tue to Thu, and Fri to Sun [WS1]; reset every window. (b) **Team tournament**: metric = summed Star Points; scope = teams of at least 10, up to 50 [WS3, WS5]; Fri to Sun. (c) **Brilliance leaderboard**: global, local-area and Facebook-friends lists, monthly reset [WS2]; status in 2026 unknown. The fixed 100-player cohort makes rank meaningful for every player regardless of the global population.
- **Q2 IA and loop.** The tournament has its own home-screen icon [WS5], but scoring needs no separate mode: playing normal levels is the tournament [WS1]. The board rides on the core loop instead of competing with it. Pre-level or post-level rank prompts: not documented.
- **Q3 Own position.** **Not documented.** Placement-banded rewards (top 3, top ~32, rest) [WS5, WS6] imply visible cut-offs, but no source shows the view.
- **Q4 Loop closure.** Coins to the top of the group, crown credits deeper down, so most of a 100-group gets something [WS5, WS6]. Credits roll into a 3-month crown season that resets but leaves a permanent record of past crowns [WS6, WS7, snippets]. Two nested time frames: a 3-day board inside a 3-month meta-ladder. Claim is manual with a deadline [WS1].
- **Q5 Gating.** Level 65 for solo and team [WS1, WS3]; team must hold at least 10 members [WS3]. Below the gate the icon is absent [WS4]. Offline state: not documented.
- **Q6 Others and fairness.** A Teams screen with search and create-team exists (WS8); individual display names and avatars on the tournament board: not documented. No disclosure of bots in groups found. Fairness control documented: only updated builds may enter [WS4].

## Back-end requirement
**Server of its own.** Random groups of 100 recreated every window, team aggregation, crown-credit seasons and deadline-bound claims all need studio-side cohort assignment and score storage. Only the monthly global/friends Brilliance board [WS2] maps onto a platform service (PGS supports all-time and time-spanned boards but not cohort buckets; monthly would need a custom reset).

## For the synthesis
- Strongest pattern: **score accrues from ordinary play** inside a short window, against a fixed cohort of 100 [WS1, WS5]. Relevant to Warung, whose stars and Tabungan already accrue from ordinary runs.
- **Nested time frames** (3-day board, 3-month crown season) give a short-horizon rank and a long-horizon record [WS6].
- Gate hides the feature outright at level < 65 [WS4]: a negative reference for the not-ranked state.
- Q3 gap: no own-position evidence; do not infer it.
