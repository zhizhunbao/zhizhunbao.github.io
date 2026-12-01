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

**Answer:** Migrate to Azure; Azure Backup, geo-redundant storage, Azure Site Recovery, second Canadian region; no SAN refresh, no single point of failure.

答案：迁到 Azure；Azure Backup、异地冗余存储、Azure Site Recovery、加拿大第二区域；不换 SAN，没有单点故障。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>SAN near end of life</li><li>Single data center</li><li>No secondary site</li><li>Tape and nightly backups</li></ul> | <ul><li>Migrate, then back up and replicate across Canadian regions</li></ul> | <ul><li>Azure Backup</li><li>Geo-redundant storage</li><li>Azure Site Recovery</li></ul> | <ul><li>No SAN refresh</li><li>Two regions, no single point of failure</li><li>Automated backups instead of tape</li></ul> |

### 1.2 Identity

**Question:** MapleCare has one Active Directory forest with two domains, many users have separate local accounts in legacy apps, and user provisioning and deprovisioning is manual. What would you recommend?

问题：MapleCare 有一个 AD 林、两个域，很多用户在旧应用里还有单独的本地账户，账户的开通和停用都靠手工。你会推荐什么？

**Answer:** Hybrid identity; Microsoft Entra ID, Microsoft Entra Connect, Azure RBAC; single sign-on, one account, role-based access.

答案：混合身份；Microsoft Entra ID、Microsoft Entra Connect、Azure RBAC；单点登录、一个账户、按角色授权。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Two AD domains</li><li>Local accounts in legacy apps</li><li>Manual provisioning and deprovisioning</li></ul> | <ul><li>Hybrid identity</li></ul> | <ul><li>Microsoft Entra ID</li><li>Microsoft Entra Connect</li><li>Azure RBAC</li></ul> | <ul><li>One identity, single sign-on</li><li>Disable one account, access gone everywhere</li><li>Role-based access for admins and apps</li></ul> |

## 2. Key Applications

### 2.1 EMR

**Question:** The EMR vendor officially supports running EMR on-prem or on IaaS VMs, with no full SaaS option yet. The EMR requires less than 1 hour RPO and less than 2 hours RTO, and the cutover can have at most 2 hours of planned downtime. What would you recommend?

问题：EMR 厂商只支持本地或 IaaS 虚拟机，还没有 SaaS 版本。EMR 要求 RPO 小于 1 小时、RTO 小于 2 小时，切换时计划停机最多 2 小时。你会推荐什么？

**Answer:** Rehost; Azure Migrate, Azure VMs, Azure Site Recovery; vendor supports IaaS only, continuous replication, 2-hour cutover, Canada East for RPO and RTO.

答案：重新托管；Azure Migrate、Azure 虚拟机、Azure Site Recovery；厂商只支持 IaaS、持续复制、2 小时切换、Canada East 满足 RPO 和 RTO。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Vendor supports on-prem or IaaS VMs only</li><li>Critical 24x7, used by all clinics</li><li>RPO under 1 hour, RTO under 2 hours</li><li>At most 2 hours of downtime for cutover</li></ul> | <ul><li>Rehost</li><li>Later, Refactor reporting to PaaS</li></ul> | <ul><li>Azure Migrate</li><li>Azure Virtual Machines</li><li>SQL Server on Azure VMs</li><li>Azure Site Recovery</li></ul> | <ul><li>No code change, so the vendor still supports it</li><li>Continuous replication keeps the cutover short</li><li>Replica in Canada East meets RPO and RTO</li></ul> |

### 2.2 PACS

**Question:** PACS stores X-rays and ultrasounds, about 120 TB and growing. It is mostly accessed during business hours, and older images are rarely accessed. What would you recommend?

问题：PACS 存放 X 光和超声影像，约 120 TB 而且还在增长。主要在工作时间访问，旧影像很少访问。你会推荐什么？

**Answer:** Replatform storage; Azure Blob Storage, Cool and Archive tiers, lifecycle management, Azure Data Box; no SAN, cheaper old images.

答案：平台迁移存储；Azure Blob Storage、冷层和存档层、生命周期管理、Azure Data Box；不用 SAN，旧影像更便宜。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 TB and growing</li><li>Older images rarely accessed</li><li>SAN near end of life</li></ul> | <ul><li>Replatform the storage and archive</li></ul> | <ul><li>Azure Blob Storage</li><li>Hot, Cool and Archive tiers</li><li>Lifecycle management</li><li>Azure Data Box</li></ul> | <ul><li>Grows without buying a SAN</li><li>Old images on cheaper tiers</li><li>120 TB too large to copy over the network quickly</li></ul> |

### 2.3 Intranet and file servers

