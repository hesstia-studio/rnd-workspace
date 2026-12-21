# Leaderboards in Casual Games: What They Do to Players, and What Warung Tycoon Should Ship

<p class="meta">Combined report of two studies, 2026-12-21 · Researcher: Claude (acting Senior UI/UX Designer) · Status: <b>draft for owner review, not yet published</b><br>
Literature review: <code>research/2026-12-21-leaderboard-effects-on-player-engagement</code> (80 sources, 129 verified claims, peer-reviewed)<br>
Benchmark: <code>research/2026-12-21-leaderboard-ui-casual-puzzle-games</code> (9 platforms, 82 sources, documentary, peer-reviewed)</p>

<div class="callout">
<b>The short answer</b><br>
1. <b>Do leaderboards make players engage or retain more?</b> They raise <i>how much</i> people play, modestly (the only leaderboard-isolated meta-analysis finds SMD 0.27, in education). No peer-reviewed study measures D7/D30 retention caused by a leaderboard, and the one game study found <i>no</i> benefit over no board. A leaderboard is not a retention feature by default; its design decides the effect.<br>
2. <b>How do they work?</b> Through comparison with <i>near</i> others and an implicit goal. Motivation falls as the field grows (10 rivals beat 100) and as the next target moves out of reach. Low-ranked players try harder only when the next rank is reachable; far from it, rank feedback can lower effort.<br>
3. <b>What should Warung Tycoon do?</b> Peringkat Juragan today sits at the unfavourable end of every lever: the largest field (all public players), the longest horizon (all-time, never resets) and a metric that grows with tenure (lifetime Tabungan). Keep it as the Juragan record, and add a <b>weekly board with a reachable target ladder, shown at the end of each Night</b>. All of it is buildable on Play Games Services with client logic, no server. Test it against a no-board arm before calling it a win.
</div>

## 1. Recommendation for Warung Tycoon

### 1.1 Which leaderboard type

**Recommended type: a weekly "season" board with a goal ladder, layered over the existing all-time board.** In the genre's vocabulary it is a resetting period board with a milestone track, the shape almost all top casual puzzle games run beside their events (literature S60, industry; benchmark F1, F5). It is not a cohort league yet: true small groups need a server of Warung's own, which the shipped spec rejected, so that is phase 2 behind a decision gate.

| Option | Verdict | Why | Build |
|---|---|---|---|
| All-time global board only (today) | **Keep, demote to "record" tab** | Ranks tenure, not this week's play; the field is every public player; below Top 1000 the player gets a number and nothing to aim at (litreview Theme 2, 4; benchmark F1, F4) | Shipped |
| **Weekly board + target ladder + Night result** | **Ship first, as an A/B arm** | Resets the distance to the next rank each week; gives every player a reachable standard; puts feedback where the score changes (litreview F1 to F5; benchmark Q8 option 1 and 2) | PGS-native + client logic |
| Per-location boards | Optional add-on | Same-content comparison, normalises by location for free (benchmark Q8 option 3) | PGS-native |
| Friends tab | Later, after a data check | Friend-graph density on Play Games is unknown; consent friction (benchmark F7) | PGS-native |
| Cohort league (groups of 20 to 50, tiers, promotion) | **Phase 2, gated** | The strongest mechanism fit (it is the only option that shrinks N), but untested against all-time boards and needs a server, names moderation and a Data safety change (litreview F6; benchmark F2, F6) | Own server (or a disclosed client-side bot cohort) |
| Team boards | Not now | No mobile-game evidence; no evidence Indonesian players prefer teams (litreview Theme 6; benchmark F8) | Own server |

### 1.2 Mechanics

