---
title: "4. Test-Related Measures"
description: "SWEBOK, Chapter 5: Software Testing: 4. Test-Related Measures: 11 terms."
ms.date: 2026-11-29
---

# 4. Test-Related Measures

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Test-Related Measures**<br>测试相关度量 | "To evaluate whether a test objective is reached, **well-defined measures** are needed." | 要评估某个测试目标是否达成，需要**定义明确的度量**。 | [Washizaki, 2026, Chapter 5, section 4, para. 1, p. 5-16](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.1 Evaluation of the SUT**<br>被测系统（SUT）的评估 | "Usually, **indicators** (i.e., measurable information) can be used to **determine whether a SUT is performing as expected** and achieving its expected outcomes." | 通常可以用**指标**（即可度量的信息）来**判定被测系统（SUT）是否按预期运行**并达到预期结果。 | [Washizaki, 2026, Chapter 5, section 4.1, para. 1, p. 5-17](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.1.1 SUT Measurements That Aid in Planning and Designing Tests**<br>有助于规划和设计测试的被测系统（SUT）测量 | "All the testing measures proposed in [4, part 4] can be used for **planning and guiding testing activities**." | [4, part 4] 中提出的所有测试度量都可用于**规划和指导测试活动**。 | [Washizaki, 2026, Chapter 5, section 4.1.1, para. 1, p. 5-17](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.1.2 Fault Types, Classification and Statistics**<br>故障类型、分类与统计 | "To make testing more effective, it is important to know **which types of faults may be found in the SUT** and the **relative frequency** with which these faults have occurred in the past." | 为了让测试更有效，重要的是了解**被测系统（SUT）中可能发现哪些类型的故障**，以及这些故障过去出现的**相对频率**。 | [Washizaki, 2026, Chapter 5, section 4.1.2, para. 1, p. 5-17](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.1.3 Fault Density**<br>故障密度 | "Traditionally, a SUT can be evaluated by counting discovered faults as the **ratio between the number of faults found and the SUT size**." | 传统上，可以通过统计已发现的故障来评估被测系统（SUT），即计算**发现的故障数与被测系统规模之比**。 | [Washizaki, 2026, Chapter 5, section 4.1.3, para. 1, p. 5-17](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.1.4 Life Test, Reliability Evaluation**<br>寿命测试、可靠性评估 | "A **statistical estimate of software reliability** can be used to **evaluate if testing can be stopped** or if the SUT is mature enough for the next release." | **对软件可靠性的统计估计**可用来**评估测试能否停止**，或被测系统（SUT）是否已成熟到可以进入下一次发布。 | [Washizaki, 2026, Chapter 5, section 4.1.4, para. 1, p. 5-17](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.1.5 Reliability Growth Models**<br>可靠性增长模型 | "**Reliability growth models predict reliability based on observed failures**." | **可靠性增长模型根据观察到的失效来预测可靠性**。 | [Washizaki, 2026, Chapter 5, section 4.1.5, para. 1, p. 5-17](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.2 Evaluation of the Tests Performed**<br>已执行测试的评估 | "Usually, **evaluating the test suites** means **comparing techniques for test case generation** that produce the test cases." | 通常，**评估测试套件**意味着**比较产出这些测试用例的测试用例生成技术**。 | [Washizaki, 2026, Chapter 5, section 4.2, para. 1, p. 5-18](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.2.1 Fault Injection**<br>故障注入 | "In **fault injection**, some faults are **artificially introduced into the SUT before testing**." | 在**故障注入**中，**测试之前人为地把一些故障引入被测系统（SUT）**。 | [Washizaki, 2026, Chapter 5, section 4.2.1, para. 1, p. 5-18](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.2.2 Mutation Score**<br>变异得分 | "In mutation testing, the **test suite effectiveness measure** is calculated as the **ratio of killed mutants to the number of generated mutants**." | 在变异测试中，**测试套件有效性度量**按**被杀死的变异体数与生成的变异体总数之比**计算。 | [Washizaki, 2026, Chapter 5, section 4.2.2, para. 1, p. 5-18](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |
| **4.2.3 Comparison and Relative Effectiveness ofDifferent Techniques**<br>不同技术的比较与相对有效性 | "**Relative effectiveness** compares different testing techniques **against a specific property**, such as the number of tests needed to find the first failure, the ratio of the number of faults found through testing to all the faults found during and after testing, and how much reliability was improved." | **相对有效性**是**针对某个特定属性**比较不同的测试技术，例如发现第一个失效所需的测试数、测试中发现的故障数占测试期间及之后发现的全部故障数的比例，以及可靠性提高了多少。 | [Washizaki, 2026, Chapter 5, section 4.2.3, para. 1, p. 5-18](https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4) |

## References

IEEE Computer Society. (n.d.). *SWEBOK Guide V4.0 topics*. Retrieved November 7, 2026, from <https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics>

Washizaki, H. (Ed.). (2026). *Guide to the software engineering body of knowledge (SWEBOK Guide), version 4.0a*. IEEE Computer Society. <https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4>
