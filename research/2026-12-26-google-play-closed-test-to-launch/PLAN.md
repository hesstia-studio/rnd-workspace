# Research Plan: From Closed Test to Public Launch on Google Play

- **Status:** Approved (Principal Researcher fixes applied; user gave full autonomy on 2026-12-26)
- **Type:** litreview
- **Goal it serves:** decide how two free Android games pass closed testing, use early access, launch publicly and grow at each step, on almost no budget.

## What we already know (reused, not re-gathered)
From `2026-12-18-sea-block-puzzle-game-growth` (F1, F2, Themes 5 to 8), confidence labels carried over:
- Pre-registration, store listing experiments and custom listings: mechanics known (Med), no measured lift found.
- Android puzzle install cost in Indonesia about US$0.26 (Low; one vendor). Paid acquisition pays back slowly (Low).
- TikTok, YouTube, Facebook and Instagram all reach large Indonesian audiences (Med). Nano-creator video Rp 400k to 2M (Low; not games).
- In-app review rules: ask after enough experience, no pre-question, no reward (Med).
- Not found there: any organic launch case for a block puzzle; any SEA creator effect on installs.

## Design constraints assumed
- Two free Android games by very small Indonesian teams; new personal developer accounts assumed (the 12-tester rule applies to them); audience 13 and over; close to zero marketing budget; roughly 5 hours a week.
- Project Kiosk: a run-based tycoon with local humour. Project Grid: a calm block puzzle with a local street-food theme, no timers and no pressure.

## Research questions
| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | What exactly does Google require today (12 testers, 14 days, the exact account type and creation date covered, per app or per account, what resets the clock, the application form, review time)? | A1: Google's own pages | Yes |
| Q2 | What do developers report about approval, rejection and "more testing required", and what did they change? | A2: Reddit, Google's community forum, blogs, Stack Overflow | Partial: self-selected reports, no approval rate |
| Q3 | How do developers find testers, and which ways (friends, communities, tester swaps, paid services) work or risk breaking policy? | A2, A3 | Partial: anecdotes plus policy text |
| Q4 | How do teams keep testers active for 14 days and turn feedback into evidence for Google? | A3 | Partial |
| Q5a | How do open testing (early access), pre-registration, staged rollout and managed publishing work now, and which are available **before** production access is granted and which only after? | A4: Google's pages | Yes |
| Q5b | What effect do early access and pre-registration have on a small game's launch, good or bad? | A4, A5: developer reports | Partial |
| Q6 | What have small or solo teams done between test and launch, and with what results, including failures? | A5: postmortems 2023 to 2026 | Partial: survivorship |
| Q7 | Which free channels bring installs for small mobile games, Indonesia first (short video, communities, creators, press, events)? | A6 | Partial: reach known, install effect rarely measured |
| Q8 | What makes a store page convert for a small game (icon, screenshots, title, localisation, ratings)? | A7 | Partial |
| Q9 | Which quality and retention numbers should gate each step (Android vitals, D1, D7, rating)? Which signals can be read with 12 to 50 testers, and how many installs does each number need? | A8: Google thresholds, benchmarks, own arithmetic | Partial: benchmarks are not targets |
| Q10 | Which programs, funds, festivals or featuring routes are open to Indonesian indies in 2026 to 2027? | A9: official pages | Partial: dates change |
| Q11 | What must be ready before public launch in Indonesia (registration, rating, child safety, developer identity display), and does open testing already count as public? | A10: official texts; reuse the monetization study's F5 | Partial: needs counsel |
| Q12 | How many installs will **our** games get, and which channel works best for them? | None in this study | No: deferred to tracked links and Play Console data at launch |
| Q13 | With about 5 hours a week, should the two games launch staggered or together, and can they share testers, audience and lessons? | A1, A3, A5, plus reasoning from the constraints | Partial: judgement |

**Decision-critical:** Q1, Q2, Q3, Q5a, Q7, Q9, Q13. **Search order:** Q1, Q2 and Q5a first, because Project Kiosk is about two weeks into its test. Q8 and Q10 stop at official pages plus a few sources each.

## Provided corpus
- Private launch notes of both games. Used to avoid repeating work, never cited, never quoted.

## Search angles
- **A1 Policy:** support.google.com/googleplay/android-developer (testing requirements, tracks, production access, deceptive behaviour, ratings and reviews), Android Developers Blog.
- **A2 Community reports:** r/androiddev, r/gamedev, r/AndroidClosedTesting, Google Play Developer Community, Indie Hackers, Medium, dev.to, YouTube write-ups. Search approvals and rejections separately.
- **A3 Testers:** recruitment, retention, feedback logs, tester-swap apps, paid services and what policy says about them.
- **A4 Tracks:** open testing, early access visibility, private feedback, pre-registration, staged rollout.
- **A5 Postmortems:** solo and small-team Android launches with numbers, tycoon and puzzle first, failures included.
- **A6 Indonesia:** TikTok, communities (IGGI, AGI, Kaskus, Facebook groups), local creators and media, local indie cases.
- **A7 Store page:** official guidance first, then store-optimisation vendors labelled as vendors.
- **A8 Gates:** Android vitals thresholds, retention benchmarks.
- **A9 Programs:** Google Play programs, Indonesian government and industry programs, festivals.
- **A10 Launch readiness:** PSE, IGRS, PP Tunas, developer verification, address display.

## Inclusion criteria
- Policy claims only from Google's or a government's own page, opened and dated. A secondary source can point to it, never replace it.
- Community reports: opened, dated, first-hand, from 2023 or later. Label as anecdotes. Never turn them into rates. Record whether each predates the change from 20 to 12 testers; older reports cannot support claims about the current rule.
- Sellers of tester services, store optimisation or ads are labelled as sellers and never settle a question alone.
- Results need a number and its context. Steam and iOS cases are proxies.

## Success criteria (what "done" looks like)
- Every policy step in the action plan cites an official page.
- Q2 and Q3 hold both successful and failed reports.
- Each growth action states its evidence strength, effort and the number that tells us to stop.
- A week-by-week plan for each game keyed to triggers (test day 14, access granted), with estimated dates.
- Every gate states its minimum sample; below it, use crashes, observed play and feedback.
- Step 0 of the action plan is a Play Console check, with a path for each outcome.
- Every Q# has a coverage row.

## Principal Researcher review
2026-12-26, Mode A. Verdict: **plan needs revision** (4 must-fixes), no second review needed once applied. All 4 must-fixes and 5 should-fixes are applied above: Q13 added, Q5 split, sample sizes added to Q9, account check added as Step 0, dates aligned to 2023, community reports date-tagged, search order and stop rule set.
