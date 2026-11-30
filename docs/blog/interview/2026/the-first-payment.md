---
title: "Interview: The First Payment"
description: "The interview version of the night offer2pr.com earned its first payment and stopped a crawler: problem, what I did, result and the questions it answers."
ms.date: 2026-11-20
---

# Interview: The First Payment

The full story is in [The First Payment](../../projects/2026/the-first-payment.md).

## Interview Version

| Step | Description | 中文翻译 |
|---|---|---|
| **Problem** | On the night offer2pr.com, the **job board for Canada** I built and run, earned its **first real payment**, a crawler started taking the job pages. It changed address for every page through proxies in dozens of countries and grew to **more than forty pages a minute**; the home page slowed to 4 to 5 seconds and the peak brought **749 server errors**. The same night, I found that the **tailored résumés** had dropped the customer's own line about needing a **sponsored work permit**. | 在我做并运营的**加拿大职位板** offer2pr.com 收到**第一笔真实付款**的那一晚，一只爬虫开始抓职位页。它每抓一页换一个地址，代理分布在几十个国家，涨到**每分钟四十多页**；首页一度慢到 4 到 5 秒，尖峰期间出现 **749 个服务器错误**。同一晚，我发现**按职位改写的简历**丢了用户自己写的那一行：需要**雇主担保工签**。 |
| **What I did** | I checked all **21 applications** the customer sent: all delivered, no bounces; the tailored résumés were 2 pages with no made-up numbers, and I decided to **put the work permit line back** in the new code. I **checked what the site exposes**: no employer email leaked in 12 sampled jobs, user data needs a login, but the **job list interface** could be paged through without logging in. I added a **Cloudflare rule** that challenges requests from outside Canada, with no referrer, that open a job page directly. | 我核对了这位用户投的全部 **21 封申请**：全部送达，没有退信；改写稿都是 2 页，没有编造数字，我决定在新代码里**把工签那行加回去**。我**排查了暴露面**：抽查 12 个职位，雇主邮箱 0 泄露；用户数据都要登录；但**职位列表接口**不登录就能翻完。我在 **Cloudflare 加了一条规则**：对境外、无来源、直接打开职位页的请求出人机验证。 |
| **Result** | Within three minutes the rule showed **295 challenges** with a **0.68%** pass rate; page views dropped to nearly zero and response times went back to **0.3 to 0.5 seconds**. The crawler had taken about **950 job pages**, 3.5% of 27,000. I decided to **tighten the job list interface** for visitors who are not logged in and to make the **code repository private**. | 三分钟内这条规则出了 **295 次验证**，通过率 **0.68%**；页面访问掉到接近零，响应回到 **0.3 到 0.5 秒**。爬虫一共抓走约 **950 个职位页**，占 2.7 万个的 3.5%。我决定对未登录访客**收紧职位列表接口**，并把**代码仓库改成私有**。 |
| **Answers** | Questions about **handling a production incident**, protecting a site from **automated scraping**, **checking AI output** before trusting it, and running a product on my own. | 用来回答关于**处理线上事故**、保护网站不被**自动抓取**、**先核对 AI 输出再信任**，以及一个人运营产品的提问。 |
