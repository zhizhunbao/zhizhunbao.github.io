---
title: "5. Header Syntax"
description: "RFC Series, RFC 8058 Signaling One-Click Functionality for List Email Headers, 5. Header Syntax: 2 terms quoted from the RFC."
ms.date: 2026-11-10
---

# 5. Header Syntax

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **5. Header Syntax**<br>邮件头语法 | (No definition) | （无定义） | [Levine & Herkula, 2017, section 5](https://www.rfc-editor.org/rfc/rfc8058.html#section-5) |
| **list-unsubscribe-post**<br>list-unsubscribe-post 规则 | "**list-unsubscribe-post** = "List-Unsubscribe-Post:" 0\*1WSP **postarg** CRLF" | **list-unsubscribe-post** 规则 = 字面量 "List-Unsubscribe-Post:"、零或一个空白（WSP）、**postarg** 和 CRLF。 | [Levine & Herkula, 2017, section 5](https://www.rfc-editor.org/rfc/rfc8058.html#section-5) |
| **postarg**<br>postarg 规则 | "**postarg** = **"List-Unsubscribe=One-Click"**" | **postarg** 规则 = 字面量 **"List-Unsubscribe=One-Click"**。 | [Levine & Herkula, 2017, section 5](https://www.rfc-editor.org/rfc/rfc8058.html#section-5) |

## References

Levine, J., & Herkula, T. (2017). *Signaling one-click functionality for list email headers* (RFC 8058). RFC Editor. <https://doi.org/10.17487/RFC8058>
