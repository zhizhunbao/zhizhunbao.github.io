# IRCC, Work in Canada Temporarily: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: the hub page "Work in Canada temporarily" of Immigration, Refugees and Citizenship Canada (https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html) and the pages its five groups link to. Built 2026-12-07 at Frank's request (「先补知识库」「按骨架建」), as the source for Offer2PR diary #401 (whether a cover letter says the applicant needs the employer's help with a work permit).

Status (2026-12-07): every row of levels 1 and 2 is written. Definitions are the pages' own sentences, read from the cache and checked word for word by `references/official-docs/check_quotes_work_canada.py` (42 rows, 0 problems; the script was probed twice: one changed word and one removed bold were both caught).

Filling rule (Frank, 2026-11-14): levels 1 and 1.1 are always filled; deeper levels when a need comes up. Rows added below level 2 so far, each after the row it belongs to and without a number: Labour Market Impact Assessment (LMIA) under 2.1, Bridging Open Work Permit (BOWP) under 3.4, Francophone Mobility Work Permit under 3.6, Positive LMIA under 5.1.

License: Canada.ca's terms allow non-commercial reproduction with the title and the source named (read on 2026-11-08 for the first IRCC page; not read again today).

Levels and numbers:

- 0. Overview: the hub's own first sentence, then a row per group.
- 1 to 5: one page per group of the hub, in its order (Apply for a work permit, Types of work permits, Applications for work permits with special instructions, After you get a work permit, Canadian employers). The second level is the hub's linked items, as rows of the page (1.1 to 1.6, 2.1 and 2.2, 3.1 to 3.6, 4.1 to 4.7, 5.1 to 5.6). Names are the hub's link texts in title case.
- Not numbered: the hub's subheading "Extensions or changing conditions" above 1.5 and 1.6 (it has no link and no page), and the tool link "Not sure what kind of work permit you need?" under group 2.

How rows quote:

- A group or item whose page opens with a general sentence rather than a definition is "(context)" (1., 1.1, 1.2, 1.3, BOWP). Groups 4 and 5 are "(No definition)": the hub names them only as headings.
- A sentence that runs into a bulleted list is quoted with the list items after the lead-in, in source order, without the list markers (1.5, 2.2, 5.4, Positive LMIA). Nothing else is changed; only `**` is added, the source's own bold is dropped and a link inside a sentence keeps its text.
- 4.1 and 4.5 are pages of Employment and Social Development Canada, and are cited so.
- All references are "n.d.": the date a page shows is its date modified.

Cache: batches `urls_kb_work_permit.txt` (the hub and ESDC's foreign workers hub), `urls_kb_work_permit_pages.txt` (the 27 linked pages and Job Bank's foreign candidates page), `urls_kb_work_permit_retry.txt` and `urls_kb_work_permit_francophone.txt`, browser fetch, 2026-12-07. The first run cached 11 pages and lost 17 to a network drop on this computer (name resolution failed; not a block); the retry cached all of them.

Sentences that matter for Offer2PR #401 and are not terms (cached page "Employer-specific work permits"):

- "What you need to apply": a person who needs a work permit and does not have one yet cannot legally work in Canada or write on a job application that they are legally allowed to work in Canada.
- "Ask your employer about a labour market impact assessment": before the worker applies, the employer finds out whether the job needs an LMIA, applies for one if needed, and gives the worker the documents.

Left out so far: the pages under each item (eligibility, how to apply, after you apply), the Help Centre glossary the pages link to (not cached), ESDC's foreign workers hub (cached, no page here yet).

| Row | Page | Read |
|---|---|---|
| 0, 3. | Work in Canada temporarily (hub) | cache |
| 1., 1.4 | Who can work without a work permit | cache |
| 1.1 to 1.3 | Work permit: Applying from outside Canada, from inside Canada, at a port of entry (POE) | cache |
| 1.5, 1.6 | Extend or change the conditions on your work permit; Changing jobs or employers | cache |
| 2., 2.1, LMIA | Employer-specific work permits | cache |
| 2.2 | Open work permits | cache |
| 3.1 to 3.6, BOWP, Francophone Mobility | Post-graduation work permit; Work as an international student or recent graduate; Work and travel in Canada with International Experience Canada; Work permits for permanent residence applicants; Open work permits for family members of foreign workers; Work permits with special instructions; Francophone Mobility work permit | cache |
| 4.1 to 4.7 | Social Insurance Number; Restore your status and get a work permit; If you want to travel outside Canada; Temporary foreign worker rights and labour standards; How to report abuse of temporary foreign workers and get help; Live in Canada permanently; If you lose your job | cache |
| 5.1 to 5.6, Positive LMIA | Find out if you need a labour market impact assessment; Hire a permanent foreign worker; Hire a temporary foreign worker; Hire a home care worker (caregiver); Hire a newcomer as an intern; Employers who have been found non-compliant | cache |
