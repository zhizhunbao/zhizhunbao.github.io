---
title: "CST8913 Final Exam: Cheat Sheet"
description: "Cheat sheet for the CST8913 final written exam, newest week first (W13 to W2): each section has one paragraph that links its terms in order, with English and Chinese recordings, then a table of keywords with short Chinese."
ms.date: 2026-12-15
---

# CST8913 Final Exam: Cheat Sheet

## 1 Day 0, Day 1 and Day 2 (W13)

> The whole course is one timeline with three stages. **Day 0 is planning and design**: you find the reason to move, assess what you have, and choose the target architecture. **Day 1 is deployment**: you build the landing zone and migrate the applications and databases. **Day 2 is operations**: the system is live, so you govern it, monitor it, and keep improving performance and cost. Day 0 and Day 1 end, but Day 2 continues for as long as the system runs.

整门课是一条时间线，分三个阶段。**Day 0 是规划和设计**：找到上云的理由，评估现有的东西，选定目标架构。**Day 1 是部署**：搭好 landing zone，把应用和数据库迁过去。**Day 2 是运维**：系统已经上线，所以要治理、监控，并持续优化性能和成本。Day 0 和 Day 1 会结束，Day 2 会一直持续到系统下线。

| Term | Keywords | 中文 |
|---|---|---|
| Day 0 | **plan and design**; strategy, assessment, target architecture | 规划设计 |
| Day 1 | **deploy and migrate**; landing zone, applications, databases | 部署迁移 |
| Day 2 | **operate and optimize**; governance, monitoring and alerting, performance, cost | 运维优化 |
| Migration waves | migration repeats **wave by wave**, so Day 2 starts for early waves while later waves still move | 分批迁移，前面的批次先进入 Day 2 |

## 2 Cloud Governance (W13)

> Day 2 starts with rules, and governance is how you set them. It **complements** the policies you already have on premises, it does not replace them, and it is **iterative**, because the cloud keeps changing. So you take four steps: learn the methodology, use the **benchmark tool** to compare the current state with the future state, start with a small foundation called a **minimum viable product**, and then improve it as real risks appear. The rules come from corporate policy: you document the business risks, turn them into policy statements, and set up a process to monitor violations. They are then applied through **five disciplines**: Cost Management, Security Baseline, Resource Consistency, Identity Baseline and Deployment Acceleration.

Day 2 先要有规矩，治理就是定规矩。它**补充**你在本地已有的政策，不是取代；它是**迭代**的，因为云一直在变。所以分四步走：先了解方法论，再用**基准工具**对比当前状态和未来状态，然后从一个很小的基础做起，叫**最小可行产品**，最后随着真实风险出现再逐步加强。规矩来自公司政策：记录业务风险，把风险变成政策条文，再建立流程来监控违规。最后通过**五项原则**落地：成本管理、安全基线、资源一致性、身份基线和部署加速。

| Term | Keywords | 中文 |
|---|---|---|
| Nature | **iterative**; **complements** existing policies | 迭代；补充，不取代 |
| 4 steps | methodology → **benchmark tool** → initial foundation (**MVP**, minimum viable product) → improve | 方法论、基准评估、最小基础、改进 |
| Corporate policy | business risks → policy and compliance → process | 风险、政策、流程 |
| Cost Management | monitor cost, limit spend, accountability | 管成本 |
| Security Baseline | apply a security baseline to **all** adoption efforts | 管安全 |
| Resource Consistency | consistent **configuration**; on-boarding, recovery, discoverability | 资源配置一致 |
| Identity Baseline | consistent **role definitions and assignments** | 管身份和角色 |
| Deployment Acceleration | centralized, consistent, standardized **templates** | 统一部署模板 |

## 3 Cloud Management (W13)

