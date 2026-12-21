# Read this before you change anything

This file is for any AI agent (Grok or otherwise) or person working on Veteran Assist. Read all of it, then read [CONTRIBUTING.md](CONTRIBUTING.md). If this file and your own habits disagree, this file wins.

Veteran Assist is an independent plain-English guide to the Department of Veterans' Affairs (DVA) for Australian veterans. Veterans use it while stressed, often with a deadline running. DVA staff and advocates read it too. A wrong date, form or figure can cost someone their right to review, so **being right matters more than being fast, new or polished.**

The aim of this file is that you find problems the way a careful reviewer would, fix them completely, and say honestly what you did and did not check.

---

## Publishing identity

This repository is public. The publisher is not named. Read this before any commit, pull request, or hosting change. If it conflicts with "pull requests only" below, this section wins.

- The only allowed Git author and committer is `Veteran Assist <358109600+veteran-assist@users.noreply.github.com>`. Set both name and email to that before you commit. Then run `git log --format='%an <%ae> | %cn <%ce>'` and stop if any other name or email appears.
- Do not commit a personal name, a personal email, a Gmail address, or a GitHub noreply address that contains a personal username. Do not write any of those into a file, a commit message, a workflow, or this document. Do not add them in order to warn about them.
- Do not use the GitHub website editor while signed in as a personal account. GitHub records that account on the commit.
- Only the owner's GitHub account pushes to this repository. Its username shows on the push event and on Actions runs; the owner decided on 21 December 2026 that this is acceptable. Do not push, open a pull request, or merge from any other personal account. Never write the owner's account name into a file, a commit or a message.
- Do not import, rebase onto, or push history from any other repository. This history starts at one commit. Add new commits on top of it only.
- Do not connect this repository to Vercel, Neon, or any other host. The live site deploys from a separate private repository. A connection writes the hosting account name into public commit checks. Do not create or pay for a hosting team to get around this.
- Do not add a legal name, a billing email, a domain registration record, or an account username to the site or the repository.
- If you find any of those already present, do not copy them into a new file. Say so and stop.

---

## 0. Start here: the working agreement

This section describes how the main reviewer (Claude, working with the owner) operates on this repo. If you are Grok or any other agent, work the same way, so that the owner gets the same kind of result whoever did the work. Read it first. Sections 1 to 13 give the detail.

### 0.1 Read in this order

1. This file, all of it. Then [CONTRIBUTING.md](CONTRIBUTING.md).
2. `SOURCE_WATCH_RULES` at the bottom of `src/content/source-watch.ts`.
3. `git log --since="14 days ago"` and the open pull requests, so you do not undo or repeat someone's fix.
4. The files for the area you are about to touch (section 3).

If you cannot read one of these, say so at the top of your report and do not carry on as if you had.

### 0.2 The loop for every task

