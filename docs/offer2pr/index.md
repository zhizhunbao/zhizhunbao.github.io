---
title: Offer2PR Development Diary
description: "The working log of offer2pr.com: what is being worked on now, each issue with its feature and its tests; one page per day keeps the record."
ms.date: 2026-12-03
---

# Offer2PR Development Diary

[Offer2PR](../projects/offer2pr.md) 的开发日记。这一页是现在正在处理的内容；做完的移到当天的页面，那是历史记录。每个问题一个编号，回应它的功能用同一个编号，验收标准的编号以它开头。来源一列是这个知识库里的页面。

## 正在处理

每个问题一块，含问题、功能、验收标准三部分。

### 300 推荐信每天发，量到的回访接近零，还占掉一半发信额度；周报挤在同一天发，改成每周后同样会撞每天 100 封的上限

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 推荐信每天发，量到的回访接近零，还占掉一半发信额度；周报挤在同一天发，改成每周后同样会撞每天 100 封的上限<br>提出：Frank 12-03「每日推荐邮件 你觉得有必要吗」「只给之前投过简历的 费会员 发呢」「每周一封 一会触发 每日上线啊」「我觉得每周推，比每天推河里一些」；主会话只读查库（剔测试号与 2、11、320）：11-12 起 22 天给 51 位真人推了 2166 条，记到点击 1 次，但随后查代码：推荐记录的点击只由「我的求职」页上的推荐列表报，信里的链接点了不记（#280），所以信的点击是量不出，不是零；11-26 起真人投递从今日推荐进的 2 封；近 30 天投过的 108 人里换一天再投的 6 人；今天收推荐信的 50 位里 41 位投过；周报发法是「上次超过 7 天的都发」、一轮上限 200，今天恢复后的 30 封同一天发出；全站一天 80 封的闸只数投递信 | | 处理中 |
| 功能 | 推荐信改成每周一封，只发投过信的非会员（测试号、会员、选了不发的都不发）；现在「每天」档的人转成「每周」，新注册默认每周 | [Gmail, Email Sender Guidelines: Increase Sending Volume Slowly](../ui-ux/gmail/email-sender-guidelines.md) | 未做 |
| 功能 | 每周的信按人分散到七天：每人固定在一周里的一天收（按用户号定），每天约七分之一 | [Azure Architecture Center, Cloud Design Patterns: Queue-Based Load Leveling](../cloud/azure/architecture-center/cloud-design-patterns.md); [Gmail, Email Sender Guidelines: Increase Sending Volume Slowly](../ui-ux/gmail/email-sender-guidelines.md) | 未做 |
| 功能 | 提醒类的信（推荐、周报、会员匹配信）合起来每天设总额，给投递信留出余量，超出的顺延到第二天 | [Azure Architecture Center, Cloud Design Patterns: Bulkhead](../cloud/azure/architecture-center/cloud-design-patterns.md) | 未做 |
| 功能 | 会员不在推荐信名单里时照收「新职位匹配信」（现在设了每天推荐的会员两样都收不到，见 #299） | [Azure Architecture Center, Cloud Design Patterns: Bulkhead](../cloud/azure/architecture-center/cloud-design-patterns.md) | 未做 |
| 故事点 | 8 |  |  |
| 验收标准 | 设了每周推荐的人，连续七天里每人恰好收到一封，每天发出的人数相差不超过一；提醒信当天发到总额就停，剩下的第二天发；没投过信的人、会员、测试号、选了不发的人收不到推荐信；会员照收新职位匹配信<br>怎么验：先写测试（不调模型、不发信），连跑七天；先红后绿，故意改坏能抓出来 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 接下来七天，每天的提醒信合计不超过当天总额；「每天」档转成「每周」之后，各档人数对得上，不在名单里的都是该去掉的（测试号、会员、没投过信的、选了不发的）<br>怎么验：连正式库只读排一遍接下来七天，列出每天各发几封、转档前后各档人数 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 验收标准 | 用户在桌面与手机（375）上打开每周推荐信，中英文都排得整齐；点信里的退订链接能退订<br>怎么验：测试号渲一封，四种屏截图，退订链接真点一次 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 301 三种提醒信三套取岗：只有每日推荐用新推荐系统，周报和会员匹配信还用旧的，信里的先后和页面对不上，也看不出哪个岗好

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 三种提醒信三套取岗：只有每日推荐用新推荐系统，周报和会员匹配信还用旧的，信里的先后和页面对不上，也看不出哪个岗好<br>提出：Frank 12-03「提醒信 现在发出去是什么样子的 排名科学吗？我昨天刚改了 推荐系统」「薪职低中高 颜色是不是要加一下」「推荐顺序要保持一致啊」；主会话查代码：每日推荐走 getPicks（与页面同一函数）；周报按档案职业码与收藏用一句 SQL 抽 3 个样例；会员匹配信用旧匹配引擎、只把目标省排前；信里每个岗只写职位、公司、地点、薪资，推荐指数与比中位都不出 | | 处理中 |
| 功能 | 每周的信只有一种，内容就是今日推荐那一份：同一个函数、同一组岗、同样的先后（#295 的按推荐指数排）；周报的旧取岗、会员匹配信的旧引擎撤掉，删干净不留第二来源 | [Google, Recommendation Systems, 6.2 Scoring: Common pool of candidates](../ai/recommendation-systems/6-2-scoring.md); [Google, Recommendation Systems, 1.3 Recommendation Systems Overview: Scoring](../ai/recommendation-systems/1-3-recommendation-systems-overview.md) | 未做 |
| 功能 | 信里每个岗照页面带两枚胶囊，跟在它说明的东西后面：职位名后推荐指数（High、Mid），薪资后比中位（+20% vs median）；颜色与页面同一套，字写出来，不只靠颜色 | [WCAG 2.2, Distinguishable: 1.4.1 Use of Color](../ui-ux/wcag-2-2/perceivable/distinguishable.md); [Fluent 2, Tag](../ui-ux/fluent-2/components-react/6-40-tag.md) | 未做 |
| 故事点 | 5 |  |  |
| 验收标准 | 同一个人同一天，信里的岗和先后与今日推荐页逐条相同；信里每个岗的职位名后有推荐指数、薪资后有比中位，字与页面一致；周报旧取岗与会员匹配信旧引擎的代码、只测它们的测试删掉之后，全套自动测试照过<br>怎么验：先写测试（不发信），信与页面回包逐条比；先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 用户同一时刻打开提醒信与「我的求职」页，两边的岗与先后逐条对得上，桌面与手机（375）、中英文都一样<br>怎么验：测试号渲一封信，与同一时刻的页面并排截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

### 311 发信额度用完以后，用户点「发送投递」会报失败、退回草稿，要等第二天自己再点