> Governance sets the rules, and management keeps the systems running within them. You begin with the business, not with the tools: agree on how **critical** each workload is, what the **impact** of an interruption is, and what **commitment** you make. Then you establish a **management baseline**, which is the minimum commitment, and expand it where the business needs more. Workloads that need a higher commitment may also need **advanced operations** and a deeper architecture review. The daily work has five disciplines: **inventory and visibility** to know what you have, **operational compliance** to stop configuration drift, **protect and recover** to come back quickly, **platform operations** for the shared platforms, and **workload operations** for each single workload.

治理定规矩，管理让系统在规矩之内一直运行。先从业务开始，不是从工具开始：商定每个工作负载有多**关键**，中断的**影响**有多大，你做出什么**承诺**。然后建立**管理基线**，也就是最低承诺，业务有更高要求的地方再扩展。承诺要求更高的工作负载，可能还需要**高级运维**和更深入的架构审查。日常工作有五项：**清单和可见性**，知道自己有什么；**运维合规**，防止配置漂移；**保护和恢复**，出事能快速恢复；**平台运维**，管共享平台；**工作负载运维**，管单个工作负载。

| Term | Keywords | 中文 |
|---|---|---|
| Business alignment | **criticality, impact, commitment** | 关键性、影响、承诺 |
| 4 steps | business commitments → **management baseline** → expand it → advanced operations | 承诺、基线、扩展、高级运维 |
| Management baseline | criticality classifications, tools, processes; the **minimum** commitment | 最低承诺 |
| Inventory and visibility | know the assets and their telemetry | 知道有什么 |
| Operational compliance | manage **configuration drift** and standards | 防配置漂移 |
| Protect and recover | fewer interruptions, **rapid recovery** | 保护和恢复 |
| Platform operations | **common platforms** that support many workloads | 管共享平台 |
| Workload operations | **one workload**, its performance and reliability | 管单个工作负载 |

## 4 Database Migration (W12)

> A database migration has three phases, and each one prepares the next. In **pre-migration** you discover the databases, assess them, and convert the schema, because the schema must work in the target before any data moves. In **migration** you migrate the data, sync the changes to keep downtime short, and cut over. In **post-migration** you remediate the applications, test, optimize, and retire the old servers. The main choice is downtime: in an **offline** migration it starts when the migration starts, so test that first; if it is too long, use an **online** migration, where downtime is only the cutover. The tool is **Azure Database Migration Service**. Its **self-hosted integration runtime** reads the backup files on the source side and uploads them to Azure Storage, and the service then restores them on the target. If the data comes from many sources in different formats, use **ETL** instead: extract, transform, and then load.

数据库迁移分三个阶段，前一个为后一个做准备。**迁移前**：发现数据库、评估、转换 schema，因为数据搬过去之前，schema 必须先能在目标上用。**迁移中**：迁移数据，同步变化来缩短停机，然后切换。**迁移后**：修正应用、测试、优化，再淘汰旧服务器。最主要的选择是停机时间：**离线迁移**从迁移开始就停机，所以先测试它；如果停太久，就用**在线迁移**，只在切换时停机。工具是 **Azure Database Migration Service**。它的**自托管集成运行时**在源这边读取备份文件，上传到 Azure 存储，然后服务把备份还原到目标。如果数据来自很多来源、格式也不同，就用 **ETL**：先抽取，再转换，最后装载。

| Term | Keywords | 中文 |
|---|---|---|
| Pre-migration | **Discover → Assess → Convert** (schema) | 发现、评估、转换 |
| Migration | **Migrate → Sync data → Cutover** | 迁移、同步、切换 |
| Post-migration | **Remediate → Test → Optimize → Retire** | 修正、测试、优化、淘汰 |
| Offline | downtime starts **when migration starts**; test it first | 一开始就停机，先试它 |
| Online | downtime **only at cutover** | 只在切换时停机 |
| Azure Database Migration Service | fully managed; orchestrates the move | 全托管，负责编排 |
| Azure SQL Migration extension | in Azure Data Studio; powered by the service above | Azure Data Studio 里的扩展 |
| Self-hosted integration runtime | on a computer that reaches the **source** and the backup files | 装在源这边 |
| Data path | source SQL Server → backup on file share → Azure Storage → **restore** on target | 备份、上传、还原 |
| 3 targets | Azure SQL Database, SQL Managed Instance, SQL Server on Azure VM | 三种目标 |
| ETL | **Extract → Transform → Load**; staging tables hold data **temporarily** | 先转换，后装载 |
| Azure Data Factory | cloud ETL platform for data engineers | 云上的 ETL 工具 |

