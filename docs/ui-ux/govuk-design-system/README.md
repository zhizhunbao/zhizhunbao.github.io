# GOV.UK Design System: pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: the GOV.UK Design System (<https://design-system.service.gov.uk/>), Government Digital Service. Cached 2026-12-12 with `--plain` (`references/official-docs/urls_kb_question_design_20261212.txt` for the Question pages pattern, `urls_kb_question_design_toc_20261212.txt` for the home page and the Patterns page). The crawler named the three files `service...`; they were renamed `govuk-design-system...` in the cache and in `index.json`.

Why here (2026-12-12, Frank): the Question pages pattern holds the sentence the question-design work needed and the other two sources lack: ask for a piece of information only once, and do not make a user re-enter what they have already provided.

## Licence

- The pages' footer: "All content is available under the Open Government Licence v3.0, except where otherwise stated", with "© Crown copyright". Quoted word for word; the attribution line the licence prescribes closes the References of every page of this entry (see the GOV.UK Service Manual README).

## Table of contents and what is taken

The home page names three parts: Styles, Components, Patterns. The Patterns menu has three groups: "Ask users for…" (10 patterns), "Help users to…" (12) and "Pages" (8, Question pages among them).

Taken, at Frank's decision of 2026-12-12: Patterns as group 1 and one pattern, 1.1 Question Pages. The numbers count only what is taken; Styles, Components and the other patterns stay in the cached pages.

## Left out, and why

Every section of the Question pages pattern is read (2026-12-12, second pass; a script compared each sentence of the cached page with the quotes). What is not quoted:

- The code examples (HTML and Nunjucks) and the lines that introduce them, and the screenshot of the progress indicator to avoid.
- Pointers to other pages ("Read more about", the blog post link) and "Help improve this pattern".

Two of its rules differ from Offer2PR's own (which follow Fluent 2): "Never mark mandatory fields with asterisks" (the site marks required fields with a red asterisk) and a left-aligned ‘Continue’ button (the site puts dialog buttons bottom right). The page records the source as it is; it does not change the site's rules.

## Checking

As for the GOV.UK Service Manual (same script, same rules).

## Checklist

| Page | Read |
|---|---|
| Overview, 1. Patterns | yes (2026-12-12; own rows) |
| 1.1 Question Pages | yes (2026-12-12; 18 rows after the own row, in page order: When to use this pattern, How it works, Back link, Page headings, Start by asking one question per page, Hint text, Asking complex questions without using hint text, Asking multiple questions on a page, Continue button, Using progress indicators, Using range sliders) |

## Not done yet

- No figures inside the entry, like the other entries of this kind on the site (checked 2026-12-12: Assessment Decision Guide, alis, Job Bank, JEL, Fluent 2, ARIA Authoring Practices Guide and Microsoft HAX Toolkit have none). Drawn only if Frank asks.
