---
title: "4. Model Library"
description: "Ollama: 4. Model Library, the embedding models read so far, bge-m3 and qwen3-embedding; 10 terms."
ms.date: 2026-12-02
---

# 4. Model Library

Official source: [Ollama library](https://ollama.com/library), Ollama; the two models' own model cards where the library page does not say it.

Parts:

- 4.1 bge-m3
- 4.2 qwen3-embedding

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **4.1 bge-m3**<br>bge-m3 | "BGE-M3 is a new model from BAAI distinguished for its versatility in **Multi-Functionality**, **Multi-Linguality**, and **Multi-Granularity**." | BGE-M3 是 BAAI 的新模型，以其多方面的能力著称：**多功能**、**多语言**和**多粒度**。 | [Ollama, n.d., "bge-m3"](https://ollama.com/library/bge-m3) |
| **4.1.1 Multi-Functionality**<br>多功能 | "It can simultaneously perform the **three common retrieval functionalities of embedding model**: **dense retrieval, multi-vector retrieval, and sparse retrieval**." | 它能同时完成**嵌入模型的三种常见检索功能**：**稠密检索、多向量检索和稀疏检索**。 | [Ollama, n.d., "bge-m3"](https://ollama.com/library/bge-m3) |
| **4.1.2 Multi-Linguality**<br>多语言 | "It can support **more than 100 working languages**." | 它能支持**一百多种工作语言**。 | [Ollama, n.d., "bge-m3"](https://ollama.com/library/bge-m3) |
| **4.1.3 Multi-Granularity**<br>多粒度 | "It is able to **process inputs of different granularities**, spanning from **short sentences to long documents** of up to 8192 tokens." | 它能**处理不同粒度的输入**，从**短句到长文档**，最长 8192 个 token。 | [Ollama, n.d., "bge-m3"](https://ollama.com/library/bge-m3) |
| **4.1.4 Queries without instructions**<br>查询不加指令 | (context) "The only difference is that the BGE-M3 model **no longer requires adding instructions** to **the queries**." | （语境）唯一的区别是，BGE-M3 模型**不再需要添加指令**到**查询**里。 | [BAAI, n.d., "bge-m3" model card](https://huggingface.co/BAAI/bge-m3) |
| **4.2 qwen3-embedding**<br>qwen3-embedding | "Building upon the foundational models of the **Qwen3 series**, Qwen3 Embedding provides a comprehensive range of **text embeddings models in various sizes**" | 在 **Qwen3 系列**基础模型之上，Qwen3 Embedding 提供了一整套**各种规模的文本嵌入模型** | [Ollama, n.d., "qwen3-embedding"](https://ollama.com/library/qwen3-embedding) |
| **4.2.1 Comprehensive Flexibility**<br>全面的灵活性 | "The Qwen3 Embedding series offers a **full spectrum of sizes** (from 0.6B to 8B) for embedding models, **catering to diverse use cases that prioritize efficiency and effectiveness**." | Qwen3 Embedding 系列为嵌入模型提供**完整的规模范围**（从 0.6B 到 8B），**满足注重效率与效果的各种用途**。 | [Ollama, n.d., "qwen3-embedding"](https://ollama.com/library/qwen3-embedding) |
| **4.2.2 Multilingual Capability**<br>多语言能力 | "The Qwen3 Embedding series offer **support for over 100 languages**, thanks to the **multilingual capabilites of Qwen3 models**." | Qwen3 Embedding 系列**支持一百多种语言**，这得益于 **Qwen3 模型的多语言能力**。 | [Ollama, n.d., "qwen3-embedding"](https://ollama.com/library/qwen3-embedding) |
| **4.2.3 MRL Support**<br>支持自定义维度 | "`MRL Support` indicates whether the embedding model **supports custom dimensions** for the **final embedding**." | `MRL Support` 表示嵌入模型是否**支持自定义维度**，用于**最终的嵌入**。 | [Qwen, n.d., "Qwen3-Embedding-0.6B" model card](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) |
| **4.2.4 Instruction Aware**<br>可按指令调整 | "`Instruction Aware` notes whether the embedding or reranking model **supports customizing the input instruction** according to **different tasks**." | `Instruction Aware` 说明嵌入模型或重排模型是否**支持自定义输入指令**，以适应**不同任务**。 | [Qwen, n.d., "Qwen3-Embedding-0.6B" model card](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) |

## Specifications

| Model | Size in the Ollama library | Context window | Embedding dimension | License | Source |
|---|---|---|---|---|---|
| bge-m3 (567m) | 1.2 GB | 8K | 1024 | MIT | [library](https://ollama.com/library/bge-m3); [model card](https://huggingface.co/BAAI/bge-m3) |
| qwen3-embedding:0.6b | 639 MB | 32K | up to 1024 (32 to 1024) | Apache 2.0 | [library](https://ollama.com/library/qwen3-embedding); [model card](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) |
| qwen3-embedding:4b | 2.5 GB | 40K | 2560 | Apache 2.0 | [library](https://ollama.com/library/qwen3-embedding); [model card](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) |
| qwen3-embedding:8b | 4.7 GB | 40K | up to 4096 (32 to 4096) | Apache 2.0 | [library](https://ollama.com/library/qwen3-embedding); [model card](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) |

## References

BAAI. (n.d.). *bge-m3* [Model card]. Hugging Face. Retrieved December 2, 2026, from <https://huggingface.co/BAAI/bge-m3>

Ollama. (n.d.-a). *bge-m3*. Ollama library. Retrieved December 2, 2026, from <https://ollama.com/library/bge-m3>

Ollama. (n.d.-b). *qwen3-embedding*. Ollama library. Retrieved December 2, 2026, from <https://ollama.com/library/qwen3-embedding>

Qwen. (n.d.). *Qwen3-Embedding-0.6B* [Model card]. Hugging Face. Retrieved December 2, 2026, from <https://huggingface.co/Qwen/Qwen3-Embedding-0.6B>
