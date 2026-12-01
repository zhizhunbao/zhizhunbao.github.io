---
title: "CST8913 Oral Exam: MapleCare Questions"
description: "Practice questions for the CST8913 final oral exam, one problem from the professor's MapleCare case each, grouped by his case sections in his order; each answer is one sentence to say and a table of Problem, Recommend, Azure and Why. Local review page, not for publishing."
ms.date: 2026-12-01
---

# CST8913 Oral Exam: MapleCare Questions

## 1. Current IT Landscape (On-Premises)

### 1.1 SAN and the single data center

**Question:** The SAN is near end of life, renewing hardware is expensive, and the single data center is a single point of failure, with backups stored offsite but no secondary site. What would you recommend?

问题：SAN 快到使用寿命，更换硬件很贵；只有一个数据中心，是单点故障；备份存在异地，但没有第二个站点可以切换。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would move the workloads to Azure instead of **renewing the SAN**, replace tape with **Azure Backup** on **geo-redundant storage**, and replicate critical systems to a **second Canadian region** with **Azure Site Recovery**, which removes the **single point of failure**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| SAN near end of life<br>Single data center<br>No secondary site<br>Tape and nightly backups | Migrate, then back up and replicate across Canadian regions | Azure Backup<br>Geo-redundant storage<br>Azure Site Recovery | No SAN refresh<br>Two regions, no single point of failure<br>Automated backups instead of tape |

### 1.2 Identity

**Question:** MapleCare has one Active Directory forest with two domains, many users have separate local accounts in legacy apps, and user provisioning and deprovisioning is manual. What would you recommend?

问题：MapleCare 有一个 AD 林、两个域，很多用户在旧应用里还有单独的本地账户，账户的开通和停用都靠手工。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would make **Microsoft Entra ID** the primary identity provider, sync on-prem AD to it with **Microsoft Entra Connect** for **hybrid identity**, move apps to **single sign-on**, and give admins and apps access through **RBAC**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Two AD domains<br>Local accounts in legacy apps<br>Manual provisioning and deprovisioning | Hybrid identity | Microsoft Entra ID<br>Microsoft Entra Connect<br>Azure RBAC | One identity, single sign-on<br>Disable one account, access gone everywhere<br>Role-based access for admins and apps |

## 2. Key Applications

### 2.1 EMR

**Question:** The EMR vendor officially supports running EMR on-prem or on IaaS VMs, with no full SaaS option yet. The EMR requires less than 1 hour RPO and less than 2 hours RTO, and the cutover can have at most 2 hours of planned downtime. What would you recommend?

问题：EMR 厂商只支持本地或 IaaS 虚拟机，还没有 SaaS 版本。EMR 要求 RPO 小于 1 小时、RTO 小于 2 小时，切换时计划停机最多 2 小时。你会推荐什么？

**Answer:** <mark class="kb-memorize">Because the vendor supports **IaaS VMs only**, I would **Rehost** the EMR to **Azure VMs** with **Azure Migrate continuous replication**, a test migration and a rollback plan to fit the **2-hour cutover**, and protect it with **Azure Site Recovery** to Canada East to meet the **RPO and RTO**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Vendor supports on-prem or IaaS VMs only<br>Critical 24x7, used by all clinics<br>RPO under 1 hour, RTO under 2 hours<br>At most 2 hours of downtime for cutover | Rehost<br>Later, Refactor reporting to PaaS | Azure Migrate<br>Azure Virtual Machines<br>SQL Server on Azure VMs<br>Azure Site Recovery | No code change, so the vendor still supports it<br>Continuous replication keeps the cutover short<br>Replica in Canada East meets RPO and RTO |

### 2.2 PACS

**Question:** PACS stores X-rays and ultrasounds, about 120 TB and growing. It is mostly accessed during business hours, and older images are rarely accessed. What would you recommend?

问题：PACS 存放 X 光和超声影像，约 120 TB 而且还在增长。主要在工作时间访问，旧影像很少访问。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would **Replatform** the PACS storage and archive to **Azure Blob Storage**, use **lifecycle management** to move older images to the **Cool and Archive tiers**, and copy the first 120 TB with **Azure Data Box**, so storage grows **without a SAN** and old images cost less.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| About 120 TB and growing<br>Older images rarely accessed<br>SAN near end of life | Replatform the storage and archive | Azure Blob Storage<br>Hot, Cool and Archive tiers<br>Lifecycle management<br>Azure Data Box | Grows without buying a SAN<br>Old images on cheaper tiers<br>120 TB too large to copy over the network quickly |

### 2.3 Intranet and file servers

