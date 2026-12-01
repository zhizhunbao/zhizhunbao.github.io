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

**Answer:** I would move the workloads to Azure instead of **renewing the SAN**, replace tape with **Azure Backup** on **geo-redundant storage**, and replicate critical systems to a **second Canadian region** with **Azure Site Recovery**, which removes the **single point of failure**.

答案：我会把工作负载迁到 Azure，不再更换 SAN；用 Azure Backup 加异地冗余存储代替磁带；用 Azure Site Recovery 把关键系统复制到加拿大的第二个区域，这样就消除了单点故障。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>SAN near end of life</li><li>Single data center</li><li>No secondary site</li><li>Tape and nightly backups</li></ul> | <ul><li>Migrate, then back up and replicate across Canadian regions</li></ul> | <ul><li>Azure Backup</li><li>Geo-redundant storage</li><li>Azure Site Recovery</li></ul> | <ul><li>No SAN refresh</li><li>Two regions, no single point of failure</li><li>Automated backups instead of tape</li></ul> |

### 1.2 Identity

**Question:** MapleCare has one Active Directory forest with two domains, many users have separate local accounts in legacy apps, and user provisioning and deprovisioning is manual. What would you recommend?

问题：MapleCare 有一个 AD 林、两个域，很多用户在旧应用里还有单独的本地账户，账户的开通和停用都靠手工。你会推荐什么？

**Answer:** I would make **Microsoft Entra ID** the primary identity provider, sync on-prem AD to it with **Microsoft Entra Connect** for **hybrid identity**, move apps to **single sign-on**, and give admins and apps access through **RBAC**.

答案：我会把 Microsoft Entra ID 作为主要身份提供者，用 Microsoft Entra Connect 把本地 AD 同步过去，实现混合身份；应用改用单点登录；管理员和应用的权限通过 RBAC 分配。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Two AD domains</li><li>Local accounts in legacy apps</li><li>Manual provisioning and deprovisioning</li></ul> | <ul><li>Hybrid identity</li></ul> | <ul><li>Microsoft Entra ID</li><li>Microsoft Entra Connect</li><li>Azure RBAC</li></ul> | <ul><li>One identity, single sign-on</li><li>Disable one account, access gone everywhere</li><li>Role-based access for admins and apps</li></ul> |

## 2. Key Applications

### 2.1 EMR

**Question:** The EMR vendor officially supports running EMR on-prem or on IaaS VMs, with no full SaaS option yet. The EMR requires less than 1 hour RPO and less than 2 hours RTO, and the cutover can have at most 2 hours of planned downtime. What would you recommend?

问题：EMR 厂商只支持本地或 IaaS 虚拟机，还没有 SaaS 版本。EMR 要求 RPO 小于 1 小时、RTO 小于 2 小时，切换时计划停机最多 2 小时。你会推荐什么？

**Answer:** Because the vendor supports **IaaS VMs only**, I would **Rehost** the EMR to **Azure VMs** with **Azure Migrate continuous replication**, a test migration and a rollback plan to fit the **2-hour cutover**, and protect it with **Azure Site Recovery** to Canada East to meet the **RPO and RTO**.

答案：因为厂商只支持 IaaS 虚拟机，我会把 EMR 重新托管（Rehost）到 Azure 虚拟机：用 Azure Migrate 持续复制，先做测试迁移，准备回退方案，把切换控制在 2 小时内；再用 Azure Site Recovery 复制到 Canada East，满足 RPO 和 RTO。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Vendor supports on-prem or IaaS VMs only</li><li>Critical 24x7, used by all clinics</li><li>RPO under 1 hour, RTO under 2 hours</li><li>At most 2 hours of downtime for cutover</li></ul> | <ul><li>Rehost</li><li>Later, Refactor reporting to PaaS</li></ul> | <ul><li>Azure Migrate</li><li>Azure Virtual Machines</li><li>SQL Server on Azure VMs</li><li>Azure Site Recovery</li></ul> | <ul><li>No code change, so the vendor still supports it</li><li>Continuous replication keeps the cutover short</li><li>Replica in Canada East meets RPO and RTO</li></ul> |

### 2.2 PACS

**Question:** PACS stores X-rays and ultrasounds, about 120 TB and growing. It is mostly accessed during business hours, and older images are rarely accessed. What would you recommend?

问题：PACS 存放 X 光和超声影像，约 120 TB 而且还在增长。主要在工作时间访问，旧影像很少访问。你会推荐什么？

