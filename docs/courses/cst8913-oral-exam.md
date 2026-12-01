---
title: "CST8913 Oral Exam: MapleCare Case"
description: "CST8913 final oral exam case: the professor's MapleCare Health Network case study (published 2026-11-27), headings in the order of the document, descriptions in his own words; practice questions are on their own page. Local review page, not for publishing."
ms.date: 2026-11-30
---

# CST8913 Oral Exam: MapleCare Case

## 0. Case Tree

<div class="kb-numbered">

### 1 Current State

#### 1.1 Organization overview

- Head office in Ottawa
  - Small on-premises data center
- **18** outpatient clinics across Ontario
- **~900** employees
  - Doctors
  - Nurses
  - Admin staff
  - IT
- **Grown via acquisitions**
  - Each clinic used its own IT
  - The environment is still fragmented
- The Board approved a **3-year** digital transformation program

#### 1.2 Current IT landscape

- Data center and infrastructure
  - **Single data center** at head office
  - 8 VMware ESXi hosts
  - One shared SAN
  - **~120 VMs**, Windows and Linux
  - Backup via tape plus nightly disk-to-disk
- Network
  - Hub-and-spoke MPLS WAN from every clinic to HQ
  - Single internet breakout at HQ
  - **No SD-WAN**
- Identity
  - One AD forest with **two domains**, one from an acquisition
  - Some SaaS apps use Entra ID for SSO
  - Many users still have **separate local accounts** in legacy apps

#### 1.3 Key applications

- EMR
  - Vendor-provided, hosted on-premises
  - 4 Windows app servers
  - 2 SQL Server cluster nodes
  - Integrated with lab systems and billing
  - Used by all clinics
  - **Critical 24x7**
  - <mark class="kb-memorize">**RPO < 1 hour** and **RTO < 2 hours**</mark>
- PACS
  - X-rays, ultrasounds and other imaging
  - **~120 TB** and growing
  - Older images are **rarely accessed**
- Intranet and collaboration
  - Legacy SharePoint 2013 farm
  - File servers with shared drives for each department
- Public website and patient portal
  - Hosted by an external web hosting provider
  - Portal in PHP and MySQL on a **single VM**
  - Built 8 years ago
  - **Performance issues** at peak, evenings and weekends
- Scheduling and billing
  - Thick client on clinic PCs
  - On-premises application server and SQL database
  - Vendor **SaaS version in 12–18 months**

#### 1.4 Security and compliance

- Subject to **PHIPA**
- Requirements
  - <mark class="kb-memorize">All patient data **must remain in Canada**</mark>
  - Strong access controls and auditing
  - Yearly third-party security audit
- Current issues
  - **Inconsistent patching** of servers
  - **Limited network segmentation** inside the data center
  - **Manual** user provisioning and deprovisioning

#### 1.5 Operations and monitoring

- **8-person** IT team
  - 3 infrastructure admins
  - 2 network engineers
  - 1 security analyst
  - 2 application support specialists
- **Fragmented monitoring** tools
  - Servers
  - Network
  - Application logs
- Most processes are **manual**
  - DR tests
  - Patch cycles
  - Backup verification

### 2 Drivers, Goals and Scope

#### 2.1 Business drivers

- Reduce data center risk and cost
  - **SAN near end-of-life**
  - Expensive hardware and support renewals
  - Rising power and cooling costs
- Improve availability and resilience
  - Single data center is a **single point of failure**
  - Limited DR
  - **No secondary site** for failover
- Enable innovation
  - Analytics for patient outcomes
  - Mobile apps for patients
    - Appointment reminders
    - Telehealth
- Standardize and simplify IT
  - Fewer technologies and custom scripts
  - Infrastructure as Code and automated deployments
  - Cloud-first for new projects

#### 2.2 Migration goals

- Move most workloads over **24–30 months**
- **Decommission** the on-premises data center
- **High availability** for EMR and the patient portal
- Modernize the patient portal to cloud-native
- Centralized
  - Logging
  - Monitoring
  - Security controls
- Backup and DR across regions, **still within Canada**

#### 2.3 Scope

- In scope
  - EMR application and database
  - PACS, at least its storage and archive
  - Intranet
  - File servers
  - Patient portal
  - Scheduling and billing database
- Later or out of scope
  - Non-critical tools and legacy apps that might be retired
  - Very old archive data

