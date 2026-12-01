---
title: "CST8913 Oral Exam: MapleCare Case"
description: "CST8913 final oral exam case: the professor's MapleCare Health Network case study (published 2026-11-27), headings in the order of the document, descriptions in his own words, then practice questions ordered by how much the slides cover them, one keyword answer each. Local review page, not for publishing."
ms.date: 2026-11-30
---

# CST8913 Oral Exam: MapleCare Case

## 0. Case Tree

<div class="kb-numbered">

### 1 Current State

#### 1.1 Organization

- Head office
  - Ottawa, with a small on-premises data center
- Clinics
  - **18 outpatient clinics** across Ontario
- **~900 staff**
  - Doctors
  - Nurses
  - Admin staff
  - IT
- Acquisitions
  - **Grown via acquisitions**
  - Each clinic had its own IT

#### 1.2 Infrastructure

- One data center at head office
  - 8 VMware ESXi hosts
  - One shared SAN
  - **~120 VMs**
- Network
  - Hub-and-spoke MPLS WAN from every clinic to HQ
  - **No SD-WAN**
  - **Single internet breakout** at HQ
- Backup
  - **Tape** plus nightly disk-to-disk backup, stored offsite

#### 1.3 Identity

- Active Directory
  - One forest with **two domains**
  - One domain came from an acquisition
- SSO
  - Entra ID SSO **only for some SaaS apps**

#### 1.4 Applications

- EMR
  - Vendor-provided
    - 4 IIS app servers
    - 2-node SQL Server cluster
  - Used by all clinics
- PACS
  - X-rays and ultrasounds
  - **~120 TB** and growing
  - Older images are **rarely accessed**
- Intranet
  - **Legacy SharePoint 2013** farm
  - Departmental file servers
- Patient portal
  - PHP + MySQL on a **single VM**
  - Built **8 years ago**
- Scheduling and billing
  - **Thick client** on clinic PCs
  - On-premises app server and SQL database
  - Vendor SaaS version expected in **12–18 months**

#### 1.5 Operations

- **8-person** IT team
  - 3 infrastructure admins
  - 2 network engineers
  - 1 security analyst
  - 2 application support
- Separate monitoring tools for
  - Servers
  - Network
  - Application logs
- Processes **done by hand**
  - DR tests
  - Patch cycles
  - Backup verification

### 2 Business Drivers and Goals

#### 2.1 Improve availability and resilience

- High availability
  - For EMR and the patient portal
- Backup and DR
  - Across regions if possible, still within Canada

#### 2.2 Reduce data center risk and cost

- **Decommission**
  - **Close the on-premises data center**, except a minimal footprint if needed

#### 2.3 Standardize and simplify IT

- Fewer technologies
  - Reduce the number of technologies and custom scripts
- Infrastructure as Code
  - Automated deployments
- Cloud-first
  - New projects start in the cloud
- Centralized controls
  - Centralized logging
  - Centralized monitoring
  - Centralized security controls

#### 2.4 Enable innovation

- Analytics
  - Analytics for patient outcomes
- Mobile apps
  - Appointment reminders and telehealth for patients
- Modern patient portal
  - Scalable, cloud-native architecture

#### 2.5 Scope

- In scope
  - EMR
  - PACS storage and archive
  - Intranet
  - File servers
  - Patient portal
  - Scheduling and billing database
- Later or retired
  - Non-critical internal tools and legacy apps
  - Very old archive data

### 3 Problems, Constraints, Challenges and Solutions

#### 3.1 Problems

- Availability
  - Single data center is a **single point of failure**
  - Backups offsite, but **no secondary site for failover**
  - All clinic traffic goes through HQ, **no SD-WAN**
- Security
  - **Inconsistent patching** of servers
  - **Limited network segmentation** inside the data center
  - **Manual user provisioning** and deprovisioning
- Cost
  - **SAN near end-of-life**
  - Expensive hardware and support contract renewals
  - Rising power and cooling costs
- Operations
  - **Fragmented monitoring** tools
  - Manual DR tests, patch cycles and backup verification
  - Environment **still fragmented** after acquisitions
- Identity
  - Many users still have **separate local accounts** in legacy apps
- Performance
  - Patient portal on a **single VM** is **slow at peak**, evenings and weekends

#### 3.2 Constraints

- Data residency and compliance
  - All patient data **must remain in Canada** (PHIPA)
  - The **privacy officer must approve** the migration plan
  - Detailed logging of **all access to patient data**, yearly third-party security audit