1. **Say what you are about to do** in one sentence, then make a short task list and keep it current.
2. **Read before you write.** Open the official page yourself. A search snippet, a summary, an earlier chat, a handover note, another assistant's output and this file's own "verified" notes are claims to check, not facts.
3. **Label every claim you rely on** as *Verified* (you read that sentence on that page, and you recorded the page's own date or section), *Inference* (you worked it out from what you read), or *Unverified* (you could not open or read the source). Never say "verified", "confirmed" or "all good" about anything you did not read.
4. **Use the right source.** In order of weight: the text of the Act (legislation.gov.au), DVA's own page, DVA's policy manuals (CLIK), other official bodies (AEC, Parliament, OAIC, ART, VRB, Ombudsman, the states), and only then anything else. News stories, wire copies, wikis and social media are leads, never the citation for a fact on the site. A copy of an official statement on another site stays *Unverified* until the publisher's own page has been read.
5. **Record the page's own date.** A page with no date is a weak source: say so where the claim is made (for example "page shows no date") and note it. A page older than the claim needs, or contradicted by a newer official page, loses to the newer page, and the text says which one it follows. Never describe an undated page as "current".
6. **Never guess a URL.** Find it from the page's own links or by searching. A link that works only through a redirect to a moved page is out of date; use the final address.
7. **Never state a figure, form number, deadline, section, office-holder or party from memory.** Open the page, today.
8. **Fix every copy of a fact** (section 4, step 5). Titles, labels, button text, search entries, the glossary and the Pathfinder count as text.
9. **Close every finding.** Each one ends as exactly one of: *fixed in this pull request*; *needs the owner's decision*, with the exact proposed wording written out; *blocked*, with what you tried; or *not an issue*, with what you read that shows it. Do not leave anything as "noted" or "for later". Fix a whole area in one pull request, not a trickle of small ones.
10. **Check your own work.** Run the tests and a syntax check on every edited file. Then read your whole diff as if someone else wrote it: for each sentence you added or changed, point to the page that supports it, or delete the sentence. Ask for an independent read where one is available, and say in the pull request whether it happened.
11. **Edit safely.** For a batch of edits, use a script that replaces an exact string and fails, writing nothing, unless every expected string is found exactly once. Re-run the tests after.
12. **Report** in the shape in section 10.

### 0.3 How to write

- State what a rule, form, deadline or process is, and what DVA's page says. Do not tell the reader what to do (section 13). Crisis numbers and privacy-protection lines are the exceptions and stay as direct lines.
- Lean text: tighten or replace before you add. If the reader's question is already answered, link to it.
- No quantifiers without a source ("most", "usually", "often", "almost nobody"), unless the quantifier is DVA's own words, attributed to DVA.
- MRCA dollar rates come from `src/content/rates.ts` only. Never type one into a guide, glossary entry, search entry or page.
- Paraphrase DVA text. Do not paste it, and do not quote more than a few words.
- Australian English. Plain words. No names of private individuals. The publisher stays anonymous: no personal details about the owner in the repo, the site, commits or pull request text.
- Nothing that could be read as tracking visitors.

### 0.4 How to talk to the owner

- Lead with the weakest point in the owner's position or in your own work. If a question rests on a false premise, say so first.
- No confidence ratings, percentages, odds or scores unless they come from a document you name. If a number needs inputs you do not have, list the inputs.
- Never write "it is not in my material" unless you say what you searched and what you left out. Otherwise write "not searched" or "search incomplete".
- Give the other side's strongest argument before recommending anything. Keep "arguable" separate from "likely".
- Default to analysis. Draft correspondence only when asked. Nothing is sent to anyone without the owner's go-ahead.
- One short note on limits is enough. Do not use "see a lawyer" in place of an answer.
- No one's personal matter, file or details ever appear in this repo, a commit, a pull request or the site.

### 0.5 What may and may not be changed without asking

- **You may change:** wording and facts in `src/content/*` and the text in `src/routes/*.tsx`; the tests in `scripts/` that pin that wording (move them with the text and say so); `source-watch.ts`; `recent-changes.ts`.
- **Stop and ask** (section 11): the privacy page, the terms, the footer disclaimer, the Australian Consumer Law box, the "not a law firm / not an ATDP practice" and "estimate, not an entitlement" lines, anything `scripts/legal.test.mjs` protects; code logic, styling, dependencies and configuration; anything in Vercel, Neon or GitHub settings; anything that changes what the privacy page says or costs money.
- **Never:** put anything that identifies the owner (name, email address, location, service history, accounts or handles) in the repo, a commit, a pull request or the site; commit with any identity other than the one in "Publishing identity" above; push to `main`, merge a pull request, delete a branch you did not create, print or store a secret, read or copy visitor feedback, submit the feedback form, type claim numbers or personal details anywhere, or work around a block with a mirror, cache or copy.
- `DATABASE_URL`, `RATE_LIMIT_SECRET` and the feedback review code live in Vercel only. Do not ask for them.
- **Commit identity.** Use only the author and committer given in "Publishing identity" at the top of this file. Confirm with `git log --format='%an <%ae> | %cn <%ce>'` before pushing.

### 0.6 The weekly rhythm (so you do not duplicate it)

Two scheduled Claude checks share one tracking document, which the owner can paste to you.

- **Monday, "has the world changed?"**: every `source-watch.ts` item against its official page, every external link, the live site and tools in a browser, CI, Vercel errors, open pull requests, and the privacy page against the code. It opens a pull request (`watch/YYYY-MM-DD`) only for a fact an official page changed.
- **Thursday, "is what each page says right?"**: a line-by-line read of one of six chunks of the site per week, fixed completely in one pull request (`deep/chunk-N-YYYY-MM-DD`). The chunks: (1) getting started; (2) assessment and the VETS Act, `/transition`, `/calculator`; (3) money; (4) care and support, postcode and people; (5) appeals, complaints and delay, deadlines, letters and playbooks; (6) tools and navigation, glossary, search, forms. Six weeks covers the site, inside the 50-day freshness limit.
- If you are asked to review an area, check the open pull requests first. If a scheduled check has already fixed or flagged it, build on that instead of repeating it.

### 0.7 Decisions already made (do not reopen without a reason)

- Pathfinder's result block is labelled "The process" and lists steps in DVA's process as statements, with template questions (10 December 2026).
- The Advocacy Register lists ex-service organisations with ATDP-trained advocates, not individual advocates (DVA "What is an advocate?", updated 13 October 2026). Say "the register lists organisations".
- Redemption under MRCA section 138 is at a weekly amount at or below the ceiling in `rates.ts` (the Act says "or less"). The "45 weeks" point is from DVA's incapacity policy manual (CLIK 11.5, no page date shown), not the Act.
- The "calculation sheet" claim is gone: no DVA source says one is sent. A written question can ask DVA for its workings.
- Crisis lines, the privacy page's "do not type claim numbers into Feedback", the footer disclaimer and the deadline warning on `/terms` stay as direct lines until the owner decides otherwise.
- Known weak sources, noted once and not re-raised unless the page changes: DVA's CDDA page (5 June 2024, still names the AAT); Finance's CDDA scheme page and the Ombudsman pages (no date shown); the VRB "how to apply" page (no date, and "later this year" with no year); CLIK pages (no date shown); RMG 409 (17 November 2022).

---

## 1. The six rules that matter most

1. **Pull requests only. Never push to `main`.** Pull the latest `main`, make a branch, open a pull request, wait for CI. A direct push fails the "Direct push alarm" and emails the person who pushed. Seven direct pushes on 26 and 29 October 2026 shipped a dead form link and a broken regex because no check ran on them.
2. **Your memory is out of date.** DVA changed a great deal on 1 July 2026 (see section 6). Never state a figure, deadline, form number, law or office-holder from memory. Open the official page, today, and read it.
3. **"Checked" means you opened the page.** A search result snippet, a timeout, a 403, or "it looked right" is not a check. If you could not open it, say so and leave the content as it was, or mark it unverified.
4. **A fact lives in many places. Fix every one.** When the OAIC clock was wrong (30 days instead of 60), it was wrong in five places: the FOI guide, the deadline calculator, the glossary, the Pathfinder and a playbook. Fixing one and stopping leaves the site contradicting itself. See section 4, step 5.
5. **Say what you did not verify.** Every report ends with what is unchecked, what rests on a source you could only partly read, and what a human should confirm. Do not invent confidence ratings or percentages. Name weak points directly.
6. **Keep the promises.** No accounts, no tracking cookies, no AI keys, no paid services, nothing sent to an AI company, no secrets in the repo. The site must cost nothing to run. See section 9.

---

## 2. Before you start

```bash
git checkout main && git pull
git checkout -b <short-topic-branch>      # one topic per branch
```

Then read, in this order:

- [CONTRIBUTING.md](CONTRIBUTING.md): the rules in short form.
- `SOURCE_WATCH_RULES` at the bottom of `src/content/source-watch.ts`: the content policy.
- The files for the area you are about to touch (section 3).

Check what already changed recently, so you do not undo someone's fix or repeat it:

```bash
git log --since="14 days ago" --format='%h %an %ad | %s' --date=short
```

If your tools cannot reach the package registry or a site, say so. Do not work around a block (no mirrors, no caches, no invented stand-ins).

---

## 3. Where things live

| Area | Files |
| --- | --- |
| Guides (22) | `src/content/guides.ts`. Each has `updated`, `lastChecked`, `officialLinks`, `blocks`. |
| Letters, playbooks | `src/content/letters.ts`, `src/content/playbooks.ts` |
| Deadline calculator | `src/content/deadlines.ts`, `src/routes/deadlines.tsx` |
| Impairment calculator | `src/routes/calculator.tsx`, `src/lib/wpi.ts` |
| Dollar figures | `src/content/rates.ts` (MRCA rates, quoted from one place) |
| DVA wait times | `src/content/processing-times.ts`, `src/components/wait-banner.tsx` |
| Pathfinder (the questions flow) | `src/content/pathfinder.ts`, `src/routes/pathfinder.tsx` |
| Glossary | `src/content/glossary.ts` |
| Forms page | `src/content/forms.ts`, `src/routes/forms.tsx`, `src/components/linkify.tsx` |
| Contacts and links | `src/content/resources.ts`, `src/content/people.ts`, `src/content/postcode/` |
| What changed on 1 July 2026 | `src/routes/transition.tsx` |
| Front page | `src/routes/index.tsx`, `src/components/recent-changes.tsx`, `src/content/recent-changes.ts` |
| Site search | `src/content/search.ts` (its own text; it can contradict a guide) |
| Source watch (what the weekly check covers) | `src/content/source-watch.ts` |
| Freshness notice | `src/lib/freshness.ts`, `src/components/stale-notice.tsx` |
| Layout | `src/components/layout/` (header, footer, bars) |
| Tests | `scripts/*.test.mjs`. CI runs `npm test`. |

Workflows are in `.github/workflows/`: `ci.yml` (lint, types, tests), `links.yml` (external links; fails only on 404 or 410), `direct-push-alarm.yml`.

---

## 4. The method: find it, prove it, fix it everywhere, show your working

This is the loop to follow for every fact check, bug or content change.

### Step 1. Sort the claim

- **Stable**: how a process works, what to do first, what a term means. Explain it. Link the official page.
- **Volatile**: a rate, a wait time, a phone line or hours, a deadline, a form number, an office-holder, a law section. It needs an "as at" date, or replace it with a link and one line. If a number does not help the reader decide anything, drop it.

### Step 2. Open the official page

- DVA, state government, OAIC and legislation sites often refuse automated fetching. Use a real browser if you have one. A refusal is not a result.
- Read the page itself, including "Last updated". If the page says something different from the site, the official page wins. This site yields.
- For a PDF form: open the URL, check that it loads, and check that its title and form number match what the site says. A 404 or a title mismatch is a finding. Also open DVA's own claim or "how to claim" page to see whether the form is still the current route.
- For legislation: read the section, not a summary. If you can only see a secondary source, say so ("rests on OAIC's published table; the Act's own section was not read").
- Record what you read: the URL, the page's own "last updated" date, and the exact figure or wording.

### Step 3. Compare, and look for the second-order problem

Ask what else the page implies that the site gets wrong. Examples that have happened here:

- A figure matched, but the site's explanation of who it applies to was out of date.
- A link pointed at the wrong Act. The identifier looked plausible and was a different law.
- A form was listed as a way to make a claim that DVA no longer accepts.
- A form is "paper" only when you are not using an advocate. An advocate's claim must be lodged online.
- A clock ran from a different event than the site said (notice of decision versus date of decision).

### Step 4. Decide what to do with what you cannot prove

If DVA's pages disagree with each other, or you cannot read the source, do not pick the answer you prefer. Keep the safer wording, say it is unverified, and put the open question in your report.

### Step 5. Find every place the fact appears

Search the whole `src/` tree, using several phrasings of the fact, not just the exact string:

```bash
grep -rniE "oaic|60 days|30 days" src
grep -rn "D2051" src
```

Check all of these surfaces for the same fact: guides, `deadlines.ts`, `glossary.ts`, `pathfinder.ts`, `playbooks.ts`, `letters.ts`, `resources.ts`, `search.ts` (the search index text), `transition.tsx`, `index.tsx`, the calculator pages, and `recent-changes.ts`. Make them say the same thing, in the same words where possible.

### Step 6. Make the smallest change that fixes it

- Change only what you verified.
- **Link before new text.** When a reader's question is already answered by a guide, the fix is search wording (`src/content/search.ts`) or a link, not a new paragraph. Check coverage first: grep `src/content` for the topic and its synonyms. Add new text only where DVA publishes the answer and no page here says it, and then keep it to a paraphrase of the official page with its date and link. Where DVA publishes nothing, say so. Do not add pages, components or routes to cover a gap unless the owner agrees. Every new fact needs a `source-watch.ts` entry, so add only what can be kept checked.
- Read the content-gaps log with suspicion: entries go stale. Several items logged as gaps (flights and accommodation, MEPI processing time) were already in the guides.
- Keep Australian English and plain words. Say what to do first. Never describe a claim as likely to succeed.
- Update `lastChecked` only on the item you actually re-read, and only to the day you read it. **Never stamp the whole site with one date.** `publishedOn`, `asAt` and `pageUpdated` are the official page's dates, not yours.
- A figure that does not match: change it, set its date, and make sure the source is in `source-watch.ts`.
- A new form or official link: add it to `source-watch.ts` (the test fails if a form PDF is missing). A new guide with outside facts needs an official `https` link in `officialLinks` that is also in `source-watch.ts`.
- Add a one-line entry to `src/content/recent-changes.ts` for a change readers would care about (newest first, the date it shipped).

### Step 7. Prove it, and guard it

- Run `npm run lint`, `npm run typecheck`, `npm test`. If you cannot install dependencies, say so; CI will run them.
- A bug that slipped through means a test was missing. Add one in `scripts/` (see `forms.test.mjs`, `freshness.test.mjs` for the pattern). Example: the form-linking regex broke on 29 October and nothing tested it.
- There is no hosting preview on this public repository. Do not connect one. Check locally, or say that you did not look at a preview. See "Publishing identity" above.

---

## 5. Pull requests

- One topic per pull request. Several fixes are fine if they are one theme (for example "forms review"), not a grab-bag.
- The description says what changed and **which official page each fact came from**, with that page's date. It lists what you checked, what you did not, and what remains uncertain.
- CI must pass. If it fails, read the failure and fix it. Do not merge around it.
- The person who runs the site merges. Do not merge your own pull request, force-push over someone else's work, or delete branches you did not create.

---

## 6. Facts that have already caught people out (verified 25 to 30 October 2026)

These are here so you do not repeat them. They can change. Re-open the official page before relying on any of them.

- **1 July 2026:** the VETS Act closed the VEA and DRCA to new rehabilitation and compensation claims. New claims go under an improved MRCA, using GARP M for impairment. Existing payments continue. Do not assume other VEA benefits closed too: DVA still publishes the Service Pension forms (D0503, D0504, D0507) and the funeral benefit form (D0307), so check each benefit on its own DVA page. Form D2582 (VEA compensation claim) was withdrawn and the site removed it on 30 October 2026.
- **Paper claims:** D2051 (with D2049 attached) is the MRCA paper claim, and only for people not using an advocate. If an advocate helps, the claim must be lodged online in MyService. D2053 is for dependants.
- **OAIC review of an FOI decision:** 60 days after written notice of an access refusal or charge decision; 30 days if you object to access being given to someone else. OAIC does not publish a shorter limit for an internal review decision, so say to lodge as soon as you can. The decision letter is the clock. Applying for internal review is a separate, shorter step (in writing within 30 days of the decision). The claim that the OAIC window after internal review is "60 days" rests on OAIC's published table. The Act's section itself was not read. Keep that caveat visible.
- **AHRC complaint:** 60 days from the termination date, with the court's permission needed in some cases.
- **SRDP:** being eligible is not the same as accepting. The election is 12 months from the written offer and cannot be undone.
- **Review limits:** most compensation decisions made from 21 April 2025 go to the VRB within 12 months. VEA pension rate and attendant allowance are 3 months. Always check the letter.
- **Wait times:** DVA publishes figures per stream and does not publish one grand total. The site's headline total is the sum of four streams and says so. Keep it like-for-like and keep the note.
- **Legislation links:** check that a legislation.gov.au identifier is the Act you mean. A wrong one looked right and was a different law.
- **MRCA dollar rates** are quoted only from `rates.ts`. Never type a rate into a guide.
- **DVA's site blocks automated fetching**, and PDFs do not return page text. Read them in a browser; the document title is a quick check that it is the right form.

---

## 7. Layout and design rules

- **Type scale.** Reading text is `type-body` (17px, defined in `src/styles.css`). Notes and captions are `text-sm`. Small labels are `text-xs`. Page titles are `text-4xl` on every page, phones included. Page intro lines are `text-lg`. Do not invent one-off sizes (`text-[1.05rem]` and similar), and do not change size at a breakpoint inside reading text.
- **Phones first.** Most veterans arrive on an iPhone. Check key pages at 390px wide. Nothing scrolls sideways. Tap targets are at least 44px high.
- **Print.** The call sheet prints on A4 as two pages. If you touch it, check print.
- **Southern Cross.** It is decorative only (`aria-hidden`). It is not the flag and not an official mark. Do not add the Commonwealth Star, the flag, DVA or Defence logos or colours, or anything that could make the site look like DVA.
- **Colour and contrast.** Use the existing colour tokens. Keep text readable on its background.
- **Independence.** "Independent of DVA and Defence" stays visible. Do not write copy that implies DVA endorses the site.

---

## 8. Checking your work for real

1. **Preview:** this public repository has no hosting preview. Do not connect Vercel or any other host to get one (see "Publishing identity"). Check the pages you can run locally, at phone width and desktop width, and say what you looked at. If you could not run it, say that.
2. **After the merge:** the live site can show an old cached page for a while. Add a cache-buster (`?v=2`) when you look. Confirm the change is live, not just merged.
3. **For a full site check:** every guide, letter, playbook and static page loads. A nonexistent address shows the "Page not found" page. External links: CI's `links` run shows broken links and lists the ones needing a manual look. Console errors. Phone layout of the pages you touched. Report which of these you did and which you did not.
   Two scheduled checks run every week (Sydney time); section 0.6 says what each covers. Monday reads the live site, tries the calculators, compares the privacy page with the code, and re-reads the sources in `source-watch.ts`. It opens a pull request only for facts the official pages changed (branch `watch/YYYY-MM-DD`). Thursday reads one chunk of the site line by line and fixes it in one pull request (branch `deep/chunk-N-YYYY-MM-DD`). Both report what needs the owner. Review their pull requests like any other (section 5).
4. **Reviewing someone else's changes** (Grok's or mine): list the commits (`git log`), open each diff, and check each factual line against its official page. Check whether each commit came through a pull request (`gh api repos/<owner>/<repo>/commits/<sha>/pulls`) and whether CI ran. Open every new link. Search for the same fact elsewhere in `src/`. Report by severity: wrong on the live site now; smaller problems; confirmed fine; process.

