---
title: "5 Detection Mechanisms"
description: "Unicode Security Mechanisms (UTS #39), 5 Detection Mechanisms: mixed-script, restriction-level, mixed-number and optional detection, with the resolved script set and the mixed-script and single-script definitions, quoted from the standard."
ms.date: 2026-12-11
---

# 5 Detection Mechanisms

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **5.1 Mixed-Script Detection**<br>混用文字检测 | The Unicode Standard supplies information that can be used for **determining the script of characters** and **detecting mixed-script text**. | Unicode 标准提供的信息可用来**判定字符属于哪种文字**并**检测混用文字的文本**。 | [Hadley & Pournader, 2026, 5.1 Mixed-Script Detection, para. 1](https://www.unicode.org/reports/tr39/#Mixed_Script_Detection) |
| **Augmented Script Set**<br>扩充文字集 | Define a character's augmented script set to be **a character's Script_Extensions** with **the following two modifications**. | 把一个字符的扩充文字集定义为**该字符的 Script_Extensions** 加上**下面两处修改**。 | [Hadley & Pournader, 2026, 5.1 Mixed-Script Detection](https://www.unicode.org/reports/tr39/#def-augmented-script-set) |
| **Resolved Script Set**<br>解析文字集 | Define the resolved script set for a string to be **the intersection of the augmented script sets** over **all characters in the string**. | 把一个字符串的解析文字集定义为**字符串里所有字符**的**扩充文字集的交集**。 | [Hadley & Pournader, 2026, 5.1 Mixed-Script Detection](https://www.unicode.org/reports/tr39/#def-resolved-script-set) |
| **Mixed-Script**<br>混用文字 | A string is defined to be mixed-script if **its resolved script set is empty** and defined to be single-script if **its resolved script set is nonempty**. | 一个字符串，**解析文字集为空**的定义为混用文字，**解析文字集非空**的定义为单一文字。 | [Hadley & Pournader, 2026, 5.1 Mixed-Script Detection](https://www.unicode.org/reports/tr39/#def-mixed-script) |
| **Single-Script**<br>单一文字 | A string is defined to be mixed-script if **its resolved script set is empty** and defined to be single-script if **its resolved script set is nonempty**. | 一个字符串，**解析文字集为空**的定义为混用文字，**解析文字集非空**的定义为单一文字。 | [Hadley & Pournader, 2026, 5.1 Mixed-Script Detection](https://www.unicode.org/reports/tr39/#def-single-script) |
| **5.2 Restriction-Level Detection**<br>限制级别检测 | **Restriction Levels 1-5** are defined here for use in implementations. These **place restrictions on the use of identifiers** according to the appropriate identifier profile as specified in Section 3, Identifier Characters. | 这里定义**限制级别 1 到 5** 供实现使用。它们按第 3 节“标识符字符”规定的相应标识符配置，**对标识符的使用加以限制**。 | [Hadley & Pournader, 2026, 5.2 Restriction-Level Detection, para. 1](https://www.unicode.org/reports/tr39/#Restriction_Level_Detection) |
| **5.3 Mixed-Number Detection**<br>混用数字检测 | There are three different types of numbers in Unicode. Only numbers with **General_Category = Decimal_Number (Nd)** should be allowed in identifiers. However, characters from **different decimal number systems** can be easily confused. | Unicode 里有三种不同类型的数字。标识符里只应允许 **General_Category = Decimal_Number (Nd)** 的数字。然而，来自**不同十进制数字系统**的字符很容易混淆。 | [Hadley & Pournader, 2026, 5.3 Mixed-Number Detection, para. 1](https://www.unicode.org/reports/tr39/#Mixed_Number_Detection) |
| **5.4 Optional Detection**<br>可选的检测 | There are **additional enhancements** that may be useful in **spoof detection**, such as: | 还有一些**额外的增强手段**可能对**仿冒检测**有用，例如： | [Hadley & Pournader, 2026, 5.4 Optional Detection, para. 1](https://www.unicode.org/reports/tr39/#Optional_Detection) |

## References

Hadley, J., & Pournader, R. (Eds.). (2026). *Unicode security mechanisms* (Unicode Technical Standard #39, Version 18.0.0). Unicode Consortium. <https://www.unicode.org/reports/tr39/>
