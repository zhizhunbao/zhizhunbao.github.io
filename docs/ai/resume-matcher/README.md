# Resume Matcher: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: the repository https://github.com/srbhr/Resume-Matcher at commit 959e4587dab33d7ff849d822b8182e11e7669dfc (2026-12-02; version 1.4.0): `README.md`, `apps/backend/CLAUDE.md`, `apps/backend/tests/evals/README.md`, `LICENSE`. Batch `references/official-docs/urls_kb_resume_matcher_20261202.txt`, 2026-12-02, `--plain`, raw files; the cached text has its line breaks collapsed, except the backend page, completed from the raw file at the same commit (the cache script had dropped a part).

Added 2026-12-02 at Frank's request (「他这个要不要加到知识库」「行，开始补知识库」, source for the Offer2PR diary entry on reading resumes). Placement (AI, Natural Language Processing, after spaCy) and skeleton confirmed by Frank the same day.

License (cached, `...-license.md`): Apache License 2.0, so the rows quote word for word. Code copied from it into another project keeps the license text and says what was changed.

Rows: every quote was checked by script against the cached file (only `**` added; links dropped and their text kept; the source's own bold dropped). Group names are the source's headings; 2.1 to 2.4 are the file names it lists under Services; 3.1, 3.2 and 4.1 are its bold phrases. 4. Key Gotchas has no sentence of its own. The numbering is mine.

README and code differ (read in the code, not run): the README says the tailoring prompts forbid adding skills that are not in the master resume; in `app/services/improver.py`, `verify_skill_target_plan` accepts a skill the job description asks for although the resume does not have it (source `jd_added`), and rule 10 of `DIFF_IMPROVE_PROMPT` lets such a skill be added, leaving the check to the user's review before saving. Citing this entry is not a reason to copy that step: Offer2PR adds no skill the resume or the user does not give.

Left out: the rest of the README (screenshots, sponsors, installation, templates), routers, LLM integration, PDF, MCP server and the other gotchas of the backend page (not about reading or rewriting a resume), `writing_quality.py`, `writing_loop.py`, `keyword_forcing.py`, `progress.py` and `text_match.py` (named under Services, not in the confirmed skeleton), and the second eval layer, LLM-as-judge. `restore_skills_from_markdown` exists in `parser.py` but no page describes it.
