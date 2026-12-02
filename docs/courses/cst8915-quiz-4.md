---
title: "CST8915 Quiz 4: Backing Services"
description: "CST8915 Quiz 4 review as one tree: the two Backing Services lectures (10 and 11) and Lab 8, grouped by topic, with the instructor's pictures. Local review page, not for publishing."
ms.date: 2026-12-02
---

# CST8915 Quiz 4: Backing Services

## Quiz Tree

<div class="kb-numbered kb-keys">

### 1 What Backing Services Are

#### 1.1 The pillars of cloud native

**Question:** What are the **five pillars** of cloud native?

![The pillars of cloud native, with Backing Services marked (Lecture 10, slide 3)](media/cst8915/w10-03.png)

- Cloud infrastructure, under the cloud native app
- Five pillars
  - Microservices
  - Modern design
  - Containers
  - **Backing services**
  - Automation

| Term | Meaning | 中文 |
|---|---|---|
| **cloud native** | designed to run in the cloud | 云原生：为在云上运行而设计 |
| **microservices** | small independent services that make up an app | 微服务：组成应用的多个独立小服务 |
| **container** | a package with the app and all it needs to run | 容器：把应用和运行所需打包在一起 |

#### 1.2 Definition

**Question:** What is a **backing service**, and which ones are common?

![Common backing services (Lecture 10, slide 4)](media/cst8915/w10-04.png)

- <mark class="kb-memorize">Any service the app **consumes over the network** as part of its normal operation</mark>
- **Externalized** services that offload specific functionalities
- Examples
  - Databases, or datastores
  - Messaging systems, such as message queues
  - Caching systems
  - Blob storage
  - Authentication and authorization services
  - Logging and monitoring tools
- Common backing services, as in the picture
  - Monitoring
  - Storage services
  - Streaming services
  - Document databases
  - Relational databases
  - Message brokers
  - Distributed caching
  - Analytics
  - Security services

| Term | Meaning | 中文 |
|---|---|---|
| **backing service** | any service the app uses over the network as part of its normal operation | 支撑服务：应用在正常运行中通过网络使用的服务 |
| **consume** | to use | 使用 |
| **externalized** | moved outside the app | 外部化的：放到应用之外 |
| **offload** | to hand work over to something else | 把工作交出去 |
| **datastore** | any place that keeps data, such as a database | 数据存储：存放数据的地方，如数据库 |
| **cache** | fast storage for data used often | 缓存：存放常用数据，读取快 |
| **streaming** | data that keeps flowing in, handled as it arrives | 流：数据不断进来，边到边处理 |
| **document database** | a database that stores documents, not table rows | 文档数据库：存文档，不存表里的行 |
| **message broker** | receives messages and passes them on | 消息代理：接收并转发消息 |

#### 1.3 Why use them

**Question:** **Why** use backing services?

- **Scalability**
  - Services scale independently to handle varying workloads
- **Resilience**
  - Offloading functions makes the system more resilient to component failures
- **Ease of maintenance**
  - Simpler codebase by separating concerns
- **Flexibility**
  - Switch providers or technologies without major rework

| Term | Meaning | 中文 |
|---|---|---|
| **scalability** | can grow or shrink with the load | 可扩展性：能随负载变大变小 |
| **workload** | the amount of work a system has to do | 负载：系统要处理的工作量 |
| **resilience** | keeps working when a part fails | 韧性：某个部分坏了还能继续工作 |
| **ease of maintenance** | easy to look after and update | 易于维护 |
| **separating concerns** | each part does one job | 分离关注点：每部分只管一件事 |
| **flexibility** | easy to change | 灵活性：容易更换 |
| **rework** | changing work already done | 返工、重新修改 |

#### 1.4 Factor 4 of the Twelve-Factor App

**Question:** What does **Factor 4** of the Twelve-Factor App say about backing services?

![Attached resources, each reached by a URL (Lecture 10, slide 8)](media/cst8915/w10-08.png)

- <mark class="kb-memorize">Treat backing services as **attached resources**</mark>
- Exposed via an **addressable URL**
- **Decoupled** from the application, so **interchangeable**
- The code makes **no distinction** between local and third-party services
- URL and credentials are **stored in the config**
- The picture: one production deploy, four attached resources
  - MySQL, `mysql://auth@host/db`
  - Outbound email service, `smtp://auth@host/`
  - Amazon S3, `https://auth@s3.amazonaws.com/`
  - Twitter, `http://auth@api.twitter.com/`