**Question:** The intranet is a legacy SharePoint 2013 farm, and each department has shared drives on file servers. What would you recommend?

问题：内网是一套旧的 SharePoint 2013，各部门的共享盘放在文件服务器上。你会推荐什么？

**Answer:** <mark class="kb-memorize">Following the case, I would **Replatform** the intranet to **SharePoint Online** and the shared drives to **Azure Files**, so the team stops running **SharePoint and file servers** and the clinics reach them from anywhere.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Legacy SharePoint 2013 farm<br>File servers with shared drives | Replatform | SharePoint Online<br>Azure Files<br>Azure File Sync | No servers to patch<br>Access from every clinic |

### 2.4 Patient portal

**Question:** The patient portal was built 8 years ago in PHP and MySQL and runs on a single VM, with performance issues during peak usage in the evenings and on weekends. What would you recommend?

问题：患者门户是 8 年前用 PHP 和 MySQL 做的，跑在一台虚拟机上，晚上和周末高峰时段有性能问题。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would **Refactor** the portal to **Azure App Service** with **autoscale** and move its database to **Azure Database for MySQL**, so it **scales out at peak times**, has no single VM to fail, and the team no longer patches servers.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Single VM, single point of failure<br>Slow at peak times, evenings and weekends<br>Needs to become scalable and cloud-native | Refactor | Azure App Service<br>Autoscale<br>Azure Database for MySQL | Scales out at peak, scales in after<br>Managed PaaS, no OS to patch<br>Longer maintenance windows allowed, overnight or weekend |

### 2.5 Scheduling and billing

**Question:** Scheduling and billing is a thick client talking to an on-prem application server and SQL database, and the vendor roadmap suggests a SaaS version in 12 to 18 months. What would you recommend?

问题：排班和计费系统是装在诊所电脑上的胖客户端，连本地的应用服务器和 SQL 数据库。厂商路线图显示 12 到 18 个月后会有 SaaS 版本。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would **Retain** it, or **Rehost** only the database if the data center closes first, and **Replace** it with the vendor's **SaaS version** when it arrives in 12 to 18 months, so we **do not migrate it twice**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Thick client on clinic PCs<br>Vendor SaaS in 12 to 18 months | Retain, then Replace<br>Rehost the database only if needed | Vendor SaaS | Avoid migrating twice<br>No big investment in a system about to be replaced |

## 3. Security & Compliance

### 3.1 PHIPA and patient data

**Question:** MapleCare is subject to PHIPA. All patient data must remain in Canada, with strong access controls, auditing and detailed logging of all access to patient data. What would you recommend?

问题：MapleCare 受 PHIPA 约束。所有病人数据必须留在加拿大，要有严格的访问控制和审计，对病人数据的每次访问都要详细记录。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would assign **Azure Policy allowed locations** so resources can only go to **Canada Central and Canada East**, give access through **Azure RBAC**, and send all logs to a **Log Analytics workspace** with **Microsoft Sentinel**, which gives the privacy officer and the yearly audit their **evidence**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Patient data must stay in Canada<br>Strong access controls and auditing<br>Logging of all access to patient data<br>Yearly third-party security audit | Governance guardrails before migration | Azure Policy<br>Azure RBAC<br>Log Analytics workspace<br>Microsoft Sentinel | Other regions are denied<br>Least privilege<br>One audit trail as evidence |

### 3.2 Patching and segmentation

**Question:** Servers are patched inconsistently, and there is limited network segmentation inside the data center. What would you recommend?

问题：服务器补丁打得不一致，数据中心内部网络分段不够。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would patch on a schedule with **Azure Update Manager** and separate the **web, app and data tiers** into their own subnets with **network security groups**, behind **Azure Firewall** in the hub.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Inconsistent patching<br>Limited network segmentation | Security baseline | Azure Update Manager<br>Network security groups<br>Azure Firewall | Automated, consistent patching<br>Each tier only reaches the next one |

## 4. Operations & Monitoring

### 4.1 Monitoring and manual processes

**Question:** Monitoring tools are fragmented, and most processes are manual, such as DR tests, patch cycles and backup verification. What would you recommend?

问题：监控工具分散，大部分流程靠手工，比如灾备演练、补丁周期和备份验证。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would bring servers, network and application logs into **Azure Monitor** and one **Log Analytics workspace**, and deploy everything with **Infrastructure as Code** such as **Bicep** through **automated pipelines**, so monitoring is in one place and changes are repeatable.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Separate tools for servers, network and application logs<br>Manual DR tests, patch cycles, backup verification | Central monitoring and automation | Azure Monitor<br>Log Analytics workspace<br>Bicep<br>Azure Pipelines | One view, one set of alerts<br>Repeatable deployments<br>Fewer custom scripts |

