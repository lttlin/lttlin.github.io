import { practice } from './practice.mjs'
import { tutorials } from './tutorials.mjs'
import { readFileSync,writeFileSync,copyFileSync,mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { tools } from './tools.mjs'
import { host, git, pathFor, url, demo, escape, labels, groups, views, homepage, metadata } from './pages.mjs'

function write(file, value) {
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,value)
}
function asset(file,to) { copyFileSync(file, 'assets/'+to) }
mkdirSync('licenses',{recursive:true})
mkdirSync('assets/examples',{recursive:true})
const appRoot = 'output/clean/'
for (const t of tools) {
  const src = appRoot+t.id+'/'
  copyFileSync(src+'LICENSE','licenses/'+t.id+'.txt')
  asset(src+'docs/'+t.image,t.id+'.png')
  if (t.zhImage) asset(src+'docs/'+t.zhImage,t.id+'.zh.png')
  asset(src+'docs/practice.png','examples/'+t.id+'.png')
  if (t.zhImage) asset(src+'docs/practice.zh.png','examples/'+t.id+'.zh.png')
  if (t.icon) asset(src+t.icon,t.id+'.svg')
  else {
    const icon = readFileSync(src+'index.html','utf8').match(/data:image\/svg\+xml,([^"]+)/)
    write('assets/'+t.id+'.svg', decodeURIComponent(icon[1]))
  }
}
const faces = appRoot+'ProofKite/dist/'
asset(faces+'Manrope-OFL.txt','Manrope-OFL.txt')
const css = execFileSync('sh',['-c','printf %s '+faces+'assets/manrope-latin-wght*.woff2'],{encoding:'utf8'})
asset(css,'manrope.woff2')
for(const [key,seed] of [['dusk','lttlin'],['dawn','lttLin']]){
  write('assets/'+key+'.svg',execFileSync(process.execPath,['src/landscape.mjs',seed]))
}
const paths = {
  close: 'm6 6 12 12M6 18 18 6',
  expand: 'M14 4h6v6M4 14v6h6M20 4l-6.5 6.5M4 20l6.5-6.5',
  bookmark: 'M6 3.75h12v16.5l-6-3.85-6 3.85z',
  external:'M6 18 18 6M7 6h11v11', arrow:'M4 12h16m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6',
  search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  globe:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'
}
const icon = key => `<svg class="ico icon-${key}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`
const brand = '<img width="35" height="35" src="/assets/mark.svg" alt="">lttlin'
function header(t,l) {
  return `<header class="wrap"><a class="brand" href="${pathFor(null,l)}">${brand}</a>
<nav aria-label="${l?'导航':'Navigation'}">
<a href="${pathFor(t,1-l)}" hreflang="${labels[1-l]}" lang="${labels[1-l]}">${icon('globe')}${l?'English':'中文'}</a>
<a href="${git}">GitHub ${icon('external')}</a>
<button class="theme" hidden aria-label="${l?'切换晨昏场景':'Toggle dawn landscape'}" aria-pressed="false" title="${l?'切换晨昏场景':'Toggle dawn landscape'}">${icon('sun')}${icon('moon')}</button>
</nav></header>`
}
function shell(t,l,body){
  return `<!doctype html>
<html lang="${labels[l]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0d1225">
<meta name="referrer" content="strict-origin-when-cross-origin">
${metadata(t,l)}
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="preload" href="/assets/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script defer src="/assets/site.js"></script>
</head>
<body class="${t?'guide':'home'}">
<a class="skip" href="#content">${l?'跳到主要内容':'Skip to content'}</a>
${body}
<footer class="wrap"><a class="brand" href="${pathFor(null,l)}">${brand}</a><span>${l?'无需注册，浏览器里直接用':'Runs in your browser · No sign-up'}</span><a href="${git}/lttlin.github.io">${l?'网站源码':'Site source'} ${icon('external')}</a></footer>
</body></html>\n`
}
const logo = t => `<img src="/assets/${t.id}.svg" width="26" height="26" alt="">`
const cover = (t,l,loading='eager') => `<img loading="${loading}" class="preview" src="/assets/${t.id}${l && t.zhImage ? '.zh' : ''}.png" alt="${escape(t.id+' · '+t.title[l])}">`
const bookmark = (t,l) => `<button type="button" data-save hidden aria-label="${l?'收藏 '+t.id:'Save '+t.id}" aria-pressed="false">${icon('bookmark')}</button>`
const storageNotice = l => `<p class="storage-note" hidden role="status">${l?'浏览器无法保存收藏。收藏只在当前页面有效。':'Your browser could not save bookmarks. They will last until you leave this page.'}</p>
<div class="sr" role="status" aria-atomic="true"></div>`
function viewer(l) {
  return `<dialog class="viewer" aria-labelledby="viewer-name">
<div class="viewer-bar">
<h2 id="viewer-name" aria-live="polite" aria-atomic="true"></h2>
<div class="modes" role="group" aria-label="${l?'截图内容':'Screenshot'}">
<button type="button" data-example="yes" aria-pressed="true">${l?'操作示例':'Example'}</button>
<button type="button" data-example="no" aria-pressed="false">${l?'工作区':'Workspace'}</button>
</div>
<div class="browse">
<button type="button" data-step="-1" aria-label="${l?'上一个作品':'Previous project'}" aria-keyshortcuts="ArrowLeft">${icon('back')}</button>
<span class="position"></span>
<button type="button" data-step="1" aria-label="${l?'下一个作品':'Next project'}" aria-keyshortcuts="ArrowRight">${icon('arrow')}</button>
</div>
<button type="button" class="dismiss" autofocus aria-label="${l?'关闭预览':'Close preview'}">${icon('close')}</button>
</div>
<div class="viewer-body">
<div class="canvas" role="region" aria-label="${l?'项目截图':'Project screenshot'}"><button class="zoom" type="button" aria-pressed="false" aria-label="${l?'原尺寸查看截图':'Show full-size screenshot'}"><img alt="" draggable="false"></button></div>
<div class="viewer-caption">
<div><h3></h3><p></p></div>
<div class="viewer-links"><a class="viewer-guide">${l?'示例与用法':'Quick guide'} ${icon('arrow')}</a>
<a class="viewer-open">${l?'打开项目':'Open project'} ${icon('external')}</a></div>
</div></div></dialog>`
}

function card(t,l,i){
  const tip = practice[t.id]
  const terms = [t.id, ...t.title, ...t.pitch, ...t.detail, ...t.example, ...t.followUp.title, ...t.followUp.body, ...tutorials[t.id].title, ...tutorials[t.id].body, ...tip.title, ...tip.body, t.topics, t.former || '']
  const index = terms.join(' ').normalize('NFKC').toLowerCase()
  return `<article data-group="${t.group}" data-search="${escape(index)}" data-project="${t.id}">
<div class="cover"><a class="screen" href="/${t.id}/" aria-label="${l?'打开':'Launch '}${t.id}">${cover(t,l,i<3?'eager':'lazy')}<span>${l?'打开项目':'Open project'} ${icon('external')}</span></a>
<button type="button" hidden data-preview data-title="${escape(tip.title[l])}" data-tip="${escape(tip.body[l])}" data-image="/assets/examples/${t.id}${l && t.zhImage ? '.zh' : ''}.png" data-description="${escape(tip.alt[l])}" aria-haspopup="dialog" aria-label="${l?'预览 ':'Preview '}${t.id}" title="${l?'预览与示例':'Preview and example'}">${icon('expand')}</button></div>
<h2><a href="/${t.id}/">${logo(t)}${t.id}${icon('external')}</a></h2>
<p>${escape(t.pitch[l])}</p>
<div class="actions"><a data-guide href="${pathFor(t,l)}">${l?'示例与用法':'Quick guide'} ${icon('arrow')}</a><a href="${git}/${t.id}">${icon('code')}${l?'源码':'Source'}</a>
${bookmark(t,l)}</div>
</article>`
}
function home(l) {
  const placeholder = l?'搜索项目':'Find a project'
  return shell(null,l,`<div class="sky">
${header(null,l)}
<div class="wrap intro">
<h1>${escape(homepage[l].heading)}<span class="cursor" aria-hidden="true"></span></h1>
<p>${escape(homepage[l].tagline)}</p>
</div></div>
<main class="wrap" id="content">
<div class="controls" hidden>
<div class="groups" role="group" aria-label="${l?'按类别筛选':'Filter by category'}">${groups.map((g,i)=>`<button data-filter="${i}" data-view="${views[i]}" aria-pressed="${!i}">${g[l]}</button>`).join('')}</div>
<div class="find">
<label class="search">${icon('search')}<input type="search" aria-label="${placeholder}" placeholder="${placeholder}" autocomplete="off" aria-keyshortcuts="/" spellcheck="false"><kbd>/</kbd></label>
<button type="button" class="saved" data-filter="saved" data-view="saved" aria-pressed="false">${icon('bookmark')}${l?'已收藏':'Saved'}</button>
</div></div>
${storageNotice(l)}
<div class="gallery">${tools.map((t,i)=>card(t,l,i)).join('\n')}</div>
<div class="empty" hidden><p>${l?'没有找到匹配的项目。':'No projects match this search.'}</p><button>${l?'查看全部项目':'Show all projects'}</button></div>
${viewer(l)}
<noscript><p>${l?'阅读用法无需 JavaScript，体验项目时请启用。':'Enable JavaScript to run the projects. Guides work without it.'}</p></noscript>
</main>`)
}
function guide(t,l) {
  const example = tutorials[t.id]
  const tip = practice[t.id]
  const next = tools.filter(x=>x!==t && x.group===t.group).concat(tools.filter(x=>x!==t && x.group!==t.group)).slice(0,2)
  return shell(t,l,`<div class="sky">${header(t,l)}</div>
<main id="content" class="wrap" data-names="${tools.map(a=>a.id).join(' ')}">
<a class="back" data-view="${views[t.group]}" data-group-label="${escape(groups[t.group][l])}" href="${pathFor(null,l)}#content">${icon('back')}<span>${groups[0][l]}</span></a>
<div class="split"><section>
<h1>${logo(t)}${t.id}</h1>
<h2>${t.title[l]}</h2>
<p>${escape(t.detail[l])}</p>
<div class="go" data-project="${t.id}"><a href="/${t.id}/">${l?'打开项目':'Open project'} ${icon('external')}</a><a href="${git}/${t.id}">${icon('code')} GitHub</a>${bookmark(t,l)}</div>
${storageNotice(l)}</section>
<a class="screen" href="/${t.id}/">${cover(t,l)}</a></div>
<div class="reading"><section><h2>${escape(t.example[l])}</h2><ol>${t.steps.map(s=>'<li>'+escape(s[l])+'</li>').join('')}</ol>
<h3>${escape(t.followUp.title[l])}</h3>
<p>${escape(t.followUp.body[l])}</p>
<h3>${escape(tip.title[l])}</h3><p>${escape(tip.body[l])}</p></section>
<section><h2>${escape(example.title[l])}</h2>
<p>${escape(example.body[l])}</p>
<h3>${escape(t.question[l])}</h3><p>${escape(t.answer[l])}</p><p>${escape(t.note[l])}</p></section></div>
<aside><strong>${l?'继续探索':'More projects'}</strong>${next.map(a=>`<a href="${pathFor(a,l)}">${a.id} ${icon('arrow')}</a>`).join('')}</aside>
</main>`)
}
const entries=[]
for(const l of [0,1]){
  for(const t of [null,...tools]){
    write('.'+pathFor(t,l)+'index.html', t?guide(t,l):home(l))
    entries.push(url(t,l))
  }
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.concat(tools.map(demo)).map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')
write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+host+'/sitemap.xml\n')
write('llms.txt','# Side Projects · lttlin\n\n> Open-source projects that run in the browser. Use the guides below for examples and limits.\n\n## Guides\n\n'+tools.map(t=>`- [${t.id}](${url(t,0)}): ${t.title[0]}. [Run](${demo(t)}) · [中文](${url(t,1)}) · [Source](${git}/${t.id})`).join('\n')+'\n')
write('.nojekyll','\n')
write('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found · lttlin</title><link rel="stylesheet" href="/assets/site.css"><main class="wrap missing"><h1>404</h1><p>Page not found · 未找到页面</p><a href="/">Browse projects →</a>　<a href="/zh/">查看作品 →</a></main></html>')

// Keep direct links, shared presets and older bilingual guides working.
for(const tool of tools.filter(t=>t.former)){
  const old=tool.former
  for(const [file,to] of [[old+'/', '/'+tool.id+'/'],['tools/'+old.toLowerCase()+'/',pathFor(tool,0)],['zh/tools/'+old.toLowerCase()+'/',pathFor(tool,1)]]){
    write(file+'index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+old+' → '+tool.id+'</title><meta name="robots" content="noindex"><link rel="canonical" href="'+host+to+'"><script>location.replace("'+to+'"+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url='+to+'"></noscript><a href="'+to+'">Continue to '+tool.id+'</a></html>')
  }
}
