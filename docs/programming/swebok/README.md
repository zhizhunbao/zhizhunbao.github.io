# SWEBOK: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Guide to the Software Engineering Body of Knowledge (SWEBOK Guide), editor Hironori Washizaki, IEEE Computer Society. Two cached forms:

- its table of contents, the "SWEBOK Guide V4.0 Topics" page (https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics, anchors `#1` to `#18`), cached 2026-11-07 (`references/official-docs/urls_kb_swebok.txt`): the first source of the 18 chapter rows of the Overview, replaced the same day by the PDF;
- the Guide itself, v4.0a ("Released August 2026", 411 pages), downloaded by Frank on 2026-11-07 through the form on the V4 download page (https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4), cached as `cache/pdf/swebok-v4.pdf`, with Chapter 1 as text in `cache/pdf/swebok-v4-ch01.txt` (PDF pages 43 to 62, printed pages 1-1 to 1-20): the source of every Chapter 1 page. Sources cite the chapter, section, paragraph and printed page, linked to the download page.

Status (2026-11-07): Chapter 1 written; asked for by Frank as the outline of requirements engineering (how to tell whether a product's features are complete), for his other sessions. Chapters 2 to 18 are skeletons (Frank: "其他章节也补上", the same day): a folder per chapter, a page per topic, each topic's subtopics (and their fourth-level items, such as 2: 3.2.1) as rows named as table-of-contents titles with the Guide's numbers, definitions pending, from the PDF's bookmarks with the printed page of each. Their Chinese names were drafted with the local model (qwen3.6, 686 titles) and unified with Chapter 1 (干系人 for stakeholder, 架构 for architecture, 构造 for construction); they are checked as each chapter is read. Each chapter's terms are added when it is read, as Chapter 1's were. The appendices (A Knowledge Area Description Specifications, B IEEE and ISO/IEC Standards, C Consolidated Reference List) have no rows.

Names: the PDF's titles are kept where the topics page differs: Chapter 1 "Software Requirements" (topics page: "Software Requirements Fundamentals"), 4.5 "Additional Attributes of Requirements" ("Requirement"), Chapter 5 "Software Testing" ("Software Testing Fundamentals").

| Chapter | Topics | Subtopics | Read |
|---|---|---|---|
| 1 Software Requirements | 8 | 37 | yes |
| 2 Software Architecture | 4 | 19 | no |
| 3 Software Design | 6 | 36 | no |
| 4 Software Construction | 5 | 38 | no |
| 5 Software Testing | 8 | 99 | yes |
| 6 Software Engineering Operations | 6 | 31 | no |
| 7 Software Maintenance | 5 | 32 | no |
| 8 Software Configuration Management | 7 | 33 | no |
| 9 Software Engineering Management | 7 | 24 | no |
| 10 Software Engineering Process | 3 | 17 | no |
| 11 Software Engineering Models and Methods | 4 | 15 | no |
| 12 Software Quality | 4 | 24 | no |
| 13 Software Security | 6 | 19 | no |
| 14 Software Engineering Professional Practice | 3 | 32 | no |
| 15 Software Engineering Economics | 10 | 56 | no |
| 16 Computing Foundations | 9 | 57 | no |
| 17 Mathematical Foundations | 13 | 20 | no |
| 18 Engineering Foundations | 10 | 22 | no |

## Chapter 1: what is a term

Terms are the words the chapter sets in italics as names of concepts, the subtopic titles (renamed to the term each defines), and the named items of its lists (the properties of requirements in 3.1, the elicitation techniques in 2.2, the stakeholders in 2.1). Each row quotes the sentence or list item that names it; a list item that only names a technique has "(No definition)".

| Page | Terms | Read |
|---|---|---|
| Chapter page (Introduction) | Software Requirements, Requirements Engineering, Incompleteness, Ambiguity, Defect, and the 8 topics | yes |
| 1. Software Requirements Fundamentals | 15 (1.8 "Why Categorize Requirements This Way?" names no term of its own: its terms are Divide and Conquer and Perfect Technology Filter) | yes |
| 2. Requirements Elicitation | 28 | yes |
| 3. Requirements Analysis | 23 | yes |
| 4. Requirements Specification | 26 | yes |
| 5. Requirements Validation | 5 | yes |
| 6. Requirements Management Activities | 6 | yes |
| 7. Practical Considerations | 11 | yes |
| 8. Software Requirements Tools | 4 | yes |

Left out, named in passing with no sentence of their own:

- Introduction: bug (another name in the Defect sentence); the life cycles (waterfall, Inception and Elaboration phases, Agile), which belong to the Software Engineering Process KA.
- 1.8: recursive design.
- 2.1: the other stakeholders of the list (subject matter experts, operations staff, first-level product support staff, professional bodies, regulatory agencies, special interest groups, developers) and the non-person sources (documentation, other systems, business context, computing environment).
- 2.2: the non-technique sources of the second list (previous versions, defect tracking database, interfacing systems, ISO/IEC 25010, security requirements, standards and regulations); brainstorming (inside the Meetings row).
- 3.1: the unnamed properties (represent true stakeholder needs, use stakeholder vocabulary, be acceptable to all stakeholders).
- 4.3: unit test, acceptance test, refactoring; Domain Testing, Boundary Value Analysis and Pairwise Testing (Software Testing KA).
- 4.4: UML, SysML, Z, VDM, SDL (named languages; UML has its own entry elsewhere).
- 4.5: the attributes of the list (tag, rationale, source, priority...).
- 6.2: product backlog.
- 7.2: the priority scales (enumerated, numerical, sorted lists).
- 8.2: theorem provers, model checkers.

## Chapter 5

Read 2026-11-29, for the Offer2PR development diary, which cites a Chapter 5 row as the source of each test method. Text: `cache/pdf/swebok-v4-ch05.txt`, PDF pages 117 to 150, printed pages 5-1 to 5-34 (the chapter text ends on 5-30; the matrix and references follow).

Unlike Chapter 1, the rows keep the skeleton's numbered table-of-contents names (the diary already cites names such as "2.2.5 Regression Testing"); no row was added or removed. Each row quotes the sentence of its section that defines or says what the subject is, word for word; a source paragraph is counted from the section heading, a new paragraph being an indented first line; the page is the printed page where the quoted sentence starts. Typos in the skeleton's English names are kept as they are: "3.1.2 Bounday Value Analysis", "3.6 ... theApplication", "4.2.3 ... ofDifferent".

| Page | Rows | (No definition) |
|---|---|---|
| Chapter page (Introduction) | 9 | 1. Software Testing Fundamentals |
| 1. Software Testing Fundamentals | 19 | Software Testing Fundamentals (the section only says what it covers); 1.2 Key Issues (the same) |
| 2. Test Levels | 19 | none |
| 3. Test Techniques | 29 | none |
| 4. Test-Related Measures | 11 | none |
| 5. Test Process | 18 | 5.2 Test Sub-Processes and Activities (one sentence saying the activities follow) |
| 6. Software Testing in the Development Processes and the Application Domains | 5 | 6.1 Testing Inside Software Development Processes (the same) |
| 7. Testing of and Testing Through Emerging Technologies | 3 | 7.1 and 7.2 (only a bulleted list, no sentence of their own) |
| 8. Software Testing Tools | 3 | none |

Named in the chapter with no row (rows were not to be added in this pass):

- Introduction: the italicized key issues System Under Test, Test Case, Dynamic, Finite, Selected, Expected; test suite.
- 3.1.5 Decision Table: a section of the PDF that the skeleton has no row for.
- 2.2.7: the listed non-functional tests (performance, load, stress, volume, failover, reliability, compatibility, scalability, elasticity, infrastructure, back-to-back, recovery testing).
- 3.1.9: fuzz testing, adaptive random testing. 3.3.3: Ad Hoc, monkey, pair (buddy), quick and smoke testing, gamification. 3.4: mutation testing, mutant, coupling effect, metamorphic testing. 3.6: keyword-driven testing.
- 6.2: the domain tests (automotive, IoT, legal, mobile, avionics, healthcare, embedded, GUI, gaming, real-time, SOA, finance). 7.1 and 7.2: the bulleted technologies (AI/ML/DL, blockchain, cloud, concurrent and distributed, simulation, crowdsourcing).
- 8.2: the tool categories (test harnesses, test generators, capture/replay, oracle and comparators, coverage analyzers, tracers, regression testing tools, and the rest of the list).
