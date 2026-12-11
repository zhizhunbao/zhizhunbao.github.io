---
title: "7 Data Files"
description: "Unicode Security Mechanisms (UTS #39), 7 Data Files: the identifier modification files, confusables.txt, confusablesSummary.txt and intentional.txt, quoted from Table 2 of the standard."
ms.date: 2026-12-11
---

# 7 Data Files

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **7 Data Files**<br>数据文件 | The following files **provide data used to implement the recommendations** in this document. The data **may be refined in future versions** of this specification. | 下列文件**提供实现本文件各项建议所用的数据**。这些数据**可能在本规范以后的版本里修订**。 | [Hadley & Pournader, 2026, 7 Data Files, para. 1](https://www.unicode.org/reports/tr39/#Data_Files) |
| **IdentifierStatus.txt, IdentifierType.txt**<br>标识符状态与类型文件 | Identifier_Type and Identifier_Status: Provides **the list of additions and restrictions** recommended for **building a profile of identifiers** for environments where security is at issue. | Identifier_Type 与 Identifier_Status：提供为注重安全的环境**建立标识符配置**时建议采用的**增补与限制清单**。 | [Hadley & Pournader, 2026, 7 Data Files, Table 2](https://www.unicode.org/reports/tr39/#Data_File_List) |
| **confusables.txt**<br>形近字符文件 | Visually Confusable Characters: Provides **a mapping for visual confusables** for use in **detecting possible security problems**. The usage of the file is described in Section 4, Confusable Detection. | 视觉上形近的字符：提供**形近字符的映射**，用于**检测可能的安全问题**。文件的用法见第 4 节“形近检测”。 | [Hadley & Pournader, 2026, 7 Data Files, Table 2](https://www.unicode.org/reports/tr39/#Data_File_List) |
| **confusablesSummary.txt**<br>形近字符汇总文件 | A summary view of the confusables: **Groups each set of confusables together**, listing them first on a line starting with #, then **individually with names and code points**. | 形近字符的汇总视图：**把每一组形近字符放在一起**，先在以 # 开头的一行里列出，再**逐个列出名称和码点**。 | [Hadley & Pournader, 2026, 7 Data Files, Table 2](https://www.unicode.org/reports/tr39/#Data_File_List) |
| **intentional.txt**<br>有意同形映射文件 | Intentional Confusable Mappings: **A selection of characters** whose glyphs in any particular typeface would probably be **designed to be identical in shape** when using a harmonized typeface design. | 有意同形的映射：**挑选出的一批字符**，在采用协调一致的字体设计时，它们在任何一款字体里的字形多半会**被设计成完全相同的形状**。 | [Hadley & Pournader, 2026, 7 Data Files, Table 2](https://www.unicode.org/reports/tr39/#Data_File_List) |

## References

Hadley, J., & Pournader, R. (Eds.). (2026). *Unicode security mechanisms* (Unicode Technical Standard #39, Version 18.0.0). Unicode Consortium. <https://www.unicode.org/reports/tr39/>
