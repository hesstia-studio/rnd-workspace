# Research Plan: Monetization for an Indonesian Tycoon Game (Android, "Project Kiosk")

- **Status:** Approved (Principal Researcher fixes applied; user approved 2026-12-26)
- **Type:** litreview
- **Goal it serves:** decide the monetization model, price points, loop placement and prerequisites for Project Kiosk in Indonesia.

## What we already know (reused, not re-gathered)

From the closed study `2026-12-15-indonesia-casual-mobile-gamer-behavior`. `[prior S#]` is that study's source number; `[prior-ID]` in the table below means the study as a whole. Confidence labels carry over.

- Ads bring an estimated 55 to 70% of mobile-game revenue in markets like Indonesia (Med; modelled, all-genre, a group of countries) [prior S94].
- 52% of surveyed gamers report in-app purchases or top-up. About half of spenders stay under Rp 100k (Med; all-genre self-report, includes top-up outside Google Play) [prior S97, S98].
- A 2021 vendor survey says over two-thirds prefer watching ads to paying (Low; old and self-interested). **Nothing newer was found.** [prior S96]
- Google Play Indonesia accepts e-wallets, carrier billing and minimarket vouchers (Med) [prior S134].
- **Prior F5** (design inference, Low to Medium): no paid randomness; opt-in rewarded ads that add value, not rescue ads; forced ads rare and outside the first session; a price ladder including one high tier, set from soft-launch data; settle the model before classification, because monetization changes trigger re-classification.
- **Counter-evidence:** IAP-led hybrid-casual titles out-earn ad-led ones globally (Med, proxy) [prior S94].
- Best-month interstitial eCPM was US$3.02 (2024, one vendor, Med) [prior S106]. Telkomsel billing adds about 31% in its worked example, tax included (Med) [prior S126].
- **Missing there, and the reason for this study:** transaction size, payer conversion, rewarded-ad rates for Indonesia, income figures, direct-competitor pricing, and anything specific to our game.

## Design constraints assumed (generic; the game is under a codename)

"Project Kiosk" is a codename. Its specifics are private and kept in the gitignored `corpus/`. The study assumes only this profile:

- a free-to-play Android tycoon game for Indonesia, playable offline, played in runs with natural pauses;
- an in-game economy where money pressure is part of the fun, so selling currency can weaken the game;
- some form of player ranking, so purchases must not buy rank;
- a teen-and-up audience, which includes people Indonesian child-protection rules count as children (under 18).

Bankruptcy or failure is not a default ad slot: prior F5 advises against rescue offers.

## Research questions

| ID | Question | Method that will answer it | Answerable by this study? |
|---|---|---|---|
| Q1 | What buying power do Indonesian Android players have (income, leftover spending, phone price tier, spend on other digital goods)? | Angle A1: BPS, Bank Indonesia, World Bank, device-shipment reports | Partial — population and device-tier figures; no income split for tycoon players; no Android-only income split expected |
| Q2 | How do they buy: share who pay, how much, how often, what they buy, and what triggers it? | Angle A2; reuse [prior-ID] spend brackets | Partial — mostly all-genre self-report dominated by midcore games |
| Q3 | Do they prefer watching ads, topping up, paying once to remove ads, or buying a paid game? | Angle A3; reviews of direct competitors (A4) | Partial — stated preference only, likely vendor surveys; reviews are self-selected |
| Q4 | Which price points are accepted, for a one-time unlock and for small purchases? | Angle A4 (competitor price ranges), A5 (everyday reference prices: data packs, streaming, top-up tiers) | Partial — shows listed ranges and some item prices, not sales at those prices or what our players would pay; that needs a price test |
| Q5 | Which models do direct competitors and comparable tycoon games use, and how do players react? | Angle A4: store listings, reviews, chart ranks, press; corpus notes as leads | Partial — model and reaction are visible; competitor revenue and conversion are not |
| Q6 | What can ads earn in Indonesia by format, and how much does offline play cut it? | Angle A6: ad-network benchmarks; reuse [prior-ID] eCPM | Partial — vendor benchmarks; offline share needs our own data |
| Q7 | Which payment methods matter, and what does the studio keep per sale after Google's fee, tax and surcharges? | Angle A7: Google Play Help, tax regulations, carrier pages; reuse [prior-ID] | Partial — fees, tax and rules are readable; which method our players use, and which fee tier the studio qualifies for, need our own data |
| Q8 | Which rules must be met before switching on ads or purchases (Google Play policy, IGRS re-rating, PSE, PP Tunas and minors, ad content such as gambling ads, developer address display)? | Angle A8: primary texts and policy pages; reuse [prior-ID] | Partial — text can be read; how it applies to us needs Indonesian counsel |
| Q9 | Where in a run-based tycoon loop can ads and purchases sit without harming retention, fairness or the learning goal? | Angle A9: studies and developer data on rewarded ads, pay-to-win and remove-ads offers | Partial — general evidence; the effect in our game needs an A/B test |
| Q10 | When do people spend: payday, Ramadan and THR, weekends, and how early in a player's life? | Angle A10 | Partial — Indonesia-wide seasonality; first-purchase timing likely global |
| Q11 | What could each model earn per 1,000 installs? | Low / mid / high scenario from Q2, Q4, Q6, Q7 and A11. Every input cited or marked as an assumption; show which input flips the ranking | Partial — a sensitivity comparison, not a forecast; Indonesian payer conversion may not exist publicly |
| Q12 | What will **our** players actually pay, and which offer converts best? | None in this study | No — deferred to a soft launch with analytics and a price A/B test |

