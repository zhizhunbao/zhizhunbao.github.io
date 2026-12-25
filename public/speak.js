// Read aloud (since 2026-11-27): every English quote (a blockquote, such as the professor's original text on the course
// pages) gets a button above it, and a page with two or more gets a "Play all" button under its title that reads every
// quote in order. The quote being read is outlined and scrolled into view, and the line being read is highlighted.
// A second click stops; starting another reading stops the first.
// Recorded voice first: media/<page>.audio.json ({ voice, sections: { "1.1": ["cst8913/audio/.../01.mp3", ...] } }) gives,
// for each numbered section, one MP3 per line of its quote, spoken by a Microsoft neural voice; a quote plays the files
// of the numbered heading before it, line by line. Without files the browser's own speech synthesis (Web Speech API)
// reads it line by line, with the most natural English voice the browser has (Edge's "Natural" voices, then Google's,
// before the robotic Windows desktop voices).
// Section titles: a reading starts with the numbered heading above its quote or table, highlighted while read;
// audio.json's "headings" maps a section number to its recording; "headings": false shows the titles but does not read
// them, a numbered tree's own h3 and h4 included (since 2026-12-02, the CST8915 Quiz 4 pages).
// English and Chinese ("中英对照"): audio.json's "zh" maps a section number to one MP3 per line of the Chinese translation
// that follows the quote; with the 中英对照 box checked, a reading takes the whole English quote, then the whole Chinese
// translation, line by line.
// Importance order: audio.json's "priority" lists section numbers, most important first; a "Play by importance" button
// under "Play all" reads those sections in that order (the order is this site's own judgment, not the source's).
// A step table with a "中文翻译" column (audio.json's "zhTables": per table, one MP3 per row) reads its English rows,
// then that column, row by row, when 中英对照 is checked.
// Step tables (same page): a table whose header starts "Step | Action" gets a button above it that reads its rows in
// order (the Action and the result cells), highlighting the row being read, and the page a "Play all steps" button;
// audio.json's "tables" lists, per step table in page order, one MP3 per row.
// Issue tables (since 2026-11-28, CST8914 oral exam practice): a table whose header starts "Action | Issue" is read
// the same way, row by row, but only its Action, Issue and Affected users cells (the code and screenshots are skipped).
// Question and answer units (since 2026-12-01, CST8913 oral exam practice): a paragraph that starts with a bold
// "Question:" begins a unit that runs to the next heading; it is read like a quote, but only its English lines (the
// question and each answer item), skipping the "Answer:" label and every line with Chinese in it. audio.json's
// "sections" maps its section number to one MP3 per line read. A page with two or more of them gets a "Play questions"
// button beside "Play all" that reads only these units, in page order (since 2026-12-01).
// Numbered trees (since 2026-12-01, CST8913 Case Tree): a <div class="kb-numbered"> is one unit; its button sits beside
// the heading right before it, and it reads the tree's own h3 and h4 headings, every paragraph that starts with a bold
// "Question:" (since 2026-12-02, CST8915 Quiz 4) and every list line, in page order;
// audio.json "trees" gives, per tree in page order, { title, lines } recordings (title and headings in the heading voice).

const LABEL = '🔊 Read aloud'
const ICON = {
  pause: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  loop: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M17 2l3 3-3 3M20 5H8a4 4 0 0 0-4 4v1M7 22l-3-3 3-3M4 19h12a4 4 0 0 0 4-4v-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor"/></svg>',
}
const STOP = '■ Stop'
let current = null // { button, label, quotes, index, line }
const player = new Audio()

// A bar fixed at the bottom of the window while a reading runs, so it can be paused or stopped wherever the page has
// scrolled to (the buttons that started it may be off screen).
let bar = null
let paused = false
function showBar() {
  if (!bar) {
    bar = document.createElement('div')
    bar.className = 'kb-speak-bar'
    bar.setAttribute('role', 'group')
    bar.setAttribute('aria-label', 'Reading controls')
    const pause = makeButton('❚❚', 'kb-speak-pause', togglePause)
    pause.setAttribute('aria-label', 'Pause')
    const halt = makeButton('', 'kb-speak-stop', () => stop())
    halt.innerHTML = ICON.stop
    halt.setAttribute('aria-label', 'Stop')
    bar.append(pause, halt)
    document.body.append(bar)
  }
  paused = false
  setPause(false)
  bar.hidden = false
  document.documentElement.classList.add('kb-reading')
}
function setPause(on) {
  const b = bar.querySelector('.kb-speak-pause')
  b.innerHTML = on ? ICON.play : ICON.pause
  b.setAttribute('aria-label', on ? 'Resume' : 'Pause')
}
function togglePause() {
  if (!current) return
  paused = !paused
  setPause(paused)
  if (paused) {
    player.pause()
    if ('speechSynthesis' in window) speechSynthesis.pause()
  } else if ('speechSynthesis' in window && speechSynthesis.paused) {
    speechSynthesis.resume()
  } else {
    player.play().catch(() => {})
  }
}

