# Resend: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Resend documentation (https://resend.com/docs/introduction, Resend). Batch `references/official-docs/urls_kb_resend_20261203.txt`, 2026-12-03.

Status (2026-12-03): the entry is still planned (no skeleton of the whole documentation yet). The index page holds four Glossary rows, added for Offer2PR development diary #311 (queue an application email when the daily sending quota is used up): Email quotas, `daily_quota_exceeded`, `monthly_quota_exceeded`, `rate_limit_exceeded`.

License: the documentation carries no open license. Claude does not copy its sentences onto the site by itself. One row quotes the API's own error message (`daily_quota_exceeded`, 8 words, checked against the cached page); the other three rows are "(Definition pending)" until the user pastes the official sentences from the cached pages. No "(Summary)" rows.

What was checked, and how:

- The page addresses come from the documentation's own page list (`https://resend.com/docs/llms.txt`, read 2026-12-03), not from memory.
- Three pages were cached with the cache script (browser fetch, all succeeded): "Errors", "Usage Limits" and the knowledge base article "What are Resend account quotas and limits?". The third is cached but not cited on the site.
- The heading anchors used in the Source links (`#email-quotas`, `#daily_quota_exceeded`, `#monthly_quota_exceeded`, `#rate_limit_exceeded`) are in the cached HTML.

| Row | Definition | Cached page |
|---|---|---|
| Email quotas | pending (user's paste) | `resend-docs-api-reference-rate-limit.md` |
| daily_quota_exceeded | written (the Message line) | `resend-docs-api-reference-errors.md` |
| monthly_quota_exceeded | pending (user's paste) | `resend-docs-api-reference-errors.md` |
| rate_limit_exceeded | pending (user's paste) | `resend-docs-api-reference-errors.md` |
