---
title: "1.2.6 Embeddings"
description: "Ollama, 1. Guide: 1.2.6 Embeddings; 5 terms."
ms.date: 2026-12-02
---

# 1.2.6 Embeddings

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Embeddings**<br>嵌入 | "Embeddings turn text into **numeric vectors** you can **store in a vector database, search with cosine similarity, or use in RAG pipelines**." | 嵌入将文本转换为**数值向量**，你可以**存入向量数据库、用余弦相似度搜索，或用于 RAG 流水线**。 | [Ollama, n.d., "Embeddings", para. 1](https://docs.ollama.com/capabilities/embeddings) |
| **L2-normalized vectors**<br>L2 归一化向量 | "The `/api/embed` endpoint returns **L2-normalized** (**unit-length**) vectors." | `/api/embed` 端点返回 **L2 归一化**（**单位长度**）的向量。 | [Ollama, n.d., "Embeddings", "Generate embeddings"](https://docs.ollama.com/capabilities/embeddings) |
| **Batch of embeddings**<br>批量嵌入 | (context) "Pass an **array of strings** to **`input`**." | （语境）把一个**字符串数组**传给 **`input`**。 | [Ollama, n.d., "Embeddings", "Generate a batch of embeddings"](https://docs.ollama.com/capabilities/embeddings) |
| **Cosine similarity**<br>余弦相似度 | (context) "Use **cosine similarity** for most **semantic search use cases**." | （语境）使用**余弦相似度**，适用于大多数**语义搜索场景**。 | [Ollama, n.d., "Embeddings", "Tips"](https://docs.ollama.com/capabilities/embeddings) |
| **Same embedding model**<br>同一个嵌入模型 | (context) "Use the **same embedding model** for **both indexing and querying**." | （语境）使用**同一个嵌入模型**，**建索引和查询都用它**。 | [Ollama, n.d., "Embeddings", "Tips"](https://docs.ollama.com/capabilities/embeddings) |

## References

Ollama. (n.d.). *Ollama documentation*. Retrieved December 2, 2026, from <https://docs.ollama.com/>
