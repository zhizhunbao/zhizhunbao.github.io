---
title: "CST8913 Oral Exam: MapleCare Questions"
description: "Practice questions for the CST8913 final oral exam, one problem from the professor's MapleCare case each, grouped by his case sections in his order; each with a table of Problem, Recommend, Azure and Why, and all answers in three short lines at the end for reading aloud. Local review page, not for publishing."
ms.date: 2026-12-01
---

# CST8913 Oral Exam: MapleCare Questions

## 1. Current State

### 1.1 SAN and the single data center

**Question:** The **SAN is near end of life**, and the single data center has **no secondary site**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>SAN near end of life</li><li>Single data center</li><li>No secondary site</li><li>Tape and nightly backups</li></ul> | <ul><li>Migrate, then back up and replicate across Canadian regions</li></ul> | <ul><li>Azure Backup and snapshots</li><li>Geo-redundant storage</li><li>Azure Site Recovery</li></ul> | <ul><li>No SAN refresh</li><li>Two regions, no single point of failure</li><li>Automated backups instead of tape</li></ul> |

### 1.2 Identity

**Question:** MapleCare has **two AD domains**, **local accounts** in legacy apps, and **manual provisioning**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Two AD domains</li><li>Local accounts in legacy apps</li><li>Manual provisioning and deprovisioning</li></ul> | <ul><li>Hybrid identity</li></ul> | <ul><li>Microsoft Entra ID</li><li>Integrate with on-prem AD</li><li>Azure RBAC</li></ul> | <ul><li>One identity, single sign-on</li><li>Disable one account, access gone everywhere</li><li>Role-based access for admins and apps</li></ul> |

### 1.3 EMR

**Question:** The EMR vendor supports **IaaS VMs only**, and the EMR needs **RPO under 1 hour** and **RTO under 2 hours**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>4 Windows app servers (IIS + .NET), 2 SQL Server cluster nodes</li><li>Critical 24x7, used by all clinics</li><li>Integrated with lab systems and billing</li><li>RPO under 1 hour, RTO under 2 hours</li><li>At most 2 hours of downtime for cutover</li><li>Vendor supports on-prem or IaaS VMs only</li><li>Vendor in migration and performance testing, consulting fees</li></ul> | <ul><li>Rehost</li><li>Later, Refactor reporting to PaaS</li></ul> | <ul><li>Azure Migrate</li><li>Azure Virtual Machines</li><li>SQL Server on Azure VMs</li><li>Availability zones</li><li>Azure Load Balancer</li><li>Azure Site Recovery</li></ul> | <ul><li>No code change, so the vendor still supports it</li><li>Continuous replication keeps the cutover short</li><li>Availability zones and load balancer keep it highly available</li><li>Replica in Canada East meets RPO and RTO</li><li>RPO = maximum data loss, RTO = maximum time to restore</li></ul> |

### 1.4 PACS

**Question:** PACS holds about **120 TB** of images, and older images are **rarely accessed**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 TB and growing</li><li>Older images rarely accessed</li><li>SAN near end of life</li></ul> | <ul><li>Replatform the storage and archive</li></ul> | <ul><li>Azure Blob Storage</li><li>Hot, Cool and Archive tiers</li><li>Lifecycle management</li><li>Azure Data Box</li></ul> | <ul><li>Grows without buying a SAN</li><li>Old images on cheaper tiers</li><li>120 TB too large to copy over the network quickly</li></ul> |

### 1.5 Intranet and file servers

**Question:** The intranet is **SharePoint 2013**, and departments use **file servers**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Legacy SharePoint 2013 farm</li><li>File servers with shared drives</li></ul> | <ul><li>Replatform</li></ul> | <ul><li>SharePoint Online</li><li>Azure Files</li><li>Azure File Sync</li></ul> | <ul><li>No servers to patch</li><li>Access from every clinic</li></ul> |

### 1.6 Patient portal

**Question:** The patient portal runs on a **single VM** and is **slow at peak times**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Public website hosted by an external provider</li><li>Single VM, single point of failure</li><li>Slow at peak times, evenings and weekends</li><li>Needs to become scalable and cloud-native</li></ul> | <ul><li>Refactor</li></ul> | <ul><li>Azure App Service</li><li>Autoscale</li><li>Azure Database for MySQL</li></ul> | <ul><li>Scales out at peak, scales in after</li><li>No single VM, high availability</li><li>Managed PaaS, no OS to patch</li><li>Longer maintenance windows allowed, overnight or weekend</li></ul> |

