---
title: "1. Introduction and Motivation"
description: "RFC Series, RFC 8058 Signaling One-Click Functionality for List Email Headers, 1. Introduction and Motivation: 4 terms quoted from the RFC."
ms.date: 2026-11-10
---

# 1. Introduction and Motivation

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **1. Introduction and Motivation**<br>引言与动机 | (No definition) | （无定义） | [Levine & Herkula, 2017, section 1](https://www.rfc-editor.org/rfc/rfc8058.html#section-1) |
| **Anti-Spam Software**<br>反垃圾邮件软件 | (context) "But anti-spam software often **fetches all resources in mail header fields automatically**, without any action by the user, and there is **no mechanical way for a sender to tell** whether a request was made automatically by anti-spam software or manually requested by a user." | （语境）但反垃圾邮件软件常常在用户没有任何操作的情况下**自动抓取邮件头字段中的所有资源**，而且**发件方没有机械的办法分辨**一个请求是反垃圾邮件软件自动发出的，还是用户手动发出的。 | [Levine & Herkula, 2017, section 1](https://www.rfc-editor.org/rfc/rfc8058.html#section-1) |
| **Landing Page**<br>落地页 | (context) "To prevent accidental unsubscriptions, senders return **landing pages with a confirmation step** to **finish the unsubscribe request**." | （语境）为防止意外退订，发件方返回**带确认步骤的落地页**来**完成退订请求**。 | [Levine & Herkula, 2017, section 1](https://www.rfc-editor.org/rfc/rfc8058.html#section-1) |
| **HTTPS POST Action**<br>HTTPS POST 操作 | "This document addresses this part of the problem, with **an HTTPS POST action for mail receivers**. Mail senders can distinguish this action from other unsubscribe requests and handle it as **a one-click unsubscription without manual intervention** by the mail recipient." | 本文用一种**供邮件接收方使用的 HTTPS POST 操作**来解决这部分问题。邮件发送方能把这一操作与其他退订请求区分开，并把它当作**无需收件人手动干预的一键退订**来处理。 | [Levine & Herkula, 2017, section 1](https://www.rfc-editor.org/rfc/rfc8058.html#section-1) |
| **Mail User Agent (MUA)**<br>邮件用户代理 | (context) "Allow MUA (Mail User Agent) users to unsubscribe from mailing lists **in a familiar environment** and **without leaving the MUA context**." | （语境）让 MUA（邮件用户代理）的用户能**在熟悉的环境中**、**不离开 MUA** 就退订邮件列表。 | [Levine & Herkula, 2017, section 1](https://www.rfc-editor.org/rfc/rfc8058.html#section-1) |

## References

Levine, J., & Herkula, T. (2017). *Signaling one-click functionality for list email headers* (RFC 8058). RFC Editor. <https://doi.org/10.17487/RFC8058>
