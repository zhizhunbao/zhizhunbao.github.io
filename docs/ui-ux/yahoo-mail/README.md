# Yahoo Mail: sources, licence and checklist

Not published (`docfx.json` excludes `**/README.md`). Entry added 2026-11-10 with Gmail (see `docs/ui-ux/gmail/README.md` for the placement decision and the related pages, CASL included).

## Sources (cached 2026-11-10)

`references/official-docs/urls_kb_email_senders_20261110.txt` (`--plain`, both pages fetched):

| Page | URL | Cache |
|---|---|---|
| 1. Sender Requirements & Recommendations | https://senders.yahooinc.com/best-practices/ | `md/senders-best-practices.md` |
| 2. FAQs | https://senders.yahooinc.com/faqs/ | `md/senders-faqs.md` |

The Sender Hub's Deliverability menu holds more pages (SMTP error codes, Complaint Feedback Loop, the Sender Hub dashboard); only these two state the requirements and are cached. The first page's browser title is "Sender Best Practices" and its heading "Sender Requirements & Recommendations"; the page is named by the heading, since that is the term its text uses for itself.

## Licence (checked 2026-11-10)

The Sender Hub pages show a copyright line and fall under Yahoo's Terms of Service; no open licence. Every row is in this site's own words, marked "(Summary)" / "（概述）". An official sentence the user pastes replaces a summary word for word.

## Notes

- Yahoo gives no bulk volume threshold ("We will not specify a volume threshold", FAQs), unlike Google's 5,000 a day.
- For one-click unsubscribe the requirements page calls the RFC 8058 POST method "highly recommended" and the mailto method "acceptable"; the FAQ says the header is needed "preferably according to RFC 8058".
- Unsubscribes must be honored within 2 days (Google: 48 hours).

## Left out

- Requirements page: the M3AAWG Senders Best Communications Practices PDF it links (not cached), the links to DMARC.org, DKIM.org, OpenSPF.org.
- FAQs: CFL enrolment steps (re-enrolment, grace period, reporting address, sub-domains, record updates, AOL reports), "Can Yahoo whitelist my IPs?", new-IP support requests, abuse reporting: account procedures, not terms.

## Checklist

| Page | Form | Status |
|---|---|---|
| Overview (`index.md`) | Summary | written 2026-11-10; the Yahoo Mail row itself pending |
| 1. Sender Requirements & Recommendations | Summary | written 2026-11-10, 17 rows |
| 2. FAQs | Summary | written 2026-11-10, 16 rows |
