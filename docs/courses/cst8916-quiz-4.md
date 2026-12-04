---
title: "CST8916 Quiz 4: Stream Analytics"
description: "CST8916 Quiz 4 review as one tree: the Week 11 lecture on Stream Analytics, grouped by topic, with the instructor's pictures. Local review page, not for publishing."
ms.date: 2026-12-04
---

# CST8916 Quiz 4: Stream Analytics

## Quiz Tree

<div class="kb-numbered">

### 1 Data Streaming

#### 1.1 Streaming data

**Question:** What is **streaming data**?

- Real-time applications often process streaming data
- <mark class="kb-memorize">Data **continuously generated** and transmitted in **near real-time**</mark>
- Often from various data sources
- Processed and consumed in real-time or near real-time

| Term | Meaning | 中文 |
|---|---|---|
| **streaming data** | data that keeps being generated and sent | 流数据：不断产生、不断发送的数据 |
| **continuously** | without stopping | 持续地 |
| **near real-time** | almost at once, with a very short delay | 近实时：几乎马上，延迟很短 |
| **consume** | to use | 使用 |

#### 1.2 Key concepts

**Question:** What are the **stream**, **stream source**, **stream processor** and **stream sink**?

- **Stream**
  - A river of data, continually flowing and updating
- **Stream Source**
  - The origin of the data stream
  - IoT devices, application logs, social media feeds
- **Stream Processor**
  - Processes and analyzes the **data in motion**
- **Stream Sink**
  - The **destination** where processed data is stored or visualized
  - A database or a dashboard

| Term | Meaning | 中文 |
|---|---|---|
| **stream** | a flow of data that never stops | 流：不停流动的数据 |
| **stream source** | where the data comes from | 流来源：数据从哪里来 |
| **stream processor** | the system that handles data as it flows | 流处理器：在数据流动中处理它 |
| **data in motion** | data still flowing, not yet stored | 流动中的数据：还没存下来的数据 |
| **stream sink** | where the results go | 流接收端：结果去的地方 |
| **dashboard** | a screen of live charts | 仪表板：显示实时图表的页面 |

### 2 Azure Event Hubs (recap of Week 10)

#### 2.1 Definition

**Question:** What is **Azure Event Hubs**, and where does it sit?

![Event Hubs between event sources and processing (Week 11, slide 6)](media/cst8916/w11-06.png)

- A fully managed, real-time **data ingestion** service
- Receives and processes **millions of events per second**
- For big data streaming
  - Telemetry collection
  - Log aggregation
  - Live analytics pipelines
- <mark class="kb-memorize">The **front door** for an event pipeline</mark>
- Sits between **event producers** and **event consumers**
  - Producers: sensors, apps, services
  - Consumers: analytics, storage, processing
- The picture
  - Event Sources, Ingest, Process, Model and Serve
  - Ingest through AMQP, Kafka and HTTPS, with a Schema Registry
  - Process: Azure Stream Analytics for real-time stream processing, Azure Databricks for batch analytics

| Term | Meaning | 中文 |
|---|---|---|
| **fully managed** | Azure runs the servers for you | 全托管：服务器由 Azure 管理 |
| **data ingestion** | taking data in | 数据采集：把数据接收进来 |
| **telemetry** | measurements sent from devices | 遥测数据：设备发回的测量值 |
| **log aggregation** | collecting logs in one place | 日志汇聚：把日志集中到一处 |
| **pipeline** | a chain of steps that data passes through | 管道：数据依次经过的一串步骤 |
| **event producer** | sends events | 事件生产者：发送事件的一方 |
| **event consumer** | reads events | 事件消费者：读取事件的一方 |

#### 2.2 Key features

**Question:** What are the **key features** of Azure Event Hubs?

- **Massive Throughput**
  - Millions of events per second, low latency
- **Partitioned Architecture**
  - Events spread across partitions for parallel processing
  - Each partition is an **ordered sequence** of events
- **Consumer Groups**
  - Many consumers read the same stream independently, at their own pace
- **Event Retention**
  - Configurable, **1 to 90 days**
  - Consumers can replay or catch up on missed events
- **Protocol Support**
  - AMQP, HTTPS, Apache Kafka
- **Capture**
  - Saves streaming data automatically to Azure Blob Storage or Data Lake
  - For long-term storage and batch analytics

