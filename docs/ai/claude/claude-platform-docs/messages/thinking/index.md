---
title: "1.4 Thinking"
description: "Claude Platform Docs: 1.4 Thinking, 4 entries; the group's own terms and 1.4.1 defined in this site's own words (Summary rows), read from the pages cached on 2026-12-15; 1.4.2 to 1.4.4 pending."
ms.date: 2026-12-15
---

# 1.4 Thinking

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **1.4 Thinking**<br>思考 | (Summary) Reasoning Claude does **in its own words before answering**: it restates the question, tries approaches, checks intermediate results and drops paths that fail; the tokens spent are **billed as output tokens** and count toward `max_tokens`, even when the thinking text is not returned. | （概述）Claude **在回答之前用自己的话**做的推理：复述问题、尝试做法、核对中间结果、放弃走不通的路；花掉的 token **按输出 token 计费**并计入 `max_tokens`，即使思考的文字没有返回也一样。 | [Anthropic, n.d., "Thinking", paras. 2-3](https://platform.claude.com/docs/en/build-with-claude/thinking) |
| **[1.4.1 Steering and Cost Control](1-4-1-steering-and-cost-control.md)**<br>引导与成本控制 | (Summary) How Claude **decides on each request whether to think and how much**, how to steer that with the effort level and with prompt guidance, and the **caching, cost and pricing mechanics** that follow from it. | （概述）Claude 怎样**在每次请求上决定要不要思考、想多少**，怎样用努力档位和提示词去引导它，以及随之而来的**缓存、成本与计费机制**。 | [Anthropic, n.d., "Steering and Cost Control", paras. 1-3](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost) |
| **[1.4.2 Tool and Multi-Turn Workflows](1-4-2-tool-and-multi-turn-workflows.md)**<br>工具与多轮工作流 | (Definition pending) | （定义待补） | [Anthropic, n.d., "Tool and Multi-Turn Workflows"](https://platform.claude.com/docs/en/build-with-claude/thinking-tool-workflows) |
| **[1.4.3 Preserved Thinking](1-4-3-preserved-thinking.md)**<br>保留思考 | (Definition pending) | （定义待补） | [Anthropic, n.d., "Preserved Thinking"](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking) |
| **[1.4.4 Extended Thinking (legacy)](1-4-4-extended-thinking-legacy.md)**<br>扩展思考（旧版） | (Definition pending) | （定义待补） | [Anthropic, n.d., "Extended Thinking (legacy)"](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) |
| **Thinking Block**<br>思考块 | (Summary) A `thinking` content block that **arrives before the `text` blocks** of a response; it is generated content kept apart from the answer itself, and it carries a `signature` field, **an encrypted copy of the full reasoning**, to be passed back unchanged in multi-turn and tool-use conversations. | （概述）回包里**排在 `text` 块之前**的 `thinking` 内容块；它是生成出来的内容，但与正式回答分开，并带一个 `signature` 字段，即**完整推理的加密副本**，在多轮对话与工具调用中要原样传回。 | [Anthropic, n.d., "Thinking", "How thinking works"](https://platform.claude.com/docs/en/build-with-claude/thinking#how-thinking-works) |
| **Adaptive Thinking**<br>自适应思考 | (Summary) The thinking mode, `thinking: {type: "adaptive"}`, in which **Claude itself determines when and how deeply to think** from the request; on Claude 5 and later models it is **already on and needs no configuration**. | （概述）一种思考模式，写作 `thinking: {type: "adaptive"}`，由 **Claude 自己根据请求决定什么时候想、想多深**；在 Claude 5 及之后的模型上它**默认已开、不需要配置**。 | [Anthropic, n.d., "Thinking", "Configuring thinking"](https://platform.claude.com/docs/en/build-with-claude/thinking#configuring-thinking) |
| **display**<br>显示方式 | (Summary) The field of the thinking configuration that controls **how thinking content is returned** in API responses; whatever its value, **the full thinking tokens are still charged**. | （概述）思考配置里的一个字段，控制 API 回包里**思考内容怎样返回**；不论取什么值，**完整的思考 token 照样计费**。 | [Anthropic, n.d., "Thinking", "Controlling thinking display"](https://platform.claude.com/docs/en/build-with-claude/thinking#controlling-thinking-display) |
| **summarized**<br>摘要显示 | (Summary) The `display` value under which thinking blocks hold **a readable summary of Claude's reasoning**; it is the default on Claude Opus 4.6, Claude Sonnet 4.6 and **earlier models**. | （概述）`display` 的一个取值：思考块里放的是 **Claude 推理过程的可读摘要**；它是 Claude Opus 4.6、Claude Sonnet 4.6 及**更早模型**的默认值。 | [Anthropic, n.d., "Thinking", "Controlling thinking display", item 1](https://platform.claude.com/docs/en/build-with-claude/thinking#controlling-thinking-display) |
| **omitted**<br>省略显示 | (Summary) The `display` value under which thinking blocks come back **with an empty `thinking` field**, the `signature` still carrying the encrypted reasoning; the default on Claude Opus 4.7 and the models released after it, it **lowers latency, not cost**. | （概述）`display` 的一个取值：思考块返回时 **`thinking` 字段是空的**，`signature` 仍带着加密的推理；它是 Claude Opus 4.7 及其后发布的各模型的默认值，**降低的是延迟，不是成本**。 | [Anthropic, n.d., "Thinking", "Controlling thinking display", item 2](https://platform.claude.com/docs/en/build-with-claude/thinking#controlling-thinking-display) |
| **Thinking and Effort**<br>思考与努力程度 | (Summary) Two separate controls: `thinking` sets **whether Claude thinks in thinking blocks**, and `effort` sets how much work goes into the whole response; when Claude thinks too rarely or too shallowly, **raise `effort`** or add steering guidance, and for a hard ceiling on spend use `max_tokens`. | （概述）两个各管一头的设置：`thinking` 定 **Claude 是否在思考块里思考**，`effort` 定整个回答投入多少功夫；Claude 想得太少或太浅时，**调高 `effort`** 或加引导的话，要给花费设硬上限则用 `max_tokens`。 | [Anthropic, n.d., "Thinking", "Thinking and effort"](https://platform.claude.com/docs/en/build-with-claude/thinking#thinking-and-effort) |

## References

Anthropic. (n.d.). *Thinking*. Claude Platform Docs. Retrieved December 15, 2026, from <https://platform.claude.com/docs/en/build-with-claude/thinking>

Anthropic. (n.d.). *Steering thinking*. Claude Platform Docs. Retrieved December 15, 2026, from <https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost>

Anthropic. (n.d.). *Claude Platform Docs*. Retrieved November 8, 2026, from <https://platform.claude.com/docs/en/home>
