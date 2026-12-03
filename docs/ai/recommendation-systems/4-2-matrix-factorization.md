---
title: "4.2 Matrix Factorization"
description: "Recommendation Systems: 4.2 Matrix Factorization, part of 4. Collaborative Filtering and Matrix Factorization; 7 terms."
ms.date: 2026-12-02
---

# 4.2 Matrix Factorization

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **4.2 Matrix Factorization**<br>矩阵分解 | "**Matrix factorization** is a **simple embedding model**." | **矩阵分解**是一种**简单的嵌入模型**。 | [Google, 2025, "Matrix factorization", para. 1](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=Matrix%20factorization%20is%20a%20simple%20embedding) |
| **User embedding matrix**<br>用户嵌入矩阵 | "A user embedding matrix $U \in \mathbb R^{m \times d}$, where **row i** is the **embedding for user i**." | 用户嵌入矩阵 $U \in \mathbb R^{m \times d}$，其中**第 i 行**是**用户 i 的嵌入**。 | [Google, 2025, "Matrix factorization"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=A%20user%20embedding%20matrix) |
| **Item embedding matrix**<br>物品嵌入矩阵 | "An item embedding matrix $V \in \mathbb R^{n \times d}$, where **row j** is the **embedding for item j**." | 物品嵌入矩阵 $V \in \mathbb R^{n \times d}$，其中**第 j 行**是**物品 j 的嵌入**。 | [Google, 2025, "Matrix factorization"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=An%20item%20embedding%20matrix) |
| **Objective function**<br>目标函数 | (context) "One **intuitive objective function** is the **squared distance**." | （语境）一个**直观的目标函数**是**平方距离**。 | [Google, 2025, "Matrix factorization", "Choosing the objective function"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=One%20intuitive%20objective%20function%20is%20the%20squared) |
| **Singular Value Decomposition (SVD)**<br>奇异值分解 | (context) "You can **solve this quadratic problem** through **Singular Value Decomposition** (SVD) of the matrix." | （语境）你可以**求解这个二次问题**，方法是对该矩阵做**奇异值分解**（SVD）。 | [Google, 2025, "Matrix factorization", "Choosing the objective function"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=You%20can%20solve%20this%20quadratic%20problem%20through) |
| **Weighted Matrix Factorization**<br>加权矩阵分解 | "In contrast, Weighted Matrix Factorization **decomposes the objective** into the **following two sums**:" | 相比之下，加权矩阵分解把**目标分解**为**以下两个求和**： | [Google, 2025, "Matrix factorization", "Choosing the objective function"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=In%20contrast%2C%20Weighted%20Matrix%20Factorization%20decomposes%20the) |
| **Stochastic gradient descent (SGD)**<br>随机梯度下降 | "Stochastic gradient descent (SGD) is a **generic method** to **minimize loss functions**." | 随机梯度下降（SGD）是一种**通用方法**，用来**最小化损失函数**。 | [Google, 2025, "Matrix factorization", "Minimizing the objective function"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=Stochastic%20gradient%20descent%20%28SGD%29%20is%20a%20generic) |
| **Weighted Alternating Least Squares (WALS)**<br>加权交替最小二乘 | "Weighted Alternating Least Squares (WALS) is **specialized** to **this particular objective**." | 加权交替最小二乘（WALS）是**专用的**，针对**这个特定目标**。 | [Google, 2025, "Matrix factorization", "Minimizing the objective function"](https://developers.google.com/machine-learning/recommendation/collaborative/matrix#:~:text=Weighted%20Alternating%20Least%20Squares%20%28WALS%29%20is%20specialized) |

## References

Google. (2025, August 25). *Matrix factorization*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/collaborative/matrix>
