import { practice } from './practice.mjs'
import { tutorials } from './tutorials.mjs'
import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import {tools} from './tools.mjs'
import {host, escape, homepage, pathFor, groups, views} from './pages.mjs'
const locked = readFileSync('src/projects.lock','utf8').trim().split('\n')
assert.equal(locked.length, tools.length)
const revisions = new Map(locked.map(line => line.split(' ')))
assert.equal(revisions.size, tools.length)
assert.equal(new Set(tools.map(t => t.id)).size, tools.length)
assert.deepEqual(Object.keys(tutorials).sort(), tools.map(t => t.id).sort())
assert.deepEqual(Object.keys(practice).sort(), tools.map(t => t.id).sort())
assert.equal(new Set(views).size, groups.length)
assert.ok(!views.includes('saved'))
for (const {heading, tagline, description} of homepage) {
  assert.doesNotMatch([heading, tagline, description].join(' '), /\d|\b(?:twenty|nine|toolbox)\b|工具箱|[一二三四五六七八九十]+[个款项]/i)
}
for (const t of tools) {
  const {title,body} = tutorials[t.id]
  for (const pair of [title,body,practice[t.id].title,practice[t.id].body,practice[t.id].alt]) {
    assert.equal(pair.length,2,t.id)
    assert.ok(pair.every(term=>term.trim()),t.id)
    assert.notEqual(pair[0],pair[1],t.id)
  }
  assert.match(revisions.get(t.id), /^[a-f0-9]{40}$/, t.id)
  assert.ok(readFileSync('licenses/'+t.id+'.txt').equals(readFileSync('output/clean/'+t.id+'/LICENSE')), 'Missing license for '+t.id)
  assert.ok(groups[t.group] && t.group > 0)
}
for(const lang of [0,1]){
  const home=readFileSync('.'+pathFor(null,lang)+'index.html','utf8')
  const copy = homepage[lang]
  const intro = home.match(/<div class="wrap intro">([\s\S]*?)<\/div>/)?.[1]
  assert.ok(intro?.includes('<h1>'+escape(copy.heading)+'<span'), 'Homepage heading')
  assert.ok(intro.includes('<p>'+escape(copy.tagline)+'</p>'), 'Homepage tagline')
  assert.ok(home.includes('property="og:image" content="'+host+'/share/'+copy.card+'.png"'))
  for (const view of [...views, 'saved']) assert.equal(home.split('data-view="'+view+'"').length, 2)
  assert.equal(home.split('data-save hidden').length, tools.length+1)
  for (const t of tools) assert.equal(home.split('data-project="'+t.id+'"').length, 2)
  assert.equal(home.split('data-preview data-title=').length, tools.length+1)
  assert.equal(home.split('<dialog class="viewer"').length, 2)
  const cards=[...home.matchAll(/<article data-group="\d+" data-search="([^"]+)" data-project=/g)]
  assert.equal(cards.length,tools.length)
  for(const t of tools){
    const entry=cards.find(card=>card[1].startsWith(t.id.toLowerCase()+' '))
    assert.ok(entry,'Missing card for '+t.id)
    for(const term of [...t.title,...t.detail,...t.example,...t.followUp.title,...t.followUp.body,...tutorials[t.id].title,...tutorials[t.id].body,...practice[t.id].title,...practice[t.id].body]){
      assert.ok(entry[1].includes(escape(term.normalize('NFKC').toLowerCase())),'Stale search index for '+t.id)
    }
    const guide=readFileSync('.'+pathFor(t,lang)+'index.html','utf8')
    assert.ok(guide.includes('<h3>'+escape(t.followUp.title[lang])+'</h3>'), 'Missing second example for '+t.id)
    assert.ok(guide.includes('<p>'+escape(t.followUp.body[lang])+'</p>'), 'Stale second example for '+t.id)
    assert.ok(guide.includes('data-names="'+tools.map(a=>a.id).join(' ')+'"'))
    assert.ok(guide.includes('class="go" data-project="'+t.id+'"'))
    assert.equal(guide.split('data-save hidden').length, 2)
    assert.ok(guide.includes('class="back" data-view="'+views[t.group]+'"'))
    const tip = practice[t.id]
    const suffix = lang && t.zhImage ? '.zh.png' : '.png'
    const screen = '/assets/examples/'+t.id+suffix
    assert.ok(home.includes('data-image="'+screen+'" data-description="'+escape(tip.alt[lang])+'"'), t.id)
    assert.ok(readFileSync('.'+screen).equals(readFileSync('output/clean/'+t.id+'/docs/practice'+suffix)), t.id)
    assert.ok(home.includes('data-title="'+escape(tip.title[lang])+'" data-tip="'+escape(tip.body[lang])+'"'), t.id)
    assert.ok(guide.includes('<h3>'+escape(tip.title[lang])+'</h3><p>'+escape(tip.body[lang])+'</p>'), t.id)
    const example = tutorials[t.id]
    assert.ok(guide.includes('<h2>'+escape(example.title[lang])+'</h2>'),'Missing third example for '+t.id)
    assert.ok(guide.includes('<p>'+escape(example.body[lang])+'</p>'),'Stale third example for '+t.id)
    for (const step of t.steps) assert.ok(guide.includes('<li>'+escape(step[lang])+'</li>'),'Stale step for '+t.id)
    for (const paragraph of [t.answer,t.note]) assert.ok(guide.includes('<p>'+escape(paragraph[lang])+'</p>'),'Stale FAQ for '+t.id)
    const image = '/assets/'+t.id+(lang && t.zhImage ? '.zh' : '')+'.png'
    for (const page of [home,guide]) {
      assert.ok(page.includes('class="preview" src="'+image+'"'), 'Missing localized preview '+image)
    }
    const asset = lang && t.zhImage ? t.zhImage : t.image
    const source = 'output/clean/'+t.id+'/docs/'+asset
    assert.ok(readFileSync('.'+image).equals(readFileSync(source)), 'Outdated preview '+image)
    assert.ok(guide.includes('<p>'+escape(t.detail[lang])+'</p>'),'Stale guide for '+t.id)
  }
}
const pages=[...readFileSync('sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(pages).size, 2+3*tools.length)
const local = p => tools.some(t=>p==='/'+t.id+'/') ? 'output/publish'+p : '.'+p
const titles=new Set()
for(const address of pages){
  const route=address.slice(host.length)
  const file=local(route)+'index.html'
  const html=readFileSync(file,'utf8')
  assert.ok(html.includes('rel="canonical" href="'+address+'"'),route)
  assert.ok(!html.includes('noindex'))
  const schema=JSON.parse(html.match(/application\/ld\+json">([^<]+)/)[1])
  assert.ok(['CollectionPage','WebApplication'].includes(schema['@type']))
  titles.add(html.match(/<title>([^<]+)/)[1])
  if(!file.startsWith('output/')){
    for(const match of html.matchAll(/(?:href|src)="(\/[^"#]+)/g)){
      const item=local(match[1])+(match[1].endsWith('/')?'index.html':'')
      assert.ok(existsSync(item),item)
    }
    assert.equal((html.match(/hreflang="(?:en|zh-Hans|x-default)" href=/g)||[]).length,3)
  }
  const png=readFileSync('.'+html.match(/property="og:image" content="https:\/\/lttlin.github.io([^"]+)/)[1])
  assert.equal(png.readUInt32BE(16),1200)
  assert.equal(png.readUInt32BE(20),630)
  if(process.argv.includes('--live')){
    const response=await fetch(address)
    assert.equal(response.status,200,address)
    assert.equal(await response.text() === html,true,'Outdated page '+address)
  }
}
assert.equal(titles.size,2+2*tools.length)
console.log(pages.length+' pages checked including canonical URLs, structured data, preview dimensions and internal links.')
