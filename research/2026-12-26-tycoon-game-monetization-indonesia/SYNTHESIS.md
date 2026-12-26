# Synthesis: Monetization for an Indonesian Tycoon Game (Android, "Project Kiosk")

- **Type:** litreview
- **Date:** 2026-12-26
- **Goal:** decide the monetization model, price points, loop placement and prerequisites for a free, offline-playable Android tycoon game in Indonesia.
- **Evidence base:** `evidence.md` (verified claims) and `sources.md` (S1 to S71). `[prior S#]` and "prior F5" refer to the closed study `2026-12-15-indonesia-casual-mobile-gamer-behavior`.
- **Verdict:** Go. The evidence supports structural decisions on model, separation of ads from purchases, placement and child safety. It gives a price range to test, not a proven price.

## TL;DR

1. **Test a hybrid: ads the player chooses, one limited forced ad at a natural break, and one permanent purchase that removes it.** The purchase also gives something to keep that works offline, such as a cosmetic set and a supporter title. Do not sell in-game money.
2. **Start the purchase at Rp 29,000 and test Rp 19,000 to 39,000.** This is a starting point borrowed from the closest competitor, not proof of what our players would pay.
3. **Expect small money: about US$5 to 6 per 1,000 installs in the first 30 days** (range about US$2 to 16) if everyone plays online. At 10,000 installs that is around US$50 to 60.
4. **Which part earns more is unknown.** About 3 buyers per 1,000 installs would equal the income of a normal ad load. No public source measures that buyer rate for a one-time purchase.
5. **Never put an ad in front of a core action, and never sell what a free ad gives away.**
6. **Whether Indonesians prefer ads or paying is not settled.** The only direct figure is from an ad company in 2021. Reviews show that players accept ads they choose and object to ads that block play.
7. **Child-safety rules come first.** A self-assessment is reported due by 31 December 2026 and may apply before any monetization is added.

## Research questions — coverage

| Q# | Question | Status | Where answered | Confidence |
|---|---|---|---|---|
| Q1 | Buying power | Partial | F4. Wages, spending and phone tiers found. Missing: income of Android or tycoon players, teen allowances | Medium |
| Q2 | How they buy | Partial | F1, F4. Missing: spend per purchase, frequency, reasons for not paying, casual players split from midcore | Low to Medium |
| Q3 | Ads, top-up, pay once or paid game | Partial | F1, F3. Missing: any independent Indonesian survey since 2022 comparing these options | Low |
| Q4 | Accepted prices | Partial | F4. Listed ranges and reviewer reports. Missing: sales at each price, store-confirmed item prices | Medium |
| Q5 | Competitor models and reactions | Partial | F1, F2, F3. Missing: revenue and conversion from the developers | Medium |
| Q6 | Ad earnings and offline play | Partial | F1, F3. Missing: Indonesian rates after Sep 2024, fill rate, share of play that is offline | Low |
| Q7 | Payment methods and net revenue | Partial | F4. Missing: which methods our players use, confirmation of tax display, current minimum price | High for fees |
| Q8 | Rules | Partial | F5. Missing: how the rules apply to this game (needs counsel) | High for text, Medium for application |
| Q9 | Placement in the loop | Partial | F2, F3. Missing: any causal study on tycoon games; effect on the learning goal | Medium |
| Q10 | Timing of spending | Unanswered | No Indonesian data on game spending by payday, weekend, Ramadan or THR. Carried to `## Evidence gaps for primary research` | n/a |
| Q11 | Earnings per 1,000 installs | Partial | F1. A comparison of models, not a forecast. Missing: Indonesian conversion for a one-time unlock | Low |
| Q12 | What our players will pay | Unanswered | Deferred by plan to a soft launch and price test. Carried to `## Evidence gaps for primary research` | n/a |

## Theme 1 — Small budgets, familiar price anchors

- The average employee earns Rp 3.42 million a month; ages 20 to 24 average Rp 2.67 million. (confidence: High) [S1][S2]
- Rp 29,000 is about 31% of a day's pay at the Jawa Barat provincial minimum (city minimums can be much higher) and 13% at the Jakarta minimum. (own arithmetic, confidence: Med) [S3][S12]
- About half of spending goes to food, and the middle class shrank from 57.3 to 46.7 million people between 2019 and 2025. (confidence: Med) [S4][S5]
- Phones under US$150 fell from 55% to 23% of shipments in a year because cheap phones became scarce. (confidence: Med) [S7]
- In a survey of 590 regular gamers, 27% spent under Rp 50,000 and 24% Rp 50,000 to 100,000 on **all gaming over three months**. This corrects the prior study, which carried the brackets without the period. (confidence: Med) [S13]
- Players already know three price points: a trial top-up under Rp 2,000, a weekly pass around Rp 30,000 to 32,000, and a monthly service at Rp 54,000. (confidence: Med) [S9][S10][S11]

