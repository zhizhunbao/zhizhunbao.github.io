---
title: "5.1.5 Claude Sonnet 5.6"
description: "Claude Platform Docs, 5. Models and Pricing: 5.1.5 Claude Sonnet 5.6; terms defined in this site's own words (Summary rows), read from the overview and migration guide on 2026-12-21."
ms.date: 2026-12-21
---

# 5.1.5 Claude Sonnet 5.6

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Claude Sonnet 5.6**<br>Claude Sonnet 5.6 | (Summary) The Sonnet model released on December 21, 2026, model ID `claude-sonnet-5-6`, for **well-scoped coding, agent and enterprise work**; it costs **$2 per million input tokens and $10 per million output tokens**, the same as Claude Sonnet 5.5, and reads a cached token at $0.10 per million. | （概述）2026 年 12 月 21 日发布的 Sonnet 模型，模型名 `claude-sonnet-5-6`，面向**范围明确的编码、智能体与企业工作**；价格是**每百万输入 token 2 美元、每百万输出 token 10 美元**，与 Claude Sonnet 5.5 相同，读缓存每百万 token 0.10 美元。 | [Anthropic, n.d., "Claude Sonnet 5.6", "Specifications"](https://platform.claude.com/docs/en/models/sonnet-5-6/overview#specifications) |
| **Always-On Thinking**<br>始终思考 | (Summary) Claude Sonnet 5.6 always uses adaptive thinking: a request that **turns thinking off or sets a thinking budget returns a 400 error**, and effort, `medium` by default, is the only request parameter that controls how much it thinks. | （概述）Claude Sonnet 5.6 始终使用自适应思考：请求里**关掉思考或设思考预算会报 400**，控制思考多少的请求参数只有努力程度一个，默认 `medium`。 | [Anthropic, n.d., "Claude Sonnet 5.6 migration guide", "Request requirements"](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide#request-requirements) |
| **Schema Enforcement Failure**<br>未按格式输出 | (Summary) A structured output that the model could not make match the schema: the API returns a **200 response with the stop reason `schema_enforcement_failed`** and output that is missing or unfinished; the caller **discards it and retries a limited number of times**. | （概述）模型没能让结构化输出符合给定格式的情形：接口回 **200，停止原因是 `schema_enforcement_failed`**，输出缺失或没写完；调用方**丢弃这一份，有限次重试**。 | [Anthropic, n.d., "Claude Sonnet 5.6 migration guide", "Structured outputs can stop without matching your schema"](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide#schema-checks) |
| **Last Text Block**<br>最后一个文本块 | (Summary) Where the JSON of a structured output is read on Claude Sonnet 5.6: **the last `text` block** of the response, because **an earlier block can hold unfinished JSON**. | （概述）在 Claude Sonnet 5.6 上读结构化输出 JSON 的位置：回包里的**最后一个 `text` 块**，因为**前面的块里可能是没写完的 JSON**。 | [Anthropic, n.d., "Claude Sonnet 5.6 migration guide", "Structured outputs can stop without matching your schema"](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide#schema-checks) |

## References

Anthropic. (n.d.). *Claude Sonnet 5.6*. Claude Platform Docs. Retrieved December 21, 2026, from <https://platform.claude.com/docs/en/models/sonnet-5-6/overview>

Anthropic. (n.d.). *Claude Sonnet 5.6 migration guide*. Claude Platform Docs. Retrieved December 21, 2026, from <https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide>
