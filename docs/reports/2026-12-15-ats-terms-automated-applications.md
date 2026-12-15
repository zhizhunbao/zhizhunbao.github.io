---
title: "四家招聘系统的条款：能不能让程序替求职者填申请表"
description: "What the terms and help pages of Lever, Ashby, Workable and BambooHR say about software filling in a job application for a candidate, read on December 15, 2026."
ms.date: 2026-12-15
---

# 四家招聘系统的条款：能不能让程序替求职者填申请表

Dec 15, 2026, @Frank

结论：在读到的条款里，没有找到明确禁止求职者用程序填表的条文；但 Lever、Ashby、Workable 都有识别可疑申请或 AI 代投的功能。从一台服务器上替很多用户填表，申请容易被标成可疑，这种做法不采用。Offer2PR 的智能体代投搁置（Frank 2026-12-15「搁置，存知识库」）。

四家的页面都没有开放许可，下面是概括，不是原文。这不是法律意见。

## 条款

| 系统 | 条款约束谁 | 和程序填表有关的内容 | 更新日期 |
|---|---|---|---|
| Lever | 购买服务的雇主 | 没有提到求职者用程序填表 | 2023-08-25 |
| Ashby | 购买服务的雇主 | 没有提到求职者用程序填表；要求雇主不得绕过服务的安全功能（5.1） | 2025-09-29 |
| Workable（职位板 jobs.workable.com） | 使用职位板的求职者和雇主 | 4.1 不许冒充他人；不许在网站上植入软件或脚本。后一条和制作电脑病毒写在同一项，像是防恶意代码，是否包括代填没有写明 | 页面没有写 |
| BambooHR | 购买服务的雇主 | 4.2 不许用机器人等自动工具监看或复制服务里的内容；没有提到填写申请表 | 2026-09-18 |

- Workable 的求职者条款写的是职位板网站。雇主自己的申请页在 apply.workable.com，这份条款管不管它，没有写明。
- Workable 另有一份[给雇主的条款](https://www.workable.com/terms)（2026-11-24 更新），没有提到求职者用程序填表。

## 识别可疑申请

| 系统 | 看什么 | 被识别出来以后 |
|---|---|---|
| Lever（Fraud Signals，雇主开启后才有） | 邮箱是否有效或是一次性的、电话类型、同一人投本公司的次数、简历上的公司查不查得到；另提到填表过快和批量投递 | 招聘人员可以给候选人加“可疑”标签 |
| Ashby（Candidate Fraud Detection，雇主开启后才有） | 设备、IP 地址、邮箱、电话 | 候选人档案上出现提示，由人复核，可以标成欺诈并归档 |
| Ashby（Application Spam Protection） | 提交申请的是真人还是机器人 | 按雇主选的严格程度拒收，设得严时真人也可能被拒 |
| Workable | 申请的元数据和代投工具的常见特征；另有防火墙、IP 信誉、限速、人机验证 | 标成“AI 代投”，雇主可以按这个标签筛掉 |
| BambooHR | 没有查到官方说明 | 没有查到 |

人机验证：2026-12-15 打开的申请页或职位页里，Lever 带 hCaptcha，Ashby、Workable、BambooHR 带 reCAPTCHA，Workable 还带 Turnstile。每家只看了一两页。Lever 在 2023 年冬季的更新说明里说，绝大多数申请人提交时不会看到验证题。

## 对 Offer2PR 的影响

| 做法 | 判断 | 理由 |
|---|---|---|
| 在本站服务器的浏览器里代填 | 不采用 | 所有用户的申请来自同一批 IP 和设备，填得又快，正好是上面几家在看的特征；用户的申请可能被标成可疑或筛掉 |
| 在用户自己的电脑浏览器里代填，本人核对后提交 | 搁置 | IP 和设备是用户自己的，风险较小，但不能保证不被标记；要单独做浏览器插件，手机上基本用不了 |

岗位量：2026-12-15 因缺投递邮箱等资料而没有上线的岗里，Lever 43 个、BambooHR 41 个、Ashby 22 个、Workable 12 个，共 118 个。量太小，是搁置的另一个理由。

什么时候再看：这类网申岗明显变多，或者用户手机上自带的智能体能自己填表。

## 没有查清的

- BambooHR 怎么处理可疑申请，没有找到官方说明。
- 没有真的填过或提交过一份申请，会不会被标记没有实测。
- 各家雇主自己的招聘页可能另有规定，没有逐家看。

## 来源

都在 2026-12-15 读取。

- Lever：[Terms of Service](https://www.lever.co/legal/terms-of-service)、[Fraud Signals](https://help.lever.co/s/article/Fraud-Signals)、[Winter 2023 Release](https://help.lever.co/s/article/Winter-2023-Release)
- Ashby：[Customer Terms of Service](https://www.ashbyhq.com/resources/terms)、[Application Spam Protection](https://docs.ashbyhq.com/job-board-application-spam-protection)、[Candidate Fraud Detection Overview & Admin Settings](https://docs.ashbyhq.com/candidate-fraud-detection-overview-and-admin-settings)、[Running Candidate Fraud Detection Checks & Reviewing Fraud Signals](https://docs.ashbyhq.com/running-candidate-fraud-detection-checks-and-reviewing-fraud-signals)
- Workable：[职位板 Terms & Conditions](https://jobs.workable.com/terms)、[Terms and Conditions](https://www.workable.com/terms)、[Managing AI-assisted and automated job applications](https://help.workable.com/hc/en-us/articles/35293126257815-Managing-AI-assisted-and-automated-job-applications)
- BambooHR：[Terms of Service](https://www.bamboohr.com/legal/terms-of-service)
