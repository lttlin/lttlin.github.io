import { readFileSync,writeFileSync,cpSync,rmSync,mkdirSync } from 'node:fs'
import { metadata } from './pages.mjs'
import { tools } from './tools.mjs'
for(const t of tools){
  const source = 'output/clean/' + t.id + '/dist'
  const publish = 'output/publish/' + t.id
  rmSync(publish,{recursive:true,force:true})
  mkdirSync(publish,{recursive:true})
  cpSync(source,publish,{recursive:true})
  const doc = readFileSync(source + '/index.html','utf8')
  const html = doc.replace(/<meta name="description"[^>]*>/i,'').replace(/<title>[^<]*<\/title>/,()=>metadata(t, /<html lang="zh/.test(doc)?1:0,true))
  if(!html.includes('rel="canonical"') || /(?:src|href)="\/(?!\/)/.test(html)) throw new Error(t.id)
  writeFileSync(publish + '/index.html', html)
  // Keep the standalone build out of search. The primary web version is index.html.
  if(t.id==='GameForge') rmSync(publish + '/GameForge.html')
}
