// Three inks, printed in a 300 × 230 frame. The host poster supplies its palette.
(() => {
  const ink = 'var(--ink)', spot = 'var(--accent)', paper = 'var(--paper)';
  const repeat = (n, draw) => Array.from({ length:n }, (_, i) => draw(i)).join('');
  const line = (d, color = ink, w = 2) => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none"/>`;
  const cut = (d, fill = ink) => `<path d="${d}" fill="${fill}"/>`;
  const disc = (cx, cy, r, fill = ink) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
  const box = (x,y,w,h,r,fill = ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const turn = (angle,x,y,art) => `<g transform="rotate(${angle} ${x} ${y})">${art}</g>`;
  const piece = (angle,art) => `<g stroke="none" stroke-linecap="round" stroke-linejoin="round">${turn(angle,150,115,art)}</g>`;
  const flare = (x,y,r,fill=spot) => `<g transform="translate(${x} ${y}) scale(${r/20})">${cut('M0-20Q2-2 16 0Q2 2 0 20Q-2 2-16 0Q-2-2 0-20Z',fill)}</g>`;
  const star = (x,y,r,fill) => `<g transform="translate(${x} ${y}) scale(${r/30})">${cut('M0-31 8-10 31-9 13 5 19 27 0 14-19 27-13 5-31-9-8-10Z',fill)}</g>`;
  const spokes = (n,x,y,d,color,width) => repeat(n, i => turn(i*360/n,x,y,line(d,color,width)));

  const camera = piece(-11,
    box(52,54,37,16,3)+box(210,52,27,15,4)+box(97,58,13,11,3)+
    cut('M41 78Q41 67 54 67H110L126 39H188L205 67H248Q260 67 260 81V172Q260 186 246 186H55Q41 186 41 172Z')+
    cut('M47 94V80Q47 73 55 73H114L130 45H184L202 73H247Q254 73 254 81V94Z',paper)+
    box(137,51,40,12,2)+box(140,54,24,6,1,spot)+box(58,78,25,11,3)+disc(236,83,6)+disc(236,83,3,spot)+
    line('M48 174H252',paper,3)+box(49,99,32,70,4,spot)+
    repeat(6,i=>line('M'+(53+i*4.5)+' 104v60',ink,1.4))+
    line('M222 104H248M222 110H244M222 116H233',spot,2.6)+
    disc(155,128,65)+disc(155,128,59,paper)+disc(155,128,55)+
    spokes(48,155,128,'M155 76v4',paper,1.7)+disc(155,128,45,spot)+disc(155,128,41)+
    cut('M127 117Q143 91 173 104Q148 99 137 131Z',paper)+
    cut('M143 159Q180 162 186 125Q192 151 170 159Q155 166 143 159Z',spot)+
    flare(168,120,15,paper)+disc(149,138,5,spot)+flare(77,33,21)+flare(98,20,9,ink)
  );

  const reel = x => disc(x,116,24,ink)+disc(x,116,20,paper)+disc(x,116,16,ink)+
    spokes(6,x,116,'M'+x+' 99v6',paper,5);
  const cassette = piece(12,
    box(39,45,228,150,12)+box(33,38,230,151,12)+box(37,42,222,143,9,paper)+
    box(41,46,214,135,7)+box(48,52,200,96,9,spot)+
    cut('M50 67Q50 54 61 54H199L166 87H50Z',paper)+
    cut('M174 87L207 54H217L184 87ZM193 87L226 54H236L203 87ZM211 87L242 56Q246 58 246 63L222 87Z',ink)+
    line('M63 66H169M63 75H159',ink,2)+
    box(65,88,166,56,27)+box(114,102,68,28,4,paper)+
    cut('M114 103H127Q132 116 127 129H114ZM181 103H161Q156 116 161 129H181Z')+
    repeat(7,i=>line('M'+(130+i*5)+' 124v'+(i%3?-5:-11),ink,1.5))+
    reel(94)+reel(202)+cut('M78 182L87 153H209L218 182Z',paper)+
    cut('M83 181L90 157H206L213 181Z',spot)+
    disc(104,171,6)+disc(192,171,6)+box(121,162,11,8,2)+box(164,162,11,8,2)+
    [55,241].map(x=>disc(x,166,5,paper)+line('M'+(x-2)+' 166h4m-2-2v4',ink,1.7)).join('')+
    flare(47,24,13)+flare(249,22,23)
  );

  const letter = piece(-10,
    cut('M45 94L136 24Q147 14 158 23L247 93V201H45Z')+
    cut('M53 96L144 26Q148 24 151 27L241 96L147 162Z',spot)+
    turn(16,147,95,
      box(73,35,148,130,4)+box(78,39,138,122,2,paper)+
      cut('M147 106C133 94 113 83 115 67C117 48 140 49 147 63C156 46 180 50 180 68C180 82 163 95 147 106Z',spot)+
      line('M112 116H187M118 125H169',ink,3)+flare(101,75,13,ink)+flare(192,97,9)
    )+
    cut('M46 94L146 152L247 94V195H46Z')+
    cut('M51 103L135 151L51 190ZM241 103L159 151L241 190Z',paper)+
    cut('M55 196L139 151Q147 146 155 151L237 196Z',spot)+
    repeat(7,i=>line('M'+(77+i*9)+' 190l5-8',ink,1.7))+
    flare(48,52,24)+flare(25,68,10,ink)+flare(255,51,15,ink)
  );

  function stub(main,reverse){
    const stock=reverse?ink:paper, print=reverse?paper:ink;
    const outline='M43 65H255V103A12 12 0 0 0 255 127V165H43V127A12 12 0 0 0 43 103Z';
    return cut(outline,stock)+line(outline,ink,5)+
      box(68,75,114,80,3,main)+star(124,114,32,print)+
      flare(83,101,10,print)+flare(166,125,10,print)+
      line('M77 84H172M77 146H172',print)+
      repeat(10,i=>line('M192 '+(68+i*10)+'v5',print,2.2))+
      [3,2,5,1,2,3,1,2,4,2,1,5,2,1,3,2].map((width,i)=>line('M205 '+(77+i*5)+'h29',print,width*.8)).join('');
  }
  const ticket = piece(0,
    `<g transform="translate(-8 -17) rotate(-24 149 115)">${stub(ink,true)}</g>`+
    `<g transform="translate(5 20) rotate(11 149 115)">${stub(spot,false)}</g>`+
    flare(235,44,23)+flare(257,31,9,ink)+flare(46,192,14)
  );

  const mic = piece(0,
    line('M88 181C64 180 41 195 60 207C79 218 152 180 201 180C237 180 249 205 222 208C203 210 202 196 206 184C211 160 253 159 270 167',ink,5)+
    turn(46,147,117,
      box(138,188,18,15,2)+box(133,178,28,15,3)+
      cut('M119 89H175L160 190H134Z')+
      cut('M125 108H169L165 122H127Z',spot)+
      cut('M128 127H137L142 182H138Z',paper)+
      box(143,134,10,20,3,spot)+box(145,136,6,8,1)+
      disc(147,62,51)+disc(147,62,46,paper)+
      repeat(7,i=>{
        const d=(i-3)*11, h=Math.sqrt(46*46-d*d);
        return line('M'+(147+d)+' '+(62-h)+'q'+(-d*.43)+' '+h+' 0 '+(h*2),ink,3)+
               line('M'+(147-h)+' '+(62+d)+'q'+h+' '+(d*.43)+' '+(h*2)+' 0',ink,3);
      })+
      box(94,54,106,17,5)+box(98,58,98,9,3,spot)+
      line('M124 98Q147 110 170 98',ink,6)
    )+
    cut('M49 103L99 110L78 95L118 102L75 80L91 96Z',spot)+
    line('M137 28L132 46M99 39L119 57M255 118L238 110',ink,5)+
    flare(83,49,20)+flare(258,66,19)+flare(116,75,9,ink)
  );

  // Project the frames and sprocket holes along the same curved strip.
  function strip(){
    const y=t=>63+31*Math.cos(6*t-.4);
    const pts=(t,dy)=> (29+242*t).toFixed(1)+' '+(y(t)+dy).toFixed(1);
    const panel=(a,b,top,base,n=3)=>'M'+repeat(n+1,i=>pts(a+(b-a)*i/n,top)+' ')+repeat(n+1,i=>pts(b-(b-a)*i/n,base)+' ')+'Z';
    return cut(panel(0,1,0,101,36))+
      repeat(25,i=>cut(panel((i+.2)/25,(i+.8)/25,5,12,1),paper)+cut(panel((i+.2)/25,(i+.8)/25,89,96,1),paper))+
      repeat(4,i=>cut(panel((i+.055)/4,(i+.94)/4,17,84,11),i%2?spot:paper));
  }
  const film = piece(-8,
    strip()+turn(13,154,99,star(154,99,88,ink)+star(154,99,75,paper)+star(154,99,61,spot)+star(154,99,35,ink))+
    flare(61,55,26)+flare(42,29,10,ink)+flare(234,47,20,ink)+flare(254,34,11)+
    flare(148,191,18,ink)+flare(122,201,11)
  );
  window.mootsObjects = { camera, cassette, letter, ticket, mic, film };
})();
