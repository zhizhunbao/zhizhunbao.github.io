---
title: "6. Retrieval, Scoring, and Re-Ranking"
description: "Recommendation Systems: 6. Retrieval, Scoring, and Re-Ranking; 3 pages."
ms.date: 2026-11-29
---

# 6. Retrieval, Scoring, and Re-Ranking

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **6. Retrieval, Scoring, and Re-Ranking**<br>检索、打分与重排 | (No definition) | （无定义） | [Google, 2025, "Retrieval"](https://developers.google.com/machine-learning/recommendation/dnn/retrieval) |
| **[6.1 Retrieval](6-1-retrieval.md)**<br>检索 | "Once you have the **query embedding** $q$, search for **item embeddings** $V_j$ that are close to $q$ in the embedding space. This is a nearest neighbor problem." | 得到**查询嵌入** $q$ 之后，在嵌入空间里寻找与 $q$ 接近的**物品嵌入** $V_j$。这是一个最近邻问题。 | [Google, 2025, "Retrieval", para. 3](https://developers.google.com/machine-learning/recommendation/dnn/retrieval#:~:text=Once%20you%20have%20the%20query%20embedding) |
| **[6.2 Scoring](6-2-scoring.md)**<br>打分 | "After candidate generation, another model **scores and ranks the generated candidates** to select the **set of items to display**." | 候选生成之后，另一个模型**给生成的候选打分并排序**，以选出**要展示的一组物品**。 | [Google, 2025, "Scoring", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=After%20candidate%20generation%2C%20another%20model%20scores) |
| **[6.3 Re-Ranking](6-3-re-ranking.md)**<br>重排 | "In the final stage of a recommendation system, the system can **re-rank the candidates** to consider **additional criteria or constraints**." | 在推荐系统的最后阶段，系统可以**对候选重新排序**，以顾及**额外的标准或约束**。 | [Google, 2025, "Re-ranking", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=In%20the%20final%20stage%20of%20a) |

## References

Google. (2025, August 25). *Re-ranking*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/re-ranking>

Google. (2025, August 25). *Retrieval*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/retrieval>

Google. (2025, August 25). *Scoring*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/scoring>
