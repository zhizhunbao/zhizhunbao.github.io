---
title: "1.3.5 Citations"
description: "Claude Platform Docs, 1. Messages: 1.3.5 Citations; terms defined in this site's own words (Summary rows), read from the page cached on 2026-12-06."
ms.date: 2026-12-06
---

# 1.3.5 Citations

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Citations**<br>引用 | (Summary) A Messages API feature with which Claude, answering questions about documents, **points each claim to the passages it rests on**, so the user can **track and verify the sources** of a response. | （概述）Messages API 的一项功能：Claude 回答关于文档的问题时，**把每个论断指向它所依据的段落**，让用户能**追踪并核实回答的来源**。 | [Anthropic, n.d., "Citations", para. 1](https://platform.claude.com/docs/en/build-with-claude/citations) |
| **Chunking**<br>分块 | (Summary) The API cuts each document into chunks that set **the smallest unit a citation can point to**; with sentence chunks, Claude cites one sentence or **joins consecutive sentences** into a longer passage. | （概述）API 把每份文档切成若干块，块就是**一条引用能指向的最小单位**；按句子分块时，Claude 引用一个句子，或**把相邻的几个句子连起来**构成更长的段落。 | [Anthropic, n.d., "Citations", "How citations work", step 2](https://platform.claude.com/docs/en/build-with-claude/citations#how-citations-work) |
| **Citable Content**<br>可引用内容 | (Summary) Only **the text in a document's `source`** can be cited; the optional `title` and `context` fields reach the model but are **never cited from**. | （概述）只有**文档 `source` 里的文本**可以被引用；可选的 `title` 和 `context` 字段会传给模型，但**不会被引用**。 | [Anthropic, n.d., "Citations", "Citable versus non-citable content"](https://platform.claude.com/docs/en/build-with-claude/citations#citable-vs-non-citable-content) |
| **Citation Indices**<br>引用索引 | (Summary) The location a citation gives: **which document** (0-indexed across the request) and **where in it**, as character, page or content-block ranges whose **end is exclusive**. | （概述）一条引用给出的位置：**哪一份文档**（在整个请求里从 0 编号）以及**在文档里的哪里**，用字符、页或内容块的范围表示，**终点不含在内**。 | [Anthropic, n.d., "Citations", "Citation indices"](https://platform.claude.com/docs/en/build-with-claude/citations#citation-indices) |
| **cited_text**<br>被引原文 | (Summary) The field holding **the exact text being cited**: the model emits citations in a standard format that the API **parses into the cited text and location indices**, and the field is **not counted toward output tokens**. | （概述）存放**被引用原文**的字段：模型按统一格式输出引用，API 再**把它解析成被引原文和位置索引**；这个字段**不计入输出 token**。 | [Anthropic, n.d., "Citations", "Token costs"](https://platform.claude.com/docs/en/build-with-claude/citations#token-costs) |
| **Structured Data with Citations**<br>带引用的结构化数据 | (Summary) To get a citation for each extracted value, **prompt for one line per field** and parse the lines in code; a prompt asking for **only JSON** still succeeds but may return **few or no citations**. | （概述）要让每个抽取出的值都带引用，就**让模型每个字段写一行**，再在代码里解析这些行；只要求**输出 JSON** 的提示词照样能成功，但可能**只有很少的引用或没有引用**。 | [Anthropic, n.d., "Citations", "Get structured data with citations"](https://platform.claude.com/docs/en/build-with-claude/citations#get-structured-data-with-citations) |
| **Plain Text Document**<br>纯文本文档 | (Summary) A document type for simple prose that the API **chunks into sentences automatically**; its citations give **0-indexed character ranges**. | （概述）用于简单文字的文档类型，API **自动按句子分块**；它的引用给出**从 0 编号的字符范围**。 | [Anthropic, n.d., "Citations", "Plain text documents"](https://platform.claude.com/docs/en/build-with-claude/citations#plain-text-documents) |
| **PDF Document**<br>PDF 文档 | (Summary) A document type whose **text is extracted and chunked into sentences**; its citations give **1-indexed page ranges**, and scanned PDFs without extractable text cannot be cited. | （概述）一种文档类型，**抽出文字后按句子分块**；它的引用给出**从 1 编号的页码范围**，没有可抽取文字的扫描版 PDF 无法被引用。 | [Anthropic, n.d., "Citations", "PDF documents"](https://platform.claude.com/docs/en/build-with-claude/citations#pdf-documents) |
| **Custom Content Document**<br>自定义内容文档 | (Summary) A document type in which **your own content blocks are the chunks**, with no further chunking, giving **control over citation granularity**; its citations give **0-indexed block ranges**. | （概述）一种文档类型，**你自己给的内容块就是分块**，不再细切，从而**掌控引用的粒度**；它的引用给出**从 0 编号的内容块范围**。 | [Anthropic, n.d., "Citations", "Custom content documents"](https://platform.claude.com/docs/en/build-with-claude/citations#custom-content-documents) |
| **citations_delta**<br>引用增量 | (Summary) In streaming, the delta type inside `content_block_delta` events that **carries one citation** to add to **the current text block's citation list**. | （概述）流式响应中 `content_block_delta` 事件里的增量类型，**携带一条引用**，加入**当前文本块的引用列表**。 | [Anthropic, n.d., "Citations", "Streaming support"](https://platform.claude.com/docs/en/build-with-claude/citations#streaming-support) |

## References

Anthropic. (n.d.). *Citations*. Claude Platform Docs. Retrieved December 6, 2026, from <https://platform.claude.com/docs/en/build-with-claude/citations>

Anthropic. (n.d.). *Claude Platform Docs*. Retrieved November 8, 2026, from <https://platform.claude.com/docs/en/home>
