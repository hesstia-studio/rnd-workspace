# Market report: format and accuracy rules

Used by `/market-research`. Reference example:
`research/2026-12-27-steam-card-rpg-market/REPORT.md`.

## Reader

A solo or small-studio designer whose first language may not be English. Use short
sentences, common words and no unexplained jargon. The first page must be enough to act on.
Length: about 6 to 10 PDF pages.

## Sections, in this order

1. **The answer.** The verdict in one or two sentences; a table of question, short answer
   and confidence; how close the decision rule was; "Do these three things first".
2. **Who plays.** Two to four personas, one marked `main target`. Each has profile,
   behaviour, spending, and what makes them leave. Mark every invented or assumed trait.
3. **How full is the market?** Releases per year (chart), share that gets noticed, a table
   of closest competitors with a lesson each, and pain points with what to do about them.
4. **What do they like?** Genre mix, theme and art, music, and willingness to play.
5. **How to earn money.** Model, price by content length, regional prices, what the studio
   keeps, and copies needed at several budget levels.
6. **Which countries first?** Score chart, the top three, risks, and who is not first.
   If the recommendation departs from the score, say so and why.
7. **Plan to launch.** Dates, steps, and a "continue if" test for each step.
8. **How sure are we?** Strong, weaker, missing.
9. **Sources.** `<!--SOURCES-->`, filled in by the build script.

Personas are `<div class="persona">` blocks and charts are `chart` code blocks. The syntax
is documented at the top of `.claude/scripts/build_report.py`.

## Accuracy rules

Each of these caught a real error or a wrong conclusion in an earlier study.

- **Price the game, not the bundle.** Steam's best offer can be a bundle.
  `steam_market.py` corrects this; other sources may not.
- **Quote the price band that contains the recommended price,** not a better-looking one.
- **State the decision rule's result under every fair reading.** If it changes with which
  games are counted, call it a close call.
- **Give a range for small samples** and test how a few borderline games move the result.
- **Association is not cause.** Costlier games are often better made. Tags do not sell games.
- **Count failures too.** Report the median game, not only the hits.
- **Reviews are not sales.** Use 30 sales per review with a range of 20 to 60, and call it
  an estimate.
- **Review language is not country.** English reviews come from everywhere.
- **Newer games have had less time** to collect reviews. Say so beside any yearly trend.
- **Say how each count was filtered,** so another person gets the same number.
- **Never invent** a quote from a real player, a source or a number. Persona quotes are
  invented by design, and the report says so.
- **Check launch dates and platform rules** on the platform's own page on the day of writing.

## Privacy

Committed files carry the codename only. If a competitor uses the product's working title,
do not write that the names match; tell the user in chat. The Discord address stays in the
`DISCORD_WEBHOOK_URL` environment variable. Reviewer names, IDs and full review text stay
out of committed files.
