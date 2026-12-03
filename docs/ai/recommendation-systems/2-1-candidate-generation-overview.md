---
title: "2.1 Candidate Generation Overview"
description: "Recommendation Systems: 2.1 Candidate Generation Overview, part of 2. Candidate Generation; 7 terms."
ms.date: 2026-12-02
---

# 2.1 Candidate Generation Overview

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **2.1 Candidate Generation Overview**<br>候选生成概览 | "Candidate generation is the **first stage of recommendation**. Given a query, the system **generates a set of relevant candidates**." | 候选生成是**推荐的第一个阶段**。给定一个查询，系统**生成一组相关的候选**。 | [Google, 2025, "Candidate generation overview", para. 1](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=Candidate%20generation%20is%20the%20first%20stage) |
| **Content-based filtering**<br>基于内容的过滤 | "Uses **similarity between items** to recommend items **similar to what the user likes**." | 利用**物品之间的相似性**，推荐**与用户喜欢的东西相似**的物品。 | [Google, 2025, "Candidate generation overview"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=Uses%20similarity%20between%20items%20to%20recommend%20items) |
| **Collaborative filtering**<br>协同过滤 | "Uses **similarities between queries and items simultaneously** to **provide recommendations**." | **同时利用查询与物品之间的相似性**来**给出推荐**。 | [Google, 2025, "Candidate generation overview"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=Uses%20similarities%20between%20queries%20and%20items%20simultaneously) |
| **Embedding space**<br>嵌入空间 | "Both content-based and collaborative filtering **map each item and each query (or context)** to an embedding vector in a **common embedding space** $E = \mathbb R^d$." | 基于内容的过滤和协同过滤都把**每个物品和每个查询（或上下文）映射**成一个嵌入向量，放在**同一个嵌入空间** $E = \mathbb R^d$ 里。 | [Google, 2025, "Candidate generation overview", "Embedding space"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=Both%20content%2Dbased%20and%20collaborative%20filtering%20map%20each) |
| **Similarity measure**<br>相似度度量 | "A similarity measure is a function $s : E \times E \to \mathbb R$ that **takes a pair of embeddings** and **returns a scalar measuring their similarity**." | 相似度度量是一个函数 $s : E \times E \to \mathbb R$，它**接收一对嵌入**，**返回一个衡量它们相似程度的标量**。 | [Google, 2025, "Candidate generation overview", "Similarity measures"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=A%20similarity%20measure%20is%20a%20function) |
| **Cosine**<br>余弦 | "This is simply the **cosine of the angle** between the **two vectors**, $s(q, x) = \cos(q, x)$" | 它就是**夹角的余弦**，夹角取自**两个向量**，$s(q, x) = \cos(q, x)$ | [Google, 2025, "Candidate generation overview", "Cosine"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=This%20is%20simply%20the%20cosine%20of%20the) |
| **Dot product**<br>点积 | (context) "Thus, if the **embeddings are normalized**, then **dot-product and cosine coincide**." | （语境）因此，如果**嵌入经过归一化**，那么**点积与余弦一致**。 | [Google, 2025, "Candidate generation overview", "Dot product"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=Thus%2C%20if%20the%20embeddings%20are%20normalized%2C%20then) |
| **Euclidean distance**<br>欧几里得距离 | (context) "A **smaller distance** means **higher similarity**." | （语境）**距离越小**，**相似度越高**。 | [Google, 2025, "Candidate generation overview", "Euclidean distance"](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation#:~:text=A%20smaller%20distance%20means%20higher%20similarity.) |

## References

Google. (2025, August 25). *Candidate generation overview*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/overview/candidate-generation>
