'use strict';

(()=>{
  const $ = id => document.getElementById(id)
  const {icon} = Art
  const getLang = () => navigator.language?.startsWith('pl') ? 'pl' : 'en'
  let route = Lab.parse(location.hash,getLang())
  const t = (en,pl) => route.lang==='pl' ? pl : en
  const href = (id,values) => Lab.link(id,route.lang,values)
  const jump = id => href(id,id===route.id?route.values:{})
  let lastCopy = 0

  function closeMenu() {
    $('menu').setAttribute('aria-expanded','false')
    $('rail').classList.remove('open')
  }
  function shell() {
    const {lang,id,values} = route
    const n = Lab.ids.indexOf(id)
    const nav = $('examples')
    document.documentElement.lang = lang
    $('skip').textContent = t('Skip to example','Przejdź do przykładu')
    $('descriptor').textContent = t('Interactive portfolio','Interaktywne portfolio')
    $('github').innerHTML = 'GitHub'+icon('out')
    $('language').setAttribute('aria-label',t('Language','Język'))
    for (const code of ['pl','en']) {
      const current = lang===code
      $(code).href=Lab.link(id,code,values)
      if(current) $(code).setAttribute('aria-current','true')
      else $(code).removeAttribute('aria-current')
    }
    $('menu').innerHTML = `${icon('menu')} ${t('Examples','Przykłady')} <b>${n+1} / ${Lab.ids.length}</b>${icon('down')}`
    $('nav').setAttribute('aria-label',t('Examples','Przykłady'))
    $('nav-head').textContent = t('Eight examples','Osiem przykładów')
    nav.innerHTML = Lab.ids.map(slug =>
      `<li><a href="${jump(slug)}" ${id===slug?'aria-current="page"':''}>
        ${icon(slug)}<span>${Lessons.label(slug,lang)}</span></a></li>`).join('')
    $('reading').innerHTML = `<h2 class="eyebrow">${t('Research','Badania')}</h2>
      <a href="https://github.com/DamianTarnowski/slad/blob/main/docs/reader-guide.md">Ślad ${icon('out')}</a>
      <a href="https://github.com/DamianTarnowski/zakwas/blob/main/docs/reader-guide.md">Zakwas ${icon('out')}</a>`
    $('cover').dataset.scene = id
    $('scene').innerHTML = Art.scene(id)
    $('project').innerHTML = `<span>0${n+1} / 08</span> <b>${Lessons.entries[id][0]}</b>`
    $('reset').innerHTML = icon('reset')+t('Reset','Od nowa')
    $('explain-title').innerHTML = icon('read')+t('How it works','Jak to działa')+icon('down')
    $('source').href=Lessons.source(id)
    $('source').innerHTML = icon('code')+t('View source','Zobacz źródło')
    $('share').innerHTML=icon('copy')+t('Copy link','Kopiuj link')
    $('copy-label').textContent=t('Copy this link','Skopiuj ten odnośnik')
    $('paging').setAttribute('aria-label',t('Other examples','Pozostałe przykłady'))
    const before = Lab.ids.at(n-1)
    const after = Lab.ids[(n+1)%Lab.ids.length]
    $('paging').innerHTML = `<a href="${href(before)}" rel="prev">${icon('back')}<span>${Lessons.label(before,lang)}</span></a>
      <a href="${href(after)}" rel="next"><span>${Lessons.label(after,lang)}</span>${icon('next')}</a>`
    $('privacy').textContent=t('Runs in your browser. No sign-in or model calls.','Działa w przeglądarce. Bez konta i wywołań modelu.')
    $('how').innerHTML=t('Data and checks','Dane i testy')+icon('out')
    update(true)
  }

  // While dragging, keep the actual range input (and its pointer capture) in place.
  function controls(html,keepInputs) {
    const root = $('controls')
    if (!keepInputs) {
      root.innerHTML=html
    } else {
      const template=document.createElement('template')
      template.innerHTML=html
      for(const [i,child] of Array.from(template.content.children).entries()) {
        const previous=root.children[i]
        if (child.classList.contains('scale')) {
          const old=previous.querySelector('input'), next=child.querySelector('input')
          const value=next.getAttribute('aria-valuetext')
          old.setAttribute('aria-valuetext',value)
          old.value=next.value
          $('value-'+old.id).textContent=value
          for (const b of previous.querySelectorAll('button')) {
            const fresh = child.querySelector(`[data-direction="${b.dataset.direction}"]`)
            b.setAttribute('aria-disabled',fresh.getAttribute('aria-disabled'))
          }
        } else if (!child.classList.contains('toggle')) previous.replaceWith(child)
      }
    }
    for (const r of root.querySelectorAll('input[type=range]')) {
      r.style.setProperty('--pos',100*(r.valueAsNumber-r.min)/(r.max-r.min)+'%')
    }
  }

  function update(newPage=false,keepInputs=false) {
    const {id,lang,values} = route
    const data=Lessons.view(id,lang,values)
    if(newPage) {
      $('question').textContent=data.title
      document.title=data.title+' · Damian Tarnowski'
      $('premise').textContent=data.story
      $('adjust').textContent=data.adjust
    }
    const focus=document.activeElement
    const focusId=focus?.id
    controls(data.controls,keepInputs)
    $('drawing').innerHTML=data.drawing
    for(const node of $('drawing').querySelectorAll('[data-width]')) {
      node.style.width=node.dataset.width+'%'
      node.style.left=node.dataset.left+'%'
    }
    $('result').classList.toggle('clash',!!data.scarce)
    const answer=document.createElement('strong')
    answer.textContent=data.outcome
    const reason=document.createElement('span')
    reason.textContent=data.reason
    $('result').replaceChildren(answer,reason)
    $('notes').innerHTML=`<p>${data.detail}</p>${data.appendix||''}<p>${data.proof}</p>`
    if(!newPage && focusId && !focus.isConnected) $(focusId)?.focus({preventScroll:true})
    lastCopy++
    $('copy-fallback').hidden=true
    $('notice').textContent=''
    $('share').innerHTML=icon('copy')+t('Copy link','Kopiuj link')
    for (const code of ['pl','en']) $(code).href=Lab.link(id,code,values)
    $('examples').querySelector('[aria-current]').href=jump(id)
  }

  function setValues(values,keepInputs=false) {
    route.values=Lab.normalize(route.id,route.lang,values)
    const hash=jump(route.id)
    if(location.hash!==hash) {
      try {history.replaceState(null,'',hash)}
      catch {location.replace(hash)}
    }
    update(false,keepInputs)
  }

  function adjust(key,num) {
    const values={...route.values,[key]:num}
    if(key==='size') values.which=0
    setValues(values,true)
  }

  $('panel').addEventListener('input',e=>{
    const input=e.target
    if(input.type==='range') adjust(input.id,input.valueAsNumber)
    if(input.type==='checkbox') adjust(input.id,Number(input.checked))
  })
  $('panel').addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button || button.getAttribute('aria-disabled')==='true') return
    const {patch,adjust:key,direction}=button.dataset
    if(key) adjust(key,route.values[key]+Number(direction)*Number($(key).step))
    if(patch) setValues({...route.values,...JSON.parse(patch)})
  })
  $('reset').addEventListener('click',()=>setValues({}))
  $('menu').addEventListener('click',()=>{
    const open=$('rail').classList.toggle('open')
    $('menu').setAttribute('aria-expanded',String(open))
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && $('rail').classList.contains('open')) {
      closeMenu()
      $('menu').focus()
    }
  })
  $('examples').addEventListener('click',e=>{
    const a=e.target.closest('a[aria-current]')
    if(!a || e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    closeMenu()
    $('workspace').focus({preventScroll:true})
    window.scrollTo(0,0)
  })
  $('skip').addEventListener('click',e=>{
    e.preventDefault()
    closeMenu()
    $('workspace').focus()
  })
  window.addEventListener('hashchange',()=>{
    // location.replace also sends hashchange when replaceState is rate-limited.
    // The control just rendered this same state. Keep its input and pointer capture.
    if(location.hash===jump(route.id)) return
    const old=route
    route=Lab.parse(location.hash,getLang())
    if(route.id===old.id && route.lang===old.lang) {
      update()
      return
    }
    closeMenu()
    if(route.id!==old.id) $('explain').open=false
    shell()
    if(route.id!==old.id) {
      $('workspace').focus({preventScroll:true})
      window.scrollTo(0,0)
    }
  })
  $('share').addEventListener('click',async()=>{
    const epoch=++lastCopy
    $('notice').textContent=''
    $('copy-fallback').hidden=true
    const url='https://app.aidamian.uk/portfolio/'+jump(route.id)
    try {
      await navigator.clipboard.writeText(url)
      if(epoch!==lastCopy) return
      const msg=t('Copied','Skopiowano')
      requestAnimationFrame(()=>{
        if(epoch===lastCopy) $('notice').textContent=msg
      })
      $('share').innerHTML=icon('copy')+msg
      setTimeout(()=>{
        if(epoch!==lastCopy) return
        $('notice').textContent=''
        $('share').innerHTML=icon('copy')+t('Copy link','Kopiuj link')
      },2400)
    } catch {
      if(epoch!==lastCopy) return
      $('share').innerHTML=icon('copy')+t('Copy link','Kopiuj link')
      $('url').value=url
      $('copy-fallback').hidden=false
      $('url').focus()
      $('url').select()
    }
  })

  shell()
  $('fallback').hidden=true
  $('layout').hidden=false
})()