const CJK = /[㐀-鿿＀-￯]/

const isQuestion = (p) => p.firstElementChild?.tagName === 'STRONG' && /^Question:/.test(p.textContent.trim())

// wraps each question and answer unit (from its bold "Question:" paragraph to the next heading) in a div.kb-qa; a
// question inside a numbered tree stays a line of the tree
function qaUnits(body) {
  const units = []
  for (const p of body.querySelectorAll('p')) {
    if (!isQuestion(p) || p.closest('.kb-qa, .kb-numbered, blockquote, table')) continue
    const box = document.createElement('div')
    box.className = 'kb-qa'
    p.before(box)
    for (let n = p; n && !n.matches('.heading-wrapper, h1, h2, h3, h4, h5');) {
      const next = n.nextElementSibling
      box.append(n)
      n = next
    }
    units.push(box)
  }
  return units
}

const isEnglish = (text) => {
  const letters = text.replace(/\s/g, '')
  return letters.length > 0 && (letters.match(/[A-Za-z]/g) || []).length > letters.length * 0.5
}

function voice() {
  const en = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang))
  const pick = (test) => en.find(test)
  return pick((v) => /natural/i.test(v.name) && /en-US/i.test(v.lang))
    || pick((v) => /natural/i.test(v.name))
    || pick((v) => /google/i.test(v.name) && /en-US/i.test(v.lang))
    || pick((v) => /google/i.test(v.name))
    || pick((v) => /online/i.test(v.name))
    || pick((v) => /en-US/i.test(v.lang))
    || en[0] || null
}

// The lines of a quote in reading order: each paragraph, and the own text of each list item (wrapped in a span, so a
// nested list under it is not highlighted with it).
function linesOf(quote) {
  if (quote._lines) return quote._lines
  if (quote.tagName === 'TABLE') return (quote._lines = [...quote.tBodies[0].rows])
  if (quote.classList.contains('kb-numbered')) {
    const out = []
    for (const c of quote.children) {
      const h = c.matches('h3, h4') ? c : c.querySelector(':scope > h3, :scope > h4')
      if (h && !quote._silentHeadings) out.push(h)
      else if (c.tagName === 'P' && isQuestion(c)) out.push(c)
      else if (/^(UL|OL)$/.test(c.tagName)) out.push(...linesIn([{ children: [c] }]))
    }
    return (quote._lines = out)
  }
  if (quote.classList.contains('kb-qa')) return (quote._lines = linesIn([quote]).filter((l) => { const t = textOf(l); return t && t !== 'Answer:' && !CJK.test(t) }))
  return (quote._lines = linesIn([quote]))
}

// The Chinese translation of a quote: the paragraphs and lists right after it, up to the next heading, table, figure
// or quote; its lines pair one to one with the quote's lines.
const zhColumn = (table) => [...(table.rows[0]?.cells || [])].findIndex((c) => c.textContent.trim() === '中文翻译')

function zhBlockOf(quote) {
  if (quote._zhBlock !== undefined) return quote._zhBlock
  if (quote.tagName === 'TABLE') return (quote._zhBlock = quote)
  const parts = []
  for (let n = quote.nextElementSibling; n; n = n.nextElementSibling) {
    if (n.matches('.heading-wrapper, h1, h2, h3, h4, h5, .table-wrapper, table, blockquote') || n.querySelector('img')) break
    if (/^(P|UL|OL)$/.test(n.tagName)) parts.push(n)
  }
  if (!parts.length) return (quote._zhBlock = null)
  const block = document.createElement('div')
  block.className = 'kb-zh-block'
  parts[0].before(block)
  block.append(...parts)
  return (quote._zhBlock = block)
}
function zhLinesOf(quote) {
  if (quote._zhLines) return quote._zhLines
  if (quote.tagName === 'TABLE') {
    const col = zhColumn(quote)
    return (quote._zhLines = col < 0 ? [] : [...quote.tBodies[0].rows].map((r) => r.cells[col]))
  }
  const block = zhBlockOf(quote)
  return (quote._zhLines = block ? linesIn([...block.children], true) : [])
}

