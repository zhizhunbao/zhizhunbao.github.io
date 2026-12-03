---
title: "5.1 Softmax Model"
description: "Recommendation Systems: 5.1 Softmax Model, part of 5. Recommendation Using Deep Neural Networks; 4 terms."
ms.date: 2026-12-02
---

# 5.1 Softmax Model

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **5.1 Softmax Model**<br>Softmax 模型 | "One possible DNN model is **softmax**, which treats the problem as a **multiclass prediction problem** in which:" | 一种可行的 DNN 模型是 **softmax**，它把问题当作一个**多分类预测问题**，其中： | [Google, 2025, "Deep neural network models", "Softmax DNN for recommendation", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=One%20possible%20DNN%20model%20is%20softmax%2C) |
| **Softmax DNN**<br>Softmax 深度神经网络 | "One **possible DNN model** is softmax, which treats the problem as a **multiclass prediction problem** in which:" | 一种**可用的深度神经网络模型**是 softmax，它把问题当作**多分类预测问题**，其中： | [Google, 2025, "Deep neural network models", "Softmax DNN for recommendation"](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=One%20possible%20DNN%20model%20is%20softmax%2C%20which) |
| **Softmax layer**<br>Softmax 层 | "The softmax layer **maps a vector of scores** $y \in \mathbb R^n$ (sometimes called the logits) to a **probability distribution**." | softmax 层**映射一个分数向量** $y \in \mathbb R^n$（有时称为 logits），得到一个**概率分布**。 | [Google, 2025, "Deep neural network models", "Softmax Output: Predicted Probability Distribution"](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=The%20softmax%20layer%20maps%20a%20vector%20of) |
| **Cross-entropy loss**<br>交叉熵损失 | (context) "For example, you can **use the cross-entropy loss** since you are **comparing two probability distributions**." | （语境）例如，你可以**使用交叉熵损失**，因为你在**比较两个概率分布**。 | [Google, 2025, "Deep neural network models", "Loss Function"](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=For%20example%2C%20you%20can%20use%20the%20cross%2Dentropy) |
| **Two-tower neural network**<br>双塔神经网络 | "To do so, use a **two-tower neural network**, which consists of **two neural networks**:" | 要做到这一点，可以使用**双塔神经网络**，它由**两个神经网络**组成： | [Google, 2025, "Deep neural network models", "Can You Use Item Features?"](https://developers.google.com/machine-learning/recommendation/dnn/softmax#:~:text=To%20do%20so%2C%20use%20a%20two%2Dtower%20neural) |

## References

Google. (2025, August 25). *Deep neural network models*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/softmax>
