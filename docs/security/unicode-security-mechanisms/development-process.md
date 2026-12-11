---
title: "6 Development Process"
description: "Unicode Security Mechanisms (UTS #39), 6 Development Process: how the confusables data and the identifier modification data were collected, quoted from the standard."
ms.date: 2026-12-11
---

# 6 Development Process

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **6.1 Confusables Data Collection**<br>形近数据的收集 | The confusability data was created by **collecting a number of prospective confusables**, examining those confusables according to **a set of common fonts**, and processing the result for transitive closure. | 形近数据的做法是：**收集一批可能形近的字符**，按**一组常用字体**逐一查看，再对结果求传递闭包。 | [Hadley & Pournader, 2026, 6.1 Confusables Data Collection, para. 1](https://www.unicode.org/reports/tr39/#Data_Collection) |
| **6.2 Identifier Modification Data Collection**<br>标识符修改数据的收集 | The idmod data is gathered in the following way. The basic assignments are derived based on **UCD character properties**, information in [UAX31], and **a curated list of exceptions** based on information from various sources, including the core specification of the Unicode Standard, annotations in the code charts, information regarding CLDR exemplar characters, and external feedback. | idmod 数据按以下方式收集。基本的取值根据 **UCD 字符属性**、[UAX31] 里的信息和**一份人工整理的例外清单**得出；例外清单依据多方信息，包括 Unicode 标准的核心规范、码表里的注释、CLDR 代表字符的信息和外部反馈。 | [Hadley & Pournader, 2026, 6.2 Identifier Modification Data Collection, para. 1](https://www.unicode.org/reports/tr39/#IDMOD_Data_Collection) |

## References

Hadley, J., & Pournader, R. (Eds.). (2026). *Unicode security mechanisms* (Unicode Technical Standard #39, Version 18.0.0). Unicode Consortium. <https://www.unicode.org/reports/tr39/>