| 部分 | 内容 | 来源 | 状态 |
|---|---|---|---|
| 问题 | 发信额度用完以后，用户点「发送投递」会报失败、退回草稿，要等第二天自己再点；12-03 下午 Resend 免费档每天 100 封已用满，下一位投递的人就会撞上<br>提出：Frank 12-03「现在所有人都是投递失败吗」「就是发信的时候 自动加入 队列 如果有额度 就直接发送，如果没有额度 就第二天有 额度在在相同的时间给用户发送。不要给用户显示发送不了」「你先把 问题记录下，下一批做」；主会话查：今天真人发出 4 封，最后一封 10:32，之后没人点发送，所以还没有人真的失败；24 小时里 22 条发信失败全是提醒信一轮发得太快（每秒 10 封的限速），没有额度报错。现在发送失败只退回草稿、报错。12-03 下午再查代码与库：queued 是 10-08「今日待投」留下的状态，代码里十几处把它当可以改的草稿用，不能拿来表示「已点发送、等着发」，库里现在 0 行；全站当天额度满时，开投递框就写「今天的发信名额用完了，明天再来」，连发送钮都点不了；提醒信那一轮由数据容器每小时触发一次，另有一个每 5 分钟报一次的运维节拍 | | 处理中 |
| 功能 | 点「发送投递」一律收下：有额度当场发；全站当天的投递额度已满，或发信服务回「当天额度用完」（回 429，错误类型 daily_quota_exceeded）时，不报错、不退回草稿，这一封进入待发送，定在点下去的时刻加 24 小时发出。开框时不再因为全站额度拦人；每人每天上限、免费额度这些按人的限制照旧，排队的那一封算进本人当天的投递数 | [Azure Architecture Center, Cloud Design Patterns: Queue-Based Load Leveling](../cloud/azure/architecture-center/cloud-design-patterns.md); [Resend, Glossary: daily_quota_exceeded](../cloud/resend/index.md)（12-03 补的；同一页官方写明：免费档的当天额度按 UTC 自然日算，UTC 0 点清零，不是滚动的 24 小时，额度满时发信服务不替你排队也不重发。所以点击时刻加 24 小时那一刻，额度一定已经清零过一次） | 未做（方案 Frank 12-03「可以，按方案做」） |
| 功能 | 待发送的这一封冻结点下去那一刻的简历、求职信、邮件正文与雇主邮箱；用一个新状态表示，不用旧的 queued。每 5 分钟看一次到点的（要在数据层新开一个定时单元；现成的提醒信那一轮每小时才触发一次，用它会晚最多一小时）：有额度就发，先点的先发；额度还是满的留到下一轮。运维页「投递待发」列得出每一封和预计时刻 | [Azure Architecture Center, Cloud Design Patterns: Queue-Based Load Leveling](../cloud/azure/architecture-center/cloud-design-patterns.md) | 未做（方案 Frank 12-03「可以，按方案做」） |
| 功能 | 临时性的发信失败（网络出错、每秒限速）也不退回草稿：10 分钟后重试，最多 3 次；第 3 次仍失败才退回草稿，并在「我的求职」那一行写明原因 | [Azure Architecture Center, Cloud Design Patterns: Retry](../cloud/azure/architecture-center/cloud-design-patterns.md); [HAX Toolkit, G11: Make clear why the system did what it did](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/when-wrong/1-3-5-make-clear-why-the-system-did-what-it-did.md) | 未做（方案 Frank 12-03「可以，按方案做」） |
| 功能 | 到点时职位已下架、或雇主邮箱已在退信名单里的不发：退回草稿，「我的求职」那一行写明原因 | [HAX Toolkit, G11: Make clear why the system did what it did](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/when-wrong/1-3-5-make-clear-why-the-system-did-what-it-did.md) | 未做（方案 Frank 12-03「可以，按方案做」） |
| 功能 | 用户看得到这一封在排队：开框时全站额度已满，框里一行说明「这一封会在明天这个时间发出」；点完发送，右上提示写明预计发出的时刻；「我的求职」那一行后面跟一枚「待发送」胶囊与预计时刻，发出后变成已投；排队期间可以取消发送，回到草稿 | [Fluent 2, Message Bar: Info; Container-level](../ui-ux/fluent-2/components-react/6-25-message-bar.md); [Fluent 2, Toast: Confirmation toast](../ui-ux/fluent-2/components-react/6-44-toast.md); [Fluent 2, Badge: Badge; Placement](../ui-ux/fluent-2/components-react/6-4-badge.md) | 未做（方案 Frank 12-03「可以，按方案做」） |
| 故事点 | 13 |  |  |
| 验收标准 | 全站当天投递额度已满时，用户点「发送投递」：不报错，这一封变成待发送，预计发出时刻是点击时刻加 24 小时，库里存着点击时的简历、求职信、正文与雇主邮箱；发信服务回「当天额度用完」时结果相同<br>怎么验：先写测试（不发信，模拟额度已满与那个回包）；先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 到了预计时刻且有额度：下一轮把它发出，状态变成已投，发出的内容与点击时冻结的逐字相同；额度仍满的留在队里，两封都到点时先点的先发<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 发信临时失败时这一封不退回草稿，10 分钟后重试；第 3 次仍失败才退回草稿，这一行写着原因<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 到点时职位已下架或雇主邮箱已在退信名单里：不发，退回草稿，这一行写着原因<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 免费用户排了一封之后再点别的岗，照本人当天的上限拦；排队的那一封不记改写额度，发出时才记<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 验收标准 | 用户在桌面与手机（375）、中英文界面上：开框时额度已满看到那一行说明；点发送后右上提示写着预计发出的时刻；「我的求职」那一行跟着「待发送」胶囊；点取消发送回到草稿，能再改再发<br>怎么验：测试号真点一遍，每步截图（连正式库，信发到测试收件箱） | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 验收标准 | 运维页「投递待发」列出每一封待发送的信和预计时刻<br>怎么验：测试号排一封后打开运维页截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |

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

按付费路径的五个阶段分组，组内对付费影响大的在前。状态一列写这一条现在卡在哪：可排批、来源未补（没有来源不许开发）、只记了问题、等 Frank 定。

#### 1 需求确认：今日推荐、提醒信、我的通道

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 298 | 今日推荐不到 10 条，而且全是前两天推过的：新帖轮完了，「推过的不再推」等于没生效 | 主会话 12-03 查 #295 时看到：user 11 今天 7 条，每条在 11-30 到 12-02 都推过（最近一次是 12-01 的 2 条、12-02 的 5 条）；原因没查（候选池按什么条件取、为什么只剩这几条），也没数别的真人是不是一样 | 只记了问题，功能未写（原因没查） |
| 299 | 两位付费会员付费后一封推荐信都没收到：每日推荐取出来是 0 条就不发，而设了每天推荐的会员又被跳过「新职位匹配信」，等于什么都不发 | Frank 12-03「所以老会员 基本没回来点是么」；主会话只读查库：586（11-20 付费）投递 30 封都在 11-20 到 11-22，之后没有任何记录；1475（11-30 付费）只有付费当天的 2 封投递；两人推送都是「每天」，last_daily_at 都是空，推荐记录里没有一条是信发的。586 的目标是拿 PR，档案缺语言和工作年限，推荐直接回空；1475 找工作、不缺档案项，候选也是 0 条（同 #298，原因没查）。发信那一轮里，在「每天」名单里的会员只记抽选行、不发匹配信（留给每日推荐带），每日推荐又因为 0 条跳过。页面访问没有按人记，只能说没有留下动作 | 由 #300 的第 4 条功能回应 |
| 302 | 薪资给得高的岗排不到前面：推荐指数里薪资只占 10 分（找工作：匹配 50、地点 20、新鲜度 20、薪资 10；拿 PR：匹配 40、雇主信号 20、新鲜度 20、薪资 10、地点 10），12-02 #279 加新鲜度时从 25 降到 10 | Frank 12-03「薪职高的要往前排吧」「先加入到 开发日志里」；主会话建议调权重、不按绝对薪资排（按绝对数经理岗霸榜），没动代码 | 等 Frank 看重放 |
| 294 | 每天的发信额度快用完：Resend 免费档每天 100 封，12-03 上午已用八成，满了以后投递信发不出去 | Frank 12-03 转来 Resend 的提醒邮件；主会话查库：到中午约 89 封，每日推荐 51、周报 30、投递 8。#278 修好后以前漏发的人都收到了。全站一天 80 封的闸只数投递信，不数推荐信和周报；新注册的人默认每天推荐，量会继续涨<br>12-03 下午额度用满（Resend 来信 100%），Frank「我觉得我现在扛不住 给所有人发 每日推荐 和 周报」「停掉提醒信」：主会话在 Render 给 pnp-cms 加了两个环境变量 ALERT_QUIET_START=0、ALERT_QUIET_END=24（13:02 保存，13:03 上线，没有改代码），整天都算静默时段，会员匹配信、每日推荐、周报三种一起停，投递信不受影响；要恢复删掉这两个变量。往后怎么发还没定：每天封顶、只发近期活跃的人、或升级付费档 | 已止血：12-03 起提醒信整天停着；往后怎么发见 #300、#311 |
| 280 | 推荐信里的链接有没有人点，看不出来：库里 1784 条推荐信记录，点击是 0，还没核实信里的链接会不会记点击 | 主会话 12-02 查库 | 等 Frank 点头 |
| 259 | 会员的「新职位匹配」信会推本人投过、收藏过的岗：上封信之后上架、下封信之前已被本人收藏或投了的岗，信里照样出现（今日推荐、每日推送信、投完后的「接着投」都已排除投过的） | Frank 12-01「人家投出去 保存的 不会再推荐一遍吧」「加到问题里」；主会话查代码：匹配信的取岗只按上架时间，没看本人投过、收藏过什么 | 功能已写，来源未补；#301 撤掉旧取岗后这条不再存在 |
| 312 | 推荐信、周报、会员匹配信里，公司名和地点挤在一行（「Atlantic Private Protection Service, South Brookfield, NS」），要分两行 | Frank 12-03 看推荐信截图「这个地址和公司名要换行吧」；三种信共用一个职位块，公司与地点用逗号连成一行 | 只记了问题，功能未写 |
| 313 | 薪资上下限一样时写成区间：推荐信里出现「$38–$38/hr」 | 主会话 12-03 渲染推荐信截图时看到（Kitchen Manager 一岗）；信只照登 salary_text，这串是数据层拼的，几岗这样没查 | 只记了问题，功能未写 |
| 281 | 我的通道把一省的通道全列出来，满足条件的和不满足的混在一起，没有先后 | Frank 12-02「今日推荐那部分，还是 我的通道 这些都是推荐的」；主会话当天读代码：分组后照官方分类的先后列 | 等 Frank 点头 |

