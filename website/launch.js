// moots app splash, adapted for a responsive full-window reveal.
(()=>{
  const host=document.getElementById('moots-launch')
  const root=document.documentElement
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  // Count the visit before showing the splash, even if the user leaves mid-animation.
  const visitKey='moots.site.homeVisited'
  let returning=document.referrer.startsWith(location.origin+'/')
  try {
    if (sessionStorage.getItem(visitKey)) returning=true
    else sessionStorage.setItem(visitKey,'1')
  } catch {
    // Storage may be blocked. Still skip the intro on reload and history navigation.
    const type=performance.getEntriesByType('navigation')[0]?.type
    returning ||= type==='reload' || type==='back_forward'
  }
  if (returning || (location.hash && location.hash!=='#home') || motion.matches || scrollY>1 || document.hidden) {
    root.classList.add('skip-intro')
    host.remove()
    return
  }
  const $=id=>host.querySelector('#ml-'+id)
  const canvas=host.querySelector('svg')
  const body=$('body'), eyes=$('eyes'), type=$('type'), glow=$('glow'), dust=$('dust')
  const [m,t,s]=type.children
  const curtain=$('curtain'), lenses=[$('lens-a'),$('lens-b')]
  const length=2030, unit=.412, clamp=n=>Math.max(0,Math.min(1,n))
  const mix=(a,b,p)=>a+(b-a)*p
  const smooth=u=>u*u*(3-2*u)
  const transform=(node,value)=>node.setAttribute('transform',value)
  const alpha=(node,value)=>node.setAttribute('opacity',clamp(value))
  const parts=d=>d.split('M ').slice(1).map(subpath=>subpath.match(/[0-9.]+ [0-9.]+/g).map(p=>p.split(' ').map(Number)))
  const original=parts(body.getAttribute('d'))[0]
  const pupils=parts(eyes.getAttribute('d'))
  const word=parts('M 219 28 C 239 28 252 36 261 49 C 263 52 266 52 268 49 C 277 36 290 28 310 28 C 341 28 364 49 364 80 C 364 111 341 132 310 132 C 290 132 277 124 268 111 C 266 108 263 108 261 111 C 252 124 239 132 219 132 C 188 132 165 111 165 80 C 165 49 188 28 219 28 Z M 223.2 54.7 C 235.8 54.7 241.4 64.6 238.6 80 C 235.8 95.4 227.4 105.3 214.8 105.3 C 202.2 105.3 196.6 95.4 199.4 80 C 202.2 64.6 210.6 54.7 223.2 54.7 Z M 314.2 54.7 C 326.8 54.7 332.4 64.6 329.6 80 C 326.8 95.4 318.4 105.3 305.8 105.3 C 293.2 105.3 287.6 95.4 290.4 80 C 293.2 64.6 301.6 54.7 314.2 54.7 Z')

  // Match the original seven soft tips to the outline of the joined o's.
  // Subdividing the letter curves at their midpoints preserves their silhouette.
  function subdivide(points,split) {
    const mid=(p,q)=>[(p[0]+q[0])*.5,(p[1]+q[1])*.5]
    const out=[points[0]]
    for(let i=0;i<points.length-1;i+=3){
      const [a,b,c,d]=points.slice(i,i+4)
      if(!split.includes(i/3)){out.push(b,c,d);continue}
      const l=mid(a,b),r=mid(c,d),n=mid(b,c),v=mid(l,n),w=mid(n,r)
      out.push(l,v,mid(v,w),w,r,d)
    }
    return out
  }
  const oval=subdivide(word[0],[3,4,8,9])
  const holes=word.slice(1).map(path=>{
    const q=subdivide(path,[0,1,2,3])
    return q.slice(6).concat(q.slice(1,7))
  })
  const tips=original.slice(0,-1).filter((_,i)=>i%6===0).map(([x,y])=>Math.atan2(y-82.5,x-82.5))
  const sparkle=[
    [245,534,-38,-64,-37,-40,9],[335,509,39,-60,37,-38,6.5],
    [659,512,-87,11,-42,16,7.5],[834,565,88,-8,27,-35,12],
    [873,396,99,-9,31,-15,5],[292,438,-49,-31,-42,-23,2.2],
    [375,418,49,-39,51,-15,2.7],[688,366,-80,19,-37,37,1.6]
  ]
  let breadth=390, extent=844, raf=0
  function measure(){
    const width=host.clientWidth, height=host.clientHeight
    if(!width||!height)return
    // Match the app on phones. Limit wordmark size independently on wide screens.
    const scale=Math.min(width/390,height/320,Math.max(1,Math.min(width/890,1.65)))
    breadth=width/scale
    extent=height/scale
    canvas.setAttribute('viewBox',[-breadth/2,-extent/2,breadth,extent].join(' '))
    for(const node of host.querySelectorAll('#ml-open, #ml-open rect, #ml-curtain > rect')){
      node.setAttribute('x',-breadth/2-1)
      node.setAttribute('y',-extent/2-1)
      node.setAttribute('width',breadth+2)
      node.setAttribute('height',extent+2)
    }
  }
  function render(ms){
    const step=(a,b)=>clamp((ms-a)/(b-a))
    const ease=(a,b)=>smooth(step(a,b))
    const hump=(a,b)=>Math.sin(Math.PI*step(a,b))**2
    const blink=(a,b)=>1-.934*hump(a,b)
    const anticipation=hump(18,287)
    const rise=step(217,692),air=4*rise*(1-rise)
    const launch=hump(152,390),landing=hump(591,837)
    const join=ease(524,882)
    const wink=hump(1255,1429)
    const release=ease(1383,1672)
    const fade=1-ease(1490,1710)
    const zoom=(1-.036*wink+.31*release)*unit
    const height=8*anticipation-47*air+6.5*landing-4*hump(750,943)
    const moveX=-5*anticipation+8*air
    const spin=(-11*anticipation+16*air-6*landing)*Math.PI/180
    const sin=Math.sin(spin),cos=Math.cos(spin)
    const size=.55+.118*ease(150,431)
    const sx=size*(1+.12*anticipation-.108*launch+.17*landing)
    const sy=size*(1-.17*anticipation+.125*launch-.18*landing)
    const pulse=1+.124*landing-.044*hump(748,912)+.016*hump(833,990)
    const lookX=6*ease(27,176)-11*ease(324,549)+5*ease(564,777)
    const lookY=-6*ease(30,197)+12*ease(333,583)-6*ease(612,738)
    const flex=tips.map((angle,i)=>{
      const delay=25*Math.sin(angle)+9*Math.cos(i*3)
      const bend=9*hump(148+delay,427+delay)-6*hump(481+delay,737+delay)
      const stretch=5*Math.sin(angle*2+ms*.014)*hump(36,720)+4*hump(379+delay,615+delay)
      return [stretch*Math.cos(angle)+.63*bend*Math.sin(angle),stretch*Math.sin(angle)+bend]
    })
    function morph(points,target,eye=-1){
      const eyeX=eye===0?68.46:101.04, eyeY=eye===0?86.62:80.88
      const pupil=blink(75+eye*16,227+eye*16)
      const targetX=eye===0?219:310
      const lid=blink(1255+eye*12,1429+eye*12)
      let path=''
      for(let i=0;i<points.length;i++){
        let [x,y]=points[i]
        let [tx,ty]=target[i]
        if(eye===-1){
          const n=Math.round(i/6)
          if(Math.abs(n*6-i)<=1){
            const [dx,dy]=flex[n%7]
            x+=dx
            y+=dy
          }
        }else{
          x=eyeX+(x-eyeX)*(1+.06*(1-pupil))+lookX
          y=eyeY+(y-eyeY)*pupil+lookY
          tx=targetX+(tx-targetX)*(1+.04*(1-lid))
          ty=80+(ty-80)*lid
        }
        const u=(x-82.5)*sx,v=(y-82.5)*sy
        const px=mix(u*cos-v*sin+moveX,((tx-264.5)*pulse-9.5)*zoom,join)
        const py=mix(u*sin+v*cos,(ty-66)*zoom*(2-pulse),join)+height
        path+=(i===0?'M':i%3===1?'C':' ')+px.toFixed(2)+' '+py.toFixed(2)
      }
      return path+'Z'
    }
    body.setAttribute('d',morph(original,oval))
    eyes.setAttribute('d',morph(pupils[0],holes[0],0)+morph(pupils[1],holes[1],1))
    const tint=ease(773,1040)
    body.setAttribute('fill','rgb('+Math.round(54+201*tint)+','+Math.round(237+18*tint)+',255)')
    alpha(body,fade)
    alpha(eyes,fade)
    function letter(el,cx,startAt,side){
      const u=step(startAt,startAt+305)
      const show=1-(1-u)**3
      const pop=hump(startAt+60,startAt+274)
      const scale=.26+.74*show+.107*pop
      const x=(cx-274)*zoom+side*(-29*(1-show)+3.6*pop)
      const y=14*(1-show)-3*pop+height*.32
      const angle=side*(-18*(1-show)+4*pop)
      transform(el,'translate('+x+' '+y+') rotate('+angle+') scale('+(zoom*scale)+') translate('+(-cx)+' -66)')
      alpha(el,ease(startAt,startAt+112))
    }
    letter(m,79,675,-1)
    letter(t,410,724,1)
    letter(s,503,781,1)
    alpha(type,fade)
    transform(glow,'translate('+moveX+' '+height+')')
    alpha(glow,.69*hump(10,1028)+.24*hump(633,1276))
    for(let i=0;i<sparkle.length;i++){
      const [start,span,x,y,dx,dy,r]=sparkle[i]
      const u=step(start,start+span),push=1-(1-u)**3
      const radius=r*Math.sin(Math.PI*u)**.78
      const el=dust.children[i]
      transform(el,'translate('+(x+dx*push)+' '+(y+dy*push+10*u*u)+') rotate('+(-24+48*u)+') scale('+radius+')')
      alpha(el,Math.min(u*7,(1-u)*5))
    }
    if(ms>1450){
      curtain.setAttribute('mask','url(#ml-open)')
      const a=ease(1450,1525),b=step(1495,2010)
      const radius=Math.hypot(breadth/2,extent/2)*1.05*(b*b*(3-2*b))
      for(let i=0;i<2;i++){
        const lens=lenses[i]
        lens.setAttribute('cx',((i?310:219)-274)*zoom)
        lens.setAttribute('cy',14*zoom)
        lens.setAttribute('rx',a*18*zoom+radius)
        lens.setAttribute('ry',a*24*zoom+radius)
      }
    }else curtain.removeAttribute('mask')
  }
  function reveal(){
    if (root.classList.contains('launching')) {
      root.classList.remove('launching')
      window.dispatchEvent(new Event('moots-reveal'))
    }
  }
  function finish(){
    cancelAnimationFrame(raf)
    clearTimeout(timeout)
    window.removeEventListener('resize',measure)
    window.removeEventListener('pagehide',finish)
    window.removeEventListener('hashchange',finish)
    window.removeEventListener('keydown',finish)
    window.removeEventListener('wheel',finish)
    document.removeEventListener('visibilitychange',finish)
    motion.removeEventListener('change',finish)
    reveal()
    host.remove()
  }
  function frame(now){
    const elapsed=Math.max(0,now-start)
    if(elapsed>=length)return finish()
    if(elapsed>=1390)reveal()
    render(elapsed)
    raf=requestAnimationFrame(frame)
  }
  $('friend').removeAttribute('transform')
  dust.removeAttribute('opacity')
  const start=performance.now()
  const timeout=setTimeout(finish,length+500)
  root.classList.add('launching')
  host.hidden=false
  measure()
  render(0)
  window.addEventListener('resize',measure)
  window.addEventListener('pagehide',finish)
  window.addEventListener('hashchange',finish)
  window.addEventListener('keydown',finish)
  window.addEventListener('wheel',finish,{passive:true})
  document.addEventListener('visibilitychange',finish)
  motion.addEventListener('change',finish)
  host.addEventListener('click',finish)
  raf=requestAnimationFrame(frame)
})()