**Designer's read.** A one-time purchase near Rp 29,000 sits just below a weekly pass that dominant games sell again every week. That is a favourable comparison. It is still about a third of a day's pay at the lowest provincial minimum, so it has to feel permanent and complete.

## Theme 2 — Players object to the obstacle, not the ad

- Bakso Simulator 2 draws the sharpest criticism among the local games sampled. Reviews describe ads on opening the shop and claiming rewards. (confidence: Med; examples, not shares) [S24]
- Good Pizza, Great Pizza reviews praise opt-in ads, and one asks for more of them. (confidence: Low; examples) [S29]
- Warung Life Simulator combines optional reward ads, an ad at level-up, a cheap one-time ad removal and support packs. It holds a 4.9 rating and shows #1 top grossing in simulation. Which purchase drives that rank is unknown. (confidence: High for the listing) [S21]
- Two smaller local games limit forced ads by design. WarungDes shows them only after the daily report. Warkop shows none while the shop is open or on the first nights. Both sell ad removal; WarungDes states it is one-time. WarungDes also shows menu banners and sells in-game cash, and one review calls its ads too frequent. This shows a local convention, not proven success. (confidence: High for the listings) [S27][S28]
- Gambling ads and purchases charged but not delivered recur in reviews, even for well-liked games. (confidence: Med) [S21][S23][S24][S29][S30]
- The only direct Indonesian figure on ads against paying (over two-thirds prefer ads) comes from an ad vendor in 2021. (confidence: Low) [S16]

**Designer's read.** Choice and consequence matter more than ad count. "Do players prefer ads or paying?" is the wrong design question. "What does the player lose by saying no?" is the right one.

## Theme 3 — Ads alone earn very little here

- Android simulation games in Indonesia earned US$0.76 per 1,000 rewarded views and US$0.63 per 1,000 interstitials in September 2024. (confidence: Low; one ad vendor, no sample size) [S36]
- Southeast Asian casual figures for 2025 are about twice that, from a report that contradicts itself. (confidence: Low) [S37]
- Loaded ads expire after about an hour on AdMob, so offline play should be planned at zero ad income. (confidence: High for expiry, Med for the rule) [S38]
- About 0.47% of paid-media installs of simulation games bought something within 30 days. (confidence: Med) [S41]

**Earnings per 1,000 installs, first 30 days** (own model, Low confidence; all play online; Rp 18,440 per US$ [S67]; purchase at Rp 29,000 with Rp 24,172 kept)

| Model | Low | Mid | High |
|---|---|---|---|
| Rewarded ads only | Rp 11,000 | Rp 32,000 | Rp 144,000 |
| Rewarded + normal forced ads | Rp 29,000 | Rp 70,000 | Rp 262,000 |
| Purchase only, if every payer buys it | Rp 58,000 | Rp 114,000 | Rp 191,000 |
| **Recommended hybrid, cautious** | **Rp 49,000 (US$2.70)** | **Rp 108,000 (US$5.80)** | **Rp 299,000 (US$16.20)** |

The cautious row assumes half the normal number of forced ads (because of the cap) and that only half of expected payers buy. The second cut stands in for the parent check, for overlap with free ads and for payers who would have bought other things. Both halves are assumptions. Rewarded ads are counted in full although F3 allows none in the first session; with no rewarded income on install day, the mid case falls to about Rp 92,000 (US$5.00).

Inputs, low / mid / high: rewarded ads US$0.58 / 1.73 / 7.81 and forced ads US$1.01 / 2.07 / 6.41 per 1,000 installs; buyers 2.4 / 4.7 / 7.9 per 1,000. The retention, view and rate inputs behind them are listed under Q11 in `evidence.md`. The low buyer figure is an assumption (half of mid). The high one borrows the rate for shooting games.

**What flips the ranking: the buyer rate.** In the mid case about 2.9 buyers per 1,000 installs equal a normal ad load, and 1.3 equal rewarded ads alone. In the high case it takes about 11.

**Two outside checks disagree with this model, in opposite directions.** A regional ad report implies US$20 to 30 of ad income alone [S37], which would put ads far ahead. Third-party revenue estimates for the category leader imply more buyers, or more spent per buyer, than modelled here [S34], which would put purchases ahead. Both are Low confidence. Use the table to compare models, not to forecast.

## Theme 4 — Ads and purchases compete when they sell the same thing

