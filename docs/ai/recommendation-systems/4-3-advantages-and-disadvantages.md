---
title: "4.3 Advantages & Disadvantages"
description: "Recommendation Systems: 4.3 Advantages & Disadvantages, part of 4. Collaborative Filtering and Matrix Factorization; 6 terms."
ms.date: 2026-12-02
---

# 4.3 Advantages & Disadvantages

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **4.3 Advantages & Disadvantages**<br>优点与缺点 | (context) "We **don't need domain knowledge** because the embeddings are **automatically learned**." | （语境）我们**不需要领域知识**，因为嵌入是**自动学出来的**。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Advantages", "No domain knowledge necessary"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=We%20don%27t%20need%20domain%20knowledge%20because) |
| **Serendipity**<br>意外发现 | "The model can help users **discover new interests**. In isolation, the ML system may not know the user is interested in a given item, but the model might still recommend it because **similar users are interested in that item**." | 模型能帮助用户**发现新的兴趣**。单独来看，机器学习系统也许不知道用户对某个物品感兴趣，但模型仍可能推荐它，因为**相似的用户对它感兴趣**。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Advantages"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=The%20model%20can%20help%20users%20discover%20new) |
| **Great starting point**<br>很好的起点 | "To some extent, the system **needs only the feedback matrix** to **train a matrix factorization model**." | 在一定程度上，系统**只需要反馈矩阵**就能**训练一个矩阵分解模型**。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Advantages"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=To%20some%20extent%2C%20the%20system%20needs%20only) |
| **Cold-start problem**<br>冷启动问题 | "So, if an item is **not seen during training**, the system can't create an embedding for it and **can't query the model with this item**. This issue is often called the cold-start problem." | 因此，如果某个物品**在训练时没有出现过**，系统就无法为它生成嵌入，也**无法用它来查询模型**。这个问题常被称为冷启动问题。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Disadvantages"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=So%2C%20if%20an%20item%20is%20not%20seen) |
| **Projection in WALS**<br>WALS 中的投影 | "Given a **new item** $i_0$ not seen in training, if the system has a **few interactions with users**, then the system can easily compute an embedding $v_{i_0}$ for this item **without having to retrain the whole model**." | 给定一个训练时没有出现过的**新物品** $i_0$，如果系统已有它与**用户的少量互动**，就能轻松算出它的嵌入 $v_{i_0}$，而**不必重新训练整个模型**。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Disadvantages"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=Given%20a%20new%20item) |
| **Heuristics to generate embeddings of fresh items**<br>为新物品生成嵌入的启发式方法 | "If the system **does not have interactions**, the system can approximate its embedding by **averaging the embeddings of items from the same category**, from the same uploader (in YouTube), and so on." | 如果系统**没有互动数据**，可以通过**对同一类别物品的嵌入取平均**来近似它的嵌入，也可以取同一上传者（在 YouTube 中）的物品，等等。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Disadvantages"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=If%20the%20system%20does%20not%20have%20interactions) |
| **Side features**<br>附加特征 | "Side features are **any features** beyond the **query or item ID**." | 附加特征指**任何其他特征**，即**查询或物品 ID** 以外的特征。 | [Google, 2025, "Collaborative filtering advantages & disadvantages", "Disadvantages"](https://developers.google.com/machine-learning/recommendation/collaborative/summary#:~:text=Side%20features%20are%20any%20features%20beyond%20the) |

## References

Google. (2025, August 25). *Collaborative filtering advantages & disadvantages*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/collaborative/summary>
