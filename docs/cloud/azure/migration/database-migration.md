---
title: "24.5 Database migration"
description: "Microsoft Azure, 24.5 Database migration: Business justification phase, Premigration phase (Discover, Assess), Migration phase (Migrate, Data sync and cutover), Post-migration phase (Update statistics, Remediate applications, Perform tests, Optimize)."
ms.date: 2026-12-08
---

# 24.5 Database migration

## Classification

Not written yet.

## Glossary

| Term | Definition | 中文解释 | Source |
|---|---|---|---|
| **Database migration**<br>数据库迁移 | (context) "The following tables identify the **services and tools** you can use to **plan for data migration** and complete its **various phases** successfully." | （语境）下面几张表列出了可以用来**规划数据迁移**、并顺利完成其**各个阶段**的**服务和工具**。 | [Microsoft, 2026c, para. 2](https://learn.microsoft.com/en-us/azure/dms/dms-tools-matrix#:~:text=The%20following%20tables%20identify%20the%20services%20and%20tools) |
| **Business justification phase**<br>业务论证阶段 | (context) The table's columns: "**Discover / inventory**", "**Target and SKU recommendation**" | （语境）该表的两列：“**发现 / 清点**”、“**目标和 SKU 推荐**” | [Microsoft, 2026c, "Business justification phase" section, table header](https://learn.microsoft.com/en-us/azure/dms/dms-tools-matrix#:~:text=Target%20and%20SKU%20recommendation) |
| **Premigration phase**<br>预迁移阶段 | (context) "This article provides steps to **prepare your environment** to migrate from SQL Server to **Azure SQL Database, Azure SQL Managed Instance, or SQL Server on Azure VMs**." | （语境）本文给出**准备你的环境**的步骤，以便从 SQL Server 迁移到 **Azure SQL 数据库、Azure SQL 托管实例或 Azure VM 上的 SQL Server**。 | [Microsoft, 2026a, para. 1](https://learn.microsoft.com/en-us/data-migration/sql-server/pre-migration#:~:text=This%20article%20provides%20steps%20to%20prepare%20your%20environment) |
| **Discover**<br>发现 | "In the *discover* phase, **scan the network** to **identify all SQL Server instances and features** used by your organization." | 在*发现*阶段，**扫描网络**，**找出**你的组织使用的**所有 SQL Server 实例和功能**。 | [Microsoft, 2026a, "Discover" section, para. 1](https://learn.microsoft.com/en-us/data-migration/sql-server/pre-migration#:~:text=phase%2C%20scan%20the%20network%20to%20identify%20all%20SQL%20Server%20instances) |
| **Assess**<br>评估 | "Assess your SQL Server databases to **identify migration blockers** or **compatibility issues**." | 评估你的 SQL Server 数据库，**找出迁移阻碍**或**兼容性问题**。 | [Microsoft, 2026a, "Migration steps" section, Azure SQL Managed Instance tab, bullet 5](https://learn.microsoft.com/en-us/data-migration/sql-server/pre-migration#:~:text=your%20SQL%20Server%20databases%20to%20identify%20migration%20blockers) |
| **Migration phase**<br>迁移阶段 | (context) "After you complete the steps for the **pre-migration stage**, you're ready to perform the **schema and data migration**." | （语境）完成**预迁移阶段**的步骤之后，就可以进行**架构和数据迁移**了。 | [Microsoft, 2026b, "Migrate" section, para. 1](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=After%20you%20complete%20the%20steps%20for%20the) |
| **Migrate**<br>迁移 | "Migrate **your data** using your chosen **migration method**." | 用你选定的**迁移方法**迁移**你的数据**。 | [Microsoft, 2026b, "Migrate" section, para. 2](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=Migrate%20your%20data%20using%20your%20chosen) |
| **Data sync and cutover**<br>数据同步和切换 | "During **data sync**, ensure that **all changes on the source are captured and applied to the target** during the migration process." "After you verify that data is same on both the source and the target, you can **cut over from the source to the target environment**." | 在**数据同步**期间，确保迁移过程中**源上的所有更改都被捕获并应用到目标**。确认源和目标上的数据相同后，就可以**从源环境切换到目标环境**。 | [Microsoft, 2026b, "Data sync and cutover" section, paras. 1–2](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=During%20data%20sync%2C%20ensure%20that%20all%20changes) |
| **Post-migration phase**<br>迁移后阶段 | "The post-migration phase is crucial for **reconciling any data accuracy issues** and **verifying completeness**, as well as **addressing performance issues** with the workload." | 迁移后阶段对于**解决任何数据准确性问题**、**核实完整性**以及**处理**工作负载的**性能问题**至关重要。 | [Microsoft, 2026b, "Post-migration" section, para. 2](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=The%20post-migration%20phase%20is%20crucial) |
| **Update statistics**<br>更新统计信息 | "Update statistics with **full scan** **after the migration is completed**." | **迁移完成后**，用**全扫描**更新统计信息。 | [Microsoft, 2026b, "Update statistics" section, para. 1](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=with%20full%20scan%20after%20the%20migration%20is%20completed) |
| **Remediate applications**<br>修正应用程序 | "After the data is migrated to the target environment, all the **applications that formerly consumed the source** need to **start consuming the target**." | 数据迁移到目标环境后，所有**以前使用源的应用程序**都需要**改为使用目标**。 | [Microsoft, 2026b, "Remediate applications" section, para. 1](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=After%20the%20data%20is%20migrated%20to%20the%20target%20environment) |
| **Perform tests**<br>执行测试 | "The **test approach for database migration** consists of the following activities:" "**Develop validation tests**", "**Set up test environment**", "**Run validation tests**", "**Run performance tests**" | **数据库迁移的测试方法**包括以下活动：“**编写验证测试**”、“**搭建测试环境**”、“**运行验证测试**”、“**运行性能测试**” | [Microsoft, 2026b, "Perform tests" section, para. 1 and steps 1–4](https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide#:~:text=The%20test%20approach%20for%20database%20migration) |
| **Optimize**<br>优化 | (context) The "Post-migration phase" table's only column after Source and Target: "**Optimize**" | （语境）“Post-migration phase”表在 Source 和 Target 之后只有一列：“**优化**” | [Microsoft, 2026c, "Post-migration phase" section, table header](https://learn.microsoft.com/en-us/azure/dms/dms-tools-matrix#:~:text=Optimize) |

## References

- Microsoft. (2026a, February 20). *Migrate from SQL Server: Pre-migration*. Microsoft Learn. <https://learn.microsoft.com/en-us/data-migration/sql-server/pre-migration>
- Microsoft. (2026b, February 20). *Migration guide: SQL Server to Azure SQL Database*. Microsoft Learn. <https://learn.microsoft.com/en-us/data-migration/sql-server/database/guide>
- Microsoft. (2026c, August 18). *Services and tools available for data migration scenarios*. Microsoft Learn. <https://learn.microsoft.com/en-us/azure/dms/dms-tools-matrix>