## 5 Application Migration (W11)

> An application migration has four steps, and each step answers the question the next one needs. First you **set up the tooling**, because without discovery you have no data. Then you **assess** the servers, and you size them by **real performance history**, not by guessing. Next you **analyze the dependencies**, because servers that work together must move together. You remove the noise, such as known system processes, and you check the results with the **application owners**. Finally you **plan the waves**: group the servers by application, then order the groups by criticality, dependencies and business requirements.

应用迁移有四步，每一步回答下一步需要的问题。第一步**准备工具**，因为没有发现就没有数据。第二步**评估**服务器，按**真实的性能历史**来定规格，不靠猜。第三步**分析依赖**，因为一起工作的服务器要一起搬；先去掉噪声，比如已知的系统进程，再和**应用负责人**核对结果。最后**规划批次**：先按应用给服务器分组，再按关键性、依赖和业务需求排先后。

| Term | Keywords | 中文 |
|---|---|---|
| 4 steps | **set up tooling → assess → dependency analysis → plan waves** | 工具、评估、依赖、分批 |
| Sizing | **performance-based**; Tailwind uses one month of history | 按性能历史定规格 |
| Assessment parameters | target region, comfort factor, pricing, licensing | 评估参数 |
| Agentless | no agent installed; can cover **one month** | 不装代理，可看一个月 |
| Agent-based | agent on each server; longest period **one hour** | 装代理，最长一小时 |
| Filter the noise | known system processes, known internet endpoints | 去掉噪声 |
| Application owners | review sizing, dependencies, SLA (service level agreement), cost | 和负责人核对 |
| Migration plan | load balancers, DNS, connection strings, licenses, extra steps | 写进迁移计划 |
| Wave priority | **criticality, dependencies, business requirements** | 批次排序 |

## 6 Landing Zone (W10)

> Before anything can move, it needs a place to land, and that is the **landing zone**. It is the output of a **multi-subscription** Azure environment, and it is **pre-provisioned through code**, so it is **scalable**, because you can repeat it, and **modular**, because you can extend it. There are two types, so that shared things are built only once: the **platform** landing zone holds centralized services, and each **application** landing zone holds an application or workload. What you must decide is listed in eight **design areas**. The first four build the environment: billing and tenant, identity, network, and resource organization. The other four keep it compliant: security, management, governance, and automation. Then you deploy it in one of two ways: use the **accelerator** if you want a full setup from the start, or **customize** if you have special requirements or want to develop your own skills.

东西搬过去之前，先要有落脚的地方，这就是 **landing zone**。它是**多订阅** Azure 环境的产出，**用代码预先搭好**，所以它**可扩展**，因为能重复搭；也是**模块化**的，因为能逐块扩展。它分两种，这样共享的东西只建一次：**platform landing zone** 放集中服务，每个 **application landing zone** 放一个应用或工作负载。需要做的决定列在八个**设计领域**里。前四个用来搭环境：计费和租户、身份、网络、资源组织。后四个用来保持合规：安全、管理、治理和自动化。最后有两种部署方式：想一开始就有完整的环境，用 **accelerator**；有特殊要求，或者想培养自己的技能，就**自己定制**。

