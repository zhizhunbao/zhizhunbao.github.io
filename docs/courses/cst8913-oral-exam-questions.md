---
title: "CST8913 Oral Exam: MapleCare Questions"
description: "Practice questions for the CST8913 final oral exam, one problem from the professor's MapleCare case each, grouped by his case sections in his order; each answer is one sentence to say and a table of Problem, Recommend, Azure and Why. Local review page, not for publishing."
ms.date: 2026-12-01
---

# CST8913 Oral Exam: MapleCare Questions

## 1. Current State

### 1.1 SAN and the single data center

**Question:** The SAN is near end of life, and the single data center has no secondary site. What would you recommend?

**Answer:**

- **Migrate to Azure**
- Azure Backup, geo-redundant storage, Azure Site Recovery, second Canadian region
- No SAN refresh, no single point of failure

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>SAN near end of life</li><li>Single data center</li><li>No secondary site</li><li>Tape and nightly backups</li></ul> | <ul><li>Migrate, then back up and replicate across Canadian regions</li></ul> | <ul><li>Azure Backup</li><li>Geo-redundant storage</li><li>Azure Site Recovery</li></ul> | <ul><li>No SAN refresh</li><li>Two regions, no single point of failure</li><li>Automated backups instead of tape</li></ul> |

### 1.2 Identity

**Question:** MapleCare has two AD domains, local accounts in legacy apps, and manual provisioning. What would you recommend?

**Answer:**

- **Hybrid identity**
- Microsoft Entra ID, Microsoft Entra Connect, Azure RBAC
- Single sign-on, one account, role-based access

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Two AD domains</li><li>Local accounts in legacy apps</li><li>Manual provisioning and deprovisioning</li></ul> | <ul><li>Hybrid identity</li></ul> | <ul><li>Microsoft Entra ID</li><li>Microsoft Entra Connect</li><li>Azure RBAC</li></ul> | <ul><li>One identity, single sign-on</li><li>Disable one account, access gone everywhere</li><li>Role-based access for admins and apps</li></ul> |

### 1.3 EMR

**Question:** The EMR vendor supports IaaS VMs only, and the EMR needs RPO under 1 hour and RTO under 2 hours. What would you recommend?

**Answer:**

- **Rehost**
- Azure Migrate, Azure VMs, Azure Site Recovery
- Vendor supports IaaS only, continuous replication, 2-hour cutover, Canada East for RPO and RTO

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Vendor supports on-prem or IaaS VMs only</li><li>Critical 24x7, used by all clinics</li><li>RPO under 1 hour, RTO under 2 hours</li><li>At most 2 hours of downtime for cutover</li></ul> | <ul><li>Rehost</li><li>Later, Refactor reporting to PaaS</li></ul> | <ul><li>Azure Migrate</li><li>Azure Virtual Machines</li><li>SQL Server on Azure VMs</li><li>Azure Site Recovery</li></ul> | <ul><li>No code change, so the vendor still supports it</li><li>Continuous replication keeps the cutover short</li><li>Replica in Canada East meets RPO and RTO</li></ul> |

### 1.4 PACS

**Question:** PACS holds about 120 TB of images, and older images are rarely accessed. What would you recommend?

**Answer:**

- **Replatform storage**
- Azure Blob Storage, Cool and Archive tiers, lifecycle management, Azure Data Box
- No SAN, cheaper old images

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 TB and growing</li><li>Older images rarely accessed</li><li>SAN near end of life</li></ul> | <ul><li>Replatform the storage and archive</li></ul> | <ul><li>Azure Blob Storage</li><li>Hot, Cool and Archive tiers</li><li>Lifecycle management</li><li>Azure Data Box</li></ul> | <ul><li>Grows without buying a SAN</li><li>Old images on cheaper tiers</li><li>120 TB too large to copy over the network quickly</li></ul> |

### 1.5 Intranet and file servers

**Question:** The intranet is SharePoint 2013, and departments use file servers. What would you recommend?

**Answer:**