**Question:** The intranet is a legacy SharePoint 2013 farm, and each department has shared drives on file servers. What would you recommend?

问题：内网是一套旧的 SharePoint 2013，各部门的共享盘放在文件服务器上。你会推荐什么？

**Answer:** Replatform; SharePoint Online, Azure Files; no servers to patch, access from every clinic.

答案：平台迁移；SharePoint Online、Azure Files；不用打补丁，各诊所都能访问。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Legacy SharePoint 2013 farm</li><li>File servers with shared drives</li></ul> | <ul><li>Replatform</li></ul> | <ul><li>SharePoint Online</li><li>Azure Files</li><li>Azure File Sync</li></ul> | <ul><li>No servers to patch</li><li>Access from every clinic</li></ul> |

### 2.4 Patient portal

**Question:** The patient portal was built 8 years ago in PHP and MySQL and runs on a single VM, with performance issues during peak usage in the evenings and on weekends. What would you recommend?

问题：患者门户是 8 年前用 PHP 和 MySQL 做的，跑在一台虚拟机上，晚上和周末高峰时段有性能问题。你会推荐什么？

**Answer:** Refactor; Azure App Service, autoscale, Azure Database for MySQL; scale out at peak, no single VM, managed PaaS.

答案：重构；Azure App Service、自动扩缩、Azure Database for MySQL；高峰自动扩容、没有单台虚拟机、托管 PaaS。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Single VM, single point of failure</li><li>Slow at peak times, evenings and weekends</li><li>Needs to become scalable and cloud-native</li></ul> | <ul><li>Refactor</li></ul> | <ul><li>Azure App Service</li><li>Autoscale</li><li>Azure Database for MySQL</li></ul> | <ul><li>Scales out at peak, scales in after</li><li>Managed PaaS, no OS to patch</li><li>Longer maintenance windows allowed, overnight or weekend</li></ul> |

### 2.5 Scheduling and billing

**Question:** Scheduling and billing is a thick client talking to an on-prem application server and SQL database, and the vendor roadmap suggests a SaaS version in 12 to 18 months. What would you recommend?

问题：排班和计费系统是装在诊所电脑上的胖客户端，连本地的应用服务器和 SQL 数据库。厂商路线图显示 12 到 18 个月后会有 SaaS 版本。你会推荐什么？

**Answer:** Retain, then Replace; vendor SaaS in 12 to 18 months; avoid migrating twice.

答案：先保留，再替换；12 到 18 个月后的厂商 SaaS；避免迁两次。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Thick client on clinic PCs</li><li>Vendor SaaS in 12 to 18 months</li></ul> | <ul><li>Retain, then Replace</li><li>Rehost the database only if needed</li></ul> | <ul><li>Vendor SaaS</li></ul> | <ul><li>Avoid migrating twice</li><li>No big investment in a system about to be replaced</li></ul> |

## 3. Security & Compliance

### 3.1 PHIPA and patient data

**Question:** MapleCare is subject to PHIPA. All patient data must remain in Canada, with strong access controls, auditing and detailed logging of all access to patient data. What would you recommend?

问题：MapleCare 受 PHIPA 约束。所有病人数据必须留在加拿大，要有严格的访问控制和审计，对病人数据的每次访问都要详细记录。你会推荐什么？

**Answer:** Governance guardrails; Azure Policy allowed locations, Canada Central and Canada East, Azure RBAC, Log Analytics, Microsoft Sentinel; data stays in Canada, least privilege, audit evidence.

答案：治理护栏；Azure Policy 允许的区域、Canada Central 和 Canada East、Azure RBAC、Log Analytics、Microsoft Sentinel；数据留在加拿大、最小权限、审计证据。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Patient data must stay in Canada</li><li>Strong access controls and auditing</li><li>Logging of all access to patient data</li><li>Yearly third-party security audit</li></ul> | <ul><li>Governance guardrails before migration</li></ul> | <ul><li>Azure Policy</li><li>Azure RBAC</li><li>Log Analytics workspace</li><li>Microsoft Sentinel</li></ul> | <ul><li>Other regions are denied</li><li>Least privilege</li><li>One audit trail as evidence</li></ul> |

### 3.2 Patching and segmentation

**Question:** Servers are patched inconsistently, and there is limited network segmentation inside the data center. What would you recommend?

问题：服务器补丁打得不一致，数据中心内部网络分段不够。你会推荐什么？

**Answer:** Security baseline; Azure Update Manager, network security groups, Azure Firewall; scheduled patching, web, app and data tiers separated.

