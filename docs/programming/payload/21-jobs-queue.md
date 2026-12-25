---
title: "21. Jobs Queue"
description: "Payload: 21. Jobs Queue, 7 official pages (Features); 4 written."
ms.date: 2026-12-17
---

# 21. Jobs Queue

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **21.1 Jobs Queue**<br>任务队列 | "Payload's Jobs Queue gives you a simple, yet powerful way to **offload large or future tasks** to **separate compute resources**" | Payload 的任务队列提供一种简单而强大的办法，把**大的或将来才做的任务**交给**单独的计算资源**去做 | [Payload, n.d., "Jobs Queue", para. 1](https://payloadcms.com/docs/jobs-queue/overview#:~:text=Payload%27s%20Jobs%20Queue%20gives%20you%20a) |
| **21.3 Task**<br>任务 | "A **"Task"** is a function definition that performs business logic and whose **input and output are both strongly typed**." | **「任务」**是一个执行业务逻辑的函数定义，它的**输入和输出都是强类型的**。 | [Payload, n.d., "Tasks", para. 1](https://payloadcms.com/docs/jobs-queue/tasks#:~:text=A%20%22Task%22%20is%20a%20function%20definition) |
| **Task retries**<br>任务重试 | (context) "Payload Tasks can be **configured** to be **automatically retried if they fail**" | （语境）Payload 的任务可以**配置**成**失败后自动重试** | [Payload, n.d., "Tasks", para. 3](https://payloadcms.com/docs/jobs-queue/tasks#:~:text=Payload%20Tasks%20can%20be%20configured%20to) |
| **21.7 Schedules**<br>定时 | "Payload's `schedule` property lets you **enqueue Jobs regularly** according to **a cron schedule**" | Payload 的 `schedule` 属性让你按**定时表达式**来**定期把任务放进队列** | [Payload, n.d., "Job Schedules", para. 1](https://payloadcms.com/docs/jobs-queue/schedules#:~:text=Payload%27s%20schedule%20property%20lets%20you%20enqueue) |
| **Queueing vs Running**<br>入队与运行 | (context) "**Scheduling only creates (enqueues) the Job** according to your cron expression. **It does not immediately execute** any business logic." | （语境）**定时只是按定时表达式创建（放入队列）任务**，**并不立刻执行**任何业务逻辑。 | [Payload, n.d., "Job Schedules", Queueing](https://payloadcms.com/docs/jobs-queue/schedules#:~:text=Scheduling%20only%20creates%20%28enqueues%29%20the%20Job) |

Not written yet: 21.2 Quick Start Example, 21.4 Workflows, 21.5 Jobs, 21.6 Queues ([Payload documentation](https://payloadcms.com/docs/jobs-queue/overview)).

## References

Payload. (n.d.). *Job Schedules*. In *Payload documentation* (Version 3). Retrieved December 17, 2026, from <https://payloadcms.com/docs/jobs-queue/schedules>

Payload. (n.d.). *Jobs Queue*. In *Payload documentation* (Version 3). Retrieved December 17, 2026, from <https://payloadcms.com/docs/jobs-queue/overview>

Payload. (n.d.). *Tasks*. In *Payload documentation* (Version 3). Retrieved December 17, 2026, from <https://payloadcms.com/docs/jobs-queue/tasks>
