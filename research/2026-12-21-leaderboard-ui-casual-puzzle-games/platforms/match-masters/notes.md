# Notes: Match Masters (Candivore)

Source: documentary. Confidence: **medium-low**. The official help centre refused fetching (snippets only, MM1 to MM3); structure rests on one 2023 analyst deconstruction [MM4] and one current community guide [MM5] that agree on the shape (trophies, monthly seasons, Rank 10 promotion, reset) and differ on names and numbers. **Transfer to Warung: low.** It is a synchronous 1v1 PvP ladder; only its ladder mechanics (secured ranks, rank-track display, monthly reset) transfer, not its board.

## Observations by question

- **Q1 Topology.** Metric = trophies from 1v1 wins and losses [MM4]. Scope = the player against a **threshold ladder**, not against a cohort list: ranks 1 to 10 inside a league are trophy thresholds [MM5]. Time frame = one month; reset of trophies to the league floor each season [MM4, MM5]. Six leagues above a Trophy Road [MM5]. Secondary board: Star Race event leaderboard [MM4, MM5], size undocumented.
- **Q2 IA and loop.** Entry is the trophy progression screen [MM5]; every match is a ranked step, so the ladder is the core loop itself. Exact home-screen placement: not documented.
- **Q3 Own position.** A rank tile on a trophy track with a countdown, a PASS marker at Rank 10 and a RISK/SAFE icon [MM5]. Position is **absolute** (trophies vs threshold), so a low-ranked player sees distance to the next tile, never a list of rivals above them. No around-me list documented.
- **Q4 Loop closure.** Rank prizes on reaching each rank mid-season, season-end rewards by final rank, previewable per tile; one-league-per-season promotion; demotion only in the top two leagues [MM5]. Ranks reached are secured, so a losing streak cannot drop a player below them within the season [MM4].
- **Q5 Gating.** Trophy Road below ~4,000 trophies has no leagues; most modes unlock at 3,800 [MM4, MM5]. Not-ranked state = Trophy Road.
- **Q6 Others and fairness.** Opponents are matched by trophies [MM4]. Bots: **not documented** in any source read. Name and avatar display on the Star Race board: not documented.

## Back-end requirement
**Server of its own** for the PvP match itself and trophy authority. The league ladder alone, however, is a **threshold track**: a client can render it from one authoritative number (trophies) plus a season clock. Seen that way, the transferable part needs a trusted score and a reset date, not a cohort service.

## For the synthesis
- **Threshold ladder vs ranked list.** Own position as distance to the next fixed tile [MM5] sidesteps "rank 48,213 of 1M" without any cohort service. Candidate pattern for Warung's rank labels.
- **Secured ranks** within a season [MM4] protect against loss aversion on a downswing.
- Flag every Match Masters row "synchronous PvP, transfer low".
