# R&D Board

A single view of everything in this workspace — the **active** studies, all
**closed / archived** ones, and every **design project**. This is the human-readable
board; `/research-board` renders it to the terminal and refreshes it as studies open
and close and projects are created. The source of truth is each study's own
`README.md` (`Type`, `Started`, `Closed`, `Status`) plus the active registry
`.claude/.active-research` (one active study per line), and each project's own
`README.md` (`Status`, `Started`, `Informed by`, `Design system`). The design half has
no registry by design — see `.claude/references/design-projects.md`.

_Last updated: 2027-01-02_

## Active

The currently active studies (several may run in parallel — one line per study in
`.claude/.active-research`; each terminal focuses on one via `/focus-research`).

| Research | Type | Started | Status |
|---|---|---|---|
| [Mobile Racing Games, and Which of Three Ideas to Build Next ("Project Turbo")](research/2026-12-29-mobile-racing-game-market/) | litreview | 2026-12-29 | Active: report delivered. Racing: Stop. Pick: sort puzzle |

## Closed &amp; archived

Past studies, most recent first.

| Research | Type | Started | Closed | Status |
|---|---|---|---|---|
| [A Second Android Game in 28 Days ("Project Sprint")](research/2027-01-02-second-android-game-28-days/) | litreview | 2027-01-02 | 2027-01-02 | Closed — Q1–Q7 partial · Q8 unanswered · Close call; sort puzzle as a small, capped test |
| [Sort Puzzle Games, a Deep Dive ("Project Next")](research/2026-12-29-sort-puzzle-deep-dive/) | litreview | 2026-12-29 | 2026-12-29 | Closed — Q1–Q8 partial · Q9 unanswered · New material on tube sort first; shop orders: Reposition |
| [Which Genre for Our Next Mobile Game ("Project Next")](research/2026-12-29-next-mobile-game-genre/) | litreview | 2026-12-29 | 2026-12-29 | Closed — Q1,Q2,Q3a,Q3b,Q4–Q7 partial · Q8 unanswered · Reposition |
| [Steam Market for Single-Player Card RPGs ("Project Duel")](research/2026-12-27-steam-card-rpg-market/) | litreview | 2026-12-27 | 2026-12-27 | Closed — Q3a answered · Q1,Q2,Q3b,Q4a,Q4b,Q5–Q8 partial · Q9 unanswered · Reposition |
| [From Closed Test to Public Launch on Google Play](research/2026-12-26-google-play-closed-test-to-launch/) | litreview | 2026-12-26 | 2026-12-26 | Closed — Q5a answered · Q1–Q4,Q5b,Q6–Q11,Q13 partial · Q12 unanswered · Go |
| [Monetization for an Indonesian Tycoon Game (Android)](research/2026-12-26-tycoon-game-monetization-indonesia/) | litreview | 2026-12-26 | 2026-12-26 | Closed — Q1–Q9,Q11 partial · Q10,Q12 unanswered · Go |
| [Leaderboard Effects on Player Engagement and Retention](research/2026-12-21-leaderboard-effects-on-player-engagement/) | litreview | 2026-12-21 | 2026-12-21 | Closed — Q1–Q8,Q10–Q12 partial · Q9 unanswered · Go (Low to Med) |
| [Leaderboard UI and Behaviour in Casual Mobile Puzzle Games](research/2026-12-21-leaderboard-ui-casual-puzzle-games/) | benchmark | 2026-12-21 | 2026-12-21 | Closed — Q1 answered · Q2–Q6,Q8 partial · Q7 unanswered · Go |
| [SEA Puzzle Mobile Game Player Profile](research/2026-12-19-sea-puzzle-mobile-game-player-profile/) | litreview | 2026-12-19 | 2026-12-19 | Closed — Q1–Q8 partial · Q9,Q10 unanswered · Go (D1); No-Go (D2, D3, D4) |
| [SEA Block-Puzzle Game Growth — Market Trajectory and Player Acquisition](research/2026-12-18-sea-block-puzzle-game-growth/) | litreview | 2026-12-18 | 2026-12-19 | Closed — Q2–Q9,Q11 partial · Q1,Q12 unanswered · Q10 withdrawn · Go (D2); No-Go (D1) |
| [SEA Casual Block-Puzzle Games — Market and Design](research/2026-12-15-sea-casual-block-puzzle-games/) | litreview | 2026-12-15 | 2026-12-16 | Closed — Q1–Q11 partial · Q12 unanswered |
| [Indonesian Casual Mobile Gamer Usage Behavior](research/2026-12-15-indonesia-casual-mobile-gamer-behavior/) | litreview | 2026-12-15 | 2026-12-15 | Closed — Q1–Q10 partial · Q11 unanswered |
| [Profile & Achievements in Tycoon Games](research/2026-12-15-profile-achievements-tycoon-games/) | benchmark | 2026-12-15 | 2026-12-15 | Closed — Q1–Q6 partial · Q7,Q8 unanswered |
| [Post-Signup Handoff to the First-Run Learning Home](research/2026-07-28-post-signup-handoff-first-run-home/) | benchmark | 2026-07-28 | 2026-08-07 | Closed — Q2,Q3,Q5 answered · Q1,Q4 partial · Q6 unanswered |
| [Learning Home Layout & Information Architecture](research/2026-07-29-learning-home-layout-and-ia/) | benchmark | 2026-07-29 | 2026-07-30 | Closed — Q1,Q5 answered · Q2,Q3,Q4 partial · Q6 withdrawn |
| [Onboarding Strategy & Patterns](research/2026-07-20-unified-onboarding-synthesis-and-patterns/) | litreview | 2026-07-20 | 2026-07-24 | Closed |
| [Meaningful Youth Onboarding & the Aha Moment (solve.education)](research/2026-07-17-youth-onboarding-aha-moment/) | benchmark | 2026-07-17 | 2026-07-18 | Closed |
| [Certificate of Completion vs Badges as Gamification for Teacher EdTech (Indonesia)](research/2026-07-17-certificate-vs-badge-gamification/) | benchmark _(literature review + light platform benchmark)_ | 2026-07-17 | 2026-07-17 | Closed |
| [AI-Literacy Upskilling for Indonesian Teachers](research/2026-07-14-ai-literacy-upskilling-indonesian-teachers/) | benchmark | 2026-07-14 | 2026-07-17 | Closed |
| [Indonesian Teacher EdTech Onboarding & Activation Literature](research/2026-07-16-indonesian-teacher-onboarding-literature/) | benchmark | 2026-07-16 | 2026-07-17 | Closed |
| [Onboarding & Activation in Education Apps](research/2026-07-13-onboarding-activation-education-apps/) | benchmark | 2026-07-13 | 2026-07-13 | Closed |
| [Benchmark Synthesis For The Learn-To-Hire Loop](research/2026-07-09-benchmark-synthesis-learn-to-hire-loop/) | benchmark | 2026-07-09 | 2026-07-09 | Closed |
| [Learning loop, engagement loop &amp; measuring real upskilling](research/2026-07-06-benchmark-learning-effectiveness-loops/) | benchmark | 2026-07-06 | 2026-07-06 | Closed |
| [Benchmark DataCamp — 3 most valuable learning-experience features](research/2026-07-03-datacamp-learning-experience/) | benchmark | 2026-07-03 | 2026-07-03 | Closed |
| [Benchmark Busuu — 3 most valuable learning-experience features](research/2026-07-03-busuu-learning-experience/) | benchmark | 2026-07-03 | 2026-07-03 | Closed |
| [Briliant — early benchmark notes](research/2026-07-02-briliant/) | benchmark | 2026-07-02 | — | Archived (notes only) |

## Design projects

The MAKE half — long-lived projects, not dated studies. Status lives in each project's
own `README.md`; start one with `/new-design <name>`.

| Project | Status | Started | Informed by | Design system | PRD | Prototype |
|---|---|---|---|---|---|---|
| [Project Next: Tea Café Sort](design/project-next-tea-cafe/) | Active | 2026-12-29 | [sort-puzzle-deep-dive](research/2026-12-29-sort-puzzle-deep-dive/) | independent _(game prototype)_ | — | ✓ |
| [Learner Acquisition &amp; Onboarding](design/onboarding-solve-edu/) | Shipped | 2026-07-21 | [unified-onboarding-synthesis-and-patterns](research/2026-07-20-unified-onboarding-synthesis-and-patterns/) | independent _(settled 2026-07-28; will not migrate)_ | ✓ | ✓ |
