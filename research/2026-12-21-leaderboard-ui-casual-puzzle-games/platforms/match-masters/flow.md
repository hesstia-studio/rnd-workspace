# Flow: Match Masters (Candivore)

**Summary:** win real-time 1v1 matches → trophies → climb Trophy Road, then a monthly league with ranks 1 to 10 → reach Rank 10 (PASS) → promoted at season end, trophies reset → collect season-end rewards. Every step is **documented by [source]**, not observed. Transfer to an asynchronous single-player game: **low** (synchronous PvP ladder).

1. **Play a ranked match.** Each 1v1 win adds trophies and each loss removes them; the size scales with rank, opponent rating and staked boosters [MM4, MM5]. Matchmaking pairs by trophies [MM4]. System behaviour: trophy delta applied after each match (documented).
2. **Trophy Road (below 4,000).** A linear ladder with no leagues [MM5]; most modes, boosters and Teams unlock around 3,800 to 4,000 trophies [MM4]. This is the gated, not-yet-ranked phase.
3. **Enter a league.** From 4,000 trophies the player sits in a named league (Master → Grand Master → Supreme Master → Legends → Supreme Legends → Ultimate Legends) with ranks inside it [MM5]. Names differ across sources [MM4, MM6, MM7].
4. **Open the trophy progression screen.** It carries a "LEAGUE ENDS IN" countdown, rank tiles, a box icon per tile that previews season-end rewards, and, in the top two leagues, a RISK/SAFE icon for demotion [MM5]. Own position is shown as a **rank on a trophy track**, not as a row in a list of players (documented, community).
5. **Reach Rank 10.** The tile is marked PASS and qualifies the player for the next league at season end; one league per season; ranks once reached are secured within the season [MM1 snippet, MM4, MM5].
6. **Season ends (monthly).** Promotion or demotion applies; trophies reset to the start of the new league [MM4, MM5].
7. **Collect.** "GET REWARDS" then "COLLECT" pays season-end rewards by final rank [MM5].
8. **Separately: Star Race.** A timed event with a star leaderboard against other players [MM4, MM5]. Cohort size, scope and own-row display: **not documented**.

**Friction:** sources disagree on league names and thresholds, a sign the ladder is retuned often (latest change 2026-10-23, MM5). **Dead-end:** no player-list leaderboard for trophies is documented; whether a global top list exists (MM8 says "global leaderboards") is unconfirmed.
