---
title: "CST8915 Quiz 4: Questions"
description: "Practice questions for CST8915 Quiz 4, written from Lectures 10 and 11 (Backing Services) and grouped like the Quiz Tree; each with a short answer for reading aloud. My own questions, not the instructor's. Local review page, not for publishing."
ms.date: 2026-12-02
---

# CST8915 Quiz 4: Questions

<div class="kb-keys">

## 1. What Backing Services Are

### 1.1 Definition

**Question:** What is a **backing service**?

**Answer:**

- Any service the app **consumes over the network** as part of its normal operation
- Examples: databases, message queues, caches

| Term | Meaning | 中文 |
|---|---|---|
| **backing service** | any service the app uses over the network as part of its normal operation | 支撑服务：应用在正常运行中通过网络使用的服务 |
| **consume** | to use | 使用 |
| **cache** | fast storage for data used often | 缓存：存放常用数据，读取快 |

### 1.2 Why use them

**Question:** Name the **four reasons** to use backing services.

**Answer:**

- **Scalability**
- **Resilience**
- **Ease of maintenance**
- **Flexibility**

| Term | Meaning | 中文 |
|---|---|---|
| **scalability** | can grow or shrink with the load | 可扩展性：能随负载变大变小 |
| **resilience** | keeps working when a part fails | 韧性：某个部分坏了还能继续工作 |
| **ease of maintenance** | easy to look after and update | 易于维护 |
| **flexibility** | easy to change | 灵活性：容易更换 |

### 1.3 Switching providers

**Question:** A team **switches its database provider without major rework**. Which benefit is this?

**Answer:**

- **Flexibility**

| Term | Meaning | 中文 |
|---|---|---|
| **rework** | changing work already done | 返工、重新修改 |

### 1.4 Factor 4

**Question:** How does **Factor 4** of the Twelve-Factor App treat backing services?

**Answer:**

- As **attached resources**
- Reached by an **addressable URL**

| Term | Meaning | 中文 |
|---|---|---|
| **Twelve-Factor App** | twelve principles for building cloud apps | 十二要素应用：构建云应用的 12 条原则 |
| **attached resource** | a service plugged in from outside, easy to swap | 附加资源：从外面接上的服务，可随时更换 |
| **addressable URL** | an address the app can reach the service by | 可寻址的 URL：应用靠它找到服务 |

### 1.5 Local or third-party

**Question:** An app moves from a **local MySQL** to a **third-party** one. What has to change?

**Answer:**

- Only the **config**: the URL and credentials
- The **code** makes no distinction between local and third-party services

| Term | Meaning | 中文 |
|---|---|---|
| **third-party** | run by another company | 第三方：由别的公司运行 |
| **config** | settings kept outside the code | 配置：放在代码之外的设置 |
| **credentials** | user name and password, or a key | 凭据：用户名密码或密钥 |
| **distinction** | difference | 区别 |

## 2. Owned vs Managed

### 2.1 Who runs it

**Question:** Who runs an **owned** service, and who runs a **managed** one?

**Answer:**

- Owned: the **development team**
- Managed: a **third-party vendor**, often the cloud provider

| Term | Meaning | 中文 |
|---|---|---|
| **owned** | your team runs it | 自有：自己的团队运行 |
| **managed** | the provider runs it for you | 托管：服务商替你运行 |
| **vendor** | a company that sells a service | 供应商 |

### 2.2 Strict control

**Question:** A company needs **full control**, **custom configurations** and **strict compliance**. Owned or managed?

**Answer:**

- **Owned**

| Term | Meaning | 中文 |
|---|---|---|
| **full control** | you decide every setting | 完全掌控：每项设置都由你决定 |
| **compliance** | following laws and rules | 合规：符合法律和规定 |

### 2.3 Small team

**Question:** A small team wants **quick setup**, **automatic scaling** and **low maintenance**. Owned or managed?

**Answer:**

- **Managed**

| Term | Meaning | 中文 |
|---|---|---|
| **automatic scaling** | adds or removes capacity by itself | 自动扩缩：自己增减容量 |

