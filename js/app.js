{
const SK = ['words','grammar','listening','reading','speaking','writing'];
const T = {
  de:{words:'Wortschatz',grammar:'Grammatik',listening:'Hören',reading:'Lesen',speaking:'Sprechen',sayIt:'Hör zu und antworte laut. Dann vergleiche mit dem Beispiel und bewerte dich selbst. Es wird nichts aufgenommen.',turn:'Deine Antwort',show:'Beispiel zeigen',ex:'So könntest du antworten',did:'Geschafft',more:'Noch üben',mono:'Frei sprechen',spOk:'Alles geschafft. Stark!',spNo:'Probier das Gespräch später noch einmal.',writing:'Schreiben',home:'Start',mist:'Fehlerheft',plan:'Jahresplan',cls:'Klasse',lang:'Sprache',
    h1:'Bring die Straße zum Leuchten',intro:'Jedes Haus trainiert einen Teil deines Englisch. Mit richtigen Antworten gehen die Fenster an.',lit:(n,m=6)=>`${n} von ${m} Fenstern`,topic:'Thema',open:'Üben',soon:'Übungen folgen',
    today:'Heute für dich',todayP:'Das bringt dir jetzt am meisten:',fix:n=>`${n} Fehler wiederholen`,fixP:'Was falsch war, kommt hier noch einmal.',weak:'Hier leuchtet noch am wenigsten.',next:'Danach weitermachen.',
    can:'Das kann ich schon',canP:'Schätz dich ehrlich ein. Das sieht nur du.',back:'Zurück zur Straße',listen:'Anhören',slow:'Langsam',stop:'Stopp',
    learn:'Zuerst anhören und lernen',learnP:'Sprich jedes Wort laut nach. Dann starte den Test.',start:'Test starten',type:'Schreib das englische Wort',check:'Prüfen',nextq:'Weiter',end:'Ergebnis ansehen',
    ok:'Richtig!',no:'Noch nicht.',sol:'Richtig ist:',of:(a,b)=>`Frage ${a} von ${b}`,res:(a,b)=>`${a} von ${b} richtig`,resOk:'Alles richtig. Stark!',resNo:'Die falschen Antworten warten im Fehlerheft auf dich.',again:'Noch einmal',
    script:'Das hast du gehört',tap:'Tippe auf unterstrichene Wörter für die Übersetzung.',hear:'Hör zuerst einmal ganz zu. Lies dann die Fragen und hör noch einmal.',noTts:'Dein Browser kann gerade nicht vorlesen. Hier ist der Text zum Mitlesen.',
    task:'Aufgabe',help:'Satzanfänge zum Einfügen',your:'Dein Text',wc:(n,m)=>`${n} von mindestens ${m} Wörtern`,checks:'Selbst-Check',checkNote:'Geprüft werden Form und typische Fehler, nicht der Inhalt und nicht die ganze Grammatik.',yes:'passt',nope:'offen',model:'Beispieltext ansehen',hide:'Beispieltext ausblenden',saveW:'Text abgeben',savedW:'Abgegeben. Deine Fenster sind aktualisiert.',
    c:['Genug Wörter','Jeder Satz beginnt groß','„I“ ist immer großgeschrieben','Der Text endet mit Satzzeichen oder Gruß','Mindestens zwei Bindewörter (and, but, because …)','Keine typischen Fehler gefunden'],
    mistP:'Beantworte die Frage richtig, dann verschwindet sie aus dem Heft.',mist0:'Keine offenen Fehler. Such dir ein Haus aus und übe weiter.',planP:l=>`Acht Themen für ein Schuljahr, ungefähres Niveau ${l}.`,src:'Grundlage dieses Plans',srcP:'Themenbereiche aus dem österreichischen Lehrplan der Mittelschule. Grammatik je Klasse nach dem Kernstoff Englisch Unterstufe des BORG Wiener Neustadt (2021) und der Reihe MORE! 1–4. Die Reihenfolge der Themen ist ein Vorschlag; deine Schule kann anders planen.',
    foot:'Prototyp: 1. Klasse mit acht Themen, 2. bis 4. Klasse mit je einem Thema. Der gezeigte Fortschritt ist ein Beispiel. Worauf die Themen beruhen, steht im Jahresplan.',foot2:'Prototyp: 1. Klasse mit acht Themen, 2. bis 4. Klasse mit je einem Thema. Worauf die Themen beruhen, steht im Jahresplan.',reset:'Fortschritt auf null'},
  tr:{words:'Kelime',grammar:'Gramer',listening:'Dinleme',reading:'Okuma',speaking:'Konuşma',sayIt:'Dinle ve yüksek sesle cevap ver. Sonra örnekle karşılaştır ve kendini değerlendir. Ses kaydı yapılmaz.',turn:'Senin cevabın',show:'Örneği göster',ex:'Şöyle cevap verebilirsin',did:'Başardım',more:'Daha çalışmalıyım',mono:'Serbest konuşma',spOk:'Hepsini başardın. Harika!',spNo:'Konuşmayı daha sonra tekrar dene.',writing:'Yazma',home:'Başlangıç',mist:'Hata defteri',plan:'Yıllık plan',cls:'Sınıf',lang:'Dil',
    h1:'Sokağın ışıklarını yak',intro:'Her bina İngilizcenin bir bölümünü çalıştırır. Doğru cevaplarla pencereler aydınlanır.',lit:(n,m=6)=>`${m} pencereden ${n}`,topic:'Konu',open:'Çalış',soon:'Alıştırmalar yakında',
    today:'Bugün senin için',todayP:'Şu an sana en çok bunlar yarar:',fix:n=>`${n} hatayı tekrarla`,fixP:'Yanlış yaptıkların burada tekrar gelir.',weak:'En az ışık burada yanıyor.',next:'Sonra buradan devam et.',
    can:'Bunları yapabiliyorum',canP:'Kendini dürüstçe değerlendir. Bunu yalnızca sen görürsün.',back:'Sokağa dön',listen:'Dinle',slow:'Yavaş',stop:'Durdur',
    learn:'Önce dinle ve öğren',learnP:'Her kelimeyi yüksek sesle tekrar et. Sonra teste başla.',start:'Teste başla',type:'İngilizce kelimeyi yaz',check:'Kontrol et',nextq:'Devam',end:'Sonucu gör',
    ok:'Doğru!',no:'Henüz değil.',sol:'Doğrusu:',of:(a,b)=>`Soru ${a} / ${b}`,res:(a,b)=>`${b} sorudan ${a} doğru`,resOk:'Hepsi doğru. Harika!',resNo:'Yanlış cevapların hata defterinde seni bekliyor.',again:'Tekrar dene',
    script:'Dinlediğin metin',tap:'Çevirisini görmek için altı çizili kelimelere dokun.',hear:'Önce bir kez baştan sona dinle. Sonra soruları oku ve tekrar dinle.',noTts:'Tarayıcın şu anda sesli okuyamıyor. Metni buradan okuyabilirsin.',
    task:'Görev',help:'Eklenebilir cümle başlangıçları',your:'Metnin',wc:(n,m)=>`En az ${m} kelimeden ${n}`,checks:'Kendini kontrol et',checkNote:'Biçim ve sık yapılan hatalar kontrol edilir; içerik ve gramerin tamamı kontrol edilmez.',yes:'tamam',nope:'eksik',model:'Örnek metni göster',hide:'Örnek metni gizle',saveW:'Metni teslim et',savedW:'Teslim edildi. Pencerelerin güncellendi.',
    c:['Yeterli kelime','Her cümle büyük harfle başlıyor','“I” her zaman büyük','Metin noktalama ya da selamla bitiyor','En az iki bağlaç (and, but, because …)','Sık yapılan hata bulunmadı'],
    mistP:'Soruyu doğru cevaplayınca defterden silinir.',mist0:'Açık hatan yok. Bir bina seç ve çalışmaya devam et.',planP:l=>`Bir okul yılı için sekiz konu, yaklaşık seviye ${l}.`,src:'Bu planın dayanağı',srcP:'Konu alanları Avusturya Mittelschule müfredatından alındı. Sınıflara göre gramer, BORG Wiener Neustadt’ın Englisch Unterstufe temel konularına (2021) ve MORE! 1–4 serisine dayanıyor. Konuların sırası bir öneridir; okulun farklı planlayabilir.',
    foot:'Prototip: 1. sınıfta sekiz konu, 2–4. sınıflarda birer konu. Gösterilen ilerleme örnektir. Konuların dayanağı yıllık planda yazıyor.',foot2:'Prototip: 1. sınıfta sekiz konu, 2–4. sınıflarda birer konu. Konuların dayanağı yıllık planda yazıyor.',reset:'İlerlemeyi sıfırla'}
};
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const KEY = 'klarenglisch-v1';
// Jedes Thema (unit) wird über seine Position im Jahresplan angesprochen. Schlüssel: Klasse.Thema.Bereich[.Frage]
const FIRST = {};
for(const c in CONTENT){ const k=CONTENT[c]; FIRST[c]=k.plan.findIndex(p=>p[0]===k.topic); k.units={...k.units,[FIRST[c]]:k}; }
const UK = c => c+'.'+FIRST[c];
const migrate = o => { // Stände von vor der Themenauswahl übernehmen
  if(!o || o.v===2) return o;
  const m = (x,f) => Object.fromEntries(Object.entries(x||{}).map(([k,v])=>[f(k),v]));
  const ins = k => { const [c,...x]=k.split('.'); return [UK(c),...x].join('.'); };
  return {...o, v:2, best:m(o.best,ins), draft:m(o.draft,UK), err:(o.err||[]).map(ins), unit:{...FIRST}};
};
const sample = () => ({v:2, unit:{...FIRST}, lang:(navigator.language||'').startsWith('tr')?'tr':'de', cls:1, sample:true, draft:{}, can:{'1.0':true,'2.0':true,'3.0':true,'4.0':true},
  best:Object.fromEntries([1,2,3,4].flatMap(c=>[['words',5],['grammar',4],['listening',2],['reading',4],['speaking',1],['writing',0]].map(([s,n])=>[UK(c)+'.'+s,n]))),
  err:[1,2,3,4].flatMap(c=>[UK(c)+'.words.0',UK(c)+'.grammar.3'])});
let S, Q = null, ttsFail = false, playing = 0;
const t = k => T[S.lang][k], L = a => a[S.lang==='de'?0:1], K = () => CONTENT[S.cls];
const units = () => Object.keys(K().units).map(Number).sort((a,b)=>a-b), U = () => K().units[S.unit[S.cls]] ? S.unit[S.cls] : units()[0];
const C = () => K().units[U()], topic = (u=U()) => K().plan[u][0], id = (u=U()) => S.cls+'.'+u;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const best = (s,u) => S.best[id(u)+'.'+s] || 0;
const setBest = (s,n) => { const k=id()+'.'+s; S.best[k]=Math.max(S.best[k]||0,n); save(); };
const errs = () => S.err.filter(k => k[0] == S.cls);
const route = () => { const h = location.hash.slice(1); return [...SK,'mistakes','plan'].includes(h) ? h : 'home'; };

// --- Vorlesen (Sprachausgabe des Browsers)
function stopSay(){ playing++; try { speechSynthesis.cancel(); } catch {} }
function say(lines, rate=.95){
  stopSay();
  const fail = () => { if(!ttsFail){ ttsFail = true; render(); } };
  if(!('speechSynthesis' in window)) return fail();
  const id = playing, vs = speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a,b)=>/GB/.test(b.lang)-/GB/.test(a.lang));
  let started = false;
  lines.forEach((x,i)=>{ const u = new SpeechSynthesisUtterance(x); u.lang='en-GB'; u.rate=rate; const v=vs[lines.length>1&&i%2&&vs[1]?1:0]; if(v) u.voice=v; if(lines.length>1) u.pitch=i%2?.8:1.15;
    u.onstart=()=>started=true; u.onerror=e=>{ if(id===playing && !/cancel|interrupt/.test(e.error)) fail(); }; speechSynthesis.speak(u); });
  setTimeout(()=>{ if(id===playing && !started) fail(); }, 4000);
}

