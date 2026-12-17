---
title: "1.3.1 Effort"
description: "Claude Platform Docs, 1. Messages: 1.3.1 Effort; terms defined in this site's own words (Summary rows), read from the page cached on 2026-12-15."
ms.date: 2026-12-15
---

# 1.3.1 Effort

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Effort**<br>努力程度 | (Summary) A request parameter, set at `output_config.effort`, that controls **how many tokens Claude spends** on a response, trading **thoroughness against token efficiency** on a single model; it applies to every output token: text, tool calls and thinking. | （概述）一个请求参数，设在 `output_config.effort`，控制 **Claude 在一次回答上花多少 token**，在同一个模型上拿**周全程度换 token 效率**；它作用于全部输出 token：文字、工具调用和思考。 | [Anthropic, n.d., "Effort", para. 1 and "How effort works"](https://platform.claude.com/docs/en/build-with-claude/effort#how-effort-works) |
| **Effort Levels**<br>努力档位 | (Summary) The five values the parameter takes, **from `low` to `max`**; a request that names none runs at **the model's default level**, which is `high` on most models and `medium` on Claude Opus 5.5 and Claude Haiku 5.5. | （概述）这个参数可取的五个值，**从 `low` 到 `max`**；请求里不写时按**模型的默认档**运行，多数模型是 `high`，Claude Opus 5.5 与 Claude Haiku 5.5 是 `medium`。 | [Anthropic, n.d., "Effort", "How effort works" and "Effort levels"](https://platform.claude.com/docs/en/build-with-claude/effort#effort-levels) |
| **max**<br>最大档 | (Summary) The level of **absolute maximum capability**, with **no constraint on token spending**; meant for tasks that need the deepest reasoning and the most thorough analysis. | （概述）**能力拉到最高**的一档，**对 token 花费不设限制**；用于需要最深推理和最周全分析的任务。 | [Anthropic, n.d., "Effort", "Effort levels", row 1](https://platform.claude.com/docs/en/build-with-claude/effort#effort-levels) |
| **xhigh**<br>超高档 | (Summary) The level of **extended capability for long-horizon work**, such as agentic and coding tasks that **run for more than 30 minutes** on token budgets in the millions. | （概述）**面向长程工作的扩展能力**一档，例如**运行超过 30 分钟**、token 预算以百万计的智能体与编码任务。 | [Anthropic, n.d., "Effort", "Effort levels", row 2](https://platform.claude.com/docs/en/build-with-claude/effort#effort-levels) |
| **high**<br>高档 | (Summary) The level that **spends as many tokens as the task needs** for excellent results; it is **the default on every model that supports effort** except Claude Opus 5.5 and Claude Haiku 5.5. | （概述）**任务需要多少 token 就花多少**、以求出色结果的一档；除 Claude Opus 5.5 与 Claude Haiku 5.5 外，它是**所有支持 effort 的模型的默认档**。 | [Anthropic, n.d., "Effort", "Effort levels", row 3](https://platform.claude.com/docs/en/build-with-claude/effort#effort-levels) |
| **medium**<br>中档 | (Summary) A **balanced** level with **moderate token savings**; the default on Claude Opus 5.5 and Claude Haiku 5.5. | （概述）**折中**的一档，**适度节省 token**；是 Claude Opus 5.5 与 Claude Haiku 5.5 的默认档。 | [Anthropic, n.d., "Effort", "Effort levels", row 4](https://platform.claude.com/docs/en/build-with-claude/effort#effort-levels) |
| **low**<br>低档 | (Summary) The **most efficient** level: large token savings with **some reduction in capability**, for simpler tasks that need the best speed and the lowest cost. | （概述）**效率最高**的一档：大幅节省 token，**能力有所下降**，用于要最快速度和最低成本的较简单任务。 | [Anthropic, n.d., "Effort", "Effort levels", row 5](https://platform.claude.com/docs/en/build-with-claude/effort#effort-levels) |
| **Effort with Thinking**<br>努力程度与思考 | (Summary) The `thinking` parameter decides **whether Claude thinks in thinking blocks** before answering, while `effort` decides **how much work goes into the whole response**, which in adaptive mode includes how often and how deeply it thinks; at lower levels Claude can skip thinking entirely on simpler problems. | （概述）`thinking` 参数决定 **Claude 回答前是否在思考块里思考**，`effort` 决定**整个回答投入多少功夫**，在自适应模式下也包括多久想一次、想多深；档位较低时，Claude 对较简单的问题可以完全不思考。 | [Anthropic, n.d., "Effort", "Effort with thinking"](https://platform.claude.com/docs/en/build-with-claude/effort#effort-with-thinking) |

## References

Anthropic. (n.d.). *Effort*. Claude Platform Docs. Retrieved December 15, 2026, from <https://platform.claude.com/docs/en/build-with-claude/effort>

Anthropic. (n.d.). *Claude Platform Docs*. Retrieved November 8, 2026, from <https://platform.claude.com/docs/en/home>