### 2.4 Cost

**Question:** How do the **costs** differ?

**Answer:**

- Owned: **upfront investment**, predictable
- Managed: **usage-based**, potentially variable

| Term | Meaning | 中文 |
|---|---|---|
| **upfront** | paid before you start | 前期的：开始之前就要付的 |
| **predictable** | known in advance | 可预测的 |
| **usage-based** | you pay for what you use | 按用量付费 |
| **variable** | goes up and down | 会变动的 |

### 2.5 Cloud-native choice

**Question:** Which kind do **cloud-native systems favor**, and why?

**Answer:**

- **Managed**
- Saves time and labor, less operational risk

| Term | Meaning | 中文 |
|---|---|---|
| **favor** | to prefer | 偏向、优先选 |
| **operational risk** | the risk of problems when running it yourself | 运维风险：自己运行时出问题的风险 |

## 3. The Order Queue

### 3.1 RabbitMQ on AKS

**Question:** **RabbitMQ** runs in a container on **AKS**. Owned or managed?

**Answer:**

- **Owned**, even though AKS is managed
- You handle its setup, health monitoring, scaling and failover

| Term | Meaning | 中文 |
|---|---|---|
| **RabbitMQ** | an open-source message broker | 开源的消息代理软件 |
| **container** | a package with the app and all it needs to run | 容器：把应用和运行所需打包在一起 |
| **AKS** | Azure Kubernetes Service, managed Kubernetes | Azure 的托管 Kubernetes |
| **failover** | switching to a healthy copy when one fails | 故障转移：坏了就切换到正常的副本 |

### 3.2 What the queue does

**Question:** What does the **order queue** give the Pet Store app?

**Answer:**

- **Asynchronous** processing
- **Decouples** order-service from downstream services

| Term | Meaning | 中文 |
|---|---|---|
| **order queue** | orders wait here until they are processed | 订单队列：订单排队等待处理 |
| **asynchronous** | the sender does not wait for the receiver | 异步：发送方不用等接收方 |
| **decouple** | to make parts independent of each other | 解耦：让各部分互不依赖 |
| **order-service** | takes orders and sends them to the queue | 接收订单并送进队列 |
| **downstream** | the services that come after and use the messages | 下游：后面接收消息的服务 |

### 3.3 Service Bus patterns

**Question:** In **Azure Service Bus**, which feature is **point-to-point**, and which is **publish/subscribe**?

**Answer:**

- **Queues**: point-to-point
- **Topics and subscriptions**: publish/subscribe

| Term | Meaning | 中文 |
|---|---|---|
| **Azure Service Bus** | Azure's managed enterprise message broker | Azure 的托管企业级消息代理 |
| **queues: point-to-point** | one message goes to one receiver | 队列，点对点：一条消息给一个接收方 |
| **topics/subscriptions: publish/subscribe** | one message goes to every subscriber | 主题和订阅，发布订阅：一条消息给所有订阅者 |

## 4. Azure Backing Services

### 4.1 AI without building models

**Question:** An e-commerce app must **tag product images** without complex ML models. Which service?

**Answer:**

- **Azure Cognitive Services**, pre-built APIs

| Term | Meaning | 中文 |
|---|---|---|
| **tag** | to label | 打标签 |
| **ML model** | a machine learning model, trained on data | 机器学习模型 |
| **Azure Cognitive Services** | ready-made AI: vision, language, speech, decisions | 现成的 AI：视觉、语言、语音、决策 |
| **pre-built** | already made, ready to use | 预先做好的 |
| **API** | the way programs call a service | 应用程序接口：程序调用服务的方式 |

### 4.2 Custom model

**Question:** A financial app needs its **own fraud detection model**, with full control. Which service?

**Answer:**

- **Azure Machine Learning**

| Term | Meaning | 中文 |
|---|---|---|
| **fraud detection** | finding fake or dishonest payments | 欺诈检测 |
| **Azure Machine Learning (AML)** | build, train and deploy your own models | 构建、训练、部署自己的模型 |

