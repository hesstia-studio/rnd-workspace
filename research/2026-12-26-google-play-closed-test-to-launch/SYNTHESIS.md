# Synthesis: From Closed Test to Public Launch on Google Play

- **Type:** litreview
- **Date:** 2026-12-26
- **Goal:** decide how two free Android games pass closed testing, use early access, launch publicly and grow at each step on almost no budget.
- **Evidence base:** `evidence.md` and `sources.md`. "Prior F2" refers to `2026-12-18-sea-block-puzzle-game-growth`.
- **Verdict:** Go. The path and its gates are well supported. Growth effects are not, so channels are run as trials with stop rules.

## TL;DR

1. Meeting 12 testers and 14 days is permission to apply. Real use and a record of fixes are the case for approval.
2. The order is fixed by Google: closed test, access, then open testing or production.
3. Early access is a short rehearsal among strangers with private feedback. Pre-registration is skipped by default.
4. Gates carry a minimum sample. They count new players who open the game, not installs. Below 50, percentages are not read.
5. The store page comes before channels. Channels are time-boxed trials.
6. One launch at a time, the game that passes its gate first.
7. Child-safety and registration duties are settled before strangers can install.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | Google's requirements | Partial | F1, Theme 1. Missing: whether a second app on one account needs its own test | High |
| Q2 | Approvals and refusals | Partial | F1, Theme 1. Missing: any rate or official engagement number; game approvals with full detail | Medium |
| Q3 | Finding testers, and risk | Partial | F1, Theme 1. Missing: yields by channel, Indonesian reports | Medium |
| Q4 | Keeping testers and logging feedback | Partial | F1, Theme 1. Missing: any tested method | Low to Medium |
| Q5a | How the tracks work, before and after access | Answered | F2, Theme 2 | High |
| Q5b | Effect of early access and pre-registration | Partial | F2, Theme 2. Missing: any recent small-game case with numbers | Low |
| Q6 | What small teams did, with results | Partial | F4, Theme 3. Missing: a tycoon or block-puzzle case with installs, retention and cost | Medium |
| Q7 | Free channels, Indonesia first | Partial | F4, Theme 4. Missing: measured installs per channel | Low |
| Q8 | Store page | Partial | F4, Theme 4. Missing: independent lift figures | High for rules, Low for effects |
| Q9 | Gates and sample sizes | Partial | F3, Theme 5. Missing: Indonesian day-7 data | High for arithmetic, Medium for benchmark fit |
| Q10 | Programs and events | Partial | Theme 6. Missing: any 2027 date | Medium |
| Q11 | Readiness in Indonesia | Partial | F6, Theme 6. Missing: whether test releases count (needs counsel) | High for text, Low for application |
| Q12 | Our own installs and best channel | Unanswered | Deferred by plan to tracked links and Play Console data. Carried to `## Evidence gaps for primary research` | n/a |
| Q13 | Staggered or together | Partial | F5, Theme 3. Missing: any direct comparison | Low |

## Theme 1 — The test is judged on use, not only on headcount

- 12 testers, 14 days in a row, personal accounts created after 13 November 2023. (confidence: High) [S1]
- Low engagement is a stated reason for more testing, with no number. (confidence: High) [S1]
- Developers with 19 to 34 testers were refused, games included. (confidence: Medium) [S68][S69][S70][S75][S72]
- About 30 agreed and 13 lasted in one approved case. (confidence: Medium) [S62]
- Low use is the most repeated self-diagnosis, but one app passed without daily use and others were refused with it. (confidence: Medium) [S73][S81]
- Updates during the test do not restart the count, says a volunteer expert. (confidence: Medium) [S5]
- Swaps and paid testers have mixed results and no stated approval from Google. (confidence: Medium) [S74][S75][S76][S4]

**Designer's read.** The clock measures opt-in and the reviewer reads a story. The same feedback log should serve both.

## Theme 2 — Early access comes after approval

- Open testing, pre-registration and production unlock together. (confidence: High) [S1]
- An open test is searchable and open to anyone; its feedback stays private. (confidence: High) [S2]
- Pre-registration is limited to 90 days, ends for good if missed, and hides Install for non-testers in that country. (confidence: High) [S10]
- A first release cannot be staged by percentage. (confidence: High) [S11]
- The only open-beta case with numbers is from 2018 and had poor early retention from bugs. (confidence: Low) [S22]

