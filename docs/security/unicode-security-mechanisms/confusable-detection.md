---
title: "4 Confusable Detection"
description: "Unicode Security Mechanisms (UTS #39), 4 Confusable Detection: prototype, skeleton, confusable strings, single-script, mixed-script and whole-script confusables and the format of the confusables data file, quoted from the standard."
ms.date: 2026-12-11
---

# 4 Confusable Detection

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **4 Confusable Detection**<br>形近检测 | The data in [confusables] provide **a mechanism for determining** when two strings are **visually confusable**. | [confusables] 里的数据提供**一种判定机制**，判定两个字符串什么时候**在视觉上会被混淆**。 | [Hadley & Pournader, 2026, 4 Confusable Detection, para. 1](https://www.unicode.org/reports/tr39/#Confusable_Detection) |
| **Prototype**<br>原型 | The data provides **a mapping from source characters to their prototypes**. A prototype should be thought of as **a sequence of one or more classes of symbols**, where each class has an exemplar character. | 数据提供**从源字符到其原型的映射**。原型应理解为**由一个或多个符号类组成的序列**，每个类有一个代表字符。 | [Hadley & Pournader, 2026, 4 Confusable Detection, para. 2](https://www.unicode.org/reports/tr39/#Confusable_Detection) |
| **Skeleton**<br>骨架 | However, for cases where **the direction with which identifiers will be displayed is unknown**, and for compatibility with earlier definitions of confusability which did not take bidirectional reordering into account, the operation skeleton is defined as **skeleton(X) = bidiSkeleton(LTR, X)**. | 不过，对于**不知道标识符将按什么方向显示**的情形，以及为了与早先没有考虑双向重排的混淆定义兼容，把 skeleton 这一操作定义为 **skeleton(X) = bidiSkeleton(LTR, X)**。 | [Hadley & Pournader, 2026, 4 Confusable Detection](https://www.unicode.org/reports/tr39/#def-skeleton) |
| **Skeleton**<br>骨架 | (context) A skeleton is intended only for **internal use for testing confusability of strings**; the resulting text is **not suitable for display to users**, because it will appear to be a hodgepodge of different scripts. | （语境）骨架只供**内部检测字符串是否会混淆时使用**；得到的文字**不适合显示给用户**，因为它看起来会是各种文字的大杂烩。 | [Hadley & Pournader, 2026, 6.1 Confusables Data Collection, para. 6](https://www.unicode.org/reports/tr39/#Data_Collection) |
| **Confusable**<br>形近（可混淆） | The strings X and Y are then defined to be confusable **if and only if skeleton(X) = skeleton(Y)**. This is **abbreviated as X ≅ Y**. | 于是，**当且仅当 skeleton(X) = skeleton(Y)** 时，字符串 X 和 Y 被定义为可混淆。**简记作 X ≅ Y**。 | [Hadley & Pournader, 2026, 4 Confusable Detection](https://www.unicode.org/reports/tr39/#def-confusable) |
| **Single-Script Confusables**<br>同文字形近 | X and Y are single-script confusables if and only if **they are confusable**, and their resolved script sets **have at least one element in common**. | 当且仅当 X 和 Y **可混淆**，并且它们的解析文字集**至少有一个共同元素**时，X 和 Y 是同文字形近。 | [Hadley & Pournader, 2026, 4 Confusable Detection, Definitions](https://www.unicode.org/reports/tr39/#single_script_confusables) |
| **Mixed-Script Confusables**<br>跨文字形近 | X and Y are mixed-script confusables if and only if **they are confusable** but their resolved script sets **have no elements in common**. | 当且仅当 X 和 Y **可混淆**，但它们的解析文字集**没有共同元素**时，X 和 Y 是跨文字形近。 | [Hadley & Pournader, 2026, 4 Confusable Detection, Definitions](https://www.unicode.org/reports/tr39/#mixed_script_confusables) |
| **Whole-Script Confusables**<br>整词换文字形近 | X and Y are whole-script confusables if and only if **they are mixed-script confusables**, and each of them is **a single-script string**. | 当且仅当 X 和 Y **是跨文字形近**，并且各自都是**单一文字的字符串**时，X 和 Y 是整词换文字形近。 | [Hadley & Pournader, 2026, 4 Confusable Detection, Definitions](https://www.unicode.org/reports/tr39/#def_whole_script_confusables) |
| **Data File Format**<br>数据文件格式 | Each line in the data file has the following format: **Field 1 is the source, Field 2 is the target**, and Field 3 is obsolete, always containing **the letters “MA”** for backwards compatibility. | 数据文件的每一行格式如下：**第 1 栏是源，第 2 栏是目标**，第 3 栏已废弃，为向后兼容始终写着**字母“MA”**。 | [Hadley & Pournader, 2026, 4 Confusable Detection, Data File Format](https://www.unicode.org/reports/tr39/#Confusable_Detection) |
| **4.1 Whole-Script Confusables**<br>整词换文字形近 | For some applications, it is useful to determine if **a given input string** has **any whole-script confusable**. | 对某些应用来说，判定**一个给定的输入字符串**有没有**整词换文字的形近串**是有用的。 | [Hadley & Pournader, 2026, 4.1 Whole-Script Confusables, para. 1](https://www.unicode.org/reports/tr39/#Whole_Script_Confusables) |
| **4.2 Mixed-Script Confusables**<br>跨文字形近 | (context) Note that due to **the number of mappings provided by the confusables data**, the above algorithm is likely to flag **a large number of legitimate strings** as potential mixed-script confusables. | （语境）注意，由于**形近数据提供的映射数量很多**，上述算法很可能把**大量正当的字符串**标成可能的跨文字形近。 | [Hadley & Pournader, 2026, 4.2 Mixed-Script Confusables](https://www.unicode.org/reports/tr39/#Mixed_Script_Confusables) |

## References

Hadley, J., & Pournader, R. (Eds.). (2026). *Unicode security mechanisms* (Unicode Technical Standard #39, Version 18.0.0). Unicode Consortium. <https://www.unicode.org/reports/tr39/>
