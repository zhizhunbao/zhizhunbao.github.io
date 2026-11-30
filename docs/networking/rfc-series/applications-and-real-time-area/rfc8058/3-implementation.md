---
title: "3. Implementation"
description: "RFC Series, RFC 8058 Signaling One-Click Functionality for List Email Headers, 3. Implementation: 11 terms quoted from the RFC."
ms.date: 2026-11-10
---

# 3. Implementation

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3. Implementation**<br>实现 | (No definition) | （无定义） | [Levine & Herkula, 2017, section 3](https://www.rfc-editor.org/rfc/rfc8058.html#section-3) |
| **Mail Sender**<br>邮件发送方 | "A mail sender that wishes to enable one-click unsubscriptions places **one List-Unsubscribe header field** and **one List-Unsubscribe-Post header field** in the message." | 希望启用一键退订的邮件发送方，在邮件中放入**一个 List-Unsubscribe 头字段**和**一个 List-Unsubscribe-Post 头字段**。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **List-Unsubscribe Header Field**<br>List-Unsubscribe 头字段 | "The List-Unsubscribe header field **MUST contain one HTTPS URI**. It MAY contain **other non-HTTP/S URIs** such as MAILTO:." | List-Unsubscribe 头字段**必须包含一个 HTTPS URI**。它可以包含 MAILTO: 之类的**其他非 HTTP/S URI**。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **List-Unsubscribe-Post Header Field**<br>List-Unsubscribe-Post 头字段 | "The List-Unsubscribe-Post header **MUST contain the single key/value pair** "**List-Unsubscribe=One-Click**"." | List-Unsubscribe-Post 头**必须只包含一个键值对**，即“**List-Unsubscribe=One-Click**”。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **DKIM Signature**<br>DKIM 签名 | "As described below, the message **MUST have a valid DomainKeys Identified Mail (DKIM) signature** that **covers at least the List-Unsubscribe and List-Unsubscribe-Post headers**." | 如下文所述，邮件**必须带有有效的域名密钥识别邮件（DKIM）签名**，且签名**至少覆盖 List-Unsubscribe 和 List-Unsubscribe-Post 两个头**。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **List-Unsubscribe URI**<br>List-Unsubscribe URI | "The URI in the List-Unsubscribe header MUST contain **enough information to identify the mail recipient and the list** from which the recipient is to be removed, so that **the unsubscription process can complete automatically**." | List-Unsubscribe 头中的 URI 必须包含**足以识别收件人和退订列表的信息**（即要把收件人移出的那个列表），使**退订过程能自动完成**。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **Context Information**<br>上下文信息 | "The POST request **MUST NOT include cookies, HTTP authorization**, or **any other context information**." | POST 请求**不得包含 Cookie、HTTP 授权**或**任何其他上下文信息**。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **Opaque Identifier**<br>不透明标识符 | "The URI SHOULD include **an opaque identifier or another hard-to-forge component** in addition to, or instead of, **the plaintext names of the list and the subscriber**." | URI 应当包含**一个不透明标识符或其他难以伪造的成分**，作为**列表名和订阅者名明文**的补充或替代。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **HTTPS Redirect**<br>HTTPS 重定向 | "The mail sender **MUST NOT return an HTTPS redirect**, since redirected POST actions have historically not worked reliably, and many browsers have **turned redirected HTTP POSTs into GETs**." | 邮件发送方**不得返回 HTTPS 重定向**，因为被重定向的 POST 操作历来不可靠，而且许多浏览器会**把被重定向的 HTTP POST 变成 GET**。 | [Levine & Herkula, 2017, section 3.1](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.1) |
| **Mail Receiver**<br>邮件接收方 | "A mail receiver can do a one-click unsubscription by **performing an HTTPS POST to the HTTPS URI** in the List-Unsubscribe header. It sends **the key/value pair in the List-Unsubscribe-Post header** as the request body." | 邮件接收方可以通过**向 List-Unsubscribe 头中的 HTTPS URI 发起 HTTPS POST** 完成一键退订。它把 **List-Unsubscribe-Post 头中的键值对**作为请求体发送。 | [Levine & Herkula, 2017, section 3.2](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.2) |
| **POST Content**<br>POST 内容 | "The POST content **SHOULD be sent as 'multipart/form-data'** [RFC7578] or **MAY be sent as 'application/x-www-form-urlencoded'**." | POST 内容**应当以“multipart/form-data”发送** [RFC7578]，也**可以以“application/x-www-form-urlencoded”发送**。 | [Levine & Herkula, 2017, section 3.2](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.2) |
| **User Consent**<br>用户同意 | "The mail receiver **MUST NOT perform a POST** on the HTTPS URI **without user consent**." | 邮件接收方**不得向该 HTTPS URI 发起 POST**，除非**已征得用户同意**。 | [Levine & Herkula, 2017, section 3.2](https://www.rfc-editor.org/rfc/rfc8058.html#section-3.2) |

## References

Levine, J., & Herkula, T. (2017). *Signaling one-click functionality for list email headers* (RFC 8058). RFC Editor. <https://doi.org/10.17487/RFC8058>