| Term | Meaning | 中文 |
|---|---|---|
| **throughput** | how much data passes per second | 吞吐量：每秒处理的数据量 |
| **latency** | the delay before data arrives | 延迟 |
| **partition** | one ordered lane of events | 分区：一条有序的事件通道 |
| **parallel processing** | many parts handled at the same time | 并行处理：同时处理多份 |
| **consumer group** | one independent view of the stream for one app | 消费者组：给一个应用的独立读取视图 |
| **retention** | how long events are kept | 保留期：事件保存多久 |
| **replay** | read old events again | 重放：重新读取旧事件 |
| **AMQP** | Advanced Message Queuing Protocol | 高级消息队列协议 |
| **Capture** | automatic saving of the stream to storage | 捕获：自动把数据流存进存储 |

#### 2.3 When to use

**Question:** **When** do you use Azure Event Hubs?

- **IoT Telemetry Ingestion**
  - Temperature, humidity and motion data from thousands of sensors
- **Log and Metrics Aggregation**
  - Logs and performance metrics from many microservices
- **Clickstream Analytics**
  - User interactions on a website
- **Live Data Pipelines**
  - Real-time stock prices into Stream Analytics
- **Event Sourcing**
  - Every state change recorded as an immutable stream of events

| Term | Meaning | 中文 |
|---|---|---|
| **metrics** | numbers that measure performance | 指标：衡量性能的数字 |
| **clickstream** | the record of where users click | 点击流：用户点击的记录 |
| **event sourcing** | storing every change as an event | 事件溯源：把每次变化存成事件 |
| **immutable** | cannot be changed | 不可变的 |

### 3 Real-time Analytics

#### 3.1 Definition

**Question:** What is **real-time analytics**, and how is it different from **batch processing**?

- <mark class="kb-memorize">Analyzing data **as soon as it is generated**</mark>
- Also called stream analytics
- **Batch processing**: data collected first, analyzed later
- Real-time analytics: processed immediately, so businesses act on insights instantly
- Use cases
  - Dashboard updates
  - Monitoring systems
  - Trend analysis
  - Alert generation

| Term | Meaning | 中文 |
|---|---|---|
| **real-time analytics** | analysis the moment data arrives | 实时分析：数据一到就分析 |
| **batch processing** | collect first, process later in one go | 批处理：先收集，之后一次处理 |
| **insight** | something useful learned from data | 洞察：从数据中得到的有用信息 |
| **alert** | a warning sent when something happens | 告警 |

#### 3.2 From Ingestion to Intelligence

**Question:** Collecting data is not enough. What must happen to **raw events**?

- **Filtered**
  - Remove noise and irrelevant data
- **Aggregated**
  - Summarize over time windows, such as average temperature per minute
- **Enriched**
  - Join streaming data with reference data, such as device metadata
- **Transformed**
  - Reshape into the format downstream systems expect
- **Acted upon**
  - Trigger alerts, update dashboards, store results

| Term | Meaning | 中文 |
|---|---|---|
| **raw event** | an event as it arrives, not yet processed | 原始事件：刚到、还没处理的事件 |
| **filter** | keep only what matters | 过滤 |
| **noise** | data with no value | 噪声：没有价值的数据 |
| **aggregate** | summarize many events into one value | 聚合：把多条事件汇总成一个值 |
| **time window** | a period of time, such as one minute | 时间窗口：一段时间，如一分钟 |
| **enrich** | add information from another source | 丰富：从别处补充信息 |
| **metadata** | data that describes other data | 元数据：描述数据的数据 |
| **transform** | change the shape or format | 转换：改变结构或格式 |
| **downstream** | the systems that receive the data next | 下游：接着接收数据的系统 |

### 4 Azure Stream Analytics

#### 4.1 Definition

**Question:** What is **Azure Stream Analytics**, and where does it sit?

- <mark class="kb-memorize">A **fully managed, real-time analytics** service that processes streaming data **on the fly**</mark>
- A familiar **SQL-like query language** to filter, aggregate, join and transform data
- Sits between a **streaming input** and an **output**
  - Input: Event Hubs, IoT Hub
  - Output: database, dashboard, storage
- Together they make a real-time data processing pipeline

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Stream Analytics** | Azure's managed service for analyzing streams with SQL | Azure 流分析：用 SQL 分析数据流的托管服务 |
| **on the fly** | while the data is flowing | 即时：在数据流动的同时 |
| **SQL-like** | looks and works like SQL | 类 SQL 的 |
| **join** | combine two data sources on a shared field | 关联：按共同字段把两份数据合起来 |

#### 4.2 How it works

**Question:** What is the **Input, Query, Output** model?

![Ingest, Analyze, Deliver with Stream Analytics (Week 11, slide 14)](media/cst8916/w11-14.png)

- <mark class="kb-memorize">**Input → Query → Output**</mark>
- **Input**
  - Streaming data source: Event Hub, IoT Hub
  - Or reference data: Blob Storage