**Answer:** I would **Replatform** the PACS storage and archive to **Azure Blob Storage**, use **lifecycle management** to move older images to the **Cool and Archive tiers**, and copy the first 120 TB with **Azure Data Box**, so storage grows **without a SAN** and old images cost less.

答案：我会把 PACS 的存储和归档平台迁移（Replatform）到 Azure Blob Storage，用生命周期管理把旧影像自动移到冷层和存档层，最初的 120 TB 用 Azure Data Box 搬运。这样存储增长不再依赖 SAN，旧影像也更便宜。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 TB and growing</li><li>Older images rarely accessed</li><li>SAN near end of life</li></ul> | <ul><li>Replatform the storage and archive</li></ul> | <ul><li>Azure Blob Storage</li><li>Hot, Cool and Archive tiers</li><li>Lifecycle management</li><li>Azure Data Box</li></ul> | <ul><li>Grows without buying a SAN</li><li>Old images on cheaper tiers</li><li>120 TB too large to copy over the network quickly</li></ul> |

### 2.3 Intranet and file servers

**Question:** The intranet is a legacy SharePoint 2013 farm, and each department has shared drives on file servers. What would you recommend?

问题：内网是一套旧的 SharePoint 2013，各部门的共享盘放在文件服务器上。你会推荐什么？

**Answer:** Following the case, I would **Replatform** the intranet to **SharePoint Online** and the shared drives to **Azure Files**, so the team stops running **SharePoint and file servers** and the clinics reach them from anywhere.

答案：按案例的建议，我会把内网平台迁移（Replatform）到 SharePoint Online，把部门共享盘迁到 Azure Files。这样团队不用再维护 SharePoint 和文件服务器，各诊所在哪里都能访问。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Legacy SharePoint 2013 farm</li><li>File servers with shared drives</li></ul> | <ul><li>Replatform</li></ul> | <ul><li>SharePoint Online</li><li>Azure Files</li><li>Azure File Sync</li></ul> | <ul><li>No servers to patch</li><li>Access from every clinic</li></ul> |

### 2.4 Patient portal

**Question:** The patient portal was built 8 years ago in PHP and MySQL and runs on a single VM, with performance issues during peak usage in the evenings and on weekends. What would you recommend?

问题：患者门户是 8 年前用 PHP 和 MySQL 做的，跑在一台虚拟机上，晚上和周末高峰时段有性能问题。你会推荐什么？

**Answer:** I would **Refactor** the portal to **Azure App Service** with **autoscale** and move its database to **Azure Database for MySQL**, so it **scales out at peak times**, has no single VM to fail, and the team no longer patches servers.

答案：我会把门户重构（Refactor）到带自动扩缩的 Azure App Service，数据库迁到 Azure Database for MySQL。这样高峰时段能自动扩容，不再有单台虚拟机故障的风险，团队也不用再给服务器打补丁。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Single VM, single point of failure</li><li>Slow at peak times, evenings and weekends</li><li>Needs to become scalable and cloud-native</li></ul> | <ul><li>Refactor</li></ul> | <ul><li>Azure App Service</li><li>Autoscale</li><li>Azure Database for MySQL</li></ul> | <ul><li>Scales out at peak, scales in after</li><li>Managed PaaS, no OS to patch</li><li>Longer maintenance windows allowed, overnight or weekend</li></ul> |

### 2.5 Scheduling and billing

**Question:** Scheduling and billing is a thick client talking to an on-prem application server and SQL database, and the vendor roadmap suggests a SaaS version in 12 to 18 months. What would you recommend?

问题：排班和计费系统是装在诊所电脑上的胖客户端，连本地的应用服务器和 SQL 数据库。厂商路线图显示 12 到 18 个月后会有 SaaS 版本。你会推荐什么？

**Answer:** I would **Retain** it, or **Rehost** only the database if the data center closes first, and **Replace** it with the vendor's **SaaS version** when it arrives in 12 to 18 months, so we **do not migrate it twice**.

答案：我会先保留（Retain）它；如果数据中心先关闭，就只把数据库重新托管（Rehost）。等 12 到 18 个月后厂商的 SaaS 版本出来，再替换（Replace）成 SaaS，避免迁移两次。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Thick client on clinic PCs</li><li>Vendor SaaS in 12 to 18 months</li></ul> | <ul><li>Retain, then Replace</li><li>Rehost the database only if needed</li></ul> | <ul><li>Vendor SaaS</li></ul> | <ul><li>Avoid migrating twice</li><li>No big investment in a system about to be replaced</li></ul> |

## 3. Security & Compliance

### 3.1 PHIPA and patient data