- EMR availability targets
  - **Critical 24x7**
  - **RPO < 1 hour**
  - **RTO < 2 hours**
- Downtime limits
  - EMR cutover **at most 2 hours**
  - Patient portal can take **longer windows**, overnight or weekend
- Third-party EMR vendor
  - Supports only on-premises or **IaaS VMs**, **no SaaS option yet**
  - Must take part in migration and performance testing
  - **Charges consulting fees**

#### 3.3 Challenges

- Network connectivity
  - Clinics need **fast and reliable access** to EMR
- Skill gaps
  - IT team has **limited cloud experience**

#### 3.4 Solves

- <mark class="kb-memorize">Single data center is a single point of failure</mark>
  - <mark class="kb-memorize">**Availability zones** and Azure Load Balancer</mark>
  - <mark class="kb-memorize">**Azure Site Recovery** to Canada East</mark>
- No secondary site for failover
  - **Azure Backup** to a Recovery Services vault in Canada
  - **Geo-redundant storage**, both paired regions in Canada
- <mark class="kb-memorize">All clinic traffic through HQ, no SD-WAN</mark>
  - <mark class="kb-memorize">**ExpressRoute** joined to the MPLS WAN, so clinics reach Azure without passing through HQ</mark>
  - **Site-to-site VPN** as backup
- Inconsistent patching
  - **Automated patching**
- Limited network segmentation
  - Separate web, app and data tiers
  - **Azure Firewall** in the hub, **NSGs** on the subnets
- Manual user provisioning
  - **Microsoft Entra ID** with RBAC
- SAN near end-of-life
  - PACS data moves to **Blob Storage** instead of a new SAN
- Expensive hardware and support contract renewals
  - **Decommission** the on-premises data center
- Rising power and cooling costs
  - **Decommission** the data center
  - Right-size and autoscale in the cloud
- Fragmented monitoring tools
  - **Log Analytics** and **Microsoft Sentinel** in the landing zone
- Manual DR tests, patch cycles and backup verification
  - **Infrastructure as Code**, pipelines and automation
- Environment still fragmented after acquisitions
  - One landing zone with **Azure Policy** for tags and regions
- Separate local accounts in legacy apps
  - **Microsoft Entra ID** as the primary identity provider, hybrid with on-premises AD
- Patient portal slow at peak
  - **Refactor or Rebuild** as a cloud-native web app with a managed database
- <mark class="kb-memorize">Patient data must remain in Canada</mark>
  - <mark class="kb-memorize">**Azure Policy** allowed locations, Canada Central and Canada East</mark>
  - Assigned at the management group, **denies** other regions
- Privacy officer approval
  - Policy compliance report as evidence
- Logging of all access to patient data
  - **Log Analytics** and **Microsoft Sentinel**
  - Encryption at rest and in transit, **Azure Key Vault**
- Critical 24x7
  - Two or more VMs per tier across **availability zones**
  - **Azure Load Balancer** in front
  - SQL Server **Always On availability groups**
- <mark class="kb-memorize">RPO < 1 hour</mark>
  - <mark class="kb-memorize">**Azure Site Recovery** replicates continuously to Canada East</mark>
- <mark class="kb-memorize">RTO < 2 hours</mark>
  - <mark class="kb-memorize">Site Recovery **recovery plan** for a one-click failover</mark>
  - Regular **test failover** drills
- <mark class="kb-memorize">EMR cutover at most 2 hours</mark>
  - <mark class="kb-memorize">**Continuous replication** with Azure Migrate</mark>
  - <mark class="kb-memorize">**A test migration first**</mark>
  - <mark class="kb-memorize">Off-hours cutover with a **rollback plan**</mark>
- <mark class="kb-memorize">EMR vendor supports only IaaS VMs</mark>
  - <mark class="kb-memorize">**Rehost** EMR on IaaS VMs</mark>
  - The vendor takes part in the pilot and the cutover tests
- Fast and reliable clinic access to EMR
  - **ExpressRoute** through the existing MPLS provider, primary
  - **Site-to-site VPN** as backup and for small clinics
- Limited cloud experience
  - Training on **Infrastructure as Code**, automation and cloud security
  - Learn on **pilot migrations** first

### 4 Target Cloud Architecture

#### 4.1 Landing zone

- Resource organization
  - **Platform** management group
    - Identity subscription
    - Management subscription
    - Connectivity subscription, which holds the hub
  - **Landing zones** management group
    - **Corp** for internal workloads such as EMR and PACS
    - **Online** for the internet-facing patient portal
  - Subscriptions per workload
    - **Prod** and **Non-prod**
  - Network model
    - <mark class="kb-memorize">**Hub-and-spoke**, the hub holds Azure Firewall, the ExpressRoute and VPN gateways and Azure Bastion</mark>
    - One spoke VNet per workload, joined to the hub by **VNet peering**
