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
- **Source code:** <https://github.com/zhizhunbao/textbook-rag>

## Architecture

The version demonstrated on 2026-05-05 (commit `f6daec0`), drawn from its source code. Layers run left to right, one per running program: users and the admin, the web app (Next.js with Payload 3 inside it, one program), the engine (FastAPI, a second program), and one data layer split into database, storage and models. Blue arrows are a user's question, orange arrows the ETL the admin starts by hand (crawl, parse with MinerU, ingest), and green arrows the admin's settings.

![ConsultRAG architecture in layers from left to right: users and the admin; the web app, one Next.js program with Payload 3 inside it, split into its (frontend) pages (chat pages, console pages) and its (payload) part (Payload CMS); the FastAPI engine, a second program, whose answering part holds the API layer, citation query engine and hybrid retriever, and whose ETL part holds the ingestion pipeline, MinerU parser and crawler); and the data layer, split into database (PostgreSQL, ChromaDB), storage (mineru_output, raw_pdfs) and models (Ollama, Azure OpenAI). Blue: a question goes from the chat pages through the API layer, query engine and retriever to ChromaDB and the models. Orange: the console pages start the crawler, which saves PDFs from official websites to raw_pdfs, and start the ingest, where MinerU writes mineru_output and the ingestion pipeline writes the chunks to ChromaDB. Green: the console pages save advisors in Payload CMS.](media/consultrag/architecture.png)

| Part | What it is | Talks to |
|---|---|---|
| **Users** | People who pick an advisor, ask questions and upload their own PDFs, in a web browser. | Chat pages |
| **Admin** | The person who sets up advisors and their sources and starts each crawl and ingest by hand, in a web browser. | Console pages |
| Official websites | canada.ca, provincial government and Algonquin College pages and PDFs, the sources the crawler reads. | Crawler |
| **Local machine** | The computer that ran the whole system for the demo: the Next.js server on port 3001, the engine on port 8001, the databases, folders and Ollama. | Users, admin, official websites, Azure OpenAI |
| **Web app: Next.js + Payload 3** | One program, started with `next dev` on port 3001: Payload 3 is installed inside the Next.js app, not run on its own. Its code is split into two route groups, `(frontend)` and `(payload)`. | Users, admin, engine, PostgreSQL |
| *(frontend) pages* | The pages people use, in the browser. | |
| Chat pages | The advisor chat, with the PDF viewer and citations, in English and Chinese. | Users, API layer, Payload CMS |
| Console pages | The admin's pages for advisors, sources, the ingestion pipeline and evaluation; each crawl and each ingest starts here. | Admin, Payload CMS, crawler, MinerU parser |
| *(payload)* | Payload's own routes in the same Next.js app. | |
| Payload CMS | The REST API, login (JWT) and admin panel over the records in PostgreSQL. | Chat pages, console pages, API layer, ingestion pipeline, PostgreSQL |
| **Engine: FastAPI + LlamaIndex** | The second program: a Python FastAPI server on port 8001, built on LlamaIndex. | Chat pages, console pages, Payload CMS, data layer |
| *Answering a question* | The API layer, citation query engine and hybrid retriever. | |
| API layer | Checks the login token, enforces the daily query quota, and serves the advisor and user-document routes; reads the advisor's settings from Payload and logs usage there. | Chat pages, Payload CMS, citation query engine |
| Citation query engine | Reranks the retrieved chunks with a cross-encoder (ms-marco-MiniLM-L-6-v2), labels them Source N, prompts the LLM and streams the answer back (Server-Sent Events). | API layer, hybrid retriever, Ollama, Azure OpenAI |
| Hybrid retriever | Turns the question into a vector with all-MiniLM-L6-v2, runs BM25 and vector search over the advisor's collection and the user's own collection and fuses the results with Reciprocal Rank Fusion. | Citation query engine, ChromaDB |
| *Building the knowledge base (ETL)* | The crawler, MinerU parser and ingestion pipeline; the admin starts each run. | |
| Ingestion pipeline | The second step of an ingest: reads MinerU's output, splits it into chunks that keep their page and box, embeds them with all-MiniLM-L6-v2 and writes them to ChromaDB; sends the chunk records to Payload. Crawled web pages come in as Markdown. | MinerU parser, mineru_output, ChromaDB, Payload CMS |
| MinerU parser | The first step of an ingest: turns each PDF into Markdown and layout JSON. | Console pages, raw_pdfs, mineru_output, ingestion pipeline |
| Crawler (Crawl4AI) | Visits the official websites with a profile per site and saves the PDFs it finds. | Console pages, official websites, raw_pdfs |
| **Data layer** | Everything the two programs keep or call: database, storage and models. | Web app, engine |
| *Database* | PostgreSQL and ChromaDB. | |
| PostgreSQL | Payload's database: users, advisors, chats, usage records. | Payload CMS |
| ChromaDB | The vector database, kept in files: one collection per advisor and one per user. | Hybrid retriever, ingestion pipeline |
| *Storage* | The data folders on disk. | |
| mineru_output | Folder of MinerU's Markdown and layout JSON. | MinerU parser, ingestion pipeline |
| raw_pdfs | Folder of crawled and uploaded PDFs. | Crawler, MinerU parser |
| *Models* | The language models the query engine prompts. | |
| Ollama | The local LLM server (qwen2.5:1.5b), used when Azure OpenAI is not configured. | Citation query engine |
| Azure OpenAI | The cloud LLM, gpt-4o-mini, used by default when it is configured. | Citation query engine |

## What it does

Pick an advisor and ask a question; the answer cites the document and page it came from, with the PDF open beside the chat. Each advisor answers from its own set of official documents (government and college websites), and a user can add PDFs of their own.

The project started as Textbook RAG, question answering over course textbooks, and became ConsultRAG by the May 2026 demo.

## How it works

- **Hybrid retrieval**: BM25 and vector search fused with Reciprocal Rank Fusion (LlamaIndex QueryFusionRetriever); each chunk is tagged with the retriever that found it
- Cross-encoder reranking, ChromaDB vector store, all-MiniLM-L6-v2 embeddings
- Runs on Azure OpenAI when it is configured, otherwise on a local LLM through Ollama
- Two programs: a Next.js web app with Payload 3 inside it, and a FastAPI engine
- 83% test coverage (v1.0 test report)
