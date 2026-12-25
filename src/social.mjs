// Render the cards at 1200 by 630 CSS pixels after the site build.
import {tools} from './tools.mjs'
import {escape, homepage, labels} from './pages.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
mkdirSync('output/cards',{recursive:true})
const entries = [...tools.map(tool => ({tool, lang: 0})), ...homepage.map((_, lang) => ({tool: null, lang}))]
for(const {tool: t, lang} of entries){
  const copy = homepage[lang]
  const id = t?.id || copy.card
  const content = t ? `<div class="tag"><img src="/assets/${id}.svg">${id}</div>
  <h1>${t.title[0]}</h1>
  <div class="origin"><img src="/assets/mark.svg">lttlin.github.io</div>
  <img class="screen" src="/assets/${id}.png">` :
  `<div class="brand"><img src="/assets/mark.svg">lttlin</div><h1>${escape(copy.heading)}<span>_</span></h1><p>${escape(copy.tagline)}</p>`
  writeFileSync('output/cards/'+id+'.html',`<!doctype html><html lang="${labels[lang]}"><meta charset="utf-8"><link rel="preload" href="/assets/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <style>
  @font-face{font-family:M;src:url(/assets/manrope.woff2);font-weight:200 800}
  *{box-sizing:border-box}
  body{margin:0;width:1200px;height:630px;background:#0e1226;color:#fff8e8;font-family:M,"PingFang SC",sans-serif;position:relative;overflow:hidden}
  body:before{content:"";position:absolute;inset:auto 0 0;height:360px;background:url(/assets/dusk.svg) bottom center/cover;mask-image:linear-gradient(transparent,black 64%);opacity:.53;z-index:-1}
  .tag,.origin,.brand{display:flex;align-items:center;gap:16px;position:absolute;left:60px;font-size:37px;letter-spacing:-1.7px;font-weight:800}
  .tag,.brand{top:72px}.origin{bottom:70px;font-size:25px;letter-spacing:-.6px;gap:9px}.origin img{width:37px}
  img{width:46px}.screen{position:absolute;left:552px;top:50%;transform:translateY(-50%);width:605px;height:auto;border-radius:17px;box-shadow:0 20px 55px #0005,0 0 0 2px #ffffff19}
  h1{position:absolute;top:152px;left:60px;width:466px;font-size:55px;font-weight:800;letter-spacing:-2.1px;line-height:1.12;margin:0;text-wrap:balance}
  .hub{background:#0b1026 url(/assets/dusk.svg) 76% bottom/auto 540px no-repeat}
  .hub:before{inset:0;height:100%;background:radial-gradient(ellipse 670px 236px at 10% 42%,#121631 20%,transparent 92%),linear-gradient(#090f23 13%,transparent 36%);opacity:1;mask-image:none}
  .hub h1{font-size:82px;width:670px;top:206px}.hub p{position:absolute;font-size:27px;left:60px;top:292px}.hub span{color:#ff8458}
  </style><body class="${t?'tool':'hub'}">${content}</body></html>`)
}