**M1. Two boards, two jobs.**
- **Peringkat Minggu Ini** (new, default view): a second Play Games leaderboard. Resets on the PGS weekly boundary.
- **Juragan Sepanjang Masa** (today's board): stays the long-run record and keeps feeding the profile labels (#1, Top 10, Top 100, Top 1000) and the share card.

**M2. What the weekly board ranks: weekly points normalised to the location, from run payouts only.**
- Ranking raw "Tabungan earned this week" would rank tenure again, because a Ruko or Pantai player earns many times what a Toko Rumahan player earns per run (benchmark peer review, AC3 caveat).
- **Candidate metric (designer inference, to check on run-summary data):** each Night adds `max(0, payout − fromTabungan) ÷ that location's start money`, a return-on-capital multiple. The start money is already a per-location constant (Toko Rp 500 rb, Pinggir Jalan Rp 1 jt, Ruko Rp 3 jt, Pantai Rp 2 jt).
- **Alternative:** weekly per-location boards (PGS best-score semantics, no counter).
- **Excluded from the counter:** achievement KLAIM rewards, streak bonuses and ladder rewards. A ranked metric pulls effort toward itself, and a reward loop or a login streak must not be able to raise it (litreview F1 risk, S39).

**M3. Target Mingguan (goal ladder): 3 or 4 fixed weekly point thresholds any player can reach.**
- Feedback comes first ("Target 2 tercapai!", progress framed as "tinggal X lagi").
- Rewards are small, **never paid in Tabungan** (items, cosmetics, a frame on the share card), and not scaled to rank.
- Why: losers given a reachable standard plus positive feedback keep their intrinsic motivation. Performance-contingent tangible rewards undermine it (d = −0.28), and "to-go" framing removes the mid-goal dip (litreview F4: S31, S33, S36, all High as mechanism).
- Guardrail: a visible norm can make top players coast, so watch top-quartile runs per week (Chen et al. 2010).

**M4. Own position as distance, not a raw ordinal.**
- Peringkat opens on the player's own row with the rows just above and below. The visible goal is "Rp/poin X lagi untuk lewati 1 pemain" or the next ladder step.
- Below a threshold (outside Top 1000 on the all-time tab), hide the absolute number and show the gap or a band instead. "#48.213" is the configuration the harm evidence warns about (litreview F2: S28 N-effect High; Ashraf et al. 2014 rank disclosure).
- Counter-evidence to respect: the one in-game test of this display had the lowest replay rate (S27, not significant). That is why it ships as a test arm, not a default.

**M5. Rank feedback in the loop, branched by position.**
- After the Night submit, a result card shows the weekly change.
- **Below the weekly median**, it leads with ladder progress, and rank comes second or not at all.
- **Near a neighbour**, it leads with the gap to that neighbour.
- Peringkat gets a Hub entry. This replaces the once-per-launch read behind the Profil badge (litreview F3; benchmark F3; PGS quality checklist 3.1, 3.7).

**M6. Week-end result.** On the first Morning after the reset, a one-screen summary shows targets reached, rewards collected, final weekly rank (or band) and "minggu baru dimulai". It closes the loop the way every benchmark event does (benchmark F5).

**M7. Entry rules.**
- The ranked rows appear only after a progress gate (suggested: 1★ at Toko Rumahan), so no new player's first view is a bottom rank. The Play Games sign-in prompt sits at that gate, once, and is never re-shown after a decline.
- Players who are **not signed in or not sharing publicly still get the weekly points, the ladder and a private personal best**. Today they get one sign-in line and nothing else (litreview F5; benchmark F10).

**M8. Integrity.**
- Score upper limits on the new board come from per-run payout caps, and tamper protection stays on.
- The client counter needs its own plausibility limits, because PGS checks the submitted value, not how it was computed (benchmark Gaps).

### 1.3 UI/UX flow

The change is to the flow, not the styling. Rank moves from Profil, where it is read once per launch, to the two moments the score changes: the Night and the week end. The comparison set the player sees shrinks from every public player to a few neighbours and a ladder.

```
Today:   Hub → Profil card → badge → PERINGKAT (top 50 first, all-time)
Target:  Night submit → Hasil Malam (weekly change + next target) → [Lihat Peringkat]
         Hub → Peringkat chip ("#18 minggu ini · 3 hari lagi") → PERINGKAT (opens on own row)
         First Morning after reset → Hasil Minggu (targets, rewards, final rank) → new week
         Profil badge → PERINGKAT, tab "Sepanjang Masa" (the Juragan record)
```

<div class="phones">
<div class="phone"><div class="cap">A. Hub entry</div>
<div class="bar">Warung Tycoon</div>
<div class="card">Toko Rumahan · Hari 37</div>
<div class="card"><b>🏆 Peringkat Minggu Ini</b><br>#18 · naik 4 <span class="muted">· 3 hari lagi</span>
<div class="track"><div class="fill" style="width:62%"></div></div><span class="muted">Target 3 dari 4: tinggal 1,2 poin</span></div>
<div class="card muted">Pelanggan · Supplier · Profil</div>
<div class="btn">MULAI HARI</div></div>

<div class="phone"><div class="cap">B. End of Night (near a neighbour)</div>
<div class="bar">Hasil Malam</div>
<div class="card">Untung hari ini Rp 412rb<br><b>+0,8 poin minggu ini</b></div>
<div class="card"><b>Naik ke #18</b> minggu ini<br>Tinggal 0,3 poin untuk lewati <b>Pemain</b> di #17</div>
<div class="card"><span class="muted">Target Mingguan</span><div class="track"><div class="fill" style="width:62%"></div></div>3 dari 4 · tinggal 1,2 poin</div>
<div class="btn">LANJUT</div><div class="zone">Lihat Peringkat</div></div>

<div class="phone"><div class="cap">B′. End of Night (below median)</div>
<div class="bar">Hasil Malam</div>
<div class="card">Untung hari ini Rp 96rb<br><b>+0,2 poin minggu ini</b></div>
<div class="card"><b>Target 1 tercapai!</b> 🎉<br>Hadiah: bingkai kartu "Juragan Rajin"<div class="track"><div class="fill" style="width:30%"></div></div>Target 2: tinggal 0,6 poin</div>
<div class="card muted">Peringkat minggu ini ada di halaman Peringkat</div>
<div class="btn">LANJUT</div></div>
</div>
<p class="figcap">Low-fidelity flow sketches, not visual design. Copy follows the game's casual Indonesian; "Pemain" stands in for Play Games names. Rank leads only when a neighbour is close (B); otherwise the ladder leads (B′).</p>

<div class="phones">
<div class="phone"><div class="cap">C. PERINGKAT (opens on own row)</div>
<div class="bar">PERINGKAT</div>
<div class="row"><b>MINGGU INI</b><span class="muted">Sepanjang masa</span></div>
<div class="card"><span class="muted">Target Mingguan · reset Minggu</span><div class="track"><div class="fill" style="width:62%"></div></div>3 dari 4</div>
<div class="row"><span>#16 Pemain</span><span>9,4</span></div>
<div class="row"><span>#17 Pemain</span><span>8,9</span></div>
<div class="row me"><span>#18 Kamu</span><span>8,6</span></div>
<div class="row"><span>#19 Pemain</span><span>8,1</span></div>
<div class="row"><span>#20 Pemain</span><span>7,7</span></div>
<div class="zone">tinggal 0,3 poin ke #17</div>
<div class="btn">Lihat 50 teratas</div></div>

<div class="phone"><div class="cap">D. Week-end result (first Morning)</div>
<div class="bar">Hasil Minggu</div>
<div class="card"><b>Minggu ini selesai!</b><br>Target tercapai: 3 dari 4</div>
<div class="card">Hadiah: bingkai "Juragan Rajin", stiker kartu</div>
<div class="card">Peringkat akhir: <b>#18</b><br><span class="muted">Peringkat Juragan sepanjang masa: Top 1000</span></div>
<div class="btn">MULAI MINGGU BARU</div></div>

<div class="phone"><div class="cap">E. Not signed in / not public</div>
<div class="bar">PERINGKAT</div>
<div class="card"><span class="muted">Target Mingguan</span><div class="track"><div class="fill" style="width:45%"></div></div>2 dari 4 · rekor pribadimu: 9,1 poin</div>
<div class="card">Mau bandingin dengan pemain lain?<br><span class="muted">Masuk Play Games dan tampilkan aktivitas publik.</span></div>
<div class="btn">MASUK</div><div class="zone">Ditanya sekali saja</div></div>
</div>
<p class="figcap">C replaces "top 50 first" with the player's neighbourhood; below Top 1000 on the all-time tab the ordinal becomes a band. E gives non-sharing players the full goal loop.</p>

### 1.4 Before building: three blocking checks

1. **Cross-reset submission test (go/no-go).** The Android PGS client sends a score only if it beats a recently submitted one, and Google's docs don't say whether that filter resets with the week.
   - On a test account: submit a week-N total, let the weekly reset pass, then submit a lower first-of-week total.
   - Confirm from the per-timeframe score report that the lower total reaches the weekly board.
   - If it does not, players whose activity falls are censored from the board, and the design needs a workaround.
   - Also verify the reset time: Google's two pages disagree, and the concept page's boundary falls at 14:00 WIB on Sunday.
2. **Decouple rewards from the ranked score.** Today `tabunganEarned` counts achievement rewards and streak bonuses. The weekly counter counts run payouts only, and ladder rewards are never Tabungan. Changing the all-time composite the same way is a later spec revision.
3. **Fix the normalised metric on real data.** Use the run summaries on the feedback Worker to check that weekly points per run are comparable across Toko, Pinggir Jalan, Ruko and Pantai before choosing the divisor.

### 1.5 How to know it worked (rollout)

- **Baseline first:**
  - the share of active players with Play Games public sharing (the ranked population);
  - the share opening Peringkat weekly;
  - D7/D30 by starting all-time percentile.

  If few players share publicly, the ladder carries the effect, not the rank.
- **Arms:** a no-board holdout (drawn from new installs or players who never opened Peringkat), against today's all-time board, against the weekly board with ladder, window and Night result. Within-arm splits (ladder on/off, result card on/off) run only if the minimum detectable effect allows.
- **Metrics:**
  - Primary: D7 and D30 return, runs per week.
  - Secondary: share opening Peringkat.
  - Guardrails: churn of players starting in the bottom quartile, and runs per week of the top quartile.
- **Duration:** at least 10 weeks of exposure plus 30 days of follow-up, read out by exposure week (1 to 4 vs 5 to 10). Gamification effects dip after about week 4 (S13).
- **Assumption to confirm:** the `leaderboard` flag is an on/off kill switch. Serving three arms needs a variant value or a separate assignment flag.
- **Phase 2 gate:** if the weekly arm beats the all-time arm on D7 or D30, evaluate a matched cohort league (groups of 20 to 50 with promotion zones) and size the server cost against the measured delta. If it shows nothing, test a cohort or bot-cohort arm before closing the question, because only a league changes N.

## 2. What leaderboards do to players (literature)

| Question | What the evidence says | Confidence |
|---|---|---|
| Do they raise engagement? | Yes, for **effort quantity**, modestly: SMD 0.27 for leaderboard-only interventions (education, 9 studies) [S1]; +volume, no quality gain, no intrinsic-motivation change in a lab test [S8] | Med (education, lab) · Low (games) |
| Do they raise retention? | **Unknown causally.** No peer-reviewed D7/D30 study. Duolingo executives report +17% learning time and +20% time spent after leagues (unreconciled, self-reported) [S55][S56]; a randomized reading-app contest with a leaderboard: +6% retention, confounded with prizes (preprint) | Low |
| Is there game evidence? | One study, a browser citizen-science game: replay 8.6% with no board, 7.3% all-time top-5, 5.6% relative board (not significant, not randomized) [S27] | Med (null) |
| Why do they work? | Comparison with near others: 10 rivals produced faster work than 100, mediated by social comparison [S28]. The board acts as a goal, only for players who commit to it [S9]. Effort rises as a goal nears [S35] | High (mechanism) · Med (applied to boards) |
| Who gains, who loses? | Rank position is the strongest tested moderator: bottom ranks in a 10-person setting increase effort, top ranks coast [S20]. Losers keep intrinsic motivation only with a reachable standard and positive feedback [S31]. Removing private rank feedback raised sales 11% in a 3-year workplace RCT [S39] | Med to High (outside games) |
| Does it fade? | A gamification effect fell after about 4 weeks and partly recovered by weeks 6 to 10 (confounded) [S13]. Resets re-create a near goal each period (inference) | Med / Low |
| Board size and period? | Three lines converge on small comparison sets [S28][S19][S42]. Industry leagues are weekly and cohort-based (Duolingo; Royal League groups of 20) [S54][S59]. No controlled test of league vs all-time | Med (convergent inference) |
| Indonesia / teams? | No leaderboard study in an SEA game context. About a third of Indonesian gamers cite "challenge" [S76]; puzzle players name relaxation first [S79]. Nothing supports a team board as a cultural fix [S50][S74] | Low |

**Correction found during this study.** The Zeng et al. 2024 figures reused in `research/2026-07-17-certificate-vs-badge-gamification` and in `PATTERNS.md` (g = 0.32 and 0.23 for competitive stacks) appear to be read from the standard-error column. They are quarantined here until the full table is read. **Follow-up:** correct that study and the *Time-boxed peer league* pattern entry.

## 3. How shipped casual games build leaderboards (benchmark)

| Platform | What is ranked | Against whom | Period | Own position |
|---|---|---|---|---|
| **Warung Tycoon (today)** | Stars, then lifetime Tabungan | Every public Play Games player | All-time, never resets | Own card, top 50, around-me rows; nothing below Top 1000 |
| Royal Match | Event currency from level wins | Groups of 5 to 100; 20 teams; country cup | Per event, resets to zero | Not documented |
| Candy Crush Saga | Per-level score; race order | Friends; 5-player races; 99 recorded players | Standing per level; per event | Own marker among friends on the map |
| Toon Blast | Stars in the event | 50 "on similar levels"; 10 teams; 5 | Per event; weekly from Monday | Not documented |
| Wordscapes | Words found in the window | Random groups of 100; teams | 3-day windows; monthly | Not documented |
| Match Masters (PvP) | Trophies | Threshold ladder, 6 leagues | Monthly season | Track with PASS tile, RISK/SAFE |
| Block Blast! (control) | **No leaderboard** | Self | All-time personal best | Best score always on the play screen |
| Duolingo (anchor) | XP this week | Matched cohort of about 30 | Weekly | Promotion and demotion zones |
| AdVenture Capitalist (anchor) | Points from goals scaled to progress | Brackets | 2 to 4 day events | Not documented |

**What the sample shows:**
- **No platform ranks a lifetime total against its whole population as its main board.** Every documented event and league board resets.
- In-genre boards shrink the field to 5 to 100 players or 10 to 20 teams.
- The score comes from ordinary play, and the board is a home-screen icon.
- Threshold rewards run beside rank rewards.
- **The top block puzzle ships no leaderboard at all**, only a personal best on the play screen.

**Limits:** the evidence is documentary only (Chrome was not connected), so no in-genre leaderboard screen was seen. King's rules are snippet-only.

## 4. For your casual block-puzzle game (general overview)

1. **Start from a no-board control.** The genre leader ships a personal best and no board, and the only game study is null. Any board is a test arm against "personal best only", never a default.
2. **Rank a period best, never an endless lifetime high score.** A lifetime high score is Warung's tenure problem in a sharper form: set once, never beaten. A puzzle run score is already per-run, so Play Games' native daily and weekly best-score boards give a period board with no counter logic, pending the same cross-reset test.
3. **Put the next target on the play screen and the result at the run end.** The result shows a near target ("12 points to your best", "3 points to pass the next player"), not a global rank.
4. **Make a goal ladder the primary loop and competition an optional layer.** Puzzle players report relaxation first, and challenge is the weakest motive in a SEA free-to-play sample. One Duolingo executive says about half of users like competition, so the competitive segment is not small either.
5. **Expect age to matter more than gender.** Competition motivation falls most steeply between about 13 and 35, so segment tests by age band.
6. **Leagues and teams cost a server here too.** Treat them as phase 2 after a period board shows an effect.

## 5. Gaps and caveats

- **Confidence is Low to Med for every recommendation.**
  - The mechanism evidence is strong, but it comes from education, lab, crowdsourcing and workplaces.
  - Game-context evidence is one null study.
  - Industry numbers are self-reported.
- **Warung's own effect is unanswered by design (Q9).** Only the rollout above can answer it.
- **The benchmark saw no live screens.** Own-position display is undocumented for four of five in-genre games.
- **The normalised weekly metric (M2) is a designer inference.** It needs the run-summary data check.
- **The flow sketches are low fidelity.** Visual design is a Direct Design Track job after the arms are agreed.
- **Simulated opponents.** That benchmark finding (F9) was retired in peer review. If a bot cohort is built in phase 2, disclose it in the rules, as Royal Match and Candy Crush do.

<p class="meta">Full evidence, coverage tables, refuted claims and peer-review records: each study's <code>SYNTHESIS.md</code>, <code>evidence.md</code> / <code>platforms/</code>, <code>sources.md</code> and <code>references.md</code>. Next workspace steps: owner review → <code>/close-research</code> (patterns into PATTERNS.md) → <code>/publish-research</code> → <code>/draft-prd</code> in a <code>design/</code> project for Warung.</p>
