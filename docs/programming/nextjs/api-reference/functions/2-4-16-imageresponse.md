---
title: "2.4.16 ImageResponse"
description: "Next.js, 2. API Reference, 2.4 Functions: 2.4.16 ImageResponse; 4 terms (the constructor, supported CSS, font formats, custom fonts)."
ms.date: 2026-12-17
---

# 2.4.16 ImageResponse

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **ImageResponse**<br>ImageResponse | "The `ImageResponse` constructor allows you to **generate dynamic images using JSX and CSS**." | `ImageResponse` 构造函数让你**用 JSX 和 CSS 生成动态图片**。 | [Vercel, n.d., "ImageResponse"](https://nextjs.org/docs/app/api-reference/functions/image-response) |
| **Supported CSS (limitation)**<br>支持的 CSS（局限） | "Only **flexbox** and a subset of CSS properties are supported. Advanced layouts (e.g. `display: grid`) **will not work**." | 只支持 **flexbox** 和部分 CSS 属性；高级布局（如 `display: grid`）**不起作用**。 | [Vercel, n.d., "ImageResponse", Behavior](https://nextjs.org/docs/app/api-reference/functions/image-response#behavior) |
| **Font formats (limitation)**<br>字体格式（局限） | "Only **`ttf`, `otf`, and `woff`** font formats are supported. To maximize the font parsing speed, `ttf` or `otf` are preferred over `woff`." | 只支持 **`ttf`、`otf` 和 `woff`** 三种字体格式；为加快解析，优先用 `ttf` 或 `otf`。 | [Vercel, n.d., "ImageResponse", Behavior](https://nextjs.org/docs/app/api-reference/functions/image-response#behavior) |
| **Custom fonts**<br>自定义字体 | "You can use custom fonts in your `ImageResponse` by providing a **`fonts` array** in the options." | 在选项里给一个 **`fonts` 数组**，就能在 `ImageResponse` 里用自定义字体。 | [Vercel, n.d., "ImageResponse", Custom fonts](https://nextjs.org/docs/app/api-reference/functions/image-response#custom-fonts) |

## References

Vercel. (n.d.). *Next.js Docs* (Version 16.4.5). Retrieved December 17, 2026, from <https://nextjs.org/docs>