| Term | Meaning | 中文 |
|---|---|---|
| **Twelve-Factor App** | twelve principles for building cloud apps | 十二要素应用：构建云应用的 12 条原则 |
| **attached resource** | a service plugged in from outside, easy to swap | 附加资源：从外面接上的服务，可随时更换 |
| **addressable URL** | an address the app can reach the service by | 可寻址的 URL：应用靠它找到服务 |
| **decouple** | to make parts independent of each other | 解耦：让各部分互不依赖 |
| **interchangeable** | one can replace the other | 可互换的 |
| **distinction** | difference | 区别 |
| **third-party** | run by another company | 第三方：由别的公司运行 |
| **credentials** | user name and password, or a key | 凭据：用户名密码或密钥 |
| **config** | settings kept outside the code | 配置：放在代码之外的设置 |

### 2 Owned vs Managed

#### 2.1 Owned

**Question:** What is an **owned** backing service?

- The **development team** deploys, configures and manages the entire service
- Often in on-premises data centers or self-managed cloud environments
- Key characteristics
  - **Full control**: configurations, updates, performance tuning
  - **Customization**: high flexibility
  - **Operational responsibility**: setup, maintenance, scaling, backups, disaster recovery
  - **Resource intensive**: dedicated people and hardware

| Term | Meaning | 中文 |
|---|---|---|
| **owned** | your team runs it | 自有：自己的团队运行 |
| **on-premises** | in the company's own data center | 本地：在公司自己的机房 |
| **self-managed cloud** | cloud machines that your own team looks after | 自管云：用云上的机器，但由自己的团队管理 |
| **full control** | you decide every setting | 完全掌控：每项设置都由你决定 |
| **performance tuning** | adjusting settings to make it faster | 性能调优 |
| **customization** | changing it to fit your needs | 定制：按需要修改 |
| **operational responsibility** | the duty to keep it running | 运维责任 |
| **backup** | a spare copy of the data | 备份 |
| **disaster recovery** | getting back to work after a serious failure | 灾难恢复 |
| **resource intensive** | needs many people and much hardware | 资源密集：需要很多人和硬件 |

#### 2.2 Managed

**Question:** What is a **managed** backing service?

- **Third-party vendors**, often cloud providers, handle infrastructure and maintenance
- You use it through **APIs or dashboards**, without managing the underlying hardware or software
- Key characteristics
  - **Reduced operational overhead**: the provider handles maintenance, updates and scaling
  - **Elasticity and scalability**: scales automatically on demand
  - **High availability**: SLAs with guaranteed uptime and disaster recovery
  - **Cost structure**: billed on usage, no upfront investment
- Monitoring, redundancy and availability are **built in**
- The provider operates it **at scale**
  - Responsible for performance, security and maintenance
  - Guarantees service level performance
  - Full support: open a ticket and they fix your issue
- <mark class="kb-memorize">Cloud-native systems **favor managed** backing services</mark>
  - Saves time and labor
  - Hosting your own has operational risk: trouble can get expensive fast

| Term | Meaning | 中文 |
|---|---|---|
| **managed** | the provider runs it for you | 托管：服务商替你运行 |
| **vendor** | a company that sells a service | 供应商 |
| **API** | the way programs call a service | 应用程序接口：程序调用服务的方式 |
| **dashboard** | a web page for viewing and controlling a service | 控制面板 |
| **underlying** | below what you see | 底层的 |
| **operational overhead** | the extra work of keeping a service running | 运维开销：维持服务运行的额外工作 |
| **elasticity** | grows and shrinks quickly with demand | 弹性：随需求快速伸缩 |
| **high availability** | almost always up and running | 高可用：几乎一直能用 |
| **SLA** | service level agreement, the provider's promise on uptime | 服务级别协议：服务商对正常运行时间的承诺 |
| **uptime** | the time a service is working | 正常运行时间 |
| **upfront** | paid before you start | 前期的：开始之前就要付的 |
| **redundancy** | extra copies in case one fails | 冗余：多备几份以防出故障 |
| **built in** | already included | 内置的：已经包含在里面 |
| **at scale** | for a very large number of users | 大规模地 |
| **favor** | to prefer | 偏向、优先选 |
| **operational risk** | the risk of problems when running it yourself | 运维风险：自己运行时出问题的风险 |