#### 2 信息搜索：开投递框、传简历、读简历、读帖子

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 274 | 扫描件简历一个字都读不出来，仍让人选「按职位改写」，答完 4 题才报「生成失败」；改走基础简历，雇主要求求职信的岗发送钮是灰的 | Frank 12-02「查一下问题」；主会话查当天真人（1512：传了扫描件，两条路都在答题中途关掉，没投出去），用那份文件在桌面与 375 复现；近 30 天 152 份上传里 2 份这样 | 功能、来源已写，可排批（第 7 批） |
| 293 | 简历正文里没有姓名的人，成稿与求职信写的是系统从邮箱猜的姓名；本人在答题框里答了姓名也不用 | 主会话 12-03 测 #287 投递框时看到：506 号，测试号在答题框填了姓名，成稿和信的署名却是从邮箱猜的那个。读简历把姓名留空，是对的；猜的那个由传简历后的后台填档案写进投递署名（没有逐词核对原文），答题框答的只留在页面上，点发送才存，改写先用了库里的。全库 159 份里 3 份正文没有姓名（88、309、506 号），后果是把写错姓名的简历发给雇主 | 只记了问题，功能未写 |
| 284 | 一份真人简历读错：学历一节里学位与学校错开一行（第二个学位配上了第三个学位的名字，第二个学位的学校成了奖学金那一行），下一家公司的名字成了上一段工作的要点，一条要点从中间断成两条，姓名少了姓，职位名残缺（「… & Research Analyst」只剩「Analyst」）；改写稿与信照错的写，等于写了假学历 | 主会话 12-02 做 #283 的真改写时看到（921 号的简历）；用现在的读取程序重读一遍（不调模型），仍这样错；原因一：这份 PDF 取出的字每个词之间夹着制表符，程序当成分栏，换成空格后姓名与三个职位名读对；学历错行、公司名进要点、要点断开是另外的原因，没查；83 份有读取结果的真人简历里只有这 1 份这样；本人当时投的是基础简历，错的没有发给雇主；答题框会问几处（9 题），没核实会不会问到学历这几处；12-02 #286 换读法后重读这一类排法：591 号的学历、姓名、公司名、职位名都对了；本条自己的测试还没跑 | 功能、来源已写，可排批 |
| 265 | 读简历认「职位」靠自己凑的职位词表，碰到职位词打头的公司名（Baker Hughes）、词表里没有的职位就读反或读空：12-01 粗量 71 位真人里 24 位至少一段工作的职位或雇主读错或读空（275 段里 48 段） | Frank 12-01「这种小问题是不是多了去了」「分两步走」：#261 先按职位词收尾止血，改用 NOC 官方职位名索引另做 | 只记了问题，功能未写 |
| 256 | 上传的文件里带求职信没认出来：PDF 第 1 页是用户自己写给第一家的求职信，第 2 页才是简历，两页都被当成简历读；两封信都照抄了那一封，没有用站上的列表格式，第二封只换了公司名；信里他原话的一句态度句被标成「没有依据」 | 主会话 11-30 查当天付费用户的两份投递（2667、2668）；Frank 11-30「怎么这么多问题」「先加到问题吧」 | 只记了问题，功能未写 |
| 290 | 原件的一段工作只写「Current」、没有起始时间的，改写稿不写在职；职位名原件没写的那一段，成稿里职位名是空的，答题框也不问 | 主会话 12-03 测 #287 投递框时看到：17 号第一段原件就一行单位名加「Current」；日期规整那一步把「Current」收成空，和没写日期分不开，线上代码同样 | 只记了问题，功能未写 |
| 292 | 成稿抬头的本人声明：原件把一句话折成两行时，抬头只剩后半句（「relocate.」）；整行是地址加声明的，街道地址也进了抬头 | 主会话 12-03 测 #287 投递框时看到；全库 159 份里 3 份（506、668、1122 号）；取声明是逐行切的，#287 没动这一段，之前就有 | 只记了问题，功能未写 |
| 255 | 帖子短的时候要求读错：仓库工的帖子只读出 4 条设备名（手推车、叉车等），唯一的职责「装卸、搬运货物」没算进去，用户的经历正好对得上这一条，匹配分给了 0（与 #195 相近：那一条是装备、证件被列成技能） | 主会话 11-30 查当天付费用户的两份投递（2667、2668）；Frank 11-30「怎么这么多问题」「先加到问题吧」 | 只记了问题，功能未写 |
| 187 | 有些帖子没有整理版，用户改写时用的是原帖 | Frank 11-29「如果某个职位没整理，是不是可以先整理」 | 等 Frank 定（建议不加） |
| 194 | 经验完全不匹配的人被引去改写，花掉一个额度，得到一封硬凑的信 | Frank 11-29「这种经验完全不匹配的怎么弄」「我觉得这种不应该让用户来改写」「在点击改写之前就拦截」「完全不相关是不是 改写也不让改写」；主会话 12-02 用现在的数据重放：11-23 起真人投递有分可查的 68 笔里，6 笔除学历外一条都没对上（5 笔改写过）；其中 2 笔是同一个岗、要求清单全是安全鞋、手套这类装备（#195），2 笔的清单只有两条证书类要求，2 笔是真不相干；真不相干的一笔（投递 2717）本人 12-02 点到了付款页，没付成；12-03 又一例（投递 2786）：焊工投鱼厂工人，匹配分 0，免费额度早已用完，10:14 点了「按职位改写」看到的是预览，信里给帖子的 6 条职责各配了一句工地经历（「拆龙虾肉」配的是「绑钢筋」），成稿把焊接工艺从技能栏拿掉、却留着「目标职位」一节（三个焊工职位）；本人没发起结账 | 等 Frank 定拦不拦 |
| 316 | 原件里单独成节的经历说明（「Relevant production experience」下三条，各说一类生产规模与年数）被读成三段工作：没有起止时间，单位一格填的是规模描述；成稿里在真实的那一段工作后面多出三段不带日期的「工作」（投递 2778，没发出） | 主会话 12-03 核当天三份真人改写稿时看到（Frank「改写质量怎么样」） | 12-03 新记，没排 |
| 317 | 原件一条内容折成两行时，成稿把后半行当成另一条：一句工作许可说明的最后两个词单独成了一条（投递 2778）；与 #292 同一类，都是按行切 | 主会话 12-03 核当天三份真人改写稿时看到（Frank「改写质量怎么样」） | 12-03 新记，没排 |