### 4.3 Chatbot or text generation

**Question:** Which service builds a **customer support chatbot**, and which gives access to **pre-trained GPT models**?

**Answer:**

- Chatbot: **Azure Bot Services**
- GPT models: **Azure OpenAI Service**

| Term | Meaning | 中文 |
|---|---|---|
| **chatbot** | a program that chats with users | 聊天机器人 |
| **pre-trained** | already trained by someone else | 预训练的 |
| **GPT** | OpenAI's language model | OpenAI 的语言模型 |
| **Azure Bot Services** | build chatbots | 做聊天机器人 |
| **Azure OpenAI Service** | use OpenAI's models on Azure | 在 Azure 上使用 OpenAI 的模型 |

### 4.4 Relational database

**Question:** An order system needs **transactions** and **data integrity**. Which database?

**Answer:**

- **Azure SQL Database**, relational

| Term | Meaning | 中文 |
|---|---|---|
| **transaction** | steps that all succeed or all fail | 事务：要么全部成功，要么全部失败 |
| **data integrity** | the data stays correct | 数据完整性：数据保持正确 |
| **Azure SQL Database** | managed relational database | 托管的关系型数据库 |
| **relational** | data in tables with rows and columns | 关系型：数据放在行和列的表里 |

### 4.5 Global database

**Question:** A social media platform needs **low latency across regions** and **NoSQL**. Which database?

**Answer:**

- **Azure Cosmos DB**

| Term | Meaning | 中文 |
|---|---|---|
| **latency** | waiting time | 延迟：等待的时间 |
| **NoSQL** | not limited to tables | 非关系型：不限于表 |
| **Azure Cosmos DB** | Azure's globally distributed NoSQL database | Azure 的全球分布 NoSQL 数据库 |

### 4.6 Storage

**Question:** Where do you put **streaming videos**, and where a **legacy app's file share**?

**Answer:**

- Videos: **Azure Blob Storage**, unstructured data
- File share: **Azure Files**, SMB protocol

| Term | Meaning | 中文 |
|---|---|---|
| **legacy** | old but still in use | 老旧但还在用的 |
| **file share** | a folder that many computers can use | 文件共享：多台电脑共用的文件夹 |
| **Azure Blob Storage** | storage for unstructured data | 存放非结构化数据 |
| **unstructured data** | data without a fixed format, such as videos | 非结构化数据：没有固定格式，如视频 |
| **Azure Files** | managed file share | 托管的文件共享 |
| **SMB** | a protocol for sharing files over a network | 网络文件共享协议 |

### 4.7 Messaging

**Question:** Which service has **pub/sub** and **reliable delivery**, and which is the **simple, cost-effective** queue?

**Answer:**

- Pub/sub: **Azure Service Bus**
- Simple queue: **Azure Queue Storage**

| Term | Meaning | 中文 |
|---|---|---|
| **pub/sub** | short for publish/subscribe | 发布订阅的缩写 |
| **cost-effective** | good value for the money | 性价比高 |
| **Azure Queue Storage** | simple, cheap message queue | 简单便宜的消息队列 |

### 4.8 Identity

**Question:** Which service signs in **employees** to the corporate intranet, and which signs in **shoppers with Google or Facebook**?

**Answer:**

- Employees: **Azure Active Directory**
- Shoppers: **Azure AD B2C**

| Term | Meaning | 中文 |
|---|---|---|
| **intranet** | a company's internal website | 公司内网 |
| **Azure Active Directory (AAD)** | identity management for employees | 企业员工的身份管理 |
| **Azure AD B2C** | identity management for customers; B2C is business to consumer | 顾客的身份管理；B2C 是企业对消费者 |

### 4.9 Monitoring

**Question:** Which service monitors **applications, infrastructure and networks**, and which part of it focuses on **application performance**?

**Answer:**

- All three: **Azure Monitor**
- Application performance: **Azure Application Insights**