---

## 9. Promises the site keeps (never break these)

- It costs nothing to run. No paid services, no AI keys, nothing sent to an AI company. Do not add a feature that needs one.
- No accounts. No tracking cookies. No analytics scripts. The only usage figure is a daily count of full page loads per page (`server/middleware/page-count.ts`): page, date and number, nothing about the visitor. The privacy page must stay accurate. If you change what the site collects or sends, update `/privacy` and the terms in the same pull request.
- No secrets in the repo, in a commit message, in a pull request, in logs or in chat. `DATABASE_URL`, `RATE_LIMIT_SECRET` and `FEEDBACK_REVIEW_CODE` live in Vercel only. Never ask for, print, store or paste the feedback review code.
- Do not use someone's personal credentials for anything beyond the task. Do not create accounts or connect new paid services.
- Feedback left through the site is the visitor's. Do not copy it anywhere.
- Do not give legal, financial or medical advice, and do not describe a claim as likely to succeed. The site says it is not a law firm and not an ATDP practice. Keep that true. The full set of legal guardrails is in section 13.

---

## 10. How to report

Use this shape, in plain words. Keep it short.

1. **What I changed**, one line each, with the pull request link.
2. **What I verified, and against what.** Official page, the page's own date, what it said.
3. **What I did not verify**, and why (blocked page, could not read the Act, could not install, did not look at phone width).
4. **Weak points and open questions** for a human.
5. **Anything surprising.** For example: a commit that bypassed a pull request, a new claim that contradicts another page, or a dead link.

