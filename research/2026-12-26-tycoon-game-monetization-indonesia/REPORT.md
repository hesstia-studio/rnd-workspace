# How should Project Kiosk make money in Indonesia?

Monetization research report · 26 December 2026, version 2 (adds ad placement and reward tests) · Desk research for a free Android tycoon game ("Project Kiosk" is a codename)

## The answer

**Test a mix of three things:**

1. **Ads players choose to watch**, for a very small bonus: one at the end of a day, one while planning the morning.
2. **One limited forced ad at a natural break**, such as the end of a month. At most one per session, and none in the first session.
3. **One permanent purchase, starting at Rp 29,000**, that removes the forced ad for good and adds something to keep, such as a cosmetic set and a supporter title.

Do not sell in-game money, energy or random items. A paid download is not possible: Google does not let a published free app become paid [S50].

**Expect small income.** Our cautious estimate is about **US$5 to 6 per 1,000 installs** in the first 30 days if everyone plays online, with a range of about US$2 to 16. At 10,000 installs that is around US$50 to 60. Growth in players matters more than fine-tuning the price.

**One urgent item.** Indonesia's child-protection rules (PP Tunas) ask app operators to file a child-risk self-assessment. The deadline is reported as **31 December 2026**, and it may apply even before any ads or purchases are added [S57][S60]. Ask an Indonesian lawyer or the ministry (Komdigi) now.

### How sure are we?

| Part of the answer | Confidence |
|---|---|
| Never put ads in front of core actions | Medium |
| A mix of ads and one purchase | Medium |
| Keeping ad rewards very small | Medium: tested with bots in the game's own simulator, not with players |
| Including the limited forced ad | Low: a reversible experiment, so build it last |
| Whether ads or the purchase will earn more | Unknown until measured |
| Rp 29,000 as the right price | Low: a starting point to test |
| The income estimate | Low: good for comparing options, not for forecasting |
| What the rules say / how they apply to this game | High / Medium |

## Your questions

### What is players' buying power?

Small, and uneven across the country.

- The average employee earns Rp 3.42 million a month. Ages 20 to 24 average Rp 2.67 million [S1][S2].
- Minimum wages range from Rp 2.3 million (Jawa Barat) to Rp 5.7 million (Jakarta) [S3].
- About half of spending goes to food, and the middle class has been shrinking since 2019 [S4][S5].

| Price | Share of one day's pay, lowest provincial minimum | Share, Jakarta minimum |
|---|---|---|
| Rp 10,000 | 11% | 4% |
| Rp 19,000 | 20% | 8% |
| **Rp 29,000** | **31%** | **13%** |
| Rp 49,000 | 53% | 21% |

Own arithmetic from [S3], using 25 working days a month [S12].

### How do they buy?

- In a survey of 590 regular gamers, 27% spent under Rp 50,000 on all gaming **over three months**, and 24% spent Rp 50,000 to 100,000 [S13].
- About 0.47% of people who installed a simulation game through paid ads bought something within 30 days. That is about 5 in 1,000 [S41].
- Simulation games lead downloads in Indonesia, but Mobile Legends and similar games lead spending [S15].
- We found no public data on spend per purchase, or on whether payday, Ramadan or THR lifts game spending.

### Do they prefer ads, top-up, or paying once?

**This is not settled.** The only direct Indonesian figure says over two-thirds prefer watching ads to paying, but it comes from an ad company in 2021 [S16].

Reviews show something more useful. **Players dislike the obstacle, not the ad.** They accept ads they choose, and object when an ad blocks opening the shop or claiming a reward [S21][S24][S29]. Gambling ads and purchases that are charged but never delivered are repeated complaints, even in well-liked games [S21][S23].

### What price is acceptable?

| What players already see | Price |
|---|---|
| Smallest Free Fire / Mobile Legends top-up [S9][S10] | Rp 902 / Rp 1,707 |
| Warung Nasi Goreng, price range per item [S26] | Rp 3,000 to 15,000 |
| Bakso Simulator 1 [S25] | Rp 5,000 to 19,000 |
| Warteg Simulator [S23] | Rp 5,000 to 25,000 |
| **Warung Life Simulator, one-time ad removal** (reported by players) [S21] | **Rp 29,000 to 32,000, often called cheap** |
| Free Fire / Mobile Legends weekly pass [S9][S10] | Rp 30,303 / Rp 32,250 |
| Bakso Simulator 2, ad removal (one player) [S24] | Rp 51,000, called excessive |
| Netflix mobile, one month [S11] | Rp 54,000 |

