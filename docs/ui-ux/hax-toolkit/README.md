# Microsoft HAX Toolkit: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Microsoft HAX Toolkit (Human-AI eXperience Toolkit, https://www.microsoft.com/en-us/haxtoolkit/, Microsoft; the team says it is affiliated with Microsoft Research and Aether), its top navigation and its Design Library. Batch `references/official-docs/urls_kb_hax.txt`, 2026-11-14.

Status (2026-11-14): every row is written. Definitions are the source's own sentences, pasted by the user from the cached pages the same day (home page: the entry row, 1., 2., 4.; Workbook page: 3. and 3.1 to 3.5; Design Library overview: 2.1 to 2.3; Design Library: the 18 guidelines) and checked word for word against the cache by script before writing. The four groups 1.1 to 1.4 are "(No definition)": the source names them only on the poster. The summaries written earlier that day were all removed (the user's decision: no summaries; a glossary he cannot quote is no index).

Filling rule (the user's decision, 2026-11-14): levels 1 and 1.1 of an entry are always filled completely; levels from 1.1.1 down are filled when a need for them comes up.

License: the site carries no open license (its footer links only to Microsoft's general Terms of use). Claude does not copy its sentences onto the site by itself; the user pastes the official sentences (from the cached pages) and they are placed word for word. No "(Summary)" rows in this entry. A source like this is flagged when sources are chosen, so the user knows it needs his paste.

Levels and numbers (the user's decision, 2026-11-14: every level numbered 1, 1.1, 1.1.1; Overview is 0):

- 0. Overview.
- 1. Guidelines for Human-AI Interaction: 4 groups (1.1 Initially, 1.2 During interaction, 1.3 When wrong, 1.4 Over time), a page per guideline (1.1.1 to 1.4.7). The source's own numbers (G1 to G18, as the Design Library writes them) stay in front of each name.
- 2. HAX Design Library: one page; its second level is the three kinds of content its overview page lists under "What's in the Design Library?" (2.1 Guidelines, 2.2 Design patterns, 2.3 Examples), as rows of the page.
- 3. HAX Workbook: one page; its second level is the five steps of "How do I use the HAX Workbook?" (3.1 Selecting, 3.2 Estimating, 3.3 Outlining, 3.4 Prioritizing, 3.5 Tracking), as rows of the page. The step names are shortened from the step sentences (the source gives the steps no titles).
- 4. HAX Playbook: one page with no second level. Its page has three question headings (What is, How do I use, Why) and no list or classification, so nothing is numbered under it; the Playbook itself (a web tool, "Launch the Playbook") has not been opened.

What was checked, and how:

- The full name, "Human-AI eXperience (HAX) Toolkit", is on the home page (the webinar title), cached.
- The 18 guideline names, their one-line descriptions and their page addresses were read online from the Design Library page on 2026-11-14 (not cached: see below).
- The 4 groups and which guideline sits in which were read from the poster on the Guidelines page ("Poster image of the 18 Guidelines for Human-AI Interaction"), opened in the user's Chrome on 2026-11-14. The poster is an image; the page text names the four moments only as "upon initial interaction, during interaction, when the AI system is wrong, and over time".

Cache: only the home page is cached. The other 25 pages (Guidelines, Design Library, About, Design Library overview, Design Patterns, Workbook, Playbook and the 18 guideline pages) returned Microsoft's rate-limit page to the crawler; those files and their `index.json` entries were removed and the fetch was not retried. They are to be read in the user's Chrome.

Left out so far (no decision yet): About, Design Patterns as a page of its own, Share ideas (a contact form).

| Page | Read |
|---|---|
| [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) | online only |
| [HAX Design Library](https://www.microsoft.com/en-us/haxtoolkit/library/) | online only (guideline list) |
| The 18 guideline pages (`/haxtoolkit/guideline/<name>/`) | no |
| [HAX Workbook](https://www.microsoft.com/en-us/haxtoolkit/workbook/) | in the user's Chrome, 2026-11-14 (text not saved) |
| [HAX Playbook](https://www.microsoft.com/en-us/haxtoolkit/playbook/) | online only, 2026-11-14; rate-limited in the user's Chrome |
| [Design Library overview](https://www.microsoft.com/en-us/haxtoolkit/design-library-overview/) | online only, 2026-11-14; rate-limited in the user's Chrome |
| [Design Patterns](https://www.microsoft.com/en-us/haxtoolkit/design-patterns/) | no (403 online, rate-limited in the user's Chrome) |