- **Replatform**
- SharePoint Online, Azure Files
- No servers to patch, access from every clinic

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Legacy SharePoint 2013 farm</li><li>File servers with shared drives</li></ul> | <ul><li>Replatform</li></ul> | <ul><li>SharePoint Online</li><li>Azure Files</li><li>Azure File Sync</li></ul> | <ul><li>No servers to patch</li><li>Access from every clinic</li></ul> |

### 1.6 Patient portal

**Question:** The patient portal runs on a single VM and is slow at peak times. What would you recommend?

**Answer:**

- **Refactor**
- Azure App Service, autoscale, Azure Database for MySQL
- Scale out at peak, no single VM, managed PaaS

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Single VM, single point of failure</li><li>Slow at peak times, evenings and weekends</li><li>Needs to become scalable and cloud-native</li></ul> | <ul><li>Refactor</li></ul> | <ul><li>Azure App Service</li><li>Autoscale</li><li>Azure Database for MySQL</li></ul> | <ul><li>Scales out at peak, scales in after</li><li>Managed PaaS, no OS to patch</li><li>Longer maintenance windows allowed, overnight or weekend</li></ul> |

### 1.7 Scheduling and billing

**Question:** The scheduling and billing vendor will offer SaaS in 12 to 18 months. What would you recommend?

**Answer:**

- **Retain, then Replace**
- Vendor SaaS in 12 to 18 months
- Avoid migrating twice

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Thick client on clinic PCs</li><li>Vendor SaaS in 12 to 18 months</li></ul> | <ul><li>Retain, then Replace</li><li>Rehost the database only if needed</li></ul> | <ul><li>Vendor SaaS</li></ul> | <ul><li>Avoid migrating twice</li><li>No big investment in a system about to be replaced</li></ul> |

### 1.8 PHIPA and patient data

**Question:** Under PHIPA, patient data must stay in Canada and every access must be logged. What would you recommend?

**Answer:**

- **Governance guardrails**
- Azure Policy allowed locations, Canada Central and Canada East, Azure RBAC, Log Analytics, Microsoft Sentinel
- Data stays in Canada, least privilege, audit evidence

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Patient data must stay in Canada</li><li>Strong access controls and auditing</li><li>Logging of all access to patient data</li><li>Yearly third-party security audit</li></ul> | <ul><li>Governance guardrails before migration</li></ul> | <ul><li>Azure Policy</li><li>Azure RBAC</li><li>Log Analytics workspace</li><li>Microsoft Sentinel</li></ul> | <ul><li>Other regions are denied</li><li>Least privilege</li><li>One audit trail as evidence</li></ul> |

### 1.9 Patching and segmentation

**Question:** Patching is inconsistent, and the network has little segmentation. What would you recommend?

**Answer:**

- **Security baseline**
- Azure Update Manager, network security groups, Azure Firewall
- Scheduled patching, web, app and data tiers separated

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Inconsistent patching</li><li>Limited network segmentation</li></ul> | <ul><li>Security baseline</li></ul> | <ul><li>Azure Update Manager</li><li>Network security groups</li><li>Azure Firewall</li></ul> | <ul><li>Automated, consistent patching</li><li>Each tier only reaches the next one</li></ul> |

### 1.10 Monitoring and manual processes

**Question:** Monitoring tools are fragmented, and most processes are manual. What would you recommend?

**Answer:**

- **Central monitoring and automation**
- Azure Monitor, Log Analytics, Bicep, pipelines
- One view, repeatable deployments

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Separate tools for servers, network and application logs</li><li>Manual DR tests, patch cycles, backup verification</li></ul> | <ul><li>Central monitoring and automation</li></ul> | <ul><li>Azure Monitor</li><li>Log Analytics workspace</li><li>Bicep</li><li>Azure Pipelines</li></ul> | <ul><li>One view, one set of alerts</li><li>Repeatable deployments</li><li>Fewer custom scripts</li></ul> |

## 2. Drivers, Goals and Scope

### 2.1 Business drivers

**Question:** Why does MapleCare want to move to the cloud?

**Answer:**