答案：安全基线；Azure Update Manager、网络安全组、Azure Firewall；按计划打补丁，Web 层、应用层、数据层隔离。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Inconsistent patching</li><li>Limited network segmentation</li></ul> | <ul><li>Security baseline</li></ul> | <ul><li>Azure Update Manager</li><li>Network security groups</li><li>Azure Firewall</li></ul> | <ul><li>Automated, consistent patching</li><li>Each tier only reaches the next one</li></ul> |

## 4. Operations & Monitoring

### 4.1 Monitoring and manual processes

**Question:** Monitoring tools are fragmented, and most processes are manual, such as DR tests, patch cycles and backup verification. What would you recommend?

问题：监控工具分散，大部分流程靠手工，比如灾备演练、补丁周期和备份验证。你会推荐什么？

**Answer:** Central monitoring and automation; Azure Monitor, Log Analytics, Bicep, pipelines; one view, repeatable deployments.

答案：集中监控和自动化；Azure Monitor、Log Analytics、Bicep、自动化管道；一处查看，部署可重复。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Separate tools for servers, network and application logs</li><li>Manual DR tests, patch cycles, backup verification</li></ul> | <ul><li>Central monitoring and automation</li></ul> | <ul><li>Azure Monitor</li><li>Log Analytics workspace</li><li>Bicep</li><li>Azure Pipelines</li></ul> | <ul><li>One view, one set of alerts</li><li>Repeatable deployments</li><li>Fewer custom scripts</li></ul> |

## 5. Constraints & Challenges

### 5.1 Clinics and the network

**Question:** Clinics must keep fast and reliable access to the EMR. Today all 18 clinics connect to head office over an MPLS WAN. What would you recommend?

问题：诊所必须能快速、稳定地访问 EMR。现在 18 家诊所都通过 MPLS 广域网连到总部。你会推荐什么？

**Answer:** Hybrid connectivity; ExpressRoute via the MPLS provider, site-to-site VPN as backup; private, stable latency, VPN cheap.

答案：混合连接；通过 MPLS 运营商接 ExpressRoute，站点到站点 VPN 做备份；专线、延迟稳定，VPN 便宜。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>EMR critical 24x7 for all clinics</li><li>Hub-and-spoke MPLS WAN, single internet breakout</li></ul> | <ul><li>Hybrid connectivity</li></ul> | <ul><li>Azure ExpressRoute</li><li>Azure VPN Gateway, site-to-site VPN</li></ul> | <ul><li>Private, stable latency, SLA</li><li>VPN cheap, quick, backup</li></ul> |

### 5.2 Skill gaps

**Question:** The IT team has limited cloud experience and needs training on Infrastructure as Code, automation and cloud security. What would you recommend?

问题：IT 团队云经验不足，需要学习基础设施即代码、自动化和云安全。你会推荐什么？

**Answer:** Training and pilot first; Microsoft Learn, Azure landing zone accelerator; learn on non-critical apps, tested baseline.

答案：先培训、先试点；Microsoft Learn、Azure 着陆区加速器；在非关键应用上练手，有现成的基线。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Limited cloud experience</li><li>Need IaC, automation, cloud security</li></ul> | <ul><li>Training and pilot first</li></ul> | <ul><li>Microsoft Learn</li><li>Azure landing zone accelerator</li></ul> | <ul><li>Learn on non-critical apps</li><li>Accelerator gives a tested baseline</li></ul> |

## 6. Target Cloud Architecture (High-Level Vision)

### 6.1 Before any workload moves

**Question:** The executives expect a landing zone approach: a central, standardized cloud environment with Prod and Non-prod subscriptions, a hub-and-spoke network, and centralized security, identity and logging. What would you build before migrating any workload?

问题：管理层要求采用 landing zone：一个集中、标准化的云环境，有生产和非生产订阅、中心辐射型网络，以及集中的安全、身份和日志。迁移任何工作负载之前，你会先建什么？

**Answer:** Landing zone in Phase 2; Azure landing zone accelerator, management groups, Prod and Non-prod subscriptions, hub-and-spoke, Microsoft Entra ID, Azure Policy; guardrails before workloads.

答案：第 2 阶段建着陆区；Azure 着陆区加速器、管理组、生产和非生产订阅、中心辐射型网络、Microsoft Entra ID、Azure Policy；先有护栏再迁工作负载。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Fragmented environment from acquisitions</li><li>No central security, identity or logging</li></ul> | <ul><li>Landing zone, Phase 2</li></ul> | <ul><li>Azure landing zone accelerator</li><li>Management groups</li><li>Prod and Non-prod subscriptions</li><li>Hub-and-spoke virtual networks</li></ul> | <ul><li>Guardrails before workloads</li><li>Repeatable through code</li><li>Platform landing zone shared, application landing zones per workload</li></ul> |

