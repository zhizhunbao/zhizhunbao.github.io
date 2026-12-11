---
title: "3 Identifier Characters"
description: "Unicode Security Mechanisms (UTS #39), 3 Identifier Characters: the general, IDN and email security profiles for identifiers, quoted from the standard."
ms.date: 2026-12-11
---

# 3 Identifier Characters

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3 Identifier Characters**<br>标识符字符 | **Deliberately restricting the characters** that can be used in identifiers is **an important security technique**. | **有意限制**标识符里可以使用的字符，是**一项重要的安全手段**。 | [Hadley & Pournader, 2026, 3 Identifier Characters, para. 2](https://www.unicode.org/reports/tr39/#Identifier_Characters) |
| **3.1 General Security Profile for Identifiers**<br>标识符的通用安全配置 | The files under [idmod] provide **data for a profile of identifiers** in environments where security is at issue. The files contain **a set of characters recommended to be restricted** from use. | [idmod] 下的文件为注重安全的环境提供**一份标识符配置的数据**。这些文件含有**一组建议限制使用的字符**。 | [Hadley & Pournader, 2026, 3.1 General Security Profile for Identifiers, para. 1](https://www.unicode.org/reports/tr39/#General_Security_Profile) |
| **3.2 IDN Security Profiles for Identifiers**<br>标识符的国际化域名安全配置 | Version 1 of this document defined operations and data that apply to [IDNA2003], which **has been superseded by [IDNA2008]** and Unicode Technical Standard #46, "Unicode IDNA Compatibility Processing" [UTS46]. The identifier modification data can be applied to **whichever specification of IDNA is being used**. | 本文件第 1 版定义了适用于 [IDNA2003] 的操作和数据，而 [IDNA2003] **已被 [IDNA2008]** 和 Unicode 技术标准第 46 号《Unicode IDNA 兼容处理》[UTS46] 取代。标识符修改数据可以用于**正在使用的任何一种 IDNA 规范**。 | [Hadley & Pournader, 2026, 3.2 IDN Security Profiles for Identifiers, para. 1](https://www.unicode.org/reports/tr39/#IDN_Security_Profiles) |
| **3.3 Email Security Profiles for Identifiers**<br>标识符的电子邮件安全配置 | The SMTP Extension for Internationalized Email provides for **specifications of internationalized email addresses** [EAI]. However, it does not provide for testing those addresses for security issues. This section provides **an email security profile** that may be used for that. | 《国际化电子邮件的 SMTP 扩展》规定了**国际化电子邮件地址的规范** [EAI]，但没有规定怎样检查这些地址的安全问题。本节提供可用于此的**一份电子邮件安全配置**。 | [Hadley & Pournader, 2026, 3.3 Email Security Profiles for Identifiers, para. 1](https://www.unicode.org/reports/tr39/#Email_Security_Profiles) |

## References

Hadley, J., & Pournader, R. (Eds.). (2026). *Unicode security mechanisms* (Unicode Technical Standard #39, Version 18.0.0). Unicode Consortium. <https://www.unicode.org/reports/tr39/>