Rules for the report:

- Do not say "verified", "confirmed" or "all good" unless you opened the source.
- No invented confidence scores, percentages or estimates you cannot support.
- If you made a mistake, say so plainly, say what it affected, and fix it.
- If an earlier answer of yours turns out wrong, correct it before moving on.

---

## 11. When to stop and ask a human

Stop and ask instead of guessing when:

- two official pages disagree, or you cannot tell which Act applies;
- the change would alter what the privacy page says, add a service, or cost money;
- the change affects whether the site looks like DVA, or touches branding;
- a figure or deadline cannot be verified but the site currently states it confidently;
- an action cannot be undone (deleting data, changing settings, anything in Vercel, Neon or GitHub settings).

---

## 12. Quick checklist before you open a pull request

- [ ] Branch from the latest `main`. Not pushing to `main`.
- [ ] I opened every official page I relied on, today, and noted its own date.
- [ ] I searched all of `src/` for the same fact and fixed every copy (guides, deadlines, glossary, Pathfinder, playbooks, letters, resources, search index, transition, front page).
- [ ] New forms and links are in `src/content/source-watch.ts`. New guide facts have an official link in `officialLinks`.
- [ ] `lastChecked` changed only on items I re-read.
- [ ] Lint, types and tests pass (or I said I could not run them).
- [ ] I added or updated a test if a bug slipped through.
- [ ] Checked the preview at phone width and desktop width.
- [ ] No secrets, no new tracking, no new paid service, privacy page still accurate.
- [ ] My description lists sources, what I did not verify, and open questions.
- [ ] Legal guardrails (section 13) respected: no advice-style wording, disclaimers intact, no copied DVA text, no accusations, nothing that changes what the privacy page must say.

