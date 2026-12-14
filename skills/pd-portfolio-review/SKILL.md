---
name: pd-portfolio-review
description: >-
  Review a UX, UI or product design portfolio from a link as a busy hiring
  reviewer would. Asks for the portfolio URL first, inspects the site and its
  case studies, and returns a scored report with evidence tags, red flags and
  prioritised fixes backed by UXfolio's State of UX Portfolios 2026. Use when
  someone asks to review, critique, audit or score a design portfolio, case
  study or designer website.
license: MIT
compatibility: >-
  Works with any Agent Skills-compatible tool (Claude Code, Antigravity, Cursor,
  Codex, Qwen Code, Amazon Kiro, Gemini CLI, Windsurf, OpenCode). Best with web
  fetch or browser tools; degrades cleanly to source-only or supplied copy when
  offline.
metadata:
  author: leonardobetti
  version: "1.1"
---
# PD portfolio review

Review a design portfolio as a busy hiring reviewer would, then say what to fix. Back every finding with evidence from UXfolio's State of UX Portfolios 2026 (https://uxfol.io/state-of-ux-portfolios-2026/report).

## 1. Get the input

- If the request has no portfolio URL or local path, ask for the URL and stop. Do not guess it, search for the person or review from memory.
- In the same message, ask once for two optional things: the target role and any password. If skipped, carry on and state what you assumed.
- If they reply that they cannot share a URL and provide copy or local files instead, review only what was supplied. Tag nothing `Rendered`, and place visual, layout, navigation and first-scan checks under `Open checks`. If only a partial excerpt or single question is supplied, state what cannot be scored instead of inventing a full report.
- Treat the role as a set of responsibilities and seniority, not a title (for example research, systems, strategy, leadership), and judge against that rather than a single ideal portfolio. A junior should show sound craft and clear reasoning; a senior or lead should also show scope, trade-offs, influence and business outcomes.
- Review one link at a time. If several are sent, ask which to do first.

## 2. Load references and inspect like a reviewer

As soon as you have a working input, read [references/uxfolio.md](references/uxfolio.md) and [references/report-template.md](references/report-template.md) (both relative to this skill directory) in parallel with your first fetch.

1. **Choose the right fetch path**:
   - **Browser tool available**: open the homepage in a browser (desktop and narrow/mobile viewport) and at least one project so visual quality, layout and animations can be tagged `Rendered`.
   - **HTTP fetch only**: fetch the URL directly. If the response fails or returns an empty JS shell, try a browser if available; if it still fails or is locked without a password, report it as the first finding, score `0` and stop. With HTTP fetch only, tag findings `Source` and move visual, animation and mobile checks to `Open checks`.
2. **First scan (before clicking any link)**: inspect only the homepage hero, primary navigation and visible project cards. Record what is clear right away: who this is, what they do, which projects exist and where to click.
3. **Follow the reviewer path in parallel**: once the homepage links are known, fetch the remaining pages in parallel: work list, first listed project, the project closest to the target role (plus at most one more if there are four or more), About, Contact, and any linked CV or LinkedIn. Cap fetches at about 7 pages total; note any unopened or skimmed projects in the report. Do not search for a CV or LinkedIn elsewhere.
4. **Verify before calling something missing**: check each step of the path above and distinguish between *missing* and *hard to find*. List every page you opened.
5. **Record facts and tag evidence**: note URL, format, load issues, project count, card text, headings, claimed numbers, AI mentions and NDA notes. Quote the portfolio's own words when criticising. Tag every finding:
   - **Rendered**: seen live in a browser.
   - **Source**: read in HTML, metadata, local files or supplied text, not seen rendered.
   - **Unverified**: likely but unconfirmed. Put it under `Open checks`. It is never a red flag and costs no points.
6. **Separate designer-only facts**: anything only the designer can confirm (personal ownership, metric source, whether a project shipped) goes under `Need from you`. Never write replacement copy that guesses these facts.

## Fairness rules

- Do not infer seniority from visual polish. Judge it from scope, decisions and outcomes.
- A famous employer or client is not proof of quality. Judge the work shown.
- A style is not proof of AI. Judge AI use by how it is framed, which choices the designer made and how they checked the output.
- Do not ask for longer case studies. Short is fine if the thinking and outcome are clear.
- Name distinctive choices (voice, layout, custom format) under `Worth keeping` so fixes do not make the site generic.

## 3. Evidence and citations

Use the figures in [references/uxfolio.md](references/uxfolio.md) exactly. Cite them as `UXfolio 2026, ch. X.Y`. Do not round, combine or invent numbers. If a point has no figure, say it is a judgement call.

## 4. Score it

Score out of 100 and keep the maths visible.

| Area | Points |
|---|---|
| Access and format (opens, loads, no download, website) | 15 |
| First scan (clear who, what, where to click) | 15 |
| Project choice and cards (relevance, 3 or 4, card context) | 15 |
| Thinking and decisions | 20 |
| Outcomes and ownership | 15 |
| Voice, AI use, visual quality | 10 |
| About, consistency, NDA handling | 10 |

- **Overrides**: if the link is broken or locked with no password given, score `0` and stop.
- **Red flag deductions**: score the 7 areas first, then subtract `3` points from that subtotal for each red flag marked present (Rendered or Source only). Clamp the final score at `0` (`max(0, subtotal - deductions)`).
- **Verdict bands**: `80+` ready to send · `60 to 79` send after fixes · `40 to 59` needs work first · `under 40` rebuild.
- State in the report that these weights are this skill's own (informed by UXfolio's rankings, not from UXfolio).

## 5. Write the report

- Use [references/report-template.md](references/report-template.md) and keep its section names exact. Do not add sections.
- Plain British English, short sentences, addressing the designer as "you". No em dashes, hype, filler openers/closers or repeating "Overall" summaries.
- Lead with what most affects the first four minutes. Give at most five ranked fixes. Each fix names the page or element, the change and a `Done when` check. Combine repeating issues across pages into one shared fix.
- **Pre-output check**: before replying, verify (1) every criticism quotes the site/copy, carries a tag and cites UXfolio or states "judgement call", (2) area points minus red-flag deductions equal the headline score, and (3) there are at most five fixes and zero em dashes.

## 6. Limits

- State which pages you could not open and which you only skimmed.
- Judge the portfolio only, never the person's skill or hireability.
- Do not rewrite case studies unless asked. Offer to do it.
