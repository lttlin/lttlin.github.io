const theme = document.querySelector('.theme')
const update = dawn => {
  document.body.classList.toggle('dawn', dawn)
  theme.setAttribute('aria-pressed', String(dawn))
}
theme.hidden = false
try { update(localStorage.getItem('lttlin.sky') === 'dawn') } catch {}
theme.onclick = () => {
  const dawn = !document.body.classList.contains('dawn')
  update(dawn)
  try { localStorage.setItem('lttlin.sky', dawn ? 'dawn' : 'dusk') } catch {}
}

const controls = document.querySelector('.controls')
const items = [...document.querySelectorAll('[data-project]')]
const names = controls
  ? new Set(items.map(item => item.dataset.project))
  : new Set(document.querySelector('main').dataset.names.split(' '))
const status = document.querySelector('.sr[role=status]')
const note = document.querySelector('.storage-note')
const language = document.querySelector('nav [hreflang]')
const alternate = language.getAttribute('href')
const zh = document.documentElement.lang.startsWith('zh')
const storageKey = 'lttlin.savedProjects.v1'
let saved = new Set()
let memoryOnly = false

function readSaved() {
  if (memoryOnly) return
  try {
    const list = JSON.parse(localStorage.getItem(storageKey) || '[]')
    saved = new Set(Array.isArray(list) ? list.filter(id => names.has(id)) : [])
  } catch {
    // Storage may be disabled or contain data from an older browser session.
    saved = new Set()
  }
}
function save() {
  if (!memoryOnly) {
    try {
      if (saved.size) localStorage.setItem(storageKey, JSON.stringify([...saved]))
      else localStorage.removeItem(storageKey)
      return
    } catch { memoryOnly = true }
  }
  note.hidden = false
}

function mark(item, id) {
  const button = item.querySelector('[data-save]')
  const marked = saved.has(id)
  button.hidden = false
  button.setAttribute('aria-pressed', String(marked))
  button.title = marked ? (zh ? '取消收藏' : 'Remove from saved') : (zh ? '收藏项目' : 'Save project')
  return marked
}

// The preview follows the current filter, including changes from another tab.
function setupViewer() {
  const dialog = document.querySelector('.viewer')
  if (!dialog || typeof dialog.showModal !== 'function') return () => {}
  const find = selector => dialog.querySelector(selector)
  const canvas = find('.canvas')
  const zoom = find('.zoom')
  const image = find('img')
  const body = find('.viewer-body')
  const close = find('.dismiss')
  const visible = () => items.filter(item => !item.hidden)
  let current, position, example = true
  const modes = [...dialog.querySelectorAll('[data-example]')]

  function magnify(on, event) {
    const bounds = image.getBoundingClientRect()
    const scale = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight)
    const x = event?.detail ? (event.clientX - bounds.left - bounds.width / 2) / scale : 0
    const y = event?.detail ? (event.clientY - bounds.top - bounds.height / 2) / scale : 0
    zoom.setAttribute('aria-pressed', String(on))
    if (on) {
      canvas.focus({ preventScroll: true })
      const centerX = (canvas.scrollWidth - canvas.clientWidth) / 2
      const centerY = (canvas.scrollHeight - canvas.clientHeight) / 2
      canvas.scrollTo(centerX + x, centerY + y)
    } else {
      canvas.scrollTo(0, 0)
      zoom.focus({ preventScroll: true })
    }
  }
  function show(item) {
    const group = visible()
    current = item
    position = group.indexOf(item)
    const cover = item.querySelector('.preview')
    const caption = item.querySelector('[data-preview]')
    find('#viewer-name').textContent = item.dataset.project
    find('.position').textContent = (position + 1) + ' / ' + group.length
    if (group.length === 1 && document.activeElement.matches('[data-step]')) close.focus()
    find('.browse').hidden = group.length === 1
    find('h3').textContent = caption.dataset.title
    find('p').textContent = caption.dataset.tip
    find('.viewer-guide').href = item.querySelector('[data-guide]').href
    find('.viewer-open').href = item.querySelector('.screen').href
    for (const button of modes) {
      button.setAttribute('aria-pressed', String(example === (button.dataset.example === 'yes')))
    }
    const src = example ? caption.dataset.image : cover.getAttribute('src')
    if (image.getAttribute('src') !== src) {
      image.alt = example ? caption.dataset.description : cover.alt
      image.src = src
      zoom.setAttribute('aria-pressed', 'false')
      canvas.scrollTo(0, 0)
      body.scrollTo(0, 0)
    }
  }
  function step(delta) {
    const group = visible()
    if (group.length > 1) show(group[(position + delta + group.length) % group.length])
  }
  for (const item of items) {
    const trigger = item.querySelector('[data-preview]')
    trigger.hidden = false
    trigger.onclick = () => {
      example = true
      show(item)
      dialog.showModal()
      body.scrollTo(0, 0)
    }
  }
  for (const button of dialog.querySelectorAll('[data-step]')) {
    button.onclick = () => step(Number(button.dataset.step))
  }
  for (const button of modes) {
    button.onclick = () => {
      example = button.dataset.example === 'yes'
      show(current)
    }
  }
  image.onerror = () => {
    if (example) {
      example = false
      show(current)
    }
  }
  zoom.onclick = event => {
    if (image.naturalWidth) magnify(zoom.getAttribute('aria-pressed') !== 'true', event)
  }
  canvas.tabIndex = -1
  close.onclick = () => dialog.close()
  let outside = false
  dialog.onpointerdown = event => { outside = event.target === dialog }
  dialog.onclick = event => {
    if (outside && event.target === dialog) dialog.close()
    outside = false
  }
  dialog.onkeydown = event => {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.metaKey || event.ctrlKey) return
    if (zoom.getAttribute('aria-pressed') === 'true' && canvas.contains(event.target)) {
      if (event.key === 'Escape' || (event.target === canvas && event.key === 'Enter')) {
        event.preventDefault()
        magnify(false)
      }
      return
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    }
  }
  dialog.onclose = () => {
    if (dialog.open) return
    zoom.setAttribute('aria-pressed', 'false')
    const focus = current.hidden ? document.querySelector('.empty button') : current.querySelector('[data-preview]')
    focus.focus()
  }
  return () => {
    if (!dialog.open) return
    const group = visible()
    if (!group.length) dialog.close()
    else show(current.hidden ? group[Math.min(position, group.length - 1)] : current)
  }
}

