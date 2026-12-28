// The web gallery uses printed artwork, separate from the in-app photography.
(() => {
  const ink='var(--ink)', paper='var(--paper)', accent='var(--accent)';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
  const circle=(x,y,r,color=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const path=(d,fill=ink)=>`<path d="${d}" fill="${fill}"/>`;
  const line=(d,stroke=ink,width=1)=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none"/>`;
  const shine=(x,y,r,color=ink)=>group(`translate(${x} ${y}) scale(${r/20})`,path('M0 -24Q1 -1 19 0Q1 1 0 24Q-1 1-19 0Q-1-1 0-24Z',color));
  const rays=(x,y,n,r,w,fill)=>group(`translate(${x} ${y})`,repeat(n,i=>group(`rotate(${i*360/n})`,path(`M0 0 L${-w} ${-r}h${w*2}Z`,fill))));
  const stars=(color)=>shine(47,28,9,color)+shine(27,44,4,color)+shine(249,175,12,color)+shine(271,156,6,color);

  const art = {...window.mootsObjects};
  // A stack of concentric heart-shaped records with a sweep of starlight.
  const heart='M0 97C-18 78 -107 33 -107 -26C-107 -88 -41 -113 0 -60C41 -113 107 -88 107 -26C107 32 18 78 0 97Z';
  art.heart=group('translate(150 115) rotate(-13)',
    repeat(9,i=>group(`scale(${1.06-i*.098})`,path(heart,i%2 ? paper:accent)))+
    group('scale(.39)',path(heart,accent))+
    line('M-90 12C-168 70-126 76 3 24C124-25 188-83 99-57',ink,3.2)+
    path('M86 -60l16 -3 -4 8Z')+
    path('M-10 -53C-26-69-55-70-72-49C-55-62-27-60-10-53Z','white'))+
    shine(229,49,28,'#fff7e8')+shine(248,29,9)+shine(38,86,14)+shine(48,68,6,'white')+
    shine(68,177,18,'white')+shine(92,196,7)+shine(235,159,11)+shine(253,143,5);

  // The face of a railway clock above Bellwater, with reflections on the lake.
  const skyline='M-5 168V146H14V131L25 119L38 130V139H47V114L51 107L54 89L58 107L62 113V145H74V125L91 110L107 122V142H128V95H122L130 85V72L135 80L149 32L164 80L169 72V85L177 95H170V134L183 117L197 128V146H213V132L218 118L222 110L226 118L231 131V138H240V116L254 103L269 117V147H279V138L291 125L305 140V168Z';
  art.clock=repeat(5,i=>circle(151,107,104-i*5,i%2?paper:accent))+
    path(skyline,paper)+circle(149,107,14,ink)+line('M149 96v11l7 4',paper,2.1)+
    repeat(9,i=>path(`M${137+i%3*10} ${129+Math.floor(i/3)*9}h3v5h-3Z`,accent))+
    repeat(22,i=>{
      const width=179-i*6+Math.sin(i*14)*20;
      return line(`M${149-width/2+8*Math.cos(i*3)} ${165+2.8*i}h${width}`,i%3?accent:ink,1.1);
    })+shine(33,58,10)+shine(260,26,8)+shine(276,61,4)+shine(17,82,4)+line('M182 41l69 -37',ink,1.1);

  // A sunset traced by the grooves of an LP.
  art.vinyl=circle(150,112,106,ink)+
    repeat(18,i=>`<circle cx="150" cy="112" r="${102-3*i}" stroke="${i%4?paper:accent}" fill="none" stroke-width="${i%4?.42:1.4}"/>`)+
    circle(150,112,46,accent)+circle(150,112,5,ink)+
    group('rotate(-22 150 112)',repeat(6,i=>line(`M3 ${93+i*7}h${65+i*10} M${237-i*9} ${93+i*7}H297`,accent,3)))+
    shine(221,51,25,'white')+shine(247,69,10,accent)+shine(82,167,15,paper)+shine(32,61,6);
  art.sun=group('translate(0 2)',circle(150,109,102,accent)+
    repeat(11,i=>{
      const y=i*8.7,dx=Math.sqrt(103**2-y**2);
      return line(`M${150-dx} ${109+y}h${dx*2}`,paper,1+i*.68);
    })+
    path('M0 198l37-5 62-20 42 17 40-12 58 10 62-20v62H0Z',ink)+
    path('M0 178l66-14 43 14 34-8 55 23 71-32 31 6v63H0Z',ink)+
    group('rotate(-29 151 115)',
      path('M143 78h16l-3 100h-10Z')+
      circle(151,68,17)+repeat(5,i=>line(`M139 ${61+i*4}h24`,paper,1.3))+
      line('M151 175C151 209 258 139 255 226',ink,3)))+
    shine(49,55,11)+shine(68,39,5)+shine(239,121,15,ink)+shine(255,97,7,'white');

  art.tennis=group('rotate(-24 150 115)',
    path('M-60 54H325v94H-60Z',accent)+
    line('M-65 54H325M-65 146H330M-50 66H370M-25 132H325M164 54v92M-65 98h229',paper,3))+
    group('rotate(-28 156 111)',circle(149,128,76,ink)+circle(149,111,76,paper)+
      line('M96 58C130 112 168 75 200 56M94 162C132 114 169 139 199 168',ink,4.5)+
      line('M95 57C131 110 168 73 200 54M94 161C130 112 169 137 199 166',accent,3))+
    stars(ink)+shine(101,86,16,'white');
  art.key=group('rotate(31 150 115)',circle(150,69,58,ink)+circle(150,69,42,paper)+circle(150,69,38,accent)+
    circle(150,69,17,paper)+path('M134 113h32v108h-32l-6-7h-21v-26h18v-13h-17v-16h26Z')+
    line('M156 133v78',paper,3)+line('M147 139v45',accent,2))+stars(ink)+shine(205,60,21,'white');
  art.radio=group('rotate(8 150 110)',repeat(7,i=>`<ellipse cx="150" cy="100" rx="${111-13*i}" ry="${72-8*i}" fill="none" stroke-width="${1.3+i*.4}" stroke="${ink}"/>`)+
    path('M163 13l-66 107 50-3-19 103 73-128-57 9Z',accent)+shine(72,47,16,accent)+shine(249,125,11,accent));

  art.star=group('translate(150 114) rotate(12)',repeat(9,i=>group(`scale(${1-i*.095})`,
    path('M0 -112L26-37 106-28 42 19 65 98 0 53-65 98-42 19-106-28-26-37Z',i%2?paper:i%4?accent:ink))))+stars(ink);
  art.eye=group('rotate(-8 150 115)',rays(150,115,48,108,3,accent)+
    path('M10 115Q150-61 290 115Q150 291 10 115')+path('M29 115Q150-24 271 115Q150 253 29 115',paper)+
    circle(150,115,65,ink)+circle(150,115,53,accent)+rays(150,115,48,52,1,ink)+circle(150,115,36,ink)+
    shine(170,97,22,paper)+shine(128,139,7,paper));
  art.coffee=group('rotate(-9 150 125)',circle(151,119,102,accent)+
    path('M54 77H214V144Q214 208 134 208Q54 208 54 144Z')+
    line('M209 88C284 68 269 170 204 170',ink,13)+
    `<ellipse cx="134" cy="77" rx="80" ry="23" fill="${ink}"/><ellipse cx="134" cy="77" rx="71" ry="17" fill="${paper}"/>`+
    group('translate(133 146) scale(.27)',path(heart,accent))+
    repeat(3,i=>line(`M${108+i*26} 66c-17 -19 17 -29 0 -48`,paper,6)))+stars(ink);
  art.flower=group('translate(151 111)',repeat(9,i=>group(`rotate(${40*i})`,
    path('M0 0C-95-131 77-151 0 0',accent)+line('M0 0C-8-22 -13-63 -10-81',ink,1.3)))+
    circle(0,0,39,ink)+circle(-12,-8,5,paper)+circle(12,-8,5,paper)+line('M-19 7Q0 29 19 7',paper,3))+stars(ink);

  const originals=[
    ['sun','ffd167','2a1121','ff492b','soft','Music'],
    ['radio','b6aaff','191337','ff4230','tall','Campus'],
    ['heart','ffb8d4','2e0926','ff1651','pop','K-pop'],
    ['key','74d9ec','131e38','fff04a','tall','Mystery'],
    ['tennis','e6ff69','102a25','349c64','sport','Campus'],
    ['clock','102150','d7f9ef','59c9ed','noir','Mystery']
  ];
  const palettes=[
    ['fff2ce','271832','ff5138'],['cde5fc','122873','f66f47'],['eda2dd','311739','b62666'],
    ['f3c64f','291943','ec483e'],['caf3df','052943','07bba2'],['f49d79','320d22','f72755'],
    ['e2dafd','1d1250','7852f4'],['f6eac4','16297d','4a9ffe'],['bcf868','0c2a2b','369b77']
  ];
  // Each featured object comes from the premise of its story.
  const motifs=[
    'heart','star','camera','ticket','vinyl','mic','coffee','mic','flower','star',
    'letter','mic','sun','radio','flower','coffee','ticket','camera',
    'key','clock','cassette','eye','ticket','flower','eye','letter',
    'vinyl','mic','cassette','radio','vinyl','mic','star','sun',
    'tennis','letter','heart','camera','mic','ticket','radio','heart',
    'film','camera','star','ticket','tennis','mic','film','letter','coffee'
  ];
  const faces=['pop','tall','soft','sport','noir'];
  const escapeTitle=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  function titleLines(title){
    if(!title.includes(' ')||title.length<8)return [title];
    const words=title.split(' ');
    return words.slice(1).map((_,i)=>[words.slice(0,i+1).join(' '),words.slice(i+1).join(' ')])
      .sort((a,b)=>Math.abs(a[0].length-a[1].length)-Math.abs(b[0].length-b[1].length))[0];
  }
  function type(title,face){
    const lines=titleLines(title);
    const upper=face==='tall'||face==='sport'||face==='noir';
    const sizes=lines.length===1?[63]:[54,54];
    const letters=lines.map((raw,i)=>{
      const text=upper?raw.toUpperCase():raw;
      const size=sizes[i];
      const w=Math.min(259,text.length*size*(upper?.76:.74));
      const y=lines.length===1?341:310+i*47;
      return `<text x="149" y="${y}" text-anchor="middle" font-size="${size}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${escapeTitle(text)}</text>`;
    }).join('');
    const angle=face==='pop'?-5:face==='sport'?-3:0;
    return `<g class="type ${face}" fill="${ink}" transform="rotate(${angle} 150 318)">${letters}</g>`;
  }
  window.mootsPoster=world=>{
    const n=Number(world.worldId.split('-')[1])-1;
    const base=world.worldId.startsWith('base-');
    const [object,bg,fg,spot,face,genre]=base?originals[n]:
      [motifs[n],...palettes[(n*5+Math.floor(n/9))%palettes.length],faces[n%faces.length],world.categories[0]];
    return `<span class="print" style="--ink:#${fg};--paper:#${bg};--accent:#${spot}" aria-hidden="true">
      <span class="poster-brand"></span><span class="poster-genre">${genre}</span>
      <svg viewBox="0 0 300 390" stroke="none">
        ${group('translate(0 34)',art[object])}
        ${type(world.title,face)}
      </svg>
    </span>`;
  };
})();