- **Four drivers**
- Reduce data center risk and cost, improve availability and resilience, enable innovation, standardize and simplify IT
- No SAN refresh, second region, analytics and telehealth, Infrastructure as Code

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>SAN near end of life</li><li>Rising power and cooling costs</li><li>Single data center, single point of failure</li><li>Fragmented IT, custom scripts</li></ul> | <ul><li>Move most workloads to the cloud in 24 to 30 months</li><li>Decommission the data center</li></ul> | <ul><li>Azure VMs and PaaS services</li><li>Two Canadian regions</li><li>Bicep</li></ul> | <ul><li>Reduce Data Center Risk & Cost</li><li>Improve Availability & Resilience</li><li>Enable Innovation</li><li>Standardize & Simplify IT</li></ul> |

### 2.2 Scope

**Question:** Why not move everything at once, and what stays out of scope?

**Answer:**

- **Phased migration**
- Azure Migrate dependency analysis, pilot first, migration waves
- Lower risk, learn first, Retire legacy apps, old archives offline

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>EMR critical, 2-hour downtime limit</li><li>Dependencies between apps</li><li>Limited cloud skills</li><li>Low-value legacy apps, very old archive data</li></ul> | <ul><li>Pilot first, then core workloads</li><li>Retire low-value legacy apps</li><li>Keep very old archive data offline, accessible on request</li></ul> | <ul><li>Azure Migrate dependency analysis</li><li>Migration waves</li></ul> | <ul><li>Lower risk</li><li>Learn on non-critical apps</li><li>No effort on what will be retired</li></ul> |

## 3. Constraints and Challenges

### 3.1 Clinics and the network

**Question:** The 18 clinics need fast, reliable access to the EMR. What would you recommend?

**Answer:**

- **Hybrid connectivity**
- ExpressRoute via the MPLS provider, site-to-site VPN as backup
- Private, stable latency, VPN cheap

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>EMR critical 24x7 for all clinics</li><li>Hub-and-spoke MPLS WAN, single internet breakout</li></ul> | <ul><li>Hybrid connectivity</li></ul> | <ul><li>Azure ExpressRoute</li><li>Azure VPN Gateway, site-to-site VPN</li></ul> | <ul><li>Private, stable latency, SLA</li><li>VPN cheap, quick, backup</li></ul> |

### 3.2 Skill gaps

**Question:** The IT team has limited cloud skills. What would you recommend?

**Answer:**

- **Training and pilot first**
- Microsoft Learn, Azure landing zone accelerator
- Learn on non-critical apps, tested baseline

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Limited cloud experience</li><li>Need IaC, automation, cloud security</li></ul> | <ul><li>Training and pilot first</li></ul> | <ul><li>Microsoft Learn</li><li>Azure landing zone accelerator</li></ul> | <ul><li>Learn on non-critical apps</li><li>Accelerator gives a tested baseline</li></ul> |

## 4. Target Cloud Architecture

### 4.1 Before any workload moves

**Question:** What would you build before migrating any workload?

**Answer:**

- **Landing zone in Phase 2**
- Azure landing zone accelerator, management groups, Prod and Non-prod subscriptions, hub-and-spoke, Microsoft Entra ID, Azure Policy
- Guardrails before workloads

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Fragmented environment from acquisitions</li><li>No central security, identity or logging</li></ul> | <ul><li>Landing zone, Phase 2</li></ul> | <ul><li>Azure landing zone accelerator</li><li>Management groups</li><li>Prod and Non-prod subscriptions</li><li>Hub-and-spoke virtual networks</li></ul> | <ul><li>Guardrails before workloads</li><li>Repeatable through code</li><li>Platform landing zone shared, application landing zones per workload</li></ul> |

## 5. Migration Phases

### 5.1 Assessment

**Question:** How would you assess the 120 VMs before migrating?

**Answer:**

- **Discover and assess**
- Azure Migrate appliance, assessment, dependency analysis
- Readiness, right size, cost, migration waves

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 VMs, fragmented from acquisitions</li><li>Dependencies unknown</li></ul> | <ul><li>Discover and assess, Phase 1</li></ul> | <ul><li>Azure Migrate appliance</li><li>Assessment</li><li>Dependency analysis</li></ul> | <ul><li>Readiness for Azure</li><li>Right size and monthly cost</li><li>Dependent servers move in the same wave</li></ul> |