| Term | Keywords | 中文 |
|---|---|---|
| Landing zone | output of a **multi-subscription** environment; **pre-provisioned through code**; IaaS and PaaS both | 多订阅环境的产出，用代码预先搭好 |
| 2 characteristics | **Scalable** (repeatable), **Modular** (extensible) | 可扩展、模块化 |
| Platform landing zone | **centralized services**: networking, identity, management | 共享服务，中心团队管 |
| Application landing zone | for an **application or workload**; under 'corp' or 'online' | 放应用 |
| 4 environment design areas | billing and tenant, identity and access, network, resource organization | 计费、身份、网络、资源组织 |
| 4 compliance design areas | security, management, governance, platform automation and DevOps | 安全、管理、治理、自动化 |
| Accelerator | ready-made, infrastructure as code; deploys **both** types; needs **tenant-level** permission | 现成方案，两种都部署，要租户权限 |
| Customize | specific requirements, or to develop internal skills | 自己定制 |

## 7 Operating Models (W10)

> Who runs the landing zones depends on the **operating model**, and the four models go from simple to complex. **Decentralized** is the least complex, because each workload team works on its own. When the company wants control over production, one central team takes over, and this **centralized** model is the most common. When it moves entire datacenters, it needs many landing zones, so the shared services go into one platform foundation, and this is **enterprise**. When it grows by rapid acquisition, it ends up with a mix of the other three, and this **distributed** model is the most complex, so the company should plan to move to a simpler one.

谁来管这些 landing zone，取决于**运营模式**，四种模式从简单到复杂。**分散式**最简单，因为每个工作负载团队各干各的。公司想控制生产环境时，由一个中心团队统一管，这就是**集中式**，最常见。公司要搬整个数据中心时，需要很多 landing zone，所以把共享服务集中到一个平台底座，这就是**企业式**。公司靠快速收购长大时，会变成前三种的混合，这就是**分布式**，最复杂，所以应该计划转到更简单的模式。

| Term | Keywords | 中文 |
|---|---|---|
| Decentralized | **least complex**; independent workloads | 最简单，各管各的 |
| Centralized | **most common**; controlled production, central team; fewer landing zones | 最常见，中心团队管 |
| Enterprise | **entire datacenters**; many landing zones, platform foundation | 整个数据中心上云 |
| Distributed | **most complex**; mix of the others, rapid acquisition; move to a simpler model | 最复杂，收购造成的混合 |

## 8 Pricing and Costing (W9)

> In the cloud you pay for what you use, so cost has to be managed at every stage. Before you move, you **estimate**: the pricing calculator and the Azure Migrate assessment give the compute cost and the storage cost. After you move, you save in two ways. The first is to **waste less**: choose the smallest SKU that meets the performance need, use many small instances instead of one large one, shut down VMs that are not in use, and delete orphaned disks. The second is to **pay a lower price**: prepay one or three years with **Reserved Instances**, or bring the licenses you already own with **Azure Hybrid Benefit**. To keep the savings, someone has to watch: **Azure Policy** enforces the tags that show who spends what, and **Cost Management + Billing** sets a budget and sends an email when a threshold is reached.

在云上用多少付多少，所以每个阶段都要管成本。迁移之前**先估算**：价格计算器和 Azure Migrate 的评估会给出计算成本和存储成本。迁移之后从两方面省钱。第一是**少浪费**：选满足性能要求的最小规格，用多个小实例而不是一个大的，关掉不用的虚拟机，删掉孤立磁盘。第二是**降低单价**：用**预留实例**预付一年或三年，或者用 **Azure Hybrid Benefit** 带上已有的许可证。要守住省下的钱，就得有人盯着：**Azure Policy** 强制打标签，看得出谁花了什么钱；**Cost Management 和 Billing** 设预算，到了阈值就发邮件。

