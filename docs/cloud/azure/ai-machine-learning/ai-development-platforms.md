---
title: "13.1 AI Development Platforms"
description: "Microsoft Azure, 13.1 AI development platforms: Microsoft Foundry (with retrieval-augmented generation), Azure Machine Learning, Microsoft Copilot Studio (with copilot, natural language understanding models, Power Automate, multiple channels)."
ms.date: 2026-12-04
---

# 13.1 AI Development Platforms

## Classification

![AI development platforms, 3 services from Get started with AI architecture design, in its order: Microsoft Foundry, Azure Machine Learning, Microsoft Copilot Studio. Side groups: Microsoft Foundry holds Retrieval-augmented generation (RAG); Microsoft Copilot Studio holds Copilot, Natural language understanding models, Power Automate and Multiple channels.](media/ai-development-platforms.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Microsoft Foundry**<br>Microsoft Foundry | "Microsoft Foundry: A **unified platform as a service (PaaS)** for **developing and deploying generative AI applications and agents**." | Microsoft Foundry：一个**统一的平台即服务 (PaaS)**，用于**开发和部署生成式 AI 应用程序和智能体**。 | [Microsoft, 2026c, "AI development platforms" section, list item 1](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started#:~:text=A%20unified%20platform%20as%20a%20service%20%28PaaS%29%20for%20developing%20and%20deploying%20generative%20AI) |
| **Retrieval-augmented generation (RAG)**<br>检索增强生成（RAG） | "The retrieval-augmented generation (RAG) pattern is an **industry-standard approach** to building applications that use language models to **process specific or proprietary data that the model doesn't already know**." | 检索增强生成（RAG）模式是一种**行业标准方法**，用于构建使用语言模型的应用程序，以**处理模型原本不知道的特定数据或专有数据**。 | [Microsoft, 2026b, para. 1](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide#:~:text=is%20an%20industry%2Dstandard%20approach%20to%20building%20applications) |
| **Azure Machine Learning**<br>Azure 机器学习 | "Azure Machine Learning: A **cloud service** for **building, training, and deploying machine learning models at scale**." | Azure 机器学习：一项**云服务**，用于**大规模构建、训练和部署机器学习模型**。 | [Microsoft, 2026c, "AI development platforms" section, list item 2](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started#:~:text=A%20cloud%20service%20for%20building%2C%20training%2C%20and%20deploying%20machine%20learning%20models) |
| **Microsoft Copilot Studio**<br>Microsoft Copilot Studio | "Microsoft Copilot Studio: A **low-code platform** for **building, customizing, and deploying AI-powered agents**." | Microsoft Copilot Studio：一个**低代码平台**，用于**构建、自定义和部署 AI 驱动的智能体**。 | [Microsoft, 2026c, "AI development platforms" section, list item 3](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started#:~:text=A%20low-code%20platform%20for%20building%2C%20customizing%2C%20and%20deploying%20AI-powered%20agents) |
| **Copilot**<br>Copilot | "A copilot is an application that has **written or spoken natural language** as its **user interface**." | Copilot 是一种以**书面或口头的自然语言**作为**用户界面**的应用程序。 | [Microsoft, 2026a, para. 1](https://learn.microsoft.com/en-us/azure/bot-service/bot-overview#:~:text=A%20copilot%20is%20an%20application%20that%20has%20written%20or%20spoken%20natural%20language) |
| **Natural language understanding models**<br>自然语言理解模型 | "Copilot Studio is an **end-to-end copilot-building tool**, with built-in **natural language understanding models**, data connectivity through Power Automate, and support for multiple channels." (context) | Copilot Studio 是一个**端到端的 copilot 构建工具**，内置**自然语言理解模型**，通过 Power Automate 连接数据，并支持多个渠道。（上下文） | [Microsoft, 2026a, table, row 1](https://learn.microsoft.com/en-us/azure/bot-service/bot-overview#:~:text=with%20built%2Din%20natural%20language%20understanding%20models) |
| **Power Automate**<br>Power Automate | "Copilot Studio is an end-to-end copilot-building tool, with built-in natural language understanding models, **data connectivity** through **Power Automate**, and support for multiple channels." (context) | Copilot Studio 是一个端到端的 copilot 构建工具，内置自然语言理解模型，**通过 Power Automate** 实现**数据连接**，并支持多个渠道。（上下文） | [Microsoft, 2026a, table, row 1](https://learn.microsoft.com/en-us/azure/bot-service/bot-overview#:~:text=data%20connectivity%20through%20Power%20Automate) |
| **Multiple channels**<br>多渠道 | "Copilot Studio is an end-to-end copilot-building tool, with built-in natural language understanding models, data connectivity through Power Automate, and **support** for **multiple channels**." (context) | Copilot Studio 是一个端到端的 copilot 构建工具，内置自然语言理解模型，通过 Power Automate 连接数据，并**支持多个渠道**。（上下文） | [Microsoft, 2026a, table, row 1](https://learn.microsoft.com/en-us/azure/bot-service/bot-overview#:~:text=and%20support%20for%20multiple%20channels) |

## References

- Microsoft. (2026a, September 1). *Choose the right chatbot solution for your use case*. Azure AI Bot Service documentation. https://learn.microsoft.com/en-us/azure/bot-service/bot-overview
- Microsoft. (2026b, July 2). *Design and develop a RAG solution*. Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide
- Microsoft. (2026c, October 13). *Get started with AI architecture design*. Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started