- Identity and access
  - Cloud identity
    - **Microsoft Entra ID** as the primary identity provider
  - Hybrid identity
    - Integrate with on-premises AD for a while
  - RBAC
    - Role-based access control for admins and apps
- Networking
  - Hybrid connectivity
    - **ExpressRoute** through the existing MPLS provider, primary
    - **Site-to-site VPN** as backup and for small clinics
  - Firewalls and NSGs
    - Azure Firewall in the hub
    - NSGs on the subnets
  - Tier segmentation
    - Separate web, app and data tiers
- Security and governance
  - Encryption
    - At rest and in transit
  - Key management
    - Azure Key Vault
  - Logging
    - **Log Analytics** workspace
    - **Microsoft Sentinel** as the SIEM
  - Guardrails with **Azure Policy**
    - Allowed locations, Canada Central and Canada East
    - Required tags
- Operations and automation
  - IaC with Bicep or Terraform
    - Network
    - Resource groups
    - Policies
    - App infrastructure
  - Pipelines
    - Automated application updates
  - Automation
    - Patching
    - Scaling
    - Monitoring alerts

#### 4.2 Data, backup and DR

- Backup
  - **Azure Backup** to a Recovery Services vault in Canada
- Geo-redundancy
  - **Geo-redundant storage**, both paired regions in Canada
- DR
  - **Azure Site Recovery** to Canada East
  - **Recovery plan** for a one-click failover
  - Regular **test failover** drills
  - SQL Server **Always On availability groups**
- High availability
  - Two or more VMs per tier across **availability zones**
  - Azure Load Balancer
- RPO and RTO
  - Defined per workload, design follows them

### 5 Migration Phases

#### 5.1 Assessment and discovery

- **Azure Migrate appliance**
  - Agentless discovery of the **~120 VMware VMs**
  - Collects configuration, performance data and installed applications
- Assessment
  - **Azure readiness** of each VM
  - **Right size**, performance-based
  - **Monthly cost**
- **Dependency analysis**
  - Data flows between servers
  - Group servers, EMR = 4 app servers + 2 SQL Server nodes
- Classify
  - Choose one of the **6/7 Rs** for each app
- Risks
  - Technical risks, such as VMs not ready for Azure
  - Business risks
- **Migration waves** decide the scope
  - Pilot first
  - Group by dependencies and criticality
  - Later or retired apps wait

#### 5.2 Landing zone and foundation

- Build the landing zone
  - **Azure landing zone accelerator**, then customize
  - Allowed regions limited to Canada from day one
- Connect the clinics
  - ExpressRoute and VPN in place before any workload moves

#### 5.3 Pilot migrations

- Non-critical first
  - EMR test environment
  - Small internal tools
- Intranet
  - **Replace** with **SharePoint Online**, a SaaS
- Validate
  - Performance
  - Monitoring
  - Backup

#### 5.4 Core workload migrations

- EMR
  - **Rehost** on IaaS VMs, later refactor reporting to PaaS
- PACS
  - **Replatform** the storage and archive to **Blob Storage** with **Hot, Cool and Archive tiers**
- Patient portal
  - **Refactor or Rebuild** as a cloud-native web app with a managed database
- File servers
  - **Replatform** to Azure Files

#### 5.5 Optimization and decommission

- Right-size
  - Right-size resources, autoscaling where appropriate
- Cost
  - Evaluate cost optimization opportunities
- **Decommission**
  - Shut down on-premises workloads and hardware
- Legacy low-value apps
  - **Retire** instead of migrating
- Scheduling and billing
  - **Retain** until the vendor's SaaS version arrives, then **Replace**

</div>

## 1. MapleCare Health Network Cloud Migration Case Study

### 1.1 Organization overview

> MapleCare Health Network (MCHN) is a mid-sized healthcare organization based in Ontario, operating:
>
> - head office (Ottawa) with a small on-premises data center
> - 18 outpatient clinics across Ontario
> - ~900 employees, including doctors, nurses, admin staff, and IT
>
> MapleCare has grown via acquisitions. Each clinic previously used its own IT solutions; the central IT team has tried to standardize, but the environment is still fragmented.
>
> The Board has approved a 3-year digital transformation program with a major component being migration from on-premises infrastructure to a public cloud provider (e.g., Azure or AWS).

