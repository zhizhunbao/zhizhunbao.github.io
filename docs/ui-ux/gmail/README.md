# Gmail: sources, licence and checklist

Not published (`docfx.json` excludes `**/README.md`). Entry added 2026-11-10 at the user's request, to support the layout and sending set-up of offer2pr.com reminder emails: requirements, standards and support only.

## Placement (decided 2026-11-10 from the skeleton)

UI/UX already had an "Email clients" menu group holding Outlook (Mail in Outlook.com plus Exchange Online nondelivery reports). The new material is the rules each mailbox provider sets for mail coming into it, so it went into the same group, one entry per provider, alphabetical: Gmail, Outlook, Yahoo Mail. Outlook's HTML rendering went into the Outlook entry itself (groups 6 and 7). The two RFCs went where the site rule puts every RFC: Networking, RFC Series, Applications and Real-Time Area (`docs/networking/rfc-series/applications-and-real-time-area/rfc2369/` and `rfc8058/`). The UI/UX Overview figure (`docs/ui-ux/media/ui-ux.png`) still shows four groups without Email clients; it is not redrawn here (figures come after the user confirms the skeleton).

Related pages written the same day:

- Yahoo Mail: `docs/ui-ux/yahoo-mail/` (Sender Requirements & Recommendations, FAQs).
- Outlook: `docs/ui-ux/outlook/` groups 6 (Word 2007 HTML and CSS rendering) and 7 (Outlook (Classic) rendering notes).
- RFC 2369 (List-Help, List-Unsubscribe and the other List- header fields) and RFC 8058 (one-click List-Unsubscribe-Post).
- Canada's anti-spam law (CASL, S.C. 2010, c. 23) is already on the site and is not rewritten here: `docs/social-sciences-humanities/canadian-law/casl/requirements-and-prohibitions.md` (6 Unsolicited electronic messages, 10 Express consent, 11 Unsubscribe mechanism) and `electronic-commerce-protection-regulations-crtc.md` (Information to Be Included in Commercial Electronic Messages, Form of Commercial Electronic Messages). Those pages are a skeleton (definitions pending) as of 2026-11-10.

## Sources (cached 2026-11-10)

`references/official-docs/urls_kb_email_senders_20261110.txt` (`--plain`, all pages fetched):

| Page | URL | Cache |
|---|---|---|
| 1. Email sender guidelines | https://support.google.com/a/answer/81126?hl=en | `md/support-a-answer-81126-hl-en.md` |
| 2. Email sender guidelines FAQ | https://support.google.com/a/answer/14229414?hl=en | `md/support-a-answer-14229414-hl-en.md` |

The two pages are the Google Workspace Admin Help addresses the user named; the served pages are titled "... - Gmail Help" and sit in the Gmail Help topic 7279058 ("1 of 8" and "2 of 8"), so they are numbered 1 and 2 here, in that topic's order. The other six articles of the topic are not cached.

## Licence (checked 2026-11-10)

Google Help Center pages carry only "©2026 Google" and a link to the Google Terms of Service; no open licence. Every row is therefore written in this site's own words and marked "(Summary)" / "（概述）" (repository README, "Term tables"). An official sentence the user pastes replaces a summary word for word.

## Notes

- The guidelines give the bulk threshold two ways: "more than 5,000 messages per day" (guidelines) and "close to 5,000 messages or more ... within a 24-hour period" (FAQ, "What is a bulk sender?"). The rows keep each page's own wording.
- The spam-rate figures differ by place: "below 0.3%" (requirements for all senders), "below 0.30%" (5,000 a day), "below 0.10% and avoid ever reaching ... 0.30%" (Spam rate section and FAQ).
- The FAQ text links the Gmail Help address `support.google.com/mail/answer/81126`; the site cites the Admin Help address the user gave.

## Left out

- Guidelines: the Google Workspace Acceptable Use Policy and Spam and abuse policy links, Guidelines for using email service providers, Guidelines for email service providers, Affiliate marketing, Phishing exercises, Troubleshooting (Safe Browsing, Admin Toolbox, error 421 4.7.0 and 550 5.7.1, IPv6 PTR errors): troubleshooting steps and advice for other audiences, no terms the reminder mail needs.
- FAQ: Support & escalation (how to submit a mitigation request), the per-code message texts of the error table (the codes and what each names are in the Error Code row).

## Checklist

| Page | Form | Status |
|---|---|---|
| Overview (`index.md`) | Summary | written 2026-11-10; the Gmail row itself pending (no defining sentence cached) |
| 1. Email Sender Guidelines | Summary | written 2026-11-10, 26 rows |
| 2. Email Sender Guidelines FAQ | Summary | written 2026-11-10, 21 rows |