| Term | Keywords | 中文 |
|---|---|---|
| Estimate | pricing calculator; Azure Migrate = **compute + storage** cost | 先估算 |
| Right-size | **smallest** SKU that meets performance | 够用的最小规格 |
| Horizontal over vertical | many **small** instances, autoscale | 多个小的优于一个大的 |
| Auto-shutdown | VM **not deleted**; compute cost stops | 只停机，不删除 |
| Orphaned disks | not attached to any VM, **delete** | 没挂载的磁盘，删掉 |
| Right-size redundancy | remove geo-redundant storage if not needed | 不需要就去掉异地冗余 |
| Reserved Instances | **prepay 1 or 3 years**; up to 72% off; billing discount only; can cancel | 预付换折扣，不影响运行 |
| Azure Hybrid Benefit | **bring existing licenses** (Software Assurance) | 自带许可证 |
| Azure Policy | **enforces** tags (accounting metadata) | 强制打标签 |
| Cost Management + Billing | **budget**, cost analysis, email alerts, export | 预算、分析、提醒 |

## 9 Refactoring (W6)

> Refactoring, also called repackaging, makes **minimal changes** so that an app can run on **PaaS**. You choose it when you want DevOps practices or containers, and before you start you check two things: is the code **portable**, and does the team have the **skills**? A web app moves to **Azure App Service**, where Microsoft manages the infrastructure, the operating system updates and the scaling, or to Azure Kubernetes Service if it runs in containers. The **App Service Migration Assistant** helps in two tasks: it assesses the web app first, and it migrates the app only if the assessment passes. Databases can be refactored too, for example to Azure SQL or Azure Cosmos DB.

Refactor 也叫重新打包，只做**很少的改动**，让应用能跑在 **PaaS** 上。想用 DevOps 或容器时选它，开始之前先查两件事：代码**能不能移植**，团队有没有**技能**。网站应用搬到 **Azure App Service**，由微软管基础设施、系统更新和扩缩；用容器的就搬到 Azure Kubernetes Service。**App Service Migration Assistant** 帮你做两件事：先评估网站应用，评估通过了才迁移。数据库也可以 refactor，比如换成 Azure SQL 或 Azure Cosmos DB。

| Term | Keywords | 中文 |
|---|---|---|
| Refactor | = repackaging; **minimal changes**; **PaaS** | 小改，用上 PaaS |
| When | DevOps, containers; check **portability** and **skills** | 看代码可移植性和技能 |
| Azure App Service | fully managed web apps; Microsoft does **OS updates, load balancing, scaling** | 全托管网站平台 |
| Azure Kubernetes Service | for container apps | 跑容器 |
| Migration Assistant | 2 tasks: **assess**, then **migrate** | 先评估，再迁移 |
| Databases | Azure SQL Managed Instance, MySQL, PostgreSQL, Cosmos DB | 换成托管数据库 |

## 10 Rehosting (W5)

> Rehosting, also called **lift and shift**, moves the app as it is, with **no code changes**. That makes it the fastest way to the cloud and avoids the risk and cost of changing code, so you choose it when you must move **quickly** and the app does not need new features now. It runs on IaaS, so you still manage the VMs yourself. The process has four steps: prepare Azure, prepare the on-premises VMs, **replicate** them, and then **migrate** them.

Rehost 也叫 **lift and shift**，应用原样搬过去，**不改代码**。所以它是上云最快的办法，也避开了改代码的风险和成本。需要**尽快**搬、应用现在又不需要新功能时，就选它。它跑在 IaaS 上，所以虚拟机还是你自己管。流程有四步：准备 Azure，准备本地虚拟机，**复制**，然后**迁移**。

| Term | Keywords | 中文 |
|---|---|---|
| Rehost | = lift and shift; **no code changes**; IaaS | 原样搬 |
| When | move **quickly**; no immediate change to the app | 要快，又不用改功能 |
| 4 steps | prepare Azure → prepare VMs → **replicate → migrate** | 先复制，再迁移 |
| Rehost or refactor | rehost = no change, IaaS; refactor = small change, PaaS | 两者的区别 |

## 11 Assessment (W4)

> You cannot plan a move without knowing what you have, and everything you have, applications, data and VMs, is your **digital estate**. So **Azure Migrate** looks first. Its appliance discovers the servers **without agents**, and the assessment answers four questions: is it ready, what size does it need, what will it cost, and what does it depend on? The dependency view also shows servers nobody uses, which you can **decommission** instead of migrate. Readiness has four levels: ready, conditionally ready, not ready, and unknown. With these answers you **prioritize** the workloads, starting small so that you can learn. You then finish the plan with the downtime limits, a testing plan and a maintenance window.

