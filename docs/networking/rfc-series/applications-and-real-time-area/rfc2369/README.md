# RFC 2369: source, licence and checklist

Not published (`docfx.json` excludes `**/README.md`). Added 2026-11-10 with RFC 8058, at the user's request, for the List-Unsubscribe header of offer2pr.com reminder emails (see `docs/ui-ux/gmail/README.md` for the related pages).

## Source

- Text: https://www.rfc-editor.org/rfc/rfc2369.html, cached 2026-11-10 as `references/official-docs/cache/md/rfc-editor-rfc-rfc2369-html.md` (`urls_kb_email_senders_20261110.txt`, `--plain`). Anchors: `#section-1` to `#section-6`, `#appendix-A` to `#appendix-B.2.4`; the Abstract and References have none.
- Datatracker (https://datatracker.ietf.org/doc/rfc2369/, cached the same day): Proposed Standard, July 1998, Legacy stream, individual submission (draft-baer-listspec), no working group, no area, Responsible AD "(None)".

## Placement

The RFC Series puts each RFC under the area of the working group that produced it as Datatracker records it. Datatracker records no group or area for RFC 2369, so it sits in the Applications and Real-Time Area with RFC 8058, which builds on it (RFC 8058 is AD-sponsored in that area). This is the site's choice, noted here.

## Licence

The RFC's Full Copyright Statement (The Internet Society, 1998) lets the document be copied and lets derivative works that comment on or explain it be published, provided the copyright notice is kept; the IETF Trust's licence covers RFCs as the user noted. Rows are quoted word for word.

## Terms and what was left out

- Every section has a page, so the menu matches the RFC's table of contents: 1 to 6, appendices A and B, References.
- 2: the three numbered client rules are quoted as one row (Client Application) up to rule 1; rules 2 and 3 (characters after a URL, non-URL sub-items) are left in the source.
- 3: the six fields are rows; their example lines are not quoted.
- 4: Sublist is quoted from the section's first sentence; the per-field rules for sublists stay in the source.
- A: only A.5 Variable Substitution is a row; A.1 to A.4 and A.6 to A.8 are design discussion (single vs multiple fields, URLs vs parameters, command language, internationalization, MIME parts, Subscribe command, header bloat), no terms.
- B.2.2 Menu Items: the quote stops at the section's first sentence, since the next one crosses a page break of the plain-text RFC.
- 1, 6 and References define no terms.

## Checklist

| Page | Rows | Status |
|---|---|---|
| Overview | 10 | written 2026-11-10 |
| 1. Introduction | 1 | no terms |
| 2. The Command Syntax | 5 | written 2026-11-10 |
| 3. The List Header Fields | 10 | written 2026-11-10 |
| 4. Supporting Nested Lists | 2 | written 2026-11-10 |
| 5. Security Considerations | 3 | written 2026-11-10 |
| 6. Acknowledgements | 1 | no terms |
| A. Background Discussion | 2 | written 2026-11-10 |
| B. Client Implementation | 6 | written 2026-11-10 |
| References | 1 | no terms |

Quotes checked against the cache on 2026-11-10 by script (every quoted row found, whitespace and line-break hyphens normalized).
