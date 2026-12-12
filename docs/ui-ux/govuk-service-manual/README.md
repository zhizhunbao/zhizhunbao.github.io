# GOV.UK Service Manual: pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: the GOV.UK Service Manual (<https://www.gov.uk/service-manual>), published by the Government Digital Service (the pages' `govuk:primary-publishing-organisation`). Cached 2026-12-12 with `--plain` (`references/official-docs/urls_kb_question_design_20261212.txt` for the two guides, `urls_kb_question_design_toc_20261212.txt` for the manual's home page and its Design topic page).

Why here (2026-12-12, Frank): the second source for how a question put to a user should be asked, beside OPM's *Developing Occupational Questionnaires* (Economics and Business). It covers what the OPM slides do not: asking only what is needed (question protocol), branching on earlier answers, one thing per page.

## Licence

- Every page's footer: "All content is available under the Open Government Licence v3.0, except where otherwise stated", with "© Crown copyright".
- The licence (cached, nationalarchives.gov.uk) allows copying and adapting and requires acknowledging the source; with no attribution statement given by the provider, it prescribes "Contains public sector information licensed under the Open Government Licence v3.0." That line closes the References of every page of this entry.
- Quoted word for word.

## Table of contents and what is taken

The manual's home page lists 8 topics (Accessibility and assisted digital, Agile delivery, Design, Measuring success, Service assessments and applying the Service Standard, Technology, The team, User research). The Design topic page lists 23 guides in three groups (Designing the right service, Building your service so it's simple to use, Training and events).

Taken, at Frank's decision of 2026-12-12 (only what the question-design work needs): the Design topic as group 1, and two of its guides, 1.1 Structuring Forms and 1.2 Designing Good Questions. The numbers count only what is taken, in the order the guides were added; the other topics and guides stay in the cached table of contents and get numbers when they are added.

## Levels and names

Overview (the manual; its row quotes the home page's banner line, which is in the cached HTML but not in the Markdown), 1. Design (its row quotes the topic's description), then a page per guide. Menu names are in title case (README, "Writing"); quotes keep the source's case. A term's name is the source's own wording (‘Branching’ questions keeps the source's quotation marks). Chinese names and translations are this site's own.

## Left out, and why

Every section of both guides is read (2026-12-12, second pass; a script compared each sentence of the cached pages with the quotes). What is not quoted:

- Each guide's opening lines under the title, which announce the page.
- Pointers to other pages ("Learn more about", "Read blog posts about", "See examples of", Further reading, Related guides) and the update history.
- 1.2: the two screenshots of the register to vote example (the text of the example is quoted).

## Checking

Every quote was cut out by `kb_question_design.py` (Offer2PR checkout, `.claude/verify/m393/`) and compared with the cached Markdown: link syntax reduced to its text, list markers and heading marks dropped, whitespace collapsed; only `**` added. Each Source anchor was checked as an `id` in the cached HTML.

## Checklist

| Page | Read |
|---|---|
| Overview, 1. Design | yes (2026-12-12; own rows) |
| 1.1 Structuring Forms | yes (2026-12-12; 9 rows after the own row: paper forms and digital forms, question protocol, unnecessary questions, most common scenarios, ‘branching’ questions, one thing per page, starting with one thing on a page, form field, page titles) |
| 1.2 Designing Good Questions | yes (2026-12-12; 12 rows after the own row: closed and open questions, series of simple questions, valid answers, re-framing the question, radio button or checkbox labels, help text, hint text, more detailed text, interface, validation, error messages) |

## Not done yet

- No figures inside the entry, like the other entries of this kind on the site (checked 2026-12-12: Assessment Decision Guide, alis, Job Bank, JEL, Fluent 2, ARIA Authoring Practices Guide and Microsoft HAX Toolkit have none). Drawn only if Frank asks.
- The UI/UX Overview figure lists this entry in its UX group (redrawn 2026-12-12 to match the menu: Using ARIA, the Email clients group and the three UX entries added; Win32 Design, another session's uncommitted entry, is not on it). The UX page (`ux/index.md`) still says "Planned, no content yet" and the UX row of the UI/UX Glossary is still "Pending": both need an official definition of UX, which Frank has not chosen.
