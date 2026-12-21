# Research: Leaderboard UI and Behaviour in Casual Mobile Puzzle Games

- **Status:** Closed
- **Type:** benchmark
- **Started:** 2026-12-21
- **Closed:** 2026-12-21
- **Researcher:** Claude (acting Senior UI/UX Designer)
- **Coverage:** Q1 answered · Q2–Q6,Q8 partial · Q7 unanswered (deferred to the sibling litreview)
- **Sibling study:** `research/2026-12-21-leaderboard-effects-on-player-engagement` (litreview; whether and for whom leaderboards change engagement and retention). The two are reported together.

## Goal
Benchmark how shipped casual mobile puzzle games structure their **leaderboards**: what is ranked, against whom (global, friends, cohort league, team), over which time frame, where the board sits in the navigation and the core loop, how a mid- or low-ranked player sees their own position, and how rewards, promotion and resets close the loop.

This is **input to a build decision**: the iteration of **Peringkat Juragan** in **Warung Tycoon** (shipped v0.2.17, 2026-12-20: one public all-time Google Play Games board, stars then lifetime Tabungan, rank labels, top 50 + around-me list, opened from the Profil card). Warung's shipped design is the baseline every platform is compared against. A general transfer section serves the user's casual block-puzzle game.

## Scope
**In scope (UX, IA and system behaviour)**
- Board topology: metric, scope, cohort size, time frame, reset cadence, tiers.
- Entry points and placement in the IA and in the session loop (pre-level, post-level, home, event hub).
- Own-position display: around-me rows, distance to next rank, promotion/demotion zones.
- Gating and opt-in (sign-in, level gates, privacy of names), and the not-ranked state.
- Reward and result loops: end-of-season results, promotion, rewards, notifications.

**Out of scope**
- Visual styling, colour, copy (Direct Design Track).
- Effect on retention and engagement (answered by the sibling litreview, not by observation).
- Competitive PvP matchmaking internals.
- Building anything (a later `/draft-prd` in `design/` owns that).

## Platforms to benchmark
- [x] **Warung Tycoon — Peringkat Juragan** (baseline, our product; first-party design docs)
- [x] **Royal Match** (Dream Games)
- [x] **Candy Crush Saga** (King)
- [x] **Toon Blast** (Peak)
- [x] **Wordscapes** (PeopleFun)
- [x] **Block Blast!** (Hungry Studio; block-puzzle reference for the user's puzzle game; control, leaderboard absence expected)
- [x] **Match Masters** (Candivore; ranked PvP puzzle)
- [x] **Duolingo Leagues** (cross-genre anchor: asynchronous weekly cohort league; capped capture)
- [x] **AdVenture Capitalist** (Hyper Hippo; cross-genre anchor: idle tycoon event leaderboards; capped capture)

## Log
- 2026-12-21 — research created (type: benchmark). Goal set from the user's request and confirmed context (Warung Tycoon first; genre: casual and mobile puzzle). Method set by the user: Chrome is not connected, so every external platform is sourced from documentary internet sources (official help centres, patch notes, store listings, wikis, reviews, gallery sites) — the same method change as `2026-12-15-profile-achievements-tycoon-games`. The user granted autonomy for every step up to publishing.
- 2026-12-21: Principal Researcher Mode A review: plan needed revision; must-fixes applied (back-end feasibility field and PGS v2 capability sheet for Q8, named gaps for Q3/Q5/Q6, Q8 moved to Partial, Block Blast! made a control with rebased success criteria and a stop rule) and two capped cross-genre anchors added (Duolingo Leagues, AdVenture Capitalist). Plan approved; user waived the approval pause.
- 2026-12-21 · Documentary capture done for all 9 platforms (Warung baseline with PGS v2 capability sheet; Royal Match, Candy Crush Saga, Toon Blast, Wordscapes, Match Masters, Block Blast! control; Duolingo Leagues and AdVenture Capitalist as cross-genre anchors). 82 sources logged in sources.md. No leaderboard screen image found for the three King/Dream/Peak games, so own-position display (Q3) is undocumented for them; King help pages were snippet-only. Next: /synth-findings.
- 2026-12-21 · Synthesis written (type: benchmark): 11 features (F1 to F11), a 9-platform comparison table, a benchmark-only Q8 option ranking (8 options plus a control arm, each tagged PGS-native or own server) and a block-puzzle transfer section. Coverage: Q1, Q4 Answered; Q2, Q3, Q5, Q6, Q8 Partial; Q7 Unanswered (deferred to the sibling litreview). Verdict: Go. Principal Researcher QA pass not yet run (dispatched separately).
- 2026-12-21 · Principal Researcher QA ran (Mode B): 0 prose rewrites (feature-heading em-dashes kept per template), 8 flags inline in SYNTHESIS.md, references.md created (L1 to L7; 4 features corroborated, F3 challenged). Verdict: ready for /review-research with the 8 flags to resolve.
- 2026-12-21 · Peer review recorded (`/review-research`): chained panel (Research Skeptic, Domain Expert, Evidence Auditor) moderated by the Principal Researcher (Mode C). Verdicts: 0 Robust, 10 Strengthen (F1 to F8, F10, F11), 1 Unsupported (F9, retired in place to `## Gaps & caveats`; its R7/C4 disclosures kept under F2 as a constraint). 50 actions applied, including all 8 Mode B QA flags resolved and their callouts removed. Coverage refreshed: Q4 Answered to Partial (end-of-period result states undocumented in-genre); Q1 Answered; Q2, Q3, Q5, Q6, Q8 Partial; Q7 Unanswered. Q8 options re-ranked (weekly board, threshold ladder and week-end result merged as option 1; rank-in-the-loop now option 2 and bound to it; per-location boards split from friends) with an evidence-strength column. references.md gains L8, L10 to L13 (L9 not issued). `platforms/duolingo-leagues/flow.md` step 5 corrected (unsupported "post-lesson" claim). Readiness: Go (confirmed). User waived the approval checkpoint; all actions applied.
- 2026-12-21 · Reported jointly with the sibling litreview in `research/2026-12-21-leaderboard-effects-on-player-engagement/LEADERBOARD-REPORT.pdf` (Q8 recommendation made jointly there). Draft for owner review.
- 2026-12-21 · research closed (`/close-research`). Principal Designer Mode P updated `research/PATTERNS.md`: extended *Time-boxed peer league / leaderboard* (F1, F2, F6, F7, F9 constraint) and added five entries (rank-independent goal track, rank feedback at score change, personal best as default comparison, board entry as a state machine, team board). F9 and the Q8 option ranking not harvested. Coverage: Q1 answered · Q2–Q6,Q8 partial · Q7 unanswered.
