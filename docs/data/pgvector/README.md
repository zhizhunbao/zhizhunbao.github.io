# pgvector: allowed page and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: the project's README (https://github.com/pgvector/pgvector), one page, read from the raw file https://raw.githubusercontent.com/pgvector/pgvector/master/README.md (the GitHub page itself was cached without the README text). Batch `references/official-docs/urls_kb_pgvector_20261202.txt`, 2026-12-02, `--plain`; the cached text has its line breaks collapsed.

Added 2026-12-02 at Frank's request (「我觉得 pgvector 可以 用」「等的时候先补 pgvector 知识库」, source for Offer2PR diary #282). Placed in Data beside PostgreSQL: it is a Postgres extension. Not confirmed by Frank yet: the placement and the skeleton (one page, the README's sections that hold a defining sentence, numbered in the README's order).

Version: the README is the master branch and names v0.8.7; Offer2PR's database offers 0.8.1 (2026-12-02), so a sentence about a newer feature needs checking against that version before use (iterative index scans start with 0.8.0).

License (cached `raw-pgvector-pgvector-master-license.md`): the PostgreSQL License, which allows copying the documentation when the copyright notice appears; the page carries the notice, and the rows quote word for word.

Rows: every quote was checked by script against the cached file (only `**` added; links dropped and their text kept; the source's italics dropped). Group names are the README's headings. Rows marked (context) quote a sentence about the section, not a definition. 16. Reference has no sentence of its own.

Left out (no terms): Installation, Getting Started, Storing (how-to and SQL examples only), Performance and Scaling (tuning advice), Languages, Frequently Asked Questions, Troubleshooting, the operator and function tables, Installation Notes, Additional Installation Methods, Hosted Postgres, Upgrading, Thanks, History, Contributing.

Not done yet: the Data Overview figure and its Vector databases row still show Chroma only.
