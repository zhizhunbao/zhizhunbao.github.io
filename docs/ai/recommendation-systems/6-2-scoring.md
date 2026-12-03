---
title: "6.2 Scoring"
description: "Recommendation Systems: 6.2 Scoring, part of 6. Retrieval, Scoring, and Re-Ranking; 6 terms."
ms.date: 2026-12-02
---

# 6.2 Scoring

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **6.2 Scoring**<br>打分 | "After candidate generation, another model **scores and ranks the generated candidates** to select the **set of items to display**." | 候选生成之后，另一个模型**给生成的候选打分并排序**，以选出**要展示的一组物品**。 | [Google, 2025, "Scoring", para. 1](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=After%20candidate%20generation%2C%20another%20model%20scores) |
| **"Local" vs "distant" items**<br>“本地”与“远处”的物品 | "**"Local" vs "distant" items**; that is, **taking geographic information into account**." | **“本地”与“远处”的物品**；也就是**把地理信息考虑进来**。 | [Google, 2025, "Scoring"](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=%22Local%22%20vs%20%22distant%22%20items%3B%20that%20is%2C%20taking) |
| **Common pool of candidates**<br>共同的候选池 | "The system combines these **different sources into a common pool of candidates** that are then **scored by a single model** and ranked according to that score." | 系统把这些**不同来源合并成一个共同的候选池**，再**由单一模型打分**，并按分数排序。 | [Google, 2025, "Scoring"](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=The%20system%20combines%20these%20different%20sources%20into) |
| **Choice of scoring function**<br>打分函数的选择 | (context) "The **choice of scoring function** can dramatically affect the **ranking of items**, and ultimately the quality of the recommendations." | （语境）**打分函数的选择**会极大影响**物品的排序**，并最终影响推荐的质量。 | [Google, 2025, "Scoring", "Choosing an objective function for scoring"](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=The%20choice%20of%20scoring%20function%20can%20dramatically) |
| **Maximize Click Rate**<br>最大化点击率 | (context) "If the scoring function **optimizes for clicks**, the systems may **recommend click-bait videos**." | （语境）如果打分函数**以点击为优化目标**，系统可能会**推荐标题党视频**。 | [Google, 2025, "Scoring", "Maximize Click Rate"](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=If%20the%20scoring%20function%20optimizes%20for%20clicks) |
| **Maximize Watch Time**<br>最大化观看时长 | (context) "If the scoring function **optimizes for watch time**, the system might **recommend very long videos**, which might lead to a poor user experience." | （语境）如果打分函数**以观看时长为优化目标**，系统可能会**推荐很长的视频**，这可能带来糟糕的用户体验。 | [Google, 2025, "Scoring", "Maximize Watch Time"](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=If%20the%20scoring%20function%20optimizes%20for%20watch) |
| **Positional bias**<br>位置偏差 | "Items that **appear lower on the screen** are **less likely to be clicked** than items appearing higher on the screen." | **出现在屏幕下方的物品**与出现在上方的相比，**更不容易被点击**。 | [Google, 2025, "Scoring", "Positional bias in scoring"](https://developers.google.com/machine-learning/recommendation/dnn/scoring#:~:text=Items%20that%20appear%20lower%20on%20the%20screen) |

## References

Google. (2025, August 25). *Scoring*. Recommendation Systems, Google for Developers. Retrieved November 29, 2026, from <https://developers.google.com/machine-learning/recommendation/dnn/scoring>
