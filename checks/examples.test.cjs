'use strict'

// Load the unmodified browser scripts together, with no DOM shim.
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const lab = path.resolve(__dirname,'../lab')
const code = ['samples','logic','art','lessons'].map(f=>fs.readFileSync(path.join(lab,f+'.js'),'utf8')).join('\n')
const {Lab,Lessons,samples} = require('node:vm').runInNewContext(code+'\n;({Lab,Lessons,samples})',{URLSearchParams})
const langs = ['pl','en']
const all = (n,from=0)=>Array.from({length:n},(_,i)=>i+from)

test('All 850 ski plans match a half-open interval sweep, including held stock',()=>{
  let count=0
  for(const drop of all(17,4)) for(const pickup of all(25)) for(const hold of [0,1]) {
    const v={drop,pickup,hold}
    const planned=Lab.skis(v)
    const bookings=[[0,12],[0,drop],[12,28],[12,28]]
    if(hold) bookings.push([6,10])
    const expected=all(28).map(i=>bookings.filter(([a,b])=>i>=a&&i<b).length)
    assert.deepEqual([...planned.used],expected)
    const blocked=all(28).filter(i=>i>=pickup&&expected[i]===3)
    assert.deepEqual([...planned.clashes.flatMap(([a,b])=>all(b-a,a))],blocked)
    assert.equal(planned.first,blocked.length?blocked.at(-1)+1:pickup)
    assert.ok(planned.first<=Lab.limits.skis.pickup[1])
    assert.equal(planned.fits,blocked.length===0)
    assert.ok(Lab.skis({...v,pickup:planned.first}).fits)
    assert.equal(Lessons.view('skis','en',v).scarce,!planned.fits)
    count++
  }
  assert.equal(count,850)
  assert.equal(Lab.clock(0),'09:00')
  assert.equal(Lab.clock(28),'16:00')
})

test('Ties and winners agree with reciprocal ranks across all 4,059 settings',()=>{
  for(const rank of all(99,2)) for(const step of all(41)) {
    const weight=step*5
    const {points,common,winners}=Lab.ranking({rank,weight})
    const reference=[1/61,1/(60+rank)+(weight/100)/(60+rank),weight/100/61]
    for(const i of [0,1,2]) assert.ok(Math.abs(points[i]/common-reference[i])<1e-14)
    assert.deepEqual([...winners],[0,1,2].filter(i=>Math.abs(reference[i]-Math.max(...reference))<1e-14))
  }
  assert.equal(Lab.ranking({rank:62,weight:100}).winners.length,3)
  assert.deepEqual([...Lab.ranking({rank:63,weight:100}).winners],[0,2])
})

test('Two ledger timelines reject or allow the request and settle the export once',()=>{
  for(const [minute,available,amount] of [[4,20,60],[5,80,85]]){
    const [before,receipt,duplicate]=[0,1,2].map(phase=>Lab.budget({minute,phase}))
    assert.equal(before.available,available)
    assert.equal(before.accepted,minute===5)
    assert.equal(before.actual+40,amount)
    assert.equal(receipt.actual,amount)
    assert.equal(duplicate.actual,amount)
  }
})

test('Transfer counts unique bytes for every order and repeat through depth 7',()=>{
  function visit(history,state) {
    const matched=new Set(history)
    let total=0
    for(const idx of matched)total+=['abc','def','g'][idx].length
    assert.equal(Lab.bytes(state.mask),total)
    assert.equal(state.repeats,history.length-matched.size)
    if(history.length<7) for(const next of [0,1,2]) visit([...history,next],Lab.receive(state,next))
  }
  visit([],{mask:0,last:0,repeats:0})
})

test('Bike tariffs change just after the first 24 hours',()=>{
  for(const quarters of all(149,4)){
    const quote=Lab.bikes({quarters})
    const rate=quarters<=96?1:2
    assert.equal(quote.gdynia,75*rate)
    assert.equal(quote.zakopane,145*rate)
  }
  assert.equal(Lab.clock(96),'09:00')
  assert.equal(Lab.clock(97),'09:15')
  assert.equal(Lab.clock(128),'17:00')
})

