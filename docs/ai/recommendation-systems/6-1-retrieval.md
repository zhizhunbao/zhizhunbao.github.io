---
title: "6.1 Retrieval"
description: "Recommendation Systems: 6.1 Retrieval, part of 6. Retrieval, Scoring, and Re-Ranking; 4 terms."
ms.date: 2026-12-02
---

# 6.1 Retrieval

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **6.1 Retrieval**<br>检索 | "Once you have the **query embedding** $q$, search for **item embeddings** $V_j$ that are close to $q$ in the embedding space. This is a nearest neighbor problem." | 得到**查询嵌入** $q$ 之后，在嵌入空间里寻找与 $q$ 接近的**物品嵌入** $V_j$。这是一个最近邻问题。 | [Google, 2025, "Retrieval", para. 3](https://developers.google.com/machine-learning/recommendation/dnn/retrieval#:~:text=Once%20you%20have%20the%20query%20embedding) |
| **Nearest neighbor problem**<br>最近邻问题 | "Once you have the query embedding $q$, **search for item embeddings** $V_j$ that are **close to** $q$ in the embedding space. This is a nearest neighbor problem." | 有了查询嵌入 $q$ 之后，**搜索物品嵌入** $V_j$，找出嵌入空间中**接近** $q$ 的那些。这就是一个最近邻问题。 | [Google, 2025, "Retrieval"](https://developers.google.com/machine-learning/recommendation/dnn/retrieval#:~:text=Once%20you%20have%20the%20query%20embedding) |
| **Exhaustive scoring**<br>穷举打分 | (context) "Exhaustive scoring can be **expensive for very large corpora**, but you can use either of the following strategies to **make it more efficient**:" | （语境）穷举打分**对非常大的内容库可能代价很高**，但你可以采用以下任一策略来**提高效率**： | [Google, 2025, "Retrieval", "Large-scale retrieval"](https://developers.google.com/machine-learning/recommendation/dnn/retrieval#:~:text=Exhaustive%20scoring%20can%20be%20expensive%20for%20very) |
| **Offline exhaustive scoring**<br>离线穷举打分 | "If the **query embedding is known statically**, the system can perform exhaustive scoring offline, **precomputing and storing a list of the top candidates** for each query." | 如果**查询嵌入是静态已知的**，系统可以离线做穷举打分，为每个查询**预先计算并保存排在前面的候选清单**。 | [Google, 2025, "Retrieval", "Large-scale retrieval"](https://developers.google.com/machine-learning/recommendation/dnn/retrieval#:~:text=If%20the%20query%20embedding%20is%20known%20statically) |
| **ScaNN**<br>ScaNN | "Google provides an **open-source tool on GitHub** called ScaNN (Scalable Nearest Neighbors). This tool performs **efficient vector similarity search at scale**." | Google 在 **GitHub 上提供了一个开源工具**，名为 ScaNN（Scalable Nearest Neighbors）。这个工具能**大规模地进行高效的向量相似度搜索**。 | [Google, 2025, "Retrieval", "Large-scale retrieval"](https://developers.google.com/machine-learning/recommendation/dnn/retrieval#:~:text=Google%20provides%20an%20open%2Dsource%20tool%20on%20GitHub) |

## References

Google. (2025, August 25). *Retrieval*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/retrieval>
