---
title: "CST8914 Oral Exam Practice"
description: "CST8914 oral exam practice: for each of the five parts, the action, the issue, who it affects, and the code and screenshots before and after the fix, on the Workshop practice page and its fixed copy. Local review page, not for publishing."
ms.date: 2026-11-28
---

# CST8914 Oral Exam Practice

练习页面：[改前](media/cst8914/oral-practice-workshop/index.html)、[改后](media/cst8914/oral-practice-workshop/fixed.html)

## 1 Keyboard Accessibility 键盘

| Action | Issue | Affected users | Before and after |
|---|---|---|---|
| Press `Ctrl+L`, `Enter`, then `Tab`. | **Focus order unpredictable** | People who **can't use a mouse**, such as people with **hand tremors or paralysis**, and blind people, **lose their place** when focus jumps | **Before**<br>`<button `**`tabindex="1"`**`>Sign up</button>`<br>![改前：第一次按 Tab 跳到 Sign up](media/cst8914/oral-shots/k1-before.png)<br>**After**<br>`<button>Sign up</button>`<br>![改后：第一次按 Tab 到 Show location](media/cst8914/oral-shots/k1-after.png) |
| Press `Tab` and watch for the focus ring. | **Focus not visible** | People who **can see the screen** but **can't use a mouse**, such as people with hand tremors or paralysis | **Before**<br>`#feedbackBtn:focus { `**`outline: none;`**` }`<br>![Send feedback 获得焦点，但看不到焦点框](media/cst8914/oral-shots/k2-feedback-small.png)<br>**After**<br>`#feedbackBtn:focus-visible { `**`outline: 3px solid #1a73e8;`**` }`<br>![改后：Send feedback 有焦点框](media/cst8914/oral-shots/k2-after.png) |
| Press `Tab` through every control. | **Not keyboard focusable** | People who **can't use a mouse**, such as people with **hand tremors or paralysis**, and blind people; **screen reader users** can't `Tab` to it either | **Before**<br>**`<div class="btn" onclick="getSlides()">`**`Download slides</div>`<br>![Tab 跳过 Download slides](media/cst8914/oral-shots/k3-slides-small.png)<br>**After**<br>**`<button type="button" class="btn" onclick="getSlides()">`**`Download slides</button>`<br>![改后：Tab 能到 Download slides](media/cst8914/oral-shots/k3-after.png) |
| Press `Tab` and `Shift+Tab` inside the element. | **Keyboard trap** | People who **can't use a mouse** get **stuck in the chat box** and can't reach the rest of the page | **Before**<br>`if (e.key === 'Tab') `**`e.preventDefault();`**<br>![焦点困在聊天输入框里](media/cst8914/oral-shots/k4-chat-small.png)<br>**After**<br>`if (e.key === 'Escape') { `**`chat.hidden = true; openChat.focus();`**` }`<br>![改后：按 Esc 后焦点回到 Open chat](media/cst8914/oral-shots/k4-after.png) |
| Press `Enter`, then `Space`, on the control. | **Cannot activate with keyboard** | People who **can't use a mouse** **can't register** for the workshop | **Before**<br>`<div class="btn" tabindex="0" onclick="register()">Register</div>`<br>![Register 有焦点，按 Enter 和 Space 没反应](media/cst8914/oral-shots/k5-register-small.png)<br>**After**<br>`registerBtn.addEventListener('keydown', e => { `**`if (['Enter', ' '].includes(e.key)) register();`**` });`<br>![改后：按 Enter 后出现 You are registered.](media/cst8914/oral-shots/k5-after.png) |

## 2 Screen Reader Testing NVDA

| Action | Issue | Affected users | Before and after |
|---|---|---|---|
| Press `Ctrl+Alt+N`, then `Insert+N`, Tools, Speech Viewer; press `B` to Workshop materials, then `Space`; NVDA does not say "expanded". | **Expanded state not conveyed** | **Blind people** don't know the panel **opened**, so they **miss the list** below it | **Before**<br>`matPanel.hidden = !matPanel.hidden;`<br>![改前：NVDA 按 Space 后没有读 expanded](media/cst8914/oral-shots/s1-before.png)<br>**After**<br>`matPanel.hidden = !matPanel.hidden;`<br>`matBtn.setAttribute(`**`'aria-expanded', String(!matPanel.hidden)`**`);`<br>![改后：NVDA 读出 expanded](media/cst8914/oral-shots/s1-after.png) |
| Press `E` to move to the email field; NVDA says only "edit required". | **Instructions not conveyed** | **Blind people** don't know **what to type**; people who **control the computer by speaking** can't **say the field's name** | **Before**<br>`<p>Enter an email address for workshop updates.</p>`<br>`<input type="email" id="email" required>`<br>![改前：NVDA 只读 edit required](media/cst8914/oral-shots/s2-before.png)<br>**After**<br>**`<label for="email">`**`Enter an email address for workshop updates.`**`</label>`**<br>`<input type="email" id="email" required>`<br>![改后：NVDA 读出说明文字](media/cst8914/oral-shots/s2-after.png) |
| Press `G` to move to the map; NVDA says only "unlabeled image". | **Image missing alt text** | **Blind people** don't know **what the map shows**; anyone whose **image fails to load** sees no text in its place | **Before**<br>`<img class="map" id="roomMap" src="room-map.svg">`<br>![改前：NVDA 只读未加标签的图片](media/cst8914/oral-shots/s3-before.png)<br>**After**<br>`<img class="map" id="roomMap" src="room-map.svg" `**`alt="Map: room B210 is next to the stairs"`**`>`<br>![改后：NVDA 读出 alt 文字](media/cst8914/oral-shots/s3-after.png) |
| Press `Tab` to the share icon; NVDA says only "button". | **Button has no name** | **Blind people** don't know **what the button does**; people who **control the computer by speaking** can't **say its name** | **Before**<br>`<button type="button" class="icon" id="shareBtn"><svg>…</svg></button>`<br>![改前：NVDA 只读 button](media/cst8914/oral-shots/s4-before.png)<br>**After**<br>`<button type="button" class="icon" id="shareBtn" `**`aria-label="Share workshop"`**`><svg>…</svg></button>`<br>![改后：NVDA 读出 Share workshop button](media/cst8914/oral-shots/s4-after.png) |
| Press `Tab` to Add to calendar, then `Enter`; NVDA does not say "Added to your calendar." | **Status message not announced** | **Blind people** don't know the **calendar save worked** | **Before**<br>`<p class="msg" id="saveMsg"></p>`<br>![改前：NVDA 没有读提示](media/cst8914/oral-shots/s5-before.png)<br>**After**<br>`<p class="msg" id="saveMsg" `**`role="status"`**`></p>`<br>![改后：NVDA 读出 Added to your calendar.](media/cst8914/oral-shots/s5-after.png) |