## 5. Constraints & Challenges

### 5.1 Clinics and the network

**Question:** Clinics must keep fast and reliable access to the EMR. Today all 18 clinics connect to head office over an MPLS WAN. What would you recommend?

问题：诊所必须能快速、稳定地访问 EMR。现在 18 家诊所都通过 MPLS 广域网连到总部。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would connect the clinics to Azure with **ExpressRoute** through the **existing MPLS provider** as the primary link, because it is **private with stable latency**, and keep a **site-to-site VPN** as the **cheaper backup** and for small clinics.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| EMR critical 24x7 for all clinics<br>Hub-and-spoke MPLS WAN, single internet breakout | Hybrid connectivity | Azure ExpressRoute<br>Azure VPN Gateway, site-to-site VPN | Private, stable latency, SLA<br>VPN cheap, quick, backup |

### 5.2 Skill gaps

**Question:** The IT team has limited cloud experience and needs training on Infrastructure as Code, automation and cloud security. What would you recommend?

问题：IT 团队云经验不足，需要学习基础设施即代码、自动化和云安全。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would train the team on **Microsoft Learn** paths, start from the **Azure landing zone accelerator** instead of building from scratch, and let them practise on the **pilot migrations** in Phase 3 before the **core workloads**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Limited cloud experience<br>Need IaC, automation, cloud security | Training and pilot first | Microsoft Learn<br>Azure landing zone accelerator | Learn on non-critical apps<br>Accelerator gives a tested baseline |

## 6. Target Cloud Architecture (High-Level Vision)

### 6.1 Before any workload moves

**Question:** The executives expect a landing zone approach: a central, standardized cloud environment with Prod and Non-prod subscriptions, a hub-and-spoke network, and centralized security, identity and logging. What would you build before migrating any workload?

问题：管理层要求采用 landing zone：一个集中、标准化的云环境，有生产和非生产订阅、中心辐射型网络，以及集中的安全、身份和日志。迁移任何工作负载之前，你会先建什么？

**Answer:** <mark class="kb-memorize">I would build the **landing zone** first, in Phase 2, through code with the **Azure landing zone accelerator**: **management groups** with **Prod and Non-prod subscriptions**, a **hub-and-spoke network**, Microsoft Entra ID and Azure Policy, so every workload lands in a place that is **already secured and governed**.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Fragmented environment from acquisitions<br>No central security, identity or logging | Landing zone, Phase 2 | Azure landing zone accelerator<br>Management groups<br>Prod and Non-prod subscriptions<br>Hub-and-spoke virtual networks | Guardrails before workloads<br>Repeatable through code<br>Platform landing zone shared, application landing zones per workload |

## 7. Migration Phases

### 7.1 Assessment

**Question:** MapleCare has about 120 VMs from several acquisitions. Phase 1 asks you to inventory all workloads, dependencies and data flows. What would you recommend?

问题：MapleCare 有约 120 台来自多次收购的虚拟机。第 1 阶段要求清点所有工作负载、依赖关系和数据流。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would deploy the **Azure Migrate appliance** to discover the 120 VMs, run an **assessment** for **readiness, right size and cost**, and use **dependency analysis** to group servers into **migration waves**, starting with a pilot.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| About 120 VMs, fragmented from acquisitions<br>Dependencies unknown | Discover and assess, Phase 1 | Azure Migrate appliance<br>Assessment<br>Dependency analysis | Readiness for Azure<br>Right size and monthly cost<br>Dependent servers move in the same wave |

### 7.2 Cost after migration

**Question:** In Phase 5 the case asks you to right-size resources, enable autoscaling and evaluate cost optimization opportunities. What would you recommend?

问题：第 5 阶段要求调整资源规格、开启自动扩缩、评估成本优化机会。你会推荐什么？

**Answer:** <mark class="kb-memorize">I would **right-size** VMs with **Azure Advisor**, use **Azure Reservations** and **Azure Hybrid Benefit** for the steady workloads like the EMR, and set **budgets** with **tags** in **Microsoft Cost Management** to keep spending visible.</mark>

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| Resources sized for on-prem peaks<br>Cloud spending can grow unnoticed | Optimize, Phase 5 | Azure Advisor<br>Azure Reservations<br>Azure Hybrid Benefit<br>Microsoft Cost Management budgets | Size from real usage<br>Discounts for steady workloads, reuse licenses<br>Budgets and tags show who spends what |
