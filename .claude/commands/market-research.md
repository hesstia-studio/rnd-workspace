---
description: Run a full game or app market study without stopping (personas, saturation and competitors, taste, monetization, top 3 countries) and deliver a plain-English PDF report, a local web page and a Discord copy.
argument-hint: <product or genre> [--platform steam|android|ios] [--no-discord]
---

Run a complete market study for `$ARGUMENTS` and deliver the report. This is the default
for "market research" requests. For other research use `/new-research`.

The study is a normal `Type: litreview` study, so `/close-research`, `/publish-research`,
`/research-board`, and `/draft-prd` work on it unchanged. This command replaces the
separate `/new-research`, `/gather-evidence`, `/synth-findings`, and `/review-research`
steps for market studies. Read `.claude/references/market-report.md` first: it holds the
report format and the accuracy rules, and it is binding.

**Consent.** Running this command approves the plan gate and one Discord post of the
finished PDF. It does not approve a commit, a push, a purchase, an account, or a post
anywhere else. Ask the user only if the product cannot be identified.

## Defaults

| Setting | Default |
|---|---|
| Platform | the one the product targets; if unknown, Steam for PC games |
| Questions | the five in step 2, always all five |
| Report | `REPORT.md`, `REPORT.html` and a PDF, in plain English |
| Delivery | local URL on 127.0.0.1, plus the PDF to Discord unless `--no-discord` |
| Budget | free sources only |

## Steps

1. **Read the product.** Find its design files (this workspace, or the user's other
   project folders) and read them. Note the loop, length, look, state, and open decisions.

2. **Scaffold.** Create `research/<YYYY-MM-DD>-<slug>/` with `README.md`, `PLAN.md`,
   `sources.md` and `corpus/`, using the litreview templates in
   `.claude/commands/new-research.md`. Register and bind it per
   `.claude/references/active-research.md`, and refresh `BOARD.md`.
   - **Privacy.** This repo is public. For an unreleased product, choose a codename and use
     it in every committed file. Real name and design facts go only in
     `corpus/PRIVATE-game-facts.md`, which is gitignored.
   - **Questions.** Give each a `Q#` and an honest `Answerable?` value:
     1. Who are the players: behaviour, profile, spending? (personas)
     2. How full is the market, and who are the closest competitors, released and upcoming?
     3. What do players like: theme, art, music, genre mix? Will they play this product?
     4. Which business model and price fit, and what does the studio keep?
     5. Which three countries come first?
     Add one for what players would pay for this product itself. It is always
     `No — deferred to a demo and a price test`.

3. **Lock the rules before looking at data.** Write into `PLAN.md`: what counts as
   traction, how comparables are chosen (include small and failed ones), the country
   weights (default: demand 35, demand against language size 15, price level 20,
   translation cost 15, access and risk 15), and a Go / Reposition / Stop rule that names
   exactly which games it counts. Dispatch the Principal Researcher (Mode A) on the plan
   and apply its must-fixes. Then continue without waiting.

4. **Collect.** Run independent threads in parallel, but only one process per website.
   - **Steam:** `.claude/scripts/steam_market.py` (`census`, then `summary`, then
     `reviews`) with `--out <study>/corpus/data`. The census is slow: run it in the
     background.
   - **Agents,** at most four: players and taste; business and launch; countries;
     closest competitors. Give each the question, the source rules, and a notes file in
     `corpus/notes/`. Ask for a link, date, sample size and confidence on every claim.
   - **Other platforms:** store pages, public charts and developer reports. Say in the
     report what could not be counted.
   - If a site blocks automated access, do not work around it. Record it as a limit.

5. **Check the evidence.** Compare your count with an independent one. Open the original
   source of every figure the report will rely on. Move refuted claims to their own section.

6. **Write.** `sources.md`, `evidence.md`, then `SYNTHESIS.md` in the litreview format of
   `.claude/commands/synth-findings.md`, including the coverage table, `F#` design
   implications with structural levers, and `## Gaps & caveats`. Save aggregated tables in
   `data/`; never review text or reviewer details. Then write `REPORT.md`.

7. **Challenge it.** Dispatch one independent reviewer with the roles in
   `.claude/personas/research-skeptic.md`, `domain-expert.md` and `evidence-auditor.md`.
   It re-runs the numbers and checks `REPORT.md`, `SYNTHESIS.md`, `evidence.md` and the
   privacy rule. Verify each objection before applying it, since reviewers also make
   mistakes. Fix the report and record `## Peer Review` in `SYNTHESIS.md`, stating that it
   was one combined pass.

8. **Build and look.**

   ```
   py -X utf8 .claude/scripts/build_report.py research/<study> --pdf <Short-name>-REPORT.pdf
   ```

   Render the PDF pages to images and read them. Fix cut tables, bad breaks and
   overlapping labels. Search the committed files for the product's real name.

9. **Deliver.** Serve the study folder on 127.0.0.1 on a free port, detached, and check
   that the page loads. Unless `--no-discord`, write a summary of under 1,200 characters to
   the session scratchpad and send it:

   ```
   py -X utf8 .claude/scripts/send_report.py <study>/<file>.pdf --message <summary.txt>
   ```

   Send once. If delivery is not confirmed, tell the user instead of sending again.

10. **Report** in the chat: the verdict first, one line per question, what to do first,
    the limits, the PDF path and the URL. Put anything private, such as a clash with the
    product's real name, here and not in the report. Update the README log and `BOARD.md`,
    then offer `/close-research` and `/publish-research`.