#### 3 评估备选方案：改写稿、求职信、匹配分、对照屏

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 314 | 求职信写得不如本人自己写：同一封信（投递 2793）① 第一句挑了「写个人知识库」，十年工作里最硬的事（大数据平台日处理 10 亿条、上云省 35% 成本）一句没提；「work as full stack developer」少了冠词；② 要求列表 9 行里 Android、iOS 配网页项目、Jira 配等保评估，对不上还硬写一行，懂行的人一眼看穿，比不写更伤；③ 学历、年限两行把简历上的经历原样再抄一遍（年限那行列了四段工作）；④ 一句没提这家公司，换个公司名就能投下一家；⑤ 九行全用同一个句式，读起来像表格不像信 | Frank 12-03 看投递 2793 的对照屏「现在这种东西如果我 自己写 都比你写的好 cover letter」；主会话对照知识库 alis 求职信纲要：中间段「Focus on highlights and leave the facts for your resumé」、篇幅「brief and use simple, direct language」；逐条列要求的形是 Frank 11-28 定的（「求职信要不就一项一项列雇主要求」），这里记的是列表里的内容，不是列表这种形；与 #296（执照配职位板）、#310 同一封信。待 Frank 定的一件：保留逐条列要求只修内容（对不上的不写、学历年限不重抄、开头挑最硬的事、加一句为什么投这家），还是照 alis 纲要改成两三段亮点（要推翻 11-28 的形，对照屏序号对应跟着改）；Frank 12-03「先记录问题吧」，没定 | 等 Frank 定：保留逐条列要求只修内容，还是改成两三段亮点 |
| 310 | 改写后匹配分反而掉了：user 11 投 BetterPro 的 software developer（职位 109418207，投递 2793），改写前 67、改写后 61。「改写前」按基础简历的匹配档位算，「改写后」凡信里有一行回应的，改按核对逐行判的档位算，两种判法宽严不同，所以改写只会往下掉、不会往上涨 | Frank 12-03 截图「这个分怎么低了」「先记录日志」「先不要开发」；主会话只读查库：9 组里 Android、iOS、Jira 三组信里那行被判对不上（Android、iOS 那行写的是网页项目，Jira 那行写的是等保评估，都和要求不沾，像是硬凑出来的行）；Machine Learning 那行被判「部分」得半分；用 67 与 61 反推，基础简历那组应是满分，改写后少的正是这半分（推算，基础简历的逐条档位没取出来核）；存下的要求表里 JavaScript 一行对到 React.js 那句、React.js 一行对到 TypeScript 那句，信里编号与要求是否错位还没查。与 #208（同一简历同一岗分数不一样）相关，原因不同 | Frank 12-03「先不要开发」 |
| 296 | 求职信的要求列表里，「Valid driver's license」那一条（6 号）配的是「做了一个全国的日更职位板」，答非所问；证书、执照类要求排在列表最后 | Frank 12-03 截图「我觉得这个，加拿大的招聘 还是 先看 证书比较多吧」；求职信与改写归另一个会话（Frank 12-02），本会话只记 | 只记了问题，功能未写 |
| 254 | 改写后简历的技能一格改得随意：加了原简历没有的词（两份都多出 Pallet jack operation，第一封信里还有一句会开托盘车），删了有用的（可全职排班、安全整理与团队协作），第一份两组技能之间少了换行连成一行 | 主会话 11-30 查当天付费用户的两份投递（2667、2668）；Frank 11-30「怎么这么多问题」「先加到问题吧」；Frank 11-30 定「岗位无关的也别删掉了。毕竟是用户自己填的信息，给删了 不对」；主会话 12-01 再查：投递 2681 的技能栏删了原件里的 PRO-E 2.0（一种 CAD 软件），而帖子要 CAD；Pallet jack 在原件、答题、帖子里都没有，信里那句被标待核对后本人选了保留，技能栏那一项没被标出来；主会话 12-02 测 #286 时又见：591 号简历的成稿没有原件「Design & GIS Tools」那一组里的 AutoCAD、SketchUp、Rhino 等，而帖子点名要 AutoCAD 与 SketchUp；改读法之前的投递 2746 也一样；很可能是归纳时组名里有不认识的词就把整组连技能一起扔掉（没拿模型回包证实）<br>12-03 又见：591 号有 5 项软件在改写稿里一处都没有，17 号少 4 项 | 功能已写，来源未补（现在写的是 Frank 11-30 的原话） |
| 208 | 同一份简历对同一个岗，分数不一样 | 交接 11-29：加一句无关的话，分数 31 变 38；另一版提示词下 1/10 变 5/10<br>12-03 又见：591 号同一个岗，对照屏改写后 30（改写前 40），前一天同一份是 50 | 功能、来源已写，可排批（第 7 批） |
| 209 | 11-29 列出的十条算分问题，一条都没修 | Frank 11-29「定稿，转给它」；清单在「求职信弱项标记与修改」会话里 | 功能已写，来源未补（十条还没拆成行） |
| 272 | 摘要只是把下面要点的原句串起来，三句又长又和要点重复 | 主会话 12-01（投递 2667，11-30 付费用户）；12-01 晚量：11-24 起真人改写稿 42 份摘要，19 份至少一句八成五以上的词出自要点，2 份两句以上，但词形一变（move / moves）就量不出，2667 那份本身没被量到，程序判不准 | 功能、来源已写，可排批 |
| 285 | 信里有一句从逗号开始（「, I used ArcGIS …」），前半句没了 | 主会话 12-02 做 #283 的真改写时看到，线上代码写的信；原因没查，猜是删公司名或删前一句时切断的 | 功能已写，来源未补 |
| 291 | 对照屏上有序号 8（一张证书），求职信里却没有这一条，其余九条都在 | 主会话 12-03 测 #287 投递框时看到：原件把证书列在教育一节，这次读进学历，摘要里写了这张证书，信里没写；同一天上一次读进证书栏时信里有这条。同一天 506 号也有一处：信里把 8、9、10 号的要求并成一行，只标了 9 和 10。原因没查 | 只记了问题，功能未写 |
| 219 | 求职信列表的序号跳过了 3 | 主会话看 Frank 11-29 的截图；查库（投递 2613）：3 号是证书 MCTS，当天早些时候定的是证书不写行 | 等 Frank 定 |
| 264 | 信里单独一段写本人的雇主专属工签（employer-specific work permit），对新雇主等于要换签证，写进信可能减分；要不要提醒用户是产品取舍 | 同上（投递 2681） | 只记了问题，功能未写 |
| 288 | 答题框必答的「现居地」，本人答了却没写进改写后简历的页头 | 主会话 12-02 测 #286 时看到：591 号简历原件没写现居地，测试号答「Toronto, ON」，成稿页头只有邮箱和电话；那一格现在只用在投递资料里（代码里看到的，没逐处核） | 功能、来源已写，可排批（来源动手前再核一次） |
| 212 | Objective 那一节读起来还是个人简介的写法 | 「补充信息与简历排版功能」会话的交接，11-29 | 等 Frank 定 |
| 307 | 新用户 1569 用掉免费改写后，在对照屏点「修改」两次都没反应（记成无反应点击），那封没发就走了 | 同上，主会话只读查库：05:52 改写完成，05:54 两次无反应点击，标签是「修改」；哪一颗「修改」、是真没反应还是判错了，都还没复现。12-03 再查：无反应点击要点完 1.5 秒内页面一处都没变、也没有任何请求才记，误判的可能小；1569 是英文界面，还没点「发送」，所以是对照屏简历栏或求职信栏卡头的「Edit」；简历栏那颗在改写稿数据还没取到时直接返回、不出任何提示（components/apply/review 的 openCv），是最可疑的一处，什么情况下取不到还没查；库里这份草稿的改写稿和信都在。本地服务没开，没复现 | 只记了问题，功能未写（还没复现） |
| 309 | 对照屏三颗「修改」开出两种东西：修改求职信、修改邮件正文是右侧栏，修改简历却是可拖的窗口弹框，同一屏里形态不统一 | Frank 12-03 截图「这个修改简历不应该是 sidebar 吗 怎么变成 弹框了」「那不统一 不是问题吗」「改成右侧栏」；主会话读代码：11-26（#26）把修改简历从侧栏改成窗口形，理由是 Fluent 2 Drawer 页「更长的流程用更专注的界面」；Frank 12-03 说「先不要开发」，没动代码 | 功能、来源已写；Frank 12-03「先不要开发」 |
| 210 | 对照屏上看不出哪些能点、怎么补充经历、颜色是什么意思，预览的字也小 | Frank 11-29 四问：哪些能点、补充经历怎么填、预览字太小、颜色符号看不懂；同晚再截「补充经历」侧栏问「这个怎么补充经历」（他对着话筒说的就是这句，被当成要补的内容，报「请说明是哪一条要求的经历」） | 等 Frank 定 |
| 234 | 「补充经历」不知道怎么用：文本框是空的，系统猜不出是哪条要求就报错；用户习惯的是像用 ChatGPT 那样说一句就改 | Frank 11-29 截图「这个怎么补充经历」「现在用户补充经历 方便吗」「但是现在改东西 大家都习惯用 gpt 沟通然后生成啊」「补充经历 这部分做完善」「这个不能一次性修完吗」 | 功能已写，来源未补（新界面，要先出效果图） |
| 207 | 旧草稿点替换失败，只说「生成失败」 | 「求职信弱项标记与修改」会话的交接，11-29 | 功能、来源已写，可排批（第 7 批） |
| 211 | 补充信息的第二批还没做 | 11-29 功能清单第 7、8、10、11、12 条 | 功能已写，来源未补 |
| 318 | 改写稿删掉了原件里的事实：证书一节少了一张食品安全证书，技能栏少了「Vital signs monitoring」，投的正是养老院护理岗（投递 2780，已发出） | 主会话 12-03 核当天三份真人改写稿时看到（Frank「改写质量怎么样」） | 12-03 新记，没排 |
| 319 | 求职信的要求列表照抄原件的全大写与标点：学历一行的学位、学校与地名全是大写，逗号前后的空格也照抄，「Worked as PERSONAL SUPPORT WORKER (2025 to 2026)」；列表后面一段又把学历与证书重说一遍（投递 2780，已发出）。另一封的学历一行括号套括号（投递 2778） | 主会话 12-03 核当天三份真人改写稿时看到（Frank「改写质量怎么样」） | 12-03 新记，没排 |