- **Query**
  - SQL-like transformation logic that **runs continuously**
- **Output**
  - One or more destinations for the processed results
- The picture
  - Ingest: Event Hubs, Azure Blob Storage, IoT Hub
  - Analyze: Stream Analytics, with Reference Data (SQL DB, Blob store) and Real-time scoring (Azure ML service)
  - Deliver
    - Alerts and actions: Event Hubs, Service Bus, Azure Functions
    - Dynamic Dashboarding: Power BI
    - Data Warehousing: Azure Synapse Analytics
    - Storage and Archival: SQL DB, Azure Data Lake, Cosmos DB, Blob storage

| Term | Meaning | 中文 |
|---|---|---|
| **input** | where the job reads data from | 输入：作业读取数据的来源 |
| **query** | the SQL logic the job runs | 查询：作业运行的 SQL 逻辑 |
| **output** | where the job writes results | 输出：作业写结果的地方 |
| **real-time scoring** | running an ML model on each event as it arrives | 实时评分：事件一到就用 ML 模型打分 |
| **data warehousing** | storing data for reports and analysis | 数据仓库 |
| **archival** | keeping data long term | 归档：长期保存 |

#### 4.3 Input types

**Question:** What are the **two input types**?

- **Streaming Input**
  - Data that flows continuously in real-time
  - Sources
    - Azure Event Hubs
    - Azure IoT Hub
    - Azure Blob Storage, for streaming files
- **Reference Input**
  - <mark class="kb-memorize">**Static or slowly changing** data used to **enrich** streaming data</mark>
  - Sources
    - Azure Blob Storage
    - Azure SQL Database
  - Example: a **lookup table** of device IDs to device names

| Term | Meaning | 中文 |
|---|---|---|
| **streaming input** | the live flow of events | 流输入：实时流入的事件 |
| **reference input** | a table that rarely changes, joined to the stream | 参考输入：很少变的表，和数据流关联 |
| **static** | does not change | 静态的 |
| **lookup table** | a table you look values up in, such as ID to name | 查找表：按编号查名称的表 |

#### 4.4 Key features

**Question:** What are the **key features** of Azure Stream Analytics?

- **SQL-Like Query Language**
  - Familiar SQL syntax, no new programming language
- **Windowing Functions**
  - Time-based windows to group and aggregate events
  - Tumbling, Hopping, Sliding, Session
- **Real-Time + Reference Data Joins**
  - Live data with static reference data, for enrichment and context
- **Built-In Machine Learning**
  - Azure Machine Learning models score streaming data, such as anomaly detection
- **Guaranteed Event Processing**
  - <mark class="kb-memorize">**Exactly-once** delivery and built-in **fault tolerance**</mark>
  - No events lost or duplicated
- **Auto-Scaling**
  - Handles varying data volumes without manual intervention

| Term | Meaning | 中文 |
|---|---|---|
| **windowing function** | groups events by time period | 窗口函数：按时间段给事件分组 |
| **tumbling window** | fixed periods that do not overlap | 翻滚窗口：固定长度、互不重叠 |
| **hopping window** | fixed periods that overlap | 跳跃窗口：固定长度、可以重叠 |
| **sliding window** | moves with each event | 滑动窗口：随事件移动 |
| **session window** | groups events that arrive close together | 会话窗口：把挨得近的事件归为一组 |
| **anomaly detection** | finding unusual values | 异常检测：找出不正常的值 |
| **exactly-once** | each event processed one time, no more, no less | 恰好一次：每个事件只处理一次 |
| **fault tolerance** | keeps working when something fails | 容错 |
| **auto-scaling** | adds or removes capacity by itself | 自动扩缩 |

#### 4.5 When to use

**Question:** **When** do you use Azure Stream Analytics?

- **Real-Time Dashboards**
  - IoT sensor data aggregated every 30 seconds, pushed to a Power BI dashboard
- **Anomaly Detection**
  - Unusual temperature spikes in a manufacturing plant trigger alerts
- **Fraud Detection**
  - Financial transactions flagged as suspicious in real-time
- **Geospatial Analytics**
  - Fleet vehicle locations and their proximity to geofences
- **Log Monitoring**
  - Application logs filtered and aggregated to surface errors and performance issues

| Term | Meaning | 中文 |
|---|---|---|
| **Power BI** | Microsoft's dashboard and report tool | 微软的仪表板和报表工具 |
| **spike** | a sudden jump in a value | 突增：数值突然升高 |
| **fraud detection** | finding cheating transactions | 欺诈检测 |
| **geospatial** | about locations on a map | 地理空间的 |
| **geofence** | a virtual border around a place on a map | 地理围栏：地图上一块区域的虚拟边界 |