#### 2.3 Comparison

**Question:** How do **owned** and **managed** backing services **compare**?

![Owned vs managed backing services (Lecture 10, slide 11)](media/cst8915/w10-11.png)

- Control
  - Owned: **full**
  - Managed: **limited**
- Operational burden
  - Owned: **high**, internal teams
  - Managed: **low**, third-party provider
- Scalability
  - Owned: **manual**, potentially resource-bound
  - Managed: **automatic**, based on demand
- Customization
  - Owned: **high**, tailored
  - Managed: **limited** to the provider's setup
- Cost structure
  - Owned: **upfront** investment, predictable
  - Managed: **usage-based**, potentially variable
- Compliance
  - Owned: easier to control for **strict needs**
  - Managed: provider-specific, may need vetting
- Ideal use case
  - Owned: specialized needs or strict control
  - Managed: quick setup, low maintenance overhead

| Term | Meaning | 中文 |
|---|---|---|
| **operational burden** | how much work it is to keep it running | 运维负担 |
| **resource-bound** | limited by the hardware you have | 受现有硬件限制 |
| **tailored** | made to fit your needs | 量身定制的 |
| **cost structure** | how and when you pay | 成本结构：怎么付钱、什么时候付 |
| **predictable** | known in advance | 可预测的 |
| **usage-based** | you pay for what you use | 按用量付费 |
| **variable** | goes up and down | 会变动的 |
| **compliance** | following laws and rules | 合规：符合法律和规定 |
| **vetting** | careful checking before use | 审查：使用前仔细核查 |
| **use case** | a situation where something is the right choice | 适用场景 |

### 3 Example: The Order Queue

#### 3.1 RabbitMQ: owned

**Question:** In the Pet Store app, what does the **RabbitMQ order queue** do, and is it owned or managed?

![Algonquin Pet Store with the RabbitMQ order queue (Lecture 10, slide 6)](media/cst8915/w10-06.png)

- The backing service is the **order queue**, powered by **RabbitMQ**
- The picture
  - Customers use store-front, which calls order-service and product-service
  - Employees use store-admin, which calls product-service and management-service
  - order-service and management-service both connect to the order queue
- Why it is a backing service
  - **Externalized**
  - **Managed independently** of the main application logic
  - Provides a function the app needs: messaging and queuing
- What it gives the app
  - **Asynchronous** processing
  - Queues messages in a **reliable** manner
  - **Decouples** order-service from downstream services
- <mark class="kb-memorize">RabbitMQ in a container on AKS (Labs 6 and 7) is **owned**</mark>
  - You handle its setup, configuration, updates and maintenance
  - You handle its health monitoring, scaling and failover

| Term | Meaning | 中文 |
|---|---|---|
| **RabbitMQ** | an open-source message broker | 开源的消息代理软件 |
| **order queue** | orders wait here until they are processed | 订单队列：订单排队等待处理 |
| **managed independently** | run separately from the app | 独立管理：与应用分开运行 |
| **asynchronous** | the sender does not wait for the receiver | 异步：发送方不用等接收方 |
| **downstream** | the services that come after and use the messages | 下游：后面接收消息的服务 |
| **AKS** | Azure Kubernetes Service, managed Kubernetes | Azure 的托管 Kubernetes |
| **failover** | switching to a healthy copy when one fails | 故障转移：坏了就切换到正常的副本 |

#### 3.2 Azure Service Bus: managed

**Question:** What changes when **Azure Service Bus** replaces RabbitMQ?

![Algonquin Pet Store with Azure Service Bus in place of RabbitMQ (Lecture 10, slide 15)](media/cst8915/w10-15.png)

- The same app, with **Azure Service Bus** in place of the RabbitMQ order queue
- <mark class="kb-memorize">**Fully managed** messaging system for reliable communication between microservices</mark>
- The cloud provider handles scaling, backup and maintenance, relieving you of the operational overhead
- Supports
  - **Queues**: point-to-point
  - **Topics/subscriptions**: publish/subscribe