**Decision-critical:** Q3, Q4, Q5, Q7, Q8, Q9. If effort runs short, trim Q10 first.

## Provided corpus
- `corpus/competitor-notes-warung-games.md` and `corpus/competitor-notes-warung-life-simulator.md` (2026-12-06). They cover monetization, price ranges and reviews of direct warung-theme competitors. Used as leads; each fact is re-checked at its public source because prices and ranks change.
- **Limits:** iOS prices are leads only; confirm on Android or label as iOS. Play ranges do not reveal the remove-ads price. Corpus review percentages are not cited. Corpus inferences (e.g. "strong conversion", remove-ads driving the top-grossing rank) are hypotheses. The corpus never counts as an independent source.

## Search angles
- **A1 — Buying power:** BPS wages and household spending, minimum wage spread, phone price tiers.
- **A2 — Purchase behaviour:** Jakpat, Populix, Snapcart, APJII, Ipsos, YouGov, Google/Temasek, Niko Partners free summaries. Indonesian terms: *top up game, pembelian dalam aplikasi, pengeluaran gamer*.
- **A3 — Ads or paying:** rewarded-ad attitude surveys, Indonesia first, then Southeast Asia. *Iklan berhadiah, hapus iklan, game berbayar*.
- **A4 — Competitors:** Warung Life Simulator, Bakso Simulator 1 and 2, Warteg Simulator, WarungDes, Warkop, Warung Nasi Goreng, plus two or three global tycoon games with a one-time unlock.
- **A5 — Reference prices:** entry prices of data packs, streaming plans, Mobile Legends and Free Fire top-ups.
- **A6 — Ad earnings:** rewarded, interstitial and banner eCPM for Indonesia on Android, fill rate, offline behaviour.
- **A7 — Net revenue:** Google Play service fee, minimum price in rupiah, VAT, carrier surcharge, refunds.
- **A8 — Rules:** Permenkominfo 2/2024, Permen Komdigi 9/2026, PP 17/2025, consent for advertising IDs under the personal-data law, Google Play ads, families and payments policy, blocking gambling and loan ads.
- **A9 — Placement:** rewarded ads and retention, pay-to-win perception, remove-ads conversion.
- **A10 — Timing:** payday, Ramadan, Lebaran and THR spending; days to first purchase.
- **A11 — Scenario inputs:** D1/D7/D30 retention, rewarded-ad opt-in and views per daily player, payer conversion for casual and simulation games; Indonesia, then SEA, then global, labelled.

## Inclusion criteria
- Published 2023 to 2026. Older only for regulation still in force, or when nothing newer exists, labelled.
- Indonesia first. Southeast Asia or global only as a labelled proxy.
- Preference order: primary (law, policy, statistics, listing) > independent survey with a sample size > vendor report > press.
- Ad networks and payment firms are self-interested: capped at Medium confidence, Low when alone.
- Every spend figure states its unit (per purchase, per month or lifetime) and whether it includes top-up outside Google Play. Period totals are never read as item prices.
- Reviews are cited without usernames, as examples and never as market shares.
- No paid reports, no purchases, no sign-ups.

## Success criteria (what "done" looks like)
- Q1 to Q6, Q9 and Q10: two independent sources or a stated gap. Q7 and Q8: one current primary text is enough. Q11: every input traced.
- A comparison of the models (rewarded only; forced ads; one-time remove-ads or premium unlock; consumable top-up; supporter or cosmetic packs; hybrid; paid-upfront as a reference case) against the same criteria: earning potential, fit with the loop, offline fit, fairness, rule burden, build effort.
- A recommended model with a **starting price range to test** in rupiah, showing what the studio keeps, and labelled as a hypothesis.
- A list of prerequisites, and a measurement plan that would answer Q12.
- Each finding maps to a structural lever and says whether it confirms, amends or contradicts prior finding F5. If the evidence supports no structural change to the loop, purchase path or model, the verdict is No-Go: Low Research Leverage. Confirming F5 with stronger evidence is a valid result.

## Risks
- **Midcore skew:** spending data is dominated by Mobile Legends and Free Fire players. Never carry it to a tycoon game without a label.
- **Viral outlier:** Warung Life Simulator reached the charts within days. It shows what is possible, not what is typical.
- **Survivorship:** visible competitors are the ones that lasted.
- **Private material:** this repo is public. Game notes stay in `corpus/`; unreleased plans are not quoted. The game is referred to only as "Project Kiosk" (user decision, 2026-12-26).

## Principal Researcher review
2026-12-26, Mode A. Verdict: **plan needs revision** (6 must-fixes), no re-scoping needed; ready for user approval once applied. All 6 must-fixes and 8 should-fixes are applied above; should-fix 8 was settled by moving the game facts to `corpus/` and using a codename. The revised plan was not re-reviewed.

**User approval:** approved 2026-12-26, with full autonomy to run the study to the end.

> Next: run `/gather-evidence` once this plan is approved.