缩写：

- MCHN 即 MapleCare Health Network，MapleCare 医疗网络。
- IT 即 information technology，信息技术。
- AWS 即 Amazon Web Services，亚马逊云服务。

### 1.2 Current IT Landscape (On-Premises)

> - Data Center & Infrastructure
>   - Single data center at head office:
>     - 8 VMware ESXi hosts, one shared SAN
>     - Approx. 120 VMs (Windows and Linux)
>     - Backup via tape + nightly disk-to-disk backup
>   - Network:
>     - Hub-and-spoke MPLS WAN connecting all clinics to HQ
>     - Single internet breakout at HQ
>     - No SD-WAN
>   - Identity:
>     - One Active Directory forest, two domains:
>     - corp.maplecare.local (main)
>     - legacy.clinic.local (from an acquisition)
>   - Some SaaS apps use Azure AD / Entra ID for SSO, but many users still have separate local accounts in legacy apps.

缩写：

- ESXi 是 VMware 的虚拟化主机系统。
- SAN 即 Storage Area Network，存储区域网络。
- VM 即 virtual machine，虚拟机。
- MPLS 即 Multiprotocol Label Switching，多协议标签交换。
- WAN 即 wide area network，广域网。
- HQ 即 headquarters，总部。
- SD-WAN 即 Software-Defined Wide Area Network，软件定义广域网。
- AD 即 Active Directory，活动目录；林（forest）是它最大的管理边界。
- SaaS 即 Software as a Service，软件即服务。
- Azure AD 是 Entra ID 的旧名。
- SSO 即 single sign-on，单点登录。

### 1.3 Key Applications

> 1. Electronic Medical Record (EMR) System
>    - Vendor-provided, hosted on-prem:
>      - 4 Windows app servers (IIS + .NET)
>      - 2 SQL Server cluster nodes
>    - Used by all clinics; critical 24x7.
>    - Integrated with lab systems and billing.
>    - Requires < 1 hour RPO and < 2 hours RTO.
> 2. PACS (Imaging System)
>    - Stores X-rays, ultrasounds, and other imaging.
>    - Large storage footprint (~120 TB and growing).
>    - Mostly accessed during business hours; older images are rarely accessed.
> 3. Intranet & Collaboration
>    - Legacy SharePoint 2013 farm (on-prem).
>    - File servers with shared drives for each department.
> 4. Public Website & Patient Portal
>    - Currently hosted by an external web hosting provider.
>    - Patient portal built 8 years ago (PHP + MySQL) hosted on a single VM.
>    - Performance issues during peak usage (evenings and weekends).
> 5. Clinical Scheduling and Billing System
>    - Thick client installed on PCs in clinics.
>    - Client talks to an on-prem application server and SQL database.
>    - Vendor roadmap suggests SaaS version in 12–18 months.

缩写：

- EMR 即 Electronic Medical Record，电子病历。
- IIS 即 Internet Information Services，微软的 Web 服务器。
- SQL 即 Structured Query Language，结构化查询语言。
- RPO 即 recovery point objective，恢复点目标。
- RTO 即 recovery time objective，恢复时间目标。
- PACS 即 Picture Archiving and Communication System，医学影像存储与传输系统。
- TB 即 terabyte，太字节。
- PHP 即 PHP: Hypertext Preprocessor，一种 Web 编程语言。
- VM 即 virtual machine，虚拟机。
- PC 即 personal computer，个人电脑。
- SaaS 即 Software as a Service，软件即服务。

### 1.4 Security & Compliance

> - Subject to PHIPA (Ontario health information privacy), similar to HIPAA.
> - Requirements:
>   - All patient data must remain in Canada.
>   - Strong access controls and auditing.
>   - Yearly third-party security audit.
> - Current issues:
>   - Inconsistent patching of servers.
>   - Limited network segmentation inside the data center.
>   - Manual user provisioning & deprovisioning.

缩写：

- PHIPA 即 Personal Health Information Protection Act，个人健康信息保护法。
- HIPAA 即 Health Insurance Portability and Accountability Act，美国的健康保险流通与责任法案。

### 1.5 Operations & Monitoring

> - 8-person IT team:
>   - 3 infrastructure admins (VMware, storage, backups)
>   - 2 network engineers
>   - 1 security analyst
>   - 2 application support specialists
> - Monitoring tools are fragmented: separate tools for servers, network, and application logs.
> - Most processes are manual (e.g., DR tests, patch cycles, backup verification).

缩写：

