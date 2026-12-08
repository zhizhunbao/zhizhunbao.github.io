---
title: "11.8 Orchestration"
description: "Microsoft Azure, 11.8 Orchestration: Azure Data Factory (Extract, transform, load (ETL)), Data Factory in Microsoft Fabric, Apache Oozie, Apache Sqoop."
ms.date: 2026-10-27
---

# 11.8 Orchestration

## Classification

![Orchestration, the 4 options that Big data architectures names for this component, in its order: Azure Data Factory, Data Factory in Microsoft Fabric, Apache Oozie, Apache Sqoop.](media/orchestration.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Azure Data Factory**<br>Azure 数据工厂 | "Azure Data Factory is a **managed cloud service** that's built for these complex **hybrid extract-transform-load (ETL), extract-load-transform (ELT), and data integration projects**." | Azure 数据工厂是一项**托管云服务**，专为这些复杂的**混合提取-转换-加载 (ETL)、提取-加载-转换 (ELT) 和数据集成项目**而构建。 | [Microsoft, 2026a, para. 2](https://learn.microsoft.com/en-us/azure/data-factory/introduction#:~:text=is%20a%20managed%20cloud%20service) |
| **Extract, transform, load (ETL)**<br>提取、转换、加载 (ETL) | "Extract, transform, load (ETL) is a **data integration process** that **consolidates data from diverse sources** into a **unified data store**. During the transformation phase, data is **modified according to business rules** using a specialized engine. This often involves **staging tables** that temporarily hold data as it is processed and ultimately loaded into its destination." | 提取、转换、加载 (ETL) 是一种**数据集成过程**，它把**来自不同来源的数据整合**到一个**统一的数据存储**中。在转换阶段，数据由专门的引擎**按业务规则修改**。这通常要用到**暂存表**，在数据处理期间临时保存数据，最后再加载到目标位置。 | [Microsoft, 2025, "Extract, transform, load (ETL) process" section, para. 1](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl#:~:text=is%20a%20data%20integration%20process%20that%20consolidates%20data) |
| **Data Factory in Microsoft Fabric**<br>Microsoft Fabric 中的数据工厂 | (context) "Data Factory in Microsoft Fabric helps you solve one of business's toughest challenges: **turning scattered data into useful insights**." | （语境）Microsoft Fabric 中的数据工厂帮助你解决业务中最棘手的挑战之一：**把分散的数据转化为有用的见解**。 | [Microsoft, 2026b, para. 1](https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview#:~:text=helps%20you%20solve%20one%20of%20business) |
| **Apache Oozie**<br>Apache Oozie | "Oozie is a **workflow scheduler system** to **manage Apache Hadoop jobs**." | Oozie 是一个**工作流调度系统**，用于**管理 Apache Hadoop 作业**。 | [Apache Software Foundation, n.d.-a, para. 1](https://oozie.apache.org/#:~:text=Oozie%20is%20a%20workflow%20scheduler%20system) |
| **Apache Sqoop**<br>Apache Sqoop | "Apache Sqoop(TM) is a **tool designed for efficiently transferring bulk data** between **Apache Hadoop and structured datastores** such as relational databases." | Apache Sqoop(TM) 是一种**专为高效传输批量数据而设计的工具**，在 **Apache Hadoop 与结构化数据存储**（例如关系数据库）之间传输。 | [Apache Software Foundation, n.d.-b, para. 1](https://sqoop.apache.org/#:~:text=is%20a%20tool%20designed%20for%20efficiently%20transferring%20bulk%20data) |

## References

- Apache Software Foundation. (n.d.-a). *Apache Oozie workflow scheduler for Hadoop*. Apache Oozie. Retrieved October 27, 2026, from https://oozie.apache.org/
- Apache Software Foundation. (n.d.-b). *Sqoop*. Apache Sqoop. Retrieved October 27, 2026, from https://sqoop.apache.org/
- Microsoft. (2025, September 15). *Extract, transform, and load (ETL)*. Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl
- Microsoft. (2026a, June 19). *What is Azure Data Factory?* Microsoft Learn. https://learn.microsoft.com/en-us/azure/data-factory/introduction
- Microsoft. (2026b, August 5). *What is Data Factory in Microsoft Fabric?* Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview
