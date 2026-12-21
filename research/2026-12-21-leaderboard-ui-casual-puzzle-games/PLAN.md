# Research Plan: Leaderboard UI and Behaviour in Casual Mobile Puzzle Games

- **Status:** Approved (Principal Researcher Mode A, 2026-12-21; user waived the approval pause)
- **Type:** benchmark
- **Goal it serves:** how shipped casual puzzle games structure leaderboards (topology, placement, own-position display, gating, reward loop), compared against Warung Tycoon's shipped Peringkat Juragan, to decide its next iteration.

## Method change (user, 2026-12-21)
Claude-in-Chrome is not connected for this study, and all platforms are mobile-only. Every external platform is sourced from **documentary internet sources**: official help centres and FAQs, patch notes, official blogs and social posts, store listings, fan wikis, analyst write-ups (Deconstructor of Fun, GameRefinery, Game Developer), and gallery sites (Game UI Database, Interface In Game) where they hold leaderboard screens. Each source carries a Kind (`official`, `shipped` gallery, `community`, `analyst`). No finding claims first-party observation; system behaviour is marked as documented, not observed. Gallery images, if downloaded, go to the gitignored `reference/` folder and are cited by URL only. The accepted shape is the precedent study `2026-12-15-profile-achievements-tycoon-games` (its `PLAN.md` "Method change" and its `references.md` tables, including the `(snippet)` marker for claims resting on a search excerpt).

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | Board topology: what is ranked (score, level, event points, trophies), against whom (global, friends, cohort league, team), cohort size, time frame and reset cadence? | Documentary capture across the 6 in-genre platforms and 2 anchors | Yes |
| Q2 | Where does the leaderboard sit in the IA and in the session loop (home, pre-level, post-level, event hub), and how is it entered? | Documentary capture; gallery screens where available | Partial: stills and docs, not live navigation; entry points and step counts are inferred from documents and screen sequences, marked as such |
| Q3 | How does a mid- or low-ranked player see their own position (around-me rows, distance to next rank, promotion/demotion zones, percentile)? | Gallery screens, help centres, wikis | Partial: help centres describe rules, rarely the own-position view; where no `shipped` gallery screen exists for a platform, its row is "not documented", not inferred |
| Q4 | How do tiers, promotion/demotion, rewards and end-of-period results close the loop? | Help centres, patch notes, wikis | Yes |
| Q5 | How is entry gated (level gates, sign-in, opt-in) and what does the not-ranked / offline state look like? | Help centres, wikis | Partial: gating rules are documented; the not-ranked and offline screens are rarely documented and are live behaviour (C3) the method cannot observe |
| Q6 | How are other players represented (names, avatars, teams, bots) and what privacy or fairness controls exist (bots in cohorts, cheater handling)? | Help centres, community reports | Partial: bot use in cohorts is seldom disclosed officially; claims resting only on `community` sources are labelled as player reports, not as fact |
| Q7 | Do these leaderboards raise engagement or retention? | — | No: deferred to the sibling litreview (`2026-12-21-leaderboard-effects-on-player-engagement`, its Q1 to Q4) |
| Q8 | **(added by the user 2026-12-21)** Which leaderboard type, mechanics and UI/UX flow should Warung Tycoon adopt? | Synthesis of Q1 to Q6 patterns against the Warung baseline, each candidate scored for feasibility on Warung's back end (Google Play Games Services v2 vs a server of its own, see the baseline section), combined with the litreview's evidence (its Q4, Q7, Q8, Q10) | Partial: yields an evidence-grounded recommendation with a feasibility verdict per option; whether it changes Warung players' behaviour is deferred to a staged rollout or A/B test behind the live flag `leaderboard` (litreview Q9) |

## Per-platform capture plan