## 3 Automated Testing 自动工具

| Action | Issue | Affected users | Before and after |
|---|---|---|---|
| Press `Ctrl+Shift+U` to open WAVE; under Errors, click the icon below Missing form label. | **Missing form label** | **Blind people** don't know **what the email field is for** | **Before**<br>`<p>Enter an email address for workshop updates.</p>`<br>`<input type="email" id="email" required>`<br>![改前：Missing form label](media/cst8914/oral-shots/w-label-before.png)<br>**After**<br>**`<label for="email">`**`Enter an email address for workshop updates.`**`</label>`**<br>`<input type="email" id="email" required>`<br>![改后：0 个错误，Form label 变成 Feature](media/cst8914/oral-shots/w-label-after.png) |
| Click the icon below Missing alternative text. | **Missing alternative text** | **Blind people** don't know **what the map shows** | **Before**<br>`<img class="map" id="roomMap" src="room-map.svg">`<br>![改前：Missing alternative text](media/cst8914/oral-shots/w-alt-before.png)<br>**After**<br>`<img class="map" id="roomMap" src="room-map.svg" `**`alt="Map: room B210 is next to the stairs"`**`>`<br>![改后：Alternative text 变成 Feature](media/cst8914/oral-shots/w-alt-after.png) |
| Click the icon below Empty button. | **Empty button** | **Blind people** don't know **what the button does** | **Before**<br>`<button type="button" class="icon" id="shareBtn"><svg>…</svg></button>`<br>![改前：Empty button](media/cst8914/oral-shots/w-empty-before.png)<br>**After**<br>`<button type="button" class="icon" id="shareBtn" `**`aria-label="Share workshop"`**`><svg>…</svg></button>`<br>![改后：0 个错误](media/cst8914/oral-shots/w-empty-after.png) |

## 4 Colour Contrast 对比度

| Action | Issue | Affected users | Before and after |
|---|---|---|---|
| Press `F12`, `Ctrl+Shift+C` and hover the grey arrival text to read its colour; open Contrast Checker in the bookmarks bar and type it on `FFFFFF`. | **Contrast too low** | People with **low vision** or **colour blindness** **can't read** the arrival text | **Before**<br>`.note { color: `**`#aaaaaa`**`; }`<br>![改前：#AAAAAA 对 #FFFFFF，2.32:1，Fail](media/cst8914/oral-shots/c-before.png)<br>**After**<br>`.note { color: `**`#595959`**`; }`<br>![改后：#595959 对 #FFFFFF，7:1，Pass](media/cst8914/oral-shots/c-after.png) |

## 5 Zoom and Reflow 缩放和重排

| Action | Issue | Affected users | Before and after |
|---|---|---|---|
| Press `Ctrl+0`, then `Ctrl` + `+` until 200%. | **Text cut off at 200%** | People with **low vision** who **zoom in** can't read the **cut-off** arrival text | **Before**<br>`.inner { `**`width: 1000px;`**` }`<br>`.grid { grid-template-columns: `**`470px 470px`**`; }`<br>![改前：200% 时到达说明被截断](media/cst8914/oral-shots/z200-before.png)<br>**After**<br>`.inner { `**`max-width: 1000px;`**` }`<br>`.grid { grid-template-columns: `**`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`**`; }`<br>![改后：200% 时内容完整](media/cst8914/oral-shots/z200-after.png) |
| Press `Ctrl` + `+` until 400%. | **Content flows off the screen at 400%** | People with **low vision** who **zoom in** must **scroll sideways** to read each line | **Before**<br>`.grid { grid-template-columns: `**`470px 470px`**`; }`<br>`input.email { `**`width: 340px;`**` }`<br>![改前：400% 时文字跑出屏幕](media/cst8914/oral-shots/z400-before.png)<br>**After**<br>`.grid { grid-template-columns: `**`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`**`; }`<br>`input.email { width: 340px; `**`max-width: 100%;`**` }`<br>![改后：400% 时排成一列](media/cst8914/oral-shots/z400-after.png) |
| Press `Ctrl+0`, `F12`, `Ctrl+Shift+M`; choose Responsive and type `320` in the width box. | **No reflow at 320 px** | People on **small screens** see the **whole desktop page shrunk** and can't read it | **Before**<br>`<meta charset="utf-8">`<br>![改前：320 px 时整页缩小，字太小](media/cst8914/oral-shots/z320-before.png)<br>**After**<br>`<meta charset="utf-8">`<br>**`<meta name="viewport" content="width=device-width, initial-scale=1">`**<br>![改后：320 px 时页面重排](media/cst8914/oral-shots/z320-after.png) |