function setupGallery() {
  const syncPreview = setupViewer()
  const search = controls.querySelector('input')
  const groups = [...controls.querySelectorAll('[data-filter]')]
  const empty = document.querySelector('.empty')
  const emptyText = empty.querySelector('p')
  let group = '0'
  function fromHash() {
    return groups.find(button => '#'+button.dataset.view === location.hash)?.dataset.filter ?? '0'
  }
  function filter(message = '') {
    const terms = search.value.normalize('NFKC').toLowerCase().trim().split(/\s+/)
    const savedOnly = group === 'saved'
    const view = groups.find(button => button.dataset.filter === group)
    const fragment = group === '0' ? '' : '#' + view.dataset.view
    let total = 0
    for (const item of items) {
      const id = item.dataset.project
      const marked = mark(item, id)
      const guide = item.querySelector('[data-guide]')
      guide.setAttribute('href', guide.pathname + fragment)
      const inGroup = savedOnly ? marked : group === '0' || item.dataset.group === group
      item.hidden = !inGroup || !terms.every(term => item.dataset.search.includes(term))
      if (!item.hidden) total++
    }
    empty.hidden = total !== 0
    emptyText.textContent = savedOnly && !saved.size
      ? (zh ? '点击项目旁的书签，就能在这里找到它。' : 'Use the bookmark on a project to find it here.')
      : (zh ? '没有找到匹配的项目。' : 'No projects match this search.')
    const count = zh ? '找到 '+total+' 个项目' : total + (total === 1 ? ' project' : ' projects')
    status.textContent = message ? message + (zh ? '。' : '. ') + count : count
    for (const button of groups) button.setAttribute('aria-pressed', String(group === button.dataset.filter))
    syncPreview()
    language.setAttribute('href', alternate + fragment)
  }
  function choose(button) {
    group = button.dataset.filter
    // Only a known category slug enters the address. Search terms stay on this page.
    const fragment = group === '0' ? '' : '#' + button.dataset.view
    try { history.replaceState(history.state, '', location.pathname + location.search + fragment) } catch {}
    filter()
  }
  for (const button of groups) {
    button.onclick = () => choose(group === 'saved' && button.dataset.filter === group ? groups[0] : button)
  }
  search.addEventListener('input', () => filter())
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || document.querySelector('.viewer[open]')) return
    if (event.key === '/' && !event.target.closest?.('input,textarea,select,[contenteditable]')) {
      event.preventDefault()
      search.focus()
      search.select()
    } else if (event.key === 'Escape' && event.target === search && search.value) {
      event.preventDefault()
      search.value = ''
      filter()
    }
  })
  empty.querySelector('button').onclick = () => {
    search.value = ''
    choose(groups[0])
    search.focus()
  }
  controls.hidden = false
  return message => {
    group = fromHash()
    filter(message)
  }
}

function setupGuide() {
  const back = document.querySelector('.back')
  const label = back.querySelector('span')
  const home = back.pathname
  const all = label.textContent
  const item = items[0]
  return message => {
    const view = location.hash.slice(1)
    const isSaved = view === 'saved'
    const known = isSaved || view === back.dataset.view
    const fragment = known ? '#' + view : ''
    back.setAttribute('href', home + (fragment || '#content'))
    label.textContent = isSaved ? (zh ? '已收藏' : 'Saved') : known ? back.dataset.groupLabel : all
    language.setAttribute('href', alternate + fragment)
    mark(item, item.dataset.project)
    status.textContent = message || ''
  }
}

const render = controls ? setupGallery() : setupGuide()
function refresh() {
  readSaved()
  render()
}

for (const item of items) {
  const button = item.querySelector('[data-save]')
  button.onclick = () => {
    const id = item.dataset.project
    const visible = items.filter(entry => !entry.hidden)
    const index = visible.indexOf(item)
    readSaved()
    const removing = saved.has(id)
    if (removing) saved.delete(id)
    else saved.add(id)
    save()
    render(removing ? (zh ? '已取消收藏 '+id : 'Removed '+id) : (zh ? '已收藏 '+id : 'Saved '+id))
    if (item.hidden) {
      const next = visible.slice(index + 1).find(entry => !entry.hidden) ||
        visible.slice(0, index).reverse().find(entry => !entry.hidden)
      const focus = next ? next.querySelector('[data-save]') : document.querySelector('.empty button')
      focus.focus()
    }
  }
}
window.addEventListener('hashchange', refresh)
window.addEventListener('pageshow', refresh)
window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) refresh()
})
refresh()
