---
title: "9. Functions and Operators"
description: "PostgreSQL, 9. Functions and Operators: 9.1. Logical Operators, 9.2. Comparison Functions and Operators, 9.3. Mathematical Functions and Operators, 9.4. String Functions and Operators, 9.5. Binary String Functions and Operators, 9.6. Bit String Functions and Operators, 9.7. Pattern Matching, 9.8. Data Type Formatting Functions, 9.9. Date/Time Functions and Operators, 9.10. Enum Support Functions, 9.11. Geometric Functions and Operators, 9.12. Network Address Functions and Operators, 9.13. Text Search Functions and Operators, 9.14. UUID Functions, 9.15. XML Functions, 9.16. JSON Functions and Operators, 9.17. Sequence Manipulation Functions, 9.18. Conditional Expressions, 9.19. Array Functions and Operators, 9.20. Range/Multirange Functions and Operators, 9.21. Aggregate Functions, 9.22. Window Functions, 9.23. Merge Support Functions, 9.24. Subquery Expressions, 9.25. Row and Array Compa"
ms.date: 2026-10-25
---

# 9. Functions and Operators

Sources: [PostgreSQL 18.6 Documentation, 9. Functions and Operators](https://www.postgresql.org/docs/current/functions.html).

Parts:

- 9.1. Logical Operators
- 9.2. Comparison Functions and Operators
- 9.3. Mathematical Functions and Operators
- 9.4. String Functions and Operators
- 9.5. Binary String Functions and Operators
- 9.6. Bit String Functions and Operators
- 9.7. Pattern Matching
- 9.8. Data Type Formatting Functions
- 9.9. Date/Time Functions and Operators
- 9.10. Enum Support Functions
- 9.11. Geometric Functions and Operators
- 9.12. Network Address Functions and Operators
- 9.13. Text Search Functions and Operators
- 9.14. UUID Functions
- 9.15. XML Functions
- 9.16. JSON Functions and Operators
- 9.17. Sequence Manipulation Functions
- 9.18. Conditional Expressions
- 9.19. Array Functions and Operators
- 9.20. Range/Multirange Functions and Operators
- 9.21. Aggregate Functions
- 9.22. Window Functions
- 9.23. Merge Support Functions
- 9.24. Subquery Expressions
- 9.25. Row and Array Comparisons
- 9.26. Set Returning Functions
- 9.27. System Information Functions and Operators
- 9.28. System Administration Functions
- 9.29. Trigger Functions
- 9.30. Event Trigger Functions
- 9.31. Statistics Information Functions

## Glossary

The part list above follows the 18.6 numbering. The current documentation (version 19) numbers "JSON Functions and Operators" as 9.17 and "Conditional Expressions" as 9.19; the rows below cite the current pages.

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **`jsonb \|\| jsonb`**<br>jsonb 拼接运算符 | "Concatenates two jsonb values. Concatenating two **arrays** generates an array containing all the elements of each input. Concatenating two **objects** generates an object containing the union of their keys, taking the second object's value when there are duplicate keys. **All other cases** are treated by converting a non-array input into a **single-element array**, and then proceeding as for two arrays." | 拼接两个 jsonb 值。两个**数组**拼出一个含两边全部元素的数组。两个**对象**拼出一个键取并集的对象，键重复时取第二个对象的值。**其余情形**都先把不是数组的那一边变成**只有一个元素的数组**，再按两个数组处理。 | [The PostgreSQL Global Development Group, n.d., "JSON Functions and Operators", Table "Additional jsonb Operators"](https://www.postgresql.org/docs/current/functions-json.html#FUNCTIONS-JSONB-OP-TABLE) |
| **`jsonb_typeof`**<br>jsonb 值的类型 | "Returns the type of the **top-level JSON value** as a text string. Possible types are object, array, string, number, boolean, and null. (The **null result** should not be confused with an **SQL NULL**; see the examples.)" | 以文本返回**顶层 JSON 值**的类型。可能的类型有 object、array、string、number、boolean、null。（返回的 **null** 不要和 **SQL NULL** 混为一谈，见示例。） | [The PostgreSQL Global Development Group, n.d., "JSON Functions and Operators", Table "JSON Processing Functions"](https://www.postgresql.org/docs/current/functions-json.html#FUNCTIONS-JSON-PROCESSING-TABLE) |
| **`COALESCE`**<br>取第一个非空参数 | "The COALESCE function returns the **first of its arguments that is not null**. Null is returned only if all arguments are null." | COALESCE 函数返回它的参数里**第一个不是 null 的**。只有全部参数都是 null 时才返回 null。 | [The PostgreSQL Global Development Group, n.d., "Conditional Expressions", COALESCE](https://www.postgresql.org/docs/current/functions-conditional.html#FUNCTIONS-COALESCE-NVL-IFNULL) |

The other sections are not written yet.

## References

The PostgreSQL Global Development Group. (n.d.). *JSON functions and operators*. PostgreSQL 19 Documentation. Retrieved December 12, 2026, from <https://www.postgresql.org/docs/current/functions-json.html>

The PostgreSQL Global Development Group. (n.d.). *Conditional expressions*. PostgreSQL 19 Documentation. Retrieved December 12, 2026, from <https://www.postgresql.org/docs/current/functions-conditional.html>