- In a randomised experiment in one Chinese game, rewarded ads cut the tendency to buy the equivalent speed-up item by 36.7%, with no significant average change in total purchases or retention. (confidence: Med; abstract only, preprint) [S39]
- Evidence that forced ads hurt retention is weak and mixed. An observational study found no significant link [S40]. One studio reports more purchases and almost no retention loss when any purchase removed the ads [S69]. Another developer reports a 33% drop in day-1 retention after adding them [S71]. Neither gives a sample size. (confidence: Low)
- Rewarded ads are not risk-free either: one randomised study reports lower average engagement. (confidence: Low; abstract snippet only) [S70]
- Google places interstitials at natural transitions and bars them at the start of a level. Opt-in rewarded ads are exempt. (confidence: High) [S43][S44]
- Hybrid beat single models for midcore Android games in North America and Western Europe. (confidence: Low as a proxy) [S45]

## Theme 5 — What reaches the studio

- Google takes 15% on the first US$1M a year after enrolment. (confidence: High) [S47]
- Google adds and remits 11% VAT, probably on top of the list price. A Rp 29,000 list price would show as about Rp 32,190 at checkout and leave the studio about Rp 24,172 after the fee and 11% VAT on that fee. If Rp 29,000 already includes tax, the studio keeps about Rp 21,776. (confidence: High for rates, Med for display) [S49]
- A published free app cannot become paid. (confidence: High) [S50]
- Payouts start at US$100 for Google Play and Rp 1,300,000 for AdMob. In the cautious mid case that takes about 32,000 installs for Google Play and 25,000 for AdMob. (confidence: High for thresholds, Low for install counts) [S51][S52]

## Theme 6 — Child-safety rules shape the design

All items are a literature summary, not legal advice.

