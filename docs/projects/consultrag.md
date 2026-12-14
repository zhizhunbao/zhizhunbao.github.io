---
title: ConsultRAG
description: AI consulting assistant whose advisors answer from official documents with hybrid retrieval (BM25 plus vector search) and cite the page.
ms.date: '2026-12-14'
---

# ConsultRAG

AI consulting assistant whose advisors answer from official documents with hybrid retrieval (BM25 plus vector search) and cite the page.

- **Role:** Architect & Developer (Capstone, solo)
- **Organization:** Algonquin College
- **Dates:** Mar 2026 – Jun 2026
- **Stack:** Python, LlamaIndex, ChromaDB, FastAPI, MinerU, Crawl4AI, Ollama, Azure OpenAI, Next.js, Payload CMS, PostgreSQL
- **Source code:** <https://github.com/zhizhunbao/consultrag>

## Architecture

The version demonstrated on 2026-05-05 (commit `f6daec0`), drawn from its source code. Layers run left to right, one per running program: users and the admin, the web app (Next.js with Payload 3 inside it, one program), the engine (FastAPI, a second program), and one data layer split into database, storage and models. Blue arrows are a user's question, orange arrows the ETL the admin starts by hand (crawl, parse with MinerU, ingest), and green arrows the admin's settings.

