---
title: "3.2.7.9 Error 524"
description: "Cloudflare, Support, 3.2.7.9 Error 524: a timeout occurred. 4 terms."
ms.date: 2026-12-18
---

# 3.2.7.9 Error 524

Sources: [Cloudflare Docs](https://developers.cloudflare.com/), Support > Troubleshooting > HTTP Status Codes > Cloudflare 5xx errors > Error 524 ([Error 524](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/)).

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3.2.7.9 Error 524**<br>524 错误 | "Error 524 indicates that **Cloudflare successfully connected to the origin web server**, but **the origin did not provide an HTTP response** before the default 125 seconds Proxy Read Timeout." | 524 错误表示 **Cloudflare 已成功连上源站 Web 服务器**，但在默认 125 秒的代理读取超时之前，**源站没有返回 HTTP 响应**。 | [Cloudflare, n.d., "Error 524: a timeout occurred", para. 1](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/#:~:text=indicates%20that%20Cloudflare%20successfully%20connected) |
| **Proxy Read Timeout**<br>代理读取超时 | "The error 524 occurs if the origin web server acknowledges (ACK) the resource request after the connection has been established, but does not send a timely response (within the **Proxy Read Timeout** delay, **125 seconds by default**). ... **Enterprise customers can increase the 524 timeout up to 6,000 seconds**" | 如果源站 Web 服务器在连接建立后确认（ACK）了资源请求，却没有及时返回响应（在**代理读取超时**的时限内，**默认 125 秒**），就会出现 524 错误。……**企业版客户可以把 524 的超时最多调高到 6,000 秒** | [Cloudflare, n.d., "Common causes", para. 1; "Resolution on Cloudflare", item 2](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/#:~:text=125%20seconds%20by%20default) |
| **Status polling**<br>状态轮询 | "**Implement status polling of large HTTP processes** to **avoid hitting this error**." | **为大型 HTTP 处理实现状态轮询**，以**避免出现这个错误**。 | [Cloudflare, n.d., "Resolution at your origin", item 2](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/#:~:text=Implement%20status%20polling%20of%20large%20HTTP%20processes) |
| **Subdomain not proxied**<br>不经代理的子域 | "If you regularly run **HTTP requests that take over 125 seconds to complete** (for example, large data exports), **move those processes behind a subdomain not proxied (DNS-only, grey clouded)** in the Cloudflare DNS app." | 如果你经常运行**需要超过 125 秒才能完成的 HTTP 请求**（例如大批量数据导出），就在 Cloudflare 的 DNS 应用里**把这些处理移到一个不经代理的子域（仅 DNS，灰色云朵）后面**。 | [Cloudflare, n.d., "Resolution on Cloudflare", item 1](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/#:~:text=If%20you%20regularly%20run%20HTTP%20requests%20that%20take%20over%20125%20seconds) |

## References

Cloudflare. (n.d.). *Error 524*. Cloudflare Docs. Retrieved December 18, 2026, from <https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/>