#### 4 购买决定：发送与付费

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 306 | 今天唯一走到付费门的人（1282，档案想做工地主管、在阿省），弹升级框的那一岗是新斯科舍省的鱼厂工人：和他的档案完全不沾，改写预览出来点发送，升级框 5 秒内关掉两次，选「跳过」，那封没发；之后又开了一个工地主管岗，没发就走了 | Frank 12-03「看一下 今天为什么没人付费」；主会话只读查库：10:12 用基础简历投了工地主管（从今日推荐进），10:12 点「下一个职位」第 1 条，10:13 开了一个职位弹框，10:14 在鱼厂工人岗点了改写（锁定态的预览）；这份投递没记入口，「接着投」的 SQL 只取同职业同省，出不了这一岗，从哪里点进去的还没查清 | 只记了问题，功能未写（入口还没查清） |
| 276 | 进了 Stripe 付款页用浏览器后退回来的人，不会被问「没有付款的原因」，原因只在点付款页自己的返回链接时才问 | Frank 12-02「查一下问题」；主会话查当天真人（1504：01:16:54 点去付款，49 秒后回到站内，没有进过账户页，原因表里没有记录；3 小时后同一个人换了一个登录邮箱再注册，传完简历就没再动） | 功能已写，来源未补 |
| 308 | 发信确认框点「修改」开的「修改邮件正文」侧栏有三处毛病：① 侧栏里只有开头和署名，确认框里看得到的筛选题答案、联系方式两段不在里面；② 侧栏开着再点一次「修改」，侧栏不关，而且把没存的改动冲回原样；③ 点侧栏的「取消」「保存」，先关掉的是后面的确认框 | Frank 12-03 截图「这个点修改点一次 弹出，内容不全啊。而且点两次修改应该 sidebar 先关啊」「点sidebar 的取消 和 确定 怎么先把 弹框给关了。应该先关 sidebar 啊」；主会话读代码：① 侧栏只改本人写的那段正文，筛选题答案与联系方式是发信时程序接在后面的（reviewconfirm 的 screenBodyOf）；② 「修改」每次都重新填草稿（review/hooks 的 openMail），没有「开着就关」；③ 原因没查到，本地服务没开，没复现；基础简历那条路的确认框没看 | 功能、来源已写，可排批（第 ① 条要先问 Frank） |
| 303 | 发信前的「发送这封邮件?」确认框不能拖动、不能放大缩小：它整封展示要发的邮件，是查看，却用了只给「两三项里选一项」的选择框 | Frank 12-03 截图「这个框也应该可以拖动放大缩小吧」；主会话查：两条路的确认框（components/apply 的 applybaseconfirm、review 的 reviewconfirm）都用 ChoiceModal 加宽版 | 功能、来源已写，可排批 |
| 304 | 筛选题「Do you have experience working in this field?」的答案只写了 2012 到 2015 年的 Java Developer，近几年做的大数据、运维架构一段都没写，看起来像只有十年前的经验 | Frank 12-03 截图「这个写 10 年前的工作经验不合适吧」；主会话只读查 user 11 档案：四段工作里两段（2021 到 2022 运维架构、2015 到 2017 大数据开发）没有职业码，2018 到 2020 大数据架构的码是 21211，只有 2012 到 2015 那段是 2123x；答案只收职业码前四位与本岗（21234）相同的段，所以只剩最老那一段。补码的表（codedWorksOf）现在只用来算月数，答案不用它 | 功能、来源已写，可排批 |

#### 5 购后评价：投完之后的「我的求职」

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 297 | 「我的求职」三张表点行末「⋯」，表只有一两行时，弹出的菜单被表格外框裁掉，外框多出一条竖滚动条，「删除」看不全 | Frank 12-03 截图「这个点删除怎么出来一个滚轮了」；主会话查：菜单是挂在按钮下面的绝对定位，通用表格外框是 overflow: auto | 只记了问题，功能未写 |
| 305 | 每次进「我的投递」，职位一列都会刷一下 | Frank 12-03 截图「每次点过来，为什么这一列会刷一下」；主会话读代码：清单每次进页都重新取，职位名的中文灰字由懒翻表（useLazyTitles）进页后再取，取回来灰字出现、格子变高；只是猜测，还没在页面上复现确认 | 只记了问题，功能未写（还没复现） |

#### 不在付费路径上：测试与流程

| # | 问题 | 提出 | 状态 |
|---|---|---|---|
| 220 | 上线时没跑的测试（11-29 五笔） | 日记规矩第 1 条；Frank 11-29「测了吗」 | 功能已写，来源未补 |
| 236 | 测试没跑的功能也上线了（11-29 四笔共 11 条没跑）；每条测试该怎么测没有来源；推送时没有任何检查会看测试跑没跑 | Frank 11-29 深夜对着「上线」表截图「没跑测试 就能直接上线了吗？这个是不是怎么测试也需要来源吧，并且 push 的时候 是不是要触发检查」；主会话查推送钩子：只跑规范检查、类型检查或构建，不跑测试，也不看日记里的测试状态 | 等 Frank 定先后 |
| 213 | 有 9 条测试在干净的代码上也是红的 | 交接 11-29；主会话在与线上一致的干净目录里跑过，同样红：付费概率 7 条、同类岗 1 条、申请步骤 1 条 | 功能已写，来源未补；与 #289 大半是同一件事 |
| 289 | 全套自动测试里有两个文件是红的：付费概率页的（7 条）和申请步骤卡的（1 条） | 主会话 12-03 跑 #287 的全套测试时看到；没有 #287 改动的 0299d1f7b 上同样红。付费页那个是测试替身没跟上「点了没反应」那张表；步骤卡那个是阿省机会通道第 2 步显示「0–12 个月」，测试认「12 个月」，哪边对没查 | 功能、来源已写，可排批 |
| 258 | 测试只用 Frank 的简历和 IT 岗，真实付费的人是另一种情况（一页简历、两段工作、低技能岗、帖子只有一条职责），这种情况没有固定测试 | Frank 11-30「怎么这么多问题」；主会话对比当天付费用户与测试用例 | 只记了问题，功能未写 |
| 196 | 派出去的任务没有带工作、测试、埋点、来源的表 | Frank 11-29「以后写 prompt 既需要带 source 的工作清单，也需要带 source 的测试清单，还需要 push 的推送清单」「还需要埋点清单吧」 | 等 Frank 定 |

### 功能

功能的编号与它回应的问题相同。故事点是按工作量和不确定性估的相对大小，只用 1、2、3、5、8 这几个数。