Start at **Rp 29,000** and test Rp 19,000 to 39,000. These prices show what games charge and what some buyers say. They do not show what your players would pay.

## What each model could earn

Per 1,000 installs, first 30 days, if everyone plays online.

| Model | Low | Middle | High |
|---|---|---|---|
| Chosen ads only | Rp 11,000 | Rp 32,000 | Rp 144,000 |
| Chosen + normal forced ads | Rp 29,000 | Rp 70,000 | Rp 262,000 |
| Purchase only, if every payer buys it | Rp 58,000 | Rp 114,000 | Rp 191,000 |
| **Recommended mix, cautious** | **Rp 49,000** | **Rp 108,000** | **Rp 299,000** |

The cautious row assumes half the usual forced ads and half the expected buyers. Leaving out chosen ads on the first day lowers the middle case to about Rp 92,000.

- **The number that decides it is buyers per 1,000 installs.** About 3 would equal a normal ad load. Nobody publishes this figure for a one-time purchase.
- **Ads earn little here:** about US$0.76 per 1,000 chosen ads and US$0.63 per 1,000 forced ads in Indonesian simulation games. The data is from one ad company and ends in September 2024 [S36].
- **Offline play earns nothing from ads.** Loaded ads expire after about an hour [S38].
- **Other sources disagree with this model.** A regional ad report implies US$20 to 30 from ads alone [S37]. Estimates for the category leader imply stronger purchases than ours [S34]. Both are weak evidence, but they show how wide the uncertainty is.

### What you keep from a Rp 29,000 purchase

| Step | Amount |
|---|---|
| Buyer probably pays, with 11% VAT added | Rp 32,190 |
| Google's fee, 15% (you must enrol) [S47] | − Rp 4,350 |
| VAT on that fee [S49] | − Rp 479 |
| **You keep, before income tax and bank fees** | **about Rp 24,200** |

If the displayed price already includes tax, you keep about Rp 21,800. Check this in Play Console. Google Play pays out from US$100 and AdMob from Rp 1,300,000, so the first payout may take tens of thousands of installs [S51][S52].

## Recommendations

### 1. Give each part its own job

In one experiment, free reward ads cut sales of a paid item that did the same thing by 36.7% [S39]. So nothing you sell should also be free through an ad.

| Part | Gives | Never gives |
|---|---|---|
| Chosen ad (everyone, buyers too) | A small, temporary, capped bonus | Ranking points, or anything the purchase sells |
| One-time purchase | Removes the forced ad, plus cosmetics and a title that work offline | In-game money, ranking points, or the ad bonus for free |
| Supporter packs (later) | More cosmetics | Any advantage |

### 2. Put offers only at natural breaks

| Moment | Chosen ad | Forced ad | Purchase offer |
|---|---|---|---|
| First session | No | No | No |
| Morning planning | One optional boost, once per 7 game days | No | No |
| End of a day | One optional bonus, once per real day | No | No |
| After the month summary | No | At most one per session | Quiet mention |
| End of a run | No | No | Yes |
| Opening, restocking, serving, claiming rewards | Never | Never | Never |
| Rent due and money is short, bankruptcy or failure | No | No | No |

These moments work because the player has just finished something or is already planning. The others would block a core action or sell relief from stress.

Two smaller local games, WarungDes and Warkop, also say they keep full-screen ads out of play time [S27][S28]. Evidence on whether forced ads hurt retention is mixed: one studio saw almost no effect, another reported a 33% drop on day 1 [S69][S71].

Skip the forced ad if the player has just watched a chosen one. Build it with an off switch. If it hurts retention, or a lawyer objects, remove it and sell cosmetics or content instead.

### 3. Keep ad rewards very small

We tested rewards in a copy of the game's own balance simulator. Bots played the same 120 runs per case with and without each reward. The game's own limit for a balance change is 3 points. The table shows the largest rise in the share of runs that reach 2 stars.

