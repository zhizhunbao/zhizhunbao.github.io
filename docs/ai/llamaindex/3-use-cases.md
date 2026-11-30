---
title: "3. Use Cases"
description: "LlamaIndex: 3. Use Cases, 11 parts."
ms.date: 2026-11-14
---

# 3. Use Cases

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3. Use Cases**<br>用例 | (context) "LlamaIndex offers **powerful capabilities** for **a wide range of AI applications**." | （语境）LlamaIndex 提供**强大的能力**，适用于**范围很广的 AI 应用**。 | [LlamaIndex, n.d., "Use Cases | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/#:~:text=LlamaIndex%20offers%20powerful%20capabilities%20for%20a%20wide%20range) |
| **[3.1 Agents](3-1-agents.md)**<br>智能体 | "An “agent” is an **automated reasoning and decision engine**. It takes in a user input/query and can **make internal decisions for executing that query** in order to return the correct result." | “智能体”是一个**自动化的推理与决策引擎**。它接收用户的输入或查询，并能**在内部做出如何执行该查询的决策**，以返回正确的结果。 | [LlamaIndex, n.d., "Agents | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/agents/#:~:text=An%20%E2%80%9Cagent%E2%80%9D%20is%20an%20automated%20reasoning%20and%20decision) |
| **[3.2 Chatbots](3-2-chatbots.md)**<br>聊天机器人 | "Instead of single-shot question-answering, a chatbot can **handle multiple back-and-forth queries and answers**, **getting clarification or answering follow-up questions**." | 和一问一答不同，聊天机器人能**处理多轮来回的提问与回答**，**获取澄清或回答追问**。 | [LlamaIndex, n.d., "Chatbots | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/chatbots/#:~:text=Instead%20of%20single-shot%20question-answering%2C%20a%20chatbot%20can%20handle) |
| **[3.3 Structured Data Extraction](3-3-structured-data-extraction.md)**<br>结构化数据提取 | (context) "LLMs are capable of **ingesting large amounts of unstructured data** and **returning it in structured formats**, and LlamaIndex is set up to make this easy." | （语境）LLM 能够**吸收大量非结构化数据**，并**以结构化格式返回**，LlamaIndex 的设计就是让这件事变得容易。 | [LlamaIndex, n.d., "Structured Data Extraction | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/extraction/#:~:text=LLMs%20are%20capable%20of%20ingesting%20large%20amounts%20of) |
| **[3.4 Fine-tuning](3-4-fine-tuning.md)**<br>微调 | "Finetuning a model means **updating the model itself over a set of data** to **improve the model in a variety of ways**." | 微调一个模型，意思是**用一组数据更新模型本身**，从而**在多个方面改进这个模型**。 | [LlamaIndex, n.d., "Fine-tuning | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/fine_tuning/#:~:text=Finetuning%20a%20model%20means%20updating%20the%20model%20itself) |
| **[3.5 Querying Graphs](3-5-querying-graphs.md)**<br>查询图 | (No definition) | （无定义） | [LlamaIndex, n.d., "Querying Graphs | Developer Documentation"](https://developers.llamaindex.ai/python/framework/use_cases/graph_querying/) |
| **[3.6 Multi-modal](3-6-multi-modal.md)**<br>多模态 | "LlamaIndex offers capabilities to not only build language-based applications but also **multi-modal** applications - **combining language and images**." | LlamaIndex 提供的能力不只用于构建基于语言的应用，还用于构建**多模态**应用，即**把语言和图像结合起来**。 | [LlamaIndex, n.d., "Multi-modal | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/multimodal/#:~:text=LlamaIndex%20offers%20capabilities%20to%20not%20only%20build%20language-based) |
| **[3.7 Prompting](3-7-prompting.md)**<br>提示 | "**Prompting LLMs** is a **fundamental unit of any LLM application**." | **给 LLM 写提示**是**任何 LLM 应用的基本单元**。 | [LlamaIndex, n.d., "Prompting | Developer Documentation", para. 1](https://developers.llamaindex.ai/python/framework/use_cases/prompting/#:~:text=Prompting%20LLMs%20is%20a%20fundamental%20unit%20of%20any) |
| **[3.8 Question-Answering (RAG)](3-8-question-answering-rag.md)**<br>问答（RAG） | "The predominant framework for **enabling QA with LLMs** is **Retrieval Augmented Generation (RAG)**." | **让 LLM 实现问答**的主流框架是**检索增强生成（RAG）**。 | [LlamaIndex, n.d., "Question-Answering (RAG) | Developer Documentation", para. 2](https://developers.llamaindex.ai/python/framework/use_cases/q_and_a/#:~:text=The%20predominant%20framework%20for%20enabling%20QA%20with%20LLMs) |
| **[3.9 Querying CSVs](3-9-querying-csvs.md)**<br>查询 CSV | (No definition) | （无定义） | [LlamaIndex, n.d., "Querying CSVs | Developer Documentation"](https://developers.llamaindex.ai/python/framework/use_cases/querying_csvs/) |
| **[3.10 Parsing Tables and Charts](3-10-parsing-tables-and-charts.md)**<br>解析表格与图表 | (No definition) | （无定义） | [LlamaIndex, n.d., "Parsing Tables and Charts | Developer Documentation"](https://developers.llamaindex.ai/python/framework/use_cases/tables_charts/) |
| **[3.11 Text to SQL](3-11-text-to-sql.md)**<br>文本转 SQL | (No definition) | （无定义） | [LlamaIndex, n.d., "Text to SQL | Developer Documentation"](https://developers.llamaindex.ai/python/framework/use_cases/text_to_sql/) |

## References

LlamaIndex. (n.d.). *Agents | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/agents/>

LlamaIndex. (n.d.). *Chatbots | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/chatbots/>

LlamaIndex. (n.d.). *Fine-tuning | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/fine_tuning/>

LlamaIndex. (n.d.). *Multi-modal | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/multimodal/>

LlamaIndex. (n.d.). *Parsing Tables and Charts | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/tables_charts/>

LlamaIndex. (n.d.). *Prompting | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/prompting/>

LlamaIndex. (n.d.). *Querying CSVs | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/querying_csvs/>

LlamaIndex. (n.d.). *Querying Graphs | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/graph_querying/>

LlamaIndex. (n.d.). *Question-Answering (RAG) | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/q_and_a/>

LlamaIndex. (n.d.). *Structured Data Extraction | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/extraction/>

LlamaIndex. (n.d.). *Text to SQL | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/text_to_sql/>

LlamaIndex. (n.d.). *Use Cases | Developer Documentation*. LlamaIndex Framework documentation. Retrieved November 14, 2026, from <https://developers.llamaindex.ai/python/framework/use_cases/>