不知道自己有什么，就没法规划迁移。你拥有的一切，包括应用、数据和虚拟机，合起来叫**数字资产**。所以先用 **Azure Migrate** 看一遍。它的 appliance **不装代理**就能发现服务器，评估回答四个问题：能不能迁，要多大规格，要花多少钱，依赖什么。依赖视图还能看出没人用的服务器，可以直接**下线**，不用迁。就绪程度分四级：就绪、有条件就绪、未就绪和未知。有了这些答案就给工作负载排**优先级**，从小的开始，边做边学。最后把停机限制、测试计划和维护窗口写进计划。

| Term | Keywords | 中文 |
|---|---|---|
| Digital estate | applications, data, VMs you are responsible for | 数字资产 |
| Azure Migrate | **readiness, sizing, cost, dependency** | 就绪、规格、成本、依赖 |
| Appliance | lightweight, **agentless**, continuous discovery | 轻量、无代理、持续发现 |
| Dependency analysis | avoid surprise outages; find servers to **decommission** | 防意外中断，找出可下线的 |
| Ready | migrate **as-is** | 直接迁 |
| Conditionally ready | **minor changes** first | 小改再迁 |
| Not ready | **fix issues** first | 修好才能迁 |
| Readiness unknown | **insufficient metadata** | 信息不足 |
| Sizing | by performance history, **or** by on-premises settings | 按性能，或按现有配置 |
| Recovery time objective | plan to meet it, with minimal to zero data loss | 恢复时间目标 |
| Prioritize | "apply and learn"; complexity, time, urgency, compliance, security | 先小后大，边做边学 |
| Testing plan | **functional, integration, security, performance** | 四种测试 |

## 12 Cloud Strategy and Target Architecture (W3)

> A migration starts with a reason, not with a server. The reasons fall into three groups: **critical business events**, such as a datacenter exit; **migration** motivations, such as cost savings; and **innovation** motivations, such as new products. Several can apply at the same time. The reason decides which **business outcomes** you measure: fiscal, agility, reach, customer engagement, performance, and sustainability. Then you check that it makes sense. Financially, you move from up-front cost to pay for what you use. Technically, you gain scalability, availability, security, and capacity optimization. Finally, you choose the **target architecture** for each workload: IaaS for control, PaaS for a balance, and SaaS for ease of use, and you plan the adoption in four **horizons**, from migration to innovation.

迁移从理由开始，不是从服务器开始。理由分三类：**关键业务事件**，比如退出数据中心；**迁移类动机**，比如省钱；**创新类动机**，比如做新产品。几个理由可以同时成立。理由决定你衡量哪些**业务成果**：财务、敏捷、覆盖范围、客户参与、性能和可持续性。然后看它划不划算。财务上，从预先投入变成用多少付多少；技术上，得到可扩展性、可用性、安全性和容量优化。最后给每个工作负载选**目标架构**：要控制选 IaaS，要平衡选 PaaS，要省事选 SaaS，再按**四个阶段**规划上云，从迁移一直到创新。

| Term | Keywords | 中文 |
|---|---|---|
| Critical business events | **datacenter exit**, merger, end of support, compliance | 关键业务事件 |
| Migration motivations | **cost savings**, less complexity, agility | 迁移类 |
| Innovation motivations | **new products**, customer experience, market disruption | 创新类 |
| 6 business outcomes | fiscal, agility, reach, customer engagement, performance, sustainability | 六种成果 |
| Reach | support **global** customers; measured by compliance in each geography | 覆盖全球 |
| Financial | **CapEx → OpEx**; on-premises is often **overbuilt for peaks** | 从一次性投入到按用量付 |
| 4 technical considerations | scalability, availability, security and compliance, capacity optimization | 四个技术考虑 |
| 4 horizons | migration and modernization → operation modernization → advanced modernization → innovation and growth | 四个阶段 |
| Target architecture | IaaS = control; PaaS = balance; SaaS = easiest, least control | 按需要选 |

