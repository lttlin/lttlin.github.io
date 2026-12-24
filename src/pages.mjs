import { tools } from './tools.mjs'
export const host = 'https://lttlin.github.io'
export const git = 'https://github.com/lttlin'
export const pathFor = (tool, lang) => (lang ? '/zh/' : '/') + (tool ? 'tools/' + tool.id.toLowerCase() + '/' : '')
export const url = (tool, lang) => host + pathFor(tool,lang)
export const demo = t => host + '/' + t.id + '/'
export const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const labels = ['en', 'zh-Hans']
export const groups = [['All tools','全部工具'],['Game dev','游戏开发'],['Motion & media','动效与媒体'],['Writing','写作'],['Math','数学']]
export function metadata(t, lang, app = false) {
  const name = t ? t.id : 'lttlin'
  const title = t ? name + ' — ' + t.title[lang] : ['lttlin — Open-source browser tools for developers and creators','lttlin 开源工具箱 · 游戏、动效、媒体、写作与数学'][lang]
  const description = t ? t.pitch[lang] + (lang ? '' : ' ') + t.detail[lang] : ['Nine free, open-source tools that run in your browser. Test a dungeon, make game assets, tune spring animations or inspect video frames. No sign-up.','九款免费开源的浏览器工具。检查关卡、生成游戏素材、调节弹簧动效、逐帧查看视频，或试用中文写作和数学工具，无需注册。'][lang]
  const target = app ? demo(t) : url(t,lang)
  const image = host + '/share/' + name + '.png'
  const alt = t ? t.id + ' · ' + t.title[0] : 'lttlin · Browser tools'
  const data = t ? {
    '@type':'WebApplication', name, url:demo(t), description, operatingSystem:'Any',
    browserRequirements: t.id === 'GameForge' ? 'JavaScript, WebGL 2' : 'JavaScript',
    applicationCategory: ['','DeveloperApplication','MultimediaApplication','UtilitiesApplication','EducationalApplication'][t.group],
    screenshot:image, offers:{'@type':'Offer',price:0,priceCurrency:'USD'}, isAccessibleForFree:true,
    license: git + '/' + t.id + '/blob/main/LICENSE', sameAs:git + '/' + t.id, featureList:t.pitch[lang],
    mainEntityOfPage:url(t,lang)
  } : {
    '@type':'CollectionPage',name:title,url:target,inLanguage:labels[lang],description,
    mainEntity:{'@type':'ItemList',numberOfItems:tools.length,itemListElement:tools.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.id,url:url(a,lang)}))}
  }
  const links = app ? '<link rel="help" href="'+url(t,lang)+'">' : [...labels,'x-default'].map((l,i)=>'<link rel="alternate" hreflang="'+l+'" href="'+url(t,i===1?1:0)+'">').join('\n')
  return `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${target}">
${links}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="lttlin">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${target}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${escape(alt)}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c')}</script>`
}
