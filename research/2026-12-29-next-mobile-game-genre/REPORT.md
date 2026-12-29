# What to build next: sort puzzle, match-3, or something else?

Market research report · 29 December 2026 · Desk research for "Project Next" (a codename)

## The answer

**Build a small sort puzzle, not a match-3. But don't make another water sort, and don't plan to buy players with ads.** Sort is growing fast and new games still reach its charts. The biggest games buy players with ads, so a very small studio needs a fresh idea, free players, or a publisher.

| Your question | Short answer | Confidence |
|---|---|---|
| Is the heatmap right? | Yes about direction: sort and merge up, match-3 down. Don't trust the exact dollars | High / Low for size |
| Sort or match-3? | **Sort.** Of 120 match-3 games released in early 2026, no new one earned $100,000 in a month [S8] | High |
| Is another genre better? | **Block puzzle is just as good on paper,** and even 4 points ahead. We chose sort because you already have a casual puzzle in testing | Low: a tie |
| Who is it for? | Women over 35 who play to relax, but want a real puzzle | Medium for puzzle, unknown for sort |
| How to earn? | Ads that players choose, a few forced ads, and a $2.99 "no ads" purchase | Medium |
| Which countries? | Test in Indonesia. Earn in the **US, UK, then Japan** | Medium / Low for Japan |

**Our verdict is "reposition", which means: yes, but change the idea first.** This is a close call, and you should know how close. Before collecting data we set a rule: "go" if a genre is growing, small teams get noticed at least as often as in the middle genre, and the top games don't depend on advertising.

- **Read one way, sort is a "go", and the only one.** It is growing, and it passes the second test by one point.
- **Read the strict way, no genre is a "go", and block wins on points** (86 against 82). The difference is one game, Match Factory, which our word rule counted as sort.

We picked sort for reasons outside the rule: a second block-type game would compete with your own, and new block games nearly doubled in a year. **Building nothing new until your current games are launched is also a good choice.** The first step below costs only three weeks.

**Do these three things first:**

1. Make **three small prototypes in three weeks**, 20 levels each. Ideas are in section 3.
2. Show them to 8 people who like puzzles. Keep only the one they continue without being asked.
3. Send the best one to a publisher's test programme. Voodoo Academy accepts solo developers and offers $600 for the first three prototypes [S24].

## 1. What the heatmap says, and what it hides

The picture was made by a consultant, Anton Slashcev, with AppMagic data. It isn't an AppMagic report, and it doesn't say which months or stores it covers [S5]. We checked it against other sources.

| Genre | Heatmap | Other sources | Our reading |
|---|---|---|---|
| Sort | +160%, $814M | +229% in the first half of 2026 [S7]; +170% in the year to May 2026 [S11] | Really growing |
| Merge | +56%, $2.42B | +65% in the year to May 2026 [S11] | Growing, but one game takes about a third [S6] |
| Match-3 | -6%, $3.87B | -0.4% [S8] and -2% [S11] | Large, flat, and closed to new games |
| Block | not shown | +46% in the first half of 2026 [S7]; +176% in the year to May 2026 [S11] | Growing as fast as sort in one source, and very crowded |

**Three things the picture hides:**

- **Ads are missing.** It almost certainly counts purchases only. Sort games earn at least as much from ads [S12], so sort is bigger than it looks.
- **Growth isn't the same as a chance for you.** Merge grew by $870M, but merge games need 8 to 12 people for 6 to 9 months before a first test [S48].
- **The whole market is shrinking** (-4%). A growing genre inside a shrinking market can turn quickly.

## 2. Who plays: three personas

These people are invented, but built from evidence. **Nobody has published the age or gender of sort players, so we use puzzle players in general.** Names, quotes and lines marked "assumed" are our own.