function linesIn(roots, rootsAreLines = false) {
  const out = []
  const walk = (node) => {
    for (const c of [...node.children]) {
      if (c.tagName === 'P') out.push(c)
      else if (c.tagName === 'LI') {
        if ([...c.children].some((x) => x.tagName === 'P')) { walk(c); continue }
        let span = c.querySelector(':scope > .kb-line')
        if (!span) {
          span = document.createElement('span')
          span.className = 'kb-line'
          while (c.firstChild && !/^(UL|OL)$/.test(c.firstChild.tagName || '')) span.append(c.firstChild)
          c.prepend(span)
        }
        out.push(span)
        for (const x of c.children) if (/^(UL|OL)$/.test(x.tagName)) walk(x)
      } else if (/^(UL|OL|DIV)$/.test(c.tagName)) walk(c)
    }
  }
  for (const r of roots) {
    if (rootsAreLines && r.tagName === 'P') out.push(r)
    else if (rootsAreLines) walk({ children: [r] })
    else walk(r)
  }
  return out
}

// the columns an issue table reads aloud
const ISSUE_COLUMNS = ['Action', 'Issue', 'Affected users']
const headerOf = (table) => [...(table.rows[0]?.cells || [])].map((c) => c.textContent.trim())
const isStepTable = (t) => { const h = headerOf(t); return h[0] === 'Step' && /^Action/.test(h[1] || '') }
const isIssueTable = (t) => { const h = headerOf(t); return h[0] === 'Action' && h[1] === 'Issue' }

// the text of an element without the read-aloud button inside it; a step table row skips the Step number and the
// 中文翻译 column, an issue table row reads only its Action, Issue and Affected users cells
// the number the browser draws before an item of a numbered list (it is not in the text), e.g. "1. " (since 2026-12-01)
const numberOf = (el) => {
  const li = el.tagName === 'LI' ? el : el.parentElement?.tagName === 'LI' ? el.parentElement : null
  const ol = li?.parentElement
  if (ol?.tagName !== 'OL') return ''
  return `${(ol.start || 1) + [...ol.children].indexOf(li)}. `
}
const textOf = (el) => {
  if (el.tagName !== 'TR') return numberOf(el) + [...el.childNodes].filter((n) => !n.classList?.contains('kb-speak')).map((n) => n.textContent).join('').trim()
  const table = el.closest('table')
  const cells = [...el.cells]
  if (isIssueTable(table)) {
    const head = headerOf(table)
    return cells.filter((c, i) => ISSUE_COLUMNS.includes(head[i])).map(textOf).filter(Boolean).join('. ')
  }
  return cells.slice(1).filter((c, i) => i + 1 !== zhColumn(table)).map(textOf).join('. ')
}

// Highlights the line being read and keeps it in view. A section title goes to the top of the window (just under the
// header), so the section reads from the top down. A line does not move the page while it is in the upper part of the
// window; once lines pass 40% of the visible height, each one is scrolled smoothly back to 40%, so the page moves a
// little per line (never a whole screen, never backwards). Phones: the visible height is used.
function mark(el, isTitle = false) {
  document.querySelectorAll('.kb-line-reading').forEach((n) => n.classList.remove('kb-line-reading'))
  if (!el) return
  el.classList.add('kb-line-reading')
  follow(el, isTitle)
}

function follow(el, isTitle) {
  const view = window.visualViewport?.height || innerHeight // phones: the visible height, without the browser bars
  const head = document.querySelector('header')
  // the site header scrolls away with the page; leave room for it only if it stays fixed at the top
  const header = head && /fixed|sticky/.test(getComputedStyle(head).position) ? Math.max(0, head.getBoundingClientRect().bottom) : 0
  const top = el.getBoundingClientRect().top
  let spot = null
  if (isTitle) spot = header + 8
  else if (top > view * 0.4 || top < header + 8) spot = Math.max(header + 8, view * 0.4)
  if (spot !== null) scrollTo({ top: scrollY + top - spot, behavior: 'smooth' })
}