### 1.7 Scheduling and billing

**Question:** The scheduling and billing vendor will offer **SaaS in 12 to 18 months**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Thick client on clinic PCs</li><li>On-prem application server and SQL database</li><li>Database in scope for migration</li><li>Vendor SaaS in 12 to 18 months</li></ul> | <ul><li>Rehost the application server and database</li><li>Replace with the vendor SaaS later</li></ul> | <ul><li>Azure Virtual Machines</li><li>SQL Server on Azure VMs</li><li>Vendor SaaS</li></ul> | <ul><li>In scope, minimal change</li><li>No big investment in a system about to be replaced</li><li>Server and database stay together, low latency</li></ul> |

### 1.8 PHIPA and patient data

**Question:** Under **PHIPA**, patient data must **stay in Canada** and every access must be **logged**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Patient data must stay in Canada</li><li>Strong access controls and auditing</li><li>Yearly third-party security audit</li><li>Migration plan approved by the privacy officer</li><li>Logging of all access to patient data</li></ul> | <ul><li>Governance guardrails before migration</li></ul> | <ul><li>Azure RBAC</li><li>Azure Key Vault</li><li>Log Analytics workspace</li><li>Microsoft Sentinel</li><li>Azure Policy for allowed regions, tags and naming</li></ul> | <ul><li>Least privilege</li><li>Encryption at rest and in transit</li><li>One audit trail as evidence</li><li>Other regions are denied</li><li>Evidence for the privacy officer</li></ul> |

### 1.9 Patching and segmentation

**Question:** **Patching is inconsistent**, and the network has **little segmentation**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Inconsistent patching</li><li>Limited network segmentation</li></ul> | <ul><li>Security baseline</li></ul> | <ul><li>Azure Update Manager</li><li>Network security groups</li><li>Azure Firewall</li></ul> | <ul><li>Automated, consistent patching</li><li>Each tier only reaches the next one</li></ul> |

### 1.10 Monitoring and manual processes

**Question:** **Monitoring tools are fragmented**, and most processes are **manual**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Separate tools for servers, network and application logs</li><li>Manual DR tests, patch cycles, backup verification</li></ul> | <ul><li>Central monitoring and automation</li></ul> | <ul><li>Azure Monitor</li><li>Log Analytics workspace</li><li>Bicep or Terraform</li><li>Azure Pipelines</li></ul> | <ul><li>One view, one set of alerts</li><li>Repeatable deployments</li><li>Fewer custom scripts</li></ul> |

## 2. Drivers, Goals and Scope

### 2.1 Business drivers

**Question:** Why does MapleCare want to **move to the cloud**?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Mid-sized healthcare organization, Ontario, 18 clinics, about 900 employees</li><li>SAN near end of life</li><li>Rising power and cooling costs</li><li>Single data center, single point of failure</li><li>Fragmented IT, custom scripts</li></ul> | <ul><li>Move most workloads to the cloud in 24 to 30 months</li><li>Decommission the data center</li></ul> | <ul><li>Azure VMs and PaaS services</li><li>Two Canadian regions</li><li>Bicep</li></ul> | <ul><li>Reduce Data Center Risk & Cost</li><li>CapEx to OpEx, pay for what you use</li><li>Improve Availability & Resilience</li><li>Enable Innovation</li><li>Standardize & Simplify IT</li></ul> |

### 2.2 Scope

**Question:** Why not move **everything at once**, and what stays **out of scope**?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>EMR critical, 2-hour downtime limit</li><li>Dependencies between apps</li><li>Limited cloud skills</li><li>Low-value legacy apps, very old archive data</li></ul> | <ul><li>Pilot first, then core workloads</li><li>Retire low-value legacy apps</li><li>Keep very old archive data offline, accessible on request</li></ul> | <ul><li>Azure Migrate dependency analysis</li><li>Migration waves</li></ul> | <ul><li>Lower risk</li><li>Learn on non-critical apps</li><li>No effort on what will be retired</li></ul> |

## 3. Constraints and Challenges

### 3.1 Clinics and the network

**Question:** The **18 clinics** need **fast, reliable access** to the EMR. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>EMR critical 24x7 for all clinics</li><li>Hub-and-spoke MPLS WAN, single internet breakout</li></ul> | <ul><li>Hybrid connectivity</li></ul> | <ul><li>Azure ExpressRoute</li><li>Azure VPN Gateway, site-to-site VPN</li></ul> | <ul><li>Private, stable latency, SLA</li><li>VPN cheap, quick, backup</li></ul> |