**Designer's read.** For these accounts early access is a choice, not a step towards approval. Its value is private feedback from strangers and a first readable retention number.

## Theme 3 — Most launches are small, and hits are outliers

- One solo puzzle app: 94 installs in week one, 85 through Google Play. (confidence: Medium; one case) [S21]
- Among 19 local daily-life games found by search, two passed 2 million installs, the middle one has about 22,000 and six are under 10,000. (confidence: High for counts, not a success rate) [S35]
- Warung Life Simulator grew from an openly recruited test. (confidence: Medium) [S30][S31]
- A solo developer relies on a catalogue of games more than on any launch. (confidence: Low) [S27]

## Theme 4 — Store page first, channels as trials

- Google names relevance, quality, feedback and editorial value as ranking factors. (confidence: High) [S51]
- Three large gameplay screenshots are the minimum for large recommendations. (confidence: High) [S52]
- No measured install effect was found for any channel for a small Indonesian game. (confidence: High that none was found)
- One hit gives under 1.5 installs per 100 views. (confidence: Low) [S56]
- Small ad tests bought installs that did not stay. (confidence: Medium per case) [S58][S59]
- Channel links can be tracked in Play Console without extra software. (confidence: High) [S54][S55]

## Theme 5 — Percentages need players

- With 50 players an observed 25% means 15 to 39%; with 500 it means 21 to 29%. (confidence: High, own arithmetic)
- Asia median day 1 is 17.5% and day 7 is 2.68%. (confidence: High for the figure, Medium for fit) [S24]
- Crash limit 1.09%, freeze limit 0.47%. (confidence: High) [S16]

## Theme 6 — Readiness and timing in Indonesia

- PP Tunas has an age-limit assessment (before a child can use the product) and a risk assessment (reported due 31 December 2026). (confidence: High for text, Low for application to tests) [S49][S50]
- PSE registration is due before users start using the system. (confidence: High for text) [S46]
- Ramadan is expected on 8 February 2027; Lebaran is 10 to 11 March. The leading rival plans a large update for 7 February. (confidence: High; Medium for the rival) [S43][S44][S30]

## Design implications

