# Research Plan: Leaderboard Effects on Player Engagement and Retention

- **Status:** Approved (Principal Researcher Mode A, 2026-12-21; user waived the approval pause)
- **Type:** litreview
- **Goal it serves:** whether, for whom and under which design conditions leaderboards change engagement and retention, to decide how Warung Tycoon's Peringkat Juragan should evolve (and what transfers to the user's casual puzzle game).

## Decision this informs
Peringkat Juragan today: one public, all-time, global Play Games board; metric = total stars then lifetime Tabungan; labels #1–#3, Top 10/100/1000, none below; top 50 + around-me list; opened from the Profil card; invisible unless signed in to Play Games and sharing publicly. The design levers under decision are **scope** (global vs relative/near-peer vs cohort league vs friends vs team), **time frame** (all-time vs time-boxed with reset), **metric** (cumulative wealth vs skill/run-based vs effort), **entry** (opt-in, gating), and **feedback loop** (where rank change reaches the player in the session).

**Build constraint (from the shipped spec, `warung-tycoon-game/docs/superpowers/specs/2026-12-18-leaderboard-design.md`):** the board runs on Google Play Games Services, which the spec records as offering daily, weekly and all-time boards with tamper protection. An own-server board (Approach B) was rejected for privacy (publishing Juragan names needs a policy, Data safety and moderation change), cheating and cost. Every recommendation under Q10 is therefore tagged **PGS-native** (buildable on the current stack) or **needs own backend** (reopens the Approach B decision), so the evidence never arrives as a recommendation the build cannot take.

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | Do leaderboards change engagement (play frequency, time, effort, task performance) in games and gamified apps, and by how much? | Meta-analyses and controlled studies (Angle 1) | Yes |
| Q2 | Do leaderboards change retention (return rate, churn, D1/D7/D30) and over what horizon do effects persist or decay (novelty effect)? | Longitudinal and field studies; industry case evidence, labelled (Angles 1, 4) | Partial — few peer-reviewed retention measures; industry evidence is self-reported |
| Q3 | For whom: which players benefit and which are harmed (rank position, skill, prior performance, competitiveness / achiever orientation, gender, age)? | Moderator analyses, studies of bottom-ranked players (Angle 2) | Yes |
| Q4 | Which board designs moderate the effect: global vs relative/near-peer vs friends vs cohort league; all-time vs time-boxed; tiers and promotion/demotion; cohort size; absolute rank vs percentile labels? | Comparative studies, design experiments (Angle 3); industry evidence for leagues, labelled (Angle 4) | Partial — global vs relative, cohort size and time frame have controlled studies; tiered leagues with promotion/demotion are expected to rest mostly on industry evidence, capped at Med |
| Q5 | What mechanism explains the effect (social comparison direction, goal setting and goal gradient, competence and relatedness in SDT), and when do leaderboards undermine intrinsic motivation? | Theory papers + experiments testing mechanism (Angle 2) | Yes |
| Q6 | Do team / cooperative boards and collectivist cultural context (Indonesia, SEA) change the picture? | Cross-cultural and team-competition studies (Angle 5) | Partial — Indonesian leaderboard studies are expected to be scarce; cultural claims may stay inferential |
| Q7 | How do unreachable or implausible top scores (cheaters, whales, veterans with long head starts) affect motivation of new and mid players? | Studies on goal distance, cumulative vs resetting boards, integrity (Angles 3, 4) | Partial — goal-distance and social-comparison evidence is expected; direct studies of cheater or head-start effects on leaderboard motivation are expected to be scarce, so the answer may be inferred from Q5 mechanism evidence and labelled as inference |
| Q8 | What evidence exists for asynchronous leaderboards in single-player, offline-first or casual mobile games specifically (puzzle, tycoon, idle)? | Industry talks/blogs on leagues and events in casual games (Angle 4) | Partial — mostly industry evidence |
| Q9 | What would Peringkat Juragan's effect on Warung's own retention be? | — | No — deferred to an A/B test or a staged rollout with the live flag `leaderboard` (Warung has a kill switch and run summaries) |
| Q10 | **(added by the user 2026-12-21)** Which leaderboard type fits Warung Tycoon, with which mechanics and which UI/UX flow? | Design implications from Q1–Q8, Q11 and Q12, combined with the sibling benchmark's patterns (its Q1–Q6, Q8); each implication tagged PGS-native or needs own backend | Partial — the literature grounds the type and mechanics; the UI/UX flow rests on the sibling benchmark, and only flow topology (where rank reaches the player in the session loop) is in scope, not screen styling. Fit to Warung is a recommendation, not a validated result: validation deferred to the Q9 rollout or A/B test |
| Q11 | **(added at plan review 2026-12-21)** Does the ranked metric change the effect: cumulative lifetime totals vs per-period or per-run performance vs effort or improvement measures? | Comparative studies and goal-setting experiments (Angle 3); industry evidence on event-point and season-score designs, labelled (Angle 4) | Partial — direct comparisons of leaderboard metrics are expected to be few; part of the answer may be inferred from goal-setting and Q7 goal-distance evidence and labelled as inference |
| Q12 | **(added at plan review 2026-12-21)** Do visibility and feedback placement change the effect: opt-in vs default participation, public vs anonymous or private display, and rank change shown in the session loop vs on a separate screen? | Studies of anonymity, public recognition and feedback timing in gamification (Angles 2, 3) | Partial — anonymity and public-display studies exist in gamified learning; evidence on where in-session rank feedback is placed is expected to come from industry sources and the sibling benchmark (its Q2, Q5) |

