---
title: "Unicode Security Mechanisms"
description: "Unicode Technical Standard #39, Unicode Security Mechanisms (version 18.0.0, 2026): what the standard is and what each of its seven sections covers, quoted from the standard."
ms.date: 2026-12-11
---

# Unicode Security Mechanisms

| Item | Value |
|---|---|
| Official source | [Unicode Technical Standard #39, Unicode Security Mechanisms](https://www.unicode.org/reports/tr39/) |
| Publisher | Unicode Consortium |
| Version | 18.0.0, revision 34, dated 2026-08-27 (checked on 2026-12-11) |
| Data files | <https://www.unicode.org/Public/18.0.0/security/> |

| Group | Pages |
|---|---|
| 1 Introduction | 0 |
| 2 Conformance | 0 |
| [3 Identifier Characters](identifier-characters.md) | 1 |
| [4 Confusable Detection](confusable-detection.md) | 1 |
| [5 Detection Mechanisms](detection-mechanisms.md) | 1 |
| [6 Development Process](development-process.md) | 1 |
| [7 Data Files](data-files.md) | 1 |

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Unicode Security Mechanisms**<br>Unicode Technical Standard #39<br>Unicode 安全机制 | Because Unicode contains such a large number of characters and incorporates the varied writing systems of the world, **incorrect usage can expose programs or systems** to possible security attacks. This document specifies **mechanisms that can be used to detect** possible security problems. | 由于 Unicode 收了数量极大的字符、涵盖世界上各种书写系统，**使用不当会让程序或系统暴露**在可能的安全攻击之下。本文件规定了**可用来检测**可能的安全问题的机制。 | [Hadley & Pournader, 2026, Summary](https://www.unicode.org/reports/tr39/) |
| **1 Introduction**<br>引言 | Unicode Technical Report #36, "Unicode Security Considerations" [UTR36] provides **guidelines for detecting and avoiding security problems** connected with the use of Unicode. This document specifies **mechanisms that are used in that document**, and can be used elsewhere. | Unicode 技术报告第 36 号《Unicode 安全考虑》[UTR36] 针对与使用 Unicode 有关的安全问题，给出**检测和避免这些问题的指导**。本文件规定**那份文件里用到的机制**，这些机制也可用在别处。 | [Hadley & Pournader, 2026, 1 Introduction](https://www.unicode.org/reports/tr39/#Introduction) |
| **2 Conformance**<br>一致性 | **An implementation claiming conformance** to this specification must do so in conformance to **the following clauses**: | **声称符合**本规范的实现，必须按**下列条款**做到符合： | [Hadley & Pournader, 2026, 2 Conformance](https://www.unicode.org/reports/tr39/#Conformance) |
| **3 Identifier Characters**<br>标识符字符 | Identifiers ("IDs") are **strings used in application contexts** to refer to **specific entities of certain significance** in the given application. | 标识符（“ID”）是**在应用环境里使用的字符串**，用来指代该应用中**有一定重要性的特定实体**。 | [Hadley & Pournader, 2026, 3 Identifier Characters, para. 1](https://www.unicode.org/reports/tr39/#Identifier_Characters) |
| **4 Confusable Detection**<br>形近检测 | The data in [confusables] provide **a mechanism for determining** when two strings are **visually confusable**. | [confusables] 里的数据提供**一种判定机制**，判定两个字符串什么时候**在视觉上会被混淆**。 | [Hadley & Pournader, 2026, 4 Confusable Detection, para. 1](https://www.unicode.org/reports/tr39/#Confusable_Detection) |
| **5 Detection Mechanisms**<br>检测机制 | (No definition) | （无定义句） | [Hadley & Pournader, 2026, 5 Detection Mechanisms](https://www.unicode.org/reports/tr39/#Detection_Mechanisms) |
| **6 Development Process**<br>数据的制作过程 | As discussed in Unicode Technical Report #36, "Unicode Security Considerations" [UTR36], **confusability among characters** cannot be an exact science. There are many factors that make confusability **a matter of degree**: | 如 Unicode 技术报告第 36 号《Unicode 安全考虑》[UTR36] 所述，**字符之间会不会被混淆**做不成一门精确的科学。有许多因素使混淆成为**程度问题**： | [Hadley & Pournader, 2026, 6 Development Process, para. 1](https://www.unicode.org/reports/tr39/#Development_Process) |
| **7 Data Files**<br>数据文件 | The following files **provide data used to implement the recommendations** in this document. The data **may be refined in future versions** of this specification. | 下列文件**提供实现本文件各项建议所用的数据**。这些数据**可能在本规范以后的版本里修订**。 | [Hadley & Pournader, 2026, 7 Data Files, para. 1](https://www.unicode.org/reports/tr39/#Data_Files) |

## References

Hadley, J., & Pournader, R. (Eds.). (2026). *Unicode security mechanisms* (Unicode Technical Standard #39, Version 18.0.0). Unicode Consortium. <https://www.unicode.org/reports/tr39/>