- Best when reliability and guaranteed delivery are critical
- Homework: does it solve the RabbitMQ issues of Lab 7?
  - RabbitMQ is **stateful**; without persistent storage, a deleted Pod loses its messages
  - My Lab 7 answer: **yes**, Service Bus keeps messages durably outside the cluster

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Service Bus** | Azure's managed enterprise message broker | Azure 的托管企业级消息代理 |
| **fully managed** | the provider does all the running | 完全托管：全部由服务商运行 |
| **relieve** | to take a burden away | 减轻、免去 |
| **queues: point-to-point** | one message goes to one receiver | 队列，点对点：一条消息给一个接收方 |
| **topics/subscriptions: publish/subscribe** | one message goes to every subscriber | 主题和订阅，发布订阅：一条消息给所有订阅者 |
| **guaranteed delivery** | the message will arrive | 保证投递：消息一定送到 |
| **persistent storage** | storage that stays after a restart | 持久化存储：重启后数据还在 |

### 4 Azure Backing Services

#### 4.1 Artificial intelligence (AI)

**Question:** Which Azure services are for **artificial intelligence**, and when do you choose each?

![Azure AI backing services (Lecture 10, slide 19)](media/cst8915/w10-19.png)

- **Azure Cognitive Services**
  - **Pre-built APIs**: vision, language, speech, decision-making
  - No complex ML models needed
  - Example: an e-commerce app tags images with Computer Vision and analyzes customer reviews with Text Analytics
- **Azure Machine Learning (AML)**
  - **Custom** model building, training and deployment, with full control
  - Example: a financial app's credit risk or fraud detection model
- **Azure Bot Services**
  - **Chatbots**, conversational AI
  - Automates customer support and workflow guidance
  - Example: a retail website chatbot for product inquiries, order tracking and FAQs
- **Azure OpenAI Service**
  - **Pre-trained** language models, such as GPT
  - Advanced language processing, content generation, conversational AI
  - Example: a content management system generating product descriptions or article summaries

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Cognitive Services** | ready-made AI: vision, language, speech, decisions | 现成的 AI：视觉、语言、语音、决策 |
| **pre-built** | already made, ready to use | 预先做好的 |
| **ML model** | a machine learning model, trained on data | 机器学习模型 |
| **tag** | to label | 打标签 |
| **Computer Vision** | AI that understands images | 计算机视觉：看懂图片的 AI |
| **Text Analytics** | AI that finds meaning in text | 文本分析：从文字里找出含义的 AI |
| **Azure Machine Learning (AML)** | build, train and deploy your own models | 构建、训练、部署自己的模型 |
| **credit risk** | the chance that a loan is not paid back | 信用风险：贷款还不上的可能 |
| **fraud detection** | finding fake or dishonest payments | 欺诈检测 |
| **Azure Bot Services** | build chatbots | 做聊天机器人 |
| **chatbot** | a program that chats with users | 聊天机器人 |
| **conversational AI** | AI that talks with people | 对话式 AI |
| **workflow guidance** | leading users through the steps of a task | 流程引导：带用户一步步完成任务 |
| **inquiry** | a question from a customer | 咨询 |
| **Azure OpenAI Service** | use OpenAI's models on Azure | 在 Azure 上使用 OpenAI 的模型 |
| **pre-trained** | already trained by someone else | 预训练的 |
| **GPT** | OpenAI's language model | OpenAI 的语言模型 |
| **content management system** | software for writing and publishing web content | 内容管理系统：编写和发布网页内容的软件 |

#### 4.2 Databases

**Question:** Which Azure services are for **databases**, and when do you choose each?

![Azure databases backing services (Lecture 10, slide 20)](media/cst8915/w10-20.png)

- **Azure SQL Database**
  - **Relational**, based on Microsoft SQL Server
  - Transactions, advanced querying, data integrity
  - Example: an e-commerce application for order tracking and customer data
- **Azure Cosmos DB**
  - **Globally distributed**, multi-model **NoSQL**
  - Key-value, graph, document, column-family
  - Real-time applications needing high availability and low latency
  - Example: social media platforms, seamless across regions

