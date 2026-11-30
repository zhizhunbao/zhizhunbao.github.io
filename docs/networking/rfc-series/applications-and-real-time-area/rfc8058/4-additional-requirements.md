---
title: "4. Additional Requirements"
description: "RFC Series, RFC 8058 Signaling One-Click Functionality for List Email Headers, 4. Additional Requirements: 3 terms quoted from the RFC."
ms.date: 2026-11-10
---

# 4. Additional Requirements

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **4. Additional Requirements**<br>附加要求 | (No definition) | （无定义） | [Levine & Herkula, 2017, section 4](https://www.rfc-editor.org/rfc/rfc8058.html#section-4) |
| **Authentication Identifier**<br>认证标识 | "The message needs **at least one valid authentication identifier**. In this version of the specification, the only supported identifier type is DKIM [RFC6376]. Hence, senders **MUST apply at least one valid DKIM signature** to the message." | 邮件需要**至少一个有效的认证标识**。在本版规范中，唯一支持的标识类型是 DKIM [RFC6376]。因此，发送方**必须给邮件加上至少一个有效的 DKIM 签名**。 | [Levine & Herkula, 2017, section 4](https://www.rfc-editor.org/rfc/rfc8058.html#section-4) |
| **h= Tag**<br>h= 标签 | "The List-Unsubscribe and List-Unsubscribe-Post headers **MUST be covered by the signature** and **included in the "h=" tag** of a valid DKIM-Signature header field." | List-Unsubscribe 和 List-Unsubscribe-Post 两个头**必须被签名覆盖**，并**列入“h=”标签**，该标签属于某个有效的 DKIM-Signature 头字段。 | [Levine & Herkula, 2017, section 4](https://www.rfc-editor.org/rfc/rfc8058.html#section-4) |
| **One-Click Unsubscribe**<br>一键退订 | (context) "If the message **does not have the required DKIM signature**, the mail receiver **SHOULD NOT offer a one-click unsubscribe** for that message." | （语境）如果邮件**没有所要求的 DKIM 签名**，邮件接收方**不应为该邮件提供一键退订**。 | [Levine & Herkula, 2017, section 4](https://www.rfc-editor.org/rfc/rfc8058.html#section-4) |

## References

Levine, J., & Herkula, T. (2017). *Signaling one-click functionality for list email headers* (RFC 8058). RFC Editor. <https://doi.org/10.17487/RFC8058>