<div class="persona"><h3>Linda, 47, Ohio: the Evening Unwinder <span class="tag">main target</span></h3>
<p class="q">"I want to put something in order before I sleep."</p>
<table><tr><th>Profile</th><td>About 76% of US puzzle players are women, and about 72% are 35 or older [S27]. <em>Assumed: iPhone, job and family.</em></td></tr>
<tr><th>Behaviour</th><td>Plays mainly to relax: 84% in one survey, though its sample is unclear [S29]. <em>Assumed: plays on the sofa and in bed.</em></td></tr>
<tr><th>Spending</th><td>Usually nothing. About 2 in 100 US puzzle players who came from an ad buy something in 30 days [S17]. Might pay $2.99 to remove ads.</td></tr>
<tr><th>Leaves when</th><td>The game gets dull (45%), or shows too many ads (43%) [S30].</td></tr></table></div>

<div class="persona"><h3>Dewi, 26, Surabaya: the Gap Filler <span class="tag">your test player</span></h3>
<p class="q">"Five minutes on the bus. No Wi-Fi needed, please."</p>
<table><tr><th>Profile</th><td>69% of women in an Indonesian survey prefer puzzle games [S47]. <em>Assumed: mid-price Android phone, limited data.</em></td></tr>
<tr><th>Behaviour</th><td>Plays to fill free time (82%); only 36% play for the challenge [S47].</td></tr>
<tr><th>Spending</th><td>Very rarely. In similar matching games, about 1 in 200 buys within 30 days [S17]. Pays with attention: she watches ads for a reward.</td></tr>
<tr><th>Leaves when</th><td><em>Assumed: long ads, a large download, or a game that needs internet.</em></td></tr></table></div>

<div class="persona"><h3>Marcus, 38, Manchester: the Level Climber <span class="tag">your likely payer</span></h3>
<p class="q">"If I lose, it should be my mistake, not the game asking for money."</p>
<table><tr><th>Profile</th><td><em>Assumed throughout: plays two or three sort games at the same time.</em></td></tr>
<tr><th>Behaviour</th><td>Wants the right level of challenge, like 46% of puzzle players [S30].</td></tr>
<tr><th>Spending</th><td>Buys a continue or coins at a hard level. The $4.99 "continue" offer is a top seller in leading games of this type [S35].</td></tr>
<tr><th>Leaves when</th><td>Levels seem impossible without paying. This complaint is common in recent Pixel Flow reviews [S3].</td></tr></table></div>

## 3. How full is the market?

```chart
{"type": "stacked", "title": "Games we found on the US App Store, by release year", "series": ["Sort", "Screw and jam", "Block"], "rows": [["2022", 47, 20, 33], ["2023", 69, 57, 42], ["2024", 116, 222, 39], ["2025", 140, 175, 57], ["2026", 283, 171, 105]], "note": "Only games that Apple's search returned for six search terms per genre, so the real numbers are much higher. 2026 is counted to 28 December. Own count [S1]."}
```

**It is full, and similar games arrive together.** Tidy Room, a tidy-up game, came out on 18 November. Six weeks later it was the number 1 free puzzle game in the US. Four similar games on the same charts came out between 18 and 25 November [S2]. Pixel Flow is another case: five other games among the ten best earners of its type now use its idea [S13]. AppMagic counted 840 new sort games in half a year, and more than 2,000 new block games [S7].

**Do small teams get noticed?** We counted games by small publishers from 2024 and 2025, and how many reached 1,000 US ratings.

| Genre | Small-team games | Got noticed | Likely range | Why it isn't the whole story |
|---|---|---|---|---|
| Match-3 | 31 | 32% | 19 to 50% | Few dare to try, and none of the new ones earn well |
| Merge | 52 | 31% | 20 to 44% | Needs a real team |
| **Sort** | 139 | **27%** | 20 to 35% | Leaders advertise heavily |
| Block | 57 | 25% | 15 to 37% | One game, Block Blast, leads. About 13% of these games may be in the wrong genre |
| Tile | 106 | 25% | 17 to 34% | Purchases are falling |
| Screw and jam | 259 | 21% | 17 to 27% | Its big games earn less than in 2025 |

