# Recommendation Systems: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Recommendation Systems (https://developers.google.com/machine-learning/recommendation), a course of Google for Developers under Machine Learning, its left navigation in its order and words. Batch `references/official-docs/urls_kb_google_recsys_20261129.txt`, 2026-11-29: the landing page and its 16 pages, `--plain`, all cached.

Added 2026-11-29 at Frank's request (source for Offer2PR's recommendation index on the "My jobs" picks table; he chose this course over the Recommender Systems chapter of Dive into Deep Learning, which covers trained models only). Placed in AI, Machine Learning group (Frank asked whether recommender systems count as AI: CS2023 lists Recommender systems as topic 32 of AI's Machine Learning unit, and this course sits under Machine Learning; ACM CCS 2012 files them under Information systems, Information retrieval).

Status (2026-11-29): levels 1 and 2 are written (the entry row, 6 groups, 14 pages). Third level: only 1.2 (Items, Query, Embedding) and 1.3 (Candidate generation, Scoring, Re-ranking) carry their terms; the rest is added when needed. No figures and no Classification section yet; the AI Overview figure does not show this entry yet.

License: every page's footer reads "Except as otherwise noted, the content of this page is licensed under the Creative Commons Attribution 4.0 License, and code samples are licensed under the Apache 2.0 License." (read 2026-11-29 in the cached HTML), so rows quote word for word. Every page's footer says "Last updated 2025-08-25 UTC", the date the citations carry.

Levels and numbers (every level numbered 1, 1.1; Overview is 0):

- Groups are the navigation's groups: 1. Background, 2. Candidate Generation, 3. Content-Based Filtering, 4. Collaborative Filtering and Matrix Factorization, 5. Recommendation Using Deep Neural Networks, 6. Retrieval, Scoring, and Re-Ranking.
- Pages are the navigation's items, named as the navigation names them, in title case (so Re-Ranking, Large-Scale). The pages' own headings differ in places and are what the citations name: 1.1 is "Recommendations: what and why?", 3.1 "Content-based filtering", 4.1 "Collaborative filtering", 5.1 "Deep neural network models".
- Left out (no terms): Introduction (the entry row quotes it), Check your understanding (a quiz), Conclusion: Summary.

Rows:

- Every quote was checked by script against the cached page before writing (only `**` added; a link inside a quoted sentence is dropped and its text kept; `\(...\)` written as `$...$`; the italics on "similarities between users and items simultaneously" in 4. are dropped).
- Groups 1 and 6 are "(No definition)": the course has no sentence that says what Background or the three-stage group is. 1.2 Terminology is "(No definition)" too; its three terms are its content.
- Groups 2, 3 and 4 quote the first sentence of their first page, so 2 and 2.1, 3 and 3.1, 4 and 4.1 carry the same sentence.
- 3.2 and 4.3 are lists of advantages and disadvantages with no defining sentence; each page row quotes its first advantage as (context). Their other items are not rows yet. For Offer2PR the two disadvantages on 3.2 matter most (hand-engineered features need domain knowledge; recommendations stay within the user's existing interests).
- The "Page Summary" boxes at the top of the pages are not quoted.

Not in this course: how to evaluate recommendations (precision at k, recall at k, mean average precision at k). Google's Machine Learning Glossary (cached 2026-10-30, `developers-machine-learning-glossary.md`) defines those and 11 recommendation terms, but it is another document and is not mixed into this entry.

| Page | Read |
|---|---|
| Introduction | yes (entry row) |
| 1.1 Large-Scale Recommendation Systems | yes (2026-12-02) |
| 1.2 Terminology | yes (all 3 terms) |
| 1.3 Recommendation Systems Overview | yes (the 3 stages) |
| Check your understanding | no (quiz) |
| 2.1 Candidate Generation Overview | yes (2026-12-02) |
| 3.1 Basics | yes (2026-12-02) |
| 3.2 Advantages & Disadvantages | yes (2026-12-02) |
| 4.1 Basics | yes (2026-12-02) |
| 4.2 Matrix Factorization | yes (2026-12-02) |
| 4.3 Advantages & Disadvantages | yes (2026-12-02) |
| 5.1 Softmax Model | yes (2026-12-02) |
| 5.2 Softmax Training | yes (2026-12-02) |
| 6.1 Retrieval | yes (2026-12-02) |
| 6.2 Scoring | yes (2026-12-02) |
| 6.3 Re-Ranking | yes (2026-12-02) |
| Summary | no |

Third level added 2026-12-02 at Frank's request (「应该把这部分知识库补全吧」, source for the design of Offer2PR's recommendation system): 55 rows on the 12 pages that had only their page row, plus 7. Evaluation Metrics. This replaces the notes above that say the third level is only on 1.2 and 1.3, that the other items of 3.2 and 4.3 are not rows, and that the glossary's metrics are not in this entry.

- Row names are the page's own headings or words. Named here from the sentence, because the page gives no name: Explicitly provided features and Implicit features (3.1), the three rows of 3.2, Offline exhaustive scoring (6.1), Common pool of candidates and Choice of scoring function (6.2), Filters, Score transformation and Document age (6.3).
- Every quote was checked by script against the cached page (only `**` added; links dropped and their text kept; the source's own bold and italics dropped; `\\(...\\)` written as `$...$`).
- Left out: formulas of the dot product and the Euclidean distance that contain a vertical bar (it would break the table; those two rows quote another sentence, marked (context)), the worked examples and quizzes, the movie table and the 1D and 2D embedding examples of 4.1, the SGD and WALS pros and cons of 4.2, the comparison table of 5.2, Increase Diversity and Maximize Session Watch Time of 6.2, and the solutions under Diversity and Fairness of 6.3.
- 7. Evaluation Metrics is not part of the course's navigation: the course does not cover evaluation. Its 4 rows come from Google's Machine Learning Glossary (cached 2026-10-30, page last updated 2026-04-10, same CC BY 4.0 footer), which the page names as its source; it stands last, after the course's 6 groups.