| Term | Meaning | 中文 |
|---|---|---|
| **Azure SQL Database** | managed relational database | 托管的关系型数据库 |
| **relational** | data in tables with rows and columns | 关系型：数据放在行和列的表里 |
| **transaction** | steps that all succeed or all fail | 事务：要么全部成功，要么全部失败 |
| **querying** | asking a database for data | 查询 |
| **data integrity** | the data stays correct | 数据完整性：数据保持正确 |
| **Azure Cosmos DB** | Azure's globally distributed NoSQL database | Azure 的全球分布 NoSQL 数据库 |
| **globally distributed** | copies of the data in many regions of the world | 全球分布：数据在世界多个区域都有副本 |
| **multi-model** | supports several ways to store data | 多模型：支持多种存储方式 |
| **NoSQL** | not limited to tables | 非关系型：不限于表 |
| **key-value, graph, document, column-family** | the four data models of Cosmos DB on the slide | 课件里 Cosmos DB 的四种数据模型：键值、图、文档、列族 |
| **latency** | waiting time | 延迟：等待的时间 |
| **seamless** | smooth, without interruption | 顺畅、无中断的 |

#### 4.3 Storage

**Question:** Which Azure services are for **storage**, and when do you choose each?

![Azure storage backing services (Lecture 10, slide 21)](media/cst8915/w10-21.png)

- **Azure Blob Storage**
  - **Unstructured** data: large volumes of documents, images, videos
  - Durable storage
  - Example: a media streaming service hosting video
- **Azure Files**
  - Managed **file share**, **SMB** protocol, Windows and Linux
  - Structured like a file system
  - **Legacy** applications, without complex infrastructure
  - Example: enterprise applications needing centralized, shared access to data across systems

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Blob Storage** | storage for unstructured data | 存放非结构化数据 |
| **unstructured data** | data without a fixed format, such as videos | 非结构化数据：没有固定格式，如视频 |
| **durable** | lasting, the data is not lost | 持久的：数据不会丢 |
| **Azure Files** | managed file share | 托管的文件共享 |
| **file share** | a folder that many computers can use | 文件共享：多台电脑共用的文件夹 |
| **SMB** | a protocol for sharing files over a network | 网络文件共享协议 |
| **legacy** | old but still in use | 老旧但还在用的 |

#### 4.4 Messaging and queues

**Question:** Which Azure services are for **messaging and queues**, and when do you choose each?

![Azure messaging and queues backing services (Lecture 10, slide 22)](media/cst8915/w10-22.png)

- **Azure Service Bus**
  - Enterprise message broker
  - **Pub/sub, FIFO queues**, reliable delivery
  - Decouples components in large-scale applications
  - Example: order processing with reliable communication between microservices
- **Azure Queue Storage**
  - **Simple**, cost-effective
  - Basic queueing between components, large volumes of messages
  - Example: background jobs, queued and processed asynchronously

| Term | Meaning | 中文 |
|---|---|---|
| **enterprise** | a large company | 大企业 |
| **pub/sub** | short for publish/subscribe | 发布订阅的缩写 |
| **FIFO** | first in, first out | 先进先出 |
| **Azure Queue Storage** | simple, cheap message queue | 简单便宜的消息队列 |
| **cost-effective** | good value for the money | 性价比高 |
| **background job** | work done behind the scenes | 后台任务 |

#### 4.5 Authentication and authorization

**Question:** Which Azure services are for **authentication and authorization**, and when do you choose each?

![Azure authentication and authorization backing services (Lecture 10, slide 23)](media/cst8915/w10-23.png)

- **Azure Active Directory (AAD)**
  - Identity and access management, secure application access
  - **Enterprise** authentication and user management
  - Example: a corporate intranet application
- **Azure AD B2C**
  - Customer identity management
  - **Consumers**, public-facing applications, customizable sign-in flows
  - Example: an online retail platform with Google and Facebook sign-in

| Term | Meaning | 中文 |
|---|---|---|
| **authentication** | checking who you are | 身份验证：确认你是谁 |
| **authorization** | checking what you may do | 授权：确认你能做什么 |
| **Azure Active Directory (AAD)** | identity management for employees | 企业员工的身份管理 |
| **intranet** | a company's internal website | 公司内网 |
| **Azure AD B2C** | identity management for customers; B2C is business to consumer | 顾客的身份管理；B2C 是企业对消费者 |
| **public-facing** | open to the public | 面向公众的 |
| **sign-in flow** | the steps a user goes through to sign in | 登录流程 |