**Read this table with care.**

- **The ranges overlap, so no genre is clearly easier.** Sort wins on growth, not on this number.
- **These rates are too hopeful.** Apple's search shows popular games first, and some "small" publishers have a larger company behind them.
- **The typical small sort game has only 58 US ratings.** Among those released in 2026, it has 8 so far.
- **The 2026 numbers are lower for everyone,** because these games are new: tile 18%, jam 17%, sort 13%, block 11%. Sort isn't ahead here.
- **Noticed doesn't mean profitable.**

**Why sort still beats match-3:** 14 of the 18 sort games on the US top-earning puzzle chart came out in 2025 or 2026. For match-3 it is 0 of 17 [S2]. We labelled these games by hand. Other sources draw the line differently: AppMagic counts Block Out as a block game [S13].

### Your closest competitors

| Game | What it is | US ratings | Lesson |
|---|---|---|---|
| **Pixel Flow** (Aug 2025) | Sort coloured pigs on a moving belt to clear a picture | 185,000 | Started a new type. **Its studio was bought by Scopely for over $1 billion** [S7]. Purchases still fell 27% in one quarter [S13] |
| **Magic Sort** (2024) | Water sort with events and bosses | 806,000 | The water sort leader. Ran 2,678 different ads [S51]. Don't fight it directly |
| **Marble Sort** (Oct 2025) | Marble sort inspired by old pinball | 82,000 | **Made by a two-person studio, with Voodoo as publisher** [S25]. Over $17M in purchases [S7] |
| **Tidy Room** (Nov 2026) | Put things in the right box | 102,000 | A new theme can climb in six weeks, and it won't be alone |
| **Water Match** (Sep 2025) | Water sort with calm, satisfying sounds | 118,000 | A small publisher can still grow with an old idea |
| **Travel Sort** (Oct 2025) | Shelf sorting with a holiday theme | 27,000 | Reviewers like the game and complain about its ads |
| **Goods Challenge** (2024) | Sort goods on shop shelves | 18,000 | Steady, not a hit |
| **Fallmatch** (Aug 2026) | Block puzzle by a solo developer | not checked | 100 downloads in its first month. Then about $500 of ads brought about 1,600 installs [S22] |

### What players complain about

We read recent US reviews of six sort-type games. Of 166 reviews with three stars or fewer, 91 mention ads [S3]. The table also uses reviews of Screwdom and Royal Match.

| Pain point | Seen in | What to do in your game |
|---|---|---|
| An ad after almost every level | Block Out, Travel Sort, Tidy Room | No forced ads in the first 10 levels, then at most one every three levels (our starting guess) |
| **Buying "no ads" also removes the helpful ads** | Screwdom | Remove forced ads only. Keep the ads players choose |
| Levels that seem impossible without paying | Pixel Flow, Screwdom | Let a small program play every level to prove it can be won. Never sell the only solution |
| Timers that spoil a calm game | Block Out | No timer in the main mode |
| The game isn't what the ad showed | Royal Match | Show only real gameplay |

### Three prototype ideas

These are our design ideas, not findings. Each keeps the easy rule of sort and changes one thing.

| Idea | The new part | Why try it |
|---|---|---|
| **A. Pack the stall** | Sort goods into a small shop. **Order matters:** what goes in last comes out first when customers arrive | Shelf sorting is known, planning for customers is new. You can reuse your studio's art |
| **B. One-tray tidy** | Tidy a messy room with only one tray in your hand. Finished rooms stay finished | Uses the tidy-up wave, with a calmer pace. Risk: the wave may end first |
| **C. Sort with a clue** | Each shelf has a rule to work out, such as "nothing red beside blue" | Mixes sort with logic. More thinking, fewer copies |

**We would start with A.** It is the hardest to copy with a new skin, because the rule itself is different.

## 4. What about other genres?