| # | 功能 | 故事点 | 来源 | 状态 |
|---|---|---|---|---|
| 302 | 推荐指数里调高薪资的分量（量的是比同职业中位高多少，不按绝对薪资）；权重改多少，先重放真人清单给 Frank 看再定。页面与信同一个分数，一起变 | 3 | [Google, Recommendation Systems, 6.2 Scoring: Choice of scoring function](../ai/recommendation-systems/6-2-scoring.md); [Google, Recommendation Systems, 6.3 Re-Ranking: Score transformation](../ai/recommendation-systems/6-3-re-ranking.md) | 等 Frank 看重放 |
| 280 | 推荐信里的链接记点击，记到那一天那一岗 | 2 | [Google, Machine Learning Glossary, 7. Evaluation Metrics: Precision at k](../ai/recommendation-systems/7-evaluation-metrics.md) | 等 Frank 点头 |
| 259 | 匹配信的取岗按人去掉本人投过（任何状态）、收藏过、点过「不感兴趣」的岗，口径与今日推荐相同 | 1 | 知识库里还没有 | 未做 |
| 281 | 我的通道：满足条件、近期有抽选的排前面；仍全部列出（11-16 定的「全显示」不动） | 3 | [Google, Recommendation Systems, 6.3 Re-Ranking: Score transformation](../ai/recommendation-systems/6-3-re-ranking.md) | 等 Frank 点头 |
| 274 | 上传的文件读不出字时，选择屏不给「按职位改写」，当场给「重新上传」和「在线填写」 | 2 | [HAX Toolkit, G1: Make clear what the system can do](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/initially/1-1-1-make-clear-what-the-system-can-do.md); [WCAG 2.2, Input Assistance: 3.3.1 Error Identification](../ui-ux/wcag-2-2/understandable/input-assistance.md) | 未做 |
| 284 | 词与词之间的制表符当空格；学历按「学位、学校、日期、奖项」成组读，奖项行不当学校；下一段的公司名不进上一段的要点；折行的要点接回；职位名不截短；拿不准的进答题框问本人 | 5 | [alis, Chronological Resumé Outline: Work Entry](../economics-business/alis/look-for-work/3-9-8-chronological-resume-outline.md) | 未做 |
| 187 | 没整理的帖子先整理再改写（建议不加：批量整理修好后，在招没有整理版的已从 243 条降到 77 条） | 3 | 知识库里还没有 | 等 Frank 定 |
| 194 | 完全不匹配的岗开框就拦：改写钮不出、不扣额度；只留「补充经历」和原帖链接；补充后对上了才放开（建议：除学历外一条都没对上） | 5 | [OPM, Assessment Decision Guide, 3.12 Training and Experience (T & E) Evaluations: Minimum proficiency levels](../economics-business/assessment-decision-guide/overview-of-assessment-methods/3-12-training-and-experience-t-e-evaluations.md); [OPM, Assessment Decision Guide, 2.6 Designing a Selection Process: Multiple hurdle approach](../economics-business/assessment-decision-guide/evaluating-and-implementing-assessment-tools/2-6-designing-a-selection-process.md) | 等 Frank 定拦不拦；#195 先做 |
| 254 | 改写后的技能栏一项不删，只把和这个岗位相关的排到前面；原件没分组的不分组、不拆项，原件分了组的保留原来的组与组名；不加原简历没有的项；各组之间换行 | 3 | Frank 11-30 定「岗位无关的也别删掉了。毕竟是用户自己填的信息，给删了 不对」「全留,只调顺序」（推翻 11-27 的「技能栏按本岗归纳、无关的整组去掉」） | 未做 |
| 208 | 同一份材料分数稳定 | 5 | [OPM, Assessment Decision Guide, 2.1 Reliability: Acceptable reliability](../economics-business/assessment-decision-guide/evaluating-and-implementing-assessment-tools/2-1-reliability.md) | 未做 |
| 209 | 算分十条 | 8 | 知识库里还没有 | 未做 |
| 272 | 摘要三到五句，写擅长什么、能给这个岗带来什么，不照抄要点原句 | 2 | [Job Bank, Professional Summary: Short and powerful; What you have to offer](../economics-business/job-bank/job-search/1-5-1-2-professional-summary.md) | 未做 |
| 285 | 程序删字之后检查每一句：不以逗号开头，缺了前半句的整句重接或删掉 | 2 | 知识库里还没有 | 未做 |
| 219 | 证书类要求在对照屏上也占一个序号（建议：屏上留一行占位，不进发出去的信） | 2 | 知识库里还没有 | 等 Frank 定 |
| 288 | 简历没写现居地的，把本人在答题框答的写进改写后简历的页头；原件写了的照原件 | 1 | [alis, Chronological Resumé Outline: Work Entry](../economics-business/alis/look-for-work/3-9-8-chronological-resume-outline.md)（页头该写什么要动手前再核） | 未做 |
| 212 | Objective 标题下的内容照求职目标的写法 | 2 | [Job Bank, Objective: Objective](../economics-business/job-bank/job-search/1-5-2-2-objective.md); [Job Bank, Professional Summary: Professional Summary](../economics-business/job-bank/job-search/1-5-1-2-professional-summary.md) | 等 Frank 定 |
| 309 | 修改简历改走通用 drawer 桶的右侧栏，与修改求职信、修改邮件正文同形；简历内容多，默认宽度开大（Fluent 2 有 small、medium、large、full 四档宽，先用 large），仍能拖宽，640px 及以下铺满；底栏「取消」「保存」右下，主钮最右；改过未存时关前提醒 | 2 | [Microsoft, n.d., Fluent 2 Drawer: Size（原文缓存 references/official-docs/cache/md/fluent2-components-web-react-core-drawer-usage.md 第 121 到 125 行，知识库 6-13-drawer 还没收这一节，开发前先补）](../ui-ux/fluent-2/components-react/6-13-drawer.md); Frank 11-09 定「查看用弹框，修改用右侧栏」 | 未做 |
| 210 | 对照屏四处改动：两栏加页签、胶囊能点、一次只补一条、颜色的意思减少（其中颜色一处已由 #227 定） | 8 | [Fluent 2, Tablist: Tablist](../ui-ux/fluent-2/components-react/6-39-tablist.md); [WCAG 2.2, Distinguishable: 1.4.1 Use of Color](../ui-ux/wcag-2-2/perceivable/distinguishable.md) | 等 Frank 定 |
| 234 | 「补充经历」改成对话式，一次做完整：猜不出是哪条就反问并列出几条让人点；文本框有例句；留着这次说过的话，可以接着说；能接受修改指令（改某一行、缩短、换一段经历来回应）；每次摆出改前改后，点了才换；数字、时长、专有名词只能出自用户的话或简历（下一批；新界面，先核知识库来源、出效果图） | 13 | 知识库里还没有 | 未做 |
| 207 | 旧草稿替换失败时说清原因 | 1 | [HAX Toolkit, G11: Make clear why the system did what it did](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/when-wrong/1-3-5-make-clear-why-the-system-did-what-it-did.md); [Fluent 2, Toast: Confirmation toast](../ui-ux/fluent-2/components-react/6-44-toast.md) | 未做 |
| 211 | 补充信息第二批 | 8 | 知识库里还没有 | 未做 |
| 276 | 从 Stripe 付款页用浏览器后退回到站内的，也问一次「没有付款的原因」；问不问的规矩照旧（选过不再问，跳过当天不再问） | 2 | 知识库里还没有 | 未做 |
| 308 | 修改邮件正文的侧栏：① 程序接上的筛选题答案与联系方式在侧栏里也看得到，写明由答题生成、要改回答题框改（或并进可改的正文，先问 Frank）；② 侧栏开着时再点「修改」就关侧栏，没存的改动关前提醒；③ 侧栏里的「取消」「保存」只关侧栏，确认框留着。基础简历那条路同查同改 | 3 | [Fluent 2, Drawer: Dismiss（closed again by interacting with the same button）](../ui-ux/fluent-2/components-react/6-13-drawer.md) | 未做 |
| 303 | 发信前的邮件确认框改走通用 modal 桶的窗口形：标题栏可拖、拉边改大小、记住尺寸，手机全屏；基础简历与改写稿两条路的确认框都改，底栏「取消」「发送」仍在右下 | 2 | [Fluent 2, Dialog](../ui-ux/fluent-2/components-react/6-11-dialog.md)（窗口形是 Frank 10-09 定、11-17 分三种时定「查看与填写走窗口形」） | 未做 |
| 304 | 「做过这一行没有」的答案：同一行按职业码前三位认（与 #252 算月数同一口径），各段职业码空着的按读简历时存下的「职位名 → 职业码」表补上，从最近的一段写起，年限是写进去的几段合起来 | 3 | [alis, Chronological Resumé Outline: Work Entry（most recent first）](../economics-business/alis/look-for-work/3-9-8-chronological-resume-outline.md); [Job Bank, 1.5.1.3 Work Experience: Most relevant work experiences](../economics-business/job-bank/job-search/1-5-1-3-work-experience.md) | 未做 |
| 220 | 把上线时没跑的测试补完（真改写要花模型钱，当天用量已过上限） | 3 | 知识库里还没有 | 未做 |
| 236 | 每条测试写明测法的来源（SWEBOK 第 5 章 Software Testing，知识库里只有骨架，先把第 1、2 层定义补满）；推送时的检查并进 #215 一起做 | 3 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md) | 等 Frank 定先后 |
| 213 | 这三个测试文件恢复全绿 | 3 | 知识库里还没有 | 未做 |
| 289 | 付费页的测试补上那张表；步骤卡先对官方原文定哪边对，再改代码或改测试 | 1 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未做 |
| 196 | 派工一张表：做什么、测试、埋点、来源；逻辑改动先写会失败的测试（是否写进 CLAUDE.md） | 1 | [SWEBOK, Practical Considerations: Requirements Tracing](../programming/swebok/software-requirements/7-practical-considerations.md); [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 等 Frank 定 |

### 验收标准

验收标准的编号以功能的编号开头。

| # | 验收标准 | 来源 | 状态 |
|---|---|---|---|
| 302.1 | 调薪资分量之前，Frank 已看过几位真人改前改后的今日推荐清单并点头<br>怎么验：线上库只读重放，每日推荐档的真人里挑几位，权重改前改后的清单并排 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 302.2 | 两个岗别的都一样时，比同职业中位高得多的排在前面；匹配差很多的岗不会只因为薪资高就排到前面<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 280.1 | 用户点推荐信里的一个岗之后，库里那一天那一岗记下点击时刻<br>怎么验：测试号收一封信，点一个岗，查库 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 259.1 | 用户收藏过、投过、点过「不感兴趣」的岗，即使是上封信之后才上架的，也不出现在下一封匹配信里<br>怎么验：先写测试：测试号收藏一岗、投一岗、点一岗「不感兴趣」，跑一轮匹配信，三岗都不在候选里；先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 281.1 | 用户打开「我的通道」里既有满足也有不满足条件的省：满足条件的通道排在前面，总条数与改前相同<br>怎么验：测试号看一个这样的省 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 274.1 | 用户上传一份读不出字的扫描件后，选择屏上没有「按职位改写」，有「重新上传」和「在线填写」，两颗钮点了都能用<br>怎么验：用那份扫描件在桌面与 375、中英文各走一遍，两颗钮各真点一次 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 284.1 | 照这种排法写的简历（词与词之间是制表符、学历带奖项行、要点折行）读出来：学位、学校、日期、奖项各归各格，奖项行不当学校，下一段的公司名不进上一段的要点，折行的要点接成一条，职位名不截短；库里其他真人简历读出的结果没有被改坏<br>怎么验：照这份简历的写法（姓名、学校、公司换成虚构的）先写测试；全库真人简历改前改后逐份比 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 187.1 | （如果要做）用户对没有整理版的帖子点改写时，先出整理版，再改写 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 194.1 | 用户对完全不匹配的岗打开投递框：框里没有改写钮，改写额度数不变<br>怎么验：用前台岗和那份大数据简历开框 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 194.2 | 用户在「补充经历」里补一句真做过的、对得上要求的经历之后，改写钮出现 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 194.3 | 开框就拦的规则在库里的真实投递上重放：被拦下的笔数与问题一行记的数对得上；#195 上线后再放一次，记下还剩几笔<br>怎么验：在库上重放（12-02 重做过一次） | [SWEBOK, Test Techniques: 3.5 Usage-Based Techniques](../programming/swebok/software-testing/3-test-techniques.md) | 未完成 |
| 254.1 | 动手之前先有数：近两周的改写稿里，技能栏比原简历少了项的有多少份、多出原简历没有的项的有多少份，两个数记在这一行 | [SWEBOK, Test-Related Measures: 4.1.2 Fault Types, Classification and Statistics](../programming/swebok/software-testing/4-test-related-measures.md) | 未完成 |
| 254.2 | 动手之前先查清：付费用户那两份里多出的 Pallet jack operation 是模型写的还是本人改的（留档是空的，见 #257），结论记在这一行，再定修哪一头 | [SWEBOK, Test-Related Measures: 4.1.2 Fault Types, Classification and Statistics](../programming/swebok/software-testing/4-test-related-measures.md) | 未完成 |
| 254.3 | 原简历四条没分组的技能，改写后还是四条、一字不少、不分组；原简历分了组的长清单，改写后各组各项都在，只是顺序变了；原简历没有的项不出现在改写稿里<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 254.4 | 用户按仓库工岗改写一页的简历、按非软件岗改写 Frank 的简历：改写稿的技能栏逐项对原件，一项不少、没有多出的；PDF 里各组各占一行<br>怎么验：各真改写一次（仓库工岗用一页简历的测试副本） | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 208.1 | 同一份简历对同一个岗连算 5 次，分数稳定（容许相差多少还没定，先量再定）<br>怎么验：连算 5 次，记下波动 | [OPM, Assessment Decision Guide, 2.1 Reliability: Acceptable reliability](../economics-business/assessment-decision-guide/evaluating-and-implementing-assessment-tools/2-1-reliability.md) | 未完成 |
| 209.1 | 算分十条拆成十行功能之后，每行各配一条验收标准（现在还没拆） | [SWEBOK, Requirements Analysis: Atomic; Testable](../programming/swebok/software-requirements/3-requirements-analysis.md) | 未完成 |
| 272.1 | 用户按仓库工岗改写后，摘要有三到五句，没有和要点一字不差的句子<br>怎么验：用仓库工简历的测试副本真改写一次 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 285.1 | 程序删字之后，求职信里没有以逗号开头的句子，也没有缺了前半句的句子<br>怎么验：用那封信的原稿重放程序那几步，找到切断的一步；改后再放一遍 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 219.1 | 用户在对照屏上看到的要求序号从 1 到 10 连续，证书类要求也占一个序号 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 288.1 | 原简历没写现居地、本人在答题框答了的，改写后简历的页头有现居地；原简历写了的，页头照原件不变<br>怎么验：先写测试；新测试号走一遍看页头 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 212.1 | （等 Frank 定了 Objective 的写法之后再写） | 知识库里还没有 | 未完成 |
| 309.1 | 用户在对照屏依次点简历、求职信、邮件正文的「修改」：三处都从右边拉出侧栏，简历那一栏默认比另两个宽、能拖宽；改一处点「保存」，简历栏刷新成改后的；点「取消」或再点「修改」只关侧栏<br>怎么验：三颗钮逐个真点，桌面与 375、中英文截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 210.1 | 对照屏四处改动的效果图里，每个元素都写明它在 Fluent 2 的哪一页 | 知识库里还没有 | 未完成 |
| 234.1 | 用户在「补充经历」里说一句对不上任何要求的话：不报错，反问是哪一条并列出几条，点一条后继续 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.2 | 用户说「第 3 行短一点」「把 Java 换成我做网站的经历」：摆出改前改后，点了才换 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.3 | 用户说「把我写得厉害点」：只改措辞，改后不出现简历和这句话里没有的数字、时长、专有名词 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.4 | 用户连着说三句：前面说过的话还在，能接着改 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 234.5 | 用户在桌面与手机（375）、中英文四种屏上都能走完「补充经历」；按住说话照旧能用<br>怎么验：四种屏每步截图 | [SWEBOK, Test Levels: 2.2.11 Configuration Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 207.1 | 用户用旧草稿点替换而替换失败时，提示里写明失败的原因<br>怎么验：用旧草稿点替换 | [HAX Toolkit, G11: Make clear why the system did what it did](../ui-ux/hax-toolkit/guidelines-for-human-ai-interaction/when-wrong/1-3-5-make-clear-why-the-system-did-what-it-did.md) | 未完成 |
| 211.1 | 补充信息第二批各条拆成行之后，每行各配一条验收标准（现在还没拆） | [SWEBOK, Requirements Analysis: Atomic; Testable](../programming/swebok/software-requirements/3-requirements-analysis.md) | 未完成 |
| 276.1 | 用户进了 Stripe 付款页后用浏览器后退回到站内：弹出「没有付款的原因」那一题，选一项后库里有一行；再来一次不再问<br>怎么验：测试号走一遍 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 308.1 | 用户在邮件确认框点「修改」：侧栏里看得到确认框里的全部内容；再点「修改」侧栏关，改过未存时先提醒；侧栏点「取消」或「保存」后确认框还在，内容是存过的；基础简历与改写稿两条路都一样<br>怎么验：两条路各开确认框真点一遍，桌面与 375、中英文截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 303.1 | 用户面对发信前的确认框：能拖动、能拉边改大小，关了再开记得尺寸；手机上全屏；焦点照旧，「发送」「取消」「修改」都点得动；基础简历与改写稿两条路都一样<br>怎么验：两条路各开一次，三颗钮都真点一遍，桌面与 375、中英文截图 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 304.1 | 一个人有四段工作（最近的两段没有职业码、一段的码在同一大类的小类、最老的一段码完全相同），投 21234 的岗：「做过这一行没有」的答案从最近的一段写起，包括同一大类的各段，年限是这几段合起来；一段都对不上时照旧留空<br>怎么验：先写测试，先红后绿 | [SWEBOK, Requirements Specification: Test Driven Development (TDD)](../programming/swebok/software-requirements/4-requirements-specification.md) | 未完成 |
| 304.2 | 有工作经历的真人各取一遍这一题的答案，改前改后并排看过；改前只写了五年以前的经历、改后写进近几年经历的人数记在这一行<br>怎么验：线上库只读 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 220.1 | （#199）用户在线上用真麦克风按住说话：点一下开始、再点一下就停，不会一直红着停不下来<br>怎么验：在线上对着真麦克风说一句 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.2 | （#200）用户走一遍「补充经历」之后，库里有 say-open、say-gen、say-apply 三个埋点 | [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 220.3 | （#201）用户改写后的求职信里，学历行不重复列培训名<br>怎么验：真改写一次 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.4 | （#203）有多年相关经历的人改写后，PDF 里工作经历排在教育前面<br>怎么验：投递 2608 真改写一次，看 PDF 里各节的先后 | [Job Bank, Traditional Template: 1.5.1 Traditional Template](../economics-business/job-bank/job-search/1-5-1-traditional-template.md) | 未完成 |
| 220.5 | （#218）改写跑完的那一刻，求职信那一栏只画一遍<br>怎么验：真改写一次 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.6 | （#222）在读云专业的人改写后，技能栏里有 Cloud 那一行<br>怎么验：真改写一次 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.7 | （#225）用户按那个用户支持岗改写后，Projects 里有 Offer2PR<br>怎么验：真改写一次 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.8 | （#223）用户把改写到一半的岗再打开：直接进改写屏并从缺的那一步接着跑；手机（375）与英文界面也一样<br>怎么验：真的改写到一半再开 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.9 | （#221）文件版本变了之后重画对照屏，各块只变一次 | [Fluent 2, Skeleton: Staggered loading](../ui-ux/fluent-2/components-react/6-34-skeleton.md) | 未完成 |
| 220.10 | （#221）用户真改写一轮，从进度框到对照屏只变一次 | [Fluent 2, Skeleton: Staggered loading](../ui-ux/fluent-2/components-react/6-34-skeleton.md) | 未完成 |
| 220.11 | （#227）用户在手机（375）英文界面真改写一轮：对照屏各条要求同一种样式；「补充经历」侧栏里每一枚胶囊都点得动<br>怎么验：375 英文真改写一轮，胶囊逐个点 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 220.12 | （6aa290ed5 这一批）#244 核对还没完时重开，求职信栏不出「预览失败」；#242 手机（375）上确认框一出来就是全文，高度不再变；#246 求职信 PDF 的列表行折行后与第一行的字对齐<br>怎么验：在浏览器里各看一遍。#244 要真改写到一半才造得出；#242 桌面英文已验（确认框一出来就是全文，4 秒内高度不变）；#246 手上的改写稿是整段写的，没有列表，要另找一份 | [SWEBOK, Test Levels: 2.2.11 Configuration Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Test Levels: 2.1.4 Acceptance Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 220.13 | （6aa290ed5 这一批：#238、#233、#245、#240、#239、#235）真改写出的成稿里：列表去了主语、3 号并成一行、每条要求都有行、学历只写一段、技能栏有 Cloud 与 AI、结尾没有 ask for<br>结果：11-30 凌晨在 Go Auto 那个岗真改写过一次，以上各项都成立 | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 完成 |
| 220.14 | （#235）用户按那个用户支持岗改写后，技能栏里有 Cloud 与 AI<br>怎么验：在用户支持岗上真改写一次（Go Auto 岗已验，用户支持岗没跑） | [SWEBOK, Test Levels: 2.1.3 System Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Testing Fundamentals: 1.2.15 Offline vs. Online Testing](../programming/swebok/software-testing/1-software-testing-fundamentals.md) | 未完成 |
| 236.1 | 日记里每条验收标准的来源一格都指到知识库的测试页，没有「知识库里还没有」 | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md); [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Release Management and Delivery: 6.2 Software Release Management](../programming/swebok/software-configuration-management/6-software-release-management-and-delivery.md) | 未完成 |
| 236.2 | 提交说明带着没验完的编号去推送时，推送被拦（同 215.1） | [SWEBOK, Test Process: 5.1.8 Test Completion](../programming/swebok/software-testing/5-test-process.md); [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md); [SWEBOK, Software Release Management and Delivery: 6.2 Software Release Management](../programming/swebok/software-configuration-management/6-software-release-management-and-delivery.md) | 未完成 |
| 213.1 | 那三个测试文件全绿；改了期望的，每条写明为什么改 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 289.1 | 全套自动测试全绿 | [SWEBOK, Test Levels: 2.2.5 Regression Testing](../programming/swebok/software-testing/2-test-levels.md) | 未完成 |
| 196.1 | 下一个派出去的任务带着这张表 | [SWEBOK, Practical Considerations: Requirements Tracing](../programming/swebok/software-requirements/7-practical-considerations.md) | 未完成 |

## 分批

每一批是一次上线，至少 8 个故事点，不到 8 点不准提交，严重的线上缺陷除外（Frank 12-02）；按排队的先后装，装到 8 点就收。等 Frank 定的、来源还没补齐的新界面和新规则不排进来。上过线的批次记在当天页面的「上线」表里，这里只列还没上的。

| 批 | 功能 | 故事点 |
|---|---|---|
| 9 | #311（投递信排队）。Frank 12-03「下一批做」；功能与验收标准 12-03 写进「正在处理」，方案 Frank 12-03「可以，按方案做」，同日开工 | 13 |
| 10 | #300、#301（提醒信改每周、与今日推荐同一份）。原先拟的是与 #311 并成一批，#311 估出 13 点后拆开；先后是主会话拟的，Frank 还没点头 | 13 |
| 7 | #274、#280、#207、#208（#280 还在等 Frank 点头） | 10 |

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

## 按天记录

| 日期 | 记录 |
|---|---|
| [2026-12-03](2026-12-03.md) | #315、#214、#278、#283、#287、#295 |
| [2026-12-02](2026-12-02.md) | #279、#282、#286、#195、#205、#273、#275、#277、#263、#266、#267、#268、#269、#270、#271 |
| [2026-12-01](2026-12-01.md) | #229、#253、#257、#260、#237、#261 |
| [2026-11-30](2026-11-30.md) | #215、#248、#249、#206、#251、#252、#250、#228 |
| [2026-11-29](2026-11-29.md) | #197 到 #204、#216 到 #218、#221 到 #225、#227、#230 到 #233、#235、#238 到 #247 |