## 13 Cloud Computing (W2)

> Cloud computing is the **delivery of computing services over the internet**. Because you rent instead of buy, the cost moves from CapEx, an up-front purchase, to **OpEx**, paying for what you use. You then make two choices. The first is **where it runs**: a private cloud serves a single entity, a public cloud is open to anyone, a hybrid cloud connects public and private, and multi-cloud uses several public providers. The second is **how much you manage**: with IaaS you have the most control and the most responsibility, with PaaS the provider also manages the operating system, and with SaaS you just use a finished application. Whatever you choose, **data, devices and accounts** always stay your responsibility, and the physical hosts, network and datacenter belong to the provider.

云计算就是**通过互联网提供计算服务**。因为是租不是买，成本就从 CapEx，也就是一次性投入，变成 **OpEx**，也就是用多少付多少。然后要做两个选择。第一个是**放在哪里**：私有云只给一个组织用，公有云对所有人开放，混合云把公有和私有连在一起，多云是用好几家公有云。第二个是**你管多少**：IaaS 控制最多，责任也最多；PaaS 由厂商连操作系统一起管；SaaS 直接用成品软件。不管选哪种，**数据、设备和账号**永远由你负责，物理主机、网络和数据中心归厂商管。

| Term | Keywords | 中文 |
|---|---|---|
| Cloud computing | delivery of **computing services over the internet** | 通过互联网提供计算服务 |
| CapEx / OpEx | up-front purchase / **pay for what you use**; cloud = **OpEx** | 一次性买 / 按用量付 |
| Private / Public | **single entity** / anyone can buy | 单个组织 / 对外开放 |
| Hybrid / Multi-cloud | **public + private** / **several public** providers | 公有加私有 / 多家公有 |
| IaaS | **most control**, most responsibility; lift and shift, test environments | 控制最多，责任最多 |
| PaaS | provider manages **OS and middleware**; development, analytics | 厂商管系统，你管应用 |
| SaaS | finished app, **least control**, easiest; email, expense tracking | 成品软件，最省事 |
| Always the customer | **data, devices, accounts** | 永远归客户管 |
| Always the provider | physical hosts, network, datacenter | 永远归厂商管 |

## 14 The 5 Rs (W2)

> Cloud migration is an iterative process, **discover, assess, move and optimize**, and the five Rs are the five ways to move. They go from the smallest change to the biggest. If the app works and you need speed, **rehost** it with no code change. If a small change lets it use PaaS, **refactor** it. If its old architecture is not compatible with the cloud, **rearchitect** it. If carrying it forward costs more than it is worth, **rebuild** it with a new, cloud-native code base. And if a SaaS product already does the job, skip all that work and **replace** it.

云迁移是一个迭代过程：**发现、评估、迁移、优化**，5 个 R 就是五种搬法，从改得最少到改得最多。应用好用、又赶时间，就 **rehost**，不改代码。小改一下就能用上 PaaS，就 **refactor**。老架构和云不兼容，就 **rearchitect**，改架构。继续修它不划算，就 **rebuild**，用新的云原生代码重写。如果已经有 SaaS 产品能做这件事，这些功夫都省了，直接 **replace**，换掉它。

| Term | Keywords | 中文 |
|---|---|---|
| Migration process | **Discover → Assess → Move → Optimize**; iterative | 发现、评估、迁移、优化 |
| Rehost | **no code change**; IaaS | 原样搬 |
| Refactor | **minimal changes**; PaaS | 小改 |
| Rearchitect | old architecture **not compatible** with the cloud | 改架构 |
| Rebuild | **new code base**, cloud-native | 重写 |
| Replace | use **SaaS** instead | 换成 SaaS |