| Term | Meaning | 中文 |
|---|---|---|
| **infrastructure** | servers, networks and storage | 基础设施：服务器、网络、存储 |
| **Azure Monitor** | watches applications, infrastructure and networks | 监控应用、基础设施和网络 |
| **Azure Application Insights** | the part of Azure Monitor for application performance | Azure Monitor 里专看应用性能的部分 |

## 5. Algonquin Pet Store (On Steroids)

### 5.1 Languages

**Question:** Which **language** is each service written in?

**Answer:**

- store-front and store-admin: **Vue.js**
- order-service: **Node.js**
- product-service: **Rust**
- makeline-service: **Go**
- ai-service: **Python**
- virtual-customer and virtual-worker: **Rust**

| Term | Meaning | 中文 |
|---|---|---|
| **store-front** | web app for customers | 顾客用的网页 |
| **store-admin** | web app for employees | 员工用的网页 |
| **product-service** | manages the products | 管理商品 |
| **makeline-service** | processes and completes the orders | 处理并完成订单 |
| **ai-service** | generates descriptions and images | 生成描述和图片 |
| **virtual-customer** | a program that places orders | 自动下单的程序 |
| **virtual-worker** | a program that completes orders | 自动完成订单的程序 |

### 5.2 Path of an order

**Question:** A customer **places an order**. Which parts does it go through?

**Answer:**

- **store-front**
- **order-service**
- **RabbitMQ** order queue
- **makeline-service**
- **MongoDB** order database

| Term | Meaning | 中文 |
|---|---|---|
| **MongoDB** | a document database | 文档数据库 |

### 5.3 Backing services

**Question:** Name the **three backing services** of this app.

**Answer:**

- **RabbitMQ**
- **MongoDB**
- **OpenAI models**

| Term | Meaning | 中文 |
|---|---|---|
| **OpenAI models** | the AI models behind ai-service | ai-service 背后的 AI 模型 |

### 5.4 AI models

**Question:** Which model writes **product descriptions**, and which makes **product images**?

**Answer:**

- Descriptions: **GPT-4**
- Images: **DALL-E**

| Term | Meaning | 中文 |
|---|---|---|
| **GPT-4** | makes text | 生成文字 |
| **DALL-E** | makes images | 生成图片 |

### 5.5 Simulators

**Question:** What do **virtual-customer** and **virtual-worker** do?

**Answer:**

- virtual-customer **generates orders**, for stress testing
- virtual-worker **completes orders**

| Term | Meaning | 中文 |
|---|---|---|
| **stress testing** | testing under heavy load | 压力测试：在高负载下测试 |

### 5.6 Architecture terms

**Question:** What do **polyglot** and **event-driven** mean here?

**Answer:**

- Polyglot: **different languages** for different services
- Event-driven: **RabbitMQ** handles asynchronous messaging

| Term | Meaning | 中文 |
|---|---|---|
| **polyglot** | using many programming languages | 多语言的：使用多种编程语言 |
| **event-driven** | services react to messages or events | 事件驱动：服务收到消息或事件后才行动 |

## 6. Running It on AKS

### 6.1 Lab 8

**Question:** In **Lab 8**, what does the **provider manage**, and what do **you** manage?

**Answer:**

- Provider: **AKS**, node VMs, cloud management layer, **Azure AI Foundry**
- You: the **microservices**, order-queue, order-database, Secrets, ConfigMaps

| Term | Meaning | 中文 |
|---|---|---|
| **VM** | virtual machine | 虚拟机 |
| **cloud management layer** | the cloud's own control software | 云管理层：云平台自己的管理软件 |
| **Azure AI Foundry** | where Azure OpenAI models are deployed in Lab 8 | Lab 8 里部署 Azure OpenAI 模型的地方 |
| **microservices** | small independent services that make up an app | 微服务：组成应用的多个独立小服务 |
| **order-database** | MongoDB in this app | 这个应用里的 MongoDB |
| **Secret** | holds sensitive values, such as API keys | 存放敏感信息，如 API 密钥 |
| **ConfigMap** | holds non-sensitive settings | 存放非敏感的设置 |

</div>