### 3.2 Skill gaps

**Question:** The IT team has **limited cloud skills**. What would you recommend?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Limited cloud experience</li><li>Need IaC, automation, cloud security</li></ul> | <ul><li>Training and pilot first</li></ul> | <ul><li>Microsoft Learn</li><li>Azure landing zone accelerator</li></ul> | <ul><li>Learn on non-critical apps</li><li>Accelerator gives a tested baseline</li></ul> |

## 4. Target Cloud Architecture

### 4.1 Before any workload moves

**Question:** What would you build **before migrating any workload**?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Fragmented environment from acquisitions</li><li>No central security, identity or logging</li></ul> | <ul><li>Landing zone</li></ul> | <ul><li>Azure landing zone accelerator</li><li>Management groups</li><li>Prod and Non-prod subscriptions</li><li>Hub-and-spoke virtual networks</li></ul> | <ul><li>Guardrails before workloads</li><li>Repeatable through code</li><li>Platform landing zone shared, application landing zones per workload</li></ul> |

### 4.2 Networking

**Question:** How would you **design the network** for MapleCare in the cloud?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Hub-and-spoke MPLS WAN</li><li>Single internet breakout</li><li>Limited network segmentation</li></ul> | <ul><li>Hub-and-spoke network</li><li>Hybrid connectivity</li><li>Segmentation between tiers</li></ul> | <ul><li>Hub-and-spoke virtual networks</li><li>Azure ExpressRoute</li><li>Site-to-site VPN</li><li>Azure Firewall</li><li>Network security groups</li></ul> | <ul><li>Central control in the hub</li><li>Private, stable link for clinics</li><li>Each tier only reaches the next one</li></ul> |

### 4.3 Application strategies

**Question:** What are the **6/7 Rs**, and which one fits each **application**?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Every application needs a migration strategy</li><li>Classify apps by the 6/7 Rs</li></ul> | <ul><li>Rehost, move as is</li><li>Replatform, small changes to use cloud services</li><li>Refactor, change code to fit PaaS</li><li>Rebuild, new cloud-native code</li><li>Replace, switch to SaaS</li><li>Retire, switch off</li><li>Retain, keep for now</li></ul> | <ul><li>Azure Migrate</li><li>Azure Files, Azure Blob Storage</li><li>Azure App Service</li><li>Azure Database for MySQL</li><li>SharePoint Online, vendor SaaS</li></ul> | <ul><li>Rehost the EMR, vendor supports IaaS only</li><li>Replatform file servers and PACS storage</li><li>Refactor or Rebuild the patient portal</li><li>Replace scheduling and billing with vendor SaaS</li><li>Retire low-value legacy apps</li><li>Retain very old archive data offline</li></ul> |

## 5. Migration Phases

### 5.1 Migration phases

**Question:** Walk me through the **migration phases**.

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Most workloads move over 24 to 30 months</li><li>Not everything moves at once</li></ul> | <ul><li>Assessment & Discovery</li><li>Landing Zone & Foundation</li><li>Pilot Migrations</li><li>Core Workload Migrations</li><li>Optimization & Decommission</li></ul> | <ul><li>Azure Migrate assessment</li><li>Azure landing zone accelerator</li><li>Azure Migrate test migration</li><li>Azure Migrate replication and cutover</li><li>Azure Advisor</li></ul> | <ul><li>Know what you have</li><li>Guardrails first</li><li>Learn on non-critical apps, validate performance, monitoring and backup</li><li>Careful cutover for EMR, PACS, portal</li><li>Right-size, then shut down on-prem</li></ul> |

### 5.2 Assessment

**Question:** How would you **assess the 120 VMs** before migrating?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>About 120 VMs, fragmented from acquisitions</li><li>Dependencies unknown</li></ul> | <ul><li>Discover and assess</li><li>Classify each app by the 6/7 Rs</li><li>Identify technical and business risks</li></ul> | <ul><li>Azure Migrate appliance</li><li>Assessment</li><li>Dependency analysis</li></ul> | <ul><li>Readiness for Azure</li><li>Right size and monthly cost</li><li>Dependent servers move in the same wave</li><li>Each app gets its R</li><li>Risks known before migration</li></ul> |

### 5.3 Cost after migration