**Question:** MapleCare is subject to PHIPA. All patient data must remain in Canada, with strong access controls, auditing and detailed logging of all access to patient data. What would you recommend?

问题：MapleCare 受 PHIPA 约束。所有病人数据必须留在加拿大，要有严格的访问控制和审计，对病人数据的每次访问都要详细记录。你会推荐什么？

**Answer:** I would assign **Azure Policy allowed locations** so resources can only go to **Canada Central and Canada East**, give access through **Azure RBAC**, and send all logs to a **Log Analytics workspace** with **Microsoft Sentinel**, which gives the privacy officer and the yearly audit their **evidence**.

答案：我会分配 Azure Policy 的“允许的区域”，让资源只能部署在 Canada Central 和 Canada East；访问权限通过 Azure RBAC 分配；所有日志发到 Log Analytics 工作区并接入 Microsoft Sentinel，为隐私官和每年的审计提供证据。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Patient data must stay in Canada</li><li>Strong access controls and auditing</li><li>Logging of all access to patient data</li><li>Yearly third-party security audit</li></ul> | <ul><li>Governance guardrails before migration</li></ul> | <ul><li>Azure Policy</li><li>Azure RBAC</li><li>Log Analytics workspace</li><li>Microsoft Sentinel</li></ul> | <ul><li>Other regions are denied</li><li>Least privilege</li><li>One audit trail as evidence</li></ul> |

### 3.2 Patching and segmentation

**Question:** Servers are patched inconsistently, and there is limited network segmentation inside the data center. What would you recommend?

问题：服务器补丁打得不一致，数据中心内部网络分段不够。你会推荐什么？

**Answer:** I would patch on a schedule with **Azure Update Manager** and separate the **web, app and data tiers** into their own subnets with **network security groups**, behind **Azure Firewall** in the hub.

答案：我会用 Azure Update Manager 按计划打补丁；把 Web 层、应用层和数据层分到各自的子网，用网络安全组隔离，放在中心网络的 Azure Firewall 后面。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Inconsistent patching</li><li>Limited network segmentation</li></ul> | <ul><li>Security baseline</li></ul> | <ul><li>Azure Update Manager</li><li>Network security groups</li><li>Azure Firewall</li></ul> | <ul><li>Automated, consistent patching</li><li>Each tier only reaches the next one</li></ul> |

## 4. Operations & Monitoring

### 4.1 Monitoring and manual processes

**Question:** Monitoring tools are fragmented, and most processes are manual, such as DR tests, patch cycles and backup verification. What would you recommend?

问题：监控工具分散，大部分流程靠手工，比如灾备演练、补丁周期和备份验证。你会推荐什么？

**Answer:** I would bring servers, network and application logs into **Azure Monitor** and one **Log Analytics workspace**, and deploy everything with **Infrastructure as Code** such as **Bicep** through **automated pipelines**, so monitoring is in one place and changes are repeatable.

答案：我会把服务器、网络和应用日志统一收到 Azure Monitor 和一个 Log Analytics 工作区；所有资源用 Bicep 这类基础设施即代码、通过自动化管道部署。这样监控集中在一处，变更也可重复。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Separate tools for servers, network and application logs</li><li>Manual DR tests, patch cycles, backup verification</li></ul> | <ul><li>Central monitoring and automation</li></ul> | <ul><li>Azure Monitor</li><li>Log Analytics workspace</li><li>Bicep</li><li>Azure Pipelines</li></ul> | <ul><li>One view, one set of alerts</li><li>Repeatable deployments</li><li>Fewer custom scripts</li></ul> |

## 5. Constraints & Challenges

### 5.1 Clinics and the network

**Question:** Clinics must keep fast and reliable access to the EMR. Today all 18 clinics connect to head office over an MPLS WAN. What would you recommend?

问题：诊所必须能快速、稳定地访问 EMR。现在 18 家诊所都通过 MPLS 广域网连到总部。你会推荐什么？

**Answer:** I would connect the clinics to Azure with **ExpressRoute** through the **existing MPLS provider** as the primary link, because it is **private with stable latency**, and keep a **site-to-site VPN** as the **cheaper backup** and for small clinics.

答案：我会通过现有的 MPLS 运营商用 ExpressRoute 把诊所连到 Azure，作为主线路，因为它是专线、延迟稳定；再保留站点到站点 VPN，作为便宜的备份线路，也给小诊所用。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>EMR critical 24x7 for all clinics</li><li>Hub-and-spoke MPLS WAN, single internet breakout</li></ul> | <ul><li>Hybrid connectivity</li></ul> | <ul><li>Azure ExpressRoute</li><li>Azure VPN Gateway, site-to-site VPN</li></ul> | <ul><li>Private, stable latency, SLA</li><li>VPN cheap, quick, backup</li></ul> |