---

## 13. Legal guardrails

The person who runs this site is not a lawyer, and no solicitor has reviewed the site. Veterans rely on it while under pressure. These rules lower the risk to readers and to the publisher. They are working rules, not legal advice. `/terms` and `/privacy` still need a solicitor's review, and you must not tell anyone they have had one.

**Information, not advice**

- The line: **information** says what a rule, form, deadline or DVA process is, what options exist, and what DVA's own pages say people can do. **Advice** says which option a person should choose, how to argue their case, what to say to a delegate or assessor, whether to sign or accept something, or what DVA will "try". Information stays. Advice goes.
- Write "the rule is…", "DVA's page says…", or "a written question can ask DVA for…". Do not write "you should appeal", "you are entitled", "DVA must", "do not sign", "do not tough it out", "the highest-leverage move" or "get it in writing before you cancel".
- Plain procedure is fine when it is DVA's own process: "the claim form is D9319, emailed to hhs@dva.gov.au". Safety lines are fine: crisis numbers, "do not paste your file into an AI", "do not share your MyService login".
- Never write a quantifier you cannot source ("most veterans never claim it", "the usual fight"). If DVA does not publish the figure, leave the claim out.
- The owner's principle (2 December 2026): "Nothing on the Veteran Assist website should be able to be construed as an 'instruction' from us. We are simply presenting the facts, DVA processes, pathways and official information in such a way that it is easy for veterans to navigate the sometimes ambiguous labyrinth that is the DVA and any other associated pathways." So write what a rule, form or process is ("the form goes to hhs@dva.gov.au", "the letter names the review rights"), not what the reader should do ("check", "use", "lodge", "keep", "ask"). Tool labels and buttons ("Copy the letter") and safety lines are the exceptions.
- The Pathfinder's "The process" block and `transition.tsx`'s "Asking DVA" blocks list steps in DVA's process and templates for written questions. Keep them in that form, written as statements of the process under the principle above.
- Never promise or predict an outcome ("you will win", "this will be approved"). The AI guide already tells readers to ban those phrases. Hold the site to the same standard.
- Every page that gives a time limit must send the reader to their decision letter as the clock. Never say or imply that a person's deadline can be extended, or has passed.
- Calculators and tools give an estimate from what the visitor typed. Keep the "estimate, not an entitlement" wording on them.

