'use strict'

const Lessons = (()=>{
  // Each lesson has a short title for navigation and a permanent link to its source.
  const entries = {
    skis: ['RentSpot', 'Ski availability', 'Dostępność nart', 'SportRental', 'SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs'],
    reader: ['WPFLLM', 'Night at the dome', 'Noc w obserwatorium', 'WPFLLM', 'docs/PASSAGES.md'],
    ranking: ['LLM Memory', 'Search rankings', 'Ranking wyników', 'llm-memory', 'src/Memory.Domain/SearchFusion.cs'],
    passages: ['RAG Admin Panel', 'Passage boundaries', 'Granice tekstu', 'RAGAdminPanel', 'src/RAGAdminPanel.Fragments/PassageSplitter.cs'],
    budget: ['Ziarno', 'A late receipt', 'Spóźniony koszt', 'ziarno-net', 'samples/Budget/README.md'],
    transfer: ['Blob Chat Storage', 'Resumable uploads', 'Wznawianie wysyłki', 'BlobChatStorage', 'src/BlobChatStorage.Core/Models/TransferPlan.cs'],
    tokens: ['LLMClient', 'Polish tokens', 'Polskie tokeny', 'LLMClient', 'tools/Tokenizer.Check/Program.cs'],
    bikes: ['RentSpot', 'Weekend prices', 'Ceny na weekend', 'SportRental', 'SportRental.Shared/Time/PolishRentalTime.cs']
  }
  const commits = {
    "SportRental": "877bc3bbd7a1ff97a0d3b5607425d20d04c234f4",
    "WPFLLM": "36aef9779e8344387d90aa3167f8d716d8ef9cf0",
    "llm-memory": "ed2d43b25e19dde655b41e2bb9426b4334b850e2",
    "RAGAdminPanel": "9f235f278ac3007ad90fb086e773f883bea40948",
    "ziarno-net": "179acbb98e3b190fcdbcd1f48b27f72594155012",
    "BlobChatStorage": "50d57155f26b09070a2a32822c3d3b26efe4ba34",
    "LLMClient": "2f2561a6c49726c44b3ae81495e9992744ac2007"
}
  const label = (id,lang) => entries[id][lang === 'pl' ? 2 : 1]
  function source(id) {
    const [,,,repo,path] = entries[id]
    return `https://github.com/DamianTarnowski/${repo}/blob/${commits[repo]}/${path}`
  }

  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const band = (paint,width,left=0) => `<i class="band ${paint}" data-width="${width}" data-left="${left}"></i>`
  const key = (paint,text) => `<span><i class="key ${paint}"></i>${text}</span>`
  const bar = segments => `<div class="track" aria-hidden="true">${segments}</div>`

  function view(id,lang,v) {
    const t = (en,pl) => lang === 'pl' ? pl : en
    const num = (n,digits=0) => n.toFixed(digits).replace('.',t('.',','))
    const clock = Lab.clock
    function button(name,text,patch,active,css='') {
      const current = active === undefined ? '' : ` aria-pressed="${active}"`
      return `<button type="button" class="choice ${css}" id="btn-${name}" data-patch="${escape(JSON.stringify(patch))}"${current}>${text}</button>`
    }
    const group = (name,buttons) => `<div class="choices" role="group" aria-label="${escape(name)}">${buttons}</div>`
    function range(name,title,value,step=1) {
      const [min,max] = Lab.limits[id][name]
      const move = up => `<button type="button" class="adjust-step" data-adjust="${name}" data-direction="${up?1:-1}" aria-label="${up?t('Increase','Zwiększ'):t('Decrease','Zmniejsz')} · ${title}" aria-disabled="${v[name] === (up?max:min)}">${Art.icon(up?'plus':'minus')}</button>`
      return `<div class="scale"><div class="caption"><label for="${name}">${title}</label><span id="value-${name}">${value}</span></div>
        <div class="slider">${move(false)}<input id="${name}" type="range" min="${min}" max="${max}" value="${v[name]}" step="${step}" aria-valuetext="${value}">${move(true)}</div></div>`
    }
    function skis() {
      const {clashes,first,fits} = Lab.skis(v)
      const times = (a,b) => clock(a)+'–'+clock(b)
      const gaps = clashes.map(([a,b])=>times(a,b)).join(t(' and ',' oraz '))
      const lines = [
        [t('Skier 1','Osoba 1'),0,12,'teal'],
        [t('Skier 2','Osoba 2'),0,v.drop,'teal'],
        [t('Skier 3','Osoba 3'),12,28,'blue'],
        [t('Skier 4','Osoba 4'),12,28,'blue']
      ]
      if (v.hold) lines.push([t('Cart','Koszyk'),6,10,'amber'])
      lines.push(['Joanna',v.pickup,28,'orange'])
      const at = i => 100*i/28
      const schedule = lines.map(([name,a,b,shade])=>`<div class="lane">
        <span>${name}<span class="sr"> ${times(a,b)}</span></span>
        ${bar(band(shade,at(b-a),at(a))+(name==='Joanna'?clashes.map(([start,end])=>band('conflict',at(end-start),at(start))).join(''):''))}</div>`).join('')
      return {
        title:t('Can three pairs of skis serve five people?', 'Czy trzy pary nart wystarczą pięciu osobom?'),
        story:t('Two skiers plan to finish at noon, just as two others arrive. Joanna wants to ski until 16:00.',
          'W południe dwie osoby zwracają narty, a dwie kolejne je odbierają. Joanna chce jeździć do 16:00.'),
        adjust:t('Change the timing','Zmień godziny'),
        controls:range('drop',t('Second return','Zwrot drugiej pary'),clock(v.drop))+
          range('pickup',t('Joanna’s pickup','Odbiór Joanny'),clock(v.pickup))+
          `<label class="toggle"><input id="hold" type="checkbox" ${v.hold?'checked':''}><span>${t('Hold a pair in a cart','Zablokuj parę w koszyku')}<small>10:30–11:30</small></span></label>`+
          (fits?button('try',v.pickup === 0 ? t('Try a 12:15 return','Sprawdź zwrot o 12:15') : t('Try 09:00 pickup, 12:15 return','Odbiór o 09:00, zwrot o 12:15'),{drop:13,pickup:0},undefined,'primary'):
            button('try',t('Move pickup to ','Przesuń odbiór na ')+clock(first),{pickup:first},undefined,'primary')),
        drawing:`<div class="plot-head"><h2>${t('Rental schedule','Plan wypożyczeń')}</h2><span>${t('3 pairs','3 pary')}</span></div>
          <div class="agenda"><div class="axis" aria-hidden="true">${['09','10','11','12','13','14','15','16'].map(h=>`<span>${h}</span>`).join('')}</div>${schedule}</div>`,
        outcome:fits?t('Yes, one pair is free.','Tak, jedna para jest wolna.'):t('One pair short.','Brakuje jednej pary.'),
        reason:fits?t(`Joanna can ski from ${clock(v.pickup)} to 16:00.`,`Joanna może jeździć od ${clock(v.pickup)} do 16:00.`):
          t(`All three pairs are in use ${gaps}.`,`Wszystkie trzy pary są zajęte w godzinach ${gaps}.`),
        scarce:!fits,
        detail:t('At a shared timestamp, returns count before pickups. If two people finish at noon, those two pairs can go out immediately. Stripes mark a clash. Moving Joanna’s pickup past the last clash leaves her return time unchanged.',
          'Przy tej samej godzinie najpierw liczą się zwroty, potem odbiory. Dwie pary oddane w południe mogą od razu trafić do kolejnych osób. Paski oznaczają konflikt. Przesunięcie odbioru za ostatni konflikt nie zmienia godziny zwrotu Joanny.'),
        proof:t('The occupancy table covers 17 return times, two cart states and 25 pickup times. The integration test checks all 850 combinations against the catalog.',
          'Test integracyjny porównuje z katalogiem 850 kombinacji godzin. Obejmuje 17 godzin zwrotu, dwa stany koszyka i 25 godzin odbioru.')
      }
    }

    function reader() {
      const book = samples.reader[lang]
      const run = book.runs[v.size]
      const item = run.items[v.which]
      const file = item && book.sources[item.source]
      const full = file?.content
      const second = run.items.length === 2
      const alt = item && item.source !== (lang==='pl'?0:1)
      const output = !item?t('No passage fits.', 'Żaden cytat się nie mieści.'):
        alt?t('This is a bus timetable.', 'To rozkład autobusu.'):t('Use the east gate.', 'Wejdź wschodnią bramą.')
      const big = item && !alt && run.limit>=420
      const next = !item||alt ? t('Try the handbook at 320 bytes.', 'Przy 320 bajtach zmieści się przewodnik.') :
        big ? t('Ring the brass bell twice.', 'Zadzwoń dwa razy.') : t('Raise the limit to 420 B to see what to do next.', 'Zwiększ limit do 420 B, by poznać kolejny krok.')
      return {
        title:t('Which gate is open after 22:00?', 'Którą bramą wejść po 22:00?'),
        story:t('Two observatory notices mention a gate. Change the space available for quotes and check which notice the reader brings back.',
          'Dwa dokumenty obserwatorium mówią o nocnym wejściu. Sprawdź, jaki cytat zmieści się w limicie.'),
        adjust:t('Evidence limit','Limit danych'),
        controls:`<div class="query">${t('Search prefix','Zapytanie')} <code>${escape(book.query)}</code></div>`+
          range('size',t('Available space','Dostępne miejsce'),run.limit+' B')+
          group(t('Evidence limit','Limit danych'),book.runs.map((r,i)=>button('size'+i,String(r.limit),{size:i,which:0},v.size===i)).join(''))+
          `<p class="hint">${t('The byte limit includes the source reference and packaging.', 'Zapytanie „wejscie” (bez „ś”) celowo sprawdza dopasowanie do „wejście”. Limit bajtów obejmuje cytat, odniesienie do źródła i zapis całego wyniku.')}</p>`,
        drawing:`<div class="plot-head"><h2>${t('Evidence used','Rozmiar wyniku')}</h2><span>${run.bytes} / ${run.limit} B</span></div>`+
          bar(band('teal',100*run.bytes/run.limit))+
          (second?group(t('Source','Źródło'),run.items.map((quote,i)=>button('quote'+i,escape(book.sources[quote.source].name.replace('.txt','')),{which:i},i===v.which)).join('')):'')+
          (item?`<div class="excerpt"><div class="plot-head"><strong>${escape(file.name)}</strong><code>[${item.start}, ${item.end})</code></div>
            <p><mark>${escape(full.slice(item.start,item.end))}</mark></p></div>`:
            `<div class="empty">${t('No matching excerpt fits the packet.','W wyniku zostało tylko miejsce na informację o braku cytatu.')}</div>`),
        outcome:output, reason:second&&alt?t('Switch to the handbook to read the directions.', 'Wybierz przewodnik, by znaleźć drogę.'):next,
        scarce:!item || alt,
        detail:t('At 256 bytes the shuttle timetable fits. A small increase makes room for the handbook. With 640 bytes both notices fit. The range is zero-based and excludes its upper endpoint.',
          'Przy 256 bajtach brakuje miejsca na cytat. Zwiększenie limitu do 320 wystarczy na wskazówkę z przewodnika. Przy 640 mieszczą się oba dokumenty. Zakres liczymy od zera, bez ostatniej pozycji.'),
        proof:t('Five recorded SQLite results per language. The two libraries use different source texts and queries. The browser reads the stored passages locally.',
          'W każdym języku pokazuję pięć wyników zapisanych z SQLite. Biblioteki mają różne teksty i zapytania. Przeglądarka korzysta z zapisanych fragmentów.'),
        appendix:file?`<p class="original">${escape(full.slice(0,item.start))}<mark>${escape(full.slice(item.start,item.end))}</mark>${escape(full.slice(item.end))}</p>`:''
      }
    }

    function ranking() {
      const {points,common,winners} = Lab.ranking(v)
      const names = [t('Rental terms','Regulamin'), t('Collection desk','Stanowisko odbioru'),t('Trail map','Mapa tras')]
      const max = Math.max(...points)
      const order = [0,1,2].sort((a,b)=>points[b]-points[a] || a-b)
      const scores = order.map(i=>{
        const value = points[i]
        const vector = [100*(60+v.rank),6100,0][i]
        const width = 100*vector/max
        return `<div class="score"><div class="caption"><strong>${names[i]}</strong><code>${num(value/common,6)}</code></div>
          ${bar(band('teal',width)+band('blue',100*(value-vector)/max,width))}</div>`
      }).join('')
      return {
        title:t('Can two second places beat a first?', 'Czy dwa drugie miejsca wygrają z pierwszym?'),
        story:t('A skier is looking for the collection desk. Two searches put it second, each behind a different winner. Vary its rank in both lists.',
          'Narciarz szuka stanowiska odbioru. Na obu listach jest ono drugie, za każdym razem za innym wynikiem. Zmień jego pozycję.'),
        adjust:t('Combine the lists','Połącz listy'),
        controls:range('rank',t('Rank on both lists','Miejsce na obu listach'),String(v.rank))+
          range('weight',t('Full-text weight','Waga pełnego tekstu'),num(v.weight/100,2),5)+
          group(t('Example settings','Przykłady'),button('tie',t('Three-way tie','Potrójny remis'),{rank:62,weight:100})+
            button('lower',t('Rank 63','Pozycja 63'),{rank:63,weight:100})),
        drawing:`<div class="plot-head"><h2>${t('Combined score','Suma punktów')}</h2><span>k = 60</span></div>${scores}
          <div class="legend">${key('teal',t('Vector','Wektory'))}${key('blue',t('Full text','Pełny tekst'))}</div>`,
        outcome:winners.length>1?t('A tie for first place.','Remis na pierwszym miejscu.'):
          t(`${names[winners[0]]} in first place.`,`${names[winners[0]]} na pierwszym miejscu.`),
        reason:winners.length===3?t('All three score 1/61. Two halves add up to one first place.','Każdy wynik ma 1/61 punktu. Dwie połówki dają tyle, co pierwsze miejsce.'):
          (winners.length>1?winners.map(i=>names[i]).join(' + ')+'. ':'')+
          t('Desk score ','Stanowisko ')+`(1 + ${num(v.weight/100,2)}) / ${60+v.rank} ≈ ${num(points[1]/common,6)}.`,
        detail:t('Each list contributes its weight divided by 60 plus the position. The vector list gives first place to the terms, the text list to the map. Each of those appears on one list only. The desk appears on both.',
          'Dla każdej listy podziel jej wagę przez sumę 60 i pozycji. Regulamin wygrywa wśród wektorów, a mapa w pełnym tekście. Każdy z tych dokumentów trafia tylko na jedną listę. Stanowisko trafia na obie.'),
        proof:t('The vector weight stays at 1. Bars are relative to the leading score. Ties use exact fractions before rounding. This example starts with ranked notes and stops before reranking.',
          'Waga listy wektorowej wynosi 1. Długości pasków odnoszą się do najlepszego wyniku. Remis wyznaczam przed zaokrągleniem. Przykład obejmuje łączenie gotowych rankingów.')
      }
    }

    function passages() {
      const data = samples.passages[lang]
      const rows = data.steps[v.overlap]
      const [from,to] = rows[v.selected]
      const prev = rows[v.selected-1]?.[1] || 0
      const old = prev-from, fresh = to-prev
      const unit=t('UTF-16 units','Jednostki UTF-16')
      const marked=`${old?`<mark class="repeat">${escape(data.source.slice(from,prev))}</mark>`:''}<mark>${escape(data.source.slice(prev,to))}</mark>`
      return {
        title:t('How much of a passage is new?', 'Ile tekstu dochodzi w kolejnym fragmencie?'),
        story:t('These field notes follow a river in flood. Read across a break and see which words appear twice in the index.',
          'W notatkach przyrodnika rzeka zalewa łąkę. Zobacz, które słowa po podziale tekstu trafiły do indeksu dwa razy.'),
        adjust:t('Split the notes','Podziel tekst'),
        controls:range('overlap',t('Overlap limit','Limit powtórzenia'),String(12*v.overlap))+
          `<h3>${t('Choose a passage','Wybierz fragment')}</h3>`+
          group(t('Passage','Fragment'), rows.map((row,i)=>button('part'+i,String(i+1),{selected:i},v.selected===i,'part')).join(''))+
          `<p class="hint">${t('The text limit is 216 UTF-16 units per passage. Try 0, 36 and 72 units of overlap.','Każdy fragment mieści do 216 jednostek UTF-16. Porównaj podział z limitem powtórzeń 0, 36 i 72.')}</p>`,
        drawing:`<div class="plot-head"><h2>${t('Passage','Fragment')} ${v.selected+1}</h2><code>[${from}, ${to})</code></div>
          <div class="legend">${key('amber',t(`${old} repeated`,`Powtórzone · ${old}`))}${key('teal',t(`${fresh} new`,`Nowe · ${fresh}`))}</div>
          <p class="sample-text">${marked}</p>`,
        outcome:t(`${fresh} new UTF-16 units.`,`Nowy tekst zajmuje ${fresh} jednostek UTF-16.`),
        reason:t(`Length ${to-from}, including an overlap of ${old}.`,`Długość fragmentu to ${to-from}, z czego ${old} zajmuje część wspólna.`),
        detail:t('The first index is included, the last excluded. To rebuild the original, copy the first passage and then only the green part of each following passage. A change to the overlap can move the next break too.',
          'Pierwsza pozycja należy do fragmentu, ostatnia już nie. Aby odtworzyć oryginał, weź cały pierwszy fragment, a potem tylko zieloną część każdego kolejnego. Przy zmianie części wspólnej może się też przesunąć koniec fragmentu.'),
        proof:t(`Ten exports per language from FragmentLab, measured in ${unit}. The displayed numbers refer to the current language’s document.`,
          `Dla każdego języka zapisano dziesięć podziałów z programu FragmentLab. ${unit} odnoszą się do tekstu w wybranym języku.`),
        appendix:`<p class="original">${escape(data.source.slice(0,from))}${marked}${escape(data.source.slice(to))}</p>`
      }
    }

    function budget() {
      const {held,available,accepted,actual} = Lab.budget(v)
      const names = [t('Before the receipt','Przed rachunkiem'),t('After the receipt','Po rachunku'),t('After the duplicate','Po duplikacie')]
      const reserved = v.phase ? 0 : held
      const amountCaption = accepted?25:0
      return {
        title:t('Can a job reserve 35 cents?', 'Czy można zarezerwować 35 centów?'),
        story:t('The daily limit is $1. A summary cost 20¢. An export reserved 60¢ for five minutes. When can a new image caption start?',
          'Dzienny limit to dolar. Streszczenie kosztowało 20 centów. Eksport zarezerwował 60 na pięć minut. Kiedy można zlecić podpis zdjęcia?'),
        adjust:t('Request a caption','Zleć podpis'),
        controls:group(t('Request time','Czas zgłoszenia'),[4,5].map(m=>button('minute'+m,t(`At ${m} min`,`Po ${m} min`),{minute:m,phase:v.phase},m===v.minute)).join(''))+
          `<p class="hint">${t('An accepted caption finishes for 25¢. Later, the export reports a cost of 40¢. What if that receipt arrives twice?',
            'Przyjęte zlecenie kosztuje ostatecznie 25 centów. Potem przychodzi rachunek za eksport na 40 centów. Co, jeśli przyjdzie dwukrotnie?')}</p>`+
          button('stage',[t('Add the late receipt','Rozlicz eksport'),t('Send it again','Ponów rozliczenie'),t('Replay from the start','Powtórz od początku')][v.phase],{phase:(v.phase+1)%3},undefined,'primary'),
        drawing:`<div class="plot-head"><h2>${t('At the decision','W chwili zgłoszenia')}</h2><strong>${available}¢ ${t('free','wolne')}</strong></div>`+
          bar(band('teal',20)+band('amber',held,20))+
          `<div class="legend">${key('teal',t('Spent','Wydane')+' 20¢')}${key('amber',t('Held','Rezerwacja')+' '+held+'¢')}</div>
           <div class="plot-head separation"><h2>${names[v.phase]}</h2><strong>${actual}¢ / 100¢</strong></div>`+
          bar(band('teal',20)+band('blue',amountCaption,20)+band('orange',v.phase?40:0,20+amountCaption)+band('amber',reserved,actual))+
          `<div class="legend">${key('teal',t('Summary','Skrót')+' 20¢')}${key('blue',t('Caption','Podpis')+' '+amountCaption+'¢')}${key('orange',t('Export','Eksport')+' '+(v.phase?40:0)+'¢')}${reserved?key('amber',t('Held 60¢','Rezerwacja 60¢')):''}</div>`,
        outcome:v.phase===2?t('No second charge.','Bez drugiej opłaty.'):
          accepted?t('The caption fits.','Podpis mieści się w limicie.'):t('The caption has to wait.', 'Podpis musi poczekać.'),
        reason:v.phase?t(`Total spent ${actual}¢. The 40¢ receipt counts once.`,`Wydano ${actual} centów. Rachunek na 40 centów policzono raz.`):
          t(`${available}¢ available for a 35¢ reservation. ${actual}¢ spent after the decision.`,`Dostępne środki to ${available} centów. Zlecenie wymaga rezerwacji 35 centów. Wydano ${actual} centów.`),
        scarce:!accepted&&!v.phase,
        detail:t('At exactly five minutes the export reservation expires. Its final cost still belongs in the ledger. An accepted caption is cheaper than its reservation. An export receipt repeated with the same ID adds nothing.',
          'Po dokładnie pięciu minutach wygasa rezerwacja eksportu. Jego końcowy koszt nadal trzeba uwzględnić. Podpis kosztuje mniej niż wstępna rezerwacja. Drugi rachunek z tym samym identyfikatorem niczego nie dolicza.'),
        proof:t('Two independent timelines follow Ziarno’s Budget sample. Values are illustrative US cents. The example makes no payments or model calls.',
          'Dwa niezależne przebiegi odpowiadają przykładowi Budget z Ziarna. Kwoty są umowne. Przykład działa bez płatności i wywołań modelu.')
      }
    }

    function transfer() {
      const pieces=['abc','def','g']
      const has = i=>Boolean(v.mask & (1<<i))
      const missing = pieces.filter((x,i)=>!has(i))
      const count = Lab.bytes(v.mask)
      const rows=pieces.map((p,i)=>`<span class="${has(i)?'done':''}">${Array.from(p,c=>`<b>${c}</b>`).join('')}</span>`).join('')
      return {
        title:t('What if the last part arrives first?', 'Co jeśli ostatnia część dotrze pierwsza?'),
        story:t('A seven-byte file travels in three parts. Confirm them in any order. Try confirming the same part twice.',
          'Plik ma siedem bajtów i trzy części. Potwierdź je w dowolnej kolejności. Spróbuj potwierdzić tę samą część dwa razy.'),
        adjust:t('Confirm a part','Potwierdź część'),
        controls:group(t('Parts','Części'),pieces.map((part,i)=>button('ack'+i,`<code>${part}</code>`,Lab.receive(v,i),undefined,'chunk')).join(''))+
          `<p class="hint">${t('The last part, “g”, is just one byte. The other parts carry three bytes each.',
            'Litera „g” zajmuje tylko jeden bajt. Dwie pozostałe części zajmują po trzy bajty.')}</p>`+
          button('sample',t('Replay g, abc, g','Odtwórz g, abc, g'),{mask:5,last:2,repeats:1},undefined,'primary')+
          button('clear',t('Start empty','Zacznij od zera'),{mask:0,last:0,repeats:0}),
        drawing:`<div class="plot-head"><h2>${t('Confirmed bytes','Potwierdzone bajty')}</h2><span>${num(100*count/7,1)}%</span></div>
          <div class="parts">${rows}</div>
          <div class="pair-stat"><span>${t('Last receipt','Ostatnio')} <b>${count?pieces[v.last]:'—'}</b></span><span>${t('Duplicates','Duplikaty')} <b>${v.repeats}${v.repeats===999?'+':''}</b></span></div>
          ${bar(band('teal',100*count/7))}`,
        outcome:t(`${count} of 7 bytes received.`,`Odebrano ${count} z 7 bajtów.`),
        reason:missing.length ? t('Still missing ','Brakujące części ')+missing.join(', ')+'.' :
          t('All parts are here. The server still needs to confirm assembly.', 'Wszystkie części dotarły. Serwer musi jeszcze potwierdzić złożenie pliku.'),
        detail:t('Total the sizes of distinct parts. A receipt for an index the server has already confirmed contributes zero. The order g, abc, g gives 1 + 3 + 0 = 4 bytes.',
          'Zsumuj rozmiary różnych części. Ponowne potwierdzenie tego samego numeru nie zwiększa wyniku. Sekwencja g, abc, g daje 1 + 3 + 0 = 4 bajty.'),
        proof:t('This is a local calculation over a fixed file. Real uploads consult the server after a restart. No file is sent here.',
          'To przykład obliczeń dla ustalonego pliku. Aplikacja po restarcie pyta serwer o stan odbioru. Ta strona nie wysyła plików.')
      }
    }

    function tokens() {
      const row = samples.tokens[v.sample]
      const token = row.parts[v.chosen]
      const marked=token.special?escape(row.text):
        escape(row.text.slice(0,token.start))+'<mark>'+escape(row.text.slice(token.start,token.end))+'</mark>'+escape(row.text.slice(token.end))
      const pieces = row.parts.map((a,i)=>button('token'+i,`<span>${escape(a.piece)}</span><small>${a.id}</small>`,{chosen:i},v.chosen===i,'piece')).join('')
      return {
        title:t('Do Polish letters survive a round trip?', 'Czy po odkodowaniu wróci polskie „ź”?'),
        story:t('A tokenizer turns text into a list of IDs. Pick a token to see which part of the original sentence it covers.',
          'Tokenizer zamienia tekst w listę identyfikatorów. Wybierz token i sprawdź, jaki fragment oryginału obejmuje.'),
        adjust:t('Choose a phrase','Wybierz tekst'),
        controls:group(t('Samples','Próbki'),samples.tokens.map((r,i)=>button('phrase'+i,`<span lang="pl">${escape(r.text)}</span>`,{sample:i,chosen:i===1?2:1},v.sample===i,'phrase')).join(''))+
          `<p class="hint">${t('Four pre-recorded samples from the Rust tokenizer (no live text input). Select any token to inspect its UTF-16 range.',
            'Cztery zapisane próbki z tokenizera Rust (bez wpisywania własnego tekstu). Kliknij token, aby zobaczyć jego zakres UTF-16.')}</p>`,
        drawing:`<div class="plot-head"><h2>${t('Source text','Tekst źródłowy')}</h2><strong>${row.parts.length} ${t('IDs','ID')}</strong></div>
          <div class="token-text" lang="pl">${marked}</div>
          <div lang="pl" class="tokens">${pieces}</div>`,
        outcome:token.special?t('Sequence marker.','Znacznik sekwencji.'):
          t(`Token ${token.id} covers [${token.start}, ${token.end}).`,`Token ${token.id} obejmuje [${token.start}, ${token.end}).`),
        reason:token.special?t('This ID has no source characters.', 'Ten identyfikator nie ma znaków źródłowych.'):
          t(`Decoded text matches the original “${row.decoded}”.`, `Po odkodowaniu wraca oryginał „${row.decoded}”.`),
        detail:t('The two markers delimit the sequence. A leading ▁ is a vocabulary convention. Different pieces can cover the same original range. Offsets count UTF-16 units. For instance, the leaf occupies two units.',
          'Dwa znaczniki wyznaczają początek i koniec sekwencji. Początkowe ▁ to oznaczenie ze słownika. Różne tokeny mogą wskazywać ten sam zakres. Pozycje liczymy w jednostkach UTF-16. Liść zajmuje dwie.'),
        proof:t('Four recorded encodings with LLMClient’s vocabulary and Tokenizers 0.21.4. The page highlights source ranges and shows a saved decoding. No model is loaded.',
          'Cztery zapisy z biblioteki Tokenizers 0.21.4 ze słownikiem LLMClient. Strona zaznacza zakresy w tekście i pokazuje zapisany wynik dekodowania. Nie pobiera modelu.')
      }
    }

    function bikes() {
      const {days,gdynia,zakopane} = Lab.bikes(v)
      const day=v.quarters<60?t('Sat','sob.'):t('Sun','niedz.')
      const end=day+' '+clock(v.quarters)
      const prices=[['Gdynia',75,gdynia,'teal'],['Zakopane',145,zakopane,'blue']]
      return {
        title:t('How much is a weekend on two wheels?', 'Ile kosztuje weekend na dwóch kółkach?'),
        story:t('Pick up a bike on Saturday at 09:00. Choose when to return it and compare a city bike in Gdynia with a mountain bike in Zakopane.',
          'Odbiór w sobotę o 09:00. Zmień godzinę zwrotu i porównaj rower miejski w Gdyni z górskim w Zakopanem.'),
        adjust:t('Choose a return','Zmień zwrot'),
        controls:range('quarters',t('Return','Zwrot'),end)+
          group(t('Example durations','Czas wynajmu'),button('one',t('24 hours','24 godziny'),{quarters:96},v.quarters===96)+
            button('more',t('24 h 15 min','24 godz. 15 min'),{quarters:97},v.quarters===97))+
          `<p class="hint">${t('Both bikes use the daily tariff. Prices exclude deposits and seasonal discounts.',
            'Oba rowery mają taryfę dobową. Ceny nie uwzględniają kaucji ani rabatów sezonowych.')}</p>`,
        drawing:`<div class="plot-head"><h2>${t('Prices on the map','Ceny na mapie')}</h2><span>${num(v.quarters/4,v.quarters%4?2:0)} h</span></div>`+
          prices.map(([city,price,total,color])=>`<div class="price">
            <div class="caption"><strong>${Art.icon('pin')}${city}</strong><b>${total} zł</b></div>
            ${bar(band(color,total*100/290))}
            <small>${days} × ${price} zł</small></div>`).join(''),
        outcome:days===1?t('One billable day.','Jedna doba do zapłaty.'):t('Two billable days.','Dwie doby do zapłaty.'),
        reason:t(`The city bike costs ${zakopane-gdynia} zł less over this period.`,`Rower miejski kosztuje o ${zakopane-gdynia} zł mniej za ten okres.`),
        detail:t('The price changes at the first return time after Sunday 09:00. Saturday 09:00 to Sunday 17:00 spans 32 hours. Rounding up gives two days. The two bikes and locations differ, so the gap cannot be attributed to location alone.',
          'Cena zmienia się przy pierwszym zwrocie po 09:00 w niedzielę. Od soboty o 09:00 do niedzieli o 17:00 mijają 32 godziny. Po zaokrągleniu w górę to dwie doby. Rowery są różne, więc samej różnicy cen nie można przypisać lokalizacji.'),
        proof:t('The sample catalog uses Polish local time and example rates of 75 and 145 zł per day. This weekend has no clock change. No reservation is made.',
          'Przykładowy katalog stosuje polski czas lokalny i stawki 75 oraz 145 zł za dobę. W ten weekend nie ma zmiany czasu. Pokaz nie tworzy rezerwacji.')
      }
    }

    return {skis, reader, ranking, passages, budget, transfer, tokens, bikes}[id]()
  }
  return {label,source,view,entries}
})()
