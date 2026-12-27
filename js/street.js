// Illustration: sechs Häuser. lit = Anzahl beleuchteter Fenster (0–6)
const HOUSE_COLOR = {words:'#0f6f73', grammar:'#5b3f8c', listening:'#2f5aa8', reading:'#8a4a2b', writing:'#b3263a', speaking:'#7a5200'};
function house(kind, lit) {
  let n = 0;
  const r = (x,y,w,h,f,e='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
  const p = (d,f) => `<path d="${d}" fill="${f}"/>`;
  const win = (x,y,w=28,h=34) => { const on = n++ < lit; return r(x-3,y-3,w+6,h+6,'#fff3df') + r(x,y,w,h,on?'#ffd75e':'#3a2a4c') + (on?p(`M${x} ${y+h}V${y+h*.4}L${x+w} ${y}V${y+h}Z`,'#ffe99c'):'') + r(x+w/2-1.5,y,3,h,'#fff3df') + r(x-5,y+h+3,w+10,5,'#0003'); };
  const row = (y,xs,w,h) => xs.map(x=>win(x,y,w,h)).join('');
  const shade = (x,y,w,h) => r(x,y,w,h,'#1f102b','opacity=".18"');
  const sign = (y,t,f) => r(24,y,152,25,f,'rx="4"') + `<text x="100" y="${y+18}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="600" font-size="16" fill="#fff">${t}</text>`;
  const door = (x,y,f) => p(`M${x} 270V${y+14}q17-22 34 0V270Z`,f) + `<circle cx="${x+27}" cy="${y+38}" r="2.5" fill="#ffd98a"/>`;
  const art = {
    words: () => r(12,82,176,188,'#17979a') + shade(150,82,38,188) + p('M4 84L30 44H170L196 84Z','#0b4f55') + r(136,26,18,34,'#0f6f73') + r(133,22,24,7,'#0b4f55')
      + row(98,[32,86,140]) + sign(148,'WORD SHOP','#0b4f55')
      + [0,1,2,3,4,5,6,7].map(i=>p(`M${12+i*22} 180h22l${i<4?-3:3} 22q-11 10-22 0Z`, i%2?'#fff3df':'#e2483d')).join('')
      + row(218,[22,60],26,24) + win(98,218,26,24) + door(142,216,'#0b4f55')
      + p('M18 270v-14h52v14ZM74 270v-14h52v14Z','#a8642f') + [24,37,50,63].map(x=>`<circle cx="${x}" cy="254" r="7" fill="#e2483d"/>`).join('') + [81,94,107,119].map(x=>`<circle cx="${x}" cy="254" r="7" fill="#f7b733"/>`).join(''),
    grammar: () => r(10,92,180,178,'#8361b8') + shade(152,92,38,178) + p('M10 94V52L70 94V52L130 94V52L190 94Z','#4a3275') + p('M16 88V66L47 88ZM76 88V66L107 88ZM136 88V66L167 88Z','#c9b6e8')
      + r(152,20,18,58,'#5b3f8c') + r(149,16,24,8,'#4a3275') + `<g fill="#fff3df" opacity=".75"><circle cx="164" cy="6" r="7"/><circle cx="176" cy="0" r="9"/></g>`
      + row(108,[24,86,148]) + sign(158,'WORKSHOP','#4a3275') + row(204,[24,148]) + p('M66 270V198H134V270Z','#fff3df') + p('M71 270V203H98V270ZM102 270V203H129V270Z','#4a3275') + win(86,212,28,20)
      + `<circle cx="38" cy="78" r="0"/>`,
    listening: () => p('M97 0h6l16 96H81Z','#33203f') + p('M100 14l12 78H88Z','#f98d72') + p('M92 40h16v4H92ZM88 62h24v4H88Z','#33203f')
      + `<g fill="none" stroke="#fff3df" stroke-width="5" stroke-linecap="round"><path d="M82 2q-10 12 0 24M118 2q10 12 0 24M68-6q-17 20 0 40M132-6q17 20 0 40"/></g><circle cx="100" cy="12" r="7" fill="#e2483d"/>`
      + r(16,92,168,178,'#4c80d6') + shade(150,92,34,178) + r(8,86,184,12,'#1f3f7c') + row(112,[30,86,142]) + sign(160,'RADIO','#1f3f7c') + row(204,[30,142]) + door(83,214,'#1f3f7c') + win(91,222,18,14),
    reading: () => p('M4 104L100 44L196 104Z','#f3d3a4') + p('M34 97L100 57L166 97Z','#8a4a2b') + p('M100 68q-12-7-24-4v20q12-3 24 4q12-7 24-4V64q-12-3-24 4Z','#fff3df') + r(99,68,2,20,'#8a4a2b')
      + r(10,104,180,28,'#8a4a2b') + `<text x="100" y="124" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="600" font-size="17" fill="#fff">LIBRARY</text>`
      + r(18,132,164,120,'#c9824f') + row(144,[42,86,130]) + row(202,[42,130]) + door(83,206,'#5e2f1a') + win(91,216,18,14)
      + [18,66,120,168].map(x=>r(x,132,14,120,'#fbe6c6')+r(x+9,132,5,120,'#dcb888')).join('') + r(10,250,180,8,'#f3d3a4') + r(4,258,192,12,'#dcb888'),
    speaking: () => r(14,84,172,186,'#e8ad2f') + shade(150,84,36,186) + p('M8 86V72H192V86Z','#6b4700') + p('M44 16h112q12 0 12 12v24q0 12-12 12H112L98 80V64H44q-12 0-12-12V28q0-12 12-12Z','#fff3df') + [72,100,128].map(x=>`<circle cx="${x}" cy="40" r="7" fill="#e2483d"/>`).join('')
      + row(100,[32,86,140]) + sign(148,'CAFÉ','#6b4700') + p('M12 178H188L196 198H4Z','#e2483d') + row(210,[24,62],26,26) + win(102,210,26,26) + door(144,212,'#6b4700')
      + r(30,252,44,5,'#6b4700') + r(49,257,6,13,'#6b4700') + r(86,252,44,5,'#6b4700') + r(105,257,6,13,'#6b4700'),
    writing: () => r(14,86,172,184,'#dc4a4a') + shade(150,86,36,184) + p('M6 88L22 50H64L100 22L136 50H178L194 88Z','#7c1728') + `<circle cx="100" cy="58" r="17" fill="#fff3df"/><path d="M100 47v11l8 5" fill="none" stroke="#33203f" stroke-width="3" stroke-linecap="round"/>`
      + row(102,[32,86,140]) + sign(150,'POST OFFICE','#7c1728') + row(196,[32,140]) + door(83,206,'#7c1728') + win(91,216,18,14)
      + p('M146 270v-44q0-14 17-14t17 14v44Z','#b3132a') + p('M142 228q0-20 21-20t21 20Z','#8c0d20') + r(152,234,22,5,'#33203f') + r(153,243,20,14,'#fff3df') + r(143,264,40,6,'#33203f')
  };
  return `<svg viewBox="0 -16 200 286" aria-hidden="true">${art[kind]()}</svg>`;
}
const SKYLINE = `<svg class="far" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<circle cx="905" cy="150" r="88" fill="#fff1b8"/>
<path d="M0 260Q170 170 360 245T760 220T1200 235V400H0Z" fill="#f58f73"/>
<path d="M560 400V120h8V88l16-34 16 34v32h8V400Z" fill="#dd6a6d"/><circle cx="584" cy="142" r="14" fill="#ffe0a6"/>
<path d="M690 400V235h26v-40l10-18 10 18v40h90v-40l10-18 10 18v40h26V400Z" fill="#dd6a6d"/>
<path d="M0 320Q120 250 260 310T540 300T860 310T1200 285V400H0Z" fill="#b84d68"/>
<g fill="#fff3df" opacity=".8"><path d="M130 90q8-26 34-20 14-26 42-10 28-6 32 30Z"/><path d="M1010 70q6-20 26-15 12-20 34-8 22-4 26 23Z"/></g></svg>`;