| Reward for watching an ad | Every game day | Every 7 game days |
|---|---|---|
| Double the day's profit | +63 points | +13 points |
| 15% off restocking | +72 points | +10 points |
| Free paid promotion, large | Not tested | +12 points |
| 5% off restocking | Not tested | +7 points |
| Cash | +45 points | +4 points (a smaller amount) |
| **Free one-day visitor boost, small** | +22 points | **+4 points** |

**Popular rewards such as double profit and discounts break the balance.** Extra money early in a run grows into more stock and more shop space.

**Use these two rewards:**

- **End of a day:** a small, fixed amount of permanent savings, worth about one item unlock per week. This was sized by arithmetic, not simulated.
- **Morning planning:** a free one-day visitor boost that normally costs a little. It is slightly over the limit, though a gap this small may be chance. Every 14 game days should be safer, but was not tested.

**Three rules:**

- Do not count ad rewards toward the ranking total.
- Limit ads by real days as well as game days, because a skipped game day takes only seconds.
- Say the exact reward first, and hide the button when no ad is ready.

### 4. Make sure no payment gets lost

- Show a "payment pending" state for e-wallet, QR and bank payments.
- Restore the purchase on a new phone.
- Say exactly which ads go away.
- Never make a credit card the only way to pay.

### 5. Build child safety in from the start

"Child" means anyone under 18, so a 13+ game is probably covered [S56][S58].

- No personalised ads, and no advertising ID.
- A parent check before a purchase. This may lower sales.
- Block gambling and loan ads by hand and review ads weekly. AdMob's category filters do not list Indonesian [S66].
- Add a break reminder, a night mode and a safe default volume. Missing these can push a game over the high-risk line even without monetization [S59].

## What else you need to know

**Settle these before switching anything on:**

1. The child-risk self-assessment, reported due 31 December 2026 [S57][S60].
2. How parental consent works in a game without accounts, and whether Google treats Indonesian players aged 13 to 17 as children. New personal-data rules start 16 January 2027 [S56][S63].
3. Registration as an electronic system operator (PSE) [S64].
4. The Indonesian game rating system (IGRS). The rating service is paused, but the regulation still stands [S61][S62].
5. Enrolment in Google's 15% fee tier [S47].
6. Your full address becomes public on Google Play once you monetize [S54].
7. Whether the 0.5% small-business income tax covers a solo game developer. Ask the tax office [S53].

This is a summary of published rules, not legal or tax advice.

## Next steps

| Step | Do this | Decide by |
|---|---|---|
| Now | Ask about the 31 December self-assessment. Open the leading competitor's in-game shop on an Android phone, without buying, to confirm its price | Answers received |
| 1 | Add analytics only | Day-1 and day-7 retention against 21.8% and 3.5% [S41], and how much play is offline |
| 2 | Release the chosen ads, the limited forced ad and the Rp 29,000 purchase | Buyers per 1,000 installs |
| 3 | Turn the forced ad off for half of new players | Retention compared with a drop you agreed in advance |
| 4 | Test Rp 19,000 / 29,000 / 39,000 | Income per 1,000 installs |

Step 3 needs roughly 10,000 installs per group for a clear result. Step 4 needs 15,000 to 30,000. With fewer players, change one thing at a time and treat the result as a hint.

## How this was done, and its limits

- **Method:** six topic searches, 71 logged sources, 60 recorded claims, and two independent fact-checkers who tried to disprove the 25 most important claims. 16 held up, 8 needed correcting and 1 could not be verified. A review panel then challenged the draft and changed the recommendation.
- **Balance test:** 74 cases (6 without rewards) of 120 simulated runs each, at three locations. Bots are not people, and differences of 3 to 4 points may be chance.
- **Not done:** no players were interviewed, and nothing was bought or installed.
- **Weakest points:** ad rates and buyer rates come from companies that sell ad or tracking services. The best competitor example is a viral hit. Games that failed are invisible.
- **Corrections to our earlier study:** the US$3.02 ad rate should not be used for Android, and the "under Rp 100,000" spending figure covers three months.
- **Left unanswered:** when Indonesians spend on games, and what your own players will pay.

