---
title: "3. Database"
description: "Payload: 3. Database, 7 official pages (Basics)."
ms.date: 2026-12-17
---

# 3. Database

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3.1 Database Adapter**<br>数据库适配器 | "Payload is designed to interact with your database through a Database Adapter, which is **a thin layer** that **translates Payload's internal data structures into your database's native data structures**." | Payload 通过数据库适配器与数据库交互，它是**一个薄层**，负责**把 Payload 内部的数据结构翻译成数据库原生的数据结构**。 | [Payload, n.d., "Database", para. 1](https://payloadcms.com/docs/database/overview#:~:text=Payload%20is%20designed%20to%20interact%20with) |
| **3.2 Migrations**<br>迁移 | "Payload exposes **a full suite of migration controls** available **for your use**." | Payload 提供**一整套迁移控制**，**供你使用**。 | [Payload, n.d., "Migrations", para. 1](https://payloadcms.com/docs/database/migrations#:~:text=Payload%20exposes%20a%20full%20suite%20of) |
| **3.3 Transactions**<br>事务 | "Database transactions allow your application to make **a series of database changes** in **an all-or-nothing commit**." | 数据库事务让应用完成**一系列数据库修改**，并且是**全有或全无的一次提交**。 | [Payload, n.d., "Transactions", para. 1](https://payloadcms.com/docs/database/transactions#:~:text=Database%20transactions%20allow%20your%20application%20to) |
| **3.4 Indexes**<br>索引 | "Database indexes are **a way to optimize the performance of your database** by allowing it to **quickly locate and retrieve data**." | 数据库索引是**一种优化数据库性能的方式**，让数据库能**快速定位并取出数据**。 | [Payload, n.d., "Indexes", para. 1](https://payloadcms.com/docs/database/indexes#:~:text=Database%20indexes%20are%20a%20way%20to) |
| **3.5 MongoDB Adapter**<br>MongoDB 适配器 | "To use Payload with MongoDB, install the package `@payloadcms/db-mongodb`. It will come with **everything you need** to **store your Payload data in MongoDB**." | 要让 Payload 用 MongoDB，安装 `@payloadcms/db-mongodb` 包。它带有**所需的一切**，用来**把 Payload 数据存进 MongoDB**。 | [Payload, n.d., "MongoDB", para. 1](https://payloadcms.com/docs/database/mongodb#:~:text=To%20use%20Payload%20with%20MongoDB%2C%20install) |
| **3.6 Postgres Adapter**<br>Postgres 适配器 | "To use Payload with Postgres, install the package `@payloadcms/db-postgres`. It leverages **Drizzle ORM and `node-postgres`** to interact with **a Postgres database that you provide**." | 要让 Payload 用 Postgres，安装 `@payloadcms/db-postgres` 包。它借助 **Drizzle ORM 和 `node-postgres`** 与**你提供的 Postgres 数据库**交互。 | [Payload, n.d., "Postgres", para. 1](https://payloadcms.com/docs/database/postgres#:~:text=To%20use%20Payload%20with%20Postgres%2C%20install) |
| **3.7 SQLite Adapter**<br>SQLite 适配器 | "To use Payload with SQLite, install the package `@payloadcms/db-sqlite`. It leverages **Drizzle ORM and `libSQL`** to interact with **a SQLite database that you provide**." | 要让 Payload 用 SQLite，安装 `@payloadcms/db-sqlite` 包。它借助 **Drizzle ORM 和 `libSQL`** 与**你提供的 SQLite 数据库**交互。 | [Payload, n.d., "SQLite", para. 1](https://payloadcms.com/docs/database/sqlite#:~:text=To%20use%20Payload%20with%20SQLite%2C%20install) |

## References

Payload. (n.d.). *Database*. In *Payload documentation* (Version 3). Retrieved December 17, 2026, from <https://payloadcms.com/docs/database/overview>
