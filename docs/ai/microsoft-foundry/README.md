# Microsoft Foundry: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Microsoft Foundry documentation (https://learn.microsoft.com/en-us/azure/foundry/, Microsoft Learn), its table of contents, saved on 2026-11-14 as `references/official-docs/cache/foundry_toc.json`; pages cached the same day (`references/official-docs/urls_kb_foundry_20261114.txt`).

License: Microsoft Learn (CC BY 4.0, repository README, "Sources and copyright"); definitions are quoted word for word.

Status (2026-11-14): the first two levels are written (the user's filling rule: levels 1 and 1.1 complete, deeper levels when needed). Asked for as the reference for evaluating and observing the job board's assistant (9. Observability, 10. Evaluation, 12. Trust and safety). Every quote was checked against the cached page by script before writing.

Levels and numbers (the user's decision, 2026-11-14: every level numbered 1, 1.1, 1.1.1; Overview is 0): the 13 top-level items of the table of contents in its order, and their direct children (61). Nothing is left out at these two levels, how-to items included, so the map matches the table of contents.

Which page a row quotes: an item with a page of its own quotes that page; a group without one quotes its first child when that child is its overview (6. Models, 7. Agents, 8. Toolboxes, 9. Observability, 10. Evaluation, 11. Optimization, 5.3, 5.4, 6.4, 6.9, 9.3, 10.6, 10.7, 10.9, 12.1, 12.2, 13.2), so a group and its Overview child carry the same sentence. A group with neither is "(No definition)" (33 rows). 13.1 Set up and configure is "(No definition)": its first child, "General availability overview", is about the portal's release, not the group.

"(No definition)" on pages that exist: 4.2, 5.1, 8.2, 9.4, 10.2, 10.3 are how-to or troubleshooting articles that open with "This article shows" or a task, not a definition.

9.3 Tracing quotes the Traces row of the "Key concepts" table of the tracing overview: the page opens with preview and availability notes. Its terms (2026-12-01, Frank, the source for Offer2PR diary #257 run records): the other four rows of the Key concepts table, the three Best practices and two of the Security and privacy practices (the one about secrets is covered by Redact Sensitive Content); the GenAI span and attribute table under "Extend OpenTelemetry with multi-agent observability" is left out (agent and tool spans; Offer2PR runs no agents).

Not written: everything below the second level (about 1,150 items in the table of contents, 461 of them under 5.6 SDKs and APIs), to be added when needed.
