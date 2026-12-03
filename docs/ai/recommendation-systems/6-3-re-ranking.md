---
title: "6.3 Re-Ranking"
description: "Recommendation Systems: 6.3 Re-Ranking, part of 6. Retrieval, Scoring, and Re-Ranking; 6 terms."
ms.date: 2026-12-02
---

# 6.3 Re-Ranking

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **6.3 Re-Ranking**<br>重排 | "In the final stage of a recommendation system, the system can **re-rank the candidates** to consider **additional criteria or constraints**." | 在推荐系统的最后阶段，系统可以**对候选重新排序**，以顾及**额外的标准或约束**。 | [Google, 2025, "Re-ranking", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=In%20the%20final%20stage%20of%20a) |
| **Filters**<br>过滤器 | "One re-ranking approach is to **use filters** that **remove some candidates**." | 一种重排做法是**使用过滤器**，**去掉一部分候选**。 | [Google, 2025, "Re-ranking"](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=One%20re%2Dranking%20approach%20is%20to%20use%20filters) |
| **Score transformation**<br>分数变换 | "Another re-ranking approach is to **manually transform the score** returned by **the ranker**." | 另一种重排做法是**手动变换分数**，这个分数由**排序器**返回。 | [Google, 2025, "Re-ranking"](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=Another%20re%2Dranking%20approach%20is%20to%20manually%20transform) |
| **Freshness**<br>新鲜度 | "Most recommendation systems aim to **incorporate the latest usage information**, such as **current user history and the newest items**." | 大多数推荐系统都力求**纳入最新的使用信息**，例如**当前的用户历史和最新的物品**。 | [Google, 2025, "Re-ranking", "Freshness"](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=Most%20recommendation%20systems%20aim%20to%20incorporate%20the) |
| **Document age**<br>文档年龄 | (context) "Add **document age** as a **feature**." | （语境）把**文档年龄**加为一个**特征**。 | [Google, 2025, "Re-ranking", "Freshness"](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=Add%20document%20age%20as%20a%20feature.) |
| **Diversity**<br>多样性 | "If the system always recommend items that are "closest" to the query embedding, the **candidates tend to be very similar to each other**. This **lack of diversity can cause a bad or boring user experience**." | 如果系统总是推荐与查询嵌入“最接近”的物品，**候选之间往往会非常相似**。这种**多样性的缺乏会造成糟糕或乏味的用户体验**。 | [Google, 2025, "Re-ranking", "Diversity"](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=If%20the%20system%20always%20recommend%20items%20that) |
| **Fairness**<br>公平性 | "Your model should **treat all users fairly**. Therefore, make sure your model **isn't learning unconscious biases** from the training data." | 你的模型应当**公平对待所有用户**。因此，要确保模型**没有从训练数据中学到无意识的偏见**。 | [Google, 2025, "Re-ranking", "Fairness"](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking#:~:text=Your%20model%20should%20treat%20all%20users%20fairly.) |

## References

Google. (2025, August 25). *Re-ranking*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/re-ranking>
