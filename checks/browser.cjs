'use strict'

const { chromium, firefox, webkit } = require('playwright')
const { default: AxeBuilder } = require('@axe-core/playwright')
const assert = require('node:assert/strict')
const base = new URL(process.env.DEMO_URL || 'http://127.0.0.1:8000/')
const ids = ['skis','reader','ranking','passages','budget','transfer','tokens','bikes']
const errorLog = []
let inspected=0,layouts=0,actions=0

async function check(browser,engine,lang,dark) {
  const context = await browser.newContext({
    colorScheme:dark?'dark':'light', locale:lang, reducedMotion:'reduce',
    viewport:{width:1280,height:840}
  })
  const page = await context.newPage()
  page.setDefaultTimeout(7500)
  page.on('pageerror',err=>errorLog.push([engine,lang,err.message]))
  page.on('response',resp=>{
    if(resp.status()>=400)errorLog.push([engine,resp.status(),new URL(resp.url()).pathname])
  })
  page.on('request',req=>{
    const url=new URL(req.url())
    if(!['data:','about:'].includes(url.protocol)&&
      (url.origin!==base.origin||!url.pathname.startsWith(base.pathname)||req.method()!=='GET')) {
      errorLog.push([engine,'unexpected request',req.method(),url.origin,url.pathname])
    }
  })
  const at = sel => page.locator(sel)
  const click = async sel => {await at(sel).click();actions++}
  const press = async (sel,key)=>{await at(sel).press(key);actions++}
  const contains = async (sel,text) => assert.ok((await at(sel).textContent()).includes(text),sel+' '+text+' '+await at(sel).textContent())
  const layout = async(width,id)=>{
    await page.setViewportSize({width,height:844})
    const bad = await page.evaluate(()=>{
      const e=document.documentElement
      const bad=[]
      if(e.scrollWidth>innerWidth)bad.push(`page ${e.scrollWidth} > ${innerWidth}`)
      for(const node of document.querySelectorAll('h1,h2,main a,button,label,.caption,.toggle,#result,.sample-text,.excerpt,.plot-head,#source,.result strong')) {
        if(!node.getClientRects().length)continue
        const box=node.getBoundingClientRect()
        if(box.right>innerWidth+1||box.left< -1||node.scrollWidth>node.clientWidth+2&&node.clientWidth>0)bad.push(node.id||node.className||node.tagName)
      }
      return bad
    })
    assert.deepEqual(bad,[],engine+' '+id+' '+lang+' '+width+'px '+bad.join(','))
    layouts++
  }
  const a11y=async id=>{
    const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    if(report.violations.length)errorLog.push([engine,id,lang,dark,report.violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target),v.nodes[0].failureSummary])])
    inspected++
  }
  try{
    await page.goto(base.href+'#'+lang+'/skis')
    await at('#layout').waitFor({state:'visible'})
    await page.evaluate(()=>document.fonts.ready)
    assert.equal(await at('html').getAttribute('lang'),lang)
    for (const id of ids) {
      if(id!=='skis'){
        if(await at('#menu').isVisible())await click('#menu')
        await click(`#examples a[href="#${lang}/${id}"]`)
      }
      await page.waitForFunction(current=>document.querySelector('#cover').dataset.scene===current,id)
      assert.equal(await at('#examples [aria-current]').count(),1)
      assert.match(await at('#source').getAttribute('href'),/\/blob\/[a-f0-9]{40}\//)
      for(const width of [320,375,530,600,760,768,1024,1051,1280,1440])await layout(width,id)
      await layout(dark?390:1170,id)
      if(id==='skis'){
        await click('#btn-try')
        await contains('#result','12:00–12:15')
        await click('#hold')
        await contains('#result','10:30–11:30')
        const shared=new URL(page.url())
        assert.equal(shared.hash,`#${lang}/skis?drop=13&hold=1`)
        await page.reload()
        await contains('#result','12:00–12:15')
        assert.equal(await at('#hold').isChecked(),true)
        await click('#btn-try')
        assert.equal(await at('#pickup').inputValue(),'13')
        await press('#pickup','ArrowLeft')
        await contains('#result','12:00–12:15')
        await click('#reset')
        await press('#drop','ArrowRight')
        await contains('#result','12:00–12:15')
        assert.equal(await page.evaluate(()=>document.activeElement.id),'drop')
        await click('[data-adjust=drop][data-direction="-1"]')
        await contains('#result','09:00')
      }
      if(id==='reader'){
        await click('#btn-size0')
        await contains('#drawing',lang==='pl'?'52 / 256':'247 / 256')
        await click('#btn-size2')
        await contains('#drawing',lang==='pl'?'dwa razy':'twice')
        await click('#btn-size3')
        await click('#btn-quote1')
        assert.equal(await at('#btn-quote1').getAttribute('aria-pressed'),'true')
        await press('#size','Home')
        assert.equal(await at('#btn-quote1').count(),0)
        await click('#btn-size3')
      }
      if(id==='ranking'){
        await click('#btn-tie')
        await contains('#result','1/61')
        await click('#btn-lower')
        await contains('#result',lang==='pl'?'Mapa':'Trail')
        await press('#weight','End')
        await contains('#result strong',lang==='pl'?'Mapa':'Trail')
        await press('#weight','Home')
        await contains('#result strong',lang==='pl'?'Regulamin':'Rental')
      }
      if(id==='passages'){
        await contains('#result',lang==='pl'?'169':'123')
        await click('#btn-part0')
        await press('#overlap','End')
        await contains('#drawing','[0,')
        await click('#btn-part1')
        await contains('#drawing','108')
      }
      if(id==='budget'){
        await click('#btn-stage')
        await contains('#result','60')
        await click('#btn-minute5')
        await contains('#result','85')
        await click('#btn-stage')
        await contains('#result','85')
      }
      if(id==='transfer'){
        await click('#btn-clear')
        for(const i of [2,0,2]) await click('#btn-ack'+i)
        await contains('#result','4')
        await contains('#result','def')
        await contains('#drawing',lang==='pl'?'57,1':'57.1')
        await click('#btn-ack1')
        await contains('#drawing','100')
      }
      if(id==='tokens'){
        await click('#btn-phrase1')
        await contains('.token-text mark','żół')
        await click('#btn-token0')
        assert.equal(await at('.token-text mark').count(),0)
        await click('#btn-phrase3')
        await contains('.token-text mark','🌿')
        await click('#btn-phrase1')
      }
      if(id==='bikes'){
        await contains('#drawing','290')
        await click('#btn-one')
        await contains('#drawing','145')
        await press('#quarters','ArrowRight')
        await contains('#drawing','290')
        await contains('#value-quarters','09:15')
      }
      await click('#explain-title')
      assert.equal(await at('#notes').isVisible(),true)
      if(engine==='chromium') await a11y(id)
      await layout(320,id)
      await layout(768,id)
      await click('#reset')
    }
    await click('#menu')
    assert.equal(await at('#nav').isVisible(),true)
    await page.keyboard.press('Escape')
    assert.equal(await at('#nav').isVisible(),false)
    await click('#paging [rel=next]')
    await at('[data-scene=skis]').waitFor()
    await page.goBack()
    await at('[data-scene=bikes]').waitFor()
    await click('#btn-more')
    await click(lang==='en'?'#pl':'#en')
    await page.waitForFunction(original=>document.documentElement.lang!==original,lang)
    assert.equal(await at('#quarters').inputValue(),'97')
    await click('#share')
    await page.waitForFunction(()=>!document.getElementById('copy-fallback').hidden||document.getElementById('notice').textContent.length)
    if(await at('#url').isVisible())assert.equal(await at('#url').inputValue(),'https://app.aidamian.uk/portfolio/'+new URL(page.url()).hash)
    console.log(engine,lang,dark?'dark':'light','ok',layouts,'layouts',actions,'actions',inspected,'axe')
  }finally{await context.close()}
}
// Exercise the alternative history and copy paths in an isolated Chromium page.
async function checkFallback(browser) {
  const page=await browser.newPage({viewport:{width:375,height:600}})
  try {
    await page.addInitScript(()=>{
      history.replaceState=()=>{throw new DOMException('Unavailable','SecurityError')}
      let writes=0
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async url=>{
        if(++writes===1) throw new DOMException('Unavailable','NotAllowedError')
        window.copiedURL=url
      }}})
    })
    await page.goto(base.href+'#en/skis')
    const byId=id=>page.locator('#'+id)
    await page.evaluate(()=>{window.initialDrop=document.querySelector('#drop')})
    await byId('drop').press('ArrowRight')
    await page.waitForFunction(()=>location.hash==='#en/skis?drop=13')
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const kept=await page.evaluate(()=>window.initialDrop===document.activeElement&&window.initialDrop===document.querySelector('#drop'))
    await byId('share').click()
    await byId('url').waitFor({state:'visible'})
    await byId('share').click()
    await page.waitForFunction(()=>window.copiedURL && document.querySelector('#notice').textContent==='Copied')
    const hidden=!(await byId('copy-fallback').isVisible())
    const said=await byId('notice').textContent()
    await page.waitForFunction(()=>document.querySelector('#share').textContent.includes('Copy link'),null,{timeout:4800})
    const clear=(await byId('notice').textContent())===''
    await byId('share').click()
    const shared=await page.evaluate(()=>window.copiedURL)
    await page.waitForFunction(()=>document.querySelector('#notice').textContent==='Copied')
    const again=await byId('notice').textContent()
    console.log('clipboard recovery and persistent slider focus', {kept,hidden,clear})
    assert.ok(kept&&hidden&&clear&&said==='Copied'&&again===said&&shared==='https://app.aidamian.uk/portfolio/#en/skis?drop=13')
  } finally {await page.close()}
}

async function run(){
  for(const [name,type] of Object.entries({chromium,firefox,webkit})){
    if(process.env.ENGINE&&name!==process.env.ENGINE)continue
    const browser=await type.launch()
    try{
      if(name==='chromium')await checkFallback(browser)
      for(const lang of ['en','pl'])for(const dark of [false,true])await check(browser,name,lang,dark)
    }finally{await browser.close()}
  }
  assert.ok(layouts>0)
  assert.deepEqual(errorLog,[])
}
run().catch(error=>{
  if(errorLog.length)console.error(JSON.stringify(errorLog.slice(0,4)))
  console.error(error.message.slice(0,1200),error.stack.split('\n').filter(line=>line.includes('browser.cjs')).join('\n'))
  process.exitCode=1
})