**Question:** How would you **control cost** after migration?

| Problem | Recommend | Azure | Why |
|---|---|---|---|
| <ul><li>Resources sized for on-prem peaks</li><li>Cloud spending can grow unnoticed</li></ul> | <ul><li>Optimize</li></ul> | <ul><li>Azure Advisor</li><li>Azure Reservations</li><li>Azure Hybrid Benefit</li><li>Microsoft Cost Management budgets</li></ul> | <ul><li>Size from real usage</li><li>Discounts for steady workloads, reuse licenses</li><li>Budgets and tags show who spends what</li></ul> |

## 6. All Answers

### 1. Current State

**1.1 SAN and the single data center**

- SAN near end of life; Single data center; No secondary site; Tape and nightly backups
- **Migrate, then back up and replicate across Canadian regions**
- Azure Backup and snapshots; Geo-redundant storage; Azure Site Recovery
- No SAN refresh; Two regions, no single point of failure; Automated backups instead of tape

**1.2 Identity**

- Two AD domains; Local accounts in legacy apps; Manual provisioning and deprovisioning
- **Hybrid identity**
- Microsoft Entra ID; Integrate with on-prem AD; Azure RBAC
- One identity, single sign-on; Disable one account, access gone everywhere; Role-based access for admins and apps

**1.3 EMR**

- 4 Windows app servers (IIS + .NET), 2 SQL Server cluster nodes; Critical 24x7, used by all clinics; Integrated with lab systems and billing; RPO under 1 hour, RTO under 2 hours; At most 2 hours of downtime for cutover; Vendor supports on-prem or IaaS VMs only; Vendor in migration and performance testing, consulting fees
- **Rehost; Later, Refactor reporting to PaaS**
- Azure Migrate; Azure Virtual Machines; SQL Server on Azure VMs; Availability zones; Azure Load Balancer; Azure Site Recovery
- No code change, so the vendor still supports it; Continuous replication keeps the cutover short; Availability zones and load balancer keep it highly available; Replica in Canada East meets RPO and RTO; RPO = maximum data loss, RTO = maximum time to restore

**1.4 PACS**

- About 120 TB and growing; Older images rarely accessed; SAN near end of life
- **Replatform the storage and archive**
- Azure Blob Storage; Hot, Cool and Archive tiers; Lifecycle management; Azure Data Box
- Grows without buying a SAN; Old images on cheaper tiers; 120 TB too large to copy over the network quickly

**1.5 Intranet and file servers**

- Legacy SharePoint 2013 farm; File servers with shared drives
- **Replatform**
- SharePoint Online; Azure Files; Azure File Sync
- No servers to patch; Access from every clinic

**1.6 Patient portal**

- Public website hosted by an external provider; Single VM, single point of failure; Slow at peak times, evenings and weekends; Needs to become scalable and cloud-native
- **Refactor**
- Azure App Service; Autoscale; Azure Database for MySQL
- Scales out at peak, scales in after; No single VM, high availability; Managed PaaS, no OS to patch; Longer maintenance windows allowed, overnight or weekend

**1.7 Scheduling and billing**

- Thick client on clinic PCs; On-prem application server and SQL database; Database in scope for migration; Vendor SaaS in 12 to 18 months
- **Rehost the application server and database; Replace with the vendor SaaS later**
- Azure Virtual Machines; SQL Server on Azure VMs; Vendor SaaS
- In scope, minimal change; No big investment in a system about to be replaced; Server and database stay together, low latency

**1.8 PHIPA and patient data**

- Patient data must stay in Canada; Strong access controls and auditing; Yearly third-party security audit; Migration plan approved by the privacy officer; Logging of all access to patient data
- **Governance guardrails before migration**
- Azure RBAC; Azure Key Vault; Log Analytics workspace; Microsoft Sentinel; Azure Policy for allowed regions, tags and naming
- Least privilege; Encryption at rest and in transit; One audit trail as evidence; Other regions are denied; Evidence for the privacy officer

**1.9 Patching and segmentation**

- Inconsistent patching; Limited network segmentation
- **Security baseline**
- Azure Update Manager; Network security groups; Azure Firewall
- Automated, consistent patching; Each tier only reaches the next one

**1.10 Monitoring and manual processes**

- Separate tools for servers, network and application logs; Manual DR tests, patch cycles, backup verification
- **Central monitoring and automation**
- Azure Monitor; Log Analytics workspace; Bicep or Terraform; Azure Pipelines
- One view, one set of alerts; Repeatable deployments; Fewer custom scripts

