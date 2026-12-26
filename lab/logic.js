'use strict'

// Only bounded integer parameters enter these examples. Persist them in the URL fragment.
const Lab = (() => {
  const limits = {
    skis: {drop:[4,20,12], pickup:[0,24,0], hold:[0,1,0]},
    reader: {size:[0,4,1], which:[0,1,0]},
    ranking: {rank:[2,100,2], weight:[0,200,100]},
    passages: {overlap:[0,9,3], selected:[0,19,1]},
    budget: {minute:[4,5,4], phase:[0,2,0]},
    transfer: {mask:[0,7,4], last:[0,2,2], repeats:[0,999,0]},
    tokens: {sample:[0,3,0], chosen:[0,12,1]},
    bikes: {quarters:[4,152,128]}
  }
  const ids = Object.keys(limits)
  const clamp = (n,low,high) => Math.min(high, Math.max(low, n))
  function normalize(id, lang, values = {}) {
    const clean = {}
    for (const [k,[low,high,initial]] of Object.entries(limits[id])) {
      const n = values[k]
      clean[k] = Number.isSafeInteger(n) ? clamp(n,low,high) : initial
    }
    if (id === 'ranking') clean.weight = Math.round(clean.weight / 5) * 5
    if (id === 'passages') {
      const rows = samples.passages[lang].steps[clean.overlap]
      clean.selected = Math.min(clean.selected, rows.length-1)
    }
    if (id === 'reader') {
      const count = samples.reader[lang].runs[clean.size].items.length
      if (clean.which >= count) clean.which = 0
    }
    if (id === 'tokens') {
      clean.chosen = Math.min(clean.chosen, samples.tokens[clean.sample].parts.length-1)
    }
    if (id === 'transfer' && !(clean.mask & (1 << clean.last))) {
      clean.last = Math.max(0, Math.floor(Math.log2(clean.mask || 1)))
      clean.repeats = 0
    }
    return clean
  }
  function parse(fragment, fallback = 'en') {
    const [path,query] = fragment.replace(/^#/,'').slice(0,239).split('?')
    const [code,slug] = path.split('/')
    const lang = ['en','pl'].includes(code) ? code : fallback
    const id = ids.includes(slug) ? slug : ids[0]
    const values = Object.create(null)
    for (const [key,value] of new URLSearchParams(ids.includes(slug) ? query : '')) {
      if (/^[0-9]{1,4}$/.test(value)) values[key] = Number(value)
    }
    return {id,lang,values:normalize(id,lang,values)}
  }
  function link(id, lang, values = {}) {
    const params = new URLSearchParams()
    for (const [key,num] of Object.entries(normalize(id,lang,values))) {
      if (num !== limits[id][key][2]) params.set(key,String(num))
    }
    return '#' + lang + '/' + id + (params.toString() ? '?' + params : '')
  }
  function clock(q) {
    const hours = (9 + Math.floor(q / 4)) % 24
    return String(hours).padStart(2,'0') + ':' + String((q % 4) * 15).padStart(2,'0')
  }

  // Each character records the number of pairs occupied in a 15-minute interval.
  function skis({drop,pickup,hold}) {
    const row = samples.occupancy[drop - 4]
    const used = Array.from(hold ? row.withHold : row.regular,Number)
    const clashes = []
    let first = pickup
    for (let q = pickup; q < used.length; q++) {
      if (used[q] < 3) continue
      first = q + 1
      if (clashes.at(-1)?.[1] === q) clashes.at(-1)[1]++
      else clashes.push([q,first])
    }
    return {used, first, clashes, fits:clashes.length === 0}
  }

  // Compare integer numerators so a tie remains exact even at the boundary.
  function ranking({rank,weight}) {
    const common = 100 * 61 * (60 + rank)
    const points = [100 * (60 + rank), (100 + weight) * 61, weight * (60 + rank)]
    const winners = [0,1,2].filter(i => points[i] === Math.max(...points))
    return {points,common,winners}
  }
  function budget({minute,phase}) {
    const held = minute < 5 ? 60 : 0
    const available = 100 - 20 - held
    const accepted = available >= 35
    const actual = 20 + (accepted ? 25 : 0) + (phase ? 40 : 0)
    return {held,available,accepted,actual}
  }
  function receive(state,index) {
    const flag = 1 << index
    const repeated = Boolean(state.mask & flag)
    return {mask:state.mask | flag,last:index,repeats:Math.min(999,state.repeats + Number(repeated))}
  }
  function bytes(mask) {
    return [3,3,1].reduce((sum,length,i) => sum + (mask & (1 << i) ? length : 0),0)
  }
  function bikes({quarters}) {
    const days = Math.ceil(quarters / 96)
    return {days,gdynia:75 * days,zakopane:145 * days}
  }
  return {ids, limits, normalize, parse, link, clock, skis, ranking, budget, receive, bytes, bikes}
})()