![ConsultRAG architecture in layers from left to right: users and the admin; the web app, one Next.js program with Payload 3 inside it, split into its (frontend) pages (chat pages, console pages) and its (payload) part (Payload CMS); the FastAPI engine, a second program, whose answering part holds the API layer, citation query engine and hybrid retriever, and whose ETL part holds the ingestion pipeline, MinerU parser and crawler); and the data layer, split into database (PostgreSQL, ChromaDB), storage (mineru_output, raw_pdfs) and models (Ollama, Azure OpenAI). Blue: a question goes from the chat pages through the API layer, query engine and retriever to ChromaDB and the models. Orange: the console pages start the crawler, which saves PDFs from official websites to raw_pdfs, and start the ingest, where MinerU writes mineru_output and the ingestion pipeline writes the chunks to ChromaDB. Green: the console pages save advisors in Payload CMS.](media/consultrag/architecture.png)

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Users**<br>用户 | People who **pick an advisor and ask questions** in a web browser, and who can **upload their own PDFs**. | 在浏览器里**选一位顾问并提问**的人，也可以**上传自己的 PDF**。 | [`payload-v2/src/app/(frontend)/chat/page.tsx`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/src/app/%28frontend%29/chat/page.tsx) |
| **Admin**<br>管理员 | The person who **sets up advisors and their sources** in a web browser and **starts each crawl and ingest by hand**. | 在浏览器里**设置顾问及其来源**、并**手动启动每次抓取和入库**的人。 | [`payload-v2/src/app/(frontend)/engine/page.tsx`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/src/app/%28frontend%29/engine/page.tsx) |
| **Official websites**<br>官方网站 | canada.ca, provincial government and Algonquin College pages and PDFs, **the sources the crawler reads**, each read with **its own site profile**. | canada.ca、各省政府和 Algonquin 学院的网页和 PDF，是**爬虫读取的来源**，每个网站用**自己的站点配置**读取。 | [`engine_v2/crawling/sites/`](https://github.com/zhizhunbao/consultrag/tree/f6daec0/engine_v2/crawling/sites/) |
| **Local machine**<br>本机 | The computer that **ran the whole system** for the demo: **two programs** on ports 3001 and 8001, the databases, the data folders and Ollama. | 演示时**运行整个系统**的电脑：端口 3001 和 8001 上的**两个程序**，以及数据库、数据文件夹和 Ollama。 | [`.env.ngrok.example`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/.env.ngrok.example), [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **Web app: Next.js + Payload 3**<br>网页应用：Next.js 加 Payload 3 | **One program**, started with `next dev`: Payload 3 is **installed inside the Next.js app**, not run on its own, and its code is split into the route groups `(frontend)` and `(payload)`. | **一个程序**，用 `next dev` 启动：Payload 3 **装在 Next.js 应用里面**，不单独运行，代码分成 `(frontend)` 和 `(payload)` 两个路由组。 | [`payload-v2/package.json`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/package.json), [`payload-v2/src/app/`](https://github.com/zhizhunbao/consultrag/tree/f6daec0/payload-v2/src/app/) |
| **(frontend) pages**<br>（frontend）页面 | The **pages people use**, which **run in the browser**. | **人们使用的页面**，**在浏览器里运行**。 | [`payload-v2/src/app/(frontend)/`](https://github.com/zhizhunbao/consultrag/tree/f6daec0/payload-v2/src/app/%28frontend%29/) |
| **Chat pages**<br>聊天页 | The **advisor chat**, with **the PDF viewer and citations**, in English and Chinese; it calls the engine directly and saves chats in Payload. | **顾问聊天**页，带 **PDF 查看器和引用**，有英文和中文；它直接调用引擎，聊天记录存进 Payload。 | [`payload-v2/src/features/chat/ChatPage.tsx`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/src/features/chat/ChatPage.tsx) |
| **Console pages**<br>控制台页 | The admin's pages for **advisors, sources, the ingestion pipeline and evaluation**; **each crawl and each ingest** starts here. | 管理员用的页面，管**顾问、来源、入库管线和评估**；**每次抓取和每次入库**都从这里启动。 | [`payload-v2/src/app/(frontend)/engine/`](https://github.com/zhizhunbao/consultrag/tree/f6daec0/payload-v2/src/app/%28frontend%29/engine/) |
| **(payload)**<br>（payload）部分 | The routes of **the same Next.js app** that **belong to Payload**. | **同一个 Next.js 应用**里**属于 Payload 的路由**。 | [`payload-v2/src/app/(payload)/`](https://github.com/zhizhunbao/consultrag/tree/f6daec0/payload-v2/src/app/%28payload%29/) |
| **Payload CMS**<br>Payload 内容管理系统 | The **REST API, login (JWT) and admin panel** over **the records in PostgreSQL**. | **REST API、JWT 登录和管理后台**，建在 **PostgreSQL 里的记录**之上。 | [`payload-v2/src/payload.config.ts`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/src/payload.config.ts) |
| **Engine: FastAPI + LlamaIndex**<br>引擎：FastAPI 加 LlamaIndex | The **second program**: a **Python FastAPI server** on port 8001, built on LlamaIndex. | **第二个程序**：端口 8001 上的 **Python FastAPI 服务**，基于 LlamaIndex。 | [`engine_v2/api/app.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/app.py) |
| **Answering a question**<br>回答问题 | The **API layer, citation query engine and hybrid retriever**, the parts **on a user's question path**. | **API 层、带引用的问答引擎和混合检索器**，即**用户提问路径上**的部分。 | [`engine_v2/api/routes/consulting.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/routes/consulting.py) |
| **API layer**<br>API 层 | **Checks the login token** and **enforces the daily query quota**, then serves the advisor and user-document routes; reads each advisor's settings from Payload and logs usage there. | **检查登录令牌**、**执行每日查询额度**，再提供顾问和用户文档的路由；从 Payload 读取每位顾问的设置，并在那里记录用量。 | [`engine_v2/api/middleware/auth.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/middleware/auth.py), [`engine_v2/api/middleware/quota.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/middleware/quota.py) |
| **Citation query engine**<br>带引用的问答引擎 | **Reranks the retrieved chunks** with a cross-encoder (ms-marco-MiniLM-L-6-v2), labels them Source N, and **prompts one LLM**, streaming the answer back (Server-Sent Events). | 用交叉编码器（ms-marco-MiniLM-L-6-v2）**给检索到的分块重新排序**，标上 Source N，再**向一个大语言模型发提示**，把回答流式传回（Server-Sent Events）。 | [`engine_v2/query_engine/citation.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/query_engine/citation.py) |
| **Hybrid retriever**<br>混合检索器 | Runs **BM25 and vector search** (all-MiniLM-L6-v2) over the advisor's collection and the user's own collection, and **fuses the results with Reciprocal Rank Fusion**. | 在顾问的集合和用户自己的集合上同时做 **BM25 和向量检索**（all-MiniLM-L6-v2），再**用倒数排名融合合并结果**。 | [`engine_v2/retrievers/hybrid.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/retrievers/hybrid.py) |
| **Building the knowledge base (ETL)**<br>建知识库（ETL） | The **crawler, MinerU parser and ingestion pipeline**; **the admin starts each run**. | **爬虫、MinerU 解析器和入库管线**；**每次运行都由管理员启动**。 | [`engine_v2/api/routes/ingest.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/routes/ingest.py), [`engine_v2/api/routes/crawl.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/routes/crawl.py) |
| **Ingestion pipeline**<br>入库管线 | The second step of an ingest: **splits MinerU's output into chunks** that keep their page and box, **embeds them** with all-MiniLM-L6-v2 and writes them to ChromaDB; sends the chunk records to Payload. | 入库的第二步：**把 MinerU 的输出切成分块**，每块保留页码和位置框，用 all-MiniLM-L6-v2 **转成向量**后写入 ChromaDB；分块记录发给 Payload。 | [`engine_v2/ingestion/pipeline.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/ingestion/pipeline.py), [`engine_v2/readers/mineru_reader.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/readers/mineru_reader.py) |
| **MinerU parser**<br>MinerU 解析器 | The first step of an ingest: **turns each PDF** into **Markdown and layout JSON**. | 入库的第一步：**把每个 PDF** 转成 **Markdown 和版面 JSON**。 | [`engine_v2/api/routes/ingest.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/routes/ingest.py) |
| **Crawler (Crawl4AI)**<br>爬虫（Crawl4AI） | **Visits the official websites** with a profile per site and **saves the PDFs it finds**. | 按每个网站的配置**访问官方网站**，并**保存找到的 PDF**。 | [`engine_v2/crawling/web_crawler_v2.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/crawling/web_crawler_v2.py) |
| **Data layer**<br>数据层 | Everything **the two programs keep or call**, in three parts: **database, storage and models**. | **两个程序保存或调用**的一切，分三部分：**数据库、存储和模型**。 | [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **Database**<br>数据库 | **PostgreSQL** for Payload's records and **ChromaDB** for the vectors. | **PostgreSQL** 存 Payload 的记录，**ChromaDB** 存向量。 | [`payload-v2/src/payload.config.ts`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/src/payload.config.ts), [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **PostgreSQL**<br>PostgreSQL 数据库 | **Payload's database**, holding **users, advisors, chats and usage records**. | **Payload 的数据库**，存**用户、顾问、聊天和用量记录**。 | [`payload-v2/src/payload.config.ts`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/payload-v2/src/payload.config.ts) |
| **ChromaDB**<br>ChromaDB 向量数据库 | The **vector database, kept in files**, with **one collection per advisor and one per user**. | **存在文件里的向量数据库**，**每位顾问一个集合，每个用户一个集合**。 | [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **Storage**<br>存储 | The **data folders on disk**: **mineru_output and raw_pdfs**. | **磁盘上的数据文件夹**：**mineru_output 和 raw_pdfs**。 | [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **mineru_output**<br>MinerU 输出文件夹 | Folder of **MinerU's Markdown and layout JSON**, **read by the ingestion pipeline**. | 存 **MinerU 的 Markdown 和版面 JSON** 的文件夹，**由入库管线读取**。 | [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **raw_pdfs**<br>原始 PDF 文件夹 | Folder of **crawled and uploaded PDFs**, **read by the MinerU parser**. | 存**抓取和上传的 PDF** 的文件夹，**由 MinerU 解析器读取**。 | [`engine_v2/api/routes/books.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/api/routes/books.py) |
| **Models**<br>模型 | The **language models** that **the citation query engine prompts**. | **大语言模型**，也就是**带引用的问答引擎发提示的对象**。 | [`engine_v2/llms/resolver.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/llms/resolver.py) |
| **Ollama**<br>Ollama 本地模型服务 | The **local LLM server** (qwen2.5:1.5b), **used when Azure OpenAI is not configured**. | **本地大语言模型服务**（qwen2.5:1.5b），**没有配置 Azure OpenAI 时使用**。 | [`engine_v2/llms/resolver.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/llms/resolver.py), [`engine_v2/settings.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/settings.py) |
| **Azure OpenAI**<br>Azure OpenAI 云端模型 | The **cloud LLM** (gpt-4o-mini), **used by default when it is configured**. | **云端大语言模型**（gpt-4o-mini），**配置了就默认使用**。 | [`engine_v2/llms/resolver.py`](https://github.com/zhizhunbao/consultrag/blob/f6daec0/engine_v2/llms/resolver.py) |

## What it does

Pick an advisor and ask a question; the answer cites the document and page it came from, with the PDF open beside the chat. Each advisor answers from its own set of official documents (government and college websites), and a user can add PDFs of their own.

The project started as Textbook RAG, question answering over course textbooks, and became ConsultRAG by the May 2026 demo.

## How it works

- **Hybrid retrieval**: BM25 and vector search fused with Reciprocal Rank Fusion (LlamaIndex QueryFusionRetriever); each chunk is tagged with the retriever that found it
- Cross-encoder reranking, ChromaDB vector store, all-MiniLM-L6-v2 embeddings
- Runs on Azure OpenAI when it is configured, otherwise on a local LLM through Ollama
- Two programs: a Next.js web app with Payload 3 inside it, and a FastAPI engine
- 83% test coverage (v1.0 test report)
