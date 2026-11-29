# Job Bank: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`). Source: Job Bank (https://www.jobbank.gc.ca/, Employment and Social Development Canada), its main menu as the site loads it (`/themes-sat/ajax/appmenu.xhtml`), cached 2026-11-06: 39 pages, list `references/official-docs/urls_kb_jobbank_menu.txt`.

Status (2026-11-06): skeleton. Groups are the menu's groups that hold terms, in the menu's order (1. Job Search, 2. Training and Careers, 3. Labour Market Information, 4. Hiring); pages are their menu items, in order, named as the menu names them (title case). Each page has one row, its own subject, as a table-of-contents title; its terms are added when the page is read, one page at a time (repository README, "New terms from a new documentation set"). Each group's landing page (Find a job, Choose a career, Explore the market, Fill a position) is the source of its group row; About us is the source of the Job Bank row.

Left out (no terms): About: Our network (partners) and What's new (release notes); the link hubs Resources for job seekers, Career planning advice and Resources for employers. "Job profiles" is in two menus (Training and careers, Labour market information) and has one page, 2.3. "Post a job" opens the employer sign-in; its page cites Fill a position.

Placement (Frank, 2026-11-06): the whole entry sits in Economics and Business, the time-bound reports (wages, outlooks, snapshots) included, rather than splitting them into Market.

| Page | Read |
|---|---|
| 1.1 Search | no |
| 1.2 Mobile App | no |
| 1.3 Job Alerts | no |
| 1.4 Job Match | yes (2026-11-06) |
| 1.5 Resume Builder | yes (2026-11-06) |
| 1.6 Browse Jobs | no |
| 1.7 Employment Centres | no |
| 1.8 Help for Specific Audiences | no |
| 2.1 School to Work Transition Tool | no |
| 2.2 Career Quizzes | no |
| 2.3 Job Profiles | yes (2026-11-06; the tabs and their terms read on the Chef profile, NOC 62200, cached as `urls_kb_jobbank_profile_chef.txt`; licensing and foreign credential recognition read on the registered nurse profile, NOC 31301, `urls_kb_jobbank_profile_rn.txt`) |
| 2.4 Job Transition Tool | no |
| 2.5 Training Finder | no |
| 3.1 Wage Reports | no |
| 3.2 Outlook Reports | no |
| 3.3 Job Market Snapshots | no |
| 3.4 Sectoral Profiles | no |
| 3.5 Economic Scans | no |
| 3.6 Labour Market News | no |
| 3.7 Reports by Province or Territory | no |
| 3.8 National Occupational Classification | no |
| 3.9 Occupational and Skills Information System | no |
| 3.10 Canadian Occupational Projection System | no |
| 3.11 Labour Market Information Resources | no |
| 4.1 Post a Job | no |
| 4.2 Available Workers Dashboard | no |
| 4.3 Hiring a Diverse Workforce | no |
| 5.1 Register an employer | no |
| 5.2 Create a business profile | no |
| 5.3 Advertise on behalf of an employer | no |
| 5.4 Manage applications | no |
| 5.5 Post a job | no |
| 5.6 Get information about programs for hiring temporary foreign workers | no |
| 5.7 Find the right candidates with Job Match | yes (2026-11-29; all 11 question pages, 32 rows) |
| 5.8 Questions about the Social Insurance Number (SIN) | no |
| 5.9 Create an account or sign up on Job Bank | no |
| 5.10 Fix a sign-in issue | no |
| 5.11 Search for jobs on the Job Bank mobile app | no |
| 5.12 Upload my resume | yes (2026-11-08; the topic page shows answers cut off, so terms come from the sentences it shows) |
| 5.13 Search for jobs on Job Bank | partly (2026-11-08: Job search activities only) |
| 5.14 Apply for jobs | yes (2026-11-08; the topic page shows answers cut off, so terms come from the sentences it shows) |
| 5.15 Be matched to jobs | yes (2026-11-08; the topic page shows answers cut off, so terms come from the sentences it shows) |
| 5.16 Receive job alerts by email | yes (2026-11-08; the topic page shows answers cut off, so terms come from the sentences it shows) |
| 5.17 Find an employment centre | no |
| 5.18 Create a resume | no |
| 5.19 Find a job in Canada as a foreign job seeker | no |
| 5.20 Find labour market information | no |
| 5.21 Plan my career and education | no |

5. Support added 2026-11-08 at Frank's request (skeleton for the account module's gaps): the groups and topics of https://www.jobbank.gc.ca/helpsupport in its order, numbered 5.1 to 5.21; each page lists its official questions as Parts, cached as `urls_kb_me_gaps_20261108.txt` and `urls_kb_me_gaps_2_20261108.txt`.

Licence of Support pages: https://www.canada.ca/en/transparency/terms.html (read 2026-11-08) allows non-commercial reproduction with accuracy, the complete title and the source address, so rows quote word for word. Not yet a term: "Resume viewed by employer" (the topic page cuts that answer off).

5.7 filled 2026-11-29 (sources for the redesign of Offer2PR's resume and job match score): the topic page shows answers cut off, so each of its 11 questions' own page (`/support/question?qaid=<n>&tid=15`, the numbers from the cached topic page) was cached as `urls_kb_jobbank_job_match_employers_20261129.txt` (`--plain`; date modified on all 11 pages 2026-09-24). Rows follow the topic page's question order; each quotes its question page, and every quote was checked by script against the cached page (only `**` added). Row names are the page's own words: the screens and columns it names (Matches and reports, Summary of current matches, Match score, First 30 Days, 31+ Days - Canadian, 31+ Days - Express Entry candidates, Comparison chart, Reject profile), the two matching modes as "default mode" and "strict mode" (136; one row each, both quoting the same sentence, each bolding its own half) and "Minimum requirements" (61). The page prints "31+ Days – Canadians" (61) and "31+ Days - Canadian" (140) for the same column; the row keeps 140's spelling. Left out: the steps list of 206 ("To find the profile of the job seeker you invited, follow these steps"), which the cached Markdown does not hold, and 178's sign-in instructions; the employer screens behind sign-in were not opened.
