# Cloudflare: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Cloudflare Docs (https://developers.cloudflare.com/, Cloudflare). Batch `references/official-docs/urls_kb_offer2pr_sources_20261218.txt`, 2026-12-18.

Status (2026-12-18): only the branch asked for is written, for Offer2PR's development diary (Error 524 on a long seed request): Support > Troubleshooting > HTTP Status Codes > Cloudflare 5xx errors > Error 524, the levels of the page's own breadcrumb. Nothing else of Cloudflare Docs has pages yet.

License: CC BY 4.0 for the documentation text (the `cloudflare/cloudflare-docs` repository's README, "License and Legal Notices", and its LICENSE file, read through the GitHub API on 2026-12-18; the doc pages themselves print no license line). Quoted word for word.

What was checked, and how:

- Page addresses come from the site's own sitemap (`https://developers.cloudflare.com/sitemap-0.xml`, read 2026-12-18), not from memory.
- Numbers follow the Support sidebar order (the source has no numbers): Support lists Contacting Cloudflare Support, Third-Party Software, Troubleshooting (3), Cloudflare Status, Disruptive Maintenance; Troubleshooting lists General Troubleshooting, HTTP Status Codes (3.2), Restoring Visitor IPs; HTTP Status Codes lists 1xx, 2xx, 3xx, 4xx, 10xxx, 1xxx, 5xx (3.2.7), error headers; Cloudflare 5xx errors lists, after its Overview, Error 500, 501, 502 or 504, 503, 520, 521, 522, 523, 524 (3.2.7.9). Support itself is a product of the documentation set and has no number.
- The Support, Troubleshooting, HTTP Status Codes and Cloudflare 5xx errors pages are link lists or advice with no defining sentence, so their rows are "(No definition)".
- Every quote was checked by script against the cached md and html of its page.

| Page | Row | Definition | Cached page |
|---|---|---|---|
| index.md | Cloudflare | written | `developers-fundamentals.md` |
| 3.2.7.9 Error 524 | Error 524 | written | `developers-support-troubleshooting-http-status-codes-cloudflare-5xx-errors-error-524.md` |
| 3.2.7.9 Error 524 | Proxy Read Timeout | written | same |
| 3.2.7.9 Error 524 | Status polling | written | same |
| 3.2.7.9 Error 524 | Subdomain not proxied | written | same |

Named on the Error 524 page and left out (not asked for; each is a term of another Cloudflare page): Proxy Write Timeout (30 seconds, 6.5 for Cloudflare Images, not adjustable), Cloudflare Images, Cache Rule, Edit zone setting API endpoint, Origin Analytics, Top endpoints.
