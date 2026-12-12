# Developing Occupational Questionnaires: pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: U.S. Office of Personnel Management (OPM), *Developing Occupational Questionnaires* (PDF of 45 PowerPoint slides), cached as `references/official-docs/cache/pdf/opm-developing-occupational-questionnaires.pdf` with its text layer beside it as `.txt` (slide N starts at `=== page N ===`), registered in `index.json` (fetched 2026-12-12). Slide number = PDF page; Source cells give the slide's title and number and link `#page=`. The slides print no date (the file's internal dates are 2012-09-24 and 2013-05-06), so the reference is "n.d.".

Why here (2026-12-12, Frank): the source for how a self-rating question put to a job applicant should be written. Offer2PR's apply box asks applicants whether they have done each requirement of a posting; the count after launch (development diary #393, report 11) showed that applicants whose occupation matches the posting answered "yes" to every question. The site had the method (Assessment Decision Guide, 3.12 Training and Experience (T & E) Evaluations) but nothing on writing the questions. Frank chose this document as the main source and the GOV.UK pages (UI/UX, GOV.UK Service Manual and GOV.UK Design System) for the two points it does not cover: not asking for what is already known, and branching on earlier answers.

## Licence

- The slides carry no copyright or licence statement of their own (checked in the text layer: no "copyright", "©", "licence", "rights reserved" or "permission").
- Same ground as the Assessment Decision Guide (its README, "Licence"): a work of the United States Government, 17 U.S.C. § 101 and § 105.
- Exception inside the file: slide 44 ("One Final Thought") quotes a 2004 Rocket-Hire paper, a third party. It is not reproduced on the site.

## Levels and names

Skeleton agreed by Frank (2026-12-12; names in the source's own words, no Chinese in brackets). Overview, then the three parts of the slides' agenda (slide 2) numbered 1 to 3, then a page per titled slide or run of slides, numbered n.m in slide order:

- 1 Background and Context (slides 3 to 9): 1.1 Occupational Questionnaire (the slide "What is an Occupational Questionnaire?", named by the term it asks about), 1.2 Benefits of Occupational Questionnaires, 1.3 Challenges of Occupational Questionnaires, 1.4 Setting Up for Success. Slides 4 (Impact of Automation) and 5 (Current Hiring Context) describe U.S. federal hiring and name no term: no pages.
- 2 Steps in Developing Occupational Questionnaires (slides 10 to 35): the four topics of slide 11, with the slides' own numbers 1 to 4 as 2.1 to 2.4 (2.1 Developing an Assessment Plan, 2.2 Assessing Minimum Qualifications, 2.3 Writing Items, 2.4 Selecting a Rating Scale).
- 3 Implementation Issues (slides 36 to 43): 3.1 Design a Verification Process, 3.2 Evaluating the Process, 3.3 Infrastructure, 3.4 Red Flags. Slides 44 (the third-party quotation) and 45 (contact address) have no pages.

Each page's first row is its own subject. The slides are bullet lists, not sentences: a row quotes each bullet it uses as its own quoted string, side by side (the site's form for list items, as on the alis and Fluent 2 pages). Parts 1 and 3 open with a title slide only: (No definition). The entry row and 2.4's own row describe a related idea and are marked (context). Chinese names and translations are this site's own.

## Left out, and why

- 2.1: the sample assessment plan of slide 18 (a filled-in table for one U.S. grade level).
- 3.1: the rest of the sample verification statement of slide 39 (U.S. statutes and its three answer options).
- 1.2 to 1.4, 2.2, 3.3: own row only, and that row quotes every bullet of the slide, so nothing of these slides is missing; the concepts their bullets name (face validity, KSAs, test security, subject matter expert, job analysis) have rows in the Assessment Decision Guide where that guide defines them.

## Checking

Every quote was cut out by `kb_question_design.py` (kept in the Offer2PR checkout, `.claude/verify/m393/`) and compared with the text layer, slide by slide: lines that are only the slide number dropped, a line ending in a hyphen joined to the next (self-report, job-specific), the bullet character dropped, whitespace collapsed; only `**` added. The same script checks that both cells of a row carry the same number of bold phrases, that no two touch, and that no full-width punctuation stands at the edge of a Chinese bold phrase. The source's own slip "more complicated that it is" (slide 23) is kept as printed.

## Checklist

| Page | Read |
|---|---|
| Overview, 1 to 3 | yes (2026-12-12; the entry and part rows) |
| 1.1 to 1.4 | own row only (2026-12-12) |
| 2.1 Developing an Assessment Plan | yes (2026-12-12; 10 rows after the own row: content areas and their six criteria, target weight, total number of items, items per content area) |
| 2.2 Assessing Minimum Qualifications | own row only (2026-12-12) |
| 2.3 Writing Items | yes (2026-12-12; 13 rows after the own row: action verb, formula, item writing tips, and the five pitfalls each with its better form) |
| 2.4 Selecting a Rating Scale | yes (2026-12-12; 8 rows after the own row: generic and customized rating scales, the pros and cons of each from slides 30 to 33 named "<scale>: pros" and "<scale>: cons", formats, additional tips) |
| 3.1 Design a Verification Process | yes (2026-12-12; follow-up assessments, agency verification policy, sample verification statement) |
| 3.2 Evaluating the Process | yes (2026-12-12; one row per question of the two slides) |
| 3.3 Infrastructure | own row only (2026-12-12) |
| 3.4 Red Flags | yes (2026-12-12; low score variability, returned certifications; the other two flags have no explanation on the slide) |

## Not done yet

- No figures inside the entry, like the other entries of this kind on the site (checked 2026-12-12: Assessment Decision Guide, alis, Job Bank, JEL, Fluent 2, ARIA Authoring Practices Guide and Microsoft HAX Toolkit have none). Drawn only if Frank asks.
- The Economics and Business Overview figure is not changed: it draws only JEL and its 19 classes, and none of the section's other entries (alis, Assessment Decision Guide, Job Bank, MBA, PCM Marketing Management Body of Knowledge) is on it. Putting this entry on it would mean regrouping the whole section, which is Frank's decision.
