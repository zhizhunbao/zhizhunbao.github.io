---
title: The First Payment
description: "The night offer2pr.com earned its first real payment, a chef in Europe paying 5 dollars, and a crawler started taking the job pages twenty minutes later, November 20, 2026."
ms.date: 2026-11-20
---

# The First Payment

- **Time:** November 20, 2026, from 01:37 to about 02:47, Toronto time
- **Topic:** Projects
- **My role:** I built and run offer2pr.com, a job board for Canada

On the night offer2pr.com earned its first real money, a chef in Europe paid 5 dollars and sent 21 applications, a crawler started taking the job pages, and I stopped it with a challenge rule and decided to close what it had shown me.

offer2pr.com 第一次赚到真钱的那一晚：一位在欧洲的厨师付了 5 加元，投了 21 封申请；一只爬虫开始抓职位页，我用一条人机验证规则把它拦住，并决定把它暴露出来的地方收紧。

## What Happened

### The First Customer

offer2pr.com is the job board for Canada that I built; it went live on July 5, 2026. At 01:37 on November 20, Toronto time, a chef in Europe came to the site through a link that ChatGPT had given him, and signed up with Google. From 01:41 to 01:43 he sent 3 applications with his own résumé and a cover letter he wrote himself, which used up the free allowance of 3 applications a day.

offer2pr.com 是我做的加拿大职位板，2026 年 7 月 5 日上线。11 月 20 日多伦多时间 01:37，一位在欧洲的厨师从 ChatGPT 给的链接进站，用 Google 注册。01:41 到 01:43，他用自己的简历和自己写的求职信投了 3 封，用完了每天免费 3 封的额度。

At 01:45 he paid 5 Canadian dollars for a 30-day membership, a one-time payment that does not renew. The Stripe fee was 0.49, so 4.51 dollars came in. It was the first real income since the site went live; before that there were only my own test records. I said I was about to cry.

01:45，他付了 5 加元买 30 天会员，一次性付款，不续费。Stripe 手续费 0.49，净入 4.51 加元。这是上线以来第一笔真实收入，此前只有我自己的测试记录。我当时说「我快哭了」。

### Twenty-One Applications

From 01:52 to 02:26 he sent 18 more applications, all of them with the site's résumé tailoring for each job. In total he sent 21, and every one was delivered, with no bounces.

01:52 到 02:26，他又投了 18 封，都用了站上的「按职位改写简历」。一共 21 封，全部发送成功，没有退信。

I checked the tailored résumés. Every one was 2 pages, and none of them made up numbers. But they had all dropped one line that he had written in his original: that he needs an employer to sponsor his work permit. I decided to put the work permit line back, and to fix it in the new code.

我核对了改写稿：都是 2 页，没有编造数字；但都把他原件里自己写的那一行丢了：需要雇主担保工签。我定下「工签那行加回去」，在新代码里修。

### The Crawler

At exactly 02:00 a crawler started taking the job detail pages. It changed address for every page, through proxies spread over dozens of countries, with Singapore the most; it used the same browser and the same window size, sent no referrer, and each address looked at only one page. It grew from one or two pages a minute to more than forty a minute at 02:40. The home page slowed to 4 to 5 seconds at one point, and the peak brought 749 server errors.

02:00 整点，一只爬虫开始抓职位详情页。它每抓一页换一个地址，代理分布在几十个国家，新加坡最多；用的是同一种浏览器和窗口尺寸，不带来源，每个地址只看一页。从每分钟一两页涨到 02:40 的每分钟四十多页。首页响应一度慢到 4 到 5 秒，尖峰期间出现 749 个服务器错误。

### What Was Exposed

I checked what the site exposes. Employers' email addresses are not in the public pages or the public interfaces: I sampled 12 jobs that have an email, and none leaked. All user data needs a login. But the job list interface could be paged through to the end without logging in, 50 jobs a page with about 80 fields each.

我排查了暴露面。雇主邮箱不在公开页面和公开接口里：抽查 12 个有邮箱的职位，0 泄露。用户数据都要登录。但职位列表接口不登录就能翻完，一页 50 个职位，每个约 80 个字段。

### The Challenge Rule

At 02:44 I added a rule in Cloudflare: requests from outside Canada, with no referrer, that open a job page directly get a challenge to prove they are human. An AI assistant filled in the form; I clicked the button that turned it on myself. Within three minutes the rule showed 295 challenges, and 0.68% of them were passed. Page views dropped to nearly zero, and response times went back to 0.3 to 0.5 seconds.

02:44，我在 Cloudflare 加了一条规则：对加拿大以外、不带来源、直接打开职位页的请求出人机验证。表单由 AI 助手填好，生效那一下是我自己点的。三分钟内出了 295 次验证，通过率 0.68%；页面访问掉到接近零，响应回到 0.3 到 0.5 秒。

In all, the crawler took about 950 job pages, 3.5% of the 27,000 jobs open on the site, in about 30,000 requests and about 200 MB.

爬虫一共抓走约 950 个职位页，占在招 2.7 万个的 3.5%，约 3 万次请求、约 200 MB。

### What I Decided That Night

That night I decided two more things. First, tighten the job list interface: without logging in, you cannot page through it without limit, and you can see whether a value exists but not the value itself. Second, change the code repository from public to private.

当晚我又定了两件事。一是收紧列表接口：未登录不能无限翻页；未登录看得到有没有，看不到具体数值。二是把代码仓库从公开改成私有。

I believe the crawler came because it saw that someone had paid. That night I found no channel through which an outsider could see a payment, so there is no evidence that the two are related; this is my own view.

我认为爬虫是看到有人付费才来的。当晚没有找到任何能让外人看到付费的渠道，两件事有没有关系没有证据；这是我自己的看法。

## Reflections

Not written yet.

尚未撰写。
