# Counting method, frozen 2027-01-02 before the new pull

**Source.** Apple's documented Search and Lookup API, US store, games only (genre 6014), up to 200 results per term, one request every 3.2 seconds. December data (sort, block, tile, jam, arrow, logic) is reused from `2026-12-29-next-mobile-game-genre`, with its own rules. Google Play app pages (`/store/apps/details`, allowed by its robots.txt), one per second. Google Play's search is disallowed for crawlers and was not used for any count. (One test call was made before the rule was read; nothing from it is used.)

## New genres: terms and rules
| Genre | Terms | Kept if the title matches, or else the first 400 characters |
|---|---|---|
| word | word puzzle, word search, crossword puzzle, word connect | `\bwords?\b|crossword|anagram|wordle` |
| cards | solitaire, card games offline, spider solitaire, freecell | `solitaire|freecell|klondike|tripeaks|pyramid|hearts|spades|rummy` |
| idle | idle clicker, idle tycoon, clicker game, incremental game | `idle|clicker|incremental|tycoon` |
| drop | 2048, drop merge, watermelon merge game, number merge | `2048|suika|watermelon|drop.{0,10}merge|merge.{0,10}(number|drop|fruit|ball)|number.{0,10}merge` |
| arcade | one tap game, endless runner, stack game, hyper casual | `one[- ]tap|endless|runner|\bstack|tap to|hyper ?casual` |
| quiz | trivia quiz, guess the picture, quiz game, guess the word quiz | `quiz|trivia|guess` |
| job | job simulator, shop simulator, life simulator, store simulator 3d | `simulator|\bsim\b` |
| calm | tidy up game, antistress games, satisfying games, organize game | `tidy|organi[sz]|anti-?stress|satisf|asmr|relax|clean` |
| horror | horror game, scary escape game, horror escape room, ghost game | `horror|scary|creepy|ghost|haunted` |

Checked in the order horror, word, cards, quiz, drop, idle, job, calm, arcade; first match wins, title before description. Excluded everywhere: `slots|casino|bingo|poker`. Error rate: 25 random games per genre (seed 7) read by title and first line. One rule revision is allowed.

## Android sample
Per genre: small-publisher games first released on the App Store from 2025-01-01 to 2026-09-30, shuffled with seed 7, up to 75 bundle IDs looked up on Google Play. Installs are the exact count inside the page data, on the day of the pull.

## Score anchors
In `PLAN.md`.

## Results of the checks
**Labels, 25 games per new genre read by title and first line.** Wrong: arcade about 7, calm about 6, drop, idle and job 1 or 2 each, word, cards, quiz and horror 0 or 1. No rule was revised: calm fails the build gate and arcade fails both tests, so neither can win.
**Matching.** Found on Google Play with the same ID: 385 of 1,048 tried. 12 cards and 13 quiz games are too few to judge.
**Size filter.** It lets companies through (one game was from Nexon). Publisher names were therefore labelled as a person's name or not, without seeing installs. A person's name can still hide a team. Groups: `person-publishers.csv`.
**Fresh horror and anomaly sample (amendment in `PLAN.md`).** 62 new games tried, 26 matched, 23 passed the size filter. Person-named publishers: 2 of 17 passed 100,000 installs (12%, range 3 to 34%). The bar was 25%, so the lead did not hold.
**Market directions** were written down after the install counts of sort, block, tile, jam, arrow and logic had been seen, but before those of the other nine genres.