test('Both reader snapshots keep original, in-range citations at all five limits',()=>{
  for(const lang of langs) {
    const {runs,sources}=samples.reader[lang]
    assert.deepEqual([...runs.map(r=>r.limit)],[256,320,420,640,1024])
    for(const r of runs) {
      assert.ok(r.bytes<=r.limit)
      assert.ok(r.items.length<=2)
      assert.equal(r.items.length===0,lang==='pl'&&r.limit===256)
      assert.equal(r.omitted+r.items.length,2)
      for(const ref of r.items) {
        const text=sources[ref.source].content
        assert.ok(ref.end<=text.length&&ref.start>=0&&ref.start<ref.end)
        assert.ok(Buffer.byteLength(text.slice(ref.start,ref.end))<=r.bytes)
      }
    }
    assert.equal(runs[0].items.length,lang==='pl'?0:1)
    const passage=(i)=>{
      const {source,start,end}=runs[i].items[0]
      return sources[source].content.slice(start,end)
    }
    assert.match(passage(1),lang==='en'?/east gate/i:/wschodnią bramę/i)
    assert.match(passage(2),lang==='en'?/twice/i:/dwa razy/i)
  }
})

test('All 20 exported layouts reconstruct the original texts without duplicated units',()=>{
  for(const lang of langs){
    const {source,steps}=samples.passages[lang]
    assert.equal(steps.length,10)
    for(const [step,spans] of steps.entries()){
      assert.ok(spans.length>=1&&spans.length<=20)
      let text=''
      for(const [from,to] of spans){
        const overlap=text.length-from
        assert.ok(from>=0&&overlap>=0&&overlap<=step*12&&to<=source.length&&to>text.length&&to-from<=216)
        text+=source.slice(from,to).slice(overlap)
      }
      assert.equal(text,source)
    }
    assert.deepEqual([...steps[3][1]],lang==='en'?[153,312]:[129,334])
  }
})

test('Token markers, Polish IDs, UTF-16 offsets and decoded text agree',()=>{
  for(const {text,decoded,parts} of samples.tokens){
    assert.equal(decoded,text)
    assert.ok(parts.length>=2&&parts.length<=13)
    assert.equal(parts[0].special,true)
    assert.equal(parts.at(-1).special,true)
    for(const token of parts) {
      assert.ok(token.start>=0&&token.end>=token.start&&token.end<=text.length)
      assert.ok(text.slice(token.start,token.end).isWellFormed())
    }
  }
  assert.deepEqual([...samples.tokens[0].parts.map(p=>p.id)],[0,240963,17,124894,2])
  assert.equal(samples.tokens[1].parts.length,13)
  const leaf=samples.tokens[3].parts.find(p=>p.piece==='🌿')
  assert.deepEqual([leaf.start,leaf.end],[0,2])
})

test('Links round-trip at boundaries for both languages. Malformed fragments stay usable.',()=>{
  for(const lang of langs) for(const id of Lab.ids){
    for(const i of [0,1,2]){
      const v=Lab.normalize(id,lang,Object.fromEntries(Object.entries(Lab.limits[id]).map(([k,a])=>[k,a[i]])))
      const hash=Lab.link(id,lang,v)
      const parsed=Lab.parse(hash)
      assert.equal(parsed.id,id)
      assert.equal(parsed.lang,lang)
      assert.deepEqual(parsed.values,v)
      const lesson=Lessons.view(id,lang,v)
      for(const key of ['title','story','adjust','controls','drawing','outcome','reason','detail','proof']){
        assert.ok(lesson[key].length)
        assert.doesNotMatch(lesson[key],/undefined|NaN|\bnull\b/)
      }
      assert.match(Lessons.source(id),/^https:\/\/github.com\/DamianTarnowski\/[\w-]+\/blob\/[a-f0-9]{40}\//)
    }
  }
  assert.equal(Lab.parse('#en/not-a-project').id,'skis')
  assert.equal(Lab.parse('#en/typo?drop=13').values.drop,12)
  assert.equal(Lab.parse('pl/skis?drop=13').values.drop,13)
  assert.equal(Lab.parse('#pl/skis?drop=-2').values.drop,12)
  assert.equal(Lab.parse('#pl/skis?drop=11111').values.drop,12)
  assert.equal(Lab.parse('#pl/skis?drop=foo').values.drop,12)
  assert.equal(Lab.parse('#en/ranking?weight=123').values.weight,125)
  assert.equal(Lab.parse('#pl/reader?size=0&which=1').values.which,0)
  assert.equal(Lab.parse('#en/tokens?sample=99&chosen=999').values.chosen,6)
})
