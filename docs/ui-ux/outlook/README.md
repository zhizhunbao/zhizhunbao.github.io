# Outlook: allowed pages and term checklist

Not published (`docfx.json` excludes `**/README.md`).

Source: Microsoft Support, "Mail in Outlook.com" (https://support.microsoft.com/en-us/outlook/mail-in-outlook-com), reached from "Outlook.com support categories", Email; plus Microsoft Learn, "Email nondelivery reports and SMTP errors in Exchange Online", as group 5, because the Mail page has no entry on bounced mail. Cached 2026-11-08, `references/official-docs/urls_kb_outlook_20261108.txt` (`--plain`).

Status (2026-11-08): skeleton. Groups and articles are the Mail page's, in its order. Each article is a page with one row, a table-of-contents title; articles are cached and read one at a time when their terms are written. Only group 5 lists its parts, because only that article is cached.

Left out: "Mark email as junk or block senders in Outlook.com" (same address as 4.1); "Need more help?" (links).

Not listed on the Mail page: automatic forwarding of incoming mail. Found 2026-11-08 under See also of 4.4, "Use rules to automatically forward messages in Outlook": a row on 4.4, definition pending until that article is cached.

Licence: Microsoft Support pages show no open licence (checked 2026-11-08), so groups 1 to 4 start with "(Summary)" (repository README, "Term tables"); an official sentence Frank pastes replaces a summary word for word. Group 5 comes from `MicrosoftDocs/SupportArticles-docs` (`original_content_git_url` of the cached page), licensed CC BY 4.0, and quotes word for word.

| Page | Read |
|---|---|
| 1.1 Create, reply to, or forward email messages in Outlook.com | yes (2026-11-08) |
| 1.2 Send email from a different address in Outlook.com | no |
| 1.3 Add pictures or attach files in Outlook | no |
| 2.1 Sort email messages in Outlook.com | no |
| 2.2 Create a folder in Outlook.com | no |
| 2.3 Move or rename a folder in Outlook.com | no |
| 2.4 Delete a folder in Outlook.com | no |
| 2.5 Organize your inbox with Archive, Sweep, and other tools in Outlook.com | no |
| 2.6 Search Mail and People in Outlook.com | no |
| 3.1 Create and add an email signature in Outlook.com | no |
| 3.2 Customize your email message in Outlook.com | no |
| 3.3 Personalize your new Mail experience in Outlook.com | no |
| 3.4 Change font size and appearance of email in Outlook.com | no |
| 3.5 Change the time zone and language settings in Outlook.com | no |
| 3.6 Dark mode in Outlook.com | no |
| 4.1 Block senders or mark email as junk in Outlook.com | no |
| 4.2 Delete all email in Outlook.com | no |
| 4.3 Restore deleted email messages in Outlook.com | no |
| 4.4 Manage email messages by using rules in Outlook | yes (2026-11-08) |
| 4.5 Deal with abuse, phishing, or spoofing in Outlook.com | no |
| 5. Email nondelivery reports and SMTP errors in Exchange Online | yes (2026-11-08) |
| 6. Word 2007 HTML and CSS Rendering Capabilities in Outlook 2007 | yes (2026-11-10) |
| 7. Troubleshoot Email Rendering in Customer Insights - Journeys | yes (2026-11-10) |

## Groups 6 and 7: how Outlook renders HTML email (added 2026-11-10)

Added at the user's request with the Gmail and Yahoo Mail entries (placement in `docs/ui-ux/gmail/README.md`), for the layout of offer2pr.com reminder emails. Cached 2026-11-10: `references/official-docs/urls_kb_email_senders_20261110.txt` (group 6) and `urls_kb_email_senders_2_20261110.txt` (group 7), both `--plain`.

- 6 is Microsoft's own reference, "Word 2007 HTML and CSS Rendering Capabilities in Outlook 2007 (Part 1 of 2)" (Rajabi and Ehrli, August 2006; Learn previous-versions archive, page dated 2014-07-09, `learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/aa338201(v=office.12)`). Its `original_content_git_url` is the private docs-archive repository, not a public CC BY 4.0 one, and Learn's terms grant no open licence for it, so its rows are "(Summary)". It covers Outlook 2007 only; Microsoft has no later list of the same kind among the pages found. Part 2 (the validator tool) is not cached.
- 7 is a current Microsoft Learn page, "Troubleshoot email rendering in Customer Insights - Journeys" (ms.date 2026-10-22), whose Outlook (Classic) section states that Outlook (Classic) uses a Word-based HTML processing engine; it comes from `MicrosoftDocs/SupportArticles-docs` (CC BY 4.0, as group 5), so its rows are quoted. Only its "Email rendering and best practices" list and its Outlook (Classic) section are used; Gmail, Outlook mobile, Bell.net, Orange mobile and T-Online sections are left out.
- Findings the user asked about (border-radius, float, max-width, background-color, padding on table cells): page 6 lists float as unsupported (CSS 1 and CSS 2.1 lists) and max-width as unsupported (CSS 2.1 list); background-color is in CORE (every element); padding is only in FULL, the level of TD and TH, and not of DIV, P or SPAN. border-radius is not named anywhere on page 6 (it is a later CSS property than the two levels the page compares); page 7 names it only in its rounded-button notes (rounded corners lost over VML backgrounds and after forwarding), so it is a row there, not on page 6.
- Page 6 lists display and unicode-bidi both in CORE and among the unsupported CSS 2.1 properties (display also among CSS 1); the rows follow each list as printed.
- Not included (未收录): third-party support tables such as caniemail.com, which are not Microsoft pages and so are not sources here.