// --- Fragen
const startSpeak = () => { Q={s:'speaking',i:0,right:0,show:false}; };
function question(key){
  const [c,u,s,i] = key.split('.'), d = CONTENT[c].units[u];
  if(s==='words'){ const w=d.words[i]; return {key, type:1, q:S.lang==='de'?w[1]:w[2], a:w[0], why:w[3]}; }
  const x = d[s].q[i]; return {key, q:x[0], opts:x[1], a:x[2], why:L(x[3]), src:s, d};
}
const count = s => s==='words' ? C().words.length : C()[s].q.length;
function startQuiz(s){ Q = {s, keys: s==='mistakes'?errs():Array.from({length:count(s)},(_,i)=>`${id()}.${s}.${i}`), i:0, right:0, pick:null}; }
function answer(v){
  if(!Q || Q.pick!==null) return;
  const x = question(Q.keys[Q.i]), norm = s => s.trim().toLowerCase().replace(/\s+/g,' ');
  Q.pick = v; Q.good = x.type ? norm(v)===norm(x.a) : v===x.a;
  if(Q.good){ Q.right++; if(Q.s==='mistakes') S.err=S.err.filter(k=>k!==x.key); }
  else if(!S.err.includes(x.key)) S.err.push(x.key);
  save(); render(); $('#next')?.focus();
}
function next(){
  Q.i++; Q.pick=null;
  if(Q.i>=Q.keys.length){ Q.done=true; if(Q.s!=='mistakes') setBest(Q.s, Math.floor(Q.right/Q.keys.length*6)); }
  render(); ($('#typed')||$('#result')||$('.opts button'))?.focus();
}
function quizHtml(){
  if(Q.done){ const all=Q.right===Q.keys.length; return `<div class="quiz stack" id="result" tabindex="-1"><h2>${t('res')(Q.right,Q.keys.length)}</h2><p>${all?t('resOk'):t('resNo')}</p><div class="row"><a class="btn" href="#home">${t('back')}</a>${Q.s!=='mistakes'?`<button class="btn alt" data-do="again">${t('again')}</button>`:''}${!all&&Q.s!=='mistakes'?`<a class="btn alt" href="#mistakes">${t('mist')}</a>`:''}</div></div>`; }
  const x=question(Q.keys[Q.i]), done=Q.pick!==null, n=Q.keys.length;
  const ctx = Q.s==='mistakes' && x.src && x.src!=='grammar' ? `<details><summary>${t(x.src)}: ${x.d[x.src].title}</summary><div class="text">${x.src==='reading'?textHtml(x.d):scriptHtml(x.d)}</div></details>`:'';
  return `<div class="quiz stack"><small>${t('of')(Q.i+1,n)}</small><div class="bar"><i style="width:${(Q.i+(done?1:0))/n*100}%"></i></div>${ctx}
  ${x.type?`<label for="typed">${t('type')}</label><p class="q">${x.q}</p><form id="tf" class="stack"><input type="text" id="typed" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" value="${done?esc(Q.pick):''}" ${done?'readonly':''}>${done?'':`<button class="btn">${t('check')}</button>`}</form>`
  :`<p class="q" lang="en">${x.q}</p><div class="opts" lang="en">${x.opts.map((o,i)=>`<button data-pick="${i}" ${done?'disabled':''} class="${done?(i===x.a?'ok':i===Q.pick?'no':''):''}">${o}</button>`).join('')}</div>`}
  <div aria-live="polite">${done?`<div class="fb ${Q.good?'ok':'no'}"><b>${Q.good?t('ok'):t('no')}</b> ${!Q.good?`${t('sol')} <b lang="en">${x.type?x.a:x.opts[x.a]}</b>.`:''}<br>${x.why}</div>`:''}</div>
  ${done?`<button class="btn" id="next" data-do="next">${Q.i+1<n?t('nextq'):t('end')}</button>`:''}</div>`;
}
const textHtml = (d=C()) => d.reading.text.split('\n').map(p=>`<p>${p.replace(/\{(.+?)\|(.+?)\|(.+?)\}/g,(_,e,d,r)=>`<button data-gloss="${S.lang==='de'?d:r}">${e}</button>`)}</p>`).join('');
const scriptHtml = (d=C()) => d.listening.lines.map(l=>`<p><b>${l[0]}:</b> ${l[1]}</p>`).join('');

// --- Schreiben: einfache, ehrliche Formprüfung
const LINK=/\b(and|but|because|so|then|first|however|although|when|if|also|after|before|finally)\b/gi;
const BAD=/\b(informations|homeworks|peoples|advices|equipments|(he|she|it) (have|don't|do|go|like)|i am agree|more better|since (two|three|four|five|\d{1,2}) (years|months|weeks)|didn't (went|saw|had|was|bought)|if i would|i am \w+ years? alt)\b/i;
function checks(x){
  x=x.replace(/[’‘]/g,"'"); const words=x.match(/[A-Za-zÀ-ž0-9'-]+/g)||[], body=x.trim(), some=words.length>=8;
  const lines=body.split('\n').filter(l=>l.trim());
  return {n:words.length, r:[words.length>=C().writing.min,
    some && lines.every((l,i)=>/^[^A-Za-zÀ-ž]*[A-ZÀ-ÞĞİŞ0-9]/.test(l.trim())) && !/[.!?]\s+[a-zà-ÿ]/.test(body),
    some && !/(^|[\s"(])i(?=[\s',.!?]|$)/.test(body),
    some && (/[.!?]["')]*$/.test(body) || (lines.length>1 && lines.at(-1).trim().split(/\s+/).length<=3)),
    new Set((x.match(LINK)||[]).map(w=>w.toLowerCase())).size>=2,
    some && !BAD.test(x)]};
}
const checkHtml = () => { const k=checks(S.draft[id()]||''); return `<p><b>${t('wc')(k.n,C().writing.min)}</b></p><ul class="checks">${t('c').map((c,i)=>`<li class="${k.r[i]?'ok':'no'}"><span>${c}</span><b>${k.r[i]?t('yes'):t('nope')}</b></li>`).join('')}</ul>`; };

// --- Sprechen: Rollenspiel mit Selbsteinschätzung, ohne Mikrofon
const speakStep = () => { const d=C().speaking, x=d.turns[Q.i]; return x ? {en:x[0],hint:S.lang==='de'?x[1]:x[2],model:x[3]} : {hint:S.lang==='de'?d.talk[0]:d.talk[1],model:d.talk[2]}; };
function rate(ok){
  Q.right+=ok; Q.i++; Q.show=false; stopSay();
  if(Q.i>C().speaking.turns.length){ Q.done=true; setBest('speaking',Q.right); }
  render(); ($('#result')||$('[data-do=hearTurn]')||$('[data-do=show]')).focus();
}
function speakHtml(){
  const n=C().speaking.turns.length+1;
  if(Q.done) return `<div class="quiz stack" id="result" tabindex="-1"><h2>${t('lit')(Q.right)}</h2><p>${Q.right===n?t('spOk'):t('spNo')}</p><div class="row"><a class="btn" href="#home">${t('back')}</a><button class="btn alt" data-do="again">${t('again')}</button></div></div>`;
  const x=speakStep();
  return `<div class="quiz stack"><small>${Q.i+1} / ${n}</small><div class="bar"><i style="width:${Q.i/n*100}%"></i></div>
  ${x.en?`<p class="q" lang="en">${x.en}</p><button class="btn alt" data-do="hearTurn">${t('listen')}</button>`:`<h2>${t('mono')}</h2>`}
  <p><b>${t('turn')}:</b> ${x.hint}</p>
  ${Q.show?`<div class="fb ok"><b>${t('ex')}</b><br><span lang="en">${x.model}</span></div><div class="row"><button class="say" data-do="hearModel">${t('listen')}</button></div><div class="row"><button class="btn" data-do="did">${t('did')}</button><button class="btn alt" data-do="more">${t('more')}</button></div>`:`<button class="btn" data-do="show">${t('show')}</button>`}</div>`;
}

// --- Seiten
const hero = (s,title,p='') => `<section class="hero" style="background:${HOUSE_COLOR[s]}"><div class="w"><div class="stack"><a href="#home">${t('back')}</a><h1 lang="en">${title}</h1><p>${t(s)}. ${p}</p></div>${house(s,best(s))}</div></section>`;
const views = {
  home(){
    const o=[...SK].sort((a,b)=>best(a)-best(b)), e=errs().length;
    const li=(h,a,b,n)=>`<li><a href="#${h}"><span>${a}</span><b>${n}</b><small>${b}</small></a></li>`;
    return `<section class="scene">${SKYLINE}<div class="road"></div><div class="w"><h1>${t('h1')}</h1><p>${t('intro')}</p><div class="topic"><label for="unit">${t('topic')}</label>${units().length>1?`<select id="unit" lang="en">${units().map(u=>`<option value="${u}" ${u===U()?'selected':''}>${topic(u)}</option>`).join('')}</select>`:`<b lang="en">${topic()}</b>`}</div><nav class="street">${SK.map(s=>`<a href="#${s}">${house(s,best(s))}<span>${t(s)}<i>${t('lit')(best(s))}</i></span></a>`).join('')}</nav></div></section>
    <section class="sec"><div class="w two"><div class="stack"><h2>${t('today')}</h2><p class="mut">${t('todayP')}</p><ul class="steps">${e?li('mistakes',t('fix')(e),t('fixP'),''):''}${li(o[0],`${t(o[0])}: ${C()[o[0]].title||topic()}`,t('weak'),best(o[0])+'/6')}${li(o[1],`${t(o[1])}: ${C()[o[1]].title||topic()}`,t('next'),best(o[1])+'/6')}</ul></div>
    <div class="stack can"><h2>${t('can')}</h2><p class="mut">${t('canP')}</p><div>${K().can.map((c,i)=>`<label><input type="checkbox" id="can${i}" data-can="${i}" ${S.can[S.cls+'.'+i]?'checked':''}>${L(c)}</label>`).join('')}</div></div></div></section>`;
  },
  words(){ return hero('words',topic())+`<section class="sec"><div class="w stack">${Q?quizHtml():`<h2>${t('learn')}</h2><p>${t('learnP')}</p><div class="words">${C().words.map((w,i)=>`<div class="word"><b lang="en">${w[0]}</b><button class="say" data-say="${i}" aria-label="${t('listen')}: ${w[0]}">${t('listen')}</button><span>${L([w[1],w[2]])}</span><small lang="en">${w[3]}</small></div>`).join('')}</div>${ttsFail?`<p class="mut">${t('noTts')}</p>`:''}<button class="btn" data-do="start">${t('start')}</button>`}</div></section>`; },
  grammar(){ const g=C().grammar; if(!Q) startQuiz('grammar'); return hero('grammar',g.title)+`<section class="sec"><div class="w two"><div class="stack"><p>${L(g.rule)}</p><table class="rule">${g.table.map(r=>`<tr><td>${r[0].split('|')[S.lang==='de'?0:r[0].includes('|')?1:0]}</td><td lang="en">${r[1]}</td></tr>`).join('')}</table></div>${quizHtml()}</div></section>`; },
  listening(){ const l=C().listening; if(!Q) startQuiz('listening'); return hero('listening',l.title,t('hear'))+`<section class="sec"><div class="w two"><div class="stack"><div class="row"><button class="btn" data-do="play">${t('listen')}</button><button class="btn alt" data-do="slow">${t('slow')}</button><button class="btn alt" data-do="stop">${t('stop')}</button></div>${ttsFail?`<p>${t('noTts')}</p>`:''}${ttsFail||Q.done?`<h3>${t('script')}</h3><div class="text stack" lang="en">${scriptHtml()}</div>`:''}</div>${quizHtml()}</div></section>`; },
  reading(){ const r=C().reading; if(!Q) startQuiz('reading'); return hero('reading',r.title,t('tap'))+`<section class="sec"><div class="w two"><div class="text stack" lang="en">${textHtml()}</div>${quizHtml()}</div></section>`; },
  speaking(){ if(!Q) startSpeak(); return hero('speaking',C().speaking.title)+`<section class="sec"><div class="w two"><div class="stack"><p>${t('sayIt')}</p>${ttsFail?`<p class="mut">${t('noTts')}</p>`:''}</div>${speakHtml()}</div></section>`; },
  writing(){ const w=C().writing; return hero('writing',w.title,L(w.task))+`<section class="sec"><div class="w two"><div class="stack"><h2>${t('task')}</h2><ul>${w.points.map(p=>`<li>${L(p)}</li>`).join('')}</ul><h3>${t('help')}</h3><div class="chips" lang="en">${w.help.map((h,i)=>`<button data-help="${i}">${h}</button>`).join('')}</div><label for="draft"><b>${t('your')}</b></label><textarea id="draft" lang="en" spellcheck="false">${esc(S.draft[id()]||'')}</textarea></div>
    <div class="quiz stack"><h2>${t('checks')}</h2><div id="checks">${checkHtml()}</div><small style="display:block">${t('checkNote')}</small><div class="row"><button class="btn" data-do="submit">${t('saveW')}</button><button class="btn alt" data-do="model">${Q?.model?t('hide'):t('model')}</button></div><p id="saved" aria-live="polite"></p>${Q?.model?`<div class="text" lang="en" style="white-space:pre-line">${w.model}</div>`:''}</div></div></section>`; },
  mistakes(){ if(!Q&&errs().length) startQuiz('mistakes'); return `<section class="sec"><div class="w stack"><h1>${t('mist')}</h1><p>${Q?t('mistP'):t('mist0')}</p>${Q?quizHtml():`<a class="btn" href="#home">${t('back')}</a>`}</div></section>`; },
  plan(){ return `<section class="sec"><div class="w stack"><h1>${t('plan')}, ${S.cls}. ${t('cls')}</h1><p>${t('planP')(K().level)}</p><ol class="plan">${K().plan.map((p,u)=>{ const on=K().units[u], n=SK.reduce((a,x)=>a+best(x,u),0); return `<li><b lang="en">${p[0]}</b><span>${L([p[1],p[2]])}</span><br><span class="mut" lang="en">${p[3]}</span>${on?`<div class="row"><button class="say" data-unit="${u}" aria-label="${t('open')}: ${p[0]}">${t('open')}</button><em>${t('lit')(n,36)}</em></div>`:`<br><small>${t('soon')}</small>`}</li>`; }).join('')}</ol><h3>${t('src')}</h3><p class="mut">${t('srcP')}</p></div></section>`; }
};
function render(){
  const r=route(); document.documentElement.lang=S.lang;
  const nav=(h,x)=>`<a href="#${h}" ${r===h?'aria-current="page"':''}>${x}</a>`;
  $('#top').innerHTML=`<div class="w"><a class="logo" href="#home">KlarEnglisch</a>${nav('mistakes',`${t('mist')} (${errs().length})`)}${nav('plan',t('plan'))}<div class="seg" role="group" aria-label="${t('cls')}"><span>${t('cls')}</span>${[1,2,3,4].map(c=>`<button data-cls="${c}" aria-pressed="${S.cls===c}">${c}</button>`).join('')}</div><div class="seg" role="group" aria-label="${t('lang')}">${['de','tr'].map(l=>`<button data-lang="${l}" aria-label="${l==='de'?'Deutsch':'Türkçe'}" aria-pressed="${S.lang===l}">${l.toUpperCase()}</button>`).join('')}</div></div>`;
  app.innerHTML=views[r]();
  $('#foot').innerHTML=`<div class="w"><p>${S.sample?t('foot'):t('foot2')}</p><button data-do="reset">${t('reset')}</button></div>`;
}
const go = () => { stopSay(); Q=null; render(); scrollTo(0,0); app.focus({preventScroll:true}); };
document.addEventListener('click', e=>{
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(d.cls){ S.cls=+d.cls; save(); stopSay(); Q=null; render(); $(`[data-cls="${d.cls}"]`).focus(); }
  else if(d.lang){ S.lang=d.lang; save(); render(); $(`[data-lang="${d.lang}"]`).focus(); }
  else if(d.unit){ setUnit(d.unit); location.hash='home'; }
  else if(d.pick) answer(+d.pick);
  else if(d.say) say([C().words[d.say][0], C().words[d.say][3]]);
  else if(d.gloss){ if(!b.dataset.open){ b.dataset.open=1; b.append(` (${d.gloss})`); } else { delete b.dataset.open; b.lastChild.remove(); } }
  else if(d.help){ const a=$('#draft'), h=C().writing.help[d.help], pre=a.value.slice(0,a.selectionStart), post=a.value.slice(a.selectionEnd); const ins=(pre&&!/\s$/.test(pre)?' ':'')+h+' '; a.value=pre+ins+post; a.focus(); a.selectionStart=a.selectionEnd=(pre+ins).length; draft(); }
  else ({start(){ startQuiz('words'); render(); $('#typed').focus(); }, next, again(){ const s=Q.s; Q=null; if(s==='speaking') startSpeak(); else if(s!=='words') startQuiz(s); render(); app.focus(); },
    play(){ say(C().listening.lines.map(l=>l[1])); }, slow(){ say(C().listening.lines.map(l=>l[1]),.7); }, stop:stopSay,
    hearTurn(){ say([speakStep().en]); }, hearModel(){ say([speakStep().model]); }, show(){ Q.show=true; render(); $('[data-do=did]').focus(); }, did(){ rate(1); }, more(){ rate(0); },
    model(){ Q=Q?.model?null:{model:true}; render(); $('[data-do=model]').focus(); },
    submit(){ const r=checks(S.draft[id()]||'').r; const n=r.filter(Boolean).length; setBest('writing', r[0]?n:Math.min(n,3)); render(); $('#saved').textContent=t('savedW'); $('[data-do=submit]').focus(); },
    reset(){ S={...S,best:{},err:[],can:{},draft:{},unit:{},sample:false}; save(); go(); }})[d.do]?.();
});
function draft(){ S.draft[id()]=$('#draft').value; save(); $('#checks').innerHTML=checkHtml(); }
document.addEventListener('input', e=>{ if(e.target.id==='draft') draft(); });
const setUnit = u => { S.unit={...S.unit,[S.cls]:+u}; save(); stopSay(); Q=null; };
document.addEventListener('change', e=>{ if(e.target.id==='unit'){ setUnit(e.target.value); render(); $('#unit').focus(); return; } const i=e.target.dataset.can; if(i){ S.can[S.cls+'.'+i]=e.target.checked; save(); } });
document.addEventListener('submit', e=>{ e.preventDefault(); const v=$('#typed').value; if(v.trim()) answer(v); });
addEventListener('hashchange', go);
const start = d => { let old=null; try { old=JSON.parse(localStorage.getItem(KEY)); } catch {} S={...sample(),...migrate(old),...migrate(d?.S)}; Q=d?.S?.v===2&&d.Q||null; render(); };
const hot = window.claude?.hot; hot?.snapshot?.(()=>({S,Q}));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
