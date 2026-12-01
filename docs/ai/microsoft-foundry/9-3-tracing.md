---
title: "9.3 Tracing"
description: "Microsoft Foundry: 9.3 Tracing, part of 9. Observability; the tracing overview's key concepts, best practices and privacy practices, 10 terms."
ms.date: 2026-12-01
---

# 9.3 Tracing

Parts:

- Trace key concepts
- Best practices
- Security and privacy

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **9.3 Tracing**<br>跟踪 | "Traces capture **the journey of a request or workflow through your application** by **recording events and state changes** (function calls, values, system events)." | 跟踪记录下**一个请求或工作流在你的应用中走过的路径**，方式是**记录事件和状态变化**（函数调用、取值、系统事件）。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", "Key concepts" table, Traces](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Traces%20capture%20the%20journey%20of%20a%20request%20or) |
| **Spans**<br>段 | "Spans are **the building blocks of traces**, representing single operations within a trace. Each span **captures start and end times, attributes**, and can be nested to show hierarchical relationships, so you can see the full call stack and sequence of operations." | 段是**跟踪的基本组成部分**，代表跟踪里的一次单独操作。每个段**记录开始和结束时间、属性**，并且可以嵌套以显示层级关系，让你看到完整的调用栈和操作顺序。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", "Key concepts" table, Spans](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Spans%20are%20the%20building%20blocks%20of) |
| **Attributes**<br>属性 | "Attributes are **key-value pairs attached to traces and spans**, providing contextual metadata such as **function parameters, return values, or custom annotations**." | 属性是**附在跟踪和段上的键值对**，提供上下文元数据，例如**函数参数、返回值或自定义注释**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", "Key concepts" table, Attributes](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Attributes%20are%20key-value%20pairs%20attached%20to) |
| **Semantic Conventions**<br>语义约定 | "OpenTelemetry defines semantic conventions to **standardize names and formats for trace data attributes**, making it **easier to interpret and analyze across tools and platforms**." | OpenTelemetry 定义语义约定，**统一跟踪数据属性的名称和格式**，使数据**更容易在不同工具和平台之间解读和分析**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", "Key concepts" table, Semantic conventions](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=OpenTelemetry%20defines%20semantic%20conventions%20to%20standardize) |
| **Trace Exporters**<br>跟踪导出器 | "Trace exporters **send trace data to backend systems** for **storage and analysis**." | 跟踪导出器**把跟踪数据发送到后端系统**，用于**存储和分析**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", "Key concepts" table, Trace exporters](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Trace%20exporters%20send%20trace%20data%20to) |
| **Use Consistent Span Attributes**<br>使用一致的段属性 | "Apply **the same attribute names and formats** across all agents and tools to **simplify querying and analysis**." | 在所有智能体和工具中使用**相同的属性名称和格式**，以**简化查询和分析**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", Best practices](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Apply%20the%20same%20attribute%20names%20and) |
| **Correlate Evaluation Run IDs**<br>关联评估运行 ID | "Link **trace data with evaluation runs** to analyze **both quality and performance** in a unified view." | 把**跟踪数据与评估运行**关联起来，在统一的视图中分析**质量和性能两方面**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", Best practices](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Link%20trace%20data%20with%20evaluation%20runs) |
| **Redact Sensitive Content**<br>去除敏感内容 | "**Remove or mask personal data, secrets, and credentials** from prompts, tool arguments, and span attributes **before they reach telemetry**." | **在数据进入遥测之前**，从提示词、工具参数和段属性中**删除或遮盖个人数据、机密和凭据**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", Best practices](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Remove%20or%20mask%20personal%20data%2C%20secrets%2C) |
| **Sensitive Information in Traces**<br>跟踪中的敏感信息 | (context) "Tracing can **capture sensitive information**, such as **user inputs, model outputs, and tool arguments and results**." | （语境）跟踪可能**记录下敏感信息**，例如**用户输入、模型输出以及工具参数和结果**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", Security and privacy](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Tracing%20can%20capture%20sensitive%20information%2C%20such) |
| **Trace Data as Production Telemetry**<br>把跟踪数据当作生产遥测 | "Treat trace data as **production telemetry** and apply **the same access controls and retention policies** you use for logs and metrics." | 把跟踪数据当作**生产遥测**对待，采用与日志和指标**相同的访问控制和保留策略**。 | [Microsoft, n.d., "Agent tracing overview - Microsoft Foundry", Security and privacy](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept#:~:text=Treat%20trace%20data%20as%20production%20telemetry) |

## References

Microsoft. (n.d.). *Agent tracing overview - Microsoft Foundry*. Microsoft Foundry documentation. Retrieved November 14, 2026, from <https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept>
