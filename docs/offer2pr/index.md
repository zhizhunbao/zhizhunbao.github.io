---
title: Offer2PR Development Diary
description: "The working log of offer2pr.com: what is being worked on now, each issue with its feature and its tests; one page per day keeps the record."
ms.date: 2026-12-06
---

# Offer2PR Development Diary

[Offer2PR](../projects/offer2pr.md) 的开发日记。这一页是现在正在处理的内容；做完的移到当天的页面，那是历史记录。每个问题一个编号，回应它的功能用同一个编号，验收标准的编号以它开头。来源一列是这个知识库里的页面。

## 正在处理

每个问题一块，含问题、功能、验收标准三部分。

各次上线与交接，最近的排在最前面。时间是提交的时间（多伦多），括号里是线上换到这一版的时刻。表下面每块是还没挪到当天页面的问题、功能、验收标准。

| 提交 | 时间 | 带的功能 | 故事点 | Frank 原话 | 线上核了什么 | 没验的与留下的 |
|---|---|---|---|---|---|---|
| 9af7468df | 12-06 17:52（线上 17:58） | #276、#359 | 6（不到 8 点，是 Frank 当场定的） | 12-06「可以,推上线」 | 推送钩子的日记闸、eslint、裸构建都过；`/api/version` 核过；首页、雇主板都回 200。线上只读核 #359：换版后翻译工人下一轮（17:59）来取活时排进队 10,827 家，逐项违规都是 0（没有公司页的 0、三样都有的 0、没有在架岗的 0、核定过的 0）；翻译工人这一轮取到 100 条（换版前每轮 0 条），找官网工人 17:59 取到 1 家没人点开过、板上没列出过的 | 抓官网工人取到这一种、点开的排在前面，上线当时还没看到。#276 登录后的路没有在线上点（线上不是测试环境），线上真人去了付款页没付回来的还没有。#276 做完，挪到[当天的页面](2026-12-06.md)；#359 的第四条验收要上线后才能数，这一块先留在这里 |
| 没提交 | 12-05 傍晚（新会话接手） | 交接：先把 #334 做完交本地测试，其余等点头；不提交不推送 | — | Frank 的交接要求 | ① #334 主会话自己核过类型检查与相关测试，用新测试号 1678 从投递框走完整套、老稿用 1647 与 1648 实测，结果见 #334 最后两行验收 | #334 等 Frank 本地测试点头才提交。② 途中 Frank 提的几件：日记表格列宽（知识库 `kb.css` 一条样式，状态一列可换行、留最小宽度，已改没提交）、答题框「确认你的回答」一屏的重新设计（记在 #340，效果图已出等点头）、对照屏职位描述要点折行不统一（#341，已改没提交，与 #334 同一批）、「现在是不是有两个修改简历的地方」（记成排队 #342，等 Frank 定）；③ 当天访客与那段 PROJECTS 的来历两件只查不改，答在对话里；④ #340、#335 到 #338 源码没动 |
| 没提交 | 12-05 下午到晚上 | 交接 | — | 「先收尾，放到开发日志里，我换个账号继续」 | 线上仍是 d4afa1735，这之后没有提交、没有推送 | ① #334（修改简历右侧栏）子会话做到一半，改动都在工作区、没提交，停在哪一步见 #334 各行；② #340（全站弹框统一）现状截图与方案表已出，12-05 主会话按 Frank 看图后的意见出了改版效果图，源码没动，等 Frank 点头才开工；③ #335 到 #338 四件是 12-05 Frank 看对照屏时提的，主会话出了方案和效果图，都在排队里等 Frank 点头，没动代码；④ 12-05 给 user 11 的当期改写额度清零重计（账本里当期 60 行改记到另一个名字，没删行）；⑤ 之前欠着的没变：验收 324.1、324.2、324.3、330.1 后半、330.2 没跑，#332 等 Frank 看，「改投基础简历」那条路自动带的信没验。知识库这边 12-05 改过的页（本页、Dialog 页、Drawer 页）都没提交 |
| c94a4b15a | 12-05 凌晨（线上 06:36） | 第 12 批的 #324、#330；#325、#310 被它们取代，验收行没照原样跑 | 没记 | — | 两个验收号在线上重开，分数与本地一致，不调模型 | 欠着没跑的验收是 324.1、324.2、324.3、330.1、330.2，状态见各行。四块先留在这里，等欠着的补完或 Frank 发话再挪到当天的页面 |
| 见[当天的页面](2026-12-04.md) | 12-04 | 第 11 批：#254、#318、#314、#319 | — | — | — | 遗留的四件记成 #326 到 #329，在排队里 |

### 324 改写简历只看那张填好的表、各节先后写死，求职信另写一套：换成整份读着改

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 改写简历那一步只看读原件时填好的表，原件全文只在最后核对时用到：表填错了后面没人发现（库里真人 90 份读取结果，程序报出 24 份，看了 16 份里 13 份真读错：节标题、姓名、电话、页码被读成工作，雇主与职位名并成一格）；各节先后在排版程序里写死，转行的人对口的证书和实习排在第二页；求职信照另一套材料写，已结束的工作写成现在时。合并 #326、#328、#329 与 #325 里「信怎么写」的部分<br>提出：Frank 12-04「和你直接弄差多少」「你能不能别打补丁一样的修」「你别考虑网站现在了」 | Frank 12-04「你就用脚本 然后改到 和你 自己改的完全一样，然后 直接替换线上的代码，简历和求职信的 重写」 | 已核实（12-04 线下脚本八轮，结果见排队里 #324 一行） |
| 功能 | 改写简历换成「整份读着改」：帖子、基础简历的全文、用户在站上补充的话一次交给模型（Sonnet 5.5，中档），中间不经过那张表；模型交回整份稿：各节先后、摘要、每段工作与要点，外加移动了什么、改了哪几行、删了哪几行、要问本人的话、要提醒本人的硬门槛。总原则「能不动就不动」：各节先后、摘要、要点都从本人写的出发，说得出理由才动；要点照抄，只许改时态、语法、大小写；本人写的摘要对口就照抄；不超过 450 词的简历一行不删（字数由程序数）。规矩原文以线下脚本定稿的那一份为准，原样搬进代码 | Frank 12-04「你就用脚本 然后改到 和你 自己改的完全一样，然后 直接替换线上的代码，简历和求职信的 重写」；[Job Bank, 1.9.2: Tailor your resume to suit the position you are applying for、Be honest](../economics-business/job-bank/job-search/1-9-2-write-a-good-resume.md)；[alis, 3.9.1: Step 3 Tailor Your Resumé For Each Job](../economics-business/alis/look-for-work/3-9-1-how-to-write-a-great-resume.md) | 已完成（12-05 凌晨验收，结果见验收行） |
| 功能 | 排 PDF 认稿里的先后：各节先后与节名照稿里给的印；对口与不对口的工作可分成两节；一段工作可带「兼职」这类备注；日期照简历给的写到日或月；没有职位名的工作照印雇主与日期，不编职位名。没有先后信息的旧稿照现在的排法打开 | [Job Bank, 1.5.2 For Youth and Recent Graduates Template（学历排在工作前）](../economics-business/job-bank/job-search/1-5-2-for-youth-and-recent-graduates-template.md)；[alis, 3.9.9 Combination Resumé Outline](../economics-business/alis/look-for-work/3-9-9-combination-resume-outline.md)；[alis, 3.9.1: Chronological Resumé（most recent to oldest）](../economics-business/alis/look-for-work/3-9-1-how-to-write-a-great-resume.md) | 已完成（12-05 凌晨验收，结果见验收行） |
| 功能 | 改写稿的求职信换成同一份读法的第二次调用：三到四段，开头写岗位与公司并用最对口的一件事介绍自己，中间讲最对口的经历（帖子写了职责时先用一句说这份工作做什么），再讲次对口的经历与帖子点名的证书学历，结尾请求面试；工作按起止日期用时态；不自己算时长，不替人说合适；公司的话只出自公司简介或帖子。程序在信后面接的身份与到岗那一段照旧。基础简历那条路的信这一批不动 | Frank 12-04「你就用脚本 然后改到 和你 自己改的完全一样，然后 直接替换线上的代码，简历和求职信的 重写」；[alis, 3.2.2 Cover Letter Outline](../economics-business/alis/look-for-work/3-2-2-cover-letter-outline.md)；[alis, 3.2.1: Don’t Simply Repeat Your Resumé](../economics-business/alis/look-for-work/3-2-1-cover-letters-open-the-door-to-an-interview.md) | 已完成（12-05 凌晨验收，结果见验收行） |
| 功能 | 程序对着原文核，不用模型打分：简历里出现原文与用户补充都没有的数字、雇主、学校、职位名，这一步重做一次，仍不过按现在写不成的情形处理（用户看到的与现在一样）；求职信出现没有出处的数字、清单行、禁用的说法或一段超过四句，退回重写，次数上限不变。这一道是防编造的最后一关，不是拿来补规矩的 | [Job Bank, 1.9.2: Be honest](../economics-business/job-bank/job-search/1-9-2-write-a-good-resume.md)；[alis, 3.9.1: Be Honest](../economics-business/alis/look-for-work/3-9-1-how-to-write-a-great-resume.md)；Frank 11-24「编造用程序查」 | 已完成（12-05 凌晨验收，结果见验收行） |
| 功能 | 接回现有的屏与步骤：三屏对照的序号与高亮、改写后的匹配分、最后的核对、修与补的按钮、撤销、手改，都照现在的样子能用；改了的行在对照屏上照旧标出改前改后。要问本人的话与提醒本人的话这一批只存不显示（显示要另出界面方案） | Frank 12-04「你就用脚本 然后改到 和你 自己改的完全一样，然后 直接替换线上的代码，简历和求职信的 重写」；Frank 11-26「付费路径上每个修、补按钮真点一遍」 | 已完成（12-05 凌晨验收，结果见验收行） |
| 功能 | 旧做法撤干净，不留第二来源：改写简历的旧提示与拼装、按要求逐条抬分重写、挑项目、压缩不相关条目，写信的旧提示、挑经历、开头与年限行的拼装、信后删句那一串，连同只测它们的测试一并删掉；#325 已做的「撤掉清单」那部分与 #310 的判分照留 | Frank 12-02「不要打补丁的修法」 | 已完成（12-05 凌晨验收，结果见验收行） |
| 故事点 | 16 |  |  |
| 验收标准 | 五份测试副本（仓库工、景观规划、软件开发、转行拿护理证书、在护理院做过）各从投递框传简历真改写一次：简历 PDF 的各节先后、摘要、要点与线下脚本定稿那一遍是同一套决定（转行那份证书与学历在前、照护与其他工作分两节、起止日期与「兼职」都在；仓库工那份一行不少）；页数不超过原件；印出的数字、雇主、职位名都能在原件找到；求职信三到四段外加程序接的那一段、没有清单行、没有原件没有的数字、已结束的工作不写成现在时<br>怎么验：新测试号从投递框传副本，桌面与 375 每步截图，原件与改写稿并排；约 0.6 美元<br>结果（12-05 凌晨）：五份里真跑了三份（测试副本 1647 仓库工、1649 软件开发、1650 转行护理），另有一份真人简历的副本跑了两遍，都是新测试号从投递框传简历，桌面与 375 每步截图；改写后总分 89、90、93、88、78，与线下定稿那一遍相差 0 到 2 分；程序核对那一关都过了。没做的：1648 景观规划、1651 做过护理两份没跑；各节先后没有和线下那一遍逐节对表 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 关闭（Frank 12-07「按默认定」：写的是 #371 换成一次调用之前的做法，不照原样补跑） |
| 验收标准 | 库里读错的 13 份真人简历的副本里取 4 份（节标题读成工作、姓名读成工作、雇主与职位名并成一格、职责在上雇主在下各一份）真改写：工作清单与原件一致，没有多出来的假工作，日期不丢<br>怎么验：同上，测试号里只用副本，报告只写简历号；约 0.4 美元<br>结果（12-05 凌晨）：没跑（要再花约 0.4 美元） | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成（Frank 12-07「按默认定」：只补这一条，12-08 跑，约 0.5 美元） |
| 验收标准 | 用户在选简历那一屏补一句话（一个职位名、一张证书、一样工具各试一次）：补的进了简历里该在的位置，信里可以用到，空话不进简历；没补时简历里没有原件之外的事<br>怎么验：测试号真点，截图<br>结果（12-05 凌晨）：补话的入口已随 #330 挪到改写前的答题框。证书试了两次（答「有」并写说明）：证书进了改写稿，发送前的检查认这张证书，改写后总分比不补高 10 分。职位名、工具两种没真跑（各要再花一次改写） | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 关闭（Frank 12-07「按默认定」：写的是 #371 换成一次调用之前的做法，不照原样补跑） |
| 验收标准 | 对照屏上现在点得到的每个修、补、撤销、手改按钮真点一遍都能完成；改写后匹配分不低于改写前；序号点开对得上帖子那一条<br>怎么验：测试号逐个真点，每步截图<br>结果（12-05 凌晨）：对照屏上现在点得到的是「修改」简历、「修改」求职信、「改投基础简历」「发送投递」与要求胶囊，各真点一遍都能完成：手改保存后分数不变、不调模型；改投基础简历那一屏能回到改写稿；发送前的检查通过并弹出确认发送。「撤销改写」只在有上一版时出，只改写一次的申请没有上一版，不出这颗钮。五份改写后总分都高于改写前（高 24 到 43 分）。改完 #330 找位置的两处后，五个号的分数卡上每个序号在帖子里都有同号的一处 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 验收标准 | 程序核对那一关：先写测试，稿里放进一个原件没有的数字、一个原件没有的雇主、信里一段五句、信里一个算出来的时长，各自被拦下；全都没有时放行<br>怎么验：先红后绿，故意改坏能抓出来<br>结果（12-05 凌晨）：先红后绿：原件没有的数字、雇主、职位名、学校，信里一段五句、清单行、没出处的数字、禁用说法各被拦下，干净的稿放行，算出来的时长由程序去掉；没过时带着那一条重写、至多重写两次 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 完成 |
| 验收标准 | 全量测试全绿；代码里搜不到旧步骤的残留调用；库里一份旧改写稿打开对照屏照常显示、能撤销、能走到发送<br>怎么验：跑全量测试；搜代码；测试号打开旧稿截图<br>结果（12-05 凌晨）：全量 2391 条过、8 条红，红的都在付费概率页（7 条）与申请步骤卡（1 条）两个测试文件里，就是排队里的 #289，这两个文件和它们测的代码本批没动；代码里搜不到旧步骤的调用；12-04 的一份旧草稿（带清单的旧信，测试号）打开对照屏照常显示，发送前的检查通过，能走到确认发送；旧稿没有上一版，不出撤销钮 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |

这一块取代 #325 里「信怎么写」的各行（挑经历、中间段、年限学历行、重写条件）；#325 里撤掉清单、对照屏序号、撤「整理格式」钮与 #310 照留，同批上线。

### 356 雇主要求附求职信的岗，选了基础简历的人到发送屏才知道没有信投不出去

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 雇主要求附求职信的岗（在架能邮箱投的 26,216 个里有 6,558 个，25%），选了「直接投基础简历」的人要等答完题、到了发送屏才知道投不了：「发送」是灰的点不动，原因只在下面求职信那张卡的卡头上，手机上很可能要往下滑才看得到。近 14 天选基础简历并答完题、又碰上这类岗的真人 11 位：6 位改走了改写、2 位传了自己的信，这 8 位投出了；3 位（1660、1696、1697）停在草稿，没有一个人是照「基础简历」原样投出去的。新用户第一岗的投出人数：要求求职信又没改写的 7 人里 3 人，不要求的 25 人里 19 人，要求求职信且改写的 16 人里 14 人 | Frank 12-06「今天用户」→「可以，我去起 dev」→「可以，出方案表」；主会话 12-06 查库与 Umami：12-05 晚两位对口的护理工新用户（1696、1697，都从 ChatGPT 落到职位页、手机）答完题后都没走到发送；本地用两个新测试号（1718、1720）照真人路径在 375 宽的 WebKit 上各走一遍，都停在同一屏：发送钮不可点。要不要求职信开框时就取到了（选择屏已在取补充信息），与 Frank 11-18「拦截要在用户动手之前说」对不上。这个限制 11-19 就有，不是 12-05 的 #340 带出的 | 12-06 方案表在对话里交过三行；Frank 同日先撤「答题前先传信」（「我觉得可以先答题然后再传求职信没问题啊」），问过「解决什么问题」后定「可以,只做第 1 行」 |
| 功能 | 雇主要求附求职信的岗，选择投递方式那一屏两张卡名后各跟一枚胶囊：「按这个职位改写」后是「含求职信」（英文 Includes cover letter），「直接投基础简历」后是「需附求职信」（英文 Cover letter required）；胶囊与卡名同一行，放不下随文字折行；三语词条。不要求求职信的岗两枚都不出；两张卡点了去哪、先答题再到发送屏传信的先后都不变；发送屏的灰钮这一批不动 | [Fluent 2, Tag: Tags with wrapping behavior](../ui-ux/fluent-2/components-react/6-40-tag.md)；[Job Bank, Apply for a job: Cover letter](../economics-business/job-bank/job-search/1-9-3-apply-for-a-job.md)；胶囊跟在它说明的元素后面是 Frank 11-22 定的，卡名后带原因胶囊是 Frank 11-23 定的，拦截要在用户动手之前说是 Frank 11-18 定的 | 12-06 13:12 上线（faef111c7） |
| 验收标准 | 新用户打开一个要求附求职信的岗的投递框：「按这个职位改写」后面有「含求职信」、「直接投基础简历」后面有「需附求职信」，胶囊与卡名在同一行或随文字折到下一行，页面不横向滚动；不要求求职信的岗两枚都没有<br>怎么验：测试号在两种岗各开一次选择屏，桌面与 375、中英文截图，改前改后并排<br>结果（12-06，本地，测试号 1718，要求求职信的岗与同职业不要求的岗各一个）：要求的岗中英韩、375 与桌面六种都是两枚胶囊，不要求的岗六种都没有，页宽都没有超出；桌面三语与 375 中文两枚都与卡名同一行，375 英文「按这个职位改写」同一行、「直接投基础简历」的胶囊折到卡名下一行，375 韩文两枚都折到下一行；改前的图只有 375 英文一张（同一个号同一个岗，没有胶囊），其余组合没有另截改前 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 验收标准 | 用户在要求附求职信的岗点「直接投基础简历」：和改前一样先答题、再到发送屏；点「按这个职位改写」的去向也和改前一样<br>怎么验：测试号在 375 上点基础简历走到发送屏（发送接口在浏览器里拦下不真发）；改写那张卡只核点了之后进的是同一屏，不出稿<br>结果（12-06，本地，375 英文）：测试号 1718（身份那一题上午答过，这一岗没有别的题）点「直接投基础简历」直接到发送屏，与上午改前那一次相同；测试号 1720 点「按这个职位改写」进的是答题框第 1 题（共 7 题），模型接口都拦下没有出稿；有筛选题的岗（同一个号开另一个要求求职信的岗）点「直接投基础简历」先答 4 题、过确认屏、再到发送屏，与改前上午那一次的先后相同（那次多一道身份题，共 5 题） | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 验收标准 | 上线 14 天后数一次：要求附求职信的岗上选了基础简历并答完题的真人里，停在草稿的人数（改前 11 人里 3 人），以及这类岗上第一次就点改写的人数<br>怎么验：线上库只读，同 12-06 那条查询；人数少，只记数不下结论 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成（上线后才能数，12-20 数） |
| 故事点 | 1（不到 8 点：12-06 本地做完测完，Frank 同日「等凑够 8 点」，改动留在工作区不提交，和后面的功能凑成一批再上线）；12-06 与 #336、#337、#349、#350、#353 凑成 11 点随 faef111c7 上线 |  |  |

### 359 在架能投的岗只有三成进站点地图：缺的是公司的官网、简介、总部，没人点开就没人去查

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 在架能邮箱投的 26,226 个岗里，进站点地图的只有 8,012 个（31%）。岗位自己的条件（有发布日、正文够长、没过截止日、有薪资、有整理版、有城市）25,517 个都过，卡掉的全在公司那三样：有官网的 12,529、有简介的 12,806、有总部城市的 8,667，三样都有的 8,012。站点地图和职位结构化数据（JobPosting）现在用的是同一个条件。付费的 3 位里 2 位是从 ChatGPT 落到职位页进来的；ChatGPT 28 天落地、还在架的 309 个岗里，在站点地图里的 119 个（39%），另外 190 个不在站点地图里也被找到了。照这两个数算，在站点地图里的岗被落地的比例是 1.5%，不在的是 1.0%。官方怎么说：Google 的职位结构化数据必填只有发布日、正文、公司名、工作地点、职位名五样，公司官网、简介、总部都不在必填里；站点地图一张最多 5 万条；OpenAI 的爬虫说明只要求放行 OAI-SearchBot（现在是放行的），没有提站点地图。Bing 站长指南两页普通请求抓不到正文，还没读<br>12-06 Frank「给弄全 不就完了」：不放宽条件，改成把缺的公司信息补上。量出来的数（线上库只读、本机容器日志）：岗位条件都过的 25,517 个岗属于 18,017 家公司，三样齐的 4,028 家（8,012 个岗）；缺的 13,989 家（17,505 个岗）里没官网的 10,726 家、有官网没简介的 1,586 家、只缺总部的 1,677 家，其中只有 1 个在架岗的 11,625 家。现有补全的情况：11-13 起例行抓官网、批量写简介两个容器按 Frank 当天的话停了（「点开哪个公司跑哪个公司呗」），只剩「真人点开」和「雇主板列出过」两种入队；缺的 13,989 家里 10,876 家从没进过队，1,564 家只为翻译名字进过队，256 家被判成人名不查，办过一轮仍缺的 1,292 家。近 14 天官网那条工人每天办完 12 到 18 家，几乎全是真人点开的，队里现在没有待办。还开着的例行找官网（6 小时一轮）累计查过 36,653 家、成功 4,180 家，12-06 这一轮搜索查了 3 家就连续失败停下、新增 0；维基查总部查过 7,997 家命中 305 家，候选已查完。点开那条路走过一轮、现在还有在架岗的 2,325 家里，三样补齐的 1,022 家（44%；只有 1 个岗的 40%，5 个岗以上的 73%）。没官网的公司里约八成的投递邮箱是免费邮箱或宽带商邮箱（小店、农场、私人雇主）。抓官网一家约 1 分钟。照 40% 估：把没进过队的 12,440 家都排进现有队列，约两周办完，能补齐约 5,000 家、约 6,000 个岗，站点地图从 8,012 到 14,000 上下（约 53%），补不到 100% | Frank 12-06 经「获客链接内容形式」会话转来；主会话 12-06 读代码（收录条件是 10-02 Frank「现在只把最全的职位给 google 吧」定的）、线上库只读、线上站点地图实数、官方文档缓存（Google 站点地图两页与职位结构化数据页、OpenAI 爬虫说明）；ChatGPT 落地的两个数是那个会话 12-06 量的，主会话没有重量；12-06 主会话补量：线上库只读三条查询、本机找官网与抓官网三个容器的日志、容器编排文件里 11-13 的停用记录 | 12-06 17:58 上线（9af7468df） |
| 功能 | 有在架岗、公司缺官网 / 简介 / 总部任一样的，自动进现有的查找队列，不用等人点开。走的还是现有三个工人：先由翻译名字的工人判是不是人名（私人雇主，判成人名的不查），再由找官网、抓官网两个工人接着办；用的是本机浏览器和盒子上的模型，不花钱。先后：真人点开的照旧最前，雇主板列出过的其次，这一批最后；没有点开过的待办时一次只取一家，真人点开最多多等一家。查到的照现有回写规矩进公司表，三样齐了，岗就满足现在的收录条件，进站点地图并带职位结构化数据。收录条件一个字不改。三样都有的公司不进这条路，人工核定过的不动，办过一轮的不重办。新公司每小时补排一次<br>12-06 做法：三处。① 新加一句排队的 SQL：有在架岗、缺任一样、有公司页、不在队里、没核定的公司排进队，记 0 次列出。② 翻译工人每分钟来取活的接口，取活前顺带发这一句，一小时至多一次（这一句扫公司表与职位表，线上实测约 0.7 到 1.4 秒）。③ 找官网、抓官网两条取活查询各加一种待办「有在架岗、缺信息的」；抓官网这一种只认简介或总部真缺的，简介是旧版但不缺的不取。岗下架了的公司自动退出待办。没加表、没加列，不用在线上库执行建表改表语句 | Frank 12-06「给弄全 不就完了」「可以,自动入队」；形照 11-06「雇主板列出过的自动入队」那一条（项目 CLAUDE.md 数据约定）；官方：Google「Learn about sitemaps」（缓存 `references/official-docs/cache/md/developers-search-docs-crawling-indexing-sitemaps-overview.md`）；知识库 Programming > Next.js > sitemap.xml（站点地图由库里的行生成）。知识库的 Google 站点地图页还没写 | 12-06 17:58 上线（9af7468df） |
| 验收标准 | 翻译工人来取活时先把该入队的公司排进队、再取活；一小时内再来不重复排；没带钥匙的请求不碰库；排队那一句出错，取活照常<br>怎么验：程序测试（先红后绿）<br>结果（12-06）：新测试 5 条，改代码前 4 条红，改完全过。两个探针都让它变红再还原：删掉「一小时内不重复排」的判法红 2 条，把排队挪到取活之后红 2 条。类型检查 0 错，代码规范检查 0 条 |  | 完成 |
| 验收标准 | 排进队的只有该排的：有在架岗、缺任一样、有公司页、不在队里、没被人工核定；三样都有的不排<br>怎么验：线上库只读跑排队那一句的选取部分，家数对得上另一条独立数法（12-06 量 10,861 家），抽 20 家逐家核<br>结果（12-06，线上库只读，没有写库）：拿代码里那一句的选取部分去跑，选出 10,861 家，键不重复；另一条不用同一种写法的数法也是 10,861 家。逐项违规都是 0：已在队里的 0、三样都有的 0、没有在架岗的 0、人工核定过的 0。抽 20 家逐家看：都有 1 到 2 个在架岗、三样里至少缺一样、都不在队里 |  | 完成 |
| 验收标准 | 找官网、抓官网两个工人取得到这一批：没有点开过的待办时取到 1 家，是有在架岗、缺信息的；三样齐的、核定过的、办过一轮的、判成人名的都取不到<br>怎么验：线上库只读跑新的取活查询；取活查询耗时记下来（12-06 量：现行约 25 毫秒，加条件后约 160 到 280 毫秒，每分钟两次）<br>结果（12-06，线上库只读）：拿代码里两条取活查询去跑，找官网取到 1 家（没官网、有在架岗），抓官网取到 1 家（有官网、没简介）；改之前两个工人都是取活 0 家。候选全集里这次新进的：找官网 1,099 家、抓官网 521 家（都是早先只为翻译名字进过队的），逐项违规都是 0：办过一轮的 0、译名没办完或判成人名的 0、没有在架岗的 0、三样都有的 0、核定过的 0。耗时：现在约 200 到 320 毫秒；模拟 10,861 家全进队、译名都办完之后，两条各约 0.9 到 1 秒（上限估计，每分钟各一次，随着办完的增多往下降）。没验到的一种：有真人点开的待办时点开的排在前面 —— 当时队里没有点开的待办，这一段排序沿用 11-06 的写法没有改 |  | 完成 |
| 验收标准 | 上线后的数：上线第 1 天，查找工人一天办完的家数明显多于上线前（基线每天 12 到 18 家）；上线第 14 天，站点地图条数与在架能投的岗数之比高于基线（8,012 比 26,226，31%；估到 14,000 上下）；ChatGPT 落地的在架岗里在站点地图里的比例（基线 119 比 309）<br>怎么验：线上库只读与线上站点地图实数<br>结果（12-07 第 1 天，线上库只读，数到多伦多 19:46）：查找工人这一天办完 641 家（找到官网或抓完 434 家），其中 615 家是这次自动排进队的、19 家雇主板列出过、7 家真人点开；上线前 11-22 到 12-05 每天 2 到 19 家，几乎全是真人点开的。真人点开的照旧排在前面：12-07 点开的 6 家从点开到办完中位 4 分钟、最长 9 分钟，上线前同样是两三分钟。自动排进队、还等着找官网的 8,340 家，翻译名字没办完的 119 家 |  | 未完成（第 1 天 12-07 数过，明显多于基线；12-20 数第 14 天） |
| 故事点 | 3。和 #276（3 点）合起来 6 点，不到 8 点；提交与否等 Frank 定；全套相关测试 2,156 条里红 8 条，就是 #358 记着的那 8 条，与这次改动无关。要上线才生效：工人取活打的是线上接口。上线后翻译工人先过一遍名字（一万多家约 8 小时），之后找官网约两周办完；12-06 Frank「可以,推上线」，与 #276 凑成 6 点随 9af7468df 上线 |  |  |

### 376 同一家连锁的门店还拆成很多行：带门店号、地名、「Restaurants of 某地」的没并进总的那一行

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | #362 只并「只差法律后缀、Restaurant、标点、大小写」的名字，明确写了「Tim Hortons」与「Tim Hortons Kitchener」不合。雇主页上同一家连锁的门店因此各占一行：线下用 12-07 的雇主池数，名字以一家连锁（在招不少于 10 个、跨两个省以上）开头、后面多出门店号的 45 行（Tim Hortons #1570、Canadian Tire #642、Boston Pizza (910)、Shoppers Drug Mart 2424），多出地名的 115 行（McDonalds Hope、Dairy Queen Camrose、Wendy's Edson），多出其他词的 144 行（McDonald's Restaurants of Canada、Dairy Queen Grill & Chill、Circle K convenience Store、Canadian Tire Slave Lake AB），合计约 300 行、在招约 360 个<br>提出：子会话 12-07 报、主会话 12-06 走查；Frank 12-07「先做数据清理那批」 | | 撤回 |
| 功能 | 一家连锁（合并后在招不少于 10 个、在两个省以上有岗、私营）的合并键是另一个名字合并键的开头时，那个名字并进这家连锁：门店号、地名、店型（Grill & Chill、convenience Store）、「of 某地」都算门店；后面接的是「&」或「and」的不并（Suzanne's & Jenny's 是另一个名字）；名字以另一家连锁开头的连锁（Dairy Queen Grill & Chill）并进那家（Dairy Queen），它名下的门店跟着走。#362「名字还差别的词就不是同一家」那一句对连锁门店作废，非连锁照旧<br>12-07 撤回：Frank 看到 AIP 下 Tim Hortons 一行只写 Miramichi 一个地址，说「就是每家店一行，每家店 情况肯定是不一样的」「用户怎么找雇主 肯定是 一家一家找啊」「你都合并到一起 用户怎么分」。方向反过来，并门店的代码整段删掉（不留第二份），雇主页退回并之前；每家店一行另开第 389 条 | [Google, Job posting structured data: hiringOrganization](../cloud/google-search-central/job-posting.md)：“This must be the name of the company (for example, \"Starbucks, Inc\"), and not the specific location that is hiring” | 撤回 |
| 故事点 | 2 | | |
| 验收标准 | 376.1 访客在雇主页搜 Tim Hortons、Dairy Queen、Shoppers Drug Mart、Boston Pizza、McDonald's，每个只出一行，在招数等于并进来的各行之和；Suzanne's & Jenny's 仍是自己一行<br>怎么验：线下脚本数并前并后的行数与在招数；本地截图<br>线下结果（12-07，仓外检出跑雇主池，读 12-07 凌晨的汇装数据）：26 家连锁并进 237 行、在招 383 个，在招总数不变；Tim Hortons 300 → 366、Subway 121 → 174、Boston Pizza 44 → 85、Canadian Tire 22 → 62、Dairy Queen 37 → 87（连 Grill & Chill 那家）、McDonald's 326 → 354；并进来的名单逐家看过，带别家牌子的两行（Dairy Queen-Papa Johns-Joeys…、Petro-Canada / A&W）跟着第一个牌子走。12-07 12:18 起随每小时一轮上了线上；同日撤回，不再验 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 撤回 |

### 379 职业中介没被滤掉：Quantum 排在全部雇主第 5

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 中介只按公司名里的英文词（recruit、staffing、personnel、placement 等十一个）和 Job Bank 帖上的中介提示句滤。法文名、名字里不带这些词的中介都漏了：Services de Gestion Quantum Ltée 在架 113 个岗（Jobboom 来的），雇主页全部雇主里排第 5；Galaxy Human Resources 8 个、RM Recrutement 6 个、NT Temps 6 个、Aplin 4 个、Supertemp 3 个。这几家公司档里的简介本身写着 recruitment and staffing、temporary staffing agency<br>提出：主会话 12-06 走查；Frank 12-07「先做数据清理那批」 | | 处理中 |
| 功能 | 中介判定多两条：① 公司名里有法文的 recrut（recrutement、recruteur）、单独一个词 temps（NT Temps；连字符后的不算，L'Antre-Temps 是托儿所）、或就叫「某某 Human Resources Inc」（Galaxy Human Resources Inc，没有简介）；② 公司简介第一节（这家公司做什么）自称职业中介：「is a … staffing / recruitment / recruiting / placement / employment / labour supply / temporary help / headhunting agency（firm、company）」，或「provides / offers … staffing / recruitment services（solutions）」。判成中介的帖子和公司名命中的一样整条滤掉（12-07 的规矩不变）。简介说的是别的生意、只是顺带提到 staffing 的（Coastal Lifting 吊车出租、MeganMae Catering）不算 | [NAICS Canada 2022, 5613 Employment services](../projects/56-administrative-and-support-waste-management-and-remediation-services/index.md)：“listing employment vacancies and selecting, referring and placing applicants in employment” | 在做 |
| 故事点 | 2 | | |
| 验收标准 | 379.1 雇主页与职位板都搜不到 Quantum、Galaxy Human Resources、RM Recrutement、NT Temps 的岗；Kognitive Sales Solutions、Coastal Lifting、MeganMae Catering 的岗还在<br>怎么验：线下跑汇装后数被滤的公司与岗数，逐家看名单；本地截图<br>线下结果（12-07）：线上简介 15,913 份里命中 54 份；现在在架的 26,192 个岗里新规则滤掉 16 家、152 个岗（Quantum 111、Galaxy Human Resources 8、NT Temps 6、RM Recrutement 6、Aplin 4、Supertemp 3 …），名单逐家看过都是招聘、派遣公司；Kognitive Sales Solutions 36 个、Coastal Lifting 2 个、MeganMae Catering 2 个、Nunez Construction 1 个照旧在。本地截图未做 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 380 「私人家庭」被当成一家雇主列在雇主页上

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | Job Bank 上保姆、看护这类岗的雇主栏写「Private household」「Private Home」，雇主页把它们当成一家公司列出来：Private household 在招 88 个排第 6，Private Home 24 个；点进去没有官网、简介，是几十户不同人家拼成的一行。站上已有判私人家庭的规则（11-12，找官网时不搜它们），雇主池没用<br>提出：主会话 12-06 走查；Frank 12-07「先做数据清理那批」 | | 处理中 |
| 功能 | 雇主池不收私人家庭（用 11-12 那条规则判），雇主页上不出现；这些岗照旧在职位板上 | [Google, Job posting structured data: hiringOrganization](../cloud/google-search-central/job-posting.md)：“If the organization is hiring anonymously … use the confidential value” | 在做 |
| 故事点 | 1 | | |
| 验收标准 | 380.1 雇主页全部雇主前 20 名里没有 Private household、Private Home，搜 Private 也搜不到这两行；职位板上这些看护岗还在<br>怎么验：本地截图；库里只读数职位板上的岗数不变 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 381 公司分类分错：理发店、加油站、便利店分进餐饮住宿或能源

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 私营公司的分类先用盒子上本地模型只看名字判的，判不出才用在招岗反推的。模型判错的直接上了页面：Sonu Hair Cut、First Choice Haircutters、SmartStyle、Tommy Guns Original Barbershop 是理发店，分进「餐饮住宿」；Circle K 是便利店，分进「餐饮住宿」；Petro Canada、Chevron、Esso、Shell 的岗都在加油站，分进「能源矿业」；Canac 是建材店，分进「金融保险」（名字里没有行业词，本条管不到，归 #384 模型那一类问题）。线上在招的私营公司里模型判过的 12,933 家，和反推的不一样的 1,761 家<br>提出：主会话 12-06 走查；Frank 12-07「先做数据清理那批」 | | 处理中 |
| 功能 | 私营公司先按名字里的行业词定分类，定不了再用模型判的、再用反推的：hair、barber、salon、coiffure、nails、spa → 生活服务；gas station、gas bar、convenience、dépanneur 与加油站牌子（Petro-Canada、Esso、Shell、Chevron、Husky、Co-op Gas）→ 零售批发；restaurant、pizza、café、grill、hotel、inn、resort → 餐饮住宿；trucking、transport、logistics → 运输物流；construction、contracting、roofing、plumbing、electric → 建筑工程；farm、greenhouse、vineyard → 农林渔；dental、clinic、pharmacy、home care、nursing → 医疗健康；daycare、CPE、montessori → 教育。名字里有 supply、wholesale、distribution、realty、animal、auto、car、equipment、manufacturing 的不按名字定（Nguyen Nail Supply 是卖货的、DS Car Clinic 是修车的）；bakery、ranch、poultry 不收（NAICS 面包房、肉禽加工属制造业，Back at the Ranch 是餐馆）。规则住数据层 names 叶，雇主池多存一列「按名字定的分类」（生产库加一列，建表语句先给 Frank 看），雇主页、相似雇主取分类时它排第一 | [NAICS Canada 2022, 8121 Personal care services](../projects/81-other-services-except-public-administration/index.md)：“hair care and esthetic services”；[NAICS Canada 2022, 457 Gasoline stations and fuel vendors](../projects/44-45-retail-trade/index.md)：“retailing motor fuels, whether or not the gasoline station is operated in conjunction with a convenience store” | 在做 |
| 故事点 | 3 | | |
| 验收标准 | 381.1 雇主页上 Sonu Hair Cut、First Choice Haircutters、SmartStyle 显示生活服务，Circle K、Petro Canada、Esso、Shell 显示零售批发；按名字定了分类的公司里抽 30 家逐家看对不对<br>怎么验：线下数按名字定了分类的家数与和原先不一样的家数，抽样表给 Frank；本地截图<br>线下结果（12-07）：雇主池 51,196 行里按名字定了分类的 11,287 行；有在架岗的 17,790 家里分类和原先不一样的 215 家，变化按「原先 → 现在」看：酒店由生活服务改回餐饮住宿 27 家、理发店与 spa 由餐饮住宿改回生活服务 20 家、加油站由能源改回零售 17 家、便利店与加油站由餐饮住宿改回零售 16 家、原先没有分类的施工队 31 家与货运 10 家有了分类；改坏的几种（面包房、guest ranch、肉禽加工厂、设备厂）当场收窄规则后不再出现，剩 STOVE BUILDER INTERNATIONAL 一家（造炉子的，归成建筑工程）。抽样表与本地截图未做 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 382 公司地址是邮政信箱

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 在架岗的公司里 34 家帖子上抄来的地址、66 家官网上找来的总部地址带邮政信箱：KRM Farms 是「PO BOX 1180 Tisdale, SK」，Petro Canada 的总部是「PO Box 2844 150 6 Ave SW」，Eaglekids 是「38380 Buckley Avenue, PO BOX 538 Squamish」。邮政信箱不是上班的地方，按它点开地图找不到店<br>提出：主会话 12-06 走查；Frank 12-07「先做数据清理那批」 | | 处理中 |
| 功能 | 地址里的邮政信箱那一段（PO Box、P.O. Box、Box 加数字、Case postale、C.P. 加数字，连同后面的 Station 某某）去掉；去掉后还有街号的留街址，没有街号的地址留空（页面退回显示市和省，照 CLAUDE.md「精确地址需含街号否则留空」） | [Google, Job posting structured data: jobLocation](../cloud/google-search-central/job-posting.md)：“The physical location(s) of the business where the employee will report to work” | 在做 |
| 故事点 | 1 | | |
| 验收标准 | 382.1 雇主页与公司页上 KRM Farms 地址只显示 Tisdale, SK，Eaglekids 显示 38380 Buckley Avenue, Squamish；线上在架岗的公司里地址带邮政信箱的为 0<br>怎么验：线下跑汇装后数；本地截图<br>线下结果（12-07）：companies 表的地址与总部街址里带邮政信箱的 629 格，去掉信箱后 402 格留下街址（「PO Box 2844 150 6 Ave SW」→「150 6 Ave SW」、「725, rue du Collège」留住），227 格只有信箱或去完没有街号，留空。本地截图未做 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 383 公司名全大写

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 雇主页上在招的 18,359 家里 3,130 家名字全大写（A&W RESTAURANT、BOSTON PIZZA、COMPASSION HOMECARE、MARY BROWN'S RESTAURANT），排在前面的一屏就有四五个，和同屏别的名字不是一种写法<br>提出：主会话 12-06 走查；Frank 12-07「先做数据清理那批」 | | 处理中 |
| 功能 | 名字里所有字母都是大写、且有一个不少于四个字母的词时，按专有名词改成每个词首字母大写：A&W RESTAURANT → A&W Restaurant，MARY BROWN'S RESTAURANT → Mary Brown's Restaurant；不多于三个字母的段当缩写原样（KFC、RV、A&W、A.R.L.），三个字母以内的常见词与姓（Inc、Ltd、Bar、Inn、Spa、Dry、Toy、Lee、Liu）改首字母大写，名字中间的虚词小写（of、and、de、les）；整个名字只有一个词的原样（NCCI、YMCA 是缩写还是词看不出）。只改显示的名字，公司页网址不变 | [Fluent 2, Typography: Casing](../ui-ux/fluent-2/design-language/1-9-typography.md)：“Don't use all caps … because it's difficult to read”；[Fluent 2, Content design](../ui-ux/fluent-2/ux-frameworks-and-guidelines/2-2-content-design.md)：“Capitalize only the first word of a sentence or phrase and proper nouns” | 在做 |
| 故事点 | 2 | | |
| 验收标准 | 383.1 雇主页前 50 名里没有全大写的名字（缩写本身除外，如 KFC、IGA）；全部改过的名字里抽 50 个逐个看，缩写没被改坏<br>怎么验：线下抽样表；本地截图<br>线下结果（12-07）：companies 表 86,468 个名字里改写 11,560 个；抽 60 个看，Boston Pizza、Denny's Restaurants、Mary Brown's Restaurant、Granits la Rochelle Inc. 对；已知的代价是四个字母以上的缩写夹在名字里会被改成首字母大写（「Pro-MEC Elite」那种三个字母的不受影响）。本地截图未做 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 389 雇主页一家连锁只有一行，看不出是哪家店

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 雇主页一家公司只有一行：Tim Hortons 在招 300 个、在 12 个省，地址只写一个城市（选 AIP 时写岗最多的 Miramichi），用户看不出是哪家店、在哪。线下数 12-07 的汇装：在架 25,971 个岗、18,382 家公司，按门店分是约 21,700 家店，开了不止一家店的公司约 1,400 家（Tim Hortons 约 230 家店、Subway 约 95、McDonald's 约 90）<br>提出：Frank 12-07「就是每家店一行，每家店 情况肯定是不一样的」「用户怎么找雇主 肯定是 一家一家找啊」「你都合并到一起 用户怎么分」 | | 处理中 |
| 功能 | 雇主页一家店一行：雇主列照旧是公司名（#362 同名合并照旧），地址列写这家店的地址一行；帖子有街号的按街道地址分店，没有的按城市分。在招数、按职业、按城市的数都按这家店算。侧栏选了 AIP、RCIP、FCIP 只出指定地点里的店（#373「地址换成这家在这些地点岗最多的城市」作废）。点雇主名开公司窗口，先只列这家店的岗，底下一颗钮「全部门店」看全公司。公司页、站点地图不变（仍按公司一页）；LMIA 数、指定雇主名单是官方按公司发的，门店行照显示公司的数；指定雇主胶囊只给在指定地点的店。同批四处界面（Frank 12-07 看效果图时定）：① 地址列可排序（按省、市、街道地址）；② 地址下面加中文灰字「市译名，省译名」，全站显示地址的表格格子都这样（照 10-11「表格格子同样英文黑字 + 灰字」）；③ 手机卡片照职位卡片重排：公司名一行、中文名灰字，地址在左、在招数在右同一行，下面雇主类型与公司分类一行，再下面胶囊；④ 操作列「官网」换成「查看」，点了开这家店的窗口，官网链接放进窗口。数据放法（Frank 12-07「可以，用 B」）：新加一张门店表 employer_stores（一店一行：公司池键、门店、地址、市、省、在招数、指定项目），数据层算好，雇主页列表读它、公司级的东西（名字、分类、官网、LMIA）照旧读雇主池；不在页面上现场按店汇总（站级聚合不许每请求现算）。没有在招岗、只因指定名单或 LMIA 进池的公司给一行，地址用池里的主场市 | [Statistics Canada, NAICS 2022 Introduction: Definition of the establishment](../projects/index.md)：“The establishment is defined as the smallest operating entity”；[Google, Job posting structured data: jobLocation](../cloud/google-search-central/job-posting.md)：“The physical location(s) of the business where the employee will report to work”；Frank 12-07（同上） | 在做 |
| 故事点 | 8 | | |
| 验收标准 | 389.1 雇主页搜 Tim Hortons 出它的各家店，每行地址不同，各行在招之和等于公司在招；只有一家店的公司行和改前一样；地址列点表头能排序，地址下面有中文灰字（英文界面没有）；手机卡片地址与在招数同一行；操作列是「查看」<br>怎么验：线下数汇装后的行数与在招数；本地截图（电脑与 375，中英），与效果图 `.claude/verify/b15/mock389/` 对照 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 验收标准 | 389.2 侧栏选 AIP，Tim Hortons 只出大西洋四省的店；从 Miramichi 那行点名字开窗口，只列 Miramichi 的岗，点「全部门店」后岗数等于全公司在招，网址不变<br>怎么验：本地逐个真点，每步截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 390 对照屏带颜色的胶囊多数在简历里找不到对应的一行

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 改写改成一次调用（bc590af51）之后，对照屏分数卡的胶囊仍是每条要求一枚、都带颜色，简历里标出来的行却少了一半以上。只读查库（脚本 `.claude/verify/hl1207b.mjs`）：12-06 下午旧做法的稿，符合几条就标几行（3 对 3、13 对 13、24 对 24）；12-07 一次调用后的 8 份稿，符合 7 到 13 条，只标了 0 到 5 行。测试号 1763 那一份：7 枚胶囊，简历标 3 行。本地日志里的四关账（模型指了、换成稿里原文、PDF 里核到、信里半句）：模型指了的行全都存下了，一行没丢。少在三处：① 答了「是」、没点哪段工作、也没写补充的职责，改写说明第 10 条不让写进简历（一份稿 13 条里有 6 条这样）；② 答了「否」的要求照样出带颜色的胶囊；③ 英语、「不要求学历」「不要求经验」这类没有哪一行可指<br>提出：Frank 12-07「现在基本找不到 高亮了是么」「找不到变灰 和 分数 也 对不上行啊」「只要高亮，用户一检查是对的，就行了呗」「就是所有高亮都有匹配，都对应相应的分数，就完事了呗」「胶囊别变灰啊。匹配不上的胶囊没必要列出来都」 | Frank 12-07；主会话同日只读脚本 `.claude/verify/hl1207.mjs`、`hl1207b.mjs` 与本地日志 | 处理中 |
| 功能 | ① 改写稿的对照屏只列简历里有对应行的要求：改写后存下了简历那一行（模型指了、将发出的 PDF 里逐字找得到）的才出胶囊，没有的不列出来、不变灰；序号按列出来的几条照帖子里的先后从 1 连着排；帖子栏、简历栏、求职信栏的序号与颜色都跟这一份清单。11-29 #227「每条要求一枚胶囊」、11-26「胶囊数等于职位要求条数」在这一屏作废；为没有对应行的要求补「有依据」的两处旧判（匹配分判对上的、没写时长的经验条）随之撤掉。基础简历屏不动<br>② 答了「是」的职责没说在哪段工作做的：写进技能一节，用帖子的说法写成一个短语，不编是哪段工作；简历没有技能一节的新开一节。改写说明第 10 条里「没点名工作、又不是证书技能职位名的不写进简历」那一句换掉。写进去的那一行模型要指出来，有了行就出胶囊、算分（算分照 #377：将发出的简历里核对得到一行才算「符合」）<br>③ 分数公式不动。英语这类原简历上就判符合、没有行可指的，照旧算分，只是不出胶囊（选择屏的分与对照屏的「之前」要是同一个数，所以不从分数里拿掉）<br>**12-07 下午做到哪**：① 代码已改、没提交（`components/apply/review` 的 after 子桶加 matchedReviewOf，撤 keptReviewOf、answeredReviewOf、loadNoneJds 与只给它们用的常量、类型、两格状态；分数块改看总条数 reqTotal）；② 改写说明第 10 条没动，要先在线下脚本测（花模型钱，12-07 已花约 1.75 美元，当天上限 2）；③ 不用改代码 | Frank 12-07 五句原话；胶囊能点开更多信息才用可点的形：[Fluent 2, 6.40 Tag](../ui-ux/fluent-2/components-react/6-40-tag.md)（Interaction tag：more information or actions related to what the tag represents）；技能一节写与职位相关的关键词或短语、用招聘启事上的词：[Job Bank, 1.5.1.5 Skills](../economics-business/job-bank/job-search/1-5-1-5-skills.md) | 处理中 |
| 验收标准 | 一份改写稿的要求清单里有的存了简历那一行、有的没存：分数卡只出存了行的那几条，序号从 1 连着排，没存行的不出现<br>怎么验：先写单元测试（先红后绿），加变异探针<br>结果（12-07 下午）：`tests/int/reviewMatched.int.spec.ts` 7 条，改代码前红 6 条、改完全绿；两份旧测试改到新口径（`reviewScore`、`reviewAnswered`）；类型检查、eslint 过，相关测试 25 个文件 204 条全绿。变异探针 12 个写好（`.claude/verify/probe390.py`，#390 五个、#391 五个、#392 两个），跑到一半被停下<br>结果（12-07 晚）：探针整套重跑，12 个全部被抓，每个跑完文件与原样逐字节一致；随后在没改坏的工作区重跑五个测试文件 27 条全绿。逐个探针见下面「390 报告 1」 | [SWEBOK, Test Levels: 2.1.1 Unit Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 验收标准 | 答了「是」的职责没点工作、没写补充，改写后这条职责在简历的技能一节里有一行，将发出的 PDF 里逐字找得到，对照屏有它的胶囊与同色的高亮<br>怎么验：先在线下脚本上拿测试号 1763 的原件与回答真改写一次（估 0.13 美元），结果给 Frank 看；过了再改线上的改写说明，新测试号从投递框走真流程再验一次（估 0.14 美元）<br>结果（12-07 晚，线下一段）：脚本 `.claude/verify/s390.mts`（只读连库，走线上的 writeWholeOf，只换第 10 条那一句）真改写一次：量血压、体温、脉搏那一条（答「是」、没点工作、没写补充）写进了新开的技能一节，模型指了这一行，将发出的 PDF 里逐字找得到，判定「符合」；存了行的要求 3 条 → 4 条，符合要求分 80；1 次 Sonnet、61 秒、0.164 美元（预估 0.13）；程序核对 0 条、2 页。逐条见下面「390 报告 2」。线上的改写说明还没改，等 Frank 看过；真流程那一次没跑<br>12-07 晚 Frank 看过三种处理的代价（维持现状、选「其他」必须写一句、空着也收并写进技能一节）后定「按 C 改」：改写说明第 10 条那一句已换成线下测过的那一句（`lib/tailor/whole/prompts.ts`，没提交）；改写相关测试 61 条全过、类型检查无错。答题屏核过：职责、工具、经验三类题点「是」后「工作经历」那一组必须选，这种情形只出在选了「其他」而补充空着，或简历没读出工作。新测试号真流程那一次还没跑（要花模型钱，12-07 已到 2 美元线）<br>结果（12-07 晚，Frank「现在就跑」）：新测试号 1768 真改写一次，两条答了「是」、没点工作也没写补充的职责都写进新开的技能一节（各一行、照帖子的说法、不带时间地点雇主），都出了胶囊，求职信里也各带一句；程序核对没有打回。账本只有 1 次 Sonnet（0.133 美元、74 秒）。这一次本来安排一条职责点第一段工作，因为 #400 的缺陷那组选项没出来，两条都成了空着的；「点了工作的职责仍写在那段工作下面」在新说明下只有线下那一次（报告 2）验过。见「390 报告 4」 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 验收标准 | 新用户在手机（375）与电脑上打开改写稿的对照屏，中英文：分数卡上每一枚胶囊在简历栏里都找得到同色同序号的一行，胶囊数等于简历栏的序号数；答了「否」的要求与英语不出胶囊<br>怎么验：新测试号从投递框走真流程，每步截图；脚本数胶囊数与简历栏序号数<br>结果（12-07 晚，只做了旧稿一段）：测试号 1763、1762 存下的改写稿在英文与中文、375 与电脑四种组合下打开，胶囊数都等于简历栏的序号数（3 对 3、5 对 5），序号从 1 连着排，答「否」的要求与英语不出胶囊，见「390 报告 3」。新测试号从投递框走真流程那一次还没跑<br>结果（12-07 晚，真流程）：新测试号 1768 从投递框传简历、答题、真改写一次，英文 375 每步截图 19 张、17 项检查全过：帖子 9 条要求，简历里有对应行的 4 条，分数卡 4 枚胶囊、简历栏序号 1 到 4，总分 92（改写前 50）。同一份稿再用中文 375、英文电脑、中文电脑各开一遍，34 项检查全过。见「390 报告 4」 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 验收标准 | 12-07 之前存下的改写稿再打开：只出存了行的胶囊，不报错；一条都没存行的稿分数卡只有分数<br>怎么验：测试号 1750（一行没存）与 1762（存了 5 行）的旧稿各开一次截图<br>结果（12-07 晚）：1750 的旧稿打开只有分数（68，改写前 52），没有胶囊，页面没有报错；1762 的旧稿出 5 枚胶囊，简历栏 5 个序号，逐枚点都对得上；打开旧稿没有触发改写，账本没有新增调用。见「390 报告 3」 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 故事点 | 5 |  |  |

#### 390 报告 1：变异探针（12-07 晚）

每次跑的报告放在这一块下面（Frank 12-07「每次跑的报告 应该放到知识库吧」）；只写数与帖子里的原句，不写简历内容。

脚本 `.claude/verify/probe390.py`：每个探针把代码改坏一处，跑对应的测试文件，测试变红算被抓；跑完把文件按原字节还原并核对。

| 探针 | 编号 | 改坏的是什么 | 对应的测试文件 | 结果 |
|---|---|---|---|---|
| P1 | #390 | 清单不过滤，没存行的要求也留下 | `reviewMatched` | 被抓 |
| P2 | #390 | 按「有依据」过滤，不按存没存行 | `reviewMatched` | 被抓 |
| P3 | #390 | 只在求职信里有一句的要求也留下 | `reviewMatched` | 被抓 |
| P4 | #390 | 「帖子没列要求」按屏上的胶囊数判，不按总条数 | `reviewMatched` | 被抓 |
| P5 | #390 | 一枚胶囊都没有时把分数藏起来 | `reviewMatched` | 被抓 |
| P6 | #391 | 窄屏点胶囊不滑 | `reviewJumpNarrow` | 被抓 |
| P7 | #391 | 那一行已经看得见也照滑 | `reviewJumpNarrow` | 被抓 |
| P8 | #391 | 滑到最后一处，不是最靠前的一处 | `reviewJumpNarrow` | 被抓 |
| P9 | #391 | 贴着屏幕上下沿也算看得见 | `reviewJumpNarrow` | 被抓 |
| P10 | #391 | 滑到刚露出来就停，不停在屏幕中间 | `reviewJumpNarrow` | 被抓 |
| P11 | #392 | 求职信栏退回骨架 | `reviewLiveWait` | 被抓 |
| P12 | #392 | 两栏写同一句 | `reviewLiveWait` | 被抓 |

合计 12 个里被抓 12 个。

#### 390 报告 2：第 ② 件线下改写（12-07 晚，测试号 1763）

脚本 `.claude/verify/s390.mts`：只读连库取测试号 1763 那一岗存下的判定、回答、原件与帖子，走线上的改写函数真改写一次，不写库、不改线上代码。改写说明只换第 10 条里的一句，别的一字不动。

| | 那一句 |
|---|---|
| 线上现在 | A statement that names no job and is not a credential, a skill or a title is left out of the resume. |
| 线下换成 | A duty the candidate answered yes to without naming a job goes into the skills section, as one short phrase of its own in the posting's wording (open a skills section when the resume has none): never under a job, and never with a place, an employer or a date the candidate did not give. That line shows its requirement: when you mark where the requirements are shown, point at it. |

| 条 | 种类 | 帖子里的要求 | 答题 | 改写后判定 | 存了行（出胶囊） | 行在稿里哪一节 |
|---|---|---|---|---|---|---|
| 1 | 语言 | English | 没问 | 符合 | 否 | |
| 2 | 学历 | Secondary (high) school graduation certificate or equivalent experience | 没问 | 符合 | 是 | 教育一节，条目的标题行 |
| 3 | 经验 | 7 months to less than 1 year of experience in personal care or nursing home work | 是，点了一段工作 | 符合 | 是 | 工作经历一节，所点那段工作的标题行 |
| 4 | 职责 | Supply and empty bed pans | 是，点了一段工作 | 符合 | 是 | 工作经历一节，所点那段工作下面新加的一行 |
| 5 | 职责 | Take patients' blood pressure, temperature and pulse | 是，没点工作，没写补充 | 符合 | 是 | 技能一节（新开的），一行「Taking patients' blood pressure, temperature and pulse.」 |
| 6 | 职责 | Serve meal trays and feed patients | 否 | 没写 | 否 | |
| 7 | 职责 | Weigh, lift, turn and position patients | 否 | 没写 | 否 | |

| 量的什么 | 线上现在的说法（库里存下的那份稿） | 线下换了那一句 |
|---|---|---|
| 存了行的要求（对照屏出几枚胶囊） | 7 条里 3 条 | 7 条里 4 条 |
| 第 5 条（要测的那一条） | 没写进简历，没有行 | 写进技能一节，模型指了，将发出的 PDF 里逐字找得到 |
| 符合要求分 | | 答题前 50，改写后 80 |
| 程序核对（编造的数字、雇主、职位名） | | 0 条，头一稿就过，没有重做 |
| 页数 | | 2 页，原件 2 页，没有为压页去掉的行 |
| 模型调用 | | 1 次 Sonnet 5.5，61 秒，输入 13,531、输出 8,247 token，0.164 美元（预估 0.13） |

看到的两处：技能一节是新开的，里面只有这一行；第 4 条的便盆写在仓库那段工作下面，是答题时点的那段工作（点选的工作与职责搭不搭，程序不判断，12-07 上线 #388 时已记）。只跑了这一份稿一遍。

#### 390 报告 3：旧稿打开对照屏（12-07 晚，测试号 1763、1762、1750；#390 与 #391 共用）

脚本 `.claude/verify/q390.mjs view`：用现成的测试号登录本地，打开这一岗存下的改写稿，数分数卡的胶囊与简历栏页边的序号，逐枚点胶囊并截图；不调模型、不点发送。截图在本机 `.claude/verify/v390/old/`（含简历内容，不放这里）。

| 测试号 | 存下的稿 | 语言 | 窗口 | 胶囊数 | 简历栏序号数 | 序号 1 起连着 | 逐枚点后那一行在窗口里 | 再点一次不滑 | 页面报错 | 触发改写 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1763 | 7 条要求，存了 3 行 | 英文 | 375 | 3 | 3 | 是 | 3 枚里 3 枚 | 是 | 无 | 无 |
| 1763 | 同上 | 中文 | 375 | 3 | 3 | 是 | 3 枚里 3 枚 | 是 | 无 | 无 |
| 1763 | 同上 | 英文 | 电脑 | 3 | 3 | 是 | 电脑上不量 | 是 | 无 | 无 |
| 1763 | 同上 | 中文 | 电脑 | 3 | 3 | 是 | 电脑上不量 | 是 | 无 | 无 |
| 1762 | 存了 5 行 | 英文 | 375 | 5 | 5 | 是 | 5 枚里 5 枚 | 是 | 无 | 无 |
| 1762 | 同上 | 中文 | 375 | 5 | 5 | 是 | 5 枚里 5 枚 | 是 | 无 | 无 |
| 1762 | 同上 | 英文 | 电脑 | 5 | 5 | 是 | 电脑上不量 | 是 | 无 | 无 |
| 1762 | 同上 | 中文 | 电脑 | 5 | 5 | 是 | 电脑上不量 | 是 | 无 | 无 |
| 1750 | 一行没存 | 英文 | 375 | 0 | 0 | | | | 无 | 无 |
| 1750 | 同上 | 中文 | 电脑 | 0 | 0 | | | | 无 | 无 |

测试号 1763 那一份为什么是 3 枚（帖子列了 7 条）：

| 条 | 帖子里的要求 | 出不出胶囊 | 原因 |
|---|---|---|---|
| 1 | English | 不出 | 判符合，简历里没有哪一行可指，照算分 |
| 2 | Secondary (high) school graduation certificate or equivalent experience | 出 | 教育一节有行 |
| 3 | 7 months to less than 1 year of experience in personal care or nursing home work | 出 | 答「是」并点了一段工作 |
| 4 | Supply and empty bed pans | 出 | 答「是」并点了一段工作 |
| 5 | Take patients' blood pressure, temperature and pulse | 不出 | 答「是」但没点工作、没写补充，线上的改写说明不写进简历（第 ② 件要修的，见报告 2） |
| 6 | Serve meal trays and feed patients | 不出 | 答的「否」 |
| 7 | Weigh, lift, turn and position patients | 不出 | 答的「否」 |

这一份的总分 85 怎么来的（Frank 12-07「只有 三点 匹配 85 分 高分？」）：总分三块，符合要求 50、简历规范 20、求职信 30。符合要求 35：硬条件三条（英语、学历、经验）都符合，占六成；职责四条只符合一条，占四成里的四分之一，合 70 分，折半 35。简历规范 20、求职信 30 都是满的。改写前 47 是 25 加 16 加 6（没有信，按默认模板算）。

脚本第一遍报过 4 条不过，是脚本认错了：胶囊上的序号是重排后的 1、2、3，页面元素上记的是要求自己的编号；改成按页边印的序号找之后全过，页面代码没动。

看到的一处（不在这三块里，没动）：帖子栏里「Experience: 7 months to less than 1 year」那一行没有标序号 3（整理版的写法和要求原句对不上），排队 #360 管帖子栏的位置。

#### 390 报告 4：新测试号真流程（12-07 晚，测试号 1768；#390、#391、#392 共用）

脚本 `.claude/verify/q390.mjs go`：新建 `@test.local` 号，简历是测试号 1747 那份的副本，从投递框里传；岗 25284794；英文、375 宽；答题后真改写一次，发送请求一律拦掉。截图在本机 `.claude/verify/v390/flow1/`（含简历内容，不放这里）。

| 步 | 做了什么 | 看到的 |
|---|---|---|
| 1 到 2 | 新号开投递框、传简历 | 出选择屏 |
| 3 到 5 | 答前三题（不是要求题） | 照常 |
| 6 | 证书题「Basic Cardiac Life Support (BCLS) Certificate」答「是」、补充空着 | 能走 |
| 7 | 证书题「CPR Certificate」答「否」 | 能走 |
| 8 | 职责题「Accompany patients on outdoor recreational activities」答「是」 | 只出「补充」框，没有「工作经历」那一组（#400 的缺陷），空着走 |
| 9 | 职责题「Assist with cleaning, sterilizing, setting up and assembling of medical equipment」答「是」 | 同上，空着走 |
| 10 到 11 | 最后一题、汇总屏 | 有「改写」主钮 |
| 12 到 13 | 点改写，5 秒后截等待屏 | 简历栏「Tailoring resume …」、求职信栏「Writing cover letter …」同时在（#392） |
| 14 | 86 秒后出对照屏 | 总分 92，改写前 50；4 枚胶囊；简历栏序号 1 到 4；求职信栏序号 1 到 4 |
| 15 到 18 | 逐枚点胶囊 | 点完后简历里那一行都在窗口里（位置 318 到 446，窗口高 812）（#391） |
| 19 | 再点已选中的那一枚 | 页面不动 |

帖子 9 条要求里出胶囊的 4 条：

| 序号 | 帖子里的要求 | 简历里对应的一行在哪 |
|---|---|---|
| 1 | Accompany patients on outdoor recreational activities | 新开的技能一节（答「是」、空着） |
| 2 | Assist with cleaning, sterilizing, setting up and assembling of medical equipment | 新开的技能一节（答「是」、空着） |
| 3 | College, CEGEP or other non-university certificate or diploma | 教育一节 |
| 4 | Basic Cardiac Life Support (BCLS) Certificate | 证书一节 |

不出胶囊的 5 条：English（判符合，没有哪一行可指）、Experience an asset、Perform other duties related to patient care and comfort、答「否」的 CPR Certificate、简历里没有的 Health Care Aide Certificate。

同一份稿再开三遍（`q390.mjs view`，不调模型）：

| 语言 | 窗口 | 胶囊数 | 简历栏序号数 | 检查项 | 不过的 |
|---|---|---|---|---|---|
| 英文 | 375 | 4 | 4 | 17（含真流程） | 0 |
| 中文 | 375 | 4 | 4 | 14 | 0 |
| 英文 | 电脑 | 4 | 4 | 10 | 0 |
| 中文 | 电脑 | 4 | 4 | 10 | 0 |

账本（这一次真流程）：Haiku 3 次（查简历 2 次、填档案 1 次，合计 0.0026 美元），Sonnet 1 次改写 0.1330 美元、74 秒；改写之后没有新增调用。12-07 全天约 2.05 美元，超 2 美元线约 0.05（Frank「现在就跑」）。

看到的两处：① 职责题点「是」后没出「工作经历」那一组，记成 #400，当晚已改；② 脚本数序号的写法认不出帖子栏的标记（电脑截图上帖子栏标着序号 1、2），帖子栏没有计入这几遍检查；帖子栏的位置归排队 #360，没动。

### 391 手机上点分数卡的胶囊，简历不会滑到那一行

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 对照屏点一枚胶囊，简历栏滑到那一行这一步只在宽屏（三栏并排）上有；窗口 1100 像素及以下（三栏竖排，手机都在内）点了不滑，用户得自己在缩小的两页简历里找那条细色带。读代码看到的（`components/apply/review/hooks.ts` 的 useReviewPdf），主会话 12-07 先前对 Frank 说「点了跳到那一行」说错了<br>提出：Frank 12-07「只要高亮，用户一检查是对的，就行了呗」 | Frank 12-07；主会话同日读代码 | 处理中 |
| 功能 | 窄屏上点胶囊也滑到简历里那一行：那一行滑进屏幕里看得见的位置，分数卡不必留在屏幕里；再点同一枚取消选中时不滑。宽屏照旧<br>**12-07 下午做到哪**：代码已改、没提交（pick 子桶加 jumpToFirst，useJump 窄屏走它）；`tests/int/reviewJumpNarrow.int.spec.ts` 8 条，改代码前红 6 条、改完全绿。探针没跑完，375 上逐枚点的实测没做 | Frank 12-07；胶囊能点开更多信息才用可点的形：[Fluent 2, 6.40 Tag](../ui-ux/fluent-2/components-react/6-40-tag.md)（Interaction tag） | 处理中 |
| 验收标准 | 用户在手机（375）上点一枚胶囊，简历里同色的那一行出现在屏幕里；点另一枚，滑到另一行<br>怎么验：测试号在 375 宽的窗口里逐枚点，脚本量那一行的位置在不在窗口里，每枚截图<br>结果（12-07 晚）：测试号 1763（3 枚）与 1762（5 枚）在 375 宽、英文与中文各点一遍，共 16 次：点完后那一行的序号都在窗口里（窗口高 812，位置在 344 到 674 之间，不在标题栏与底栏底下）；再点一次已选中的那一枚，页面不动。见「390 报告 3」。新改写的稿上还没点过，等真流程那一次<br>补（12-07 晚）：新改写的稿（测试号 1768，4 枚）在 375 宽英文与中文各点一遍，8 次点完后那一行都在窗口里（窗口高 812，位置在 318 到 451 之间）；再点已选中的那一枚页面不动。见「390 报告 4」 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 故事点 | 2 |  |  |

### 392 改写等待时求职信一栏只有骨架，看不出也在写

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 改写等待的那一屏，简历栏转圈写「Tailoring resume …」，求职信栏只放骨架。12-01 #237 定这个形时，简历与求职信是先后两步；12-07 起改写是一次调用，两份一起写，求职信栏仍只有骨架<br>提出：Frank 12-07 看等待屏截图「下面是不是也同时叫 tailoring cover letter... 啊」 | Frank 12-07 | 处理中 |
| 功能 | 改写在跑时两栏同时各出一行转圈与这一栏在做什么：简历栏「Tailoring resume …」，求职信栏「Writing cover letter …」（词条已有）；12-01 #237「另一栏放骨架」在改写这一步作废。没有在跑的步骤时（打开已有草稿）两栏照旧写通用的加载<br>**12-07 下午做到哪**：代码已改、没提交（`reviewlive.tsx`）；`tests/int/reviewLiveWait.int.spec.ts` 第一条改成新口径，先红后绿。探针没跑完，真流程等待屏的截图没做 | Frank 12-07；超过三秒的加载配一句话、尽量具体：[Fluent 2, 6.37 Spinner](../ui-ux/fluent-2/components-react/6-37-spinner.md)（Spinner Label、Specific Label） | 处理中 |
| 验收标准 | 用户点「按职位改写」后等待时，简历栏与求职信栏各有一行转圈，分别写着改简历与写求职信，中英文、手机与电脑<br>怎么验：先写测试（先红后绿）；真流程那一次改写的等待屏截图<br>结果（12-07 晚）：新测试号 1768 点改写后 5 秒截等待屏（英文 375）：简历栏一行转圈写「Tailoring resume …」，求职信栏一行转圈写「Writing cover letter …」，两栏同时在；86 秒后出对照屏。中文与电脑的等待屏靠测试（`reviewLiveWait`）与探针，没有再花一次改写去截。见「390 报告 4」 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 故事点 | 1 |  |  |

### 400 新号在投递框刚传完简历就答题，职责题点「是」后不出「工作经历」那一组选项

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 12-07 晚新测试号 1768 从投递框传简历走真流程：职责题点「是」之后只有一个「补充」框，没有 #388 的「工作经历」那一组单选，两条职责都只能空着走。原因查实：这一组的选项（简历里读出的各段工作）跟着题一起取，选择屏一出来就取一次、之后不再取；简历传完到读好约 9 秒（本地日志：存文件 00:42:22，读好 00:42:32），这一岗的判定是存下的、取题不到 1 秒就回来，那时简历里的工作还没存下，取到的是空列；读好之后用同一个号再取一次，回来 3 段（只读脚本 `.claude/verify/quizget390.mjs`）。判定要现判的时候（三次模型调用）取题比读简历慢，所以 #388 验收时没撞上。答题屏里电话、所在地那几格 11-25 已经会在「简历读好了」时重取，工作清单没接上<br>提出：Frank 12-07 看答题屏截图「选项没出来啊」 | Frank 12-07 | 处理中 |
| 功能 | 答题用的题与工作清单在「简历读好了」那一刻重取一次（与补充信息同一个信号）；第一次还没取完时不重取（那一次会在判定之后才读工作清单）。重取不调模型：判定与译文读存下的。已经答到一半的题不受影响（题号不变） | 预设选项供人挑：[Job Bank, 1.5 Resume Builder](../economics-business/job-bank/job-search/1-5-resume-builder.md)；单选组：[Fluent 2, 6.30 Radio group](../ui-ux/fluent-2/components-react/6-30-radio-group.md) | 处理中 |
| 验收标准 | 新用户在投递框传完简历马上答题，职责、工具、经验三类题点「是」后出「工作经历」那一组，选项是本人简历里的各段工作加「其他」<br>怎么验：先写测试（先红后绿）；新测试号用同一份简历、同一岗（判定是存下的，最容易撞上）从投递框走到答题屏，截图；不点改写、不花改写的钱<br>结果（12-07 晚）：新测试 `tests/int/applyScoreQuizReload.int.spec.ts` 4 条，改之前「读好之后重取」那条红、改之后全绿；探针 3 个全部被抓（`.claude/verify/probe400.py`）；类型检查与 lint 无错。新测试号 1769 用同一份简历、同一岗从投递框走到答题屏（英文 375，11 张截图）：两条职责题点「是」后都出了「工作经历」那一组，各 4 项（3 段工作加「其他」），一条点第一段工作、一条点「其他」空着，都能点「下一题」，走到汇总屏；没点改写，账本只有 3 次 Haiku（合计不到 0.003 美元）。见「400 报告 1」 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 完成 |
| 故事点 | 1 |  |  |

#### 400 报告 1：答题屏的工作清单（12-07 晚，测试号 1768、1769）

| 做了什么 | 结果 |
|---|---|
| 查原因：测试号 1768 答题当时的截图 | 职责题点「是」后只有「补充」框 |
| 查原因：本地日志里传简历到读好的时刻 | 存文件 00:42:22，读好 00:42:32，隔约 9 秒 |
| 查原因：读好之后用 1768 再取一次题（`.claude/verify/quizget390.mjs`，只读） | 0.7 秒回来，工作清单 3 段 |
| 新测试 `applyScoreQuizReload` 4 条（没有信号只取一次、读好之后重取、没取完不另取、卸下之后不取） | 改之前 1 条红，改之后 4 条全绿 |
| 探针 3 个（不听信号、没取完也重取、卸下不摘监听） | 3 个全部被抓 |
| 新测试号 1769 走到答题屏（`q390.mjs quiz`，英文 375，同一份简历、同一岗） | 两条职责题点「是」后都出「工作经历」那一组，各 4 项；3 项检查全过 |

改动两处：`components/apply/quiz/hooks.ts` 的 `useScoreQuiz` 多听一个「简历读好了」的页面信号，`quiz/constants.ts` 加这个信号的名字。服务端没动。

没验的：真人的号里这一种（判定是存下的、又刚传完简历）有多少没查；判定现判的那条路（取题比读简历慢）靠测试第三条，没有另起一个新岗去真跑。

## 排队

按对「有人真的掏钱」的影响排。用户从想投一个岗到付费，按消费者购买决策过程的五个阶段看；「在本站是哪一步」是本站自己的对应，「现在的情况」前四行是 11-28 查库记下的数，第 5 行是 12-03 的。

| 阶段 | 在本站是哪一步 | 现在的情况 | 来源 |
|---|---|---|---|
| 1 需求确认 | 看到一个想投的岗 | 访客七成来自 ChatGPT，落在职位页 | [OpenStax, Principles of Marketing 3.3: Stage 1: Need Recognition](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 2 信息搜索 | 开投递框，看有哪几种投法 | 注册框 7 天打开 237 次，完成 31 次 | [OpenStax, Principles of Marketing 3.3: Stage 2: Information Search](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 3 评估备选方案 | 用掉免费的那一次改写，和直接投自己的简历比 | 用掉免费改写的 28 人里，20 人之后没再开任何岗 | [OpenStax, Principles of Marketing 3.3: Stage 3: Evaluation of Alternatives](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 4 购买决定 | 第二个岗点发送时弹出的升级框 | 走到锁定选择屏的 9 人里没有人点到发送，升级框弹出 0 次 | [OpenStax, Principles of Marketing 3.3: Stage 4: Purchase Decision](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 5 购后评价 | 付费之后继续用、续不续 | 真实付费 2 人，付费后都没有再留下动作（见 #299） | [OpenStax, Principles of Marketing 3.3: Stage 5: Post-Purchase Evaluation](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |

### 问题

12-05 夜清过一遍（Frank「清一遍」）：对着 12-04、12-05 上线的各批、代码和线上库（只读），69 条里 28 条关闭或并掉，移到[当天的页面](2026-12-05.md)；留下 41 条（其中 #346 同夜挪进「正在处理」），状态以「12-05 清排队」开头的是这次核到的事实，写「没核实」的没有拿原例重放。

按付费路径的五个阶段分组，组内对付费影响大的在前。状态一列写这一条现在卡在哪：可排批、来源未补（没有来源不许开发）、只记了问题、等 Frank 定。

#### 1 需求确认：今日推荐、提醒信、我的通道

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 298 | 今日推荐不到 10 条，而且全是前两天推过的：新帖轮完了，「推过的不再推」等于没生效 | 主会话 12-03 查 #295 时看到：user 11 今天 7 条，每条在 11-30 到 12-02 都推过（最近一次是 12-01 的 2 条、12-02 的 5 条）；原因没查（候选池按什么条件取、为什么只剩这几条），也没数别的真人是不是一样 | 12-05 清排队：仍在。12-05 夜只读查库：当天收到推荐的 10 位真人里 5 位不到 10 条、2 位全是之前推过的，人均 7.6 条里 2.4 条推过；user 11 当天信里 9 条、6 条推过。原因仍没查<br>只记了问题，功能未写（原因没查） |
| 299 | 两位付费会员付费后一封推荐信都没收到：每日推荐取出来是 0 条就不发，而设了每天推荐的会员又被跳过「新职位匹配信」，等于什么都不发 | Frank 12-03「所以老会员 基本没回来点是么」；主会话只读查库：586（11-20 付费）投递 30 封都在 11-20 到 11-22，之后没有任何记录；1475（11-30 付费）只有付费当天的 2 封投递；两人推送都是「每天」，last_daily_at 都是空，推荐记录里没有一条是信发的。586 的目标是拿 PR，档案缺语言和工作年限，推荐直接回空；1475 找工作、不缺档案项，候选也是 0 条（同 #298，原因没查）。发信那一轮里，在「每天」名单里的会员只记抽选行、不发匹配信（留给每日推荐带），每日推荐又因为 0 条跳过。页面访问没有按人记，只能说没有留下动作 | 12-05 清排队：机制已随 #300 第 4 条上线，人还没收到：12-05 夜只读查库，586、1475 两位自 11-28 起没有任何一封信的记录，12-05 付费的那位当天收到 1 条。两位老会员为什么取不出岗没查（同 #298）<br>#300 第 4 条已上线（43bd48b6a）：会员不看每周那一天，照收新职位匹配信；当天推荐是 0 条的会员仍然不发，原因同 #298，没查 |
| 302 | 薪资给得高的岗排不到前面：推荐指数里薪资只占 10 分（找工作：匹配 50、地点 20、新鲜度 20、薪资 10；拿 PR：匹配 40、雇主信号 20、新鲜度 20、薪资 10、地点 10），12-02 #279 加新鲜度时从 25 降到 10 | Frank 12-03「薪职高的要往前排吧」「先加入到 开发日志里」；主会话建议调权重、不按绝对薪资排（按绝对数经理岗霸榜），没动代码 | Frank 12-07「按默认定」：封版期间不动排序，解封后先出重放给 Frank 看 |
| 312 | 推荐信、周报、会员匹配信里，公司名和地点挤在一行（「Atlantic Private Protection Service, South Brookfield, NS」），要分两行 | Frank 12-03 看推荐信截图「这个地址和公司名要换行吧」；三种信共用一个职位块，公司与地点用逗号连成一行 | 只记了问题，功能未写 |
| 313 | 薪资上下限一样时写成区间：推荐信里出现「$38–$38/hr」 | 主会话 12-03 渲染推荐信截图时看到（Kitchen Manager 一岗）；信只照登 salary_text，这串是数据层拼的，几岗这样没查 | 只记了问题，功能未写 |
| 281 | 我的通道把一省的通道全列出来，满足条件的和不满足的混在一起，没有先后 | Frank 12-02「今日推荐那部分，还是 我的通道 这些都是推荐的」；主会话当天读代码：分组后照官方分类的先后列 | Frank 12-07「按默认定」：做，只改排序（约 1 点），可排批 |
| 375 | 库里有 101 个岗状态 open，却已经不在 mart 里，对账没关掉；雇主页在招数因此与库直数差 1 到 2（Restaurant Normandin 10 对 11，McDonald's FCIP 4 对 6）。12-07 第 14 批子会话验收时查到 | 子会话 12-07 报 | 只记了问题，功能未写 |
| 384 | 公司中文译名错：Circle K 译成「环亚集团」、Sonu Hair Cut 译成「索尼的发型」、Nord Quantique 译成「北欧量子」、7-Eleven 译成「七十一一便利店」、Wok Box 译成「wok盒」、帕特森食品集团有限公司后面多一个句号。译名是盒子上本地模型只看名字给的。线下同一条提示词跑 40 个错例：现用的 qwen3.6 与盒子上更大的 qwen3.8 都有一半左右译不好，qwen3.8 还会编出别的公司名（Canac 译成「加拿大汽车协会」）（主会话 12-07） | 主会话 12-07 | 做法已定（Frank 12-07「按默认定」：B，没有官方中文名的公司不出中文灰字，宁可留空不瞎猜；CLAUDE.md 公司名那一条 12-07 已改），可排批 |

#### 2 信息搜索：开投递框、传简历、读简历、读帖子

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 344 | 职业相不相关的判定，对同一份简历先传与后传结果不一样：新号头一次传一份收银、保姆经历的测试简历投护理助理的岗不拦（读简历时给档案填的职业码在这个岗的相近职业表里）；同一个号先传一份技术岗简历被拦、再重传这一份仍被拦（档案里的职业码只在头一次传时填、重传不更新，简历自己带的职业码又是另一个、不在相近表里）。真正相关的简历（简历自己带的码就相关）重传后照常放行，12-05 两组实测都过 | 主会话 12-05 做 #340 重传走查时撞见（测试号 1683）；判定本身这一批没动 | 只记了问题 |
| 328 | 「职责在上、雇主与日期在下、没有职位名」这种排法的简历，读出来的工作经历是乱的：两句职责被读成职位名，起止日期只读出一个月份，改写稿里有一段工作的标题是一整句职责；同一份原件四次读出来三种结果（空白、「Part-time」、职责句） | 主会话 12-04 第 11 批整套重跑时看到（测试号 1634、1639、1645、1650，同一份真人原件的副本）；真人那份 11 月读的是职位名空白。与 11-21 记过的「两栏排版工作经历抽乱」是同一类。没查这种排法在真人简历里有几份 | 12-05 清排队：改写已经不读这张表（#324），这一条只剩读取表本身。还在用这张表的：档案预填、筛选题预填、职业相不相关的判定、在线填写表单、基础简历的匹配与检查（读代码列的，没有逐处走查）。#326、#316、#317、#284 并到这一条。下面是清之前的记录<br>功能未写。12-04 下午线下脚本试了「读完用程序查一遍，查出毛病的带着毛病清单重读一遍」（Frank「可以，试一下」），没动网站代码：<br>原因查到了：网站抽出来的原文是全的（日期、「兼职」、「可全职」那几行都在），丢在 Haiku 按固定表格填的那一步；读完之后的程序只核「字是不是原件里的」，不核「原件的字有没有着落」。<br>程序查三样，不调模型：① 职位名一格是一整句话或超过 8 个词；② 有的工作没有年份；③ 原件有哪一行在读出的结果里找不到。五份测试副本上 ①② 只报转行那份（两个职位名是职责句、两段工作没日期），其余四份零误报；③ 报出仓库工那份丢的「可全职」一行与转行那份丢的「兼职」。<br>拿库里真人的读取结果量了 ①②（只读，不调模型）：97 份里 90 份有工作经历，24 份被报出来。看了其中 16 份，13 份确实读错，3 份是误报（职位名本来就长、子条目本来没日期）。读错的不只「职责在上」这一种排法：节标题（成就、职责、学历、语言）被读成一段工作，本人的名字、电话、城市、推荐人、页眉页码被读成职位名或雇主，雇主和职位名挤在一格。没核实这些是不是现在这版读法读出来的（都是 11-18 到 12-03 存的）。<br>重读：用网站现在的提示词加一段由检查结果拼出来的话（不手写任何一份简历的内容），仍用 Haiku。转行那份跑了 5 次，1 次因输出上限太小被截断，其余 4 次都读对（两段工作职位名留空、起止日期与「至今」「兼职」都在）；Sonnet 也读对，贵约 8 倍，没有更好。13 份真人简历重读后工作经历这一栏都理顺了（标题、名字、电话、页码不再当工作，雇主与职位名分开，日期都在），剩一份拿不准（一段课外活动的雇主填成了一个人名）。<br>过程里踩到、带进代码时要一起处理的四处：a) 输出上限 6000 不够，Haiku 一次用了约 6000 到 7000，要按网站现在的 16000；b) 提示里第一版写「这些职位名是职责句」，把只是太长的真职位名也清空了（13 份里 3 份），改成「这一格不对，是职责就挪进要点，是职位名和雇主挤一起就拆开，原件给了职位名不许丢」后三份都读回来；c) 「原件每一行都要有着落」这句话让模型把同一个文件里的求职信、页眉、个人资料也建成一节（13 份里 5 份多出这类节），求职信已加一句排除并验过，页眉与个人资料那类还没处理，这些节会不会印进简历没查；d) 第 ③ 样在真人简历上每份还报 0 到 6 行，多半是误报（职位名与雇主同一行被拆开、技能句被拆成词），现在只能当参考，不能当触发重读的条件，所以 #326 那种整行读丢还没有可靠的查法。<br>没覆盖：重读结果没有接网站读完后的程序还原那几步，也没有拿去真改写一遍看印出来的简历；被报出来但没看的 8 份。花费约 0.14 美元（Haiku 34 次、Sonnet 2 次），不在全站账本里<br>Frank 12-04 看完结果：「你能不能别打补丁一样的修」。「读完查一遍、查出毛病再重读」撤回，不做：它是在读错之后补救，试验里已经连加了四处特例（上面 a 到 d）。根因核过代码：第一遍读用的提示词是从开源项目 Resume Matcher 搬来的通用模板，本站只加了两句（照抄不改字、技能逐项抄），没有写什么算一段工作、职位名可以留空、职责句不是职位名、节标题与页眉页码与姓名电话不是工作、雇主和日期写在职责下面的排法怎么认、同文件的求职信不算简历、表里没有对应格子的行放哪。重读能读对，靠的就是补上了这些话，用的还是同一个模型。改法：把这些规矩写进第一遍的提示词，一遍读对；程序检查只当线下量尺（改之前改之后各量一遍全部真人简历），不进线上流程。没验证：只写通用规矩、不带「上一遍哪几格错了」的清单，一遍能不能读对，要先用脚本在全部 90 份真人简历加 5 份测试副本上量 |
| 339 | 付费用户 1667 的简历读完后，三行栏目标题「Core Skills」「Education」「Language」被记成「原件里有、读出来没有」的漏行；读出来的各格里学历 2 段、技能 16 条、语言 1 条都在，被记的只是标题这一行本身；判漏行时只放过全大写的标题，首字母大写的标题没放过，疑似误报；12-05 看了第一封改写稿（2963）的 PDF，学历、技能、语言三节都在。没查：这三条待确认项有没有给用户看到、其余三份改写稿、其他真人简历有多少条同样的误报 | 主会话 12-05 查当天用户时在库里看到（parsed_todo）；Frank 12-05「查一下他简历读丢三段的原因」，查到一半让先记问题 | 只记了问题，功能未写 |
| 293 | 简历正文里没有姓名的人，成稿与求职信写的是系统从邮箱猜的姓名；本人在答题框里答了姓名也不用 | 主会话 12-03 测 #287 投递框时看到：506 号，测试号在答题框填了姓名，成稿和信的署名却是从邮箱猜的那个。读简历把姓名留空，是对的；猜的那个由传简历后的后台填档案写进投递署名（没有逐词核对原文），答题框答的只留在页面上，点发送才存，改写先用了库里的。全库 159 份里 3 份正文没有姓名（88、309、506 号），后果是把写错姓名的简历发给雇主 | 12-05 清排队：可能已随 #324 解决（改写稿的姓名改由模型照原件写）；原件里没有姓名时用哪个名字、答题框答的姓名进没进稿，没核实<br>只记了问题，功能未写 |
| 290 | 原件的一段工作只写「Current」、没有起始时间的，改写稿不写在职；职位名原件没写的那一段，成稿里职位名是空的，答题框也不问 | 主会话 12-03 测 #287 投递框时看到：17 号第一段原件就一行单位名加「Current」；日期规整那一步把「Current」收成空，和没写日期分不开，线上代码同样 | 12-05 清排队：可能已随 #324 解决（改写改读原件全文，日期照原件写；工作缺职位名的改写前会问），没有拿 17 号的原件重放，没核实<br>只记了问题，功能未写 |
| 395 | 身份题在帖子有「是否学生」筛选题时不问，境外的人照样走完答题、用掉唯一一次免费改写，投只收已在加拿大有身份（含持工签临时居民）的岗：12-07 真人 1766 投一个 temporary_ok 的岗，答题框只出了学生、排班两题，档案身份为空，按身份拦的那一道（发送钮变灰）因此不起作用。代码里两条规矩撞在一起：11-20「雇主问了是否学生就不再问身份」（为少答题），11-24「工签应该在加拿大是重中之重」（按身份拦）。另：拦截只读档案身份（profile.currentStatus，就业把脉向导填的），答题框答的身份存在 answers.basic.fitWho，两边不通，问了也拦不住 | Frank 12-07「现在不是上来先问身份吗？」「这个不是必问的吗？一上来」；主会话只读查库（1766 档案身份空、步骤记录只有 q1、q2）与读代码（apply/screen 的 showOf、STUDENT_Q_KEY 注释；lib/apply/quality 的 whoFlagsOf 只读档案身份；components/quiz 写 currentStatus）；这位用户有没有工签没核实。12-07 只读数：在架 26,471 个岗里只收已在加拿大有身份的 21,125 个，其中 1,296 个带「是否学生」题 | 功能、来源、验收标准已写，做法 Frank 12-07 定 B（身份必问、学生题照雇主原题问），可排批 |
| 398 | 进投递框前几分钟里框开了又关：12-07 真人 1766 传完简历后 4 分钟里投递框开关 4 次，答题框两次在 2 秒内关掉，之后才答完题 | 主会话 12-07 查 1766 为什么没发时，从 Umami 与步骤记录看到 | 只记了问题，原因没核实（可能是在等简历读完） |
| 292 | 成稿抬头的本人声明：原件把一句话折成两行时，抬头只剩后半句（「relocate.」）；整行是地址加声明的，街道地址也进了抬头 | 主会话 12-03 测 #287 投递框时看到；全库 159 份里 3 份（506、668、1122 号）；取声明是逐行切的，#287 没动这一段，之前就有 | 12-05 清排队：可能已随 #324 解决（抬头改由模型照原件写），没有拿这 3 份原件重放，没核实<br>只记了问题，功能未写 |

#### 3 评估备选方案：改写稿、求职信、匹配分、对照屏

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 397 | 用户在对照屏把网站写的求职信整封换掉，网站原稿不留，看不出用户嫌哪里不好：12-07 真人 1766 免费改写后 18:49 在求职信栏「修改」里换上自己原来那封（网站写完时记的指纹对不上；网站那封高亮用的 5 句一句不剩；不是走上传，库里「本人的信」一项是否），换上的信多写了人在境外、问雇主能不能担保移民。原稿已覆盖，模型账本只记花费不存正文 | 主会话 12-07 查 1766 为什么没发时只读查库；Frank 12-07「所以他改了什么」 | 只记了问题，功能未写 |
| 366 | 发出去的求职信里套着第二封信：投递 2980（12-05 13:52 已发给雇主）的信在第二段中间插进了另一版整封信（从称呼到署名，署名还少一个字母），后面接着原来那半句。近 30 天带称呼的 268 封信里有 2 封出现两次称呼（另一封是 2726，12-02，退信）。这封不是用户自己传的信（cover_own 为否）；是用户在改信框里粘贴进去的，还是系统某一步写坏的，还没查 | 主会话 12-06 夜跑 #365 线下脚本读到这封信时看到；查库只读 | 只记了问题 |
| 331 | 有的公司名一格里带着门牌、街道、城市，求职信第一句照公司名写，就把地址也写进了「我应聘贵公司某某职位」那一句 | 主会话 12-05 夜 18 份整批重跑时看到（一份真人简历副本投的那个岗，公司名后面跟着「149 rue …」）；12-05 夜只读查库（Frank「没查清你查啊」）：公司表 90073 家里 30 家的名字带「门牌 + 街道词」或邮编，全部来自 Job Bank；其中约一半是地址接在店名后面，3 家的名字只有地址或邮编，其余是本来就带街名的店名（如「某某 100 St」）；在招的 26934 个岗里有 8 个岗、5 家公司；已发出的 249 份申请里有 1 份投的是这样的公司，信里照写了带地址的公司名。只查了这两种写法，名字后面只跟城市名的没算 | 已核实范围（很小）；属数据层的公司名清洗，没动。Frank 12-05 夜「你别查先上了」，先放着 |
| 332 | 对照屏右栏：要求清单里换了说法的那几条（如经验一条写成「7 个月到 1 年的护理院工作」）在帖子里找不到原话，带着序号列在帖子末尾，那一节的标题是「技能」，经验、学历这类不是技能的也排在它下面 | 主会话 12-05 凌晨 #330 验收，两个测试号的对照屏上看到；序号两边仍对得上 | 只记了问题，功能未写 |
| 342 | 改简历内容现在有两处：「我的简历」里的在线填写表单改的是基础简历（以后每个岗都从它改写），对照屏「本职位简历」的「修改」侧栏（#334）改的只是这一岗的稿、不写回。两处各有一套表单代码（工作、教育、证书、获奖、技能、简介各做了两遍）。在侧栏里改对的事实（公司名、起止）回不到基础简历，下一个岗改写又带回旧值 | Frank 12-05「不对啊 我现在 是不是 有两个 修改简历的地方」；主会话 12-05 读代码（`components/cv` 与 `components/apply/review` 的 reviewcv 各件）；Frank 12-05「可以，先这样测」 | 12-05 定先维持两处各管各的，#334 照现在这样本地测；写回基础简历等上线后看数据再定 |
| 264 | 信里单独一段写本人的雇主专属工签（employer-specific work permit），对新雇主等于要换签证，写进信可能减分；要不要提醒用户是产品取舍 | 同上（投递 2681） | 只记了问题，功能未写 |
| 288 | 答题框必答的「现居地」，本人答了却没写进改写后简历的页头 | 主会话 12-02 测 #286 时看到：591 号简历原件没写现居地，测试号答「Toronto, ON」，成稿页头只有邮箱和电话；那一格现在只用在投递资料里（代码里看到的，没逐处核） | 12-05 清排队：可能已随 #324 解决（改写前答的话作为本人补充交给改写，提示词写明各归各位），现居地进没进页头没验<br>功能、来源已写，可排批（来源动手前再核一次） |
| 307 | 新用户 1569 用掉免费改写后，在对照屏点「修改」两次都没反应（记成无反应点击），那封没发就走了 | 同上，主会话只读查库：05:52 改写完成，05:54 两次无反应点击，标签是「修改」；哪一颗「修改」、是真没反应还是判错了，都还没复现。12-03 再查：无反应点击要点完 1.5 秒内页面一处都没变、也没有任何请求才记，误判的可能小；1569 是英文界面，还没点「发送」，所以是对照屏简历栏或求职信栏卡头的「Edit」；简历栏那颗在改写稿数据还没取到时直接返回、不出任何提示（components/apply/review 的 openCv），是最可疑的一处，什么情况下取不到还没查；库里这份草稿的改写稿和信都在。本地服务没开，没复现 | 12-05 清排队：没有复现。#334 把修改简历换成右侧栏之后没有再查无反应点击；代码里稿还没取到时点「修改」仍直接返回、不出提示（review 的 openCv），这一处还在<br>只记了问题，功能未写（还没复现） |
| 347 | 预填的筛选题答错了对象：同一份投递（2975）里，「Do you have experience working in this field?」预填的是禽肉加工厂普工那段（2023 到 2026），不是养老院的实习与兼职；这一题问的是护理这一行的经验 | 同上，主会话 12-05 晚查这份投递存的筛选题答案时看到 | 只记了问题，功能未写 |
| 348 | 改写稿里教育经历那一条没有时间，改写前也没问：测试号 1671 的原件里护理助理证书（教育经历里的第一条）没写任何日期（同一节的实习那一条有），改写稿照原件留空，右端没有年份；改写前的答题框只问帖子要求里缺的和工作经历缺的职位、雇主、日期，教育经历缺毕业时间不在其中（答题框问不问教育日期这一句是读提示词得出的，没有逐行核过程序那几条检查） | Frank 12-05 晚看对照屏这一条的截图问「这个时间呢」；主会话当晚对照原件文字与改写稿存的那一条 | 只记了问题，功能未写 |
| 354 | 「职业不相关不给改写」只看职业码（前三位相同、官方相近职业、专业对口），有一份实际对得上的投递被判成了不相关：近七天 48 位真人 82 份投递用线上同一条规则重放，9 人 11 份会被判成不相关；其中投递 2794（做过计算机网络技术员，投安防系统技术员）用线上同一套打分判一次，11 条要求答得上 8 条、职责 8 条里 6 条，符合要求分 88；另三份（2919 行政助理投酒店前台主管、2980 餐厅经理投食品加工工、2996 厨师投农场工）职责分别是 12 条里 0 条、10 条里 1 条、7 条里 0 条答得上。付过费的 3 位真人 36 份投递里 0 份会被判成不相关 | Frank 12-06 凌晨「这种也算相关吧」「这种改写能匹配上吗」「如果改写匹配不上，那就没必要相关」「乱投的人也不会付费」；主会话当晚只读重放（`.claude/verify/clean/q359.mjs`）与线下判定（`.claude/verify/r362.mts`，调便宜的模型 4 次，0.069 美元，每份只判了一次） | 只记了问题，功能未写。Frank 给的判据是「改写匹配得上才算相关」；每份只判了一次、样本 4 份，定阈值前要多量。Frank 12-06「可以,先不动」：一周约 48 人里误拦 1 人，等这类人多起来再修 |
| 355 | 简历域两个 functions 文件到了 1000 行上限：`cms/src/lib/resume/check/functions.ts` 正好 1000 行（#274 加了 15 行后到线），`cms/src/lib/resume/functions.ts` 990 行（#274 的函数头一版放在这里，到 1005 行被行数闸拦下，才挪进 check 子桶）。下次再往这两个文件加代码就过线，要先按关注点拆子桶 | 主会话 12-06 凌晨做 #274 时撞到行数闸（eslint `max-lines`）；Frank 09-28「先立闸吧,1000 行」、10-10「大于 1000 就 拆 子桶」、11-27 过行数闸不许压成一行 | 只记了问题，功能未写 |
| 364 | 雇主页「行业」一组只筛得到三成多的雇主：52,053 家里 33,639 家（65%）没有行业，多是在本站没有岗位、只出现在指定雇主名单或 LMIA 名单上的公司 | 主会话 12-06 查数据层；Frank 12-06 定另起一批 | Frank 12-07「按默认定」：不在付费路径上，解封后做 |
| 360 | 对照屏分数卡上职责、证书、工具三类胶囊没有短词，仍是整句加省略号；帖子栏一条要求只标一处（同一条要求帖子里写了两遍的，只亮第一处） | 从 #352 拆出（#352 的 ③④ 两条；12-06 Frank「赶紧修」先做了简历栏与求职信栏） | 排队 |
| 369 | 整理版会漏内容、改说法，要求却是从帖子原文提的，两边对不上：12-05 起有改写稿的 25 个 Job Bank 岗，284 条要求里整理版找得到 214 条、原文找得到 260 条，25 个岗里 19 个至少漏一条（职责超过 8 条的被压成 8 条、「工作经验领域」一类整段不出、句子被改写）；对照屏右栏显示的是整理版，所以有的要求右栏没有序号 | Frank 12-06 夜「整理版不要漏内容。然后之后 全用整理版 就完事了。」；主会话同夜只读脚本 `.claude/verify/fmt365.mjs` 数的 | 排队（先线下测，要花模型钱） |
| 401 | 改写出的求职信不再写身份与「需要雇主协助办工签」那一句：11-24 做过（档案里本人选的身份：公民、永久居民、学签、毕业工签、雇主指定工签、开放工签、在境外、在快速通道池里；在境外再选通道：法语流动、IEC、需雇主办 LMIA；信里写一句身份与到岗、一句要雇主做什么，帖子写明接受没有工签的人再接一句），由程序保证写进信里。12-05 改写换成整份读着改（提交 c94a4b15a）时，调用这两句的地方删掉了，`lib/apply/screen/intro` 的 `supportOf` 现在没有调用方，`introOf` 只剩基础简历投递那封短信在用；一次调用的改写说明里也没有身份这一项。12-07 新测试号 1768 的改写信里没有身份句（这个号档案里没填身份，说明不了问题，代码里没有调用方才是依据）。没核实：答题屏现在还问不问身份与通道；库里有多少人填了「在境外」。知识库出处待补（IRCC 雇主指定工签与 LMIA 的原句 11-24 记在代码注释里，知识库里只查到 Job Bank 5.6 一页提到外劳项目） | Frank 12-07「如果用户在国外需要工签，是不是需要在求职信里，写明 需要雇主帮忙申请工签？需要先弹框问问题吧？」；11-24「工签应该在加拿大是重中之重吧」「如果需要雇主帮助申请工签，cover letter 也得提这个事吧」 | 等 Frank 定（恢复不恢复） |
| 393 | 改写后的总分和胶囊数对不上、分数拉不开：测试号 1763 那份稿帖子 7 条要求，简历里有对应行的 3 条，四条职责只符合一条，总分 85。总分三块里简历规范 20、求职信 30 改写后几乎总是满的，符合要求那 50 里硬条件（语言、学历、经验）占六成，所以硬条件都符合的人改写后最低也有 80。12-07 存下的 14 份改写稿：总分 66 到 100，12 份在 83 以上；有对应行的要求 0 到 5 条，一行没有的 68 分、只有 1 行的 83 分（只读脚本 `.claude/verify/hl1207b.mjs`）<br>知识库怎么说：① [Job Bank, 5.7 Find the right candidates with Job Match: Match score](../economics-business/job-bank/support/5-7-find-the-right-candidates-with-job-match.md)：“The match score shows how closely a job seeker’s profile matches your job posting’s requirements”“The more requirements a job seeker meets, the higher the score will be”，同页 Minimum requirements：达到最低要求的人才被匹配；② [OPM, 3.12 Training and Experience (T & E) Evaluations: Task statement](../economics-business/assessment-decision-guide/overview-of-assessment-methods/3-12-training-and-experience-t-e-evaluations.md)：“Generally, the more tasks performed, the higher an applicant’s score will be”。对照下来偏了两处：分数卡这个数叫「匹配分」，一半（简历规范 20、求职信 30）不是匹配要求；符合要求那一半里硬条件占六成，做过的职责最多只占四成。<br>只读重放 8 份测试稿（`.claude/verify/replay377.mts`，不调模型），现在的总分对只算符合要求的分：85 对 70、93 对 90、66 对 60、90 对 80、68 对 60、83 对 70、93 对 85、87 对 78；只算符合要求时改写前后涨 0 到 33 分，8 份里 4 份不涨。另看到：只算符合要求的分和胶囊数也不是同一批（13 条要求只有 1 行的那份 70 分），因为原简历上判符合的要求不要求改写稿里有对应的一行 | Frank 12-07「只有 三点 匹配 85 分 高分？」「所以 3 条 85 分 也是合理的是么」「因为职位 经验 都是匹配的是吧，只是细节的点 没有 完全匹配是么」「你记录有什么用？知识库怎么说？？」「是不是要设计一个得分等级，比如 学历，经验 匹配 得几分，证书有加的分应该更高，然后是地域，然后是匹配的 具体工作项这样，应该 像 rubic 一样 按点给分」 | 做法已定（Frank 12-07「按默认定」：B，改写稿里有对应的一行才得分；分值不换、地域不加），可排批 |

##### 393 报告 1：评分表线下重算（12-07 夜，近 7 天存下的改写稿）

脚本 `.claude/verify/s393.mts`：只读连库、不调模型、不写库、不改线上代码。总分三块的比例不动（符合要求 50、简历规范 20、求职信 30；Frank 12-07「比例可以啊。但是内部细项不得有吗」），只把符合要求那 50 分的内部换成按因素给分：证书 20、经验 20、学历 15、语言 5、地域 10、具体工作项（职责与工具）30；帖子没列的因素不算，其余因素按比例摊满。分值是助手拟的，没有出处，等 Frank 定。

近 7 天有改写稿的投递 195 份，能重算的 50 份（真人的号 15 份，其中 8 份是 Frank 自己的号；测试号 35 份）。重算不了的 145 份：129 份找不到存下的判定，12 份判定与稿里的清单条数不一样，4 份稿上没存总分。

| 算法 | 改写后总分 | 中位数 | 改写前后涨分的中位数 | 涨不到 10 分的 | 改写后反而低的 | 分数高低与「有对应行的要求占比」一致的比例 |
|---|---|---|---|---|---|---|
| 现在的 | 44 到 100 | 89 | 28 | 0 份 | 0 份 | 82% |
| 评分表，照判定算 | 45 到 100 | 88 | 28 | 0 份 | 0 份 | 81% |
| 评分表，改写稿里有对应的一行才得分（语言除外） | 39 到 100 | 80 | 24 | 6 份 | 1 份 | 88% |

测试号 1763 那一份按评分表的细项（帖子没列证书；地域这一行没算）：

| 因素 | 满分 | 帖子里几条 | 符合几条 | 得分 |
|---|---|---|---|---|
| 经验 | 20 | 1 | 1 | 20 |
| 学历 | 15 | 1 | 1 | 15 |
| 语言 | 5 | 1 | 1 | 5 |
| 具体工作项 | 30 | 4 | 1 | 7.5 |
| 合计 | 70 | 7 | 4 | 47.5，折成百分是 68，占总分 34 |

加上简历规范 20、求职信 30，这一份是 84；现在的算法是 85。

看到的：

1. 只换分值，分数几乎不动（中位数 89 对 88）。原因是硬条件（经验、学历、语言）答了「是」之后都判符合，这三项在哪种分法里都占大头；这和 Frank 排的先后（证书、学历与经验在前，具体工作项在后）是一致的。
2. 让分数和胶囊变成同一批的是「有对应的一行才得分」这一条，不是分值：中位数从 89 降到 80，和有行的要求占比的一致程度从 82% 升到 88%。代价是 50 份里 6 份改写后涨不到 10 分，1 份改写后比改写前低 4 分（原简历判符合、改写稿里没存下对应的行）。
3. 地域：50 份里 48 份读得出本人所在地（简历事实里的住址，没有就取最近一段工作的城市），同城 0 份、同省 14 份、不同省 34 份；加进去之后总分低 0 到 6 分。测试号大多用的是同一份外省简历的副本，这组数说明不了真人的情形。知识库里地域算不算进匹配分的出处还没查。
4. 有 10 份稿存下的总分比现在重算的高（存分那时还没有「核对得到一行才算符合」这一步），重算时把简历规范与求职信两块合计封在 50。

#### 4 购买决定：发送与付费

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 394 | 埋点总是缺，用户停在哪一步分不清：点「发送投递」（只查不发那一遍）、关掉邮件确认框、在对照屏改信都不记，只有在确认框点「确定」才记点发送。12-07 真人 1766 免费改写后 95 分，对照屏开了 5 次、最长一次 10 分钟，一直没发，「看了没点」与「点了又取消」分不出。根因：11 月以来补埋点的提交有 8 笔，都是出事后在那一处补；没有规矩要求每颗钮、每次关框都记，也没有闸；11-28 把「下一步、预览、发送」并成「发送投递、确认框、确定」时，点发送的事件留在「确定」上，新出来的钮与取消没人补<br>12-07 付费路径查全（职位页、注册框、投递框、对照屏、升级框），没有埋点的 14 类：① 对照屏点「发送投递」（只查不发那一遍）；② 对照屏邮件确认框「取消」或关掉；③ 对照屏求职信「修改」的打开、保存、取消；④ 对照屏简历「修改」的打开、保存、取消；⑤ 对照屏邮件正文「修改」的打开、保存、恢复原样、关；⑥ 点分数卡胶囊、简历与帖子里的高亮句；⑦ 求职信「待核对」句逐句保留或删除（发送时那一框有）；⑧ 分数卡上的切换钮；⑨ 答题汇总屏点某题「修改」与「保存」；⑩ 基础简历路发送确认框「取消」或关掉；⑪ 基础简历路求职信的生成、上传、添加；⑫ 基础简历路求职信改写框的再改一次、用这一版、关；⑬ 投递完「下一个职位」点跳过；⑭ 没付款原因那一问点跳过。已有的：未登录点投递，注册框打开、完成、关，注册，投递框打开，选投递方式，答题每屏到达与中途关，补充信息打开、保存、逐项，开始改写，进对照屏，匹配分出结果，改投基础简历，缺技能提醒与待核对框各选项，确认框「确定」，发出，下一个职位显示与点一条，升级框打开、关、点付款、结账，推送订阅；付费步骤库里按人另记（pay_steps）。上传简历、上传求职信前端不记，库里有时刻与来源，不算缺。没追到底的三处：改写失败屏的重试、升级框里「直接投基础简历」、基础简历路「用修好的 / 用原件」。付费路径以外（我的、雇主、就业把脉）没查 | Frank 12-07「补上埋点」「补了这么多次 埋点，为什么还缺 埋点」「再检查一下还有哪些没有 埋点」「写进 #394」；主会话读代码（review 的 trySend、send 子桶的 sendReview）与 git log；清单是逐个读处理函数定的（只读脚本 `.claude/verify/track_audit.py` 对 onClose、onSave 这类通用名会误判成有，只当线索） | 做法已定（Frank 12-07「按默认定」：B，做进通用按钮与弹框，每颗钮、每次关框自动记，一处实现），可排批 |
| 396 | 答题答「否」原样写进邮件、不提醒：12-07 真人 1766 在「Are you available for shift or on-call work?」答 No，邮件确认框正文直接写给雇主；这个岗的工作安排写着早班、夜班、周末、轮班 | 主会话 12-07 用测试号 1767（复制 1766 那份投递）本地截邮件确认框看到 | 只记了问题，功能未写；是不是因此没发没核实 |
| 399 | 收件人一栏是五个店名连成一串（Just Fries, Pizza Delight, Manchu Wok, Cafe Depot, Best Bites Catering），信里第一句也照写 | 同上截图看到 | 只记了问题；大概是 Job Bank 原文，没核对 |
| 343 | #340 的第二批：投递框以外的弹框还是各写各的。升级框、登录注册框的钮在正文里不在右下；删除确认三种问法；加载件全站 42 处只有 13 处铺满居中；5 处手写遮罩没走通用桶；2 个弹框文件没人用（applychoosehard、applyfoot）；修复答题框（对照屏里补信息的那个）仍是 640 宽的窗口，与 12-05 改成小框的投递前答题框不一样；「查看相似职位」打开的职位框头几秒正文空白、没有加载占位；业务代码还能把加载件或提示条直接摆成弹框正文，没有规则拦 | Frank 12-05「这种全站弹框提醒，一共有多少个，能不能统一一下风格，大小，提示，包括后续的新的弹框」「问题的布局和显示，包括加载，是不是也要全站统一一下」；主会话 12-05 做 #340 第一批实测时记下后两条 | 12-05 清排队：其中「修复答题框」一项：#324 撤掉修复建议之后这个框还在不在，没核实<br>12-06 核：#340 第一批 12-05 19:52 已上线（02511c2d4），这一条可以排批了；修复答题框改不改小框要 Frank 定<br>Frank 12-07「按默认定」：修复答题框改成 440 宽的小框，随这一批做 |
| 322 | 手机上点完「发送投递」，框里只剩「下一个职位」，没有任何「已发出」的字样（「已发给某公司」只走右上提示，手机按规定不弹） | 主会话 12-03 实测 #311 的手机截图看到，提交前的版本就是这样 | 12-05 清排队：#340 改过投递框各屏之后，没有再看手机上发出后的那一屏，没核实<br>12-03 新记，没排 |
| 306 | 今天唯一走到付费门的人（1282，档案想做工地主管、在阿省），弹升级框的那一岗是新斯科舍省的鱼厂工人：和他的档案完全不沾，改写预览出来点发送，升级框 5 秒内关掉两次，选「跳过」，那封没发；之后又开了一个工地主管岗，没发就走了 | Frank 12-03「看一下 今天为什么没人付费」；主会话只读查库：10:12 用基础简历投了工地主管（从今日推荐进），10:12 点「下一个职位」第 1 条，10:13 开了一个职位弹框，10:14 在鱼厂工人岗点了改写（锁定态的预览）；这份投递没记入口，「接着投」的 SQL 只取同职业同省，出不了这一岗，从哪里点进去的还没查清 | 12-05 清排队：一半已改：不沾的岗不再给改写，只提醒（#345，12-05 上线）；从哪里点进那一岗的仍没查<br>只记了问题，功能未写（入口还没查清） |
| 308 | 发信确认框点「修改」开的「修改邮件正文」侧栏有三处毛病：① 侧栏里只有开头和署名，确认框里看得到的筛选题答案、联系方式两段不在里面；② 侧栏开着再点一次「修改」，侧栏不关，而且把没存的改动冲回原样；③ 点侧栏的「取消」「保存」，先关掉的是后面的确认框 | Frank 12-03 截图「这个点修改点一次 弹出，内容不全啊。而且点两次修改应该 sidebar 先关啊」「点sidebar 的取消 和 确定 怎么先把 弹框给关了。应该先关 sidebar 啊」；主会话读代码：① 侧栏只改本人写的那段正文，筛选题答案与联系方式是发信时程序接在后面的（reviewconfirm 的 screenBodyOf）；② 「修改」每次都重新填草稿（review/hooks 的 openMail），没有「开着就关」；③ 原因没查到，本地服务没开，没复现；基础简历那条路的确认框没看 | 功能、来源已写，可排批（第 ① 条要先问 Frank） |
| 303 | 发信前的「发送这封邮件?」确认框不能拖动、不能放大缩小：它整封展示要发的邮件，是查看，却用了只给「两三项里选一项」的选择框 | Frank 12-03 截图「这个框也应该可以拖动放大缩小吧」；主会话查：两条路的确认框（components/apply 的 applybaseconfirm、review 的 reviewconfirm）都用 ChoiceModal 加宽版 | 功能、来源已写，可排批 |
| 304 | 筛选题「Do you have experience working in this field?」的答案只写了 2012 到 2015 年的 Java Developer，近几年做的大数据、运维架构一段都没写，看起来像只有十年前的经验 | Frank 12-03 截图「这个写 10 年前的工作经验不合适吧」；主会话只读查 user 11 档案：四段工作里两段（2021 到 2022 运维架构、2015 到 2017 大数据开发）没有职业码，2018 到 2020 大数据架构的码是 21211，只有 2012 到 2015 那段是 2123x；答案只收职业码前四位与本岗（21234）相同的段，所以只剩最老那一段。补码的表（codedWorksOf）现在只用来算月数，答案不用它 | 12-05 清排队：同一题的另一例见 #347（预填成了不相关的那段工作）<br>功能、来源已写，可排批 |

#### 5 购后评价：投完之后的「我的求职」

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 321 | 站上有几处把时刻直接取成 UTC 那一天：简历上传日、订阅的额度重置日与付款日、职位下架日、匹配存档日，晚上 7 点（多伦多）后显示成第二天；「投递于」「收藏于」与导出求职记录的日期 #311 已改成当地那一天 | 主会话 12-03 实测 #311 时看到，提交前的版本就是这样；只读查库：真人发出的 234 封里 47 封的「投递于」曾显示成第二天 | 12-03 新记，没排 |
| 297 | 「我的求职」三张表点行末「⋯」，表只有一两行时，弹出的菜单被表格外框裁掉，外框多出一条竖滚动条，「删除」看不全 | Frank 12-03 截图「这个点删除怎么出来一个滚轮了」；主会话查：菜单是挂在按钮下面的绝对定位，通用表格外框是 overflow: auto | 只记了问题，功能未写 |
| 305 | 每次进「我的投递」，职位一列都会刷一下 | Frank 12-03 截图「每次点过来，为什么这一列会刷一下」；主会话读代码：清单每次进页都重新取，职位名的中文灰字由懒翻表（useLazyTitles）进页后再取，取回来灰字出现、格子变高；只是猜测，还没在页面上复现确认 | 只记了问题，功能未写（还没复现） |

#### 不在付费路径上：测试与流程

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 358 | 现有测试里有 8 条是红的，推送钩子不跑测试所以一直没被拦：付费概率页 `tests/int/opsPay.int.spec.ts` 7 条（付费概率的代码 11-26 改过，多读一种「没有付款的原因」行，测试里的假数据停在 11-24，没有这一格）；申请步骤卡 `tests/int/pnpSteps.int.spec.ts` 1 条（金标写死「12 个月」，库里的官方数据现在给的是「0–12 个月」）。两处都不在投递、改写的路上 | 主会话 12-06 跑 #336 这一批牵到的测试（2168 条）时看到；这两个文件与它们测的代码这一批没动 | 只记了问题 |
| 236 | 测试没跑的功能也上线了（11-29 四笔共 11 条没跑）；每条测试该怎么测没有来源；推送时没有任何检查会看测试跑没跑 | Frank 11-29 深夜对着「上线」表截图「没跑测试 就能直接上线了吗？这个是不是怎么测试也需要来源吧，并且 push 的时候 是不是要触发检查」；主会话查推送钩子：只跑规范检查、类型检查或构建，不跑测试，也不看日记里的测试状态 | 做法已定（Frank 12-07「按默认定」：与 #196 并成一条，写进 CLAUDE.md 原则 4「派工带四张表」，规矩已写）；验收 236.2 12-07 过了，236.1 没过（#359 四条验收的来源一格空着） |
| 289 | 全套自动测试里有两个文件是红的：付费概率页的（7 条）和申请步骤卡的（1 条） | 主会话 12-03 跑 #287 的全套测试时看到；没有 #287 改动的 0299d1f7b 上同样红。付费页那个是测试替身没跟上「点了没反应」那张表；步骤卡那个是阿省机会通道第 2 步显示「0–12 个月」，测试认「12 个月」，哪边对没查 | 12-05 清排队：12-05 夜重跑仍红：付费概率 7 条、申请步骤 1 条；#213 并到这一条<br>功能、来源已写，可排批 |
| 258 | 测试只用 Frank 的简历和 IT 岗，真实付费的人是另一种情况（一页简历、两段工作、低技能岗、帖子只有一条职责），这种情况没有固定测试 | Frank 11-30「怎么这么多问题」；主会话对比当天付费用户与测试用例 | 12-05 清排队：线下脚本现在有 18 份副本（5 份测试副本加 13 份真人简历的副本）可重放，但不是每次都跑的固定测试<br>只记了问题，功能未写 |
| 196 | 派出去的任务没有带工作、测试、埋点、来源的表 | Frank 11-29「以后写 prompt 既需要带 source 的工作清单，也需要带 source 的测试清单，还需要 push 的推送清单」「还需要埋点清单吧」 | 做法已定（Frank 12-07「按默认定」：与 #236 并成一条，写进 CLAUDE.md 原则 4「派工带四张表」，规矩已写）；验收 196.1 等下一次派工 |

### 功能

功能的编号与它回应的问题相同。故事点是按工作量和不确定性估的相对大小，只用 1、2、3、5、8 这几个数。

| # | 功能 | 故事点 | 来源 | 状态 |
|---|---|---|---|---|
| 342 | 三种做法待定：① 维持两处各管各的（基础那份、这一岗的稿），不动；② 侧栏保存时把改过的事实格同时写回基础简历，对应不上的条目不写（要推翻 11-15「事实只在在线填写简历里改」与 12-05「不写回档案」）；③ 侧栏的事实格退回只显示。主会话建议先 ①，上线后看有没有人在侧栏改事实格再定 ②；两套表单收成一个通用格子件另起一批 | 5（按 ② 估；① 是 0） | Frank 12-05「可以，先这样测」（定先 ①）；② 在知识库里还没有对应页，来源未补 | 12-05 定先 ①，不动代码；② 等上线后看有没有人在侧栏改事实格再定，来源未补 |
| 343 | 升级框与登录注册框的动作钮挪到右下、主钮最右；删除确认统一一种问法；加载件统一铺满居中；5 处手写遮罩换成通用 modal 桶；删没人用的两个弹框文件；加一道 eslint 规则：业务代码里把加载件或提示条直接摆成弹框正文的过不了，新弹框只能从五种状态（加载、一道题、拦住了、选一项、确认）里挑；其余弹框逐个截图过一遍 | 5 | Frank 12-05「包括后续的新的弹框」「按默认值开工」里的第二批；[Microsoft, Fluent 2, 6.11 Dialog](../ui-ux/fluent-2/components-react/6-11-dialog.md) Footer 一行；[Microsoft, Fluent 2, 6.37 Spinner](../ui-ux/fluent-2/components-react/6-37-spinner.md) Layout | 方案在 #340 的方案表里，动手前逐项对一遍 |
| 302 | 推荐指数里调高薪资的分量（量的是比同职业中位高多少，不按绝对薪资）；权重改多少，先重放真人清单给 Frank 看再定。页面与信同一个分数，一起变 | 3 | [Google, Recommendation Systems, 6.2 Scoring: Choice of scoring function](../ai/recommendation-systems/6-2-scoring.md); [Google, Recommendation Systems, 6.3 Re-Ranking: Score transformation](../ai/recommendation-systems/6-3-re-ranking.md) | 等 Frank 看重放 |
| 281 | 我的通道：满足条件、近期有抽选的排前面；仍全部列出（11-16 定的「全显示」不动） | 3 | [Google, Recommendation Systems, 6.3 Re-Ranking: Score transformation](../ai/recommendation-systems/6-3-re-ranking.md) | 等 Frank 点头 |
| 288 | 简历没写现居地的，把本人在答题框答的写进改写后简历的页头；原件写了的照原件 | 1 | [alis, Chronological Resumé Outline: Work Entry](../economics-business/alis/look-for-work/3-9-8-chronological-resume-outline.md)（页头该写什么要动手前再核） | 未做 |
| 308 | 修改邮件正文的侧栏：① 程序接上的筛选题答案与联系方式在侧栏里也看得到，写明由答题生成、要改回答题框改（或并进可改的正文，先问 Frank）；② 侧栏开着时再点「修改」就关侧栏，没存的改动关前提醒；③ 侧栏里的「取消」「保存」只关侧栏，确认框留着。基础简历那条路同查同改 | 3 | [Fluent 2, Drawer: Dismiss（closed again by interacting with the same button）](../ui-ux/fluent-2/components-react/6-13-drawer.md) | 未做 |
| 303 | 发信前的邮件确认框改走通用 modal 桶的窗口形：标题栏可拖、拉边改大小、记住尺寸，手机全屏；基础简历与改写稿两条路的确认框都改，底栏「取消」「发送」仍在右下 | 2 | [Fluent 2, Dialog](../ui-ux/fluent-2/components-react/6-11-dialog.md)（窗口形是 Frank 10-09 定、11-17 分三种时定「查看与填写走窗口形」） | 未做 |
| 304 | 「做过这一行没有」的答案：同一行按职业码前三位认（与 #252 算月数同一口径），各段职业码空着的按读简历时存下的「职位名 → 职业码」表补上，从最近的一段写起，年限是写进去的几段合起来 | 3 | [alis, Chronological Resumé Outline: Work Entry（most recent first）](../economics-business/alis/look-for-work/3-9-8-chronological-resume-outline.md); [Job Bank, 1.5.1.3 Work Experience: Most relevant work experiences](../economics-business/job-bank/job-search/1-5-1-3-work-experience.md) | 未做 |
| 236 | 每条测试写明测法的来源（SWEBOK 第 5 章 Software Testing，知识库里只有骨架，先把第 1、2 层定义补满）；推送时的检查并进 #215 一起做 | 3 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md) | 做法已定（Frank 12-07「按默认定」：与 #196 并成一条，写进 CLAUDE.md 原则 4「派工带四张表」，规矩已写）；验收 236.2 12-07 过了，236.1 没过（#359 四条验收的来源一格空着） |
| 289 | 付费页的测试补上那张表；步骤卡先对官方原文定哪边对，再改代码或改测试 | 1 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未做 |
| 196 | 派工一张表：做什么、测试、埋点、来源；逻辑改动先写会失败的测试（是否写进 CLAUDE.md） | 1 | [SWEBOK, Practical Considerations: Requirements Tracing](../programming/swebok/software-requirements/7-practical-considerations.md); [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 做法已定（Frank 12-07「按默认定」：与 #236 并成一条，写进 CLAUDE.md 原则 4「派工带四张表」，规矩已写）；验收 196.1 等下一次派工 |
| 364 | 用 LMIA 记录里的职业代码给没有岗位的雇主补行业 | 5 | [Microsoft Learn, Data Quality Services: Enrichment](../data/sql-server/data-movement/data-quality-services-dqs.md)（知识库这一页还没收 Enrichment 一词，开工前先补） | 来源未补 |
| 395 | ① 投递框答题：档案与答题框都没有身份时，第一题固定问身份，不再因为帖子有「是否学生」题就跳过；帖子的「是否学生」题照雇主原题问、按本人的答案写，不由身份推（在读的公民、永久居民没有学签，推出来会答错）；「人在哪」用投递框原有的「所在地」一格，不另加题（Frank 12-07 定 B）。② 按身份拦的那一处判定（lib/apply/quality 的 whoFlagsOf）同时认档案身份和答题框答的身份：选「在境外」的，不收境外人的岗（temporary_ok、citizens_pr）拦；只收公民与永久居民的岗，答的不是公民、永久居民的拦。③ 答完身份当场判：投不了的就在答题框里说明一行、给推荐（沿用 11-19 定的开框提示加推荐），不往下答题、不进改写、不扣免费额度 | 5 | [Job Bank, 1.1 Search: Glossary「Who can apply for this job?」一行](../economics-business/job-bank/job-search/1-1-search.md)（帖子写明谁能投：公民、永久居民或临时居民）；Frank 11-18「不要因为错误而拦用户，导致填完一堆信息发不了请求」（能预知的拦截在用户动手之前说）；Frank 11-24「工签应该在加拿大是重中之重吧」；Frank 12-07「这个不是必问的吗？一上来」「按 B 改」 | 做法已定（B），可排批 |
| 360 | ③ 职责类胶囊由判要求的那一次调用顺带给 1 到 4 个词的短词；④ 右栏帖子的标记改用服务端给的位置，一条要求可以标几处，经验那一条按在帖子里的先后拿序号。线下脚本 12-05 夜已跑过（结果见 #352 第一条验收），做法由 Frank 定 | 2 | 同 #352 | 排队 |

### 验收标准

验收标准的编号以功能的编号开头。

| # | 验收标准 | 来源 | 状态 |
|---|---|---|---|
| 342.1 | （按 ② 做时）用户在侧栏改一条工作的公司名保存后，「我的简历」里那一条也是新值，再投下一个岗改写出来的是新值；对应不上的条目基础简历不变<br>怎么验：测试号真改一次、再对另一个岗改写一次，截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 343.1 | 升级框与登录注册框改完后，测试号付款走到去付款那一步、登录照旧走得通（不真付） | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 343.2 | 新加的 eslint 规则先红后绿：故意在业务桶的 Modal 里直接摆 Loading 或 Notice 报错，改用通用件后过 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 343.3 | 其余改到的弹框（删除确认、带加载的框、原先手写遮罩的 5 处）每一处真点开一遍，电脑与 375、中英文，前后并排 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 302.1 | 调薪资分量之前，Frank 已看过几位真人改前改后的今日推荐清单并点头<br>怎么验：线上库只读重放，每日推荐档的真人里挑几位，权重改前改后的清单并排 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 302.2 | 两个岗别的都一样时，比同职业中位高得多的排在前面；匹配差很多的岗不会只因为薪资高就排到前面<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 281.1 | 用户打开「我的通道」里既有满足也有不满足条件的省：满足条件的通道排在前面，总条数与改前相同<br>怎么验：测试号看一个这样的省 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 288.1 | 原简历没写现居地、本人在答题框答了的，改写后简历的页头有现居地；原简历写了的，页头照原件不变<br>怎么验：先写测试；新测试号走一遍看页头 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 308.1 | 用户在邮件确认框点「修改」：侧栏里看得到确认框里的全部内容；再点「修改」侧栏关，改过未存时先提醒；侧栏点「取消」或「保存」后确认框还在，内容是存过的；基础简历与改写稿两条路都一样<br>怎么验：两条路各开确认框真点一遍，桌面与 375、中英文截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 303.1 | 用户面对发信前的确认框：能拖动、能拉边改大小，关了再开记得尺寸；手机上全屏；焦点照旧，「发送」「取消」「修改」都点得动；基础简历与改写稿两条路都一样<br>怎么验：两条路各开一次，三颗钮都真点一遍，桌面与 375、中英文截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 304.1 | 一个人有四段工作（最近的两段没有职业码、一段的码在同一大类的小类、最老的一段码完全相同），投 21234 的岗：「做过这一行没有」的答案从最近的一段写起，包括同一大类的各段，年限是这几段合起来；一段都对不上时照旧留空<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 304.2 | 有工作经历的真人各取一遍这一题的答案，改前改后并排看过；改前只写了五年以前的经历、改后写进近几年经历的人数记在这一行<br>怎么验：线上库只读 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 236.1 | 日记里每条验收标准的来源一格都指到知识库的测试页，没有「知识库里还没有」 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md); [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Release Management and Delivery: 6.2 Software Release Management](../programming/swebok/software-configuration-management/6-software-release-management-and-delivery.md) | 未完成 |
| 236.2 | 提交说明带着没验完的编号去推送时，推送被拦（同 215.1）<br>结果（12-07）：a513d9375 的提交说明带着 #384、#196、#236，推送被拦，拦下的理由列出 #384 没有验收标准、196.1、236.1、236.2 没验 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md); [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Release Management and Delivery: 6.2 Software Release Management](../programming/swebok/software-configuration-management/6-software-release-management-and-delivery.md) | 完成 |
| 289.1 | 全套自动测试全绿 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 196.1 | 下一个派出去的任务带着这张表 | [SWEBOK, Practical Considerations: Requirements Tracing](../programming/swebok/software-requirements/7-practical-considerations.md) | 未完成 |
| 395.1 | 在境外、档案没填身份的用户，投一个只收已在加拿大有身份、又带「是否学生」题的岗：答题框第一题问身份；选「在境外」后当场看到投不了的一行说明和推荐，没有后面的题、没有进改写，免费改写额度还是 1 次<br>怎么验：新测试号从投递框走真流程（改写接口挂起，不花模型钱），375 与电脑、中英文截图；查库这个号 ai_trials 没有新行 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 395.2 | 在读的加拿大公民、档案没填身份，投同一个岗：第一题答身份（公民），「是否学生」那题照样出现，答 Yes 后邮件确认框里那题的答案是 Yes，身份一行是公民；没有被拦<br>怎么验：同上；发送接口在浏览器里接住，看正文 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 395.3 | 档案或答题框里已经有身份的用户再开投递框：不再问身份；两处身份不一致时按答题框的（后答的）判<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 395.4 | 判定对「档案身份 × 答题框身份 × 帖子谁能投」的每种组合给出的拦不拦都对：境外投 temporary_ok 与 citizens_pr 拦，非公民、非永久居民投 citizens_pr 拦，anyone 的岗谁都不拦，两处身份都空的不拦<br>怎么验：穷举输入断言性质加手写金标，变异探针全被抓 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 395.5 | 上线后 7 天里，境外的真人投只收已在加拿大有身份的岗，没有一个人用掉免费改写<br>怎么验：上线满 7 天线上库只读数（剔除测试号与 user 2、11、320） | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 360.1 | 用户在对照屏看分数卡，每枚要求胶囊不超过一行；点一个序号，帖子栏、简历栏、求职信栏标出的是同一条要求，三栏的序号与内容对得上、没有漏的<br>怎么验：测试号从投递框真改写一次，电脑与 375、中英文截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

## 分批

每一批是一次上线，至少 8 个故事点，不到 8 点不准提交，严重的线上缺陷除外（Frank 12-02）；按排队的先后装，装到 8 点就收。等 Frank 定的、来源还没补齐的新界面和新规则不排进来。上过线的批次记在当天页面的「上线」表里，这里只列还没上的。

| 批 | 功能 | 故事点 |
|---|---|---|
| 15 | #376 连锁门店并进总行、#379 中介按简介判、#380 私人家庭不进雇主池、#381 公司分类先按名字、#382 去掉邮政信箱、#383 全大写的名字 | 11 |

### 批次的变动

- 12-01：第 3 批改成 #229、#253：#237 在等 Frank 定（只改字还是并行），按本节规矩退出批次；#253 是 Frank 看到「❶❶」后同日并进来的；同日 Frank「哪有有问题的还往上推」，229.3 真改写看到的 #260 也并进来；查 #260 要先有 #257 的记录，Frank「照这个顺序做」，这一批超到 11 点。
- 12-01 晚：Frank「排下一批先修」：#268 到 #271 四个改写缺陷排成第 4 批，原来的往后顺延；12-02 Frank「修完一起上线」，#266、#267 并进来，#263 真改写时又出现、同属信里的说法，也并进来，第 4 批到 11 点。
- 12-02：第 5 批改成 #195、#205：#194 在等 Frank 定，按本节规矩退出批次，而且重放看到它要先有 #195；#234 是来源还没补齐的新界面，也先不做；查 #195 时看到的 #273 已经发到雇主手里，并进来。
- 12-02：Frank「先补知识库」：动代码前先把 #195、#205 的来源补上（Job Bank 1.1 补全招聘帖各节）。
- 12-02：Frank「查一下问题」「可以，还给用户」，#275、#277 并进来，第 5 批到 10 点。
- 12-02 晚：主会话拟的先后（Frank 还没点头）：推荐排到第 6、7 批，#234 往后；#281 等 Frank 定，先不排。
- 12-02：Frank「没有来源的也不许开发」：功能还没有来源的 #234、#276、#213、#209、#211 退出批次，先补知识库再排。
- 12-03：Frank「你先盘点一下项目状态，然后都接手，然后全部 push」：已改已测的 #295、#283 与 #278 的去空字符没等第 7 批凑满，当天连同数据、文档一起推了。
- 12-03：#311 的功能写出来估了 13 点，单独成第 9 批；#300、#301 合计 13 点，顺延成第 10 批。原先拟的「三条都是发信，并成一批」作废。先后是主会话拟的，Frank 还没点头；#311 的方案 12-03 下午交给 Frank，等点头，代码没动。同日 Frank「可以，按方案做」，#311 开工；开工前先补了知识库的 Resend 页（额度用完的回包）。
- 12-04：#194、#320（12-03 晚 23:07 提交）与 #300、#301（12-04 0:47 提交）都已上线，整组移到当天的页面；第 10 批从表里去掉。#259、#294 随 #300、#301、#311 关闭，一起移走。
- 12-04：Frank「可以,做 A」：下一批改成改写稿质量（#254、#318、#314、#319，13 点，第 11 批），排在第 7 批前面。理由：掉人最多的是付费路径第 3 段（用掉免费改写的 28 人里 20 人之后没再开岗），而且 #254、#318 是把用户写的事实删掉、已经发到雇主手里。#314 保留逐条列要求的形、只修内容；其中第 ⑤ 条（各行同一个句式）知识库里没有来源，不排进来。#310、#309 Frank 说过先不要开发，不排。
- 12-04：第 11 批（#254、#318、#314、#319）12:09 提交 c61cf7cf8 上线，整组移到当天的页面，从表里去掉。夜里整套真改写跑了四轮（每轮 5 份），第四轮三条验收没过，都不是这一批的代码带出来的；Frank 看过三条后定「现在推」，遗留记成 #326 到 #329。
- 12-04：Frank 看第 11 批线上那封信「现在这个求职信 还是列啊」「同时打分逻辑也要改吧」「可以，开工」：#325（13 点）与 #310（2 点）成第 12 批，排在第 7 批前面。
- 12-04：Frank「我觉得改写求职信 是不是也要先 写脚本 测试一下」，线下试验查出按匹配引句数挑经历不行，Frank「可以，改成模型挑」：#325 第 2 条功能改写，故事点 13 改 15，第 12 批合计 17。
- 12-05：第 12 批从表里去掉：#325、#310 被 #324、#330 取代，12-05 凌晨随 c94a4b15a 上线（四块还留在「正在处理」）。同日夜清排队：#280、#207、#208 关闭，第 7 批只剩 #274。
- 12-06：第 7 批从表里去掉：只剩的 #274 由 Frank 12-06「可以,现在改」单独上，挪进「正在处理」。
- 12-06：Frank 看雇主页效果图「可以，去掉冗余」，又看了数据清洗的代价表定「可以」：#361、#362、#363 成第 13 批；#364（补行业）另起一批，排队等定。
- 12-06：第 13 批从表里去掉：#361、#362、#363、#367、#357 21:33 随 d9ca2a644 上线，五块移到[当天的页面](2026-12-06.md)。
- 12-07：第 14 批从表里去掉：#372、#373、#374 01:09 随 9e0bcf740 上线，三块移到[当天的页面](2026-12-07.md)。
- 12-07：Frank「先做数据清理那批」：#376、#379 到 #383 成第 15 批（11 点）；译名 #384 线下试了两个本地模型都不理想，等 Frank 定做法，先不排。
- 12-07：#368、#371、#377、#378 02:58 随 bc590af51 上线（改写改成一次 Sonnet 调用、改写后的总分跟着稿子走、高亮不带日期），四块移到[当天的页面](2026-12-07.md)。

## 规矩

1. 「完成」只用在验过的验收标准上。没验的留在表里，标未完成。这一栏 12-03 以前叫「测试」（Frank 12-03「全部改名」），推送闸认的也是新名字。验收标准的写法（Frank 12-03「补规矩并重写」）：
   - 第一句写一个场景：在什么情况下、谁做了什么、应当看到什么。句式出自 [SWEBOK, Requirements Specification: Scenarios](../programming/swebok/software-requirements/4-requirements-specification.md)：“Given &lt;some context&gt; [and &lt;possibly more context&gt;], when &lt;stimulus&gt; then &lt;outcome&gt; [and &lt;possibly more outcomes&gt;].”
   - 结果要能实测：写用户看得见或库里数得出的事实，带数字或原文，不写「正常」「没问题」。出处 [SWEBOK, Requirements Analysis: Testable](../programming/swebok/software-requirements/3-requirements-analysis.md)：“compliance or noncompliance can be clearly demonstrated”。
   - 怎么验的（先写测试、连库只读、真改写一次、截图）写在第一句后面的「怎么验」里，验出来的数写在「结果」里，都不写进第一句。
   - 例：不写「测试号渲一封每周推荐信，桌面与 375、中英文截图」，写「用户在桌面与手机（375）上打开每周推荐信，中英文都排得整齐；点信里的退订链接能退订」。
   - 新写的一条只写一个场景，情况不同的（出错、空数据、手机）另起一条。没有用户动作的内部改动，把用户换成实际的使用者。
   - 还写不出场景的（功能没定、清单没拆、要先量先查的），照实写在等什么，不硬凑一句。
   - 12-03 这一页上当时的 60 条已照此核过一遍，58 条重写了第一句（另 2 条本来就是这个写法）；原来合在一条里的几个场景没有拆，编号不动；按天页面里做完的是历史，不改。
2. 推送按功能算。提交说明写编号；没有验收标准验过的功能不进提交。
3. 新问题先在这一页编号，不丢下手上的去做新的；Frank 说插队才换。没有日志不许开发（Frank 12-02）：一个编号的问题、功能、验收标准三部分都写齐、挪进「正在处理」之后才动代码，插队的和顺手看到的也一样。
4. 一个问题和它的功能、验收标准只在一页：处理中在这一页，上线或关闭后整组移到当天的页面。
5. 「提出」写 Frank 的原话、查库的数或会话交接。「来源」写知识库里的页面；知识库里还没有的如实写明。没有来源的也不许开发（Frank 12-02）：功能一行的来源要指到知识库里的页面，知识库里还没有的先补知识库，补好才开工；修缺陷、Frank 直接定了做法的也一样。验收标准一行的来源同此。此前写的「修明确的缺陷可以先上线，来源事后补」作废。
6. 每一批是一次上线，至少 8 个故事点，不到 8 点不准提交，严重的线上缺陷除外（Frank 12-02；此前的「不超过 8 点」作废，按排队的先后装到 8 点就收）；单个功能超过 8 点的先拆开。只有整个上线才有用的功能不拆，单独成一批（#234「补充经历」对话式，Frank「这个不能一次性修完吗」）。11-29 当天的三次上线是 18、9、5 点，大小不稳，从下一批起照这条来。8 是起步的数，不是定论：每批记下故事点、从开工到上线的用时、没验的验收标准数、上线后 Frank 又指出的问题数，做满五批后按实际的数调。
7. 本站是公开的：不写真实用户的姓名、邮箱、电话和简历内容；测试号只写编号。#193 及以前在更早的一张表里，不在本站；那张表所在的目录 11-29 已放进回收站。
8. 封版（Frank 12-07「按 B 封版」）：封的是新功能，不封登记。新功能、新需求一律不开；新问题照样编号进排队，但不插队，严重的线上缺陷除外（算不算严重拿不准时问 Frank）。清队顺序：① 「正在处理」里已上线、只差验收的，补完验收挪到当天页面；② 「等 Frank 定」的合成一张表一次定完；③ 按对付费的影响从排队里取，一批至少 8 点照旧。解封由 Frank 说。

## 按天记录

| 日期 | 记录 |
|---|---|
| [2026-12-07](2026-12-07.md) | #372、#373、#374 |
| [2026-12-06](2026-12-06.md) | #276、#337、#353、#350、#349、#336、#274、#346 |
| [2026-12-05](2026-12-05.md) | 清排队时关闭的 28 条：#326、#316、#317、#284、#265、#256、#329、#296、#291、#219、#272、#285、#212、#255、#327、#208、#209、#309、#210、#234、#211、#207、#280、#187、#220、#213，以及排队里与「正在处理」重复的 #324、#330 两行 |
| [2026-12-04](2026-12-04.md) | #254、#318、#314、#319、#300、#301；随它们关闭的 #259、#294 |
| [2026-12-03](2026-12-03.md) | #194、#320、#311、#315、#214、#278、#283、#287、#295 |
| [2026-12-02](2026-12-02.md) | #279、#282、#286、#195、#205、#273、#275、#277、#263、#266、#267、#268、#269、#270、#271 |
| [2026-12-01](2026-12-01.md) | #229、#253、#257、#260、#237、#261 |
| [2026-11-30](2026-11-30.md) | #215、#248、#249、#206、#251、#252、#250、#228 |
| [2026-11-29](2026-11-29.md) | #197 到 #204、#216 到 #218、#221 到 #225、#227、#230 到 #233、#235、#238 到 #247 |
