---
title: "Primer: Timeline"
description: "Primer (GitHub design system), Timeline component: 4 terms."
ms.date: 2026-12-18
---

# Primer: Timeline

> 补这一页的原因：Fluent 2 没有时间轴组件，List 页也没有按日期分组的写法；Azure Monitor 活动日志文档（Activity log）没写排序、没有按日期分组、没有时间轴（2026-12-18 核过）。审阅页稿件列表改成竖的时间轴时取这里做标准（Frank 12-18「按时间线列…有一个明显的数字的时间轴」）。

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **Timeline**<br>时间轴 | "display items on a vertical Timeline, connected by Timeline elements." | 把条目排在**一条竖的时间轴**上，用时间轴元素连起来。 | [GitHub, n.d.-a, "Timeline"](https://primer.style/product/components/timeline/) |
| **Order**<br>顺序 | "should follow a chronological or logical order." | 条目**按时间先后或逻辑顺序**排。 | [GitHub, n.d.-b, "Presentation › Cognition"](https://primer.style/product/components/timeline/accessibility) |
| **Connecting lines**<br>连线 | "they are decorative and not required to understand the structure." | 竖线**只是装饰**，看懂结构不靠它（所以低对比度也可以）。 | [GitHub, n.d.-b, "Presentation › Vision"](https://primer.style/product/components/timeline/accessibility) |
| **List semantics**<br>列表语义 | 打开列表语义后，Timeline 渲染成 `ol role="list"`，每条是 `li`；列表用 `aria-labelledby` 或 `aria-label` 起名。条目文字对比度 4.5:1。 | 同左。 | [GitHub, n.d.-b, "Engineering for AT Compatibility › Screen reader"](https://primer.style/product/components/timeline/accessibility) |

没写的：什么时候用时间轴、什么时候用列表；新的在上还是旧的在上；条目怎么分组。

## References

GitHub. (n.d.-a). *Timeline*. Primer. Retrieved December 18, 2026, from <https://primer.style/product/components/timeline/>

GitHub. (n.d.-b). *Timeline: Accessibility*. Primer. Retrieved December 18, 2026, from <https://primer.style/product/components/timeline/accessibility>