- IT 即 information technology，信息技术。
- DR 即 disaster recovery，灾难恢复。

### 1.6 Business Drivers for Cloud Migration

> The Executive team wants to:
>
> 1. Reduce Data Center Risk & Cost
>    - Current SAN is near end-of-life.
>    - Renewing hardware and support contracts is expensive.
>    - Data center power and cooling costs are rising.
> 2. Improve Availability & Resilience
>    - Single data center = single point of failure.
>    - Limited DR strategy: backups stored offsite, but no secondary site for failover.
> 3. Enable Innovation
>    - Explore analytics for patient outcomes.
>    - Add mobile apps for patients (appointment reminders, telehealth).
> 4. Standardize & Simplify IT
>    - Reduce number of technologies and custom scripts.
>    - Move towards Infrastructure as Code and automated deployments.
>    - Align with “cloud-first” strategy for new projects.

缩写：

- SAN 即 Storage Area Network，存储区域网络。
- DR 即 disaster recovery，灾难恢复。
- IT 即 information technology，信息技术。

### 1.7 Migration Goals & Scope

> The Board approves a plan to move most workloads to the cloud over 24–30 months, with the following goals:
>
> - Decommission the on-prem data center by the end of the program (except for a minimal footprint if needed).
> - Achieve high availability for EMR and patient portal.
> - Modernize the patient portal to a scalable, cloud-native architecture.
> - Introduce centralized logging, monitoring, and security controls in the cloud.
> - Implement a robust backup and DR strategy in the cloud (across regions if possible, still within Canada).

缩写：

- EMR 即 Electronic Medical Record，电子病历。
- DR 即 disaster recovery，灾难恢复。

### 1.8 Not everything moves at once:

> - In-scope for Migration
>   - EMR application and database (highly critical).
>   - PACS (or at least its storage and archive).
>   - Intranet (migrate to cloud or SaaS).
>   - File servers (consider cloud storage).
>   - Patient portal (rehost or refactor).
>   - Scheduling and billing database (but note upcoming SaaS offering).
> - Potentially Out-of-Scope / Later Phases
>   - Non-critical internal tools and legacy apps that might be retired.
>   - Very old archive data that could stay offline but accessible on request.

缩写：

- EMR 即 Electronic Medical Record，电子病历。
- PACS 即 Picture Archiving and Communication System，医学影像存储与传输系统。
- SaaS 即 Software as a Service，软件即服务。

### 1.9 Constraints & Challenges

> - Data Residency: Patient data must stay in Canadian regions.
> - Downtime limits:
>   - EMR: Maximum 2 hours planned downtime for cutover.
>   - Patient portal: Can tolerate longer maintenance windows (overnight or weekend).
> - Third-party EMR vendor:
>   - Officially supports running EMR on-prem or on IaaS VMs in the cloud.
>   - No full SaaS option yet.
>   - Vendor must be involved in migration and performance testing; they charge consulting fees.
> - Network Connectivity:
>   - Clinics must maintain fast and reliable access to EMR.
>   - Consideration of VPN / ExpressRoute / Direct Connect for hybrid connectivity.
> - Skill Gaps:
>   - IT team has limited cloud experience.
>   - Need training on Infrastructure as Code, automation, and cloud security.
> - Compliance & Audit:
>   - Migration plan must be approved by the privacy officer.
>   - Detailed logging/auditing needed for all access to patient data.

缩写：

- EMR 即 Electronic Medical Record，电子病历。
- IaaS 即 Infrastructure as a Service，基础设施即服务。
- VM 即 virtual machine，虚拟机。
- SaaS 即 Software as a Service，软件即服务。
- VPN 即 virtual private network，虚拟专用网络。
- ExpressRoute 是 Azure 的专线，Direct Connect 是 AWS 的专线。
- IT 即 information technology，信息技术。

### 1.10 Target Cloud Architecture (High-Level Vision)