1. **F1 — The closed test is run as an evidence loop: invite, use, feedback, fix, tell.**
   - **Lever:** System Architecture & Flow Topology (the tester's 14-day path and the application are one flow).
   - **Evidence:** [S1][S68][S69][S73][S62][S63]
   - **Recommendation:** 25 to 30 acceptances, a task every two or three days that walks through every main feature, two updates tied to feedback, one dated log that fills in the form. No swaps, fake accounts or paid testers.
   - **Validation:** share of testers active on three or more days; Google's decision.
   - **Confidence:** Medium. Developers who did much of this were still refused.

2. **F2 — Path: approval, then a short early access in Indonesia, then public. Pre-registration is off by default.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** [S1][S2][S10][S11][S22][S23]
   - **Recommendation:** early access for 3 to 4 weeks (longer when the gate is not passed or the launch date is bad), then a launch limited by country, sent for review at least two weeks ahead. Use pre-registration only with an existing audience and after the open test closes in that country.
   - **Prior F2:** amends it. That study recommended pre-registration for a game with a funded creative test. Without that traffic, and with an open test running, it conflicts.
   - **Validation:** installs, day-1 return and top complaints in early access.
   - **Confidence:** High for mechanics, Low for the benefit.

3. **F3 — Each stage has a gate with a minimum sample.**
   - **Lever:** Core Interaction Paradigm (decisions follow counts of returning players, not raw percentages).
   - **Evidence:** [S24][S16] and own arithmetic.
   - **Recommendation:** 200 new players (first opens) for the public gate (46 or more return on day 1; 24 or fewer means fix), 500 for promotion (105 on day 1 and 21 on day 7), 1,000 before moving on. If the public gate is still unclear at 500, launch unless a serious bug is open (judgement).
   - **Validation:** compare with our own cohorts and reset the lines after 500 new players.
   - **Confidence:** High for the arithmetic, Medium for the benchmark.

4. **F4 — Growth starts at the store page; channels are trials with stop rules.**
   - **Lever:** Value Delivery & Time-to-Aha (what the page and clip show is what the first minutes deliver).
   - **Evidence:** [S21][S51][S52][S56][S59][S35]
   - **Recommendation:** three real gameplay screenshots first, one build-in-public channel, 2 to 3 clips a week for 6 to 8 weeks with a tracked link each, stop after about 15 posts with no rise in store visits. No paid ads before the 500-player gate. Counter-evidence: one game got only 10 Play installs in three months once ads ended [S59], so being listed does not guarantee discovery.
   - **Validation:** store visits on posting days against normal days.
   - **Confidence:** Low to Medium for the order (one case each way), Low for any channel's effect.

5. **F5 — One launch at a time, whichever game passes its gate first.**
   - **Lever:** System Architecture & Flow Topology (portfolio sequence).
   - **Evidence:** indirect [S27][S29]; the time budget of about 5 hours a week.
   - **Recommendation:** at least 4 to 6 weeks between public launches. Separate tests and logs. The first game's players hear about the second.
   - **Validation:** installs of the second game from the first game's link.
   - **Confidence:** Low. Judgement.

6. **F6 — Early access counts as public for readiness.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** [S2][S49][S50][S46][S20]
   - **Recommendation:** settle both PP Tunas assessments and PSE before strangers can install, and ask counsel or the ministry whether the closed test already counts.
   - **Validation:** a written answer from counsel or the ministry.
   - **Confidence:** High for the text, Low for how it applies.

## Refuted / weak claims

See `evidence.md`. None is used as a finding: approval by headcount alone, compulsory daily use, a clock reset by updates, numeric engagement thresholds, an unproven "Google employee" account, 70,000 launch-night downloads, 40/20/10 retention, a TikTok case built on bought views, and open testing before approval.

## Evidence gaps for primary research

- **Q12:** installs per channel for our games. Needs tracked links from the first clip.
- Whether early access helps a small game. Record installs and retention before and after the public launch.
- Whether the second game needs its own test. The Dashboard will show it.
- Whether tests count as offering a service. Needs counsel or the ministry.

## Gaps & caveats

- Desk research. No tester or developer was interviewed, and no Play Console was opened.
- Community reports are self-selected and lean towards refusals. Reddit was read through an archive.
- Several write-ups come from tester-service sellers and are labelled.
- No recent early-access case with numbers exists in the corpus.
- The benchmark covers games with 1,000 or more monthly players, all genres and both systems.
- Dates in the timeline are estimates that depend on Google's reviews.

## Peer Review

2026-12-26. Two reviewers, each holding two seats: Research Skeptic with Evidence Auditor, and Domain Expert with Principal Researcher QA. No separate moderation run was made; their fixes did not conflict in direction, and the stricter wording was used. Applied under the user's standing autonomy.

- **Skeptic and Evidence Auditor:** traced about 55 citation uses and recomputed the gate counts. Twelve fixes, among them: count first opens instead of installs, give the gate an exit when results stay unclear, remove prefilled claims from the application template, and add counter-evidence on store discovery.
- **Domain Expert and QA:** ten fixes, among them: the timeline contradicted the 3 to 4 week advice, release review time was missing, a January launch was not possible, no plan existed for very few players, and the weekly hours left out development.

**Added after this review:** the "Groups to join" section of `REPORT.md` and its four Q7 claims. The reviewers have not seen them. No finding changed.

### Strengthened findings

| Finding | Verdict | Confidence change | Action |
|---|---|---|---|
| F1 | Strengthen | Medium, unchanged | Refusal wording softened; template left blank instead of prefilled |
| F2 | Strengthen | High for mechanics, Low for benefit, unchanged | Exception for length and a two-week review buffer added |
| F3 | Strengthen | Unchanged | First opens as the count; exit at 500 players |
| F4 | Strengthen | Order Medium to Low to Medium | Counter-case and stop rules added |
| F5 | Survives as judgement | Low to Medium to Low | Labelled as judgement |
| F6 | Robust on the text | Unchanged | Application stays Low |

### External references considered

Lin, Bezemer and Hassan (2017), *Empirical Software Engineering*, on Steam early access, was seen as a search summary only and is not used as evidence (see `references.md`).

### Legend

Robust: stands as written. Strengthen: kept with changes. Unsupported: moved to Gaps & caveats (none).

## Sources table (S1..Sn)

| ID | Source | URL | Provenance | Accessed | Notes |
|---|---|---|---|---|---|
| S1 | Google Play, App testing requirements for new personal accounts | https://support.google.com/googleplay/android-developer/answer/14151465?hl=en | found | 2026-12-26 | Opened. Official |
| S2 | Google Play, Set up an open, closed or internal test | https://support.google.com/googleplay/android-developer/answer/9845334?hl=en | found | 2026-12-26 | Opened. Official |
| S3 | Android Developers Blog, Ensuring high-quality apps (20 to 12 testers) | https://android-developers.googleblog.com/2023/11/ensuring-high-quality-apps-on-google-play.html | found | 2026-12-26 | Opened. Official; updated 11 Dec 2024 |
| S4 | Google Play community guide, the 12 testers requirement | https://support.google.com/googleplay/android-developer/community-guide/255621488 | found | 2026-12-26 | Opened. Volunteer Product Expert, not policy; 26 Feb 2025 |
| S5 | Google Play community thread, updating during the test | https://support.google.com/googleplay/android-developer/thread/252708752 | found | 2026-12-26 | Opened. Volunteer Product Expert; Jan 2024, before the 20 to 12 change |
| S6 | Google Play community thread, daily use advice | https://support.google.com/googleplay/android-developer/thread/481992307 | found | 2026-12-26 | Opened. Report and volunteer reply; Dec 2026 |
| S7 | Google Play community thread, days need not be consecutive | https://support.google.com/googleplay/android-developer/thread/377030801 | found | 2026-12-26 | Opened. Volunteer Product Expert, conflicts with the daily-use advice |
| S8 | Google Play Help, try apps before release | https://support.google.com/googleplay/answer/7003180 | found | 2026-12-26 | Opened. Official |
| S9 | Google Play, release to specific countries | https://support.google.com/googleplay/android-developer/answer/7550024?hl=en | found | 2026-12-26 | Opened. Official |
| S10 | Google Play, pre-registration | https://support.google.com/googleplay/android-developer/answer/9859047?hl=en | found | 2026-12-26 | Opened. Official |
| S11 | Google Play, staged rollouts | https://support.google.com/googleplay/android-developer/answer/6346149?hl=en | found | 2026-12-26 | Opened. Official |
| S12 | Google Play, managed publishing | https://support.google.com/googleplay/android-developer/answer/9859654?hl=en | found | 2026-12-26 | Opened. Official |
| S13 | Google Play community thread, managed publishing before a first release | https://support.google.com/googleplay/android-developer/thread/479726024 | found | 2026-12-26 | Opened. One report and volunteer reply; Dec 2026 |
| S14 | Google Play policy, ratings, reviews and installs | https://support.google.com/googleplay/android-developer/answer/9898684?hl=en | found | 2026-12-26 | Opened. Official |
| S15 | Google Play In-App Reviews API | https://developer.android.com/guide/playcore/in-app-review | found | 2026-12-26 | Opened. Official |
| S16 | Android vitals | https://developer.android.com/google/play/vitals | found | 2026-12-26 | Opened. Official; 17 Dec 2026 |
| S17 | Google Play, monitor technical quality | https://support.google.com/googleplay/android-developer/answer/9844486?hl=en | found | 2026-12-26 | Opened. Official |
| S18 | Google Play, developer information shown | https://support.google.com/googleplay/android-developer/answer/13628312?hl=en | found | 2026-12-26 | Opened. Official |
| S19 | Android developer verification | https://developer.android.com/developer-verification | found | 2026-12-26 | Opened. Official |
| S20 | Google Play, target API level | https://support.google.com/googleplay/android-developer/answer/11926878?hl=en | found | 2026-12-26 | Opened. Official |
| S21 | A solo Android game launch in numbers | https://dev.to/nesimrazon/a-solo-android-game-launch-in-numbers-the-first-week-on-play-2eka | found | 2026-12-26 | Opened. First-hand; Dec 2026; one seasonal puzzle app |
| S22 | Google Play open beta, organic installs | https://gamedeveloper.com/business/google-play-open-beta-a-way-for-a-mobile-indie-to-get-thousands-of-organic-installs | found | 2026-12-26 | Opened. First-hand; Aug 2018, old |
| S23 | Pre-registration ads, US$20k spent | https://hn.algolia.com/api/v1/items/36712564 | found | 2026-12-26 | Opened. First-hand; Jul 2023; an app, not a game |
| S24 | GameAnalytics 2026 benchmarks | https://investgame.net/wp-content/uploads/2026/01/2026-01-27-2026-mobile-pc-benchmarks_compressed.pdf | found | 2026-12-26 | Opened. Analytics vendor; 2025 data, all genres, both systems |
| S25 | Mistplay, retention by genre (AppsFlyer data) | https://business.mistplay.com/resources/mobile-game-retention-benchmarks | found | 2026-12-26 | Opened. Vendor; Q3 2022 |
| S26 | Mobile soft launch guide | https://gamegrowthadvisor.com/blog/2025-12-16-mobile-soft-launch-complete-guide/ | found | 2026-12-26 | Opened. Consultant selling services |
| S27 | How to survive as an indie in mobile games | https://medium.com/@bartbonte/how-to-survive-as-an-indie-developer-in-mobile-games-bf493347e72f | found | 2026-12-26 | Opened. First-hand; Nov 2018, old |
| S28 | Is my cross-promotion profitable? (Gameloft) | https://ideas.repec.org/a/pal/jmarka/v9y2021i3d10.1057_s41270-021-00122-x.html | found | 2026-12-26 | Abstract only. Peer-reviewed; large publisher |
| S29 | Releasing three mobile games as a small team | https://medium.com/@infiniteswipelabs/lessons-learned-from-releasing-3-mobile-games-as-a-solo-small-team-indie-dev-2eb0e6e58fa6 | found | 2026-12-26 | Opened. First-hand; Jun 2025; no install figures |
| S30 | Metro TV, Warung Life Simulator founders | https://www.metrotvnews.com/play/NnjCR7ya-warung-life-simulator-gim-karya-anak-bangsa-yang-tembus-2-6-juta-unduhan | found | 2026-12-26 | Opened. Press interview; 21 Dec 2026 |
| S31 | Warung Life founder, Threads post on day 13 | https://www.threads.com/@agushermawann/post/DfuFaTGDxHC/ | found | 2026-12-26 | Opened via summariser. First-hand |
| S32 | Bloomberg Technoz, Warung Life Android status | https://www.bloombergtechnoz.com/detail-news/128591/download-game-warung-life-simulator-android-cek-link-di-sini | found | 2026-12-26 | Opened. Press; 23 Nov 2026 |
| S33 | Warung Life fan site, Android timeline | https://warunglifesimulator.com/android | found | 2026-12-26 | Opened. Unofficial fan site |
| S34 | Industry.co.id, local games in the Play top 10 | https://www.industry.co.id/read/159693/4-game-lokal-kuasai-10-besar-play-store-warung-life-naik-kilat | found | 2026-12-26 | Opened. Press; 23 Nov 2026 |
| S35 | Google Play listings of 19 local games (Warung Life shown) | https://play.google.com/store/apps/details?id=com.neopawstudio.warunglife&gl=ID | found | 2026-12-26 | Opened 26 Dec 2026. Store data; games picked by search |
| S36 | Barisan, Hidup UMR | https://barisan.co/game-hidup-umr-bertahan-5-tahun-gaji-umr/ | found | 2026-12-26 | Opened. Press; 15 Dec 2026 |
| S37 | Espos, local game developers | https://ekonomi.espos.id/tumbuh-positif-dan-kian-menjanjikan-ini-peluang-bisnis-developer-gim-lokal-1715582 | found | 2026-12-26 | Opened. Press; Aug 2023 |
| S38 | Indie Games Group Indonesia, Discord | https://discord.com/servers/indie-games-group-indonesia-930459320800399390 | found | 2026-12-26 | Opened. Community page; 26 Dec 2026 |
| S39 | Game Developer Malang | https://www.gamedevmalang.com/ | found | 2026-12-26 | Opened. Community page, undated |
| S40 | Ekraf, Gameseed 2026 finalists | https://ekraf.go.id/news/kementerian-ekraf-dan-agi-umumkan-top-6-gameseed-2026-siap-unjuk-gigi-di-igdx | found | 2026-12-26 | Opened. Official; past edition |
| S41 | Gizmologi, IGDX 2026 | https://gizmologi.id/news/igdx-2026-kumpulkan-339-studio-game/ | found | 2026-12-26 | Opened. Press; past edition |
| S42 | Google Play indie games programs | https://play.google.com/console/about/programs/indiegames/?hl=en | found | 2026-12-26 | Opened. Official |
| S43 | 2027 national holidays, State Secretariat | https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027 | found | 2026-12-26 | Opened. Official |
| S44 | Metro TV citing BRIN, Ramadan 2027 | https://www.metrotvnews.com/read/KYVC0XgP-prediksi-awal-ramadan-dan-lebaran-2027-versi-brin | found | 2026-12-26 | Opened. Press |
| S45 | Adjust, Ramadan app trends | https://investgame.net/wp-content/uploads/2026/01/2026-01-27-ramadan-app-trends-report.pdf | found | 2026-12-26 | Opened. Vendor; no Indonesia-only install figure |
| S46 | Permenkominfo 5/2020, PSE registration | https://peraturan.go.id/files/bn1376-2020.pdf | found | 2026-12-26 | Opened. Official text |
| S47 | Permenkominfo 2/2024, IGRS | https://peraturan.go.id/files/permenkominfo-no-2-tahun-2024.pdf | found | 2026-12-26 | Opened. Official text |
| S48 | Metro TV, IGRS reactivation promised | https://www.metrotvnews.com/read/k8oCQjr0-kemkomdigi-pastikan-reaktivasi-igrs-rampung-2026 | found | 2026-12-26 | Opened. Press; 9 Aug 2026 |
| S49 | Permen Komdigi 9/2026, official translation | https://jdih.komdigi.go.id/index.php/produk_hukum/unduhTerjemahan/id/1007/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B9%2Btahun%2B2026 | found | 2026-12-26 | Opened. Official translation |
| S50 | AHP, PP Tunas deadline extension | https://www.ahp.id/indonesia-extends-pp-tunas-self-assessment-deadline-as-implementation-framework-continues-to-evolve/ | found | 2026-12-26 | Opened. Law firm; 1 Oct 2026 |
| S51 | Google Play, discovery and ranking | https://support.google.com/googleplay/android-developer/answer/9958766?hl=en | found | 2026-12-26 | Opened. Official |
| S52 | Google Play, preview assets | https://support.google.com/googleplay/android-developer/answer/9866151?hl=en | found | 2026-12-26 | Opened. Official |
| S53 | Google Play, metadata policy | https://support.google.com/googleplay/android-developer/answer/9898842?hl=en | found | 2026-12-26 | Opened. Official |
| S54 | Google Play, acquisition reports | https://support.google.com/googleplay/android-developer/answer/9859173?hl=en | found | 2026-12-26 | Opened. Official |
| S55 | Google Play, custom store listings | https://support.google.com/googleplay/android-developer/answer/9867158?hl=en | found | 2026-12-26 | Opened. Official |
| S56 | GameDiscoverCo, Secret Shuffle on TikTok | https://newsletter.gamediscover.co/p/winning-at-game-discovery-on-tiktok | found | 2026-12-26 | Opened. Developer data via newsletter; Feb 2023; a hit |
| S57 | Trapster, TikTok for game developers | https://www.trapster.gg/blog/tiktok-for-game-developers | found | 2026-12-26 | Opened. Vendor; PC games |
| S58 | First Google Ads campaign as a solo developer | https://dev.to/orlalalala_0d2542b48051ed/my-first-google-ads-app-campaign-as-a-solo-dev-46-133-installs-and-most-players-quit-by-wave-3-3ab3 | found | 2026-12-26 | Opened. First-hand, possibly AI-written; Sep 2026 |
| S59 | Planet Pop, why the first game failed | https://easyticket.co.kr/en/posts/2026/%ED%94%8C%EB%9E%98%EB%8B%9B%ED%8C%9D-%EB%B0%94%EC%9D%B4%EB%B8%8C%EC%BD%94%EB%94%A9-%EA%B2%8C%EC%9E%84-%EC%A0%9C%EC%9E%91%EA%B8%B0-%EC%B6%9C%EC%8B%9C-%EC%8B%A4%ED%8C%A8/ | found | 2026-12-26 | Opened. First-hand; Nov 2026 |
| S60 | GetAppNiche, installs per rating | https://getappniche.com/downloads-per-rating-study-2026 | found | 2026-12-26 | Opened. Vendor; apps with 100+ ratings only |
| S61 | MAF, game listing conversion | https://maf.ad/en/blog/mobile-game-conversion-rates/ | found | 2026-12-26 | Opened. Vendor; no sample size |
| S62 | r/androiddev, about 30 agreed and 13 stayed | https://www.reddit.com/r/androiddev/comments/1tsd1i9/what_is_the_best_way_to_find_reliable_testers_for/op3b0l8/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jun 2026 |
| S63 | r/androiddev, approved on the first try | https://www.reddit.com/r/androiddev/comments/1rzgdb6/after_14_days_of_closed_testing_the_iron_oracle/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Mar 2026 |
| S64 | r/androiddev, approved on the third try | https://www.reddit.com/r/androiddev/comments/1qorw5d/first_time_launching_an_android_app_my_experience/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jan 2026 |
| S65 | r/AndroidClosedTesting, 41 days in total | https://www.reddit.com/r/AndroidClosedTesting/comments/1x469uk/phrase_metronome_apps_on_google_play/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Oct 2026 |
| S66 | r/androiddev, 36 days, release review 10.5 days | https://www.reddit.com/r/androiddev/comments/1wvqe3u/after_36_days_of_closed_testing_and_10_days_in/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Oct 2026 |
| S67 | r/androiddev, extra form found in spam | https://www.reddit.com/r/androiddev/comments/1qhr1bs/q_why_is_google_play_stores_app_review_process_so/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jan 2026 |
| S68 | r/androiddev, about six refusals with 19 testers | https://www.reddit.com/r/androiddev/comments/1oroot5/reasons_why_my_app_keeps_getting_rejected_play/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Nov 2025, follow-up Jul 2026 |
| S69 | r/androiddev, 30+ testers refused twice | https://www.reddit.com/r/androiddev/comments/1kahbkg/app_refused_for_prod_second_time_after_completing/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Apr 2025 |
| S70 | r/androiddev, 31 testers refused twice | https://www.reddit.com/r/androiddev/comments/1ma159m/i_cannot_do_this_my_app_got_again_denied/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jul 2025 |
| S71 | r/androiddev, 15 friends refused | https://www.reddit.com/r/androiddev/comments/1ro9586/rejected_production_access_for_my_application/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Mar 2026 |
| S72 | r/AndroidClosedTesting, clicker game refused | https://www.reddit.com/r/AndroidClosedTesting/comments/1ukfihs/please_help_me_pass_the_14day_google_play_review/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jul 2026 |
| S73 | r/AndroidClosedTesting, 30 in the group, a handful active | https://www.reddit.com/r/AndroidClosedTesting/comments/1ur34ba/please_join_tester_app_12_testers_at_least_14/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jul 2026 |
| S74 | r/AndroidClosedTesting, 12 opted in and 2 installed | https://www.reddit.com/r/AndroidClosedTesting/comments/1vf1tbf/testers_needed_day_5_of_14_i_need_10_more_real/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Aug 2026 |
| S75 | r/androiddev, 34 paid and Reddit testers refused | https://www.reddit.com/r/androiddev/comments/1f7260m/production_approval_problem/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Sep 2024, 20-tester period |
| S76 | App Inventor forum, paid testers approved | https://community.appinventor.mit.edu/t/100767/82 | found | 2026-12-26 | Opened. First-hand; Nov 2024, 20-tester period |
| S77 | Hacker News, testers from the topic's own community | https://news.ycombinator.com/item?id=47447140 | found | 2026-12-26 | Opened. First-hand; about 2024, 20-tester period |
| S78 | r/androiddev moderator on shared testers | https://www.reddit.com/r/androiddev/comments/1q7n7qu/got_rejected_again_after_14day_closed_testing_on/nyyq5ov/ | found | 2026-12-26 | Read via a public archive. Second-hand, unproven; Jan 2026 |
| S79 | r/gamedev, account closed after access was granted | https://www.reddit.com/r/gamedev/comments/1l5s8nj/need_advice_on_publishing_roadblock/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jun 2025; one side only |
| S80 | r/androiddev, playing daily for a week fixed a refusal | https://www.reddit.com/r/androiddev/comments/1q7n7qu/got_rejected_again_after_14day_closed_testing_on/o0mnta9/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Jan 2026 |
| S81 | r/androiddev, approved without daily use | https://www.reddit.com/r/androiddev/comments/1kahbkg/app_refused_for_prod_second_time_after_completing/obo71jm/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Mar 2026 |
| S82 | r/androiddev, 12th tester joined on day 10 | https://www.reddit.com/r/androiddev/comments/1k7a3ct/google_should_rethink_about_their_closed_testing/ | found | 2026-12-26 | Read via a public archive. First-hand developer report; Apr 2025 |
| S83 | TestFlock, questions on the access form | https://jointestflock.com/blog/google-play-production-access-questions-sample-answers | found | 2026-12-26 | Opened. Tester-service seller; Jul 2026 |
| S84 | GameDevID, Discord | https://discord.gg/4Bnh5eh4Jv | found | 2026-12-26 | Invite opened 26 Dec 2026; member count from Discord. Channel rules not visible without joining |
| S85 | Selasar Game Design, Discord | https://discord.gg/84yDbnS5nn | found | 2026-12-26 | Invite opened 26 Dec 2026; member count from Discord. Channel rules not visible without joining |
| S86 | Game Developer Malang, Discord | https://discord.gg/p2pBQzsTTD | found | 2026-12-26 | Invite opened 26 Dec 2026; member count from Discord. Channel rules not visible without joining |
| S87 | GameLan Yogyakarta, links page | https://linktr.ee/GameLanJogja | found | 2026-12-26 | Opened. Its Discord invite was checked the same day |
| S88 | GameDev Jakarta, links page | https://gamedevjakarta.carrd.co/ | found | 2026-12-26 | Opened. Its Discord invite was checked the same day |
| S89 | Indie Games Group Indonesia, Discord invite | https://discord.gg/Tsubwfyta8 | found | 2026-12-26 | Invite opened 26 Dec 2026; member count from Discord. Channel rules not visible without joining |
| S90 | List of Indonesian game developer communities | https://ardisaz.com/2024/07/20/daftar-asosiasi-organisasi-dan-komunitas-pengembang-game-di-indonesia/ | found | 2026-12-26 | Opened. One author; Jul 2024 |
| S91 | NeoPaw Studio, Discord | https://discord.gg/neopawstudio | found | 2026-12-26 | Invite opened 26 Dec 2026; member count from Discord. Channel rules not visible without joining |
| S92 | Block Blast, Discord | https://discord.gg/blockblast | found | 2026-12-26 | Invite opened 26 Dec 2026; member count from Discord. Channel rules not visible without joining |
| S93 | Kuliner Jogja Istimewa, Facebook page | https://www.facebook.com/kulinerjogya/ | found | 2026-12-26 | Not opened: Facebook refused. Size from a search result |
| S94 | OneUp, subreddits for indie games | https://oneup.today/blog/best-subreddits-to-promote-your-indie-game | found | 2026-12-26 | Opened. Vendor blog; second-hand for Reddit rules |
| S95 | PixelPicked, finding playtesters | https://pixelpicked.com/blogs/how-to-find-playtesters-for-your-mobile-game | found | 2026-12-26 | Opened. Vendor blog; second-hand for Reddit rules |
