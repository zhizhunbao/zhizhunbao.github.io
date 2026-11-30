# RFC 8058: source, licence and checklist

Not published (`docfx.json` excludes `**/README.md`). Added 2026-11-10 with RFC 2369, at the user's request, for the one-click unsubscribe headers of offer2pr.com reminder emails (see `docs/ui-ux/gmail/README.md` for the related pages).

## Source

- Text: https://www.rfc-editor.org/rfc/rfc8058.html, cached 2026-11-10 as `references/official-docs/cache/md/rfc-editor-rfc-rfc8058-html.md` (`urls_kb_email_senders_20261110.txt`, `--plain`). Anchors: `#section-1` to `#section-9`; the Abstract has none.
- Datatracker (https://datatracker.ietf.org/doc/rfc8058/, cached the same day): Proposed Standard, January 2017, IETF stream, individual submission draft-levine-herkula-oneclick in the ART area, Responsible AD Alexey Melnikov. It does not update RFC 2369.

## Licence

The RFC is subject to BCP 78 and the IETF Trust Legal Provisions (its Copyright Notice); quoted word for word, as the user decided for RFCs. The ABNF lines of section 5 are quoted as printed; the asterisk of `0*1WSP` is escaped in the Markdown source only.

## Terms and what was left out

- Every section has a page: 1 to 9.
- 1: the motivation paragraphs on deliverability and junk reports are not rows; Anti-Spam Software, Landing Page, HTTPS POST Action and Mail User Agent (MUA) are.
- 3.1 and 3.2: every MUST and SHOULD rule is a row (11 rows).
- 6: the address-validity paragraph (unsubscribe as a hint that an address is valid) is not a row.
- 8 Examples: the three examples (Simple, Complex, Complex with 'multipart/form-data') define no terms and are not copied; the source shows the exact headers and resulting POST requests.
- 9 Normative References and Authors' Addresses: no terms.

## Checklist

| Page | Rows | Status |
|---|---|---|
| Overview | 10 | written 2026-11-10 |
| 1. Introduction and Motivation | 5 | written 2026-11-10 |
| 2. Definitions | 2 | written 2026-11-10 |
| 3. Implementation | 12 | written 2026-11-10 |
| 4. Additional Requirements | 4 | written 2026-11-10 |
| 5. Header Syntax | 3 | written 2026-11-10 |
| 6. Security Considerations | 3 | written 2026-11-10 |
| 7. IANA Considerations | 2 | written 2026-11-10 |
| 8. Examples | 1 | no terms |
| 9. Normative References | 1 | no terms |

Quotes checked against the cache on 2026-11-10 by script (every quoted row found, whitespace and line-break hyphens normalized).
