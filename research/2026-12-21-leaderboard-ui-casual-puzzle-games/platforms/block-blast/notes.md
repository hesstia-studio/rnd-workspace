# Notes: Block Blast! (Hungry Studio) (control)

Source: documentary. Confidence on **absence: medium-high**. Three official sources describe the game's modes and features in December 2026 and none names a leaderboard [BB1, BB2, BB3]; two community guides state it outright [BB4, BB5]. An absence cannot be proven from documents, so the result is "no leaderboard in any official description", which is what the plan's control asks for. Scale for context: 70M DAU / 300M MAU by the studio's own figures [BB3].

## Observations by question

- **Q1 Topology.** **None.** What is ranked: nothing against other players. The "beat a number" job is carried by **one personal best**, all-time, never reset [BB1, BB5].
- **Q2 IA and loop.** The personal best is on the play screen itself, top-left, for the whole run [BB5], and in Settings. Zero taps to see one's standing: the comparison is always in view.
- **Q3 Own position.** Distance to the target is the gap between the live score and the best score on screen [BB5]. There is no rank, so no low-ranked player.
- **Q4 Loop closure.** A new record overwrites the old one [BB5]. Re-engagement comes from daily challenges, Adventure Mode levels and limited-time events [BB1], none of them ranked.
- **Q5 Gating.** No gate or sign-in for the personal best is documented in any source read. Not-ranked state: does not exist, since nothing is ranked.
- **Q6 Others and fairness.** Other players appear only through outward sharing [BB1]. No public names, so no moderation or cheating surface inside the game; record claims are policed by the community (YouTube, Reddit) and some are reported as faked [BB4].

## Back-end requirement
**None** (client-only local storage). Sharing uses the OS share sheet; Game Center achievements are a platform service [BB1].

## For the synthesis
- **Control result:** a block puzzle at 70M DAU ships **no leaderboard**; its retention hooks are personal best, daily challenges, an adventure ladder and events [BB1, BB3]. Evidence that a social board is not a precondition of retention in this genre (as observation, not as an effect claim; effect sits with the litreview).
- **Always-visible personal best** on the play screen [BB5]: the cheapest own-position display, relevant to the transfer section for the user's block-puzzle game and to Warung's star targets.
- Social comparison is moved out of the game (share, compare) [BB1], which removes the privacy and cheating work Warung's spec rejected.