Every platform, baseline included, fills the same comparison fields: Q1 to Q6, plus a **back-end requirement** field (what the pattern needs to run: platform service only, platform service plus client logic, or a server of the studio's own). The field exists because Warung's spec rejected a server of its own (published names need a privacy-policy and Data safety change plus moderation; cheating becomes the studio's problem), so a recommendation that silently needs one is not adoptable as written.

### Warung Tycoon — Peringkat Juragan (baseline)
- **Source:** first-party documents (C1, our product): `warung-tycoon-game` spec `docs/superpowers/specs/2026-12-18-leaderboard-design.md`, GDD v3.94 §3.7, plan `docs/superpowers/plans/2026-12-18-leaderboard.md`. No rendered snapshot of the Peringkat screen exists yet; the baseline is the shipped design as documented. If a PlayMode snapshot of Peringkat exists by capture time (as `2026-12-15-profile-achievements-tycoon-games` used for Profil), cite it.
- **Constraint source:** the Play Games Services v2 leaderboard documentation (https://developer.android.com/games/pgs/leaderboards, `official`): what the service offers natively (daily, weekly and all-time spans, player-centred loads, tamper protection, score limits, who is visible). Recorded as a capability sheet in `platforms/warung-tycoon/notes.md`, so Q8 can mark each candidate pattern as native to PGS or not.
- **Looking for:** the same Q1 to Q6 fields, as the comparison row, plus the back-end requirement field.
- **Risks:** documented intent may differ from the live build; the repo is private, so cite paths, never secrets or IDs (the leaderboard ID and App ID are not copied).

### In-genre platforms: Royal Match · Candy Crush Saga · Toon Blast · Wordscapes · Match Masters
- **Source:** gallery/documentary (mobile-only; Chrome not connected).
- **Flows/screens:** every leaderboard-type surface the game ships (league, tournament, event board, team board, friends board, level board), its entry point, the own-position view, the results/reward screen.
- **Looking for:** Q1 to Q6 per platform, plus the back-end requirement field. Match Masters is a synchronous PvP ladder; record its board structure (Q1, Q3, Q4) but mark its transfer to an asynchronous single-player game as low in `notes.md`.
- **Risks:** help centres describe rules, not screens; wikis can be stale (log dates); limited-time events change often (record the date of each source and the event's date).

### Block Blast! (control: absence expected)
- **Source:** documentary.
- **Why kept:** it is the closest block-puzzle reference for the user's own puzzle game. A pre-plan check on 2026-12-21 found no official documentation of an in-game leaderboard (only low-quality pages and one article stating there is no official global ranking). A confirmed absence is a valid result: a top-grossing block puzzle that retains players with personal bests and no social board is evidence for the transfer section.
- **Looking for:** whether any board exists (official sources only); if none, what carries the "beat a number" job instead (personal best, score display, any adventure or event mode). Record the absence with its sources.
- **Risks:** SEO spam pages describe a fictitious leaderboard; only `official` or `shipped` sources may establish presence.

### Cross-genre anchors (added by Principal Researcher review, 2026-12-21)
These two sit outside the user's chosen genre on purpose and are labelled as anchors in every table. They are capped at the Q1, Q4, Q5 and back-end fields, a short `flow.md` (league or event loop only) and `notes.md`; no own-position or IA deep dive.

#### Duolingo Leagues
- **Source:** documentary (official help centre and Duolingo blog posts on Leagues; the web app is not used, since Chrome is not connected).
- **Why:** the most publicly documented asynchronous cohort league (weekly reset, fixed-size cohorts, tiered promotion and demotion). The litreview's Q4 and Q10 weigh cohort leagues against global boards, and Q8 needs a documented reference implementation of that option to judge its mechanics and its back-end cost for Warung.
- **Risks:** a learning app, not a game; findings transfer as mechanics only, flagged in each row.

#### AdVenture Capitalist (Hyper Hippo) event leaderboards
- **Source:** documentary (fan wiki "Goals" and event pages, Steam news and developer posts; `community` unless a developer post).
- **Why:** an idle tycoon, the genre Warung sits in, whose leaderboards are time-boxed event boards with points from goals and rank-band reward tiers, rather than an all-time global board. It is the nearest documented tycoon comparison for Warung's run-based, single-player loop. Players report bot names on its boards (Steam forum), which feeds Q6.
- **Risks:** much of the wiki describes 2018-era events; date every rule and do not present a dated rule as current.

## Success criteria
- Every platform has `references.md`, `flow.md` (system-response claims marked as documented or inferred) and `notes.md`, and every source is in `sources.md` with date. Anchors carry the capped versions described above.
- Q1 and Q4 answered for at least 4 of the 5 in-genre leaderboard platforms and both anchors. Block Blast! counts as done when presence or absence is established from `official` sources.
- A comparison table of all 9 platforms on the Q1 topology fields and the back-end requirement field, with anchors and the control labelled.
- Q8 is written as a recommendation that names, for each candidate board type it considers, the Q1 to Q6 evidence, the litreview evidence, the back-end requirement, and the validation path behind the live flag `leaderboard`.

## Contingency stop rule
If fewer than 3 of the 5 in-genre leaderboard platforms have an `official` source for Q1, check in with the user before synthesis rather than leaning on `community` sources alone.

## Principal Researcher review
**2026-12-21, Mode A. Verdict: Plan needs revision; must-fixes applied below, plan now sound.**

Strong: the research questions map onto the Goal's five scope items; Q7 is correctly deferred to the sibling litreview; the baseline is first-party (C1); the documentary method follows the accepted precedent.

Must-fixes, and how each was applied:
1. **Q8 had no feasibility dimension.** Warung's spec rejects a server of its own, so a recommended cohort league or named board could be unbuildable. Applied: a back-end requirement field for every platform, a PGS v2 capability sheet under the baseline, and Q8's method and success criterion now score each option for feasibility.
2. **`Partial` values without the gap named (Q3, Q5, Q6), and Q8 marked `Yes`.** The coverage contract requires `Partial: <what is missing>`. Applied: gaps named; Q8 moved to `Partial`, because a recommendation is producible but its effect on Warung players is not (deferred to the flag-gated rollout, litreview Q9).
3. **Success criterion could not be met as written.** A pre-plan check found no official Block Blast! leaderboard, so "Q1 and Q4 for at least 5 of 6" depended on one absence. Applied: Block Blast! reclassified as a control whose absence counts as a result; criterion rebased on the 5 in-genre leaderboard platforms; contingency stop rule added.

Should-fixes applied:
4. **No reference matched Warung's structure.** All six were in-genre puzzle titles; none is an asynchronous cohort league documented in depth or a tycoon. Applied: two capped cross-genre anchors, Duolingo Leagues and AdVenture Capitalist events, labelled as anchors, so the user's genre choice stays the primary sample.
5. Match Masters kept, with its synchronous-PvP transfer limit recorded per row.
