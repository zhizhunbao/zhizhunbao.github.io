# Win32 Design: sources, license and checklist

Not published (`docfx.json` excludes `**/README.md`). Entry added 2026-12-06 for Offer2PR (the apply box's comparison screen lists the main requirements and keeps the rest collapsed until opened), which needed an official source for progressive disclosure. Fluent 2, APG (1.12 Disclosure, unwritten) and the HAX Toolkit pages were searched first: none states the principle (APG's Disclosure pattern is the show/hide widget, not when to use it), so the source is the Windows desktop design guidance on Microsoft Learn.

Source: Microsoft Learn, Win32 apps > Design (breadcrumb name "Design"; home page "Design basics for desktop applications", https://learn.microsoft.com/en-us/windows/win32/uxguide/designprinciples), the guidance once called UX Guide. Every page carries the note that it "was created for Windows 7 and has not been updated for newer versions of Windows". Its table of contents is cached as `references/official-docs/cache/uxguide-toc.json` (from `/en-us/windows/win32/uxguide/toc.json`); the pages in batches `urls_kb_citations_grounding_20261206.txt` and `urls_kb_win32_design_20261206.txt` (`--plain`).

License: Microsoft Learn, CC BY 4.0 (repository MicrosoftDocs/win32). Definitions are quoted word for word.

Filling rule (as for the HAX Toolkit, the user's decision of 2026-11-14): levels 1 and 2 are filled completely; levels from 2.1.1 down are table-of-contents titles, filled when a need comes up. Placement: under UI/UX > UI, after Material Design (a UI design guidance of one platform, like the other three). The UI/UX Overview figure does not show it yet; it is redrawn once the user confirms the skeleton.

Levels and numbers (the source's own table of contents, numbered in its order):

- 0. Overview.
- 1. Design Basics: one page; its two articles (1.1 How to Design a Great UX, 1.2 UX Checklist) are rows of the page, since both are essays or checklists rather than pages of terms.
- 2. Guidelines: 9 groups, 2.1 Controls to 2.9 Windows Environment, a page each; the 20 controls of 2.1 are rows of the Controls page, and only 2.1.11 Progressive Disclosure Controls has a page of its own so far.
- Left out: 3 Visual index (a picture index of the same controls) and 4 Glossary (a reference list; its entries are quoted where a page defines them, as Affordance on 2.1.11).

## Checklist

| Page | Source | Status |
|---|---|---|
| 0. Overview | Design basics (Note, para. 1), Guidelines (para. 1) | written 2026-12-06 |
| 1. Design Basics | Design basics; How to design a great UX; UX checklist (para. 1 each) | written 2026-12-06 |
| 2. Guidelines | Guidelines, "In this section" table, one sentence per group | written 2026-12-06 |
| 2.1 Controls to 2.9 Windows Environment | group row from the Guidelines table; pages pending | skeleton 2026-12-06 |
| 2.1.11 Progressive Disclosure Controls | the page: para. 1, Design concepts, Usage patterns | written 2026-12-06 |

2.1.11, what was kept: the page row, Progressive Disclosure, Affordance and the two risks (Design concepts), and the five usage patterns. Left out: the decision questions of "Is this the right control?" and the Guidelines, Sizing, Labels and Documentation sections (advice, no named concepts); the comparison table's Purpose names (Show all, Show options, Expand containers, Show details) repeat the usage patterns.
