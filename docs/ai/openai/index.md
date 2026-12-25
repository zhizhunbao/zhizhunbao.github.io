---
title: OpenAI
description: "OpenAI API documentation, skeleton: the eight top sections of its own navigation; image generation filled in (GPT-Image-2.6 Flare, image pricing, the cost calculator, text-rendering limits)."
ms.date: 2026-12-17
---

# OpenAI

Skeleton, following the top navigation of the OpenAI API documentation (eight sections, fetched 2026-12-17). Only the image-generation rows are filled in so far; the rest wait for the pages under them.

| Item | Value |
|---|---|
| Official source | [OpenAI API documentation](https://developers.openai.com/api/docs) |
| Publisher | OpenAI |

## Glossary

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Overview**<br>概览 | "**Get started** with the OpenAI API" | **开始使用** OpenAI API | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/docs) |
| 2 | **Models**<br>模型 | "**Explore models** and compare capabilities" | **浏览模型**并比较能力 | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/docs/models) |
| 3 | **Agents**<br>智能体 | "Build **persistent agents** on hosted infrastructure" | 在托管基础设施上构建**持久运行的智能体** | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/docs/guides/agents) |
| 4 | **Tools**<br>工具 | "**Connect models** to tools and data" | 把**模型连接**到工具和数据 | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/docs/guides/tools) |
| 5 | **Audio & voice**<br>音频与语音 | "Build **speech and realtime voice** experiences" | 构建**语音和实时语音**体验 | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/docs/guides/audio) |
| 6 | **Production**<br>生产 | "**Deploy and scale** your API integrations" | **部署并扩展**你的 API 集成 | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/docs/guides/production-best-practices) |
| 7 | **Training**<br>培训 | "Build practical skills with **guided API training**" | 通过**带引导的 API 培训**掌握实用技能 | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/training) |
| 8 | **API reference**<br>API 参考 | "Explore **endpoints, parameters, and responses**" | 浏览**端点、参数和响应** | [OpenAI, n.d.-a, top navigation](https://developers.openai.com/api/reference/overview) |

## 1. Overview: Images

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1.1 | **Image generation**<br>图像生成 | "The API lets you **generate and edit images from text prompts**" | 这个 API 让你**根据文字提示生成和编辑图像** | [OpenAI, n.d.-b, "Overview"](https://developers.openai.com/api/docs/guides/image-generation#overview) |
| 1.1.1 | **GPT-Image-2.6**<br>GPT-Image-2.6 | "GPT-Image-2.6 includes Sunburst **for detailed visual work** and Flare **for fast iteration**." | GPT-Image-2.6 包括用于**精细视觉工作**的 Sunburst 和用于**快速迭代**的 Flare。 | [OpenAI, n.d.-b, "GPT-Image-2.6"](https://developers.openai.com/api/docs/guides/image-generation#gpt-image-26) |
| 1.1.2 | **Size and quality options**<br>尺寸与质量选项 | "Width and height must be **multiples of 16**, the aspect ratio must be **between 1:3 and 3:1**, and neither edge may **exceed 3840 pixels**." | 宽和高必须是 **16 的倍数**，宽高比必须**在 1:3 到 3:1 之间**，任何一边都不能**超过 3840 像素**。 | [OpenAI, n.d.-b, "Size and quality options"](https://developers.openai.com/api/docs/guides/image-generation#size-and-quality-options) |
| 1.1.2.1 | **Quality**<br>质量 | "**Quality**: **Rendering quality** (for example, `low`, `medium`, `high`)" | **质量**：**渲染质量**（例如 `low`、`medium`、`high`）。 | [OpenAI, n.d.-b, "Customize Image Output"](https://developers.openai.com/api/docs/guides/image-generation#customize-image-output) |
| 1.1.2.2 | **Quality options**<br>质量档位 | "Sunburst and Flare in GPT-Image-2.6 and GPT-Image-2.5 support `xhigh` and `max` quality settings and **default to `auto`**." | GPT-Image-2.6 与 GPT-Image-2.5 的 Sunburst 和 Flare 支持 `xhigh` 和 `max` 质量设置，**默认是 `auto`**。 | [OpenAI, n.d.-b, "Size and quality options"](https://developers.openai.com/api/docs/guides/image-generation#size-and-quality-options) |
| 1.1.2.3 | **Low quality for drafts**<br>草稿用低质量 | "Use `quality: \"low\"` **for quick drafts**. For final assets, **compare higher quality settings** to find the right balance of detail, latency, and cost." | **快速出草稿**用 `quality: "low"`。定稿素材要**比较更高的质量档**，在细节、延迟和成本之间找平衡。 | [OpenAI, n.d.-b, "Size and quality options"](https://developers.openai.com/api/docs/guides/image-generation#size-and-quality-options) |
| 1.1.3 | **Text Rendering (limitation)**<br>文字渲染（局限） | "Although significantly improved, the model can still **struggle with precise text placement and clarity**." | 虽然已大幅改进，模型仍可能**难以把文字放准、写清楚**。 | [OpenAI, n.d.-b, "Limitations"](https://developers.openai.com/api/docs/guides/image-generation#limitations) |
| 1.1.4 | **Calculating costs**<br>成本计算 | "Select a model, quality, and size to **estimate output tokens and image output cost**." | 选择模型、质量和尺寸，**估算输出 token 和图像输出成本**。 | [OpenAI, n.d.-b, "Calculating costs"](https://developers.openai.com/api/docs/guides/image-generation#calculating-costs) |
| 1.2 | **Image prompting**<br>图像提示 | "Start with the image you need, then describe **the subject, composition, style, and constraints**." | 从你需要的图像出发，再描述**主体、构图、风格和约束**。 | [OpenAI, n.d.-c, "Overview"](https://developers.openai.com/api/docs/guides/image-prompting#overview) |
| 1.2.1 | **Define the result**<br>定义结果 | "**Define the result.** Name the **subject and intended use**, such as a product photograph, advertisement, or diagram. Specify the **composition, aspect ratio, and important placement constraints**. For complex requests, organize the prompt as **scene, subject, details, and constraints, using labeled sections**." | **定义结果。**写明**主体和用途**，如产品照、广告或图表；写明**构图、宽高比和重要的摆放约束**。复杂的要求按**场景、主体、细节、约束分段，每段加标签**来组织。 | [OpenAI, n.d.-c, "Prompting fundamentals"](https://developers.openai.com/api/docs/guides/image-prompting#prompting-fundamentals) |
| 1.2.2 | **Maintainable format**<br>好维护的写法 | "Choose the format that makes the requirements **easiest to read and update** rather than relying on special syntax." | 选**最容易读、最容易改**的写法，不靠特殊语法。 | [OpenAI, n.d.-c, "Prompting fundamentals"](https://developers.openai.com/api/docs/guides/image-prompting#prompting-fundamentals) |
| 1.2.3 | **Describe visible details**<br>写看得见的细节 | "Name **materials, lighting, colors, and the visual medium**. Request **“photorealistic” or “real photograph”** explicitly when that is the goal, and describe framing and texture." | 写出**材质、光线、颜色和画面媒介**；要真实照片时明说 **“photorealistic” 或 “real photograph”**，并写取景和质感。 | [OpenAI, n.d.-c, "Prompting fundamentals"](https://developers.openai.com/api/docs/guides/image-prompting#prompting-fundamentals) |
| 1.2.4 | **Specify people and actions**<br>写清人物与动作 | "Describe **body framing, relative scale, gaze, and interaction with objects**." | 写清**人物取景、相对大小、视线和与物件的互动**。 | [OpenAI, n.d.-c, "Prompting fundamentals"](https://developers.openai.com/api/docs/guides/image-prompting#prompting-fundamentals) |
| 1.2.5 | **State exclusions**<br>写明不要什么 | "State exclusions such as **unwanted text, logos, or watermarks**." | 写明要排除的东西，如**不要的文字、标志或水印**。 | [OpenAI, n.d.-c, "Prompting fundamentals"](https://developers.openai.com/api/docs/guides/image-prompting#prompting-fundamentals) |
| 1.2.6 | **Iterate deliberately**<br>有节制地迭代 | "Refine **one thing at a time** and inspect the result." | **一次只改一处**，看过结果再改。 | [OpenAI, n.d.-c, "Overview"](https://developers.openai.com/api/docs/guides/image-prompting#overview) |
| 1.2.7 | **Control style and lighting**<br>控制风格与光线 | "Describe a photograph through its **subject, framing, light, and texture**." | 用**主体、取景、光线和质感**来描述一张照片。 | [OpenAI, n.d.-c, "Control style and lighting"](https://developers.openai.com/api/docs/guides/image-prompting#control-style-and-lighting) |
| 1.2.8 | **Check the result**<br>检查结果 | "Before you use an image, **check it against your requirements**." | 用图之前，**对着要求检查一遍**。 | [OpenAI, n.d.-c, "Check the result"](https://developers.openai.com/api/docs/guides/image-prompting#check-the-result) |
| 1.2.9 | **Keep a character consistent**<br>保持人物一致 | "For a book with multiple illustrations, create a reusable character reference to help **preserve appearance across scenes, poses, and pages**. **Change the environment and story while repeating the character’s defining details**." | 一本书有多张插图时，做一份可重复用的人物设定，帮助**在不同场景、姿势和页面之间保持外观**。**换环境和情节，同时重复人物的标志性细节**。 | [OpenAI, n.d.-c, "Keep a character consistent"](https://developers.openai.com/api/docs/guides/image-prompting#keep-a-character-consistent) |

Calculator output for GPT-Image-2.6 (Sunburst and Flare), read 2026-12-17 by setting the calculator by hand; "Per image at 30 USD per million image output tokens. Excludes text and image input tokens and streaming partial images." ([OpenAI, n.d.-b, "Calculating costs"](https://developers.openai.com/api/docs/guides/image-generation#calculating-costs)):

| Size | low | medium | high |
|---|---|---|---|
| 1024x1024 | 824 tokens, $0.02472 | 1,449 tokens, $0.04347 | 1,756 tokens, $0.05268 |
| 1024x1536 | 664 tokens, $0.01992 | 1,132 tokens, $0.03396 | 1,372 tokens, $0.04116 |
| 1152x1536 | 761 tokens, $0.02283 | 1,347 tokens, $0.04041 | 1,629 tokens, $0.04887 |

## 2. Models

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 2.1 | **Pricing**<br>价格 | GPT-Image-2.6 Flare, Standard, per 1M tokens: Image input **$8.00**, output **$30.00**, cached input $2.00; Text input **$5.00**, cached input $1.25. Batch: Image $4.00, $15.00, $1.00; Text $2.50, $0.625. | GPT-Image-2.6 Flare 标准档每百万 token：图像输入 **8 美元**、输出 **30 美元**、缓存输入 2 美元；文字输入 **5 美元**、缓存输入 1.25 美元。批处理档：图像 4、15、1 美元；文字 2.5、0.625 美元。 | [OpenAI, n.d.-d, "Image generation"](https://developers.openai.com/api/docs/pricing#image-generation) |
| 2.2 | **gpt-image-2.6-flare**<br>GPT-Image-2.6 Flare | "GPT-Image-2.6 Flare **generates and edits images** from text and image inputs." | GPT-Image-2.6 Flare 根据文字和图像输入**生成和编辑图像**。 | [OpenAI, n.d.-e](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare) |

## References

OpenAI. (n.d.-a). *OpenAI API documentation*. Retrieved December 17, 2026, from <https://developers.openai.com/api/docs>

OpenAI. (n.d.-b). *Image generation*. OpenAI API documentation. Retrieved December 17, 2026, from <https://developers.openai.com/api/docs/guides/image-generation>

OpenAI. (n.d.-c). *Image prompting*. OpenAI API documentation. Retrieved December 17, 2026, from <https://developers.openai.com/api/docs/guides/image-prompting>

OpenAI. (n.d.-d). *Pricing*. OpenAI API documentation. Retrieved December 17, 2026, from <https://developers.openai.com/api/docs/pricing>

OpenAI. (n.d.-e). *GPT-Image-2.6 Flare*. OpenAI API documentation. Retrieved December 17, 2026, from <https://developers.openai.com/api/docs/models/gpt-image-2.6-flare>