### 3 Constraints and Challenges

- Data residency
  - Patient data must stay in **Canadian regions**
- Downtime limits
  - <mark class="kb-memorize">EMR **at most 2 hours** planned downtime for cutover</mark>
  - Patient portal can take overnight or weekend windows
- Third-party EMR vendor
  - Supports EMR on-premises or on **IaaS VMs only**
  - No SaaS option yet
  - Must be involved in migration and performance testing
  - Charges consulting fees
- Network connectivity
  - Clinics need **fast and reliable** access to EMR
  - VPN or ExpressRoute for hybrid connectivity
- Skill gaps
  - **Limited cloud experience**
  - Training on IaC, automation and cloud security
- Compliance and audit
  - The **privacy officer** must approve the plan
  - Detailed logging of all access to patient data

### 4 Target Cloud Architecture

#### 4.1 Landing zone approach

- Multiple subscriptions, **Prod** and **Non-prod**
- <mark class="kb-memorize">**Hub-and-spoke** or VNet peering model</mark>
- Centralized
  - Security
  - Identity
  - Logging

#### 4.2 Identity and access

- **Entra ID** as the primary identity provider
- Hybrid identity with on-premises AD for a while
- **RBAC** for admins and apps

#### 4.3 Networking

- Hybrid connectivity from the clinics
  - Site-to-site VPN
  - Or private dedicated connectivity, **ExpressRoute**
- **Firewalls** and **NSGs**
- Segmentation between web, app and data tiers

#### 4.4 Application strategies (6/7 Rs)

- The Rs
  - **Rehost**, move as is, lift and shift
  - **Replatform**, move to PaaS with minimal code changes
  - **Refactor**, modernize the code
  - **Rebuild**, build again cloud-native
  - **Replace**, switch to a SaaS product
  - **Retain**, keep as is for now
  - **Retire**, switch off
- Each application
  - EMR
    - <mark class="kb-memorize">**Rehost** first, later **Refactor** reporting to PaaS</mark>
  - PACS
    - **Replatform** the storage and archive
  - File servers
    - **Replatform** to cloud file services
  - Intranet
    - SharePoint Online, a SaaS, so **Replace**
  - Patient portal
    - **Refactor** or **Rebuild** as cloud-native
  - Scheduling and billing
    - **Retain**, then **Replace** with the vendor's SaaS
  - Legacy low-value apps
    - **Retire**

#### 4.5 Data, backup and DR

- Cloud-native backup and snapshots
- <mark class="kb-memorize">**Geo-redundant** storage across **Canadian regions**</mark>
- RPO and RTO defined for each workload

#### 4.6 Security and governance

- Encryption at rest and in transit
- Key management with **Key Vault**
- Logging
- **SIEM** integration
- Alerting
- Guardrails
  - Naming
  - Tagging
  - <mark class="kb-memorize">**Allowed regions**</mark>

#### 4.7 Operations and automation

- **Infrastructure as Code**, Bicep or Terraform
- Automated pipelines for application updates
- Automated
  - Patching
  - Scaling
  - Monitoring alerts

### 5 Migration Phases

#### 5.1 Assessment and discovery

- Inventory
  - All workloads
  - Dependencies
  - Data flows
- Classify apps by the **6/7 Rs**
- Identify technical and business risks

#### 5.2 Landing zone and foundation

- Build
  - Identity
  - Networking
  - Security baseline
  - Subscriptions
- Connectivity from the clinics to the cloud

#### 5.3 Pilot migrations

- **Non-critical** apps first
  - EMR test environment
  - Small internal tools
- Validate
  - Performance
  - Monitoring
  - Backup

#### 5.4 Core workload migrations

- **EMR** and database with a carefully planned cutover
- **PACS** storage and archive
- **Patient portal**, modernize and migrate

#### 5.5 Optimization and decommission

- Right-size, autoscaling where appropriate
- Cost optimization
- **Decommission** on-premises workloads and hardware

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

## 2. Case Figure

![The MapleCare case on one page: its 11 sections as dashed groups, read left to right, from the current state (organization, IT landscape, key applications, security and compliance, operations), to why and what moves (business drivers, goals and scope, what moves at once, constraints), to how (target cloud architecture, migration phases).](media/cst8913/maplecare-case.png)