> Executives expect the solution to follow:
>
> 1. Landing Zone Approach
>    - Central, standardized cloud environment with:
>      - Multiple subscriptions/accounts for separation (e.g., Prod / Non-prod).
>      - Hub-and-spoke or VNet/VPC peering model.
>      - Centralized security, identity, and logging.
> 2. Identity & Access
>    - Use cloud identity (e.g., Entra ID/Azure AD) as primary identity provider.
>    - Integrate with on-prem AD for a while (hybrid identity).
>    - Implement role-based access control (RBAC) for admins and apps.
> 3. Networking
>    - Hybrid connectivity from clinics to cloud:
>      - Either site-to-site VPNs or private dedicated connectivity.
>    - Firewalls and network security groups in the cloud.
>    - Segmentation between tiers (web, app, data).
> 4. Application Strategies (6/7 Rs)
>    - EMR:
>      - Likely Rehost (lift-and-shift) initially with minimal changes.
>      - Later, possibly Refactor parts (e.g., reporting) to PaaS.
>    - Patient Portal:
>      - Strong candidate for Refactor/Rebuild into a cloud-native web app with managed database.
>    - File Servers & Intranet:
>      - Consider Replatform to cloud file services or SharePoint Online.
>    - Legacy, low-value apps:
>      - Some may be Retired instead of migrated.
> 5. Data, Backup & DR
>    - Use cloud-native backup and snapshot solutions.
>    - Geo-redundant storage (across Canadian regions) for DR.
>    - Define RPO/RTO for each workload and design accordingly.
> 6. Security & Governance
>    - Central policies for:
>      - Encryption at rest and in transit.
>      - Key management (KMS/Key Vault).
>      - Logging, SIEM integration, and alerting.
>    - Guardrails for resource deployment (naming, tagging, allowed regions).
> 7. Operations & Automation
>    - Use Infrastructure as Code (e.g., Bicep/Terraform/CloudFormation) for:
>      - Network, resource groups, security policies.
>      - App infrastructure deployments.
>    - Automated pipelines for application updates.
>    - Automated patching, scaling, and monitoring alerts.

缩写：

- Prod 即 production，生产环境。
- Non-prod 即 non-production，非生产环境。
- VNet 即 virtual network，虚拟网络。
- VPC 即 Virtual Private Cloud，AWS 的虚拟私有云。
- AD 即 Active Directory，活动目录。
- Azure AD 是 Entra ID 的旧名。
- RBAC 即 role-based access control，基于角色的访问控制。
- VPN 即 virtual private network，虚拟专用网络。
- NSG 即 network security group，网络安全组。
- EMR 即 Electronic Medical Record，电子病历。
- PaaS 即 Platform as a Service，平台即服务。
- DR 即 disaster recovery，灾难恢复。
- RPO 即 recovery point objective，恢复点目标。
- RTO 即 recovery time objective，恢复时间目标。
- KMS 即 Key Management Service，AWS 的密钥管理服务。
- SIEM 即 security information and event management，安全信息和事件管理。
- IaC 即 Infrastructure as Code，基础设施即代码。

### 1.11 Migration Phases

> 1. Assessment & Discovery
>    - Inventory all workloads, dependencies, and data flows.
>    - Classify apps (6/7 Rs).
>    - Identify technical and business risks.
> 2. Landing Zone & Foundation
>    - Build identity, networking, security baseline, and subscriptions/accounts.
>    - Set up connectivity from clinics to cloud.
> 3. Pilot Migrations
>    - Start with non-critical apps (e.g., test environment for EMR, small internal tools).
>    - Validate performance, monitoring, and backup.
> 4. Core Workload Migrations
>    - Migrate EMR and database with a carefully planned cutover.
>    - Migrate PACS storage and archive.
>    - Modernize and migrate patient portal.
> 5. Optimization & Decommission
>    - Right-size resources, enable autoscaling where appropriate.
>    - Evaluate cost optimization opportunities.
>    - Decommission on-prem workloads and hardware.

缩写：

- EMR 即 Electronic Medical Record，电子病历。
- PACS 即 Picture Archiving and Communication System，医学影像存储与传输系统。

## 2. Oral Exam Practice

### 2.1 Discover and assess the 120 VMs

**Question:** Before migrating, how would you discover and assess MapleCare's 120 VMs? What does Azure Migrate tell you?

问题：迁移之前，你怎样发现和评估 MapleCare 的 120 台虚拟机？Azure Migrate 能告诉你哪些信息？

**Answer:** <mark class="kb-memorize">I would deploy the **Azure Migrate appliance** to discover the 120 VMs, and its assessment tells me their **Azure readiness**, **right size**, **monthly cost** and **dependencies**, so I can plan **migration waves** starting with a pilot.</mark>

- **Azure Migrate appliance**
  - Agentless discovery of VMware VMs
  - Collects configuration, performance data, installed applications
- **Azure readiness**
  - Ready for Azure
  - Conditionally ready for Azure
  - Not ready for Azure
  - Readiness unknown
- **Sizing**
  - Performance-based: one month of performance history
  - As on-premises
- **Cost estimation**
  - Compute cost
  - Storage cost