| Genre | Our score | Why not first? |
|---|---|---|
| **Block puzzle** | 86 | **Four points above sort, which we count as a tie.** It also stays ahead in most of our re-checks. Not chosen because it would compete with the casual puzzle you already have, and new block games nearly doubled in a year |
| **Sort** | **82** | **Our choice** |
| Screw and jam | 76 | Harder to build, and its leaders are slowing. Bus and parking games are the part still growing |
| Logic puzzles (arrows, Queens, sudoku) | 75 | No growth figure that fits the genre. With the best growth score it would reach 87, with the worst 67. See below |
| Arcade | 67† | Purchases up, downloads down 18% [S14] |
| Tile match | 62 | Good for ads, falling for purchases |
| Merge | 58 | Needs a team, a story and weekly events |
| Match-3 | 39 | A lean version costs $300,000 or more, says one studio that builds them [S49] |
| Idle RPG, tycoon, farming | 47†, 33†, 27† | Slower growth, dear players, or too much content |

Scores are out of 100, with weights fixed before we collected data. † These were only checked quickly, on three of the five criteria.

**The logic puzzle trap.** One solo developer earns over $10,000 a month from ads in his puzzle apps, led by the Queens-type game Crowns, and spent nothing on marketing at the start [S21]. But many others now try the same. We found 64 logic games from 2025 and **431 from 2026**. Among small-team games from 2026, only 1 of 92 Queens-type games got noticed, and none of the 65 nonograms or 34 sudokus. **Arrow puzzles are different:** 24 of 136 got noticed (18%), more than sort's 13% for the same year [S1]. For 2024 and 2025, all logic games together reached 24%. If sort fails your test, try an arrow puzzle next. We added this genre after seeing the charts, so treat it as an extra check.

## 5. What do they like?

- **Theme can make players cheaper to win.** One puzzle game changed only the art in its ads and store page. It got 38% more installs per ad view on iPhone, and cost 20% less per install on Android [S32]. This is one agency's own story, but the test is cheap to copy.
- **A clear physical feeling sells the game.** Leading games use water, yarn, sand, marbles and goods. We found no proof that one material is best.
- **Challenge and calm belong together.** Easier levels for players who were about to leave brought more of them back the next day, in a test with 330,000 players [S56].
- **Sound, story and decoration:** we found no good test for sort games. Don't spend on them before the prototype works.
- **AI-made pictures are a risk.** About 4 in 10 US and UK gamers say AI makes them less likely to play [S33]. They weren't asked about puzzle games. Some reviewers do notice it, so check every icon and screenshot by hand.

## 6. How to earn money

| What | Price | Note |
|---|---|---|
| Ads players choose | free | A hint, an extra tray, a second chance |
| Forced ads between levels | free | Few, and never at the start of a level: Google limits this [S45] |
| Remove forced ads | **$2.99**, about Rp 29,000 in Indonesia | Same price as a leading water sort game [S34] |
| Coins | from $1.99 | Common first price in this genre [S35] |
| Continue or starter pack | $4.99 | Add only after players return |

Both stores keep about 15% from a small studio [S36][S37][S38].

### Why you can't buy your way in

| For 1,000 Android players | US or UK | Indonesia |
|---|---|---|
| You might earn from ads | $200 to $700 | about $30 |
| You might earn from purchases | about $80 | about $8 |
| **Total** | **about $280 to $780** | **about $40** |
| Cost to buy them with ads | **$3,450 to $4,810** | **$260** |

This is a rough estimate from advertising companies' figures [S17][S18][S19]. We assume each buyer pays once, $5 in the US or $1.80 in Indonesia. The exact numbers are uncertain, but the gap is so large that the conclusion holds: **every bought player loses money** at this level of income.

So there are two realistic paths:

1. **Free players:** short videos, a good store page, and being recommended by the stores. To earn $500 a month, you need about 650 to 1,800 new US or UK players a month, or about 12,500 in Indonesia.
2. **A publisher:** they pay for the ads and take a share. The odds are low. In China, Voodoo tested 250 prototypes and fully published 6 [S25]. Before you sign, check who owns the game and which costs they take out first.