#### 4.6 Example pipeline

**Question:** How do the services connect in the **example** of real-time streaming and analytics?

![Machine temperature data through Event Hubs and Stream Analytics to Power BI (Week 11, slide 17)](media/cst8916/w11-17.png)

- Streaming Machine Temperature Data
  - Sends `{ "temp": "21.25" }` every second
- Azure Event Hubs
- Stream Analytics
- Power BI

### 5 Stream Analytics Query Language (SAQL)

#### 5.1 Basic syntax

**Question:** What is **SAQL**, and what is its basic syntax?

- <mark class="kb-memorize">A **SQL-like** language designed for **querying data streams**</mark>
- If you know SQL, you already know most of SAQL
- Basic syntax
  - `SELECT column1, column2, ...`
  - `FROM InputName`
  - `WHERE condition`

| Term | Meaning | 中文 |
|---|---|---|
| **SAQL** | Stream Analytics Query Language | 流分析查询语言 |
| **InputName** | the name of the job's input, not a table | 作业输入的名字，不是表名 |

#### 5.2 SAQL vs regular SQL

**Question:** What are the **key differences** between SAQL and regular SQL?

- **Data source**
  - SQL: database tables
  - SAQL: streaming inputs
- **Execution**
  - SQL: runs once, returns results
  - SAQL: <mark class="kb-memorize">**runs continuously**</mark>
- **Time**
  - SQL: optional
  - SAQL: central concept, every event has a **timestamp**
- **Windows**
  - SQL: not built-in
  - SAQL: built-in windowing functions
- **Result**
  - SQL: static result set
  - SAQL: continuous output stream

| Term | Meaning | 中文 |
|---|---|---|
| **execution** | running the query | 执行 |
| **timestamp** | the time an event happened | 时间戳 |
| **result set** | the rows a query returns | 结果集 |

### 6 Choosing a Service

#### 6.1 Stream Analytics vs Azure Functions vs Azure Databricks

**Question:** How does Stream Analytics compare with **Azure Functions** and **Azure Databricks**?

- **Stream Analytics**
  - Stream processing
  - SQL-like (SAQL)
  - Continuous real-time queries
  - **Sub-second** latency
  - Low complexity, fully managed
- **Azure Functions**
  - Event-driven compute
  - Code: C#, Python, JS
  - Reacting to **individual events**
  - Seconds
  - Medium complexity, fully managed
- **Azure Databricks**
  - Big data analytics
  - Spark SQL, Python, Scala
  - Complex analytics, **ML on streams**
  - Seconds to minutes
  - High complexity, managed Spark clusters
- <mark class="kb-memorize">Rule of thumb: logic expressible in **SQL** → Stream Analytics; **custom code** or complex logic → Azure Functions or Databricks</mark>

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Functions** | runs small pieces of code when an event happens | Azure 函数：事件发生时运行一小段代码 |
| **event-driven** | runs when something happens | 事件驱动 |
| **sub-second** | less than one second | 亚秒级：不到一秒 |
| **rule of thumb** | a simple practical rule | 经验法则 |

#### 6.2 Azure Databricks

**Question:** What is **Azure Databricks**?

- <mark class="kb-memorize">A **managed Apache Spark** platform for big data analytics and machine learning</mark>
- Apache Spark
  - Open-source, **distributed** processing engine for large-scale data
  - Processes data across a cluster of machines in parallel
  - Batch processing, stream processing, machine learning, graph analytics
- Databricks: managed, cloud-optimized Spark, no manual cluster setup
- Key capabilities
  - **Structured Streaming**: the same DataFrame and SQL API as batch
  - **Delta Lake**: reliable data lake storage
  - **MLflow**: track, train and deploy ML models
  - **Collaborative Notebooks**: Python, SQL, Scala and R

| Term | Meaning | 中文 |
|---|---|---|
| **Apache Spark** | open-source engine that processes data on many machines | 开源的分布式数据处理引擎 |
| **distributed** | spread across many machines | 分布式的 |
| **cluster** | a group of machines working together | 集群 |
| **Structured Streaming** | Spark's stream processing with the batch API | Spark 的流处理，用法和批处理相同 |
| **Delta Lake** | reliable storage layer for a data lake | 数据湖的可靠存储层 |
| **MLflow** | tool to track, train and deploy ML models | 管理机器学习模型的工具 |
| **notebook** | a page mixing code, results and notes | 笔记本：代码、结果和说明在同一页 |

#### 6.3 Databricks vs Stream Analytics

