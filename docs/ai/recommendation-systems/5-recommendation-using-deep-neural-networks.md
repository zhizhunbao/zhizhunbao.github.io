---
title: "5. Recommendation Using Deep Neural Networks"
description: "Recommendation Systems: 5. Recommendation Using Deep Neural Networks; 2 pages."
ms.date: 2026-11-29
---

# 5. Recommendation Using Deep Neural Networks

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **5. Recommendation Using Deep Neural Networks**<br>用深度神经网络做推荐 | (context) "Deep neural network (DNN) models can **address these limitations of matrix factorization**. DNNs can easily **incorporate query features and item features** (due to the flexibility of the input layer of the network), which can help capture the specific interests of a user and improve the relevance of recommendations." | （语境）深度神经网络（DNN）模型可以**解决矩阵分解的这些局限**。DNN 可以很容易地**纳入查询特征和物品特征**（得益于网络输入层的灵活性），这有助于捕捉用户的具体兴趣，提高推荐的相关性。 | [Google, 2025, "Deep neural network models", para. 2](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=Deep%20neural%20network%20%28DNN%29%20models%20can) |
| **[5.1 Softmax Model](5-1-softmax-model.md)**<br>Softmax 模型 | "One possible DNN model is **softmax**, which treats the problem as a **multiclass prediction problem** in which:" | 一种可行的 DNN 模型是 **softmax**，它把问题当作一个**多分类预测问题**，其中： | [Google, 2025, "Deep neural network models", "Softmax DNN for recommendation", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=One%20possible%20DNN%20model%20is%20softmax%2C) |
| **[5.2 Softmax Training](5-2-softmax-training.md)**<br>Softmax 训练 | "The softmax training data consists of the **query features** $x$ and a **vector of items the user interacted with** (represented as a probability distribution $p$)." | softmax 的训练数据由**查询特征** $x$ 和**用户交互过的物品组成的向量**（表示为概率分布 $p$）构成。 | [Google, 2025, "Softmax training", "Training data", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/training#:~:text=The%20softmax%20training%20data%20consists%20of) |

## References

Google. (2025, August 25). *Deep neural network models*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/softmax>

Google. (2025, August 25). *Softmax training*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/training>
