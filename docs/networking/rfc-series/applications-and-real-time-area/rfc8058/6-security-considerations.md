---
title: "6. Security Considerations"
description: "RFC Series, RFC 8058 Signaling One-Click Functionality for List Email Headers, 6. Security Considerations: 2 terms quoted from the RFC."
ms.date: 2026-11-10
---

# 6. Security Considerations

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **6. Security Considerations**<br>安全考量 | (No definition) | （无定义） | [Levine & Herkula, 2017, section 6](https://www.rfc-editor.org/rfc/rfc8058.html#section-6) |
| **Key/Value Pair**<br>键值对 | (context) "The content of the List-Unsubscribe-Post header is **limited to a single known key/value pair** to **prevent an attacker from creating malicious messages** where the POST operation could simulate a user filling in an arbitrary form on a victim website." | （语境）List-Unsubscribe-Post 头的内容**限定为一个已知的键值对**，是为了**防止攻击者制造恶意邮件**，让 POST 操作冒充用户在受害网站上填写任意表单。 | [Levine & Herkula, 2017, section 6](https://www.rfc-editor.org/rfc/rfc8058.html#section-6) |
| **Hard-to-Forge Component**<br>难以伪造的成分 | "Since the mailer's server that receives the POST request **cannot in general tell where the request is coming from**, the URI SHOULD contain **an opaque identifier or another hard-to-forge component** to identify the list and recipient address." | 由于接收 POST 请求的发件方服务器**一般无法判断请求来自哪里**，URI 应当包含**一个不透明标识符或其他难以伪造的成分**，用来识别列表和收件人地址。 | [Levine & Herkula, 2017, section 6](https://www.rfc-editor.org/rfc/rfc8058.html#section-6) |

## References

Levine, J., & Herkula, T. (2017). *Signaling one-click functionality for list email headers* (RFC 8058). RFC Editor. <https://doi.org/10.17487/RFC8058>
