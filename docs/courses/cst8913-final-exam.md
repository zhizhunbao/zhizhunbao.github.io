---
title: "CST8913 Final Exam: Cheat Sheet"
description: "Cheat sheet for the CST8913 final written exam: definitions, categories and orders from the lecture decks of weeks 2 to 13 as keywords with short Chinese, the weeks after the midterm first."
ms.date: 2026-12-15
---

# CST8913 Final Exam: Cheat Sheet

★ = 小测或课件自测题里出过。1 到 5 是期中后的内容，先背；6 到 9 是期中前的。

## 1. Landing Zone (W10)

| Term | Keywords | 中文 |
|---|---|---|
| Landing zone ★ | output of a **multi-subscription** Azure environment; **pre-provisioned through code**; IaaS and PaaS both | 多订阅环境的产出，用代码预先搭好 |
| Two characteristics ★ | **Scalable** (repeatable), **Modular** (extensible) | 可扩展、模块化；不是只给某个工作负载用 |
| Platform landing zone | **centralized services**: networking, identity, management | 共享服务，由中心团队管 |
| Application landing zone | for **one application or workload**; under 'corp' or 'online' | 放应用 |
| Portal accelerator ★ | ready-made deployment; deploys **both platform and application** landing zones | 现成的部署方案，两种都部署 |

## 2. Four Operating Models (W10)

| Model | Keywords | 中文 |
|---|---|---|
| Decentralized | **least complex**; independent workloads | 最简单，各管各的 |
| Centralized ★ | **most common**; controlled production environment, central team | 最常见，中心团队管生产环境 |
| Enterprise | **entire datacenters**; many landing zones + platform foundation | 整个数据中心上云 |
| Distributed | **most complex**; blend of the others; rapid acquisition | 最复杂，收购造成的混合 |

## 3. Cost (W9)

| Term | Keywords | 中文 |
|---|---|---|
| Reserved Instances | **prepay 1 or 3 years**; up to 72% off; billing discount only; can cancel | 预付换折扣，不影响运行 |
| Azure Hybrid Benefit | **bring existing licenses** (Software Assurance) | 自带许可证 |
| Right-size | **smallest** SKU that meets performance | 够用的最小规格 |
| Horizontal over vertical | many **small** instances, autoscale | 多个小的优于一个大的 |
| Auto-shutdown | VM **not deleted**; compute cost stops | 只停机，不删除 |
| Orphaned disks | not attached to any VM, **delete** | 没挂载的磁盘，删掉 |
| Azure Policy | **enforces** tagging | 强制打标签 |
| Cost Management + Billing | **budget**, cost analysis, email alerts at thresholds | 预算、分析、到阈值发邮件 |

## 4. Application and Database Migration (W11, W12)

| Topic | Order or keywords | 中文 |
|---|---|---|
| Application: 4 steps | **set up tooling → assess → dependency analysis → plan waves** | 工具、评估、依赖、分批 |
| Wave priority | criticality, dependencies, business requirements | 关键性、依赖、业务需求 |
| Database: Pre-migration | **Discover → Assess → Convert** (schema) | 发现、评估、转换 |
| Database: Migration | **Migrate → Sync data → Cutover** | 迁移、同步、切换 |
| Database: Post-migration | **Remediate → Test → Optimize → Retire** | 修正、测试、优化、淘汰 |
| Offline migration | downtime starts **when migration starts**; test this first | 一开始就停机，先试这个 |
| Online migration | downtime **only at cutover** | 只在切换时停机 |
| Database Migration Service | fully managed; moves databases to Azure | 数据库迁移服务 |
| Self-hosted integration runtime | on a computer that reaches the **source** SQL Server and backup files | 装在源这边 |
| ETL | **Extract → Transform → Load**; staging tables = temporary | 先转换，后装载 |

## 5. Day 2 Operations (W13)

| Topic | Keywords | 中文 |
|---|---|---|
| Cloud governance | **iterative**; **complements** existing policies; start small = **minimum viable product (MVP)** | 迭代；补充而不是取代；从小做起 |
| 5 Governance disciplines | **Cost Management, Security Baseline, Resource Consistency, Identity Baseline, Deployment Acceleration** | 成本、安全、资源一致、身份、部署加速 |
| 5 Operations disciplines | **Inventory and visibility, Operational compliance, Protect and recover, Platform operations, Workload operations** | 清单、合规、保护恢复、平台、工作负载 |
| Management baseline | criticality, tools, processes; **minimum** commitment | 最低承诺 |

## 6. Cloud Basics (W2, W3)

| Term | Keywords | 中文 |
|---|---|---|
| Cloud computing ★ | delivery of **computing services over the internet** | 通过互联网提供计算服务 |
| CapEx / OpEx | up-front purchase / **pay for what you use**; cloud = **OpEx** | 一次性买 / 按用量付；云是 OpEx |
| Private / Public | **single entity** / anyone can buy | 单个组织 / 对外开放 |
| Hybrid ★ / Multi-cloud | **public + private** / **several public** providers | 公有加私有 / 多家公有 |
| IaaS ★ | **most control**, most customer responsibility; **lift and shift** | 控制最多，责任最多 |
| PaaS | provider manages **OS and middleware**; for developers | 厂商管系统，你管应用 |
| SaaS ★ | complete app, **least control**, easiest; email, finance | 成品软件，最省事 |
| Always the customer | **data, devices, accounts** | 永远归客户管 |
| Always the provider | physical hosts, network, datacenter | 永远归厂商管 |

## 7. The 5 Rs (W2, W5, W6)

| R | Keywords | 中文 |
|---|---|---|
| Rehost | lift and shift, **no code change**, fast; IaaS | 原样搬 |
| Refactor | **minimal changes** to fit **PaaS** (App Service, AKS) | 小改，用上 PaaS |
| Rearchitect | old architecture **not compatible** with cloud | 改架构 |
| Rebuild | **new code base**, cloud-native | 重写 |
| Replace | use **SaaS** instead | 换成 SaaS |

## 8. Strategy (W3)

| Topic | Keywords | 中文 |
|---|---|---|
| Migration process | **Discover → Assess → Move → Optimize**; iterative | 发现、评估、迁移、优化 |
| Motivations | **critical events** (datacenter exit), **migration** (cost savings), **innovation** (new products) | 关键事件、迁移、创新 |
| 6 Business outcomes | fiscal, agility, reach, customer engagement, performance, sustainability | 财务、敏捷、覆盖、客户、性能、可持续 |

## 9. Assessment (W4)

| Term | Keywords | 中文 |
|---|---|---|
| Azure Migrate | **readiness, sizing, cost, dependency**; appliance = **agentless** discovery | 就绪、规格、成本、依赖；无代理 |
| Ready | migrate **as-is** | 直接迁 |
| Conditionally ready | **minor changes** first | 小改再迁 |
| Not ready | **fix issues** first | 修好才能迁 |
| Readiness unknown | **insufficient metadata** | 信息不足 |

## 10. True or False Traps

| 看到 | 多半是 |
|---|---|
| only, always, never, all, replace | **False**，先找反例；例外：online migration 只在 cutover 停机、data 永远归客户管，都是 True |
| can, may, often, iterative | **True** |
| 两个相近的词 | 看有没有对调：Hybrid 和 Multi-cloud，Refactor 和 Rebuild，Offline 和 Online，Reserved 和 Hybrid Benefit |
| 顺序 | 看有没有调换：Transform 在 Load 前，Assess 在 Convert 前 |
