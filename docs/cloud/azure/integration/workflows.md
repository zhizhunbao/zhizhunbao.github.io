---
title: "10.1 Workflows"
description: "Microsoft Azure, 10.1 Workflows: Azure Logic Apps, logic app, workflow, trigger, action, built-in connector, managed connector, Recurrence, run after."
ms.date: 2026-12-04
---

# 10.1 Workflows

## Classification

![Workflows: Azure Logic Apps, with its terms Logic app, Workflow, Trigger, Action, Built-in connector, Managed connector, Recurrence and Run after.](media/workflows.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Azure Logic Apps**<br>Azure 逻辑应用 | "Azure Logic Apps is a **cloud service and platform** for **automating enterprise business process workflows** and **integrating services, systems, apps, and data** across **cloud, on-premises, and hybrid environments** with **little or no code**." | Azure Logic Apps 是一个**云服务和平台**，用于**自动化企业业务流程工作流**，以及**集成服务、系统、应用和数据**，范围涵盖**云端、本地和混合环境**，只需**少量代码或无需代码**。 | [Microsoft, 2026c, para. 1](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=Azure%20Logic%20Apps%20is%20a%20cloud%20service%20and%20platform) |
| **Logic app**<br>逻辑应用 | "The **Azure resource** that you create when you want to **build a workflow**." … "A **Consumption logic app resource** that supports **a single workflow**, which is hosted and run in **multitenant Azure Logic Apps**" … "A **Standard logic app resource** that supports **multiple workflows**, which are hosted and run in **single-tenant Azure Logic Apps**, App Service Environment (ASE) v3 - Windows plans only, or a partially connected environment" | 为了**构建工作流**而创建的 **Azure 资源**。……**消耗型逻辑应用资源**支持**单个工作流**，托管并运行在**多租户 Azure Logic Apps** 中……**标准型逻辑应用资源**支持**多个工作流**，托管并运行在**单租户 Azure Logic Apps**、App Service Environment (ASE) v3（仅 Windows 计划）或部分连接的环境中。 | [Microsoft, 2026c, "Key terms" section, table](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=The%20Azure%20resource%20that%20you%20create%20when%20you%20want%20to%20build%20a%20workflow) |
| **Workflow**<br>工作流 | "A **series of operations** that define a **task, business process, or workload**. Each workflow always starts with a **single trigger operation**, after which you must add **one or more action operations**." | 由**一系列操作**组成，定义一项**任务、业务流程或工作负载**。每个工作流总是以**单个触发器操作**开始，之后必须添加**一个或多个 action 操作**。 | [Microsoft, 2026c, "Key terms" section, table](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=A%20series%20of%20operations%20that%20define%20a%20task) |
| **Trigger**<br>触发器 | "The **first operation** in any workflow that specifies the **criteria to meet** before running any subsequent operations in that workflow." | 任何工作流中的**第一个操作**，它指定在运行该工作流的任何后续操作之前**必须满足的条件**。 | [Microsoft, 2026c, "Key terms" section, table](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=The%20first%20operation%20in%20any%20workflow%20that%20specifies%20the%20criteria) |
| **Action**<br>动作 | "Each **subsequent operation** that **follows the trigger** in the workflow." | 工作流中的每个**后续操作**，它们**跟在触发器之后**。 | [Microsoft, 2026c, "Key terms" section, table](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=Each%20subsequent%20operation%20that%20follows%20the%20trigger) |
| **Built-in connector**<br>内置连接器 | "This connector or operation type **runs natively on the Azure Logic Apps runtime** for **faster performance**, compared to Microsoft-managed connectors that are hosted and run in Azure." | 这种连接器或操作类型**在 Azure Logic Apps 运行时上原生运行**，从而获得**更快的性能**；相比之下，Microsoft 托管的连接器托管并运行在 Azure 中。 | [Microsoft, 2026c, "Key terms" section, table](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=runs%20natively%20on%20the%20Azure%20Logic%20Apps%20runtime%20for%20faster%20performance) |
| **Managed connector**<br>托管连接器 | "This connector or operation type is a **Microsoft-managed proxy** for a **service or system API**. Most managed connectors require an **authenticated connection**." | 这种连接器或操作类型是一个**由 Microsoft 托管的代理**，代理的是某个**服务或系统 API**。大多数托管连接器都需要**经过身份验证的连接**。 | [Microsoft, 2026c, "Key terms" section, table](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview#:~:text=is%20a%20Microsoft-managed%20proxy%20for%20a%20service%20or%20system%20API) |
| **Recurrence**<br>定期（Recurrence）触发器 | "Runs your workflow at **regular time intervals** based on your **specified schedule**." | 以**固定的时间间隔**运行工作流，依据是你**指定的计划**。 | [Microsoft, 2026b, "Schedule triggers" section, list item 1](https://learn.microsoft.com/en-us/azure/logic-apps/concepts-schedule-automated-recurring-tasks-workflows#:~:text=Runs%20your%20workflow%20at%20regular%20time%20intervals%20based%20on%20your%20specified%20schedule) |
| **Run after**<br>运行条件（Run after） | "By default, an action that you add in the designer runs only if the **preceding action completes with Succeeded status**. This **run after behavior** precisely specifies the **run order for actions** in a workflow." | 默认情况下，在设计器中添加的动作只有在**前一个动作以 Succeeded 状态完成**时才会运行。这种 **run after 行为**精确地规定了工作流中**动作的运行顺序**。 | [Microsoft, 2026a, "Manage the 'run after' behavior" section, para. 2](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling#:~:text=This%20run%20after%20behavior%20precisely%20specifies%20the%20run%20order%20for%20actions) |

## References

- Microsoft. (2026a, July 10). *Handle workflow errors and exceptions in Azure Logic Apps*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling
- Microsoft. (2026b, July 10). *Schedules for recurring workflow triggers in Azure Logic Apps*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/concepts-schedule-automated-recurring-tasks-workflows
- Microsoft. (2026c, September 11). *What is Azure Logic Apps?* Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview
