---
title: Offer2PR Development Diary
description: "The working log of offer2pr.com: what is being worked on now, each issue with its feature and its tests; one page per day keeps the record."
ms.date: 2026-11-29
---

# Offer2PR Development Diary

[Offer2PR](../projects/offer2pr.md) 的开发日记。这一页是现在正在处理的内容；做完的移到当天的页面，那是历史记录。每个问题一个编号，回应它的功能用同一个编号，测试的编号以它开头。来源一列是这个知识库里的页面。

## 正在处理

每个问题一块，含问题、功能、测试三部分。

## 排队

按对「有人真的掏钱」的影响排。用户从想投一个岗到付费，按消费者购买决策过程的五个阶段看；「在本站是哪一步」是本站自己的对应，「现在的情况」是 11-28 查库记下的数。

| 阶段 | 在本站是哪一步 | 现在的情况 | 来源 |
|---|---|---|---|
| 1 需求确认 | 看到一个想投的岗 | 访客七成来自 ChatGPT，落在职位页 | [OpenStax, Principles of Marketing 3.3: Stage 1: Need Recognition](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 2 信息搜索 | 开投递框，看有哪几种投法 | 注册框 7 天打开 237 次，完成 31 次 | [OpenStax, Principles of Marketing 3.3: Stage 2: Information Search](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 3 评估备选方案 | 用掉免费的那一次改写，和直接投自己的简历比 | 用掉免费改写的 28 人里，20 人之后没再开任何岗 | [OpenStax, Principles of Marketing 3.3: Stage 3: Evaluation of Alternatives](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 4 购买决定 | 第二个岗点发送时弹出的升级框 | 走到锁定选择屏的 9 人里没有人点到发送，升级框弹出 0 次 | [OpenStax, Principles of Marketing 3.3: Stage 4: Purchase Decision](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |
| 5 购后评价 | 付费之后继续用、续不续 | 真实付费 1 人 | [OpenStax, Principles of Marketing 3.3: Stage 5: Post-Purchase Evaluation](../economics-business/mba/marketing/consumer-markets-and-purchasing-behavior/3-3-the-consumer-purchasing-decision-process.md) |

### 问题

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 234 | 「补充经历」不知道怎么用：文本框是空的，系统猜不出是哪条要求就报错；用户习惯的是像用 ChatGPT 那样说一句就改 | Frank 11-29 截图「这个怎么补充经历」「现在用户补充经历 方便吗」「但是现在改东西 大家都习惯用 gpt 沟通然后生成啊」「补充经历 这部分做完善」「这个不能一次性修完吗」 | 未解决 |
| 237 | 改写等待时求职信那一栏写「等简历改完」，看着像求职信被简历卡住；写信那一步两栏都写「正在写求职信」，简历栏写的不是简历的事 | Frank 11-29 深夜截图「这个 等简历改写完 是不是应该换个名 叫 正在按职位写求职信吧，这两个应该互相不影响了吧 现在」；11-30 凌晨看真改写中途的截图「为什么 两个 都在写 求职信」；主会话查代码：现在仍是先后做（读要求、改简历、写信、核对），写信那一步读的是改写后简历的文字和它的匹配分，所以两件事并没有分开 | 未解决 |
| 229 | 求职信里同一件事说两遍 | Frank 11-29「求职信 还老有重复的内容」；他的截图里 Cisco CCNA 培训在列表里说了一次、结尾段又说一次，Java Developer 出现在两行 | 未解决 |
| 220 | 上线时没跑的测试（11-29 五笔） | 日记规矩第 1 条；Frank 11-29「测了吗」 | 未解决 |
| 194 | 经验完全不匹配的人被引去改写，花掉一个额度，得到一封硬凑的信 | Frank 11-29「这种经验完全不匹配的怎么弄」「我觉得这种不应该让用户来改写」「在点击改写之前就拦截」「完全不相关是不是 改写也不让改写」 | 未解决 |
| 195 | 有些帖子把装备和证件列成技能，这类岗永远是 0 分 | 查库 11-29：两笔零分的投递，「技能」是安全鞋、安全帽、手套、驾照 | 未解决 |
| 205 | 求职信列表里有帖子没提的行 | 「补充信息与简历排版功能」会话的交接，11-29：投递 2608 多出三行没有序号的 | 未解决 |
| 219 | 求职信列表的序号跳过了 3 | 主会话看 Frank 11-29 的截图；查库（投递 2613）：3 号是证书 MCTS，当天早些时候定的是证书不写行 | 未解决 |
| 236 | 测试没跑的功能也上线了（11-29 四笔共 11 条没跑）；每条测试该怎么测没有来源；推送时没有任何检查会看测试跑没跑 | Frank 11-29 深夜对着「上线」表截图「没跑测试 就能直接上线了吗？这个是不是怎么测试也需要来源吧，并且 push 的时候 是不是要触发检查」；主会话查推送钩子：只跑规范检查、类型检查或构建，不跑测试，也不看日记里的测试状态 | 未解决 |
| 209 | 11-29 列出的十条算分问题，一条都没修 | Frank 11-29「定稿，转给它」；清单在「求职信弱项标记与修改」会话里 | 未解决 |
| 208 | 同一份简历对同一个岗，分数不一样 | 交接 11-29：加一句无关的话，分数 31 变 38；另一版提示词下 1/10 变 5/10 | 未解决 |
| 207 | 旧草稿点替换失败，只说「生成失败」 | 「求职信弱项标记与修改」会话的交接，11-29 | 未解决 |
| 211 | 补充信息的第二批还没做 | 11-29 功能清单第 7、8、10、11、12 条 | 未解决 |
| 213 | 有 9 条测试在干净的代码上也是红的 | 交接 11-29；主会话在与线上一致的干净目录里跑过，同样红：付费概率 7 条、同类岗 1 条、申请步骤 1 条 | 未解决 |
| 196 | 派出去的任务没有带工作、测试、埋点、来源的表 | Frank 11-29「以后写 prompt 既需要带 source 的工作清单，也需要带 source 的测试清单，还需要 push 的推送清单」「还需要埋点清单吧」 | 未解决 |
| 210 | 对照屏上看不出哪些能点、怎么补充经历、颜色是什么意思，预览的字也小 | Frank 11-29 四问：哪些能点、补充经历怎么填、预览字太小、颜色符号看不懂；同晚再截「补充经历」侧栏问「这个怎么补充经历」（他对着话筒说的就是这句，被当成要补的内容，报「请说明是哪一条要求的经历」） | 未解决 |
| 212 | Objective 那一节读起来还是个人简介的写法 | 「补充信息与简历排版功能」会话的交接，11-29 | 未解决 |
| 187 | 有些帖子没有整理版，用户改写时用的是原帖 | Frank 11-29「如果某个职位没整理，是不是可以先整理」 | 未解决 |
| 214 | 知识库的改动都还没提交 | 「知识库补充」会话的交接，11-29；Frank 11-29「整份放知识库」 | 未解决 |
| 253 | 求职信页边的序号，在一行回应两条同号要求时出现两个相同的号（3 3） | 主会话 11-30 验收 a2b64bce4 的截图 | 未解决 |
| 254 | 改写后简历的技能一格改得随意：加了原简历没有的词（两份都多出 Pallet jack operation，第一封信里还有一句会开托盘车），删了有用的（可全职排班、安全整理与团队协作），第一份两组技能之间少了换行连成一行 | 主会话 11-30 查当天付费用户的两份投递（2667、2668）；Frank 11-30「怎么这么多问题」「先加到问题吧」；Frank 11-30 定「岗位无关的也别删掉了。毕竟是用户自己填的信息，给删了 不对」 | 未解决 |
| 255 | 帖子短的时候要求读错：仓库工的帖子只读出 4 条设备名（手推车、叉车等），唯一的职责「装卸、搬运货物」没算进去，用户的经历正好对得上这一条，匹配分给了 0（与 #195 相近：那一条是装备、证件被列成技能） | 主会话 11-30 查当天付费用户的两份投递（2667、2668）；Frank 11-30「怎么这么多问题」「先加到问题吧」 | 未解决 |
| 256 | 上传的文件里带求职信没认出来：PDF 第 1 页是用户自己写给第一家的求职信，第 2 页才是简历，两页都被当成简历读；两封信都照抄了那一封，没有用站上的列表格式，第二封只换了公司名；信里他原话的一句态度句被标成「没有依据」 | 主会话 11-30 查当天付费用户的两份投递（2667、2668）；Frank 11-30「怎么这么多问题」「先加到问题吧」 | 未解决 |
| 257 | 改写的运行留档表是空的（一行都没有），查不出某句话是模型写的还是用户在对照屏里手改的 | 主会话 11-30 查库：想查「托盘车」的出处，查不到 | 未解决 |
| 258 | 测试只用 Frank 的简历和 IT 岗，真实付费的人是另一种情况（一页简历、两段工作、低技能岗、帖子只有一条职责），这种情况没有固定测试 | Frank 11-30「怎么这么多问题」；主会话对比当天付费用户与测试用例 | 未解决 |

### 功能

功能的编号与它回应的问题相同。故事点是按工作量和不确定性估的相对大小，只用 1、2、3、5、8 这几个数。

| # | 功能 | 故事点 | 来源 | 状态 |
|---|---|---|---|---|
| 234 | 「补充经历」改成对话式，一次做完整：猜不出是哪条就反问并列出几条让人点；文本框有例句；留着这次说过的话，可以接着说；能接受修改指令（改某一行、缩短、换一段经历来回应）；每次摆出改前改后，点了才换；数字、时长、专有名词只能出自用户的话或简历（下一批；新界面，先核知识库来源、出效果图） | 13 | 知识库里还没有 | 未做 |
| 237 | 求职信栏等待时的那行字改掉（只改字，还是把写信改成与改简历同时进行，等 Frank 定） | 1 | [Fluent 2, Spinner: Spinner](../ui-ux/fluent-2/components-react/6-37-spinner.md) | 等 Frank 定 |
| 229 | 求职信里同一门课、同一个专业、同一个职位只说一次 | 5 | 知识库里还没有 | 未做 |
| 220 | 把上线时没跑的测试补完（真改写要花模型钱，当天用量已过上限） | 3 | 知识库里还没有 | 未做 |
| 194 | 完全不匹配的岗开框就拦：改写钮不出、不扣额度；只留「补充经历」和原帖链接；补充后对上了才放开（建议：除学历外一条都没对上） | 5 | [OPM, Assessment Decision Guide, 3.12 Training and Experience (T & E) Evaluations: Minimum proficiency levels](../economics-business/assessment-decision-guide/overview-of-assessment-methods/3-12-training-and-experience-t-e-evaluations.md); [OPM, Assessment Decision Guide, 2.6 Designing a Selection Process: Multiple hurdle approach](../economics-business/assessment-decision-guide/evaluating-and-implementing-assessment-tools/2-6-designing-a-selection-process.md) | 等 Frank 定判据 |
| 195 | 帖子技能栏里的装备和证件不算技能要求 | 3 | 知识库里还没有 | 未做 |
| 205 | 求职信的列表只写帖子列出的要求 | 3 | 知识库里还没有 | 未做 |
| 219 | 证书类要求在对照屏上也占一个序号（建议：屏上留一行占位，不进发出去的信） | 2 | 知识库里还没有 | 等 Frank 定 |
| 236 | 每条测试写明测法的来源（SWEBOK 第 5 章 Software Testing，知识库里只有骨架，先把第 1、2 层定义补满）；推送时的检查并进 #215 一起做 | 3 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md) | 等 Frank 定先后 |
| 209 | 算分十条 | 8 | 知识库里还没有 | 未做 |
| 208 | 同一份材料分数稳定 | 5 | [OPM, Assessment Decision Guide, 2.1 Reliability: Acceptable reliability](../economics-business/assessment-decision-guide/evaluating-and-implementing-assessment-tools/2-1-reliability.md) | 未做 |
| 207 | 旧草稿替换失败时说清原因 | 1 | [HAX Toolkit, G11: Make clear why the system did what it did](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/when-wrong/1-3-5-make-clear-why-the-system-did-what-it-did.md); [Fluent 2, Toast: Confirmation toast](../ui-ux/fluent-2/components-react/6-44-toast.md) | 未做 |
| 211 | 补充信息第二批 | 8 | 知识库里还没有 | 未做 |
| 213 | 这三个测试文件恢复全绿 | 3 | 知识库里还没有 | 未做 |
| 196 | 派工一张表：做什么、测试、埋点、来源；逻辑改动先写会失败的测试（是否写进 CLAUDE.md） | 1 | [SWEBOK, Practical Considerations: Requirements Tracing](../programming/swebok/software-requirements/7-practical-considerations.md); [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 等 Frank 定 |
| 210 | 对照屏四处改动：两栏加页签、胶囊能点、一次只补一条、颜色的意思减少（其中颜色一处已由 #227 定） | 8 | [Fluent 2, Tablist: Tablist](../ui-ux/fluent-2/components-react/6-39-tablist.md); [WCAG 2.2, Distinguishable: 1.4.1 Use of Color](../ui-ux/wcag-2-2/perceivable/distinguishable.md) | 等 Frank 定 |
| 212 | Objective 标题下的内容照求职目标的写法 | 2 | [Job Bank, Objective: Objective](../economics-business/job-bank/job-search/1-5-2-2-objective.md); [Job Bank, Professional Summary: Professional Summary](../economics-business/job-bank/job-search/1-5-1-2-professional-summary.md) | 等 Frank 定 |
| 187 | 没整理的帖子先整理再改写（建议不加：批量整理修好后，在招没有整理版的已从 243 条降到 77 条） | 3 | 知识库里还没有 | 等 Frank 定 |
| 214 | 发布知识库的改动：Recommendation Systems 条目、Job Bank 三页、这份日记 | 1 | 知识库里还没有 | 等 Frank 说提交和推送 |
| 253 | 页边同一行只出一个序号 | 1 | [Fluent 2, Tag: Tag](../ui-ux/fluent-2/components-react/6-40-tag.md) | 未做 |
| 254 | 改写后的技能栏一项不删，只把和这个岗位相关的排到前面；原件没分组的不分组、不拆项，原件分了组的保留原来的组与组名；不加原简历没有的项；各组之间换行 | 3 | Frank 11-30 定「岗位无关的也别删掉了。毕竟是用户自己填的信息，给删了 不对」「全留,只调顺序」（推翻 11-27 的「技能栏按本岗归纳、无关的整组去掉」） | 未做 |

### 测试

测试的编号以功能的编号开头。

| # | 测试 | 来源 | 状态 |
|---|---|---|---|
| 234.1 | 说一句对不上任何要求的话：不报错，反问是哪一条，点一条后继续 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.2 | 说「第 3 行短一点」「把 Java 换成我做网站的经历」：摆出改前改后，点了才换 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.3 | 说「把我写得厉害点」：只改措辞，不出现简历和这句话里没有的数字、时长、专有名词 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.4 | 连着说三句：前面说过的还在，能接着改 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.5 | 375 与桌面、中英文四种屏，每步截图；按住说话照旧能用 | [SWEBOK, Test Levels: 2.2.11 Configuration Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 237.1 | 改写进行中截图：求职信栏的那行字是新写法；375 与桌面、中英文 | [SWEBOK, Test Levels: 2.2.11 Configuration Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 229.1 | 先量：上周的信里，同一门课、专业或职位在两处出现的有多少封 | [SWEBOK, Test-Related Measures: 4.1.2 Fault Types, Classification and Statistics](../programming/swebok/software-testing/4-test-related-measures.md) | 未完成 |
| 229.2 | 先写测试（用那封信的文字）：结尾段不重复列表里已写的培训 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 229.3 | 重写那封信，逐行读一遍 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 220.1 | #199：在线上对着真麦克风说一句 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.2 | #200：say-open、say-gen、say-apply 三个埋点进了库 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 220.3 | #201：真改写一次，学历行不重复列培训名 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.4 | #203：投递 2608 真改写一次，看 PDF 里各节的先后 | [Job Bank, Traditional Template: 1.5.1 Traditional Template](../economics-business/job-bank/job-search/1-5-1-traditional-template.md) | 未完成 |
| 220.5 | #218：真改写一次，求职信只画一遍 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.6 | #222：真改写一次，技能栏里有 Cloud 那一行 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.7 | #225：真改写一次那个用户支持岗，Projects 里有 Offer2PR | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.8 | #223：真的改写到一半的岗再开，直接进改写屏并接着跑；375 与英文界面 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.9 | #221：文件版本变了之后的重画，各块只变一次 | [Fluent 2, Skeleton: Staggered loading](../ui-ux/fluent-2/components-react/6-34-skeleton.md) | 未完成 |
| 220.10 | #221：真改写一轮，从进度框到对照屏只变一次 | [Fluent 2, Skeleton: Staggered loading](../ui-ux/fluent-2/components-react/6-34-skeleton.md) | 未完成 |
| 220.11 | #227：375 英文；「补充经历」侧栏里的胶囊逐个点；真改写一轮 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.12 | 6aa290ed5 这一批浏览器里还没验的：#244 核对中途重开（要真改写到一半才造得出）；#242 的 375 屏（桌面英文已验：确认框一出来就是全文，4 秒内高度不变）；#246 求职信 PDF 列表行的缩进（手上的改写稿是整段写的，没有列表） | [SWEBOK, Test Levels: 2.2.11 Configuration Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 220.13 | 6aa290ed5 这一批真改写一次看成稿（#238、#233、#245、#240、#239、#235）：11-30 凌晨在 Go Auto 那个岗跑过一次，列表去了主语、3 号并成一行、每条要求都有行、学历只写一段、技能栏有 Cloud 与 AI、结尾没有 ask for | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 完成 |
| 220.14 | #235 在那个用户支持岗上真改写一次（Go Auto 岗已验，用户支持岗没跑） | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 194.1 | 用前台岗和那份大数据简历开框：没有改写钮，额度数不变 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 194.2 | 补一句真做过的经历：改写钮出现 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 194.3 | 在库上重放：11-23 起有分可查的 49 笔里，这个判据拦 4 笔，不拦汽修那一笔 | [SWEBOK, Test Techniques: 3.5 Usage-Based Techniques](../programming/swebok/software-testing/3-test-techniques.md) | 未完成 |
| 195.1 | 那两个岗重新算分：要求清单里没有装备（投递 2581、2588） | [SWEBOK, Test Techniques: 3.5 Usage-Based Techniques](../programming/swebok/software-testing/3-test-techniques.md) | 未完成 |
| 205.1 | 重写那封信：列表每一行都有序号，都对得上帖子里的一条要求 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 219.1 | 对照屏上序号 1 到 10 连续 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 236.1 | 日记里每条测试的来源一格都指到知识库的测试页，没有「知识库里还没有」 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md); [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Release Management and Delivery: 6.2 Software Release Management](../programming/swebok/software-configuration-management/6-software-release-management-and-delivery.md) | 未完成 |
| 236.2 | 推送一笔带着没跑测试的编号：被拦（同 215.1） | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md); [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Release Management and Delivery: 6.2 Software Release Management](../programming/swebok/software-configuration-management/6-software-release-management-and-delivery.md) | 未完成 |
| 209.1 | 十条各列成一行，各配测试 | [SWEBOK, Requirements Analysis: Atomic; Testable](../programming/swebok/software-requirements/3-requirements-analysis.md) | 未完成 |
| 208.1 | 同一份简历对同一个岗连算 5 次，记下波动 | [OPM, Assessment Decision Guide, 2.1 Reliability: Acceptable reliability](../economics-business/assessment-decision-guide/evaluating-and-implementing-assessment-tools/2-1-reliability.md) | 未完成 |
| 207.1 | 用旧草稿点替换：提示里写明为什么 | [HAX Toolkit, G11: Make clear why the system did what it did](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/when-wrong/1-3-5-make-clear-why-the-system-did-what-it-did.md) | 未完成 |
| 211.1 | 各条列成一行，各配测试 | [SWEBOK, Requirements Analysis: Atomic; Testable](../programming/swebok/software-requirements/3-requirements-analysis.md) | 未完成 |
| 213.1 | 三个文件全绿，或写明每条期望为什么要改 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 196.1 | 下一个派出去的任务带着这张表 | [SWEBOK, Practical Considerations: Requirements Tracing](../programming/swebok/software-requirements/7-practical-considerations.md) | 未完成 |
| 210.1 | 效果图里每个元素都写明它在 Fluent 2 的哪一页 | 知识库里还没有 | 未完成 |
| 212.1 | 定了之后再写 | 知识库里还没有 | 未完成 |
| 187.1 | 如果要做：对没有整理版的帖子点改写，先出整理版 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 214.1 | 推送之后，公开站上的页面与本地预览一致 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 253.1 | 对照屏截图：求职信每一行页边的序号没有重复；375 与桌面、中英文 | [SWEBOK, Test Levels: 2.2.11 Configuration Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 254.1 | 先量：近两周改写稿里，技能栏比原简历少了项的有多少份、多出原简历没有的项的有多少份 | [SWEBOK, Test-Related Measures: 4.1.2 Fault Types, Classification and Statistics](../programming/swebok/software-testing/4-test-related-measures.md) | 未完成 |
| 254.2 | 先查：付费用户那两份里多出的 Pallet jack operation 是模型写的还是本人改的（留档是空的，见 #257），查清再定修哪一头 | [SWEBOK, Test-Related Measures: 4.1.2 Fault Types, Classification and Statistics](../programming/swebok/software-testing/4-test-related-measures.md) | 未完成 |
| 254.3 | 先写测试：四条没分组的技能改写后还是四条、一字不少、不分组；分了组的长清单改写后各组各项都在，只是顺序变了；原简历没有的项进不来；先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 254.4 | 真改写一次仓库工岗（用一页简历的测试副本）与一次 Frank 简历投非软件岗：技能栏逐项对原件，一项不少、没有多出的；PDF 里各组各占一行 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

## 分批

每一批是一次上线，不超过 8 个故事点；按排队的先后装，装不下的进下一批。等 Frank 定的、来源还没补齐的新界面和新规则不排进来。

| 批 | 功能 | 故事点 |
|---|---|---|
| 3 | #229、#237 | 6 |
| 4 | #194 | 5 |
| 5 | #234 | 13 |
| 6 | #205、#195 | 6 |
| 7 | #213、#207 | 4 |
| 8 | #208 | 5 |
| 9 | #209 | 8 |
| 10 | #211 | 8 |

## 规矩

1. 「完成」只用在跑过的测试上。没跑的测试留在表里，标未完成。
2. 推送按功能算。提交说明写编号；没有测试跑过的功能不进提交。
3. 新问题先在这一页编号，不丢下手上的去做新的；Frank 说插队才换。
4. 一个问题和它的功能、测试只在一页：处理中在这一页，上线或关闭后整组移到当天的页面。
5. 「提出」写 Frank 的原话、查库的数或会话交接。「来源」写知识库里的页面；知识库里还没有的如实写明。来源没补齐时：新界面和新的写法规则（要靠来源才能定该做成什么样的）不许上线，先补来源；修明确的缺陷、Frank 直接定了做法的可以上线，来源事后补；测试方法类的来源集中补。
6. 每一批是一次上线，不超过 8 个故事点；单个功能超过 8 点的先拆开。只有整个上线才有用的功能不拆，单独成一批（#234「补充经历」对话式，Frank「这个不能一次性修完吗」）。11-29 当天的三次上线是 18、9、5 点，大小不稳，从下一批起照这条来。8 是起步的数，不是定论：每批记下故事点、从开工到上线的用时、没跑的测试数、上线后 Frank 又指出的问题数，做满五批后按实际的数调。
7. 本站是公开的：不写真实用户的姓名、邮箱、电话和简历内容；测试号只写编号。#193 及以前在更早的一张表里，不在本站；那张表所在的目录 11-29 已放进回收站。

## 按天记录

| 日期 | 记录 |
|---|---|
| [2026-11-30](2026-11-30.md) | #215、#248、#249、#206、#251、#252、#250、#228 |
| [2026-11-29](2026-11-29.md) | #197 到 #204、#216 到 #218、#221 到 #225、#227、#230 到 #233、#235、#238 到 #247 |