#### 4.6 Monitoring and logging

**Question:** Which Azure services are for **monitoring and logging**, and when do you choose each?

![Azure monitoring and logging backing services (Lecture 10, slide 24)](media/cst8915/w10-24.png)

- **Azure Monitor**
  - Applications, infrastructure **and** networks
  - Centralized monitoring with real-time metrics and alerts
  - Example: CPU and memory usage of microservices, alerts for abnormal activity
- **Azure Application Insights**
  - **Part of Azure Monitor**
  - Real-time **application** monitoring
  - Tracks performance, diagnoses issues, shows usage patterns
  - Example: response times of web app endpoints, to find performance bottlenecks

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Monitor** | watches applications, infrastructure and networks | 监控应用、基础设施和网络 |
| **infrastructure** | servers, networks and storage | 基础设施：服务器、网络、存储 |
| **metrics** | numbers measured over time, such as CPU use | 指标：持续测量的数字，如 CPU 使用率 |
| **alert** | a warning message | 告警 |
| **Azure Application Insights** | the part of Azure Monitor for application performance | Azure Monitor 里专看应用性能的部分 |
| **diagnose** | to find the cause of a problem | 诊断：找出问题原因 |
| **endpoint** | a URL where an app answers requests | 端点：应用响应请求的网址 |
| **bottleneck** | the slow part that holds everything back | 瓶颈：拖慢整体的部分 |

### 5 Algonquin Pet Store (On Steroids)

#### 5.1 Core features

**Question:** What are the **core features** of the Algonquin Pet Store, On Steroids?

- **Enhanced** version of the Algonquin Pet Store app, simulates a real-world retail application
- Inspired by the Azure Kubernetes Service quickstart demo
- **Containerized microservices**, deployed in Kubernetes
  - Scalability, reliability, ease of deployment
- **Polyglot** architecture: each service in a suitable language
  - **Node.js**: quick web API development
  - **Rust**: high-performance operations
  - **Go**: concurrency in order processing
  - **Python**: AI
- **Event-driven** design: RabbitMQ, asynchronous messaging
  - Decoupling order creation and processing ensures scalability and **fault tolerance**
- **Integrated AI**: GPT-4 and DALL-E generate product descriptions and images dynamically
- Separate web apps for customers and store admins

| Term | Meaning | 中文 |
|---|---|---|
| **simulate** | to imitate | 模拟 |
| **Kubernetes** | the system that runs and manages containers | 运行和管理容器的系统 |
| **containerized microservices** | each service runs in its own container | 容器化微服务：每个服务在自己的容器里运行 |
| **polyglot** | using many programming languages | 多语言的：使用多种编程语言 |
| **concurrency** | doing many things at the same time | 并发：同时处理多件事 |
| **event-driven** | services react to messages or events | 事件驱动：服务收到消息或事件后才行动 |
| **fault tolerance** | keeps working despite failures | 容错：出了故障仍能工作 |
| **integrated AI** | AI features built into the app | 集成 AI：应用里自带 AI 功能 |

#### 5.2 Architecture

**Question:** What does **each service** in its architecture do, and in which **language**?

![Algonquin Pet Store (On Steroids): Architecture (Lecture 10, slide 27; Lecture 11, slide 10)](media/cst8915/w10-27.png)

- Customer-facing
  - **store-front**, **Vue.js**
    - Browse products, place orders
    - Calls order-service and product-service
  - **order-service**, **Node.js**
    - Manages customer orders, sends them to the order queue
    - Forwards data to makeline-service
    - Example: a customer places an order, and it is immediately queued for processing
  - **product-service**, **Rust**
    - CRUD operations on products
    - Tells store-front about product availability
- Employee-facing
  - **store-admin**, **Vue.js**
    - Review and complete orders, add or update products
    - Calls product-service, makeline-service and ai-service
  - **makeline-service**, **Go**
    - Processes orders from the queue
    - Marks them completed, stores them in MongoDB
- AI-powered
  - **ai-service**, **Python**
    - Large language model, **GPT-4**: product descriptions
    - Image generation model, **DALL-E**: product images
    - Example: an admin requests a creative description for a new pet food product