Q# IDs are stable: never renumbered or reused; a dropped question becomes a `Withdrawn` row.

## Provided corpus
- None yet; all sources to be found. Prior verified claims reused from the three studies named in the README; each reused claim keeps its original source and is re-logged in `sources.md` as an `S#` so the synthesis can cite it.

## Search angles
1. **Effect size:** meta-analyses of gamification elements separating leaderboards (e.g. Sailer & Homner 2020; Bai, Hew & Huang 2020; Zeng et al. 2024; Koivisto & Hamari 2019 review), plus controlled leaderboard experiments (Landers, Mekler et al., Ortiz-Rojas, Hanus & Fox).
2. **Who benefits / harm:** bottom-rank demotivation, upward vs downward comparison (Festinger; Garcia, Tor & Schiff on proximity to a standard / N-effect), achiever vs non-achiever, gender differences in competition; anonymity and public recognition effects (for Q12).
3. **Design moderators:** relative vs absolute leaderboards, near-peer windows, cohort size (N-effect), time-boxed resets, tiered leagues (e.g. Duolingo leagues research or talks), "around-me" displays, percentile vs rank; ranked metric type (cumulative vs period vs improvement, for Q11).
4. **Industry and casual games:** GDC talks and postmortems on leagues, weekly tournaments, team events in casual / puzzle / idle games (King, Dream Games, Peak, Duolingo, Supercell); Deconstructor of Fun, GameRefinery and Game Developer analyses; retention claims are labelled `industry`.
5. **Culture and teams:** team leaderboards vs individual; collectivism (Hofstede IDV for Indonesia), Asian player competitiveness studies. National culture scores describe country averages, not individual players: any claim built on them is labelled inferential and never stated as a fact about Indonesian players.

## Inclusion criteria
- Peer-reviewed (CHI, CHI PLAY, CSCW, Computers in Human Behavior, IJHCS, Computers & Education, Psych journals) or established meta-analyses: eligible for High/Med confidence.
- Industry talks, studio blogs, analytics vendors: eligible, labelled `industry`, capped at Med unless independently corroborated; numbers they report are cited as reported, not as established.
- Popular press / content-farm listicles: discovery only, never cited as support.
- 2008–2026; foundational theory older allowed. Education-context evidence allowed but flagged when transferred to games.

## Risks
- **Paywalled papers:** use free abstracts, author preprints and open-access versions only; never pay. A claim verified only from an abstract is capped at Med.
- **Transfer gap:** most controlled leaderboard studies are in classrooms or lab tasks with short exposure. Each finding records its context (education, lab, game) so the synthesis does not present a classroom effect as a casual-game effect.
- **Industry survivorship and self-report:** studio talks report designs that worked. Labelled `industry` and capped as above.
- **Novelty confound:** short studies may measure novelty, not a lasting effect. Study duration is recorded with each Q1/Q2 claim.

## Success criteria
- Q1, Q3, Q4, Q5 each backed by ≥2 independent verified sources.
- Every Partial/No question carries a reason and a destination.
- Every Q1/Q2 claim records its context (education, lab, game) and study duration.
- Q10 answered as design implications that each cite the evidence they rest on, name the lever they move (scope, time frame, metric, entry, feedback loop), carry a PGS-native / needs own backend tag, and name how to validate them.
- The synthesis carries a short transfer section stating which findings apply to a casual puzzle game and which depend on Warung's tycoon structure.

## Principal Researcher review

**2026-12-21, Mode A. Verdict: Plan needed revision; must-fixes applied below, plan approved.**

Strong: the decision is named with its five levers; Q9 is deferred with a concrete destination; inclusion criteria cap industry evidence; search angles name real, checkable literature.

Must-fixes (all applied):
1. **Q10 marked `Yes` but cannot be fully answered by a literature review.** The UI/UX flow part rests on the sibling benchmark, and fit to Warung is unvalidated. Applied: Q10 set to `Partial` with the gap and the validation destination (Q9); UI/UX limited to flow topology, per the structural mandate.
2. **Two of the five decision levers had no question.** Metric (cumulative vs per-run) and entry/feedback loop (opt-in, public visibility, in-session rank feedback) were unasked, so the synthesis could not judge them. Applied: added Q11 (metric) and Q12 (visibility and feedback placement), both `Partial` with gaps named; search angles 2 and 3 extended.
3. **Q7 marked `Partial` with no gap named** (coverage contract, Vocabulary 1). Applied: gap and fallback (labelled inference from Q5) stated.
4. **Q10 ignored the build constraint.** The shipped spec ties the board to Play Games Services and rejects an own backend. Applied: constraint paragraph added; every Q10 implication must carry a PGS-native / needs own backend tag (also in success criteria).

Should-fixes:
- Applied: Q4 downgraded to `Partial` (tiered leagues expected to rest on industry evidence); `## Risks` section added (paywalls, classroom-to-game transfer, survivorship, novelty); Hofstede caution in angle 5; reused prior claims re-logged as `S#`; transfer section for the puzzle game added to success criteria.
- Declined: splitting Q4 into separate questions per lever. The `Partial` note names which sub-levers are weak, which is enough for the coverage table.
- Not resolvable here: the README `## Corpus & questions` line still reads "Q1–Q9"; this review may only append to the README log. Update it to "Q1–Q12" at the next README edit.

> Next: `/gather-evidence`.