### 5.2 Skill gaps

**Question:** The IT team has limited cloud experience and needs training on Infrastructure as Code, automation and cloud security. What would you recommend?

问题：IT 团队云经验不足，需要学习基础设施即代码、自动化和云安全。你会推荐什么？

**Answer:** I would train the team on **Microsoft Learn** paths, start from the **Azure landing zone accelerator** instead of building from scratch, and let them practise on the **pilot migrations** in Phase 3 before the **core workloads**.

答案：我会让团队学习 Microsoft Learn 的学习路径；用 Azure 着陆区加速器起步，而不是从零搭建；让他们先在第 3 阶段的试点迁移中练手，再做核心工作负载。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Limited cloud experience</li><li>Need IaC, automation, cloud security</li></ul> | <ul><li>Training and pilot first</li></ul> | <ul><li>Microsoft Learn</li><li>Azure landing zone accelerator</li></ul> | <ul><li>Learn on non-critical apps</li><li>Accelerator gives a tested baseline</li></ul> |

## 6. Target Cloud Architecture (High-Level Vision)

### 6.1 Before any workload moves

**Question:** The executives expect a landing zone approach: a central, standardized cloud environment with Prod and Non-prod subscriptions, a hub-and-spoke network, and centralized security, identity and logging. What would you build before migrating any workload?

问题：管理层要求采用 landing zone：一个集中、标准化的云环境，有生产和非生产订阅、中心辐射型网络，以及集中的安全、身份和日志。迁移任何工作负载之前，你会先建什么？

**Answer:** I would build the **landing zone** first, in Phase 2, through code with the **Azure landing zone accelerator**: **management groups** with **Prod and Non-prod subscriptions**, a **hub-and-spoke network**, Microsoft Entra ID and Azure Policy, so every workload lands in a place that is **already secured and governed**.

答案：我会在第 2 阶段先用 Azure 着陆区加速器以代码方式建好着陆区：管理组下分生产和非生产订阅、中心辐射型网络、Microsoft Entra ID 和 Azure Policy。这样每个工作负载迁进来时，环境已经有安全和治理。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Fragmented environment from acquisitions</li><li>No central security, identity or logging</li></ul> | <ul><li>Landing zone, Phase 2</li></ul> | <ul><li>Azure landing zone accelerator</li><li>Management groups</li><li>Prod and Non-prod subscriptions</li><li>Hub-and-spoke virtual networks</li></ul> | <ul><li>Guardrails before workloads</li><li>Repeatable through code</li><li>Platform landing zone shared, application landing zones per workload</li></ul> |

## 7. Migration Phases

### 7.1 Assessment

**Question:** MapleCare has about 120 VMs from several acquisitions. Phase 1 asks you to inventory all workloads, dependencies and data flows. What would you recommend?

问题：MapleCare 有约 120 台来自多次收购的虚拟机。第 1 阶段要求清点所有工作负载、依赖关系和数据流。你会推荐什么？

**Answer:** I would deploy the **Azure Migrate appliance** to discover the 120 VMs, run an **assessment** for **readiness, right size and cost**, and use **dependency analysis** to group servers into **migration waves**, starting with a pilot.

答案：我会部署 Azure Migrate 设备发现这 120 台虚拟机，做评估得到是否能上 Azure、合适的规格和成本，再用依赖分析把服务器分成迁移批次，从试点开始。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 VMs, fragmented from acquisitions</li><li>Dependencies unknown</li></ul> | <ul><li>Discover and assess, Phase 1</li></ul> | <ul><li>Azure Migrate appliance</li><li>Assessment</li><li>Dependency analysis</li></ul> | <ul><li>Readiness for Azure</li><li>Right size and monthly cost</li><li>Dependent servers move in the same wave</li></ul> |

### 7.2 Cost after migration

**Question:** In Phase 5 the case asks you to right-size resources, enable autoscaling and evaluate cost optimization opportunities. What would you recommend?

问题：第 5 阶段要求调整资源规格、开启自动扩缩、评估成本优化机会。你会推荐什么？

**Answer:** I would **right-size** VMs with **Azure Advisor**, use **Azure Reservations** and **Azure Hybrid Benefit** for the steady workloads like the EMR, and set **budgets** with **tags** in **Microsoft Cost Management** to keep spending visible.