**Question:** How do **Databricks** and **Stream Analytics** differ?

- **Learning curve**
  - Stream Analytics: low, SQL-like
  - Databricks: higher, Spark, Python or Scala
- **Stream + Batch**
  - Stream Analytics: stream only
  - Databricks: <mark class="kb-memorize">both in **one platform**</mark>
- **Machine Learning**
  - Stream Analytics: not fully supported
  - Databricks: built-in, MLflow and Spark ML
- **Data volume**
  - Stream Analytics: moderate streaming workloads
  - Databricks: massive, **petabyte** scale
- **Custom logic**
  - Stream Analytics: limited to SAQL
  - Databricks: full programming languages
- **Cost model**
  - Stream Analytics: per **Streaming Unit** per hour
  - Databricks: per cluster per hour (**DBUs**)

| Term | Meaning | 中文 |
|---|---|---|
| **learning curve** | how hard it is to learn | 学习曲线：学起来的难度 |
| **petabyte** | one million gigabytes | 拍字节：一百万 GB |
| **DBU** | Databricks Unit, the billing unit of Databricks | Databricks 单位：Databricks 的计费单位 |

#### 6.4 When to use Databricks

**Question:** **When** do you use Azure Databricks?

- **Advanced stream processing**
  - Complex event processing with custom Python or Scala logic
- **Unified batch + stream**
  - One pipeline for historical and live data
- **Machine learning on streams**
  - Real-time fraud scoring with a trained ML model
- **Data lake analytics**
  - Petabytes of data in Delta Lake
- **ETL at scale**
  - Ingest, clean and transform data from dozens of sources

| Term | Meaning | 中文 |
|---|---|---|
| **unified** | one system for both | 统一的 |
| **historical data** | old data already stored | 历史数据 |
| **ETL** | Extract, Transform, Load | 抽取、转换、加载 |

#### 6.5 Scenarios

**Question:** Which service fits each **scenario**, and why?

- **Scenario 1: Smart Building Temperature Monitoring → Stream Analytics**
  - 500 sensors in 10 office buildings
  - Live dashboard, alert when a room exceeds 28°C
  - Why
    - Simple logic: filter temperature > 28, average per room per minute
    - A few lines of SQL, no custom code
    - Low cost, a few Streaming Units
    - The team has no Spark or Python expertise
- **Scenario 2: E-commerce Fraud Detection → Azure Databricks**
  - 50,000 transactions per minute, each scored by an ML model
  - Why
    - Needs a trained ML model; Stream Analytics cannot run **ML inference**
    - Joins millions of past purchases in Delta Lake
    - Custom Python for device fingerprinting and geo-distance
    - Same platform retrains the model nightly on batch data
    - The data science team already works in Python notebooks

| Term | Meaning | 中文 |
|---|---|---|
| **ML inference** | using a trained model to make a prediction | 机器学习推理：用训练好的模型做预测 |
| **device fingerprinting** | identifying a device by its traits | 设备指纹：按特征识别设备 |
| **retrain** | train the model again on new data | 重新训练 |

### 7 Pricing and Setup

#### 7.1 Pricing

**Question:** How is Azure Stream Analytics **priced**?

- <mark class="kb-memorize">**Streaming Units (SUs)**: the compute and memory allocated to the job</mark>
- Pay **per SU per hour** while the job runs
- Start small, scale up from monitoring metrics
- **Serverless option**: auto-scales, charges **per event processed**
- Sizing
  - 1 to 3 SUs: simple filtering and pass-through queries
  - 6 to 12 SUs: moderate aggregation with multiple inputs and outputs
  - 12+ SUs: complex queries with multiple JOINs, large reference data

| Term | Meaning | 中文 |
|---|---|---|
| **Streaming Unit** | the compute and memory given to a job | 流单元：分给作业的计算和内存 |
| **serverless** | no capacity to choose; pay for what you use | 无服务器：不用选容量，按用量付费 |
| **pass-through** | data passed on unchanged | 直通：数据原样传过去 |

#### 7.2 Creating a job

**Question:** What are the **steps** to create a Stream Analytics job in the Azure portal?

- **Create the job**
  - Create a resource → Stream Analytics Job
- **Configure input**
  - Event Hub or IoT Hub
- **Write the query**
  - SAQL in the built-in query editor
- **Configure output**
  - Power BI, Blob Storage, SQL Database
- **Start the job**
  - Runs continuously, processing events as they arrive

| Term | Meaning | 中文 |
|---|---|---|
| **job** | one running Stream Analytics pipeline | 作业：一个运行中的流分析管道 |
| **query editor** | where you write the query in the portal | 查询编辑器 |

</div>