### 2. Drivers, Goals and Scope

**2.1 Business drivers**

- Mid-sized healthcare organization, Ontario, 18 clinics, about 900 employees; SAN near end of life; Rising power and cooling costs; Single data center, single point of failure; Fragmented IT, custom scripts
- **Move most workloads to the cloud in 24 to 30 months; Decommission the data center**
- Azure VMs and PaaS services; Two Canadian regions; Bicep
- Reduce Data Center Risk & Cost; CapEx to OpEx, pay for what you use; Improve Availability & Resilience; Enable Innovation; Standardize & Simplify IT

**2.2 Scope**

- EMR critical, 2-hour downtime limit; Dependencies between apps; Limited cloud skills; Low-value legacy apps, very old archive data
- **Pilot first, then core workloads; Retire low-value legacy apps; Keep very old archive data offline, accessible on request**
- Azure Migrate dependency analysis; Migration waves
- Lower risk; Learn on non-critical apps; No effort on what will be retired

### 3. Constraints and Challenges

**3.1 Clinics and the network**

- EMR critical 24x7 for all clinics; Hub-and-spoke MPLS WAN, single internet breakout
- **Hybrid connectivity**
- Azure ExpressRoute; Azure VPN Gateway, site-to-site VPN
- Private, stable latency, SLA; VPN cheap, quick, backup

**3.2 Skill gaps**

- Limited cloud experience; Need IaC, automation, cloud security
- **Training and pilot first**
- Microsoft Learn; Azure landing zone accelerator
- Learn on non-critical apps; Accelerator gives a tested baseline

### 4. Target Cloud Architecture

**4.1 Before any workload moves**

- Fragmented environment from acquisitions; No central security, identity or logging
- **Landing zone**
- Azure landing zone accelerator; Management groups; Prod and Non-prod subscriptions; Hub-and-spoke virtual networks
- Guardrails before workloads; Repeatable through code; Platform landing zone shared, application landing zones per workload

**4.2 Networking**

- Hub-and-spoke MPLS WAN; Single internet breakout; Limited network segmentation
- **Hub-and-spoke network; Hybrid connectivity; Segmentation between tiers**
- Hub-and-spoke virtual networks; Azure ExpressRoute; Site-to-site VPN; Azure Firewall; Network security groups
- Central control in the hub; Private, stable link for clinics; Each tier only reaches the next one

**4.3 Application strategies**

- Every application needs a migration strategy; Classify apps by the 6/7 Rs
- **Rehost, move as is; Replatform, small changes to use cloud services; Refactor, change code to fit PaaS; Rebuild, new cloud-native code; Replace, switch to SaaS; Retire, switch off; Retain, keep for now**
- Azure Migrate; Azure Files, Azure Blob Storage; Azure App Service; Azure Database for MySQL; SharePoint Online, vendor SaaS
- Rehost the EMR, vendor supports IaaS only; Replatform file servers and PACS storage; Refactor or Rebuild the patient portal; Replace scheduling and billing with vendor SaaS; Retire low-value legacy apps; Retain very old archive data offline

### 5. Migration Phases

**5.1 Migration phases**

- Most workloads move over 24 to 30 months; Not everything moves at once
- **Assessment & Discovery; Landing Zone & Foundation; Pilot Migrations; Core Workload Migrations; Optimization & Decommission**
- Azure Migrate assessment; Azure landing zone accelerator; Azure Migrate test migration; Azure Migrate replication and cutover; Azure Advisor
- Know what you have; Guardrails first; Learn on non-critical apps, validate performance, monitoring and backup; Careful cutover for EMR, PACS, portal; Right-size, then shut down on-prem

**5.2 Assessment**

- About 120 VMs, fragmented from acquisitions; Dependencies unknown
- **Discover and assess; Classify each app by the 6/7 Rs; Identify technical and business risks**
- Azure Migrate appliance; Assessment; Dependency analysis
- Readiness for Azure; Right size and monthly cost; Dependent servers move in the same wave; Each app gets its R; Risks known before migration

**5.3 Cost after migration**

- Resources sized for on-prem peaks; Cloud spending can grow unnoticed
- **Optimize**
- Azure Advisor; Azure Reservations; Azure Hybrid Benefit; Microsoft Cost Management budgets
- Size from real usage; Discounts for steady workloads, reuse licenses; Budgets and tags show who spends what
