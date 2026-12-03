---
title: "5.2 Softmax Training"
description: "Recommendation Systems: 5.2 Softmax Training, part of 5. Recommendation Using Deep Neural Networks; 4 terms."
ms.date: 2026-12-02
---

# 5.2 Softmax Training

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **5.2 Softmax Training**<br>Softmax 训练 | "The softmax training data consists of the **query features** $x$ and a **vector of items the user interacted with** (represented as a probability distribution $p$)." | softmax 的训练数据由**查询特征** $x$ 和**用户交互过的物品组成的向量**（表示为概率分布 $p$）构成。 | [Google, 2025, "Softmax training", "Training data", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/training#:~:text=The%20softmax%20training%20data%20consists%20of) |
| **Negative examples**<br>负样本 | "Negative examples are **items labeled "irrelevant"** to a **given query**." | 负样本是**标注为“不相关”的物品**，针对的是**某个给定查询**。 | [Google, 2025, "Softmax training", "Negative sampling"](https://developers.google.com/machine-learning/recommendation/dnn/training#:~:text=Negative%20examples%20are%20items%20labeled%20%22irrelevant%22%20to) |
| **Negative sampling**<br>负采样 | "Instead of **using all items to compute the gradient** (which can be too expensive) or **using only positive items** (which makes the model prone to folding), you can use negative sampling." | 与其**用全部物品来计算梯度**（可能代价过高），或者**只用正样本**（会使模型容易发生折叠），你可以使用负采样。 | [Google, 2025, "Softmax training", "Negative sampling"](https://developers.google.com/machine-learning/recommendation/dnn/training#:~:text=Instead%20of%20using%20all%20items%20to%20compute) |
| **Folding**<br>折叠 | "This phenomenon, known as folding, can lead to **spurious recommendations**: at query time, the model may **incorrectly predict a high score** for an item from a different group." | 这种现象称为折叠，会导致**虚假的推荐**：查询时，模型可能**错误地给出高分**，而那个物品来自另一个组。 | [Google, 2025, "Softmax training", "Negative sampling"](https://developers.google.com/machine-learning/recommendation/dnn/training#:~:text=This%20phenomenon%2C%20known%20as%20folding%2C%20can%20lead) |
| **Hard negatives**<br>难负样本 | "Intuitively, these are **examples that contribute the most** to the gradient); these examples are **often called hard negatives**." | 直观地说，它们是对梯度**贡献最大的样本**；这些样本**常被称为难负样本**。 | [Google, 2025, "Softmax training", "Negative sampling"](https://developers.google.com/machine-learning/recommendation/dnn/training#:~:text=Intuitively%2C%20these%20are%20examples%20that%20contribute%20the) |

## References

Google. (2025, August 25). *Softmax training*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/training>