- **Dependency analysis**
  - Agentless or agent-based
  - Group servers: EMR = 4 app servers + 2 SQL Server nodes
  - Nothing left behind
- **Migration waves**
  - Pilot first: EMR test environment, small internal tools
  - Group by dependencies and criticality

缩写：

- VM 即 virtual machine，虚拟机。
- EMR 即 Electronic Medical Record，电子病历。
- SQL 即 Structured Query Language，结构化查询语言。

### 2.2 Landing zone

**Question:** The executives want a landing zone. What is a landing zone, and what would MapleCare's contain?

问题：管理层要求用 landing zone。什么是 landing zone？MapleCare 的 landing zone 里应该有什么？

**Answer:** <mark class="kb-memorize">A landing zone is an environment for hosting workloads, **pre-provisioned through code** before migration; MapleCare's would have **management groups** with **Prod and Non-prod subscriptions**, a **hub-and-spoke network**, **Microsoft Entra ID** with **RBAC**, and **Azure Policy** with central logging in **Log Analytics** and **Microsoft Sentinel**.</mark>

- **Definition**
  - Environment for hosting workloads
  - Pre-provisioned through code: Bicep / Terraform
  - Built before migration: Phase 2
- **Two types**
  - Platform landing zone: network, identity, management
  - Application landing zones: EMR, patient portal
- **Resource organization**
  - Management groups
  - Subscriptions: Prod, Non-prod
- **Network**
  - Hub: Azure Firewall, Azure VPN Gateway, Azure Bastion
  - Spokes: one VNet per workload, peered
- **Identity**
  - Microsoft Entra ID
  - RBAC
- **Security and logging**
  - Azure Policy: allowed locations, required tags
  - Log Analytics workspace
  - Microsoft Sentinel
- **Operating model**
  - Today distributed: grew through acquisitions
  - Target enterprise: migrating an entire data center
- **How to deploy**
  - Azure landing zone accelerator
  - Customize

缩写：

- IaC 即 Infrastructure as Code，基础设施即代码。
- VNet 即 virtual network，虚拟网络。
- VPN 即 virtual private network，虚拟专用网络。
- RBAC 即 role-based access control，基于角色的访问控制。
- Prod 即 production，生产环境。
- Non-prod 即 non-production，非生产环境。

### 2.3 Connecting the clinics: VPN or ExpressRoute

**Question:** The 18 clinics must keep fast and reliable access to the EMR after it moves to the cloud. How would you connect the clinics and head office to the cloud? Compare VPN and ExpressRoute.

问题：EMR 上云以后，18 家诊所仍然要能快速、稳定地访问它。你会怎样把诊所和总部连到云上？请比较 VPN 和 ExpressRoute。

**Answer:** <mark class="kb-memorize">A **site-to-site VPN** is cheap and quick but runs over the **public internet** with variable latency, while **ExpressRoute** is a **private connection** with stable latency, high bandwidth and an **SLA**, so I would use **ExpressRoute through the existing MPLS provider** as the primary link for the 24x7 EMR and **VPN as backup** and for small clinics.</mark>

- **Site-to-site VPN**
  - Public internet
  - Encrypted tunnel (IPsec)
  - Cheap, set up in hours
  - Variable latency
- **Azure ExpressRoute**
  - Private connection through a provider
  - Not over the public internet
  - Stable latency, high bandwidth, SLA
  - Monthly cost, weeks to set up
- **MapleCare**
  - ExpressRoute via the existing MPLS provider: primary
  - Site-to-site VPN: backup and small clinics
- **Trade-off**
  - Expensive link only for the critical path: EMR 24x7

缩写：

- VPN 即 virtual private network，虚拟专用网络。
- IPsec 即 Internet Protocol Security，IP 安全协议。
- SLA 即 service level agreement，服务等级协议。
- MPLS 即 Multiprotocol Label Switching，多协议标签交换。
- EMR 即 Electronic Medical Record，电子病历。

### 2.4 Patient data stays in Canada

**Question:** All patient data must remain in Canada under PHIPA. How do you guarantee that in the cloud, including backups and DR?

问题：按 PHIPA 的要求，所有病人数据必须留在加拿大。在云上怎么保证这一点？备份和灾备也要算在内。

**Answer:** <mark class="kb-memorize">I would assign an **Azure Policy** of **allowed locations**, Canada Central and Canada East, at the **management group** so it **denies** deployment in any other region, keep **geo-redundant storage**, the **Site Recovery target** and the **Recovery Services vault** in Canada, and give the privacy officer the **policy compliance report** as evidence.</mark>

