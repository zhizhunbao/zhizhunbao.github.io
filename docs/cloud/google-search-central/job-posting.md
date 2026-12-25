---
title: "Job posting structured data"
description: "Google Search Central, Job posting structured data: 4 terms."
ms.date: 2026-12-07
---

# Job posting structured data

Sources: [Google Search Central documentation](https://developers.google.com/search/docs), Appearance > Structured data > Job posting ([Job posting (JobPosting) structured data](https://developers.google.com/search/docs/appearance/structured-data/job-posting)).

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **hiringOrganization**<br>招聘单位 | "The organization offering the job position. This must be **the name of the company (for example, \"Starbucks, Inc\"), and not the specific location that is hiring (for example, \"Starbucks on Main Street\")**. ... If the organization is **hiring anonymously** (for example, a staffing agency on behalf of an anonymous employer or an employer directly on your platform), use the **confidential** value for the hiringOrganization.name field." | 提供这个职位的单位。这里必须写**公司的名字（例如「Starbucks, Inc」），而不是正在招人的具体门店（例如「Main Street 上的 Starbucks」）**。……单位**匿名招聘**时（例如中介替不具名的雇主招，或雇主直接在你的平台上发），hiringOrganization.name 填 **confidential**。 | [Google, n.d., "Job posting (JobPosting) structured data", Structured data type definitions](https://developers.google.com/search/docs/appearance/structured-data/job-posting#:~:text=This%20must%20be%20the%20name%20of%20the%20company) |
| **jobLocation**<br>工作地点 | "**The physical location(s) of the business where the employee will report to work** (such as an office or worksite), not the location where the job was posted." | **员工去上班的那个营业场所的实际地点**（例如办公室或工地），不是职位发布的地点。 | [Google, n.d., "Job posting (JobPosting) structured data", Structured data type definitions](https://developers.google.com/search/docs/appearance/structured-data/job-posting#:~:text=The%20physical%20location) |
| **jobLocation.address**<br>工作地点的地址 | "**Include as many properties as possible.** The more properties you provide, **the higher quality the job posting is to our users**. ... `"@type": "PostalAddress", "streetAddress": "555 Clancy St", "addressLocality": "Detroit", "addressRegion": "MI", "postalCode": "48201",`" | **尽可能多地填写属性**。你提供的属性越多，**这条职位信息对我们的用户来说质量就越高**。……`"@type": "PostalAddress", "streetAddress": "555 Clancy St", "addressLocality": "Detroit", "addressRegion": "MI", "postalCode": "48201",` | [Google, n.d., "Job posting (JobPosting) structured data", Structured data type definitions, jobLocation](https://developers.google.com/search/docs/appearance/structured-data/job-posting#:~:text=Include%20as%20many%20properties%20as%20possible) |
| **baseSalary**<br>基本薪资 | "The actual base salary for the job, as provided by the employer (not an estimate). ... **To specify a salary range, define a minValue and a maxValue, rather than a single value.**" | 雇主给出的这份工作的实际基本薪资（不是估算）。……**要写薪资区间，就给出 minValue 和 maxValue，而不是单独一个 value。** | [Google, n.d., "Job posting (JobPosting) structured data", Structured data type definitions](https://developers.google.com/search/docs/appearance/structured-data/job-posting#:~:text=To%20specify%20a%20salary%20range) |

## References

Google. (n.d.). *Job posting (JobPosting) structured data*. Google Search Central. Retrieved December 7, 2026, from <https://developers.google.com/search/docs/appearance/structured-data/job-posting>