function stop() {
  if ('speechSynthesis' in window) speechSynthesis.cancel()
  player.pause()
  player.onended = null
  document.querySelectorAll('.kb-line-reading').forEach((n) => n.classList.remove('kb-line-reading'))
  if (bar) bar.hidden = true
  document.querySelectorAll('.kb-zh-block.kb-speaking').forEach((n) => n.classList.remove('kb-speaking'))
  document.documentElement.classList.remove('kb-reading')
  paused = false
  if (current) {
    setLabel(current.button, current.label, current.button.dataset.icon)
    for (const q of current.quotes) q.classList.remove('kb-speaking')
  }
  current = null
}

function nextQuote(run) {
  if (current !== run) return // stopped or replaced
  run.index += 1
  if (run.index >= run.quotes.length && loopToggle?.checked) run.index = 0 // 循环: start again from the first unit
  if (run.index < run.quotes.length) readQuote(run)
  else stop()
}

// The steps of a reading: the section title first (when there is one), then each line; a step plays its recording or,
// without one, is spoken by the browser.
// English and Chinese: the whole English quote first, then the whole Chinese translation below it, each line highlighted
// and the reading frame moved to the part being read.
function stepsOf(quote, mode) {
  const steps = quote._heading && !quote._heading.silent ? [{ el: quote._heading.el, src: quote._heading.src, text: quote._heading.text, title: true, box: quote }] : []
  linesOf(quote).forEach((line, i) => steps.push({ el: line, src: quote._audio?.[i], text: textOf(line), box: quote }))
  if (mode === 'both' && quote._zh) {
    const block = zhBlockOf(quote)
    zhLinesOf(quote).forEach((line, i) => steps.push({ el: line, src: quote._zh?.[i], text: textOf(line), zh: true, box: block }))
  }
  return steps
}

function playStep(run, steps, j) {
  if (current !== run) return
  if (j >= steps.length) return nextQuote(run)
  const step = steps[j]
  if (step.box && !step.box.classList.contains('kb-speaking')) {
    for (const q of run.quotes) q.classList.remove('kb-speaking')
    document.querySelectorAll('.kb-zh-block.kb-speaking').forEach((n) => n.classList.remove('kb-speaking'))
    step.box.classList.add('kb-speaking')
  }
  mark(step.el, step.title)
  if (step.src) {
    player.src = step.src
    player.onended = () => playStep(run, steps, j + 1)
    player.play().catch(() => playStep(run, steps, j + 1))
    return
  }
  const v = step.zh ? speechSynthesis.getVoices().find((x) => /^zh/i.test(x.lang)) : voice()
  // abbreviations a reader expands aloud (since 2026-12-01): "e.g." is said "for example"
  const u = new SpeechSynthesisUtterance(step.text.replace(/\be\.g\.,?/gi, 'for example,'))
  u.lang = v?.lang || (step.zh ? 'zh-CN' : 'en-US')
  if (v) u.voice = v
  u.rate = 0.9
  u.onend = () => playStep(run, steps, j + 1)
  speechSynthesis.speak(u)
}

function readQuote(run) {
  const quote = run.quotes[run.index]
  for (const q of run.quotes) q.classList.remove('kb-speaking')
  quote.classList.add('kb-speaking')
  playStep(run, stepsOf(quote, run.mode), 0)
}

// "中英对照" checkbox (on the pages with Chinese recordings): checked, every reading reads each section's English and
// then its Chinese; it starts checked and the choice is remembered in this browser.
let zhToggle = null
const ZH_KEY = 'kb-speak-zh'
// "循环" checkbox (since 2026-12-01): checked, a reading that reaches its end starts again from its first unit (a single
// section's button repeats that section); the choice is remembered in this browser.
let loopToggle = null
const LOOP_KEY = 'kb-speak-loop'

function start(button, label, quotes, mode = zhToggle?.checked ? 'both' : 'en') {
  const again = current?.button === button
  stop()
  if (again || !quotes.length) return
  current = { button, label, quotes, index: 0, mode }
  setLabel(button, STOP, 'stop')
  showBar()
  readQuote(current)
}

// A unit's button sits on the line of its numbered section title (beside the heading, not inside it, so the outline
// and the anchor keep the title's own text); without a title it goes above the unit.
function place(button, unit) {
  const h = unit._heading?.el
  if (!h) return (unit.closest('.table-wrapper') || unit).before(button)
  button.classList.add('kb-speak-head')
  // beside a title the button is a small speaker icon, so it fits on the title's line even on a phone
  button.dataset.icon = 'speaker'
  button.innerHTML = ICON.speaker
  button.setAttribute('aria-label', 'Read aloud')
  button.title = 'Read aloud'
  const wrap = h.closest('.heading-wrapper')
  wrap?.classList.add('kb-has-speak')
  h.after(button)
}

