---
title: "17.4 Conditional Access"
description: "Microsoft Azure, 17.4 Conditional Access: Conditional Access policy, User sign-in frequency."
ms.date: 2026-12-17
---

# 17.4 Conditional Access

## Classification

![Conditional Access, 2 terms: Conditional Access policy, User sign-in frequency.](media/conditional-access.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Conditional Access policy**<br>条件访问策略 | "Conditional Access policies at their simplest are **if-then statements**: if a user wants to access a resource, then they **must complete an action**." | 条件访问策略最简单的形式就是**if-then 语句**：如果用户想访问某个资源，那么他们**必须完成某个操作**。 | [Microsoft, 2026, "Overview" section, para. 2](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview#:~:text=Conditional%20Access%20policies%20at%20their%20simplest%20are%20if-then%20statements) |
| **User sign-in frequency**<br>用户登录频率 | "Sign-in frequency specifies **how long a user can access a resource** before being **asked to sign in again**." "The Microsoft Entra ID **default configuration** for user sign-in frequency is **a rolling window of 90 days**." | 登录频率规定用户**能访问资源多久**，之后才**被要求重新登录**。Microsoft Entra ID 对用户登录频率的**默认配置**是**滚动的 90 天**。 | [Microsoft, 2026, "User sign-in frequency" section, paras. 1, 2, not counting the Note](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-session-lifetime#:~:text=The%20Microsoft%20Entra%20ID%20default%20configuration%20for%20user%20sign-in%20frequency) |

## References

- Microsoft. (2026, November 1). *Conditional Access adaptive session lifetime policies*. Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-session-lifetime
- Microsoft. (2026, April 27). *What is Conditional Access?* Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview
