---
title: "CST8911 Final Presentation: My Slides"
description: "CST8911 final group presentation (MagicalCompanyTechX cloud migration, Group 3, 2026-12-14): my slides 5 to 7, each with the slide, then each part of the slide as numbered English lines to read aloud (British voice) and their Chinese translation. My own practice text. Local review page, not for publishing."
ms.date: 2026-12-14
---

# CST8911 Final Presentation: My Slides

## Slide 5: Migration approach and waves

![Slide 5: Migration approach and waves](media/cst8911/slide05.png)

### 5.1 Framework, top bar（框架，上面的阶段条）

> We follow the Cloud Adoption Framework, **and** this slide is the Adopt stage.

我们按 Cloud Adoption Framework 来做，这一页是 Adopt 阶段。

### 5.2 Waves, timeline（分批，中间的时间表）

> - Wave 0 prepares the network, accounts, policies and VPN.
> - Wave 1 moves email, timesheet and accounting to SaaS.
> - Wave 2 moves the file server to Azure file shares.
> - Wave 3 moves the intranet to SharePoint Online.
> - A two-week pilot tests the data load into Azure SQL.
> - Wave 4 moves the portal to App Service **and** the database to Azure SQL.
> - Wave 5 closes the server room.

- Wave 0 准备网络、账号、策略和 VPN。
- Wave 1 把邮件、工时和财务换成 SaaS。
- Wave 2 把文件服务器搬到 Azure 文件共享。
- Wave 3 把内网搬到 SharePoint Online。
- 两周的试点，测试数据导入 Azure SQL。
- Wave 4 把门户网站搬到 App Service，数据库搬到 Azure SQL。
- Wave 5 关掉机房。

### 5.3 Strategy, right column（策略，右边一栏）

> - We retire the VMware hosts, the database server **and** Active Directory.
> - We re-purchase email, timesheet, accounting **and** the intranet as SaaS.
> - We re-platform the files, the portal **and** the database to PaaS.
> - We re-factor the nightly batch into Azure Functions.

- 淘汰 VMware 主机、数据库服务器和 Active Directory。
- 邮件、工时、财务和内网改买 SaaS。
- 文件、门户网站和数据库搬到 PaaS。
- 夜间批处理重构成 Azure Functions。

### 5.4 Note, bottom line（注意，底部一行）

> We make no portal changes during the two busy seasons or the week of February results.

两个旺季和二月出结果的那一周，门户网站不做任何改动。

## Slide 6: Six steps of service migration

![Slide 6: Six steps of service migration](media/cst8911/slide06.png)

### 6.1 Six steps, top row（六个步骤，上面一排）

> - We assess the systems, the baseline and the dependencies.
> - We select Azure with two Canadian regions.
> - We prepare the network, identity, policy and logs.
> - We plan the schedule, the owner and the rollback.
> - We copy the data, switch the app, **and then** switch DNS.
> - We validate that the counts match **and** pages load in 3 seconds.

- 评估：系统、性能基线和依赖关系。
- 选择：Azure，两个加拿大区域。
- 准备：网络、身份、策略和日志。
- 计划：时间表、负责人和回退方案。
- 迁移：复制数据、切换应用，然后切换 DNS。
- 验证：数据条数对上，页面 3 秒内打开。

### 6.2 Downtime, left box（停机时间，左下框）

> - Internal systems stop for a few hours on a weekend.
> - The portal stops on one Saturday night between March and May, within 4 hours.

- 内部系统在周末停几个小时。
- 门户网站在 3 月到 5 月的某个周六晚上停，4 小时以内。

### 6.3 Rollback, right box（回退，右下框）

> - **If** checks fail, we point DNS back to the server room.
> - We keep the old systems for 4 weeks, or 2 weeks for email.

- 检查没通过，就把 DNS 指回机房。
- 旧系统保留 4 周，邮件保留 2 周。

## Slide 7: Target architecture on Azure

![Slide 7: Target architecture on Azure](media/cst8911/slide07.png)

### 7.1 Design（架构）

> We use a hub-and-spoke design.

我们用中心辐射（hub-and-spoke）架构。

### 7.2 Hub（中心，Hub）

> The hub has the VPN Gateway **and** Azure Monitor.

中心里有 VPN 网关和 Azure Monitor。

### 7.3 Spoke 1: portal（分支 1：门户网站）

> - Application Gateway with a WAF is the only entry from the internet.
> - App Service runs the portal on 2 to 10 instances.
> - Azure SQL keeps the applicant data.
> - Blob Storage keeps data files and reports, **and** Functions loads data and builds reports every night.

- 带 WAF 的 Application Gateway 是从互联网进来的唯一入口。
- App Service 用 2 到 10 个实例运行门户网站。
- Azure SQL 存申请人的数据。
- Blob Storage 存数据文件和报表，Functions 负责导入数据并每晚生成报表。

### 7.4 Spoke 2: files（分支 2：文件）

> - The file shares open only through the VPN.
> - Azure Backup copies them every day.

- 文件共享只能通过 VPN 访问。
- Azure Backup 每天备份一次。

### 7.5 Everywhere（所有部分）

> - Entra ID, RBAC, Policy, Key Vault **and** Defender cover every part.
> - Private endpoints keep the data off the public internet.

- Entra ID、RBAC、Policy、Key Vault 和 Defender 覆盖所有部分。
- 私有终结点让数据不暴露在公网上。

### 7.6 Backup（备份）

> A backup copy stays in Canada East.

备份副本放在 Canada East。
