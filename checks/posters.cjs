'use strict'

// Optional. Rebuild the two GitHub illustrations and the social preview after artwork changes.
const path = require('node:path')
const fs = require('node:fs/promises')
const {chromium} = require('playwright')
const {runInNewContext} = require('node:vm')
const root = path.resolve(__dirname,'..')

function schedule(art,pl) {
  const t=(en,other)=>pl?other:en
  const pair = t('2 pairs','2 pary')
  const caption = t('One pair free all day','Jedna para wolna cały dzień')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="300" viewBox="0 0 840 252" role="img" aria-labelledby="name description" lang="${pl?'pl':'en'}">
<title id="name">${caption}</title>
<desc id="description">${t('The two morning rentals end at noon, when two afternoon rentals start. Joanna can ski from 09:00 to 16:00.', 'Dwa poranne wynajmy kończą się w południe, gdy zaczynają się dwa popołudniowe. Joanna może jeździć od 09:00 do 16:00.')}</desc>
<defs>
  <clipPath id="frame"><rect width="840" height="252" rx="20"/></clipPath>
  <linearGradient id="fade"><stop stop-color="#ddecf0"/><stop offset="1" stop-color="#ddecf0" stop-opacity="0"/></linearGradient>
</defs>
<g clip-path="url(#frame)">
  <rect width="840" height="252" fill="#ddecf0"/>
  <g transform="translate(390 0) scale(1.05)">${art}</g>
  <rect width="430" height="252" fill="#ddecf0"/>
  <rect x="429" width="106" height="252" fill="url(#fade)"/>
</g>
<g font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24" font-weight="600" fill="#112f40">
  <text x="30" y="46">09:00</text><text x="198" y="46" text-anchor="middle">12:00</text><text x="422" y="46" text-anchor="end">16:00</text>
  <path d="M30 59H422 M30 55v11 M86 59v6 M142 59v6 M198 55v11 M254 59v6 M310 59v6 M366 59v6 M422 55v11" stroke="#326070" stroke-width="2" fill="none"/>
  <rect x="30" y="76" width="165" height="51" rx="8" fill="#116e66"/>
  <rect x="201" y="76" width="221" height="51" rx="8" fill="#385e9a"/>
  <g text-anchor="middle">
    <text x="112" y="110" fill="white">${pair}</text>
    <text x="312" y="110" fill="white">${pair}</text>
    <rect x="30" y="136" width="392" height="51" rx="8" fill="#ffb562"/>
    <text x="226" y="170">${caption}</text>
  </g>
  <path d="M31 204v23l18-11.5z" fill="#143a44"/>
  <text x="61" y="224" font-size="22">${t('Try a 12:15 return','Sprawdź zwrot o 12:15')}</text>
</g>
</svg>
`
}
async function main(){
  const file = name=>path.join(root,'lab',name)
  const arts=await fs.readFile(file('art.js'),'utf8')
  const art=runInNewContext(arts+'\nArt.scene("skis")')
  const shape=art.slice(art.indexOf('>')+1,-6)
  for(const lang of ['en','pl']){
    await fs.writeFile(path.join(root,'assets','availability-'+lang+'.svg'),schedule(shape,lang==='pl'))
  }
  const font=(await fs.readFile(file('outfit.woff2'))).toString('base64')
  const mark=(await fs.readFile(file('mark.svg'),'utf8'))
  const browser=await chromium.launch()
  try {
    const page=await browser.newPage({viewport:{width:1200,height:630}})
    await page.setContent(`<!doctype html><meta charset="UTF-8"><title>Eight examples</title>
      <style>
        @font-face { font-family: Outfit; src: url('data:font/woff2;base64,${font}') }
        body {margin:0;background:#ddecf0;color:#112f40;font-family:Outfit,sans-serif}
        #alps {position:absolute;bottom:0;right:0;width:815px;mask-image:linear-gradient(to right,transparent,#000 36%)}
        #alps svg {display:block}
        main {position:relative;padding:65px 68px}
        header {font-size:32px;font-weight:625;display:flex;align-items:center;gap:16px;letter-spacing:-.7px}
        header svg{width:58px}
        h1 {font-size:85px;letter-spacing:-4px;line-height:1;font-weight:715;margin:68px 0 45px}
        p {font-size:28px;line-height:1.35;max-width:440px;margin:0}
      </style>
      <div id="alps">${art}</div><main><header>${mark}Damian Tarnowski</header>
      <h1>Eight interactive<br>examples</h1>
      <p>Can three pairs of skis serve five people? Shift one return by 15 minutes and see.</p></main>`)
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:file('cover.png')})
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