- <mark class="kb-memorize">Backing services: **RabbitMQ**, **MongoDB**, **OpenAI models**</mark>
  - Order queue, **RabbitMQ**: messaging backbone for asynchronous communication
    - Decouples order placement (order-service) from order processing (makeline-service)
  - Order database, **MongoDB**: stores completed orders
- Simulation
  - **virtual-customer**, **Rust**
    - Generates orders on a schedule
    - For stress testing and monitoring system performance
  - **virtual-worker**, **Rust**
    - Completes orders, tests makeline efficiency
  - Run both with `kubectl apply -f admin-tasks.yaml`

| Term | Meaning | 中文 |
|---|---|---|
| **store-front** | web app for customers | 顾客用的网页 |
| **order-service** | takes orders and sends them to the queue | 接收订单并送进队列 |
| **product-service** | manages the products | 管理商品 |
| **makeline-service** | processes and completes the orders | 处理并完成订单 |
| **CRUD** | create, read, update, delete | 增、查、改、删 |
| **store-admin** | web app for employees | 员工用的网页 |
| **ai-service** | generates descriptions and images | 生成描述和图片 |
| **MongoDB** | a document database | 文档数据库 |
| **large language model** | an AI model that works with text | 大语言模型：处理文字的 AI 模型 |
| **GPT-4** | makes text | 生成文字 |
| **DALL-E** | makes images | 生成图片 |
| **OpenAI models** | the AI models behind ai-service | ai-service 背后的 AI 模型 |
| **backbone** | the central part that everything relies on | 骨干：大家都依赖的核心部分 |
| **virtual-customer** | a program that places orders | 自动下单的程序 |
| **stress testing** | testing under heavy load | 压力测试：在高负载下测试 |
| **virtual-worker** | a program that completes orders | 自动完成订单的程序 |

### 6 Running It on AKS (Labs 6 to 8)

#### 6.1 Labs 6 and 7: who manages what

**Question:** In **Labs 6 and 7**, what does the provider manage, and what do you manage?

![Lab 6: provider managed in red, user managed in black (Lecture 10, slide 25)](media/cst8915/w10-25.png)

![Lab 7: the same, with kubectl (Lecture 10, slide 26)](media/cst8915/w10-26.png)

- One YAML file, algonquin-pet-store-all-in-one, deploys to AKS
- Lab 7 adds **kubectl**; everything else is the same
- **User managed**
  - order-service, product-service, store-front
  - order-queue
- **Provider managed**
  - Azure Kubernetes Service
  - Master node and worker node VMs, size D2as_v4
  - Cloud management layer
- Below them
  - Virtualization layer
  - Physical infrastructure layer

| Term | Meaning | 中文 |
|---|---|---|
| **YAML** | the text format of these deployment files | 这些部署文件用的文本格式 |
| **user managed** | you look after it | 用户管理：由你负责 |
| **provider managed** | Azure looks after it | 服务商管理：由 Azure 负责 |
| **master node** | the machine that controls the cluster | 主节点：控制集群的机器 |
| **worker node** | a machine that runs the containers | 工作节点：运行容器的机器 |
| **VM** | virtual machine | 虚拟机 |
| **cloud management layer** | the cloud's own control software | 云管理层：云平台自己的管理软件 |
| **virtualization layer** | lets one physical machine run several VMs | 虚拟化层：让一台物理机运行多台虚拟机 |
| **physical infrastructure layer** | the real servers and network | 物理基础设施层：真实的服务器和网络 |

#### 6.2 Lab 8: who manages what

**Question:** In **Lab 8**, what does the provider manage, and what do you manage?

![Lab 8: provider managed in red, user managed in black (Lecture 11, slide 21)](media/cst8915/w11-21.png)

- Four files deploy to AKS
  - config-maps.yaml
  - secrets.yaml
  - aps-all-in-one.yaml
  - admin-tasks.yaml, for the two simulators
- **User managed**
  - Secrets and ConfigMaps
  - order-database and order-queue
  - ai-service, makeline-service, product-service, order-service
  - store-admin and store-front
- virtual-customer and virtual-worker, in dotted boxes
- **Provider managed**
  - Azure Kubernetes Service
  - Azure AI Foundry, with Azure OpenAI, GPT-4 and DALL-E
  - Master node and worker node VMs, size D2as_v4
  - Cloud management layer
