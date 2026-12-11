# Unicode Security Mechanisms (UTS #39): sources, licence and notes

Not published (`docfx.json` excludes `**/README.md`). Entry added 2026-12-11 for Offer2PR development diary #430: resumes whose text layer holds a Cyrillic letter that looks like a Latin letter or a digit (a postal code written with U+0417 in place of the digit 3). The site needed an official source for which letter looks like which.

## Placement

Security, alphabetical in the menu (after SSCP). The standard's own summary says it "specifies mechanisms that can be used to detect possible security problems". The Security Overview is still a stub (no Glossary, no figure), so nothing was added there; no figures are drawn for this entry (figures come after the user confirms the skeleton).

## Sources (cached 2026-12-11)

`references/official-docs/urls_kb_unicode_tr39_20261211.txt` (`--plain`, both pages fetched):

| Page | URL | Cache |
|---|---|---|
| UTS #39, Unicode Security Mechanisms, version 18.0.0, revision 34 | https://www.unicode.org/reports/tr39/ | `md/unicode-reports-tr39.md` |
| Unicode License V3 | https://www.unicode.org/license.txt | `md/unicode-license-txt.md` |
| confusables.txt, version 18.0.0 (data file, downloaded with curl) | https://www.unicode.org/Public/18.0.0/security/confusables.txt | `data/unicode-security-18.0.0-confusables.txt` |

## Licence (checked 2026-12-11)

- Data files (confusables.txt and the others in `Public/18.0.0/security/`): Unicode License V3, which permits use, copying, modification and distribution provided the copyright and permission notice appears with the copies or in the associated documentation.
- The text of the standard: copyright Unicode, Inc., under the Unicode Terms of Use; no open licence for the prose. Rows quote only the one or two sentences that define each term, word for word from the cache (the user's decision of 2026-12-06: read the cache and quote the defining sentence).

## Numbering and names

- Section numbers are the standard's own (1 to 7, 3.1 to 3.3, 4.1 and 4.2, 5.1 to 5.4, 6.1 and 6.2). Sections 1 and 2 have no subsections and no page; their rows are on the Overview.
- The un-numbered rows on the section 4 and section 5 pages (Prototype, Skeleton, Confusable, Single-Script Confusables, Mixed-Script Confusables, Whole-Script Confusables, Data File Format, Augmented Script Set, Resolved Script Set, Mixed-Script, Single-Script) are terms the standard defines inside those sections; the names are the standard's defined words, capitalised here.
- "5 Detection Mechanisms" has no sentence of its own between its heading and 5.1, so its row reads (No definition).
- Links inside quoted sentences are dropped and their text kept, as the site rule says (`[[UTR36](#UTR36)]` reads `[UTR36]`).

## Left out

- 3.1.1 Joining Controls, 3.1.1.1, 3.1.1.2, 3.1.2 Choosing Identifier_Type Values, and the four un-numbered parts of 3.3 (Domain-Part, Local-Part, Quoted-String-Part, Other Issues): third level and below, to be added when needed.
- internalSkeleton and bidiSkeleton (the two operations skeleton is built from), the six Restriction Levels of 5.2, Table 1 (Identifier_Status and Identifier_Type), the Migration section, Acknowledgments, References and Modifications.

## Checking

- Every quoted sentence was compared with `md/unicode-reports-tr39.md` by script on 2026-12-11 (bold markers removed, links reduced to their text, whitespace collapsed).
- The 8080 preview was not running on 2026-12-11, so the generated HTML in `_site` has not been checked yet.
