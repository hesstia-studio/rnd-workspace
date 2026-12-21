# Notes: Warung Tycoon, Peringkat Juragan (baseline, our product)

Source: first-party design documents (C1) for the shipped v0.2.17 design [W1 to W5], plus Google's Play Games Services v2 documentation for the capability sheet [P1 to P5]. Confidence: **high for the documented design, unverified against the live build** (no rendered snapshot of PERINGKAT exists; documented intent may differ from what ships).

## Comparison fields (Q1 to Q6 + back end)

| Field | Peringkat Juragan |
|---|---|
| **Q1 Metric** | One composite score: total best stars (max 20) × 10^13 + min(lifetime Tabungan earned, 10^13 − 1). Stars dominate; Tabungan breaks ties [W1, W2]. Lifetime earned, not current balance, so spending is not punished [W1]. |
| **Q1 Scope / cohort** | Global: every player who installed from Play, is signed in and shares game activity publicly (Google's rule) [W1 Constraints, P1]. One board. No friends, cohort or team scope. |
| **Q1 Time frame / reset** | All-time, never reset [W1, W2]. (PGS keeps daily and weekly variants of the same board automatically [P1]; Warung reads only all-time [W4].) |
| **Q1 Tiers** | Rank labels, not leagues: #1, #2, #3, Top 10, Top 100, Top 1000; no label below 1000 [W2]. Labels are status only: no promotion, demotion or reward. |
| **Q2 Entry / placement** | Profil card badge → PERINGKAT [W1, W2]. Rank read on Hub or Profil (once per launch) [W1]. Not in the session loop: the score is sent at the Night without any on-screen result [W1, W2]. Share card carries the label [W2]. |
| **Q3 Own position** | Own-rank card "Peringkatmu: #61 · Top 100" with stars and Tabungan and a sort explanation; top 50, "· · ·", rows around the player, "Kamu" marker [W2, W5]. No distance to the next rank or label, no percentile, no promotion zone documented. |
| **Q4 Loop closure** | None beyond the label and the share card: no season end, no reward, no notification [W1, W2]. |
| **Q5 Gating / not ranked** | Play install + Play Games sign-in + public game activity [W1]. Signed out: one line + MASUK. Not on board: a line naming both causes (score not sent yet; activity not public) [W5]. Loading, error, empty-board lines [W5]. Offline: send retries at next launch [W1]. Off via flag `leaderboard` [W3]. No level gate. |
| **Q6 Others / fairness** | Play Games names and avatars only; the Juragan name is never sent, and no score tag is used (marcom 2026-12-18) [W2, W4]. "Pemain" fallback when names do not load [W1]. No bots. PGS tamper protection on, score limits 0 to 2.1 × 10^14 set in Play Console [W1]. |
| **Back-end requirement** | **Platform service plus client logic**: PGS stores, ranks and protects; the client encodes/decodes the composite score, maps rank to label, and draws its own list [W1, W4]. No server of our own (rejected: published names need a privacy-policy and Data safety change plus moderation; cheating becomes our problem) [W1 Approaches B]. |

## PGS v2 leaderboard capability sheet (for Q8 feasibility)

What the service does natively, so each Q8 candidate can be marked "native to PGS", "PGS + client logic" or "needs a server".

| Capability | What PGS provides | Source |
|---|---|---|
| Time spans | Every board automatically has **daily, weekly and all-time** variants; no separate setup. Daily resets at midnight UTC-7; weekly at midnight between Saturday and Sunday UTC-7 (P1). The class reference states 11:59 PM PST Sunday (P3): the two pages disagree on the weekly boundary. | P1, P3 |
| Best-score semantics | Each span keeps the player's **best** submitted score; a worse score is ignored; the submit result says whether it is a new daily, weekly or all-time best. | P1, P2 |
| Collections | **Public** (players sharing activity publicly) and **Friends** (the viewer's Play Games friends). Friends loads fail with `FriendsResolutionRequiredException` until the player grants friends-list access; the checklist says not to re-ask after a denial unless the player acts (§4.5, §4.6). | P1, P2, P3, P4 |
| Loading | Top scores and **player-centred** pages, 1 to 25 rows per page, plus `loadMoreScores` paging; `loadCurrentPlayerLeaderboardScore` for the player's own rank and score; `getNumScores` for the board size. A player-centred load returns the top page when the player has no score. | P2, P3 |
| Who is visible | Only players sharing activity publicly appear on public boards; a player not sharing never gets a public rank. | P1, P3 |
| Score tags | Optional, ≤ 64 URI-safe characters per score, readable by a custom UI. (Warung deliberately sends none.) | P2, P4 |
| Number of boards | Up to **70** per game (for example per level or per location). | P1 |
| Tamper protection | Auto-hides suspected tampered scores (Android only), on by default for new boards; up to 24 h to take effect; not retroactive. | P1 |
| Limits and moderation | Optional lower/upper score limits discard out-of-range submits; `Players.hide` hides a player from all boards via the Management API. | P1 |
| Ordering / format | Larger- or smaller-is-better (fixed once published); numeric, time or currency format, localised. | P1 |
| UI | Google's default board UI by intent, or a custom UI from the raw data; names may contain any Unicode. | P1, P5 |
| Quality guidance | Show boards in the main menu and after key transitions (§3.1); prefer social data, fall back to public (§3.6); show a ± 10 score window right after a critical transition with no extra clicks (§3.7). | P4 |

**Not native to PGS (would need a server of our own or client-side simulation), inferred from P1 to P3:** fixed-size cohort groups (10, 20, 50 players) matched by level; promotion and demotion between tiers; team or aggregate scores; end-of-period reward grants that the server validates; simulated opponents. A **weekly board of weekly progress** is buildable on PGS only as a separate leaderboard fed a per-week counter that the client resets on the PGS week boundary, because the weekly variant of the current all-time composite would rank the same lifetime total (inferred from best-score semantics in P1).

## Observations
- **The board answers "who is best ever", which a new or mid player cannot win** (Q1, Q3). One all-time global board with labels that stop at Top 1000 gives a player ranked in the thousands a number and no target. Royal Match and Toon Blast instead rank short-period gains in small groups (5 to 50 players), and Candy Crush's long-running board is scoped to friends, not to everyone (see their notes).
- **The rank is invisible at the moment it changes** (Q2). The send happens at the Night with no result shown; the rank is read later on Hub or Profil. PGS's own checklist names the post-transition moment as the place for a rank window [P4 §3.1, §3.7].
- **The not-ranked state is designed, unlike most benchmarks** (Q5). Three explicit states (signed out, not public, empty board) are written as player copy [W5]. Public help centres for Royal Match and Toon Blast document gates but not these screens.
- **Privacy was a hard constraint and drove the platform choice** (Q6). Using only Play Games identities avoids publishing Juragan names; any option that shows Juragan names or team names reopens the privacy-policy and moderation decision in W1.
- **The weekly variant already exists in the service** (Q8 feasibility). A daily or weekly view costs no new infrastructure, but only if the submitted metric is a per-period quantity; the current lifetime composite cannot produce a meaningful weekly ranking.

## For the synthesis
- Baseline row: global · all-time · no reset · composite stars/Tabungan · status labels to Top 1000 · Profil-only entry · top 50 + around-me · Play identities · PGS + client logic.
- Strongest gaps against the benchmarks: no short period, no small cohort, no loop closure, no post-session surfacing.
- Feasibility anchor: friends collection, weekly/daily spans, ± 25-row windows and up to 70 boards are native; cohorts, tiers with promotion, teams and rewards are not.
