import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import {tools} from './tools.mjs'
import {host} from './pages.mjs'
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