function setLabel(button, text, icon) {
  if (button.dataset.icon) {
    button.innerHTML = ICON[icon] || ICON.speaker
    button.setAttribute('aria-label', icon === 'stop' ? 'Stop' : 'Read aloud')
  } else button.textContent = text
}

function makeButton(label, cls, onClick) {
  const b = document.createElement('button')
  b.type = 'button'
  b.className = cls
  b.textContent = label
  b.addEventListener('click', onClick)
  return b
}

// the nearest numbered heading before an element (looking through heading wrappers): { el, number, text }, where text
// is the heading's English part (a Chinese gloss in full-width brackets is dropped)
function headingOf(el) {
  for (let n = (el.closest('.table-wrapper') || el).previousElementSibling; n; n = n.previousElementSibling) {
    const h = n.matches('h1, h2, h3, h4, h5') ? n : n.querySelector('h1, h2, h3, h4, h5')
    const m = h?.textContent.trim().match(/^(\d+(?:\.\d+)*)\s/)
    if (m) return { el: h, number: m[1], text: h.textContent.replace(/（[^）]*）/g, '').trim() }
  }
  return null
}
const sectionOf = (el) => headingOf(el)?.number || null

// a numbered tree's title: the heading right before it, numbered or not (e.g. "0. Case Tree"), read by the browser
function treeTitle(tree) {
  for (let n = tree.previousElementSibling; n; n = n.previousElementSibling) {
    const h = n.matches('h2, h3') ? n : n.querySelector('h2, h3')
    if (h) return { el: h, src: null, text: h.textContent.trim() }
  }
  return null
}

// the section title as a reading step: its recording (audio.json "headings", by section number) or its English text
function titleStep(unit, rec) {
  const h = headingOf(unit)
  if (!h) return null
  const file = rec?.headings?.[h.number]
  return { el: h.el, src: file ? new URL(file, rec.base).href : null, text: h.text, silent: rec?.silentHeadings }
}

async function recordings() {
  const slug = location.pathname.split('/').pop().replace(/\.html$/, '')
  try {
    const r = await fetch(new URL(`media/${slug}.audio.json`, location.href), { cache: 'no-store' })
    if (!r.ok) return null
    const data = await r.json()
    return { sections: data.sections || {}, tables: data.tables || [], headings: data.headings || {}, silentHeadings: data.headings === false, zhTables: data.zhTables || [], priority: data.priority || [], zh: data.zh || {}, trees: data.trees || [], base: new URL('media/', location.href) }
  } catch {
    return null
  }
}

