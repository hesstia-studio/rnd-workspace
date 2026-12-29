# Evidence: Sort Puzzle Games, a Deep Dive

Confidence labels are ours. Counts come from `data/`. Claims marked "association" do not show a cause.

## Verified claims

### Q1 Players
- E1. No public age or gender figure exists for the leading sort games that we could find. (High that none was found)
- E2. In Japan, two bus sort games peak at ages 35 to 44; one has 64% women, the other about half. Modelled, no sample size, and not tube or shelf sort. (Medium) [S15]
- E3. US puzzle players in general: about 76% women, about 72% aged 35 or older. (Medium for sort) [S6]
- E4. In 596 reviews with four or five stars: fun or addictive 230, challenge 109, relaxing 56, looks 56, few ads 24, sound or touch 11, satisfying 8. (Medium, word counts) [S3]
- E5. People find orderly pictures soothing, and tend to return to interrupted tasks. Neither was tested on a sort game. (Medium) [S19][S20]

### Q2 Rules
- E6. Small-publisher sort games, main ownership rule. 2024-25: 35 of 135 noticed, 25.9% (19 to 34%). 2026: 26 of 206, 12.6% (9 to 18%). (Medium) [S1]
- E7. 2024-25: tubes 10 of 67, 14.9% (8 to 25%); shelves 17 of 47, 36.2% (24 to 51%); p = 0.01. In 2026: 9 of 91 and 6 of 36, no clear difference. (Medium, association) [S1]
- E8. Belts are 9 of 21 sort games on the US top-earning puzzle chart; tubes are 1. (High for that day, hand-labelled) [S2]
- E9. Small belt games in 2026: 4 of 18 noticed, 22% (9 to 45%). (Low) [S1]

### Q3 Loop
- E10. A visible space limit creates the tension. (Medium, expert opinion) [S13]
- E11. Magic Sort detects a lost position and offers one more bottle at that moment. (Medium) [S11]
- E12. SayGames starts with about 100 levels and doubles to 200 when a game shows promise. (High for that publisher) [S14]
- E13. In our own test 1,499 of 1,500 random boards (4 to 12 colours, height 4, two empty tubes) could be solved; with one empty tube 198 of 1,500. (Medium, own test, `data/method.md`) Deciding solvability in general is NP-complete. (High) [S18]

### Q4 Themes and looks
- E14. Material other than liquid, balls or shop goods: 19 of 37 noticed against 16 of 98 in 2024-25; 17 of 89 against 9 of 117 in 2026. **Found after looking.** Holds with linked publishers removed (16 of 34 against 14 of 96; 15 of 87 against 9 of 117). Within tubes in 2026 it is not visible (2 of 18 against 7 of 73). (Medium to Low, association) [S1]
- E15. Food: 2 of 5 noticed in 2024-25 and 4 of 9 in 2026. (Low, tiny groups) [S1]
- E16. Of 24 store pages looked at: 15 glossy 3D look, 9 dark backgrounds, 7 show a timer, all of them shelf, food or block games. (Low, hand-picked) [S5]
- E17. Wool Sort passed 180,000 downloads a day and earned under $40,000 in purchases. (Medium) [S17]
- E18. No controlled test of theme, 3D, sound or vibration in a sort game was found. (High that none was found)
- E19. About 8% of men of European descent have red-green colour blindness. (High, summary only) [S21]

### Q5 Earning
- E20. Hexa Sort about 90% ads; Magic Sort about 24%; Pixel Flow 30 to 40%. Different dates. (Medium) [S11][S13]
- E21. Pixel Flow's $5.99 offer after losing is 25.7% of its App Store purchase income; the $1.99 coin pack is 49.1% of purchases. In Marble Sort, offers after losing bring 1.9%. (Medium) [S8][S10]
- E22. 47 of 75 price lists show a remove-ads item; the middle cheapest one costs $5.99, range $1.99 to $11.99. (Medium) [S4]
- E23. 346 of 595 reviews with three stars or fewer mention ads (58%). (High for the sample) [S3]

### Q6 Fullness
- E24. 840 new sort games in H1 2026, 23% fewer than a year before; purchases up 229%. (High) [S9]
- E25. More than 570 games with pixel, flow or loop in the title came out in 2026. (High) [S7]
- E26. Four "small" publishers share price lists with Falcon Games and one privacy template. (High for the match, Medium for a shared operator) [S4]

### Q7 Combinations
- E27. Both scorers rank a new skin on tube sort first (80 and 78) and shop orders second (66 and 66). (Medium, judgement) `data/combination-score.csv`
- E28. Shop orders: 5 noticed small games, but more than 50 games with the promise. (Medium) [S1]
- E29. Packing so the first customer's item is on top: 17,600 installs for Load the ship!, and Load It Right! is days old. We found none with a market stall and a visible queue. (Medium, small games are easy to miss) [S23][S29]
- E30. Battle: four sort games on Google Play have about 700 to 2,200 installs each; one small game was noticed on iPhone (1,667 US ratings). (Medium) [S1][S23]

### Q8 Countries
- E31. The genre study's order stands: US 94, UK 73, Japan 71. Belt, shelf, tidy and tube games all appear in the US, UK and Japan earning charts. (Medium / Low for third place) [S2][S6]

### Failures (plan requirement)
- E32. Small-publisher sort games under 100 US ratings: Dango Sort 0, Boat Sort 2, Boxed Up 30, Cooking Sort: Zooworld 39, Bistro Bay 41, Nut and Bolt Sort Color Match 58. Three have customer orders, all have a theme. Reasons unknown. (High for the counts) [S1]

### Tea café idea (added after scoring, not scored)
- E33. Thirteen tea or boba sort games found in ten searches; eight released October to December 2026; twelve have under 100 US ratings. No matcha-first sort game found. (Medium, small games are easy to miss) [S31]
- E34. Order Crazy, a drink-order sort game from a larger publisher, has 29,103 US ratings. Water Pour Puzzle, with colour mixing, has 2,815. (High for the counts) [S31]
- E35. Own rule test. Single layers, same setup: 40 of 40 boards can be won and careless play fails 7 of 200 times. Double layers (4 full cups, 1 empty, 4 ingredients, one customer visible): 36 of 40 boards can be won and careless play fails 83 of 180 times. (Medium; shows a working puzzle, not enjoyment)

## Rule result (own)
Control ranks first, so by the plan **no combination is recommended over it**. For the best combination, shop orders: (a) shelves 36.2% against a base of 25.9%, interval includes the base, so "not shown to differ"; (b) passes; (c) fails, with more than 50 games against a limit of ten. Result: **Reposition**.

## Refuted or weak claims
- "Magic Sort has 43% day-1 return": belongs to another game with the same name.
- "Sorting is proven to reduce anxiety": no study of a sort game was found.
- Average return rates of 52, 27 and 14% for sort types: one agent reported reading them, another could not, and the page showed a browser check at the final check. Not used.
- "Shop orders are a fresh idea": the genre study's idea A. More than 50 games already promise it.
- "Small teams win with water sort": the best example, Water Match, probably belongs to a larger group.