- Operators must file a child-risk self-assessment. The deadline is reported as extended to 31 December 2026. (confidence: High; the ministry's own notice was not opened) [S57][S60]
- A child is anyone under 18, one indicator is enough to be in scope, and no size exemption was found. (confidence: High for text, Med for application) [S56][S58]
- Third-party ads, partner targeting of children, and purchases without a parent check add up to 52.38% on one aspect, over the 50% high-risk line. Without targeting, but still without a parent check and counting ad income from children, the total is 40.47%. An accepted parent check would lower it to 28.57%. This is our reading of one aspect of seven, not clearance. (own arithmetic, confidence: Med) [S58]
- A game can also cross the line with no monetization: no time limit, no automatic night mode and no safe default volume add up to 55.89% on another aspect. (own arithmetic, confidence: Med) [S59]
- The addiction aspect also scores in-game rewards (9.93%) and push notifications (13.25%), so daily bonuses need to be counted too. (confidence: Med) [S58]
- The IGRS rating service is paused, but the regulation stands. (confidence: Med) [S61][S62]

## Model comparison

Earning potential uses the mid case above. The other columns are the researcher's judgement against the evidence.

| Model | Earning potential | Fits a run-based game | Works offline | Fair to all players | Rule burden | Build effort | Call |
|---|---|---|---|---|---|---|---|
| Rewarded ads only | Low | Good | No | Good | Medium | Low | Part of the mix |
| Frequent forced ads | Low to medium | Poor | No | Medium | Medium | Low | No |
| One-time purchase | Unknown, could lead | Good | Yes | Good | Low to medium | Low | Core of the mix |
| In-game money top-up | Unknown | Poor: removes money pressure | Yes | Poor with ranking | High | Medium | No |
| Supporter or cosmetic packs | Unknown | Good | Yes | Good | Low to medium | Medium (art) | Later |
| **Hybrid: opt-in ads, one capped ad, one purchase** | **Small; purchase-only is similar if every payer buys** | **Good** | **Partly** | **Good** | **Medium** | **Medium** | **Recommended** |
| Paid download | Closed: a free app cannot become paid [S50] | n/a | Yes | Good | Low | n/a | Not available |

## Design implications

1. **F1 — Model: a hybrid of opt-in ads, one capped forced ad and one permanent purchase.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** ad rates are low [S36] and few players pay [S41], so neither source looks enough alone. The category leader and two smaller local games combine limited ads with paid ad removal [S21][S27][S28]. Only 2% of Indonesian publishers' games are paid [S17].
   - **Recommendation:** ship these three parts together. Add supporter packs later. Skip energy, subscriptions, premium currency and paid random items.
   - **Prior F5:** confirms the hybrid and the ban on paid randomness. Amends its price ladder: one permanent purchase is the base, not a set of consumable tiers.
   - **Confidence:** Medium for the structure. Which part earns more is unknown until measured.

2. **F2 — Separation: free ads, the purchase and any ranking must not sell the same thing.**
   - **Lever:** Core Interaction Paradigm.
   - **Evidence:** rewarded ads displaced sales of an equivalent item by 36.7% in one experiment [S39]. Buyers of functional advantages are respected less by other players [ref: R2].
   - **Recommendation:** each part has its own job.

| Part | Gives | Never gives |
|---|---|---|
| Rewarded ad (everyone, buyers too) | A small, temporary, capped bonus | Ranked score; anything the purchase sells |
| One-time purchase | Removes the forced ad for good, plus a cosmetic set and supporter title that work offline | In-game money; ranked score; the ad bonus without watching |
| Supporter packs (later) | More cosmetics | Any advantage |

   - **Prior F5:** extends it with a no-overlap rule.
   - **Confidence:** Medium for avoiding overlap (one experiment, another genre and country). Low to Medium for the exact contents.

3. **F3 — Placement: offers sit at natural breaks, the core loop never waits for an ad, and offline is a designed state.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** reviews of gated actions [S24][S25], local games that limit forced ads to breaks [S27][S28], Google's placement rules [S43][S44], ad expiry [S38].
   - **Recommendation:**

| Moment | Rewarded ad | Forced ad | Purchase offer |
|---|---|---|---|
| First session | No | No | No |
| End of a day | One optional bonus | No | No |
| End of a chapter or month | Optional | At most one per session, skipped if a rewarded ad was just watched | Quiet mention |
| End of a run | Optional | No | Yes |
| Opening, restocking, serving, claiming earned rewards | Never | Never | Never |
| Bankruptcy or failure | No | No | No |
| Offline | Hide the offer | None | Say a connection is needed |

   - Build the forced ad with an off switch. Drop it and sell cosmetics or content instead if counsel objects to forced ads for minors, or if retention clearly falls. Never make the ad more annoying to sell its removal.
   - **Prior F5:** confirms opt-in ads, no rescue ads and no forced ads in the first session. Makes "rare" specific.
   - **Confidence:** Medium for never gating core actions. Low for including the capped ad: it is a reversible experiment, so build it last, behind its switch.

4. **F4 — Purchase path: a payment that cannot get lost, starting at Rp 29,000.**
   - **Lever:** Value Delivery & Time-to-Aha (from payment to benefit).
   - **Evidence:** undelivered purchases recur in reviews [S21][S23][S24]. Android players report Rp 29,000 to 32,000 for the leader's ad removal, which may be one price before and after tax, and one player called Rp 51,000 excessive elsewhere [S21][S24]. Weekly passes at Rp 30,000 to 32,000 are a familiar anchor [S9][S10].
   - **Recommendation:** show a pending state for delayed e-wallet, QR and bank payments. Restore purchases on a new phone. State exactly which ads go away. Never make a card the only route.

| Item | Start | Test | Studio keeps at start |
|---|---|---|---|
| Permanent purchase | Rp 29,000 | Rp 19,000 / 29,000 / 39,000 | about Rp 24,200 |
| Supporter pack, small (later) | Rp 15,000 | after the purchase works | about Rp 12,500 |
| Supporter pack, large (later) | Rp 49,000 to 99,000 | after the purchase works | about Rp 40,800 to 82,500 |

   - To match Rp 29,000 at 4.7 buyers per 1,000, Rp 19,000 needs 7.2 buyers and Rp 39,000 needs 3.5.
   - **Prior F5:** amends the ladder to one starting price. Keeps a high tier as a later supporter pack.
   - **Confidence:** Medium for the delivery safeguards. Low for the price: it comes from reviewers of a viral hit, not from people who chose not to buy.

5. **F5 — Child safety by default: no targeted ads, a parent check on purchases, and one risk assessment that covers the monetized build.**
   - **Lever:** System Architecture & Flow Topology.
   - **Evidence:** [S56][S58][S59][S60][S63][S65][S66].
   - **Recommendation:** treat every player as a teen unless age is known, turn off personalised ads and the advertising ID, cap ad ratings, block gambling and loan ads by hand and review ads weekly. Add a parent check before purchase. Add a break reminder, night mode and safe default volume. Ask counsel how parental consent works in a game without accounts, and ask Google whether its Families policy covers Indonesian players aged 13 to 17.
   - The parent check will probably reduce sales. The cautious earnings row allows for this only as a rough guess.
   - **Prior F5:** confirms settling the model before classification and adds the child-risk assessment.
   - **Confidence:** High for the rule text, Medium for how it applies.

## Prerequisites before switching anything on

1. Ask counsel or the ministry about the self-assessment before 31 December 2026 [S57][S60].
2. Settle parental consent and data processing; new personal-data rules apply from 16 January 2027 [S56][S63].
3. Register as a PSE or update the entry [S64]. Keep rating information ready for when IGRS resumes [S61][S62].
4. Enrol in Google's 15% tier [S47]. Accept that the developer's full address becomes public [S54].
5. Ask the tax office whether the 0.5% rate covers a solo game developer [S53].
6. Update Google Play's ads, data safety, audience and rating declarations.
7. Add analytics first. Without them, none of the tests below can be read.

## Measurement plan

| Step | What to do | What decides the next step |
|---|---|---|
| 1. Baseline | Analytics only, no monetization | Day-1 and day-7 retention against 21.8% and 3.5% [S41]; share of play that is offline |
| 2. First monetized release | Opt-in ads, the capped forced ad and the purchase at Rp 29,000 | Buyers per 1,000 installs. Around 3 or more means purchases match a normal ad load |
| 3. Forced ad check | Turn the forced ad off for half of new players | Set the acceptable retention drop before starting |
| 4. Price test | Rp 19,000 / 29,000 / 39,000 to random groups | Income per 1,000 installs, not number of buyers |

**These tests need more players than a small game may have.** Telling Rp 19,000 from Rp 29,000 takes roughly 15,000 installs per group at 4.7 buyers per 1,000, or 30,000 at the cautious rate. Detecting a 20% relative drop in day-7 retention takes about 10,000 per group (own estimates, 80% power). Below that, change one thing at a time, compare periods, and accept weaker evidence.

## Refuted / weak claims

See `evidence.md`. None of these is used as a finding:

- US$3.02 as an Android interstitial rate for Indonesia (another vendor, no platform split).
- Spending brackets read as monthly amounts.
- "Remove ads sells worse than ad-skip tickets" (US top ten games only) [S20].
- A 7% remove-ads conversion (unclear denominator) and a 0.5% idle-genre conversion (global, 2020) [S46].
- "Indonesian players prefer ads" as a current fact (one ad vendor, 2021).
- iOS prices read as Android prices [S22].

## Evidence gaps for primary research

- **Q12:** what our players will pay and which offer converts. Needs the measurement plan above.
- **Q10:** whether payday, Ramadan or THR lifts game spending. Needs our own sales data across one Ramadan. Ramadan 2027 is expected to start around 8 February.
- Whether players prefer ads, a one-time unlock or top-up. A short in-game survey would beat any published source found.
- The share of play that happens offline.

## Gaps & caveats

- Before building, open the leader's in-game shop on an Android phone, without buying, to confirm its price and contents.
- Players who are offline never see the forced ad, so removing it is worth less to them.
- Desk research only. No player was interviewed and nothing was bought or installed.
- Ad rates come from ad vendors and end in September 2024 for Indonesia.
- The buyer rate comes from paid-media installs and covers any purchase, not a one-time unlock.
- Competitors that failed are invisible here, and the category leader is a viral outlier.
- Reviews are examples chosen partly by the store's ranking.
- The two rewarded-ad experiments were read as an abstract and a snippet.
- No causal evidence was found for tycoon games or Indonesian players.
- Load-bearing claims had one adversarial check each. The rest rest on the researcher's reading.

## Peer Review

2026-12-26. Panel: Research Skeptic, Domain Expert, Evidence Auditor, with a Principal Researcher QA pass. The Evidence Auditor also moderated in its final step, instead of a separate Principal Researcher moderation run. The user gave full autonomy in advance, so the fixes were applied without a separate approval stop.

- **Skeptic:** the draft contradicted itself. It said never to sell what an ad gives away, then sold the ad bonus without watching. It also used ad-removal prices for a launch with no forced ads, and called the purchase the "main earner" without evidence.
- **Principal Researcher QA:** all arithmetic reproduced. Asked for traceable inputs, the model comparison, and links to prior F5.
- **Domain Expert:** chose one capped forced ad plus a purchase that removes it and adds something permanent that works offline. Added two local precedents.
- **Evidence Auditor:** traced about 30 citations and asked for 12 fixes. One source had a wrong detail, corrected after reopening the page.

### Strengthened findings

| Finding | Verdict | Confidence change | Action |
|---|---|---|---|
| F1 | Strengthen | Structure Medium; earnings Low | "Main earner" removed, cautious earnings row and counter-evidence added |
| F2 | Robust after rewrite | Medium | Overlapping bonus removed from the purchase |
| F3 | Strengthen | Core rule Medium; capped ad Low | Capped ad added as a reversible experiment |
| F4 | Robust on delivery, Strengthen on price | Price Medium to Low | Rp 29,000 labelled a test start |
| F5 | Robust | None | Families policy question and scoring caveat added |

### Original wording replaced

- "with the unlock as the main earner"
- "no forced ads, plus the same capped daily bonus without watching, which also works offline"
- "Launch without forced ads"
- "The mid case is about US$8 to 10 per 1,000 installs over 30 days"
- "Medium for the range, Low for the exact price"

### Legend

Robust: stands as written. Strengthen: kept with changes. Unsupported: moved to Gaps & caveats (none).

## Sources table (S1..Sn)

| ID | Source | URL | Provenance | Accessed | Notes |
|---|---|---|---|---|---|
| S1 | BPS wage data, Aug 2026, via Databoks | https://databoks.katadata.co.id/ketenagakerjaan/statistik/6aed33e65398f/rata-rata-upah-buruh-indonesia-agustus-2026-terendah-di-jawa-tengah | found | 2026-12-26 | Opened. Media citing BPS |
| S2 | BPS wage by age, Nov 2025, via GoodStats | https://data.goodstats.id/statistic/rata-rata-upah-buruh-berdasarkan-umur-per-november-2025-tMm5e | found | 2026-12-26 | Opened. Media citing BPS |
| S3 | Provincial minimum wages 2026, Kontan | https://nasional.kontan.co.id/news/resmi-ini-ump-2026-di-38-provinsi-dari-tertinggi-ke-terendah-ump-masih-dibawah-khl | found | 2026-12-26 | Opened |
| S4 | BPS spending per person, Mar 2026, via Kontan | https://nasional.kontan.co.id/news/bps-ungkap-pengeluaran-warga-ri-naik-tapi-uangnya-habis-untuk-ini | found | 2026-12-26 | Opened |
| S5 | Middle class 2019 to 2025, Kontan citing BPS | https://nasional.kontan.co.id/news/tekanan-ekonomi-meningkat-jumlah-kelas-menengah-turun-dalam-7-tahun-terakhir | found | 2026-12-26 | Opened |
| S6 | APJII 2026 mobile internet spend, via Databoks | https://databoks.katadata.co.id/teknologi-telekomunikasi/statistik/6a1f9d5856085/pengeluaran-pengguna-internet-seluler-telkomsel-indosat-dan-xl-awal-2026 | found | 2026-12-26 | Opened. n=8,700 |
| S7 | Counterpoint, Indonesia smartphone shipments Q3 2026 | https://counterpointresearch.com/en/insights/indonesia-smartphone-shipments-decline-43-percent-in-q3-2026 | found | 2026-12-26 | Opened. Research vendor |
| S8 | Statcounter, mobile OS share Indonesia, Nov 2026 | https://gs.statcounter.com/os-market-share/mobile/indonesia | found | 2026-12-26 | Opened. Page views, not devices |
| S9 | Lapakgaming, Free Fire prices | https://www.lapakgaming.com/id-id/free-fire | found | 2026-12-26 | Opened. One reseller |
| S10 | Lapakgaming, Mobile Legends prices | https://www.lapakgaming.com/id-id/mobile-legends | found | 2026-12-26 | Opened. One reseller |
| S11 | Netflix Indonesia prices | https://help.netflix.com/id/node/24926/id | found | 2026-12-26 | Opened |
| S12 | Daily wage calculation, Hukumonline | https://www.hukumonline.com/klinik/a/begini-cara-menghitung-upah-pekerja-harian-lt531ffe7aec517/ | found | 2026-12-26 | Opened. PP 36/2021 Art 17; later amendments not checked |
| S13 | Jakpat 2025 gamer spending, via Databoks | https://databoks.katadata.co.id/en/media/statistics/68ff21259b57e/gamer-spending-categories-in-indonesia-from-apps-to-merchandise | found | 2026-12-26 | Opened. 590 regular gamers, online panel |
| S14 | Jakpat 2025 article | https://insight.jakpat.net/?p=19807 | found | 2026-12-26 | Opened. Conflicts with S13 on one bracket |
| S15 | Sensor Tower, SEA Mobile Game Insights 2025 | https://investgame.net/wp-content/uploads/2025/06/2025_Southeast_Asia_Mobile_Game_Insights.pdf | found | 2026-12-26 | Opened. Modelled store estimates |
| S16 | InMobi 2021, via Marketing-Interactive | https://www.marketing-interactive.com/indonesians-receptive-to-ads-during-gaming-with-62-recall | found | 2026-12-26 | Opened. Ad vendor; Feb 2021; 1,000+ smartphone users |
| S17 | 42matters, Indonesian publishers' monetization, Feb 2025 | https://42matters.com/how-do-indonesian-mobile-game-developers-monetize-their-games | found | 2026-12-26 | Opened. Share of titles |
| S18 | Baskara et al. 2025, aggressive monetization | https://ejournal.uksw.edu/jeb/article/download/13957/3201 | found | 2026-12-26 | Opened. n=264, convenience sample |
| S19 | GMO Research, music streaming Indonesia 2025 | https://gmo-research.ai/en/resources/studies/2025-report-music-streaming-usage_ID | found | 2026-12-26 | Opened. n=1,151; proxy |
| S20 | AppMagic Monetization Report 2025 | https://appmagic.rocks/files/img-blog/EN_Monetization_Report_2025.pdf | found | 2026-12-26 | Opened. US top-10 hybrid-casual only |
| S21 | Google Play: Warung Life Simulator, listing and reviews | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.neopawstudio.warunglife | found | 2026-12-26 | Opened |
| S22 | App Store: Warung Life Simulator (iOS) | https://apps.apple.com/id/app/warung-life-simulator/id6832916163 | found | 2026-12-26 | Opened. iOS prices |
| S23 | Google Play: Warteg Simulator, listing and reviews | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.wartegsim.perlium | found | 2026-12-26 | Opened |
| S24 | Google Play: Bakso Simulator 2, listing and reviews | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.AkhirPekan.BaksoSimulator2Official | found | 2026-12-26 | Opened |
| S25 | Google Play: Bakso Simulator 1, listing and reviews | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.AkhirPekan.BaksoSimulator | found | 2026-12-26 | Opened |
| S26 | Google Play: Warung Nasi Goreng | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.solitestudio.warungnasigoreng | found | 2026-12-26 | Opened |
| S27 | Google Play: WarungDes | https://play.google.com/store/apps/details?hl=id&gl=ID&id=id.ekalaya.warungdes | found | 2026-12-26 | Opened. Thin review sample |
| S28 | Google Play: Warkop Simulator Indonesia | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.warkop.simulator | found | 2026-12-26 | Opened. Thin review sample |
| S29 | Google Play: Good Pizza, Great Pizza | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.tapblaze.pizzabusiness | found | 2026-12-26 | Opened |
| S30 | Google Play: my supermarket kasir simulator | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.playspare.supermarket.store.simulator | found | 2026-12-26 | Opened |
| S31 | Google Play: Stardew Valley | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.chucklefish.stardewvalley | found | 2026-12-26 | Opened |
| S32 | Google Play: Game Dev Tycoon | https://play.google.com/store/apps/details?hl=id&gl=ID&id=com.greenheartgames.gdt | found | 2026-12-26 | Opened |
| S33 | Google Play: Game Dev Story (Kairosoft) | https://play.google.com/store/apps/details?hl=id&gl=ID&id=net.kairosoft.android.gamedev3en | found | 2026-12-26 | Opened |
| S34 | AppGoblin estimate: Warung Life Simulator | https://appgoblin.info/apps/com.neopawstudio.warunglife | found | 2026-12-26 | Opened. Method not explained |
| S35 | AppGoblin estimate: Warteg Simulator | https://appgoblin.info/apps/com.wartegsim.perlium | found | 2026-12-26 | Opened. Method not explained |
| S36 | Appodeal Benchmarks, Indonesia Android simulation | https://appodeal.com/benchmarks/ | found | 2026-12-26 | Opened. Ad vendor; latest month Sep 2024; no sample size |
| S37 | TopOn H1 2025 report | https://mores.toponad.com/reports/TopOn%20Global%20Mobile%20Games%20Monetization%20Report%20_%202025%20H1.pdf | found | 2026-12-26 | Opened. Ad vendor; SEA, internally inconsistent |
| S38 | Google AdMob, rewarded ads guide | https://developers.google.com/admob/android/rewarded | found | 2026-12-26 | Opened. Official |
| S39 | Cai, Lei, Lu, Wan, Huang 2026, rewarded ads field experiment | https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7481618 | found | 2026-12-26 | Abstract only. Preprint; one Chinese freemium game; 10,101 users |
| S40 | Burns, Roseboom, Ross 2016, ads and retention | https://doi.org/10.1609/aiide.v12i2.12906 | found | 2026-12-26 | Opened. Observational, 21 games |
| S41 | AppsFlyer Q3 2026 gaming benchmarks | https://www.appsflyer.com/blog/measurement-analytics/gaming-app-market-benchmarks-q3/ | found | 2026-12-26 | Opened. Paid-media installs; attribution vendor |
| S42 | GameAnalytics 2026 benchmarks | https://investgame.net/wp-content/uploads/2026/01/2026-01-27-2026-mobile-pc-benchmarks_compressed.pdf | found | 2026-12-26 | Opened. Analytics vendor; Asia, all genres |
| S43 | Google AdMob, interstitial guidance | https://support.google.com/admob/answer/6066980?hl=en | found | 2026-12-26 | Opened. Official |
| S44 | Google Play, Ads policy | https://support.google.com/googleplay/android-developer/answer/9857753 | found | 2026-12-26 | Opened. Official |
| S45 | AppsFlyer App Marketing Monetization Report 2024 | https://www.appsflyer.com/resources/reports/app-marketing-monetization-report-2024/ | found | 2026-12-26 | Opened. North America and Western Europe |
| S46 | Kolibri Games, idle conversion, 2020 | https://kolibrigames.com/blog/playing-is-engaging/ | found | 2026-12-26 | Opened. Global, old |
| S47 | Google Play, service fees | https://support.google.com/googleplay/android-developer/answer/112622?hl=en | found | 2026-12-26 | Opened. Official |
| S48 | Google Play, new fee rollout | https://support.google.com/googleplay/android-developer/answer/16954621?hl=en | found | 2026-12-26 | Opened. Official |
| S49 | Google Play, tax rates and VAT | https://support.google.com/googleplay/android-developer/answer/138000?hl=en | found | 2026-12-26 | Opened. Official |
| S50 | Google Play, app pricing and free-to-paid | https://support.google.com/googleplay/android-developer/answer/6334373?hl=en | found | 2026-12-26 | Opened. Official |
| S51 | Google Play, payouts by wire | https://support.google.com/googleplay/android-developer/answer/2700656?hl=en | found | 2026-12-26 | Opened. Official |
| S52 | AdMob, payment thresholds | https://support.google.com/admob/answer/2772208?hl=en | found | 2026-12-26 | Opened. Official |
| S53 | PP 20/2026, final income tax | https://jdih.kemenkeu.go.id/api/download/d057ff82-50e7-4127-b66b-f704a36f071d/2026pp020.pdf | found | 2026-12-26 | Opened. Official text |
| S54 | Google Play, developer information shown | https://support.google.com/googleplay/android-developer/answer/13628312 | found | 2026-12-26 | Opened. Official |
| S55 | Telkomsel, Google Play carrier billing | https://www.telkomsel.com/games/googleplay-dcb | found | 2026-12-26 | Opened |
| S56 | PP 17/2025 (PP Tunas) | https://peraturan.go.id/files/pp-no-17-tahun-2025.pdf | found | 2026-12-26 | Opened. Official text, OCR |
| S57 | Permen Komdigi 9/2026, official translation | https://jdih.komdigi.go.id/index.php/produk_hukum/unduhTerjemahan/id/1007/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B9%2Btahun%2B2026 | found | 2026-12-26 | Opened. Official |
| S58 | Kepmen Komdigi 142/2026, risk indicators | https://jdih.komdigi.go.id/index.php/produk_hukum/unduh/id/1009/t/keputusan+menteri+komunikasi+dan+digital+nomor+142+tahun+2026 | found | 2026-12-26 | Opened. Official; amended by S59 |
| S59 | Kepmen Komdigi 219/2026, amendment | https://jdih.komdigi.go.id/index.php/produk_hukum/unduh/id/1011/t/x | found | 2026-12-26 | Opened. Official, OCR |
| S60 | AHP client alert, PP Tunas deadline extension | https://www.ahp.id/indonesia-extends-pp-tunas-self-assessment-deadline-as-implementation-framework-continues-to-evolve/ | found | 2026-12-26 | Opened. Law firm, 1 Oct 2026 |
| S61 | Permenkominfo 2/2024 (IGRS) | https://peraturan.go.id/files/permenkominfo-no-2-tahun-2024.pdf | found | 2026-12-26 | Opened. Official |
| S62 | Komdigi postpones IGRS, Katadata | https://katadata.co.id/amp/digital/teknologi/69e2365827af3/komdigi-tunda-sementara-igrs-sampai-investigasi-dugaan-data-bocor-selesai | found | 2026-12-26 | Opened. 17 Apr 2026 |
| S63 | PP 33/2026, personal data (copy) | https://www.datahukum.com/peraturan/PP_33_Tahun_2026.html | found | 2026-12-26 | Opened. Non-government copy |
| S64 | Permenkominfo 5/2020 (PSE registration) | https://peraturan.go.id/files/bn1376-2020.pdf | found | 2026-12-26 | Opened. Official; 2021 amendment not checked |
| S65 | AdMob, age treatment and targeting | https://developers.google.com/admob/android/targeting | found | 2026-12-26 | Opened. Official |
| S66 | AdMob, sensitive category blocking | https://support.google.com/admob/answer/3150953 | found | 2026-12-26 | Opened. Official |
| S67 | USD/IDR, 23 Dec 2026, spot and JISDOR | https://pusatdata.kontan.co.id/news/kurs-rupiah-ditutup-rp-18436-per-dolar-as-jelang-libur-yield-srbi-melejit | found | 2026-12-26 | Opened |
| S68 | Unity 2024 Mobile Growth and Monetization Report | https://unity.com/resources/mobile-growth-monetization-report-2024 | found | 2026-12-26 | Opened via summariser. Ad vendor; global, 2023 data |
| S69 | Pomelo Games case study, Firebase | https://firebase.google.com/use-cases/pomelo-games | found | 2026-12-26 | Opened. Vendor story, no sample size |
| S70 | Kim, Chen, Ram, rewarded ads and engagement | https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4230559 | found | 2026-12-26 | Abstract snippet only; page blocked |
| S71 | Tengyuan, trends in ads removal | https://tengyuan.substack.com/p/recent-trends-in-using-ads-removal | found | 2026-12-26 | Opened via summariser. Independent blog; anecdote |