export async function readAloud(body) {
  stop() // a page swapped in place stops the previous page's reading
  zhToggle = null
  loopToggle = null
  const hasSpeech = 'speechSynthesis' in window
  if (hasSpeech) speechSynthesis.getVoices() // starts loading the voice list before the first click
  const quotes = [...[...body.querySelectorAll('blockquote')].filter((q) => isEnglish(q.innerText)), ...qaUnits(body), ...body.querySelectorAll('.kb-numbered')]
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
  const tables = [...body.querySelectorAll('table')].filter((t) => (isStepTable(t) || isIssueTable(t)) && t.tBodies[0]?.rows.length)
  if (!quotes.length && !tables.length) return
  const rec = await recordings()
  tables.forEach((t, i) => {
    const files = rec?.tables?.[i]
    if (Array.isArray(files) && files.length === t.tBodies[0].rows.length) t._audio = files.map((f) => new URL(f, rec.base).href)
  })
  for (const t of tables) t._heading = titleStep(t, rec)
  tables.forEach((t, i) => {
    const files = rec?.zhTables?.[i]
    if (Array.isArray(files) && files.length === t.tBodies[0].rows.length) t._zh = files.map((f) => new URL(f, rec.base).href)
  })
  const playableTables = tables.filter((t) => t._audio || hasSpeech)
  for (const t of playableTables) {
    const b = makeButton(LABEL, 'kb-speak', () => start(b, LABEL, [t]))
    place(b, t)
  }
  for (const q of quotes) {
    const files = rec?.sections[sectionOf(q)]
    if (Array.isArray(files)) q._audio = files.map((f) => new URL(f, rec.base).href)
  }
  for (const q of quotes) q._heading = q.classList.contains('kb-numbered') ? treeTitle(q) : titleStep(q, rec)
  // audio.json "trees": per numbered tree in page order, its title clip and one clip per line read
  quotes.filter((q) => q.classList.contains('kb-numbered')).forEach((t, i) => {
    const r = rec?.trees?.[i]
    t._silentHeadings = rec?.silentHeadings
    if (t._heading) t._heading.silent = rec?.silentHeadings
    if (Array.isArray(r?.lines) && r.lines.length === linesOf(t).length) t._audio = r.lines.map((f) => new URL(f, rec.base).href)
    if (r?.title && t._heading) t._heading.src = new URL(r.title, rec.base).href
  })
  const playable = quotes.filter((q) => q._audio || hasSpeech)
  for (const quote of playable) {
    const b = makeButton(LABEL, 'kb-speak', () => start(b, LABEL, [quote]))
    place(b, quote)
  }
  // English then Chinese, line by line, when the page has the Chinese recordings ("zh" in audio.json)
  for (const q of playable) {
    const files = rec?.zh?.[sectionOf(q)]
    if (Array.isArray(files)) q._zh = files.map((f) => new URL(f, rec.base).href)
  }
  if (!playable.length && !playableTables.length) return

  // What the toolbar can play: the page's sections ("All"), the same in importance order (audio.json "priority"),
  // the question units only, the step tables, the numbered trees. A numbered tree is left out of "All".
  const sections = playable.filter((q) => !q.classList.contains('kb-numbered'))
  const order = (rec?.priority || []).map((n) => sections.find((q) => sectionOf(q) === n)).filter(Boolean)
  const qa = sections.filter((q) => q.classList.contains('kb-qa'))
  const trees = playable.filter((q) => q.classList.contains('kb-numbered'))
  const modes = []
  if (sections.length > 1) modes.push({ icon: '▶︎', label: 'Play all', units: sections })
  if (order.length > 1) modes.push({ icon: '★', label: 'By importance', units: order, title: `Order: ${rec.priority.join(', ')}` })
  if (qa.length > 1) modes.push({ icon: '▶︎', label: 'Questions', units: qa })
  if (playableTables.length > 1) modes.push({ icon: '▶︎', label: 'All steps', units: playableTables })
  if (trees.length) {
    const name = trees.length === 1 ? trees[0]._heading?.text.replace(/^\d+(?:\.\d+)*\.?\s*/, '') : ''
    modes.push({ icon: '▶︎', label: name || 'Trees', units: trees })
  }

  // The toolbar under the title (since 2026-12-01): one button per thing it can play, the 中英对照 box when the page has
  // Chinese recordings, and a loop switch.
  const bar_ = document.createElement('div')
  bar_.className = 'kb-speak-toolbar'
  const h1 = body.querySelector('h1')
  h1 ? h1.after(bar_) : body.prepend(bar_)
  for (const m of modes) {
    const label = `${m.icon} ${m.label}`
    const b = makeButton(label, 'kb-speak kb-speak-all', () => start(b, label, m.units))
    if (m.title) b.title = m.title
    bar_.append(b)
  }
  if ([...playable, ...playableTables].some((x) => x._zh)) {
    const box = document.createElement('label')
    box.className = 'kb-speak-zh'
    zhToggle = document.createElement('input')
    zhToggle.type = 'checkbox'
    zhToggle.checked = localStorage.getItem(ZH_KEY) !== '0'
    zhToggle.addEventListener('change', () => localStorage.setItem(ZH_KEY, zhToggle.checked ? '1' : '0'))
    box.append(zhToggle, document.createTextNode(' 中英对照'))
    bar_.append(box)
  }
  const loop = document.createElement('button')
  loop.type = 'button'
  loop.className = 'kb-speak-loop'
  loop.innerHTML = `${ICON.loop}<span>循环</span>`
  loop.title = 'Loop: start again at the end'
  loopToggle = { checked: localStorage.getItem(LOOP_KEY) === '1' }
  loop.setAttribute('aria-pressed', String(loopToggle.checked))
  loop.addEventListener('click', () => {
    loopToggle.checked = !loopToggle.checked
    localStorage.setItem(LOOP_KEY, loopToggle.checked ? '1' : '0')
    loop.setAttribute('aria-pressed', String(loopToggle.checked))
  })
  bar_.append(loop)
}