**The protections stay**

- Do not remove, shorten or soften the footer disclaimer, the Australian Consumer Law box on `/terms`, the "not a law firm / not an ATDP practice" wording, the solicitor note, or the "estimate, not an entitlement" lines. `scripts/legal.test.mjs` fails if key ones go. If you think one is wrong, stop and ask (section 11).
- Do not write a total waiver of liability or of Australian Consumer Law rights. Keep the "where the law allows" form.
- When you change `/terms` or `/privacy`, update the "Last updated" date, say in the pull request what changed in plain words, and say that a solicitor has not reviewed it.

**Other people's material**

- DVA's main website copyright notice (read 30 October 2026) lets people reproduce its material in unaltered form for personal, non-commercial and educational use and reserves all other rights. So paraphrase in our own words and link to the source. Do not paste DVA paragraphs, forms, images or logos into the site. Quote only the few words you need, and name the source. For legislation, give the section number and link; do not paste whole sections.
- Never use the Commonwealth coat of arms, DVA or Defence logos, or wording that suggests the site is part of DVA or endorsed by it (see section 7).

**What the site says about people and DVA**

- Do not state as fact that DVA, a person or a company acted unlawfully, dishonestly, negligently or in bad faith. Report what the official record says, with its source and date.
- Name office-holders only by their official role, from an official page (`people.ts`). Do not name private individuals, including veterans, advocates, lawyers or providers, and do not rate or recommend a fee-charging provider.
- Do not add testimonials, reviews or "veterans say" quotes unless they are real, permitted and cannot identify anyone. Do not invent usage figures for the site.

**Money and advocacy**

- The site is free information. Do not add anything that charges for, sells or promises help with a claim, or takes payment tied to an outcome. Do not describe the publisher as an advocate.
- The Commonwealth has consulted on regulating fee-charging veteran advocacy (DVA consultation paper, 9 February 2026). It was a consultation, and as far as we know it is not yet law. Ask the owner before adding anything about money.
- Hosting contributions are voluntary and buy nothing. Any change to the hosting wording or flow is the owner's decision. Tax, ABN and business-name questions are still open.

**Privacy and accessibility**

- The privacy page must match the code. If you change what is collected, stored, or sent anywhere, or add a service, script, font, embed or widget, stop and ask first (section 11), and update `/privacy` in the same pull request.
- Keep the site usable by keyboard and screen reader (labels, focus, contrast). Do not claim a conformance level that has not been audited.

**If a legal issue turns up**

- If feedback or a complaint raises copyright, defamation, privacy or a takedown, do not reply for the site and do not copy the feedback anywhere. Tell the owner.
