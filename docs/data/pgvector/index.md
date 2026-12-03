---
title: "pgvector"
description: "pgvector, the open-source vector similarity search extension for Postgres, from its official README: 16 sections that hold terms; 25 terms."
ms.date: 2026-12-02
---

# pgvector

Official source: [pgvector](https://github.com/pgvector/pgvector), the project's README.

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **pgvector**<br>pgvector | "Open-source **vector similarity search** for Postgres Store your vectors **with the rest of your data**." | 面向 Postgres 的开源**向量相似度搜索**，把向量**和其余数据存在一起**。 | [pgvector, 2026, README, para. 1](https://github.com/pgvector/pgvector) |
| **1. Querying**<br>查询 | (context) "For **cosine similarity**, use **1 - cosine distance**" | （语境）要得到**余弦相似度**，用 **1 - 余弦距离** | [pgvector, 2026, "Querying"](https://github.com/pgvector/pgvector#querying) |
| **2. Indexing**<br>索引 | (context) "Unlike typical indexes, you will see **different results for queries** after **adding an approximate index**." | （语境）与一般索引不同，**查询结果会不一样**，在**加了近似索引**之后。 | [pgvector, 2026, "Indexing"](https://github.com/pgvector/pgvector#indexing) |
| **2.1 Exact nearest neighbor search**<br>精确最近邻搜索 | "By default, pgvector performs **exact nearest neighbor search**, which provides **perfect recall**." | pgvector 默认执行**精确最近邻搜索**，召回率是**百分之百**。 | [pgvector, 2026, "Indexing"](https://github.com/pgvector/pgvector#indexing) |
| **2.2 Approximate nearest neighbor search**<br>近似最近邻搜索 | "You can **add an index to use approximate nearest neighbor search**, which **trades some recall for speed**." | 你可以**加一个索引来使用近似最近邻搜索**，它**用一部分召回率换速度**。 | [pgvector, 2026, "Indexing"](https://github.com/pgvector/pgvector#indexing) |
| **3. HNSW**<br>HNSW | "An HNSW index creates a **multilayer graph**. It has **better query performance than IVFFlat** (in terms of speed-recall tradeoff), but has slower build times and uses more memory." | HNSW 索引会建立一张**多层图**。它的**查询性能优于 IVFFlat**（就速度与召回率的取舍而言），但建索引更慢，占用内存更多。 | [pgvector, 2026, "HNSW"](https://github.com/pgvector/pgvector#hnsw) |
| **3.1 m**<br>m | "`m` - the **max number of connections** per **layer** (16 by default)" | `m`：**最大连接数**，按每**一层**算（默认 16） | [pgvector, 2026, "HNSW"](https://github.com/pgvector/pgvector#index-options) |
| **3.2 ef_construction**<br>ef_construction | "`ef_construction` - the **size of the dynamic candidate list** for **constructing the graph** (64 by default)" | `ef_construction`：**动态候选列表的大小**，用于**建图**（默认 64） | [pgvector, 2026, "HNSW"](https://github.com/pgvector/pgvector#index-options) |
| **4. IVFFlat**<br>IVFFlat | "An IVFFlat index **divides vectors into lists**, and then **searches a subset of those lists** that are closest to the query vector." | IVFFlat 索引**把向量分成若干列表**，然后**只搜索其中一部分列表**，即离查询向量最近的那些。 | [pgvector, 2026, "IVFFlat"](https://github.com/pgvector/pgvector#ivfflat) |
| **5. Filtering**<br>过滤 | (context) "A good place to start is **creating an index on the filter column**. This can provide **fast, exact nearest neighbor search** in many cases." | （语境）一个好的起点是**在过滤列上建索引**。很多情况下，这能提供**快速且精确的最近邻搜索**。 | [pgvector, 2026, "Filtering"](https://github.com/pgvector/pgvector#filtering) |
| **6. Multitenancy**<br>多租户 | (context) "For **tenant isolation**, use **list partitioning** or separate tables." | （语境）要做**租户隔离**，使用**列表分区**或单独的表。 | [pgvector, 2026, "Multitenancy"](https://github.com/pgvector/pgvector#multitenancy) |
| **7. Iterative Index Scans**<br>迭代索引扫描 | "Starting with 0.8.0, you can enable iterative index scans, which will **automatically scan more of the index** until **enough results are found** (or it reaches `hnsw.max_scan_tuples` or `ivfflat.max_probes`)." | 从 0.8.0 起可以启用迭代索引扫描，它会**自动扫描更多索引**，直到**找到足够的结果**（或达到 `hnsw.max_scan_tuples` 或 `ivfflat.max_probes`）。 | [pgvector, 2026, "Iterative Index Scans"](https://github.com/pgvector/pgvector#iterative-index-scans) |
| **8. Half-Precision Vectors**<br>半精度向量 | "Use the **`halfvec` type** to **store half-precision vectors**" | 使用 **`halfvec` 类型**来**存储半精度向量** | [pgvector, 2026, "Half-Precision Vectors"](https://github.com/pgvector/pgvector#half-precision-vectors) |
| **9. Half-Precision Indexing**<br>半精度索引 | "Index vectors at **half precision** for **smaller indexes**" | 以**半精度**为向量建索引，得到**更小的索引** | [pgvector, 2026, "Half-Precision Indexing"](https://github.com/pgvector/pgvector#half-precision-indexing) |
| **10. Binary Vectors**<br>二进制向量 | "Use the **`bit` type** to **store binary vectors**" | 使用 **`bit` 类型**来**存储二进制向量** | [pgvector, 2026, "Binary Vectors"](https://github.com/pgvector/pgvector#binary-vectors) |
| **11. Binary Quantization**<br>二进制量化 | "Use **expression indexing** for **binary quantization**" | 用**表达式索引**做**二进制量化** | [pgvector, 2026, "Binary Quantization"](https://github.com/pgvector/pgvector#binary-quantization) |
| **12. Sparse Vectors**<br>稀疏向量 | "Use the **`sparsevec` type** to **store sparse vectors**" | 使用 **`sparsevec` 类型**来**存储稀疏向量** | [pgvector, 2026, "Sparse Vectors"](https://github.com/pgvector/pgvector#sparse-vectors) |
| **13. Hybrid Search**<br>混合搜索 | "Use together with **Postgres full-text search** for **hybrid search**." | 与 **Postgres 全文搜索**一起使用，实现**混合搜索**。 | [pgvector, 2026, "Hybrid Search"](https://github.com/pgvector/pgvector#hybrid-search) |
| **14. Indexing Subvectors**<br>子向量索引 | "Use **expression indexing** to **index subvectors**" | 用**表达式索引**来**为子向量建索引** | [pgvector, 2026, "Indexing Subvectors"](https://github.com/pgvector/pgvector#indexing-subvectors) |
| **15. Monitoring**<br>监控 | (context) "**Monitor recall** by **comparing results from approximate search with exact search**." | （语境）**监控召回率**，做法是**把近似搜索的结果与精确搜索比较**。 | [pgvector, 2026, "Monitoring"](https://github.com/pgvector/pgvector#monitoring) |
| **16. Reference**<br>参考 | (No definition) | （无定义） | [pgvector, 2026, "Reference"](https://github.com/pgvector/pgvector#reference) |
| **16.1 Vector Type**<br>vector 类型 | "Each vector takes **`4 * dimensions + 8` bytes** of storage. Each element is a **single-precision floating-point number** (like the `real` type in Postgres), and all elements must be finite (no `NaN`, `Infinity` or `-Infinity`)." | 每个向量占 **`4 * dimensions + 8` 字节**。每个元素是一个**单精度浮点数**（类似 Postgres 的 `real` 类型），且所有元素必须是有限值（不能是 `NaN`、`Infinity` 或 `-Infinity`）。 | [pgvector, 2026, "Reference"](https://github.com/pgvector/pgvector#vector-type) |
| **16.2 Halfvec Type**<br>halfvec 类型 | "Each half vector takes **`2 * dimensions + 8` bytes** of storage. Each element is a **half-precision floating-point number**, and all elements must be finite (no `NaN`, `Infinity` or `-Infinity`)." | 每个半精度向量占 **`2 * dimensions + 8` 字节**。每个元素是一个**半精度浮点数**，且所有元素必须是有限值（不能是 `NaN`、`Infinity` 或 `-Infinity`）。 | [pgvector, 2026, "Reference"](https://github.com/pgvector/pgvector#halfvec-type) |
| **16.3 Bit Type**<br>bit 类型 | "Each **bit vector** takes **`dimensions / 8 + 8` bytes** of storage." | 每个**位向量**占 **`dimensions / 8 + 8` 字节**。 | [pgvector, 2026, "Reference"](https://github.com/pgvector/pgvector#bit-type) |
| **16.4 Sparsevec Type**<br>sparsevec 类型 | "Each **sparse vector** takes **`8 * non-zero elements + 16` bytes** of storage." | 每个**稀疏向量**占 **`8 * non-zero elements + 16` 字节**。 | [pgvector, 2026, "Reference"](https://github.com/pgvector/pgvector#sparsevec-type) |

Copyright: Portions Copyright (c) 1996-2026, PostgreSQL Global Development Group. Portions Copyright (c) 1994, The Regents of the University of California. Used under the PostgreSQL License.

## References

pgvector. (2026). *pgvector* (Version 0.8.7) [Computer software]. GitHub. Retrieved December 2, 2026, from <https://github.com/pgvector/pgvector>