- **Azure Policy**
  - Allowed locations: Canada Central, Canada East
  - Assigned at management group: covers every subscription
  - Deny: blocks deployment in other regions
- **Backup and DR stay in Canada**
  - Geo-redundant storage: paired regions, both in Canada
  - Azure Site Recovery target: Canada East
  - Recovery Services vault: in Canada
- **Evidence for the privacy officer**
  - Policy compliance report

缩写：

- PHIPA 即 Personal Health Information Protection Act，安大略省个人健康信息保护法。
- DR 即 disaster recovery，灾难恢复。

### 2.5 Migration strategy for each application

**Question:** For each of MapleCare's five key applications, which migration strategy (which R) would you choose, and why?

问题：MapleCare 的五个关键应用分别用哪种迁移策略（哪个 R）？为什么？

**Answer:** <mark class="kb-memorize">I would **Rehost** the EMR because the vendor supports IaaS VMs only, **Replatform** PACS to **Azure Blob Storage** with access tiers and the file servers to **Azure Files**, **Replace** the intranet with **SharePoint Online**, **Refactor** the patient portal to **Azure App Service**, **Retain** scheduling and billing until the vendor's SaaS arrives, and **Retire** legacy low-value apps.</mark>

- **EMR**: Rehost
  - Why: vendor supports IaaS VMs only, no SaaS, 2-hour cutover
  - Later: Refactor reporting to PaaS
- **PACS**: Replatform storage
  - Azure Blob Storage
    - Hot, Cool, Archive tiers
    - Lifecycle management
  - Why: 120 TB and growing, old images rarely accessed
- **Intranet**: Replace
  - SharePoint Online, a SaaS
- **File servers**: Replatform
  - Azure Files
- **Patient Portal**: Refactor / Rebuild
  - Why: single VM, slow at peak times
  - Azure App Service + Autoscale
  - Azure Database for MySQL
- **Scheduling and Billing**: Retain, then Replace
  - Why: vendor SaaS in 12 to 18 months, avoid migrating twice
- **Legacy, low-value apps**: Retire

缩写：

- EMR 即 Electronic Medical Record，电子病历。
- PACS 即 Picture Archiving and Communication System，医学影像存储与传输系统。
- IaaS 即 Infrastructure as a Service，基础设施即服务。
- PaaS 即 Platform as a Service，平台即服务。
- SaaS 即 Software as a Service，软件即服务。
- VM 即 virtual machine，虚拟机。
- TB 即 terabyte，太字节。

### 2.6 EMR: RPO, RTO and the 2-hour cutover

**Question:** The EMR needs an RPO under 1 hour and an RTO under 2 hours, and the cutover can have at most 2 hours of downtime. What do RPO and RTO mean, and how would you meet them?

问题：EMR 要求 RPO 小于 1 小时、RTO 小于 2 小时，切换停机最多 2 小时。RPO 和 RTO 分别是什么意思？你怎么满足这些要求？

**Answer:** <mark class="kb-memorize">**RPO** is the maximum data loss measured in time and **RTO** the maximum time to restore service, so I would meet the 2-hour cutover with **continuous replication** in **Azure Migrate**, a **test migration** and a **rollback plan**, and meet the RPO and RTO with **Azure Site Recovery** to **Canada East** plus **SQL Server Always On availability groups** across **availability zones**.</mark>

- **RPO**
  - Maximum data loss, measured in time
  - EMR: lose at most the last 1 hour of data
- **RTO**
  - Maximum time to restore service
  - EMR: back online within 2 hours
- **Cutover (2-hour downtime)**
  - Continuous replication: Azure Migrate
  - Test migration first
  - Off-hours window
  - Rollback plan: keep on-premises running
- **DR (RPO and RTO)**
  - Azure Site Recovery
    - Replicate to Canada East
    - Test failover
  - SQL Server Always On availability groups
- **High availability inside the region**
  - Availability zones
  - Azure Load Balancer

缩写：

- RPO 即 recovery point objective，恢复点目标。
- RTO 即 recovery time objective，恢复时间目标。
- DR 即 disaster recovery，灾难恢复。
- EMR 即 Electronic Medical Record，电子病历。

## 3. Case Figure

![The MapleCare case on one page: its 11 sections as dashed groups, read left to right, from the current state (organization, IT landscape, key applications, security and compliance, operations), to why and what moves (business drivers, goals and scope, what moves at once, constraints), to how (target cloud architecture, migration phases).](media/cst8913/maplecare-case.png)
