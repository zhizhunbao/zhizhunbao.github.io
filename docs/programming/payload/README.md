# Payload: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Payload documentation, version 3 (https://payloadcms.com/docs, Payload; MIT-licensed in the `payloadcms/payload` repository, folder `docs/`). The site's `llms.txt` for version 3 lists only the group headings, so the sidebar was read from the data embedded in the docs page and saved as `references/official-docs/payload_v3_nav.json` (2026-12-17: 5 groups, 31 topics, 190 pages). Pages cached 2026-12-17 (`references/official-docs/urls_kb_payload_20261217.txt`, 61 pages, `--plain`): the first page of every topic, and every page of the five topics written now.

Status (2026-12-17): numbered topics 1 to 29 in sidebar order; the five topics the short-video-studio review page uses (Next.js plus Payload plus SQLite: install, collections, the SQLite adapter, migrations, the Admin Panel and login) are written, one row per page that holds a term; the other topics are stubs naming their official pages. A topic row quotes the first defining sentence of the topic's first page; where that page has none, the row says (No definition).

2026-12-17 later: short-video-studio's frame (media library, folders, scheduled jobs, drafts) added rows to 4 Fields (Relationship, Upload), 17 Versions (Overview, Drafts), 18 Upload (both pages), 19 Folders, 21 Jobs Queue (Overview, Tasks, Schedules); cached in `references/official-docs/urls_kb_studio_frame_20261217.txt`.

Left out (no terms): Migration Guide (how-to, 1 page), Examples (a list of links, 1 page), Troubleshooting (how-to, 1 page). Inside the written topics: Getting Started's Use Cases and Installation (how-to). The Overview page of Configuration, Database, Admin and Authentication is the topic row itself.

Row names cut by me: Collection, Global (the page titles are Collection Configs and Global Configs); MongoDB Adapter, Postgres Adapter, SQLite Adapter (the page titles are the database names); the 3 Payload row quotes The Payload Config page, para. 1, because What is Payload? opens with a feature list, not a definition.

| # | Group | Topic | Pages | Written |
|---|---|---|---|---|
| 1 | Basics | [Getting Started](https://payloadcms.com/docs/getting-started/what-is-payload) | 4 | yes |
| 2 | Basics | [Configuration](https://payloadcms.com/docs/configuration/overview) | 6 | yes |
| 3 | Basics | [Database](https://payloadcms.com/docs/database/overview) | 7 | yes |
| 4 | Basics | [Fields](https://payloadcms.com/docs/fields/overview) | 24 | partly (2 of 24) |
| 5 | Basics | [Access Control](https://payloadcms.com/docs/access-control/overview) | 4 | no |
| 6 | Basics | [Hooks](https://payloadcms.com/docs/hooks/overview) | 5 | no |
| 7 | Managing Data | [Local API](https://payloadcms.com/docs/local-api/overview) | 4 | no |
| 8 | Managing Data | [REST API](https://payloadcms.com/docs/rest-api/overview) | 1 | no |
| 9 | Managing Data | [GraphQL](https://payloadcms.com/docs/graphql/overview) | 3 | no |
| 10 | Managing Data | [Queries](https://payloadcms.com/docs/queries/overview) | 5 | no |
| 11 | Features | [Admin](https://payloadcms.com/docs/admin/overview) | 9 | yes |
| 12 | Features | [Custom Components](https://payloadcms.com/docs/custom-components/overview) | 8 | no |
| 13 | Features | [UI Components](https://payloadcms.com/docs/ui-components/overview) | 40 | no |
| 14 | Features | [Authentication](https://payloadcms.com/docs/authentication/overview) | 8 | yes |
| 15 | Features | [Rich Text](https://payloadcms.com/docs/rich-text/overview) | 13 | no |
| 16 | Features | [Live Preview](https://payloadcms.com/docs/live-preview/overview) | 4 | no |
| 17 | Features | [Versions](https://payloadcms.com/docs/versions/overview) | 3 | partly (2 of 3) |
| 18 | Features | [Upload](https://payloadcms.com/docs/upload/overview) | 2 | yes |
| 19 | Features | [Folders](https://payloadcms.com/docs/folders/overview) | 1 | yes |
| 20 | Features | [Email](https://payloadcms.com/docs/email/overview) | 1 | no |
| 21 | Features | [Jobs Queue](https://payloadcms.com/docs/jobs-queue/overview) | 7 | partly (3 of 7) |
| 22 | Features | [Query Presets](https://payloadcms.com/docs/query-presets/overview) | 1 | no |
| 23 | Features | [Trash](https://payloadcms.com/docs/trash/overview) | 1 | no |
| 24 | Features | [TypeScript](https://payloadcms.com/docs/typescript/overview) | 3 | no |
| 25 | Ecosystem | [Plugins](https://payloadcms.com/docs/plugins/overview) | 13 | no |
| 26 | Ecosystem | [Ecommerce](https://payloadcms.com/docs/ecommerce/overview) | 5 | no |
| 27 | Ecosystem | [Integrations](https://payloadcms.com/docs/integrations/vercel-content-link) | 1 | no |
| 28 | Deployment | [Production](https://payloadcms.com/docs/production/building-without-a-db-connection) | 3 | no |
| 29 | Deployment | [Performance](https://payloadcms.com/docs/performance/overview) | 1 | no |