- Below them
  - Virtualization layer
  - Physical infrastructure layer

| Term | Meaning | 中文 |
|---|---|---|
| **config-maps.yaml** | creates the ConfigMap | 创建 ConfigMap 的文件 |
| **secrets.yaml** | creates the Secrets | 创建 Secret 的文件 |
| **aps-all-in-one.yaml** | deploys the whole app | 部署整个应用的文件 |
| **admin-tasks.yaml** | deploys the two simulators | 部署两个模拟程序的文件 |
| **order-database** | MongoDB in this app | 这个应用里的 MongoDB |
| **Azure AI Foundry** | where Azure OpenAI models are deployed in Lab 8 | Lab 8 里部署 Azure OpenAI 模型的地方 |

#### 6.3 Lab 8: Kubernetes resources

**Question:** Which **Kubernetes resources** does Lab 8 use, and what is each for?

- **Deployment**: **stateless** applications
  - Replica management, rolling updates, self-healing
  - Web servers, APIs, backend microservices
- **StatefulSet**: **stateful** applications
  - Stable Pod names, persistent storage, ordered scaling and updates
  - MongoDB, RabbitMQ
- **Secret**: **sensitive** information
  - API keys, passwords, tokens
  - Base64 is encoding: anyone who can read it can decode it
- **ConfigMap**: **non-sensitive** configuration
  - Decouples configuration from code

| Term | Meaning | 中文 |
|---|---|---|
| **Deployment** | keeps a set number of Pods running | 让指定数量的 Pod 保持运行 |
| **stateless** | keeps no data of its own | 无状态：自己不保存数据 |
| **replica** | one of several identical copies | 副本 |
| **rolling update** | replacing the Pods a few at a time | 滚动更新：一次替换几个 Pod |
| **self-healing** | failed Pods are replaced automatically | 自愈：坏掉的 Pod 自动替换 |
| **StatefulSet** | like a Deployment, for apps that keep data | 类似 Deployment，用于要保存数据的应用 |
| **stateful** | keeps data that must not be lost | 有状态：保存着不能丢的数据 |
| **Pod** | the smallest unit Kubernetes runs, one or more containers | Kubernetes 运行的最小单位，含一个或多个容器 |
| **Secret** | holds sensitive values, such as API keys | 存放敏感信息，如 API 密钥 |
| **Base64** | a way to write data as text, not encryption | 把数据写成文本的编码方式，不是加密 |
| **ConfigMap** | holds non-sensitive settings | 存放非敏感的设置 |

#### 6.4 Lab 8: commands

**Question:** Which **commands** does Lab 8 use?

- Deploy, in order
  - `kubectl apply -f config-maps.yaml`
  - `kubectl apply -f secrets.yaml`
  - `kubectl apply -f aps-all-in-one.yaml`
  - `kubectl apply -f admin-tasks.yaml`
- Scale and monitor
  - `kubectl scale deployment order-service --replicas=3`
  - `kubectl top pods`
- RabbitMQ management UI, without exposing it externally
  - `kubectl port-forward service/rabbitmq 15672:15672`
- MongoDB shell
  - `kubectl exec -it mongodb-0 -- mongosh`

| Term | Meaning | 中文 |
|---|---|---|
| **apply** | create or update what the file describes | 按文件创建或更新资源 |
| **kubectl** | the command-line tool for Kubernetes | Kubernetes 的命令行工具 |
| **port-forward** | connect a local port to a port in the cluster | 端口转发：把本机端口接到集群里的端口 |
| **exec** | run a command inside a Pod | 在 Pod 里运行命令 |

#### 6.5 Lab 8: managed replacements (my answer)

**Question:** Which **managed services** can replace RabbitMQ and MongoDB in Lab 8?

- RabbitMQ
  - **Azure Service Bus**
- MongoDB
  - **Azure DocumentDB** (with MongoDB compatibility)

| Term | Meaning | 中文 |
|---|---|---|
| **Azure DocumentDB** | Azure's managed database that works like MongoDB | Azure 的托管数据库，用法与 MongoDB 相同 |
| **compatibility** | works with the same tools and code | 兼容：能用同样的工具和代码 |

</div>
