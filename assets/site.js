const theme = document.querySelector('.theme')
const update = dawn => {
  document.body.classList.toggle('dawn',dawn)
  theme.setAttribute('aria-pressed',String(dawn))
}
theme.hidden = false
try { update(localStorage.getItem('lttlin.sky') === 'dawn') } catch {}
theme.onclick = () => {
  const dawn = !document.body.classList.contains('dawn')
  update(dawn)
  try { localStorage.setItem('lttlin.sky',dawn ? 'dawn' : 'dusk') } catch {}
}
const controls = document.querySelector('.controls')
if(controls){
  const search = controls.querySelector('input')
  const buttons = [...controls.querySelectorAll('[data-filter]')]
  const items = [...document.querySelectorAll('[data-search]')]
  const empty = document.querySelector('.empty')
  const status = document.querySelector('[role=status]')
  const zh = document.documentElement.lang.startsWith('zh')
  let group = '0'
  function filter(){
    const query = search.value.normalize('NFKC').toLowerCase().trim().split(/\s+/)
    let total = 0
    for (const item of items) {
      item.hidden = (group !== '0' && item.dataset.group !== group) || !query.every(word => item.dataset.search.includes(word))
      if (!item.hidden) total++
    }
    empty.hidden = total !== 0
    status.textContent = zh ? '找到 '+total+' 个项目' : total + (total===1?' project':' projects')
    for (const button of buttons) button.setAttribute('aria-pressed',String(group===button.dataset.filter))
  }
  buttons.forEach(button=>button.onclick=()=>{group=button.dataset.filter;filter()})
  search.addEventListener('input',filter)
  document.addEventListener('keydown',e=>{
    if(e.key==='/' && !e.altKey && !e.ctrlKey && !e.metaKey && e.target!==search){
      e.preventDefault()
      search.focus()
    }
  })
  empty.querySelector('button').onclick=()=>{group='0';search.value='';filter();search.focus()}
  controls.hidden=false
  filter()
}
