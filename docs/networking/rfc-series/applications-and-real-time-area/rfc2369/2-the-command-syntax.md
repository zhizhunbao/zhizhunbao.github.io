---
title: "2. The Command Syntax"
description: "RFC Series, RFC 2369 The Use of URLs as Meta-Syntax for Core Mail List Commands and Their Transport Through Message Header Fields, 2. The Command Syntax: 4 terms quoted from the RFC."
ms.date: 2026-11-10
---

# 2. The Command Syntax

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **2. The Command Syntax**<br>命令语法 | (No definition) | （无定义） | [Neufeld & Baer, 1998, section 2](https://www.rfc-editor.org/rfc/rfc2369.html#section-2) |
| **Angle-Bracket Enclosed URL**<br>尖括号括起的 URL | "The contents of the list header fields mostly consist of **angle-bracket ('<', '>') enclosed URLs**, with **internal whitespace being ignored**." | 列表头字段的内容主要由**尖括号（'<'、'>'）括起的 URL** 组成，**其内部的空白被忽略**。 | [Neufeld & Baer, 1998, section 2](https://www.rfc-editor.org/rfc/rfc2369.html#section-2) |
| **Order of Preference**<br>优先顺序 | "A list of multiple, alternate, URLs MAY be specified by a comma-separated list of angle-bracket enclosed URLs. The URLs have **order of preference from left to right**. The client application should use **the left most protocol that it supports**, or knows how to access by a separate application." | 可以用逗号分隔的、尖括号括起的 URL 列表给出多个备选 URL。这些 URL 的**优先顺序从左到右**。客户端应用应使用**它所支持的最左边的协议**，或它知道如何借助另一个应用访问的协议。 | [Neufeld & Baer, 1998, section 2](https://www.rfc-editor.org/rfc/rfc2369.html#section-2) |
| **Variable Fields**<br>可变字段 | "Command syntaxes requiring **variable fields to be set by the client** (such as including the user's email address within a command) are **not supported** by this implementation." | 需要**由客户端填入可变字段**的命令语法（例如在命令中包含用户的邮件地址）在本实现中**不受支持**。 | [Neufeld & Baer, 1998, section 2](https://www.rfc-editor.org/rfc/rfc2369.html#section-2) |
| **Client Application**<br>客户端应用 | (context) "To allow for future extension, client applications **MUST follow the following guidelines** for handling the contents of the header fields described in this document: 1) Except where noted for specific fields, if the content of the field (following any leading whitespace, including comments) begins with any character other than the opening angle bracket '<', **the field SHOULD be ignored**." | （语境）为便于今后扩展，客户端应用在处理本文所述头字段的内容时**必须遵循以下准则**：1）除特定字段另有说明外，如果字段内容（跳过开头的空白，包括注释）以左尖括号 '<' 以外的任何字符开头，**该字段应被忽略**。 | [Neufeld & Baer, 1998, section 2](https://www.rfc-editor.org/rfc/rfc2369.html#section-2) |

## References

Neufeld, G., & Baer, J. (1998). *The use of URLs as meta-syntax for core mail list commands and their transport through message header fields* (RFC 2369). RFC Editor. <https://doi.org/10.17487/RFC2369>