**Our advice: spend under $500 in cash until real players come back on day 7.** Most solo games earn very little. One maths puzzle reached 25,000 players and made about $120 [S22].

## 7. Which countries first?

```chart
{"type": "bars", "title": "Country score, out of 100 (blue = our three)", "highlight": ["United States", "United Kingdom", "Japan"], "rows": [["United States", 94], ["United Kingdom", 73], ["Japan", 71], ["Canada", 66], ["South Korea", 64], ["Germany", 63], ["France", 53], ["Indonesia", 48], ["Brazil", 43], ["Mexico", 42], ["Philippines", 31], ["Thailand", 29]], "note": "Weights set before the analysis: demand 35, demand compared with population 15, price and ad income 20, translation 15, access and risk 15. The points are our judgement from [S6][S17][S39][S40][S41][S59]. The US came first in every weighting we tried."}
```

| Order | Country | Why | What it needs |
|---|---|---|---|
| **1** | **United States** | Largest puzzle market and best ad income. No translation | An iPhone version too: Crowns had about four times more iPhone downloads than Android [S21] |
| **2** | **United Kingdom** | Same English version, strong puzzle growth [S59] | A consent message for ads [S44] |
| **3** | **Japan** | Very high spending per person [S6] | A careful Japanese version and store page |

**Third place is uncertain.** Canada beats Japan if all criteria count equally, and it comes free with the English version. We also didn't check Japan's or Canada's rules in detail. Decide on Japan only after the English version works.

**Indonesia is your laboratory, not your income.** You know the players, and 500 of them cost about $130 through ads. But 1,000 players there may bring only about $40. The Philippines is similar and plays in English. **Brazil can wait:** it now requires a local representative [S58].

**Rules:** if children may play your game, the US needs parents' permission before you collect their data [S42]. Indonesia's child-safety self-assessment is due on **31 December 2026** [S46]. Check now whether it covers the games you already have.

## 8. Plan to launch

| When | What | Continue if |
|---|---|---|
| Now | Finish the launches you already started. The new game gets spare time only | They no longer need you every day |
| January 2027, 3 weeks | Three plain prototypes without art, 20 levels each | At least 5 of 8 testers go on past level 20 without being asked |
| February | Best prototype: two themes, short videos, send to two or three publishers | One theme clearly wins. A "no" from publishers isn't a stop |
| March to April | 100 levels, each proven winnable. Small launch in Indonesia and the Philippines, 500 new players | 30% or more return on day 1, and 8% or more on day 7 |
| May to June | US and UK, on Android and iPhone | Reviews of 4.5 or more, and few complaints about ads |
| After that | Japanese version, coins and offers | The US and UK already earn something |

**Stop if fewer than 20% return on day 1 after two rounds of fixes.** These lines are our judgement. For comparison, Indonesian puzzle players who come from ads return at 34% on day 1 and 10% on day 7 [S17]. The middle game in Asia, all genres, gets 17.5% and 2.7% [S20].

## How sure are we?

- **Strong:** sort is growing and match-3 isn't; new match-3 games don't earn; buying players costs more than they bring. The chart counts are our own, but from one day in a holiday week.
- **Weaker:** the noticed rates, the income per 1,000 players, and the country points. Choosing sort over block is our judgement, not a result.
- **Missing:** who plays sort games, how well a normal sort game keeps its players, and what publishers require today. We also don't know what players would pay for *your* game. Only a test can show that.
- We used iPhone ratings because Google doesn't publish enough for a count like this. For sort games, Android installs followed the same order quite well. But we could match only 22 of the 75 games we tried, and those are the more successful ones [S4].

## Sources

All checked in December 2026. Some reports were read through a newsletter, and several come from companies that sell advertising. The study's source list says which.

<!--SOURCES-->
