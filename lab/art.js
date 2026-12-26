'use strict'

const Art = (()=>{
  const svg = (view, body) => `<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`
  const paths = {
    skis: 'M2 19 10 5l5 8 3-4 5 10H2ZM7 11l3 2 2-2',
    reader: 'M4 20h16M6 20v-6a6 6 0 0 1 12 0v6M4 15h16M13 8l5-5 3 3-4.5 4.5M11 20v-2h2v2',
    ranking: 'M3 5h18l-3 3 3 3H3zM5 11v10M5 16h10m-3-3 3 3-3 3',
    passages: 'M5 3h10l4 4v14H5zM14 3v5h5M8 11h7M8 14h8M8 17h4',
    budget: 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM12 7v5l3 2',
    transfer: 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v3',
    tokens: 'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18',
    bikes: 'M10 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm12 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM6 16l4-8 4 8H6Zm12 0-4-12h3M8 8h7M9 5H6',
    back: 'M20 12H4m7-7-7 7 7 7', next:'M4 12h16m-7-7 7 7-7 7',
    down: 'm6 9 6 6 6-6', out: 'M6 18 18 6M7 6h11v11',
    code: 'm7 6-5 6 5 6m10 0 5-6-5-6M14 4l-4 16',
    reset: 'M4.6 8a8.5 8.5 0 1 1 .3 8M4 3v6h6',
    copy: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
    clock: 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM12 7v5l3 2',
    plus: 'M5 12h14M12 5v14', minus:'M5 12h14', menu:'M4 6h16M4 12h16M4 18h16',
    read: 'M3 4q6-2 9 1 3-3 9-1v15q-6-2-9 1-3-3-9-1zM12 5v15',
    flag: 'M5 21V4m0 1c5-5 9 4 15-1v10c-6 5-10-4-15 1',
    pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
    bell:'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 20c1 2 3 2 4 0'
  }
  const icon = id => svg('0 0 24 24',`<path d="${paths[id]}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>`)
  const repeat = (count, draw) => Array.from({length:count},(_,i) => draw(i)).join('')
  const group = (x,y,k,shapes) => `<g transform="translate(${x} ${y}) scale(${k})">${shapes}</g>`
  const fill = (d, color) => `<path d="${d}" fill="${color}"/>`
  const line = (d, stroke='#133e4a', w=2) => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`
  const circle = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const rect = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const ink='#0f3845', ivory='#fffcf0', orange='#fa632c', pine='#11605d', blue='#33789b'
  function forest(x,y,n,h,width,paint,tilt) {
    return repeat(n,i => {
      const t = i/(n-1)
      const size = h * (.52 + .48 * Math.sin(i*9.73+1)**2)
      const base = y + t*tilt + 3*Math.sin(i*3.47)
      return group(x+t*width,base,size/60,fill('M-3 1v-8h-12l9-17h-6l9-16h-5l8-21 8 21H3l9 16H6l9 17H3v8Z',paint))
    })
  }
  function ridge(x,y,k,shade,shadow,snow=ivory) {
    return group(x,y,k,
      fill('M-165 158-64 61-52 60-8 7 0 0 7 4 39 47 43 45 95 92 157 158Z',shade)+
      fill('M0 0 7 4 39 47 43 45 95 92 157 158H40L-5 62 3 37Z',shadow)+
      fill('M-54 62-8 7 0 0 7 4 39 47 43 45 65 65 38 55 18 34 21 51 3 26-21 57-18 40-30 47-42 68-43 56Z',snow)+
      fill('M-45 75-19 53-32 84-30 68ZM-67 81-48 62-50 72ZM7 48 30 88 16 79Z',snow))
  }
  function cableCar(x,y,k,body=orange) {
    return group(x,y,k,
      line('M-4 1v8h6v9M-14 18H15',ink,3.8)+line('M-10 3 9-3',ink,5)+
      rect(-29,18,58,50,12,body)+rect(-27,24,54,24,6,ink)+
      fill('M-23 27h13l-12 16h-1zm26 0h8L-1 44h-8Z','#71b6c1')+
      line('M-9 24v24M10 24v24',body,3)+line('M-23 53h46',ivory,3)+
      line('M-18 71h36',ink,4)+rect(7,58,9,4,2,ivory))
  }
  function winter() {
    return circle(273,75,47,'#ffb150')+
      fill('M0 194 72 115 97 128 157 80 273 177 441 113V263H0Z','#accfd7')+
      ridge(365,57,1.3,'#7fadc0','#4783a0')+ridge(184,52,1.32,'#5597af','#226380')+
      fill('M-5 182Q100 154 236 191T450 161V262H0Z','#f3fcfa')+
      forest(234,216,24,48,210,'#2b7582',-65)+
      fill('M5 193Q134 158 235 215L450 177V254H5Z','#b6dce1')+
      forest(100,233,12,47,109,'#2b7680',-8)+
      fill('M0 212Q89 179 226 214T450 177V260H0Z',ivory)+
      line('M22 251Q100 193 217 217T458 172','#95c7d2',2)+
      line('M40 251Q106 199 214 221T458 178','#95c7d2',1.5)+
      forest(346,245,8,105,116,ink,-39)+
      line('M46 118 480 -17',ink,2.4)+line('M46 123 480 -12',ink,1.3)+
      cableCar(120,95,.56,'#e34d2c')+cableCar(291,42,1.1)+
      forest(78,267,5,72,78,ink,-10)
  }
  function night() {
    return repeat(35,i=>circle((i*97+11)%430,10+Math.abs(Math.sin(i*1.72))*127,i%6===0?2:1,ivory))+
      circle(329,68,35,'#ffd77b')+circle(315,57,31,'#142d4b')+
      line('M42 110 169 34 219 50 261 23','#466186',1.5)+
      [ [169,34],[219,50],[261,23] ].map(([x,y])=>circle(x,y,3,'#fee19c')).join('')+
      ridge(129,89,1,'#36527b','#1c4868','#7c9fbc')+
      fill('M0 206Q185 141 450 140V260H0Z','#386885')+
      forest(223,197,22,50,222,'#224964',-16)+
      group(238,153,1.1,rect(-53,2,106,58,3,'#eedbaf')+
        fill('M-56 2A56 56 0 0 1 56 2Z','#a7d8d6')+
        fill('M-45-33Q16-80 31 2H56Q49-75-45-33Z','#5b93a5')+
        line('M-26 1Q-23-50-8-53M15 1Q14-41 0-53','#507c94',2)+
        fill('M-4-53 8-53 27 2H7Z','#132940')+
        line('M-9-31-43-56','#d09348',15)+line('M-49-51-38-65',ivory,6)+
        rect(-58,0,116,7,2,'#192e48')+rect(-12,23,24,36,2,'#173455')+
        repeat(2,i=>rect(i*70-43,21,16,19,1,'#e18a37'))+
        repeat(2,i=>rect(i*70-40,24,10,13,1,'#fff6b8')))+
      fill('M0 224Q149 191 331 216T453 179V252H0Z','#0a203c')+
      forest(340,234,7,103,105,'#0a203c',-18)+
      fill('M240 214q72 10 44 31h-40q51-15-4-31','#51758a')
  }
  function meadow() {
    return circle(324,71,41,'#ffbd55')+
      fill('M50 195Q150 48 240 129T460 111V245H0Z','#c6d6ad')+
      fill('M35 173Q139 101 229 166T455 127V245H0Z','#88b7a3')+
      forest(52,204,21,49,225,'#478e80',-27)+
      fill('M25 193Q226 149 450 181V250H25Z','#deca71')+
      fill('M0 240Q208 136 470 192V247H0Z','#438779')+
      forest(374,221,6,84,86,'#165e5d',-9)+
      fill('M36 250Q286 167 444 205V251H36Z','#174f4d')
  }
  function signpost(){
    const wood = '#975332'
    const board = (y,len,shade,dir) => group(0,y,1,
      `<g transform="scale(${dir} 1)">`+fill(`M-68-15H${len}l20 15-20 15H-68Z`,shade)+
      line(`M${len-6} 0h14m-7-7 7 7-7 7`,ivory,3)+line('M-29 0H43',ivory,2.4)+
      circle(0,8,2,'#763d23')+circle(0,-8,2,'#763d23')+'</g>')
    return meadow()+group(239,58,1,rect(-8,-27,16,206,3,wood)+rect(2,-27,6,206,2,'#693b29')+
      board(0,90,'#ca4a20',1)+board(36,109,ink,-1)+board(72,73,pine,1))+
      forest(81,246,7,63,101,ink,-29)
  }
  function bike() {
    const wheel = x => circle(x,181,45,ink)+circle(x,181,39,'#fbedd1')+
      repeat(9,i=>`<path d="M${x} 142v78" transform="rotate(${i*20} ${x} 181)" stroke="#a3bfab"/>`)+circle(x,181,5,ink)
    return meadow()+wheel(179)+wheel(327)+
      line('M179 181 219 117H299L241 181H179M241 181 211 93M327 181 289 88H308',orange,7)+
      line('M191 94H224M306 88h13q14 0 7 13',ink,7)+
      circle(241,181,13,ink)+circle(241,181,5,ivory)+line('M241 181l13 15h10m-18 0h13',ink,4)+
      fill('M278 105h61l-7 28h-42Z','#bd652d')+
      repeat(4,i=>line(`M${286+i*14} 108l${5-i*2} 21`,'#f4b858',4))+
      line('M110 227h271',ink,4)
  }
  function river() {
    return circle(251,77,50,'#f9b458')+
      fill('M22 170Q125 91 250 128T460 105V245H0Z','#77afaa')+
      forest(156,169,32,44,310,'#2f8074',-17)+
      fill('M0 162Q176 158 450 163V252H0Z','#90caca')+
      repeat(12,i=>rect(68+i*65%320,168+i*8%65,15+i*29%68,2,1,i%3===0?ivory:'#59acae'))+
      line('M61 246 178 180 250 166m-123 43 12-36',ink,6)+
      group(196,119,1.12,
        line('M-2 41 6 55m10-15 4 11','#ca4822',4)+
        fill('M-24 0Q-25-40 7-41 38-41 36-9 48 36 7 48L-18 35-61 55-43 32Z','#10618a')+
        fill('M10-18Q28-26 35-4 49 37 7 48L-5 41Z',orange)+
        fill('M15-13 36-14Q31 3 19 6Z',ivory)+
        fill('M27-22 98-26 34-13Z',ink)+
        circle(16,-26,5,ink)+circle(17,-27,1.8,ivory)+
        fill('M-45 38Q-31-16 7-13 11 14-45 38Z','#248bab')+
        line('M-31 16-2-3m-23 23L-6 7m-12-34 7-5m3 1 6-4m3 2 4-2','#78ced1',2))+
      repeat(9,i=>line(`M${386+i*7} 240q${i-10} -39 ${i*6-38} -${77+(i*19)%58}`,pine,3))+
      repeat(4,i=>line(`M${348+i*23} ${133+i*7%25}l-4-24`,ink,9))+
      fill('M197 247Q323 203 451 215V250Z',ink)
  }
  function watch() {
    return meadow()+group(256,126,1,
      rect(-13,-97,26,22,4,ink)+rect(-18,-105,36,12,4,orange)+
      line('M-48-50-63-68M49-50 67-70',ink,13)+
      circle(0,5,86,ink)+circle(0,4,79,'#eea740')+circle(0,4,73,ivory)+
      fill('M0 4V-64A68 68 0 0 1 64 28Z','#fbd395')+
      repeat(60,i=>`<path d="M0-60v${i%5===0?10:4}" stroke="${ink}" stroke-width="${i%5===0?3:1}" transform="rotate(${i*6} 0 4)"/>`)+
      line('M-34-19 0 4 27-34',ink,7)+line('M-11 0 48 23',orange,3)+circle(0,4,7,orange)+circle(0,4,3,ink))
  }
  function parcel(){
    return meadow()+group(235,102,.95,
      line('M-90-8-22 60M90-8 22 60M-39-8-17 63M39-8 17 63',ink,2.2)+
      fill('M-93 0A93 85 0 0 1 93 0Q73-27 39 0 0-23-39 0-68-25-93 0Z',orange)+
      fill('M-65-5Q-55-82 0-85-31-60-39 0-48-8-65-5ZM65-5Q55-82 0-85 31-60 39 0 48-8 65-5Z',ivory)+
      fill('M-38 62 8 53 38 62 38 105-7 116-38 103Z','#c16c2c')+
      fill('M-38 62 8 53 38 62-7 73Z','#ffeeaf')+
      fill('M-7 73 38 62V105L-7 116Z','#f7a640')+
      fill('M-22 59-10 56 19 67 19 84 8 87 8 70Z',pine)+
      line('M-30 91l13 4',ivory,4))
  }
  function tram(){
    return circle(341,68,46,'#ffb05a')+
      repeat(11,i => {
        const h=82+i*73%73 + (i*37)%57
        return group(34+39*i,216-h,1,
          rect(0,0,42,h,1,i%2?'#7db3b5':'#568e9e')+
          fill('M-3 0 22-24 45 0Z','#3c7483')+
          repeat(6,j=>rect(6+(j%3)*12,12+Math.floor(j/3)*20,6,12,1,ivory)))
      })+
      rect(0,184,440,64,0,'#548b88')+
      line('M40 43 450 14M66 39 299 15',ink,1.8)+
      group(155,76,1,
        line('M71 4 95-18 59-47 37-21 73 4',ink,4)+line('M36-45 78-49',ink,3)+
        rect(-3,6,215,119,11,ink)+rect(1,4,205,115,8,'#e24827')+rect(9,0,192,6,3,ink)+
        rect(0,17,206,57,1,ivory)+
        repeat(5,i=>rect(7+i*40,22,33,45,4,'#18465a')+
          fill(`M${9+i*40} 25h23l-23 24Z`,'#4e8794'))+
        line('M2 91h201','#ffd78d',4)+
        repeat(2,i=>rect(48+80*i,24,28,92,3,ink)+line(`M${62+80*i} 25v89`,ivory,2))+
        circle(23,103,7,'#ffe79d')+circle(182,103,7,'#ffe79d')+
        repeat(2,i=>circle(34+142*i,129,14,ink)+circle(34+142*i,129,6,'#a4ced1')))+
      line('M33 220h420M105 231h344',ink,4)
  }
  const scenes = {skis:winter,reader:night,ranking:signpost,passages:river,budget:watch,transfer:parcel,tokens:tram,bikes:bike}
  function scene(id) {
    return svg('0 0 440 240',scenes[id]())
  }
  return {icon,scene}
})()