答案：我会用 Azure Advisor 调整虚拟机规格；对 EMR 这类稳定运行的工作负载使用 Azure 预留实例和 Azure 混合权益；在 Microsoft Cost Management 里按标签设置预算，让支出一目了然。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Resources sized for on-prem peaks</li><li>Cloud spending can grow unnoticed</li></ul> | <ul><li>Optimize, Phase 5</li></ul> | <ul><li>Azure Advisor</li><li>Azure Reservations</li><li>Azure Hybrid Benefit</li><li>Microsoft Cost Management budgets</li></ul> | <ul><li>Size from real usage</li><li>Discounts for steady workloads, reuse licenses</li><li>Budgets and tags show who spends what</li></ul> |

## 8. All Answers

**1.1 SAN and the single data center**

I would move the workloads to Azure instead of **renewing the SAN**, replace tape with **Azure Backup** on **geo-redundant storage**, and replicate critical systems to a **second Canadian region** with **Azure Site Recovery**, which removes the **single point of failure**.

**1.2 Identity**

I would make **Microsoft Entra ID** the primary identity provider, sync on-prem AD to it with **Microsoft Entra Connect** for **hybrid identity**, move apps to **single sign-on**, and give admins and apps access through **RBAC**.

**2.1 EMR**

Because the vendor supports **IaaS VMs only**, I would **Rehost** the EMR to **Azure VMs** with **Azure Migrate continuous replication**, a test migration and a rollback plan to fit the **2-hour cutover**, and protect it with **Azure Site Recovery** to Canada East to meet the **RPO and RTO**.

**2.2 PACS**

I would **Replatform** the PACS storage and archive to **Azure Blob Storage**, use **lifecycle management** to move older images to the **Cool and Archive tiers**, and copy the first 120 TB with **Azure Data Box**, so storage grows **without a SAN** and old images cost less.

**2.3 Intranet and file servers**

Following the case, I would **Replatform** the intranet to **SharePoint Online** and the shared drives to **Azure Files**, so the team stops running **SharePoint and file servers** and the clinics reach them from anywhere.

**2.4 Patient portal**

I would **Refactor** the portal to **Azure App Service** with **autoscale** and move its database to **Azure Database for MySQL**, so it **scales out at peak times**, has no single VM to fail, and the team no longer patches servers.

**2.5 Scheduling and billing**

I would **Retain** it, or **Rehost** only the database if the data center closes first, and **Replace** it with the vendor's **SaaS version** when it arrives in 12 to 18 months, so we **do not migrate it twice**.

**3.1 PHIPA and patient data**

I would assign **Azure Policy allowed locations** so resources can only go to **Canada Central and Canada East**, give access through **Azure RBAC**, and send all logs to a **Log Analytics workspace** with **Microsoft Sentinel**, which gives the privacy officer and the yearly audit their **evidence**.

**3.2 Patching and segmentation**

I would patch on a schedule with **Azure Update Manager** and separate the **web, app and data tiers** into their own subnets with **network security groups**, behind **Azure Firewall** in the hub.

**4.1 Monitoring and manual processes**

I would bring servers, network and application logs into **Azure Monitor** and one **Log Analytics workspace**, and deploy everything with **Infrastructure as Code** such as **Bicep** through **automated pipelines**, so monitoring is in one place and changes are repeatable.

**5.1 Clinics and the network**

I would connect the clinics to Azure with **ExpressRoute** through the **existing MPLS provider** as the primary link, because it is **private with stable latency**, and keep a **site-to-site VPN** as the **cheaper backup** and for small clinics.

**5.2 Skill gaps**

I would train the team on **Microsoft Learn** paths, start from the **Azure landing zone accelerator** instead of building from scratch, and let them practise on the **pilot migrations** in Phase 3 before the **core workloads**.

**6.1 Before any workload moves**

I would build the **landing zone** first, in Phase 2, through code with the **Azure landing zone accelerator**: **management groups** with **Prod and Non-prod subscriptions**, a **hub-and-spoke network**, Microsoft Entra ID and Azure Policy, so every workload lands in a place that is **already secured and governed**.

**7.1 Assessment**

I would deploy the **Azure Migrate appliance** to discover the 120 VMs, run an **assessment** for **readiness, right size and cost**, and use **dependency analysis** to group servers into **migration waves**, starting with a pilot.

**7.2 Cost after migration**

I would **right-size** VMs with **Azure Advisor**, use **Azure Reservations** and **Azure Hybrid Benefit** for the steady workloads like the EMR, and set **budgets** with **tags** in **Microsoft Cost Management** to keep spending visible.
