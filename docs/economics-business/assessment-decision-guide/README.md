# Assessment Decision Guide: pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: U.S. Office of Personnel Management (OPM), *Assessment Decision Guide* (PDF, 76 pages), cached as `references/official-docs/cache/pdf/opm-assessment-decision-guide.pdf` and registered in `index.json` (fetched 2026-11-29). Printed page = PDF page minus 2; Source cells give the printed page and link `#page=` the PDF page. The PDF prints no date (its internal dates are 2007-07-18), so references read (n.d.).

Why here (2026-11-29, Frank): sources for the redesign of Offer2PR's resume-to-job match score; the site had no knowledge of how personnel selection scores applicants. Section III's Training and Experience (T & E) Evaluations is the method that scores an applicant's experience, education and training against a job's requirements.

## Licence

- The document carries no copyright or licence statement of its own.
- 17 U.S.C. § 101 and § 105, read on copyright.gov (cached 2026-11-29, `urls_kb_us_government_works_2_20261129.txt`): "A "work of the United States Government" is a work prepared by an officer or employee of the United States Government as part of that person's official duties." and "Copyright protection under this title is not available for any work of the United States Government". USAGov's "Learn about copyright and federal government materials" (cached the same day, `urls_kb_us_government_works_20261129.txt`) adds that content on federal sites may include material used with a right holder's permission. So the guide's own text is a U.S. government work, quoted word for word.
- Exception inside the PDF: Table 1 (Validity of Various Assessment Tools Alone and in Combination, p. 8) is "adapted from Schmidt & Hunter (1998). Copyright © 1998 by the American Psychological Association. Adapted with permission." It is not reproduced on the site. Table 2 (Summary of Assessment Methods on Five Considerations, p. 13) is OPM's own, but its text layer is scrambled (columns interleaved), so it is not reproduced either; it is read from the PDF when needed.

## Levels and names

Skeleton agreed by Frank (2026-11-29). Overview, then the guide's sections numbered 1 to 5 (Section I to V), then a page per titled part, numbered n.m in the guide's order:

- 1 Introduction to Assessment: its 5 questions as 1.1 to 1.5, each named by the term it asks about (README, "Names are terms"): 1.1 Personnel Assessment, 1.2 Personnel Assessment Tools, 1.3 Effective Personnel Assessment, 1.4 Competency and Competency-Based Assessment, 1.5 Job Analysis (the question "How do I determine which competencies are needed for the position?" is answered by the job analysis it describes). The question stays in the Source cell.
- 2 Evaluating and Implementing Assessment Tools: its 7 run-in or titled parts, names as printed (2.1 Reliability to 2.7 Ensuring an Effective Assessment Process).
- 3 Overview of Assessment Methods: the 13 methods of its list, in its order (3.12 Training and Experience (T & E) Evaluations). The 8 considerations the section defines before the methods (Validity, Face Validity/Applicant Reactions, Administration Method, Subgroup Differences, Development Costs, Administration Costs, Utility/Return on Investment (ROI), Common Uses) are rows of the section's own page, its group 0.
- 4 Other Assessment Methods: all 4 it lists (Background Evaluation/Investigation, Job-Fit Measures, Physical Ability Tests, Realistic Job Previews).
- 5 Glossary: one page, its 11 terms in its order.
- Section VI Annotated References has no page. The guide's opening Introduction (pp. 1 to 2) is the Overview's source: its first and third sentences are the entry row; its "Sources of Additional Guidance" (five documents) and "Getting Expert Help" name documents and a role, not terms, and have no rows.

Each page's first row is its own subject, quoting the part's opening sentence that says what it is; a part whose opening describes a related idea is marked (context). Section 1 and 5 have no opening sentence: (No definition). Chinese names and translations are this site's own.

## Checking

Every quote was cut out by `build_adg.py` (session scratchpad, not kept) and compared with the PDF's text layer (`pdftotext -raw -enc UTF-8`, page by page, page numbers dropped, whitespace collapsed); only `**` added. The text layer turns some curly quotation marks into U+FFFD (Section IV's “fit check”, Section III's “look-alikes”); those were written as “ ” from the printed page. The same script checked that each Definition and 中文翻译 cell has the same number of bold pairs and that no bold touches another or starts or ends with full-width punctuation.

## Checklist

| Page | Read |
|---|---|
| Overview, 1 to 5 | yes (2026-11-29; the entry and section rows) |
| 1.1 to 1.5 | own row only (2026-11-29); 1.4 also Competency-based assessment; their other named concepts (selection decisions, job analysis in 1.1, predictive validity in 1.2, general and technical competencies, subject matter expert, critical incidents) not yet |
| 2.1, 2.2, 2.4, 2.6 | yes (2026-11-29; 7, 7, 7 and 5 terms after the own row: the sources of random error and the .70 rule (2.1), validity evidence, content and predictive validity, the correlation (validity) coefficient and the .30 rule, combined and incremental validity (2.2), adverse impact, groups, job-related, Uniform Guidelines, the 80% (four-fifths) rule-of-thumb and its computation (2.4), screening mechanism, number of tools, single measure, multiple methods, multiple hurdle approach (2.6)) |
| 2.3, 2.5, 2.7 | own row only (2026-11-29); not yet: online screening of resumes (2.3), standardizing, validation study, realistic job preview (2.7) |
| 3 (considerations) | yes (2026-11-29; the 8 considerations) |
| 3.1 Accomplishment Records | yes (2026-11-29; 9 terms and its 8 considerations) |
| 3.2 to 3.11, 3.13 | own row only (2026-11-29) |
| 3.12 Training and Experience (T & E) Evaluations | yes (2026-11-29; 11 terms and its 8 considerations) |
| 4.1 to 4.4 | own row only (2026-11-29) |
| 5 Glossary | yes (2026-11-29; all 11) |

Left out of 3.1: the length of the rating process (two to six weeks) and the panel of trained raters, which are facts about the procedure, not named concepts (the raters are bolded in the Accomplishment statements row). Left out of 3.12: "application blank" and "Human Resource Specialists", named only in passing; "traditional rating schedule" is the page's own row (the guide's other name for a T & E evaluation). Formal verification is a row on both 3.1 and 3.12, since each section names it for its own method. Each method's References list and the "Sources of Additional Information" paragraph of Section II name publications, not terms.

Left out of 2.1 to 2.6 (2026-11-29): Table 1 (copyrighted, see Licence) and the paragraph explaining its columns; the practical questions of 2.6 (budget, raters, timeframe), which are a checklist, not named concepts; "multi-stage process" in 2.6, the same idea as the multiple hurdle approach row; "passing rate (or selection rate)" is bolded inside the Adverse impact row, not a row of its own.