## 7. Migration Phases

### 7.1 Assessment

**Question:** MapleCare has about 120 VMs from several acquisitions. Phase 1 asks you to inventory all workloads, dependencies and data flows. What would you recommend?

问题：MapleCare 有约 120 台来自多次收购的虚拟机。第 1 阶段要求清点所有工作负载、依赖关系和数据流。你会推荐什么？

**Answer:** Discover and assess; Azure Migrate appliance, assessment, dependency analysis; readiness, right size, cost, migration waves.

答案：发现和评估；Azure Migrate 设备、评估、依赖分析；是否就绪、合适规格、成本、迁移批次。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 VMs, fragmented from acquisitions</li><li>Dependencies unknown</li></ul> | <ul><li>Discover and assess, Phase 1</li></ul> | <ul><li>Azure Migrate appliance</li><li>Assessment</li><li>Dependency analysis</li></ul> | <ul><li>Readiness for Azure</li><li>Right size and monthly cost</li><li>Dependent servers move in the same wave</li></ul> |

### 7.2 Cost after migration

**Question:** In Phase 5 the case asks you to right-size resources, enable autoscaling and evaluate cost optimization opportunities. What would you recommend?

问题：第 5 阶段要求调整资源规格、开启自动扩缩、评估成本优化机会。你会推荐什么？

**Answer:** Optimize in Phase 5; Azure Advisor, Azure Reservations, Azure Hybrid Benefit, budgets and tags; right size, discounts, visible spending.

答案：第 5 阶段优化；Azure Advisor、Azure 预留实例、Azure 混合权益、预算和标签；合适规格、折扣、支出可见。

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Resources sized for on-prem peaks</li><li>Cloud spending can grow unnoticed</li></ul> | <ul><li>Optimize, Phase 5</li></ul> | <ul><li>Azure Advisor</li><li>Azure Reservations</li><li>Azure Hybrid Benefit</li><li>Microsoft Cost Management budgets</li></ul> | <ul><li>Size from real usage</li><li>Discounts for steady workloads, reuse licenses</li><li>Budgets and tags show who spends what</li></ul> |

## 8. All Answers

**1.1 SAN and the single data center**

Migrate to Azure; Azure Backup, geo-redundant storage, Azure Site Recovery, second Canadian region; no SAN refresh, no single point of failure.

**1.2 Identity**

Hybrid identity; Microsoft Entra ID, Microsoft Entra Connect, Azure RBAC; single sign-on, one account, role-based access.

**2.1 EMR**

Rehost; Azure Migrate, Azure VMs, Azure Site Recovery; vendor supports IaaS only, continuous replication, 2-hour cutover, Canada East for RPO and RTO.

**2.2 PACS**

Replatform storage; Azure Blob Storage, Cool and Archive tiers, lifecycle management, Azure Data Box; no SAN, cheaper old images.

**2.3 Intranet and file servers**

Replatform; SharePoint Online, Azure Files; no servers to patch, access from every clinic.

**2.4 Patient portal**

Refactor; Azure App Service, autoscale, Azure Database for MySQL; scale out at peak, no single VM, managed PaaS.

**2.5 Scheduling and billing**

Retain, then Replace; vendor SaaS in 12 to 18 months; avoid migrating twice.

**3.1 PHIPA and patient data**

Governance guardrails; Azure Policy allowed locations, Canada Central and Canada East, Azure RBAC, Log Analytics, Microsoft Sentinel; data stays in Canada, least privilege, audit evidence.

**3.2 Patching and segmentation**

Security baseline; Azure Update Manager, network security groups, Azure Firewall; scheduled patching, web, app and data tiers separated.

**4.1 Monitoring and manual processes**

Central monitoring and automation; Azure Monitor, Log Analytics, Bicep, pipelines; one view, repeatable deployments.

**5.1 Clinics and the network**

Hybrid connectivity; ExpressRoute via the MPLS provider, site-to-site VPN as backup; private, stable latency, VPN cheap.

**5.2 Skill gaps**

Training and pilot first; Microsoft Learn, Azure landing zone accelerator; learn on non-critical apps, tested baseline.

**6.1 Before any workload moves**

Landing zone in Phase 2; Azure landing zone accelerator, management groups, Prod and Non-prod subscriptions, hub-and-spoke, Microsoft Entra ID, Azure Policy; guardrails before workloads.

**7.1 Assessment**

Discover and assess; Azure Migrate appliance, assessment, dependency analysis; readiness, right size, cost, migration waves.

**7.2 Cost after migration**

Optimize in Phase 5; Azure Advisor, Azure Reservations, Azure Hybrid Benefit, budgets and tags; right size, discounts, visible spending.