### 5.2 Cost after migration

**Question:** How would you control cost after migration?

**Answer:**

- **Optimize in Phase 5**
- Azure Advisor, Azure Reservations, Azure Hybrid Benefit, budgets and tags
- Right size, discounts, visible spending

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Resources sized for on-prem peaks</li><li>Cloud spending can grow unnoticed</li></ul> | <ul><li>Optimize, Phase 5</li></ul> | <ul><li>Azure Advisor</li><li>Azure Reservations</li><li>Azure Hybrid Benefit</li><li>Microsoft Cost Management budgets</li></ul> | <ul><li>Size from real usage</li><li>Discounts for steady workloads, reuse licenses</li><li>Budgets and tags show who spends what</li></ul> |

## 6. All Answers

**1.1 SAN and the single data center**

- **Migrate to Azure**
- Azure Backup, geo-redundant storage, Azure Site Recovery, second Canadian region
- No SAN refresh, no single point of failure

**1.2 Identity**

- **Hybrid identity**
- Microsoft Entra ID, Microsoft Entra Connect, Azure RBAC
- Single sign-on, one account, role-based access

**1.3 EMR**

- **Rehost**
- Azure Migrate, Azure VMs, Azure Site Recovery
- Vendor supports IaaS only, continuous replication, 2-hour cutover, Canada East for RPO and RTO

**1.4 PACS**

- **Replatform storage**
- Azure Blob Storage, Cool and Archive tiers, lifecycle management, Azure Data Box
- No SAN, cheaper old images

**1.5 Intranet and file servers**

- **Replatform**
- SharePoint Online, Azure Files
- No servers to patch, access from every clinic

**1.6 Patient portal**

- **Refactor**
- Azure App Service, autoscale, Azure Database for MySQL
- Scale out at peak, no single VM, managed PaaS

**1.7 Scheduling and billing**

- **Retain, then Replace**
- Vendor SaaS in 12 to 18 months
- Avoid migrating twice

**1.8 PHIPA and patient data**

- **Governance guardrails**
- Azure Policy allowed locations, Canada Central and Canada East, Azure RBAC, Log Analytics, Microsoft Sentinel
- Data stays in Canada, least privilege, audit evidence

**1.9 Patching and segmentation**

- **Security baseline**
- Azure Update Manager, network security groups, Azure Firewall
- Scheduled patching, web, app and data tiers separated

**1.10 Monitoring and manual processes**

- **Central monitoring and automation**
- Azure Monitor, Log Analytics, Bicep, pipelines
- One view, repeatable deployments

**2.1 Business drivers**

- **Four drivers**
- Reduce data center risk and cost, improve availability and resilience, enable innovation, standardize and simplify IT
- No SAN refresh, second region, analytics and telehealth, Infrastructure as Code

**2.2 Scope**

- **Phased migration**
- Azure Migrate dependency analysis, pilot first, migration waves
- Lower risk, learn first, Retire legacy apps, old archives offline

**3.1 Clinics and the network**

- **Hybrid connectivity**
- ExpressRoute via the MPLS provider, site-to-site VPN as backup
- Private, stable latency, VPN cheap

**3.2 Skill gaps**

- **Training and pilot first**
- Microsoft Learn, Azure landing zone accelerator
- Learn on non-critical apps, tested baseline

**4.1 Before any workload moves**

- **Landing zone in Phase 2**
- Azure landing zone accelerator, management groups, Prod and Non-prod subscriptions, hub-and-spoke, Microsoft Entra ID, Azure Policy
- Guardrails before workloads

**5.1 Assessment**

- **Discover and assess**
- Azure Migrate appliance, assessment, dependency analysis
- Readiness, right size, cost, migration waves

**5.2 Cost after migration**

- **Optimize in Phase 5**
- Azure Advisor, Azure Reservations, Azure Hybrid Benefit, budgets and tags
- Right size, discounts, visible spending
