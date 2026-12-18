import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {buildJet} from './aircraft'
import {vaporTitle} from './vapor'
import {roomCamera} from './rooms'
import {landingShot,landscape,contact} from './motion'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ignoreMobileResize:true})
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const sat=x=>Math.max(0,Math.min(1,x)),lin=(v,a,b)=>sat((v-a)/(b-a))
function ease(p,a,b){const k=lin(p,a,b);return k*k*(3-2*k)}
const mix=(a,b,t)=>a+(b-a)*t
const opacity=(el,n)=>{el.style.opacity=n;el.style.visibility=n<.0001?'hidden':'visible'}
const stage=one('.stage'),story=one('.story'),craft=one('#craft'),space=one('#airspace'),showroom=one('#showroom')
const plane=one('.approach'),sky=one('.atmosphere'),shade=one('.shade'),opening=one('.opening')
const controls=one('.story-controls'),scenes=all('.scenes>div'),rooms=all('.interiors img'),runway=one('#runway'),shadow=one('.shadow')
const aBackup=one('#airspace img'),bBackup=one('#showroom img'),inspect=one('.inspect'),pins=one('#pins'),blade=one('#a-title')
const headline=one('h1'),haze=one('.haze')
let draw,cabin,vapor,initialSpan=plane.offsetWidth
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let W=innerWidth,H=stage.offsetHeight,portrait=W/H<.834
function measure(){W=innerWidth;H=stage.offsetHeight;portrait=W/H<.834;initialSpan=plane.offsetWidth;vapor?.invalidate()}
function setup(){
 if(!reduced.matches&&craft.getContext('webgl2',{alpha:true,antialias:true})){
    try{
      draw=buildJet(craft);cabin=roomCamera(draw)
      vapor=vaporTitle(draw.renderer,headline)
      vapor?.prepare().catch(()=>{vapor=null})
      cabin.ready.then(()=>{
        if(!tour&&cache>.103&&cache<.686&&craft.parentElement===space)openingScene(cache,true)
      })
    }catch(err){console.warn('Switching to pre-rendered aircraft',err);draw=null}
 }
}
// Jump targets frame the subject. Chapter indicators change as the
// new shot appears, before its camera reaches the jump target.
const starts=[0,.145,.274,.432,.711,.912]
const keys=[0,.18,.327,.465,.757,1],chapters=['In flight','Flight deck','Lounge','Suite','Cruise','Arrival']
function jump(el,p=0){stop();const y=el.offsetTop+(el.offsetHeight-el.firstElementChild.offsetHeight)*p;window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'})}
const timeline=one('.timeline')
keys.forEach((x,i)=>{
  const b=document.createElement('button');b.setAttribute('aria-label','View '+chapters[i]);b.title=chapters[i]
  b.onclick=()=>i===5&&!reduced.matches?landingReplay():jump(story,x);timeline.append(b)
})
const chaptersUI=all('.timeline button')
const play=one('#play')
let tour,flightTrigger
const replay=one('#replay')
function stop(){
 if(!tour)return
 cancelAnimationFrame(tour.frame)
 ScrollTrigger.update()
 flightTrigger?.getTween()?.progress?.(1)
 tour=null
 wake()
 if(quality<1&&cache>=.602&&scrollY<story.offsetHeight)openingScene(cache,true)
 play.classList.remove('on');play.lastElementChild.textContent='Play tour'
 play.setAttribute('aria-label','Play flight tour')
}
play.onclick=()=>tour?stop():runTour()
function landingReplay(){
 stop()
 if(reduced.matches){jump(story,1);return}
 runTour(.741)
}
replay.onclick=landingReplay
function runTour(from,until=1){
 const current=story.offsetHeight-H,obj={f:from??scrollY/current}
 if(obj.f>.965)obj.f=0
 play.classList.add('on');play.lastElementChild.textContent='Pause'
 play.setAttribute('aria-label','Pause flight tour')
 // Drive the renderer directly at subpixel precision during playback.
 // The scrollbar follows and remains available to take over at any time.
 const follow=()=>{
   scrollTo({top:current*obj.f,behavior:'instant'})
   openingScene(obj.f)
 }
 // Use the display clock, with a bounded step after shader compilation
 // or a background-tab pause. No missed frame can skip the touchdown.
 let last=0
 const advance=now=>{
   if(!tour)return
   if(last){
     // Give the approach extra screen time without changing wheel contact.
     const approach=ease(obj.f,.737,.776)*(1-ease(obj.f,.83,.867))
     const pass=1-ease(obj.f,.065,.12)
     obj.f=Math.min(until,obj.f+Math.min(126,now-last)/(27000+13000*approach+7200*pass))
   }
   last=now
   follow()
   if(obj.f>=until)stop()
   else tour.frame=requestAnimationFrame(advance)
 }
 tour={frame:requestAnimationFrame(advance)}
 follow()
}
for(const ev of ['wheel','touchstart','keydown'])window.addEventListener(ev,e=>{if(!play.contains(e.target))stop()},{passive:true})
document.addEventListener('click',e=>{if(!play.contains(e.target))stop()},true)
one('#scroll').onclick=()=>reduced.matches?jump(story,keys[1]):runTour(undefined,keys[1])
one('#skip').onclick=()=>{stop();one('#plan').scrollIntoView()}
let cache=-1,idleSeconds=0,standby=0,lastIdle=0
const airPicture=one('#air-picture')
let slowFrames=0,lowPower=false
function idle(now){
 standby=0
 if(!draw||document.hidden||reduced.matches||tour||cache<.953||craft.parentElement!==space||scrollY>story.offsetHeight-H*.25)return
 if(lowPower){
   airPicture.classList.add('drift')
   return
 }
 if(now-lastIdle>=32){
   idleSeconds+=Math.min(.09,(now-lastIdle)/1000)
   lastIdle=now
   const pose=landingShot(cache,W/H,idleSeconds)
   landscape(runway,pose,W/H)
   draw(pose,Math.max(.93,quality))
 }
 standby=requestAnimationFrame(idle)
}
function wake(){
 if(!standby&&!tour&&cache>=.953&&scrollY<=story.offsetHeight-H*.25)standby=requestAnimationFrame(idle)
}
document.addEventListener('visibilitychange',wake)
// Lower the drawing-buffer cost only if consecutive animation frames
// miss the time budget. Restore crisp detail as soon as the view rests.
let lastDraw=0,overruns=0,fast=0,quality=1,restFrame
function paint(pos){
 const now=performance.now(),elapsed=now-lastDraw
 lastDraw=now
 if(elapsed>80&&elapsed<3000)slowFrames++
 else if(elapsed<45)slowFrames=Math.max(0,slowFrames-1)
 if(slowFrames>=3)lowPower=true
 if(elapsed>1600)overruns=0
 else if(elapsed>42)overruns++
 else overruns=Math.max(0,overruns-1)
 fast=elapsed<20?fast+1:0
 if(fast>45&&quality<1){quality=Math.min(1,quality*1.18);fast=0}
 if(overruns>=3){quality=Math.max(.55,quality*.78);overruns=0}
 draw(pos,quality)
 if(quality<1&&!tour)restFrame=setTimeout(()=>{
   if(!tour&&(!standby||lowPower))draw(pos,1)
 },220)
}
function openingScene(progress,force=false){
 if(progress===cache&&!force)return
 clearTimeout(restFrame)
 cache=progress
 if(cache<=.953){idleSeconds=0;airPicture.classList.remove('drift')}
 else wake()
 let p=reduced.matches?keys[Math.min(5,Math.floor(progress*5.7))]:progress
 const fade=1-ease(p,.008,.052)
 opacity(opening,fade)
 opening.inert=p>.05
 controls.classList.toggle('start',p<.055)
 // The view pulls out of the suite window on a logarithmic dolly,
 // then tracks the flight on a single continuous camera path.
 const approach=lin(p,0,.158)
 const z=Math.exp(3.62*approach**2.19)
 const through=ease(p,.12,.147)
 opacity(plane,draw?1-through:through>=1?0:1)
 // Descend through the type, then line up the flight deck with the lens.
 const dive=ease(p,.002,.052),level=ease(p,.053,.111)
 const scale=mix(1,(portrait?1.36*W:Math.min(.90*W,1.58*H))/initialSpan,ease(p,0,.076))
 const center=(portrait?1.5:-2.8)*dive*(1-level)
 plane.style.transform='translateY(calc((var(--level) - 50svh) * '+(1-dive)+' + '+center+'svh + (var(--cruise) - 50svh) * '+level+')) scale('+(z*scale)+')'
 plane.style.zIndex=p<.101?'1':'auto'
 const skyShade=ease(p,.046,.113)
 opacity(haze,1-skyShade)
 opacity(shade,skyShade)
 const titlePhase=lin(p,.01,.097)
 const cloud=titlePhase>0&&titlePhase<1&&vapor&&!reduced.matches
 if(cloud)vapor(titlePhase,W,H,portrait)
 opacity(headline,cloud?0:1-ease(titlePhase,.08,.72))
 // Lightweight softening on browsers without a WebGL 2 context.
 if(!vapor){
   const spread=titlePhase>0&&titlePhase<.73?ease(titlePhase,.025,.735):0
   headline.style.filter=spread?'blur('+spread*.16+'em)':'none'
   headline.style.transform=spread?'scale('+(1+spread*.2)+')':'none'
 }
 sky.style.transform='scale('+(1+.16*approach-.11*ease(p,.681,.92))+')'
 const times=[[.115,.163,.225,.288],[.235,.288,.373,.438],[.385,.438,.509,.579],[.533,.579,.605,.651]]
 const layers=[]
 for(let i=0;i<3;i++){
   const [a,b,c,d]=times[i]
   if(p>a&&p<d)layers.push([i,lin(p,a,d),ease(p,a,b)])
 }
 const outside=p>=.602
 const rendered=draw&&p>.103&&p<.602&&cabin(p,W,H,Math.max(.84,quality))
 rooms.forEach((img,i)=>{
   const [a,b,c,d]=times[i]
   const alpha=ease(p,i===0?.113:a,b)*(1-ease(p,i===3?c:times[i+1][1]-.007,d))
   img.style.zIndex=i+2
   opacity(img,draw?0:alpha)
   if(alpha>0&&(!rendered||i===3)){
     const f=lin(p,a,d)
     img.style.transformOrigin=i===2?'78% 36%':i===1?'50% 44%':'50% 50%'
     img.style.transform='scale('+(1+f*f*(i===3?2.72:.48))+')'
   }
 })
 if((cloud||rendered||outside)&&craft.parentElement!==space)space.append(craft)
 opacity(space,cloud?1:rendered?ease(p,.108,.128)*(1-ease(p,.588,.602)):outside?(draw?ease(p,.602,.645):1):0)
 if(!outside)opacity(runway,0)
 opacity(shadow,0)
 if(cloud){
   opacity(craft,1);opacity(aBackup,0);space.style.maskImage='none'
 }else if(rendered){
   opacity(craft,1)
   opacity(aBackup,0)
   // A soft reflection over the windscreen replaces the hard polygon cut.
   const edge=ease(p,.112,.148)
   space.style.maskImage=edge<1?'radial-gradient(ellipse '+(10+104*edge)+'% '+(9+102*edge)+'% at 50% '+(portrait?38:42)+'%, black 62%, transparent 100%)':'none'
 }else if(outside){
   space.style.maskImage='none'
   const pos=landingShot(p,W/H,idleSeconds)
   const {fade:ground,pitch,alt}=pos
   opacity(runway,ground)
   if(ground>0)landscape(runway,pos,W/H)
   opacity(craft,draw?1:0)
   if(draw){if(p>.602&&p<.686)cabin.reflect(p);paint(pos)}
   else{
     const changed=p>.942?'land':pos.noseGear>.7?'wheels':'flight'
     const path='media/'+changed+'.webp'
     if(aBackup.getAttribute('src')!==path)aBackup.src=path
     const aspect=W/H
     aBackup.style.transform='translateY('+(-Math.min(4,alt*1.35))+'%) rotate('+(-pitch)+'rad) scale('+(portrait?1.034:1)+')'
     shadow.style.top=(50+(.207*aspect*590/1050)*100)+'%'
     opacity(shadow,.62*ease(p,.822,contact))
   }
   opacity(aBackup,draw?0:1)
 }
 scenes.forEach((el,i)=>{
   const [a,b,c,d]=i===3?[.695,.74,.766,.815]:i===4?[.881,.937,1.07,1.1]:times[i]
   const show=ease(p,a+.01,b)*(1-ease(p,c-.005,d-.022))
   if(i===4)replay.disabled=show<.98
   opacity(el,show);el.style.transform='translateY('+(1-show)*26+'px)'
 })
 const active=starts.findLastIndex(k=>k<=p)
 chaptersUI.forEach((el,i)=>{
   const amount=lin(p,starts[i],starts[i+1]??1)
   el.style.setProperty('--progress',(active>=i?(i===0||i===5?100:Math.max(20,amount*100)):0)+'%')
   el.setAttribute('aria-current',i===active?'step':'false')
 })
 window.Altura?.sound(p)
}
const hangar=one('#aircraft'),spec=one('.spec-copy'),cut=one('.cut-copy'),views=all('#view-controls button')
views.forEach((el,i)=>el.onclick=()=>jump(hangar,[.195,.538,.759][i]))
let studio=-1
function showcase(progress,force=false){
 if(progress===studio&&!force)return
 clearTimeout(restFrame)
 studio=progress
 let p=reduced.matches?[.18,.51,.76,1][Math.min(3,Math.floor(progress*3.5))]:progress
 const reveal=ease(p,.038,.19),push=ease(p,.273,.492),tilt=ease(p,.556,.752),close=ease(p,.823,.991)
 const lift=ease(p,.35,.483)*(1-ease(p,.811,.907))
 const park=ease(p,.881,.976)
 const board=ease(p,.954,.998)
 const size=portrait?29.6:Math.max(29,33.8*W/H)
 const span=mix(mix(size,portrait?Math.max(16,31*W/H):19.4,push),portrait?26.75:29.8,close)
 const bank=portrait?mix(mix(-.52,-1.18,push),-.12,close):mix(-.198*tilt,-.05,close)
 const focus=mix(mix(portrait?0:-4.22*reveal,1.22,push),0,close)
 const fy=mix(portrait?-1.13*push:0,1.1,close)
 const el=mix(1.564-.57*tilt,.124,close)
 const ramp=one('#apron')
 opacity(ramp,park)
 if(craft.parentElement!==showroom)showroom.append(craft)
 opacity(craft,draw?1:0)
 const pose={el,bank,span:span-(portrait?1.16:5.4)*park,focus:focus-.73*park,fy:fy-.6*park,az:.31*close,lift,landing:park,compression:.096*park,open:board,spin:74*p,clock:27*p,fade:park,shadowOnly:true}
 if(draw)paint(pose)
 else {
   const path=p>.96?'media/land.webp':p>.93?'media/flight.webp':lift>.22?'media/cut.webp':'media/top.webp'
   if(bBackup.getAttribute('src')!==path)bBackup.src=path
   bBackup.style.transform=lift>.22?'translateY('+(100*fy/span*Math.cos(el)*W/H)+'%) rotate('+(bank+.22)+'rad) scale('+(22/span*Math.max(1,W/H*590/1050))+')':portrait&&p<.92?'rotate(-36deg) scale(1.36)':'none'
 }
 opacity(bBackup,draw?0:1)
 const step=one('#enter')
 opacity(step,board);step.inert=board<.8
 const [x,y]=draw?.entry||[74,50]
 step.style.left=x+'%';step.style.top=y+'%'
 opacity(blade,1-reveal);opacity(spec,reveal*(1-ease(p,.255,.359)))
 opacity(cut,ease(p,.315,.441)*(1-ease(p,.82,.926)))
 let hot=ease(p,.463,.534)*(1-ease(p,.819,.877))
 opacity(inspect,hot);opacity(pins,hot);pins.inert=inspect.inert=hot<.5
 all('#pins button').forEach((node,i)=>{
    const off=([-4,-1.55,1.37,4.36,6.84][i]-focus)/span
    node.style.left=(50+100*off*Math.cos(bank))+'%'
    node.style.top=(50+100*(off*Math.sin(bank)+fy/span*Math.cos(el))*W/H)+'%'
 })
 views.forEach((v,i)=>v.setAttribute('aria-pressed',i===(p<.37||p>.91?0:p<.609?1:2)))
}
one('#enter').onclick=()=>{stop();one('figure button').click()}
const album=one('#cabin'),track=one('.track'),albumButtons=all('.album-title button')
const maxX=()=>Math.max(0,track.offsetWidth+track.offsetLeft*2-W)
let albumP=0
function slide(p){
 albumP=p;track.style.transform='translate3d('+(-p*maxX())+'px,0,0)'
 one('.album-rule').style.setProperty('--pos',(5+95*p)+'%')
 albumButtons[0].disabled=p<.001;albumButtons[1].disabled=p>.999
}
albumButtons.forEach((b,i)=>b.onclick=()=>jump(album,sat(albumP+(i*2-1)*W*.65/Math.max(1,maxX()))))
all('figure button').forEach(b=>b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))jump(album,sat((b.offsetLeft-W*.16)/maxX()))}))
// Native sticky sections preserve scrolling, keyboard navigation and touch inertia.
const header=one('header'),links=all('nav a'),routes=one('#routes'),dep=one('#departures')
function navigation(){
 const y=scrollY
 const dark=[routes,dep].some(el=>y>=el.offsetTop-48&&y<el.offsetTop+el.offsetHeight-48)
 header.classList.toggle('solid',y>story.offsetHeight-86)
 header.classList.toggle('dark',dark)
 const index=links.findLastIndex(l=>one(l.hash).offsetTop<y+H*.32)
 links.forEach((l,i)=>{if(i===index)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')})
}
// Final approach, from cloud level into the white footer. Keep a minimum
// flight time even on a fast flick or when End jumps straight to the bottom.
const ending=one('.closing'),pad=one('#final-air'),fallback=one('#final-air img'),clouds=one('.final-sky')
let finalProgress=0,finalFrame=0,lastFinal=0,preview=0,lastTarget=-1,finalAge=0
function finishShot(p){
 const touchdown=ease(p,.709,.867)
 const brake=ease(p,.55,1),gear=ease(p,.527,.689),nose=ease(p,.552,.705)
 const height=pad.clientHeight
 const free=innerHeight-one('footer').offsetHeight-header.offsetHeight
 const fraction=portrait?.87:Math.min(.536,Math.max(.32,(free-12)*3.23/W))
 const span=24.75/fraction
 const spanNow=span*(1.09-.09*brake)
 const parkedY=Math.max(W*fraction*.145+10,free*.5)
 const coast= Math.min(H*.15,Math.max(0,H*.27-parkedY))
 const reach=1-(1-p)**2.42
 const float=ease(p,.89,1)*Math.sin(finalAge*.37)
 const tilt=(.062+.028*Math.sin(Math.PI*p))*(1-ease(p,.71,.888))
 const compress=.099*touchdown+.081*Math.sin(Math.PI*lin(p,.714,.826))
 const dx=-(1-reach)*(.55+.51*fraction)
 const lift=(1-touchdown)*.114*H
 const room=Math.max(0,ending.getBoundingClientRect().bottom-header.offsetHeight-parkedY-W*fraction*.162-8)
 const offset=height/2-parkedY-Math.min(room,lift+coast*(1-brake))
 pad.style.transform='translate3d('+dx*100+'%,'+offset+'px,0)'
 // Keep the headline against blue while the plane crosses onto the
 // white landing surface. Do not unfold the gear against the clouds.
 const clear=ease(p,.313,.527)
 clouds.style.maskImage='linear-gradient(black '+(80-40*clear)+'%,transparent '+(100-43*clear)+'%)'
 clouds.style.backgroundPosition='50% 50%,'+(50+9*p)+'% '+(55+44*p)+'%'
 if(craft.parentElement!==pad)pad.append(craft)
 opacity(craft,draw?1:0);opacity(fallback,draw?0:1)
 if(draw){
   const pos={span:spanNow,el:.046-.027*brake+.008*float,az:.309-.211*brake+.024*float,fy:.891,
     landing:gear,noseGear:nose,pitch:tilt,compression:compress,
     fade:ease(p,.529,.843)*.41,shadowOnly:true,alt:(1-touchdown)*3,clock:8*p+finalAge,flap:.5*(1-brake),
     spin:64*p+finalAge,tyreRun:Math.max(0,reach-.95)*150,noseRun:Math.max(0,reach-.991)*150}
   if(p>=1)draw(pos,1)
   else paint(pos)
 }else{
   const image=gear>.76?'media/wheels.webp':'media/flight.webp'
   if(fallback.getAttribute('src')!==image)fallback.src=image
   fallback.style.transform='scale('+(fraction*1.12*Math.max(1,W/height*.562))+') rotate('+(-tilt)+'rad)'
 }
}
function finalLoop(now){
 finalFrame=0
 if(document.hidden||scrollY+innerHeight<ending.offsetTop){finalProgress=0;lastTarget=-1;return}
 const start=ending.offsetTop-H*.11
 const end=document.documentElement.scrollHeight-innerHeight
 const target=reduced.matches?1:lin(scrollY,start,end-1)
 if(target===0&&finalProgress===0&&lastTarget===0)return
 const dt=Math.min(.105,Math.max(.008,(now-lastFinal)/1000))
 const diff=target-finalProgress
 if(target===1&&finalProgress===1&&dt<.041){finalFrame=requestAnimationFrame(finalLoop);return}
 lastTarget=target;lastFinal=now
 const step=Math.sign(diff)*Math.min(Math.abs(diff)*(1-Math.exp(-dt*9)),dt*(diff<0?.78:.42))
 finalProgress=reduced.matches||Math.abs(diff)<.001?target:finalProgress+step
 if(finalProgress===1&&!reduced.matches)finalAge+=dt
 else finalAge=0
 clearTimeout(restFrame)
 finishShot(finalProgress)
 if(!reduced.matches&&(target!==finalProgress||target===1&&!lowPower))finalFrame=requestAnimationFrame(finalLoop)
}
function finale(){
 if(scrollY+innerHeight<ending.offsetTop){finalProgress=0;lastTarget=-1;return}
 if(!finalFrame)finalFrame=requestAnimationFrame(finalLoop)
}
function endReplay(){
 stop();cancelAnimationFrame(preview);finalProgress=0;lastTarget=-1
 let start=0
 const tick=now=>{
   if(!start)start=now
   const t=lin(now-start,0,4250)
   scrollTo({top:mix(ending.offsetTop-70,document.documentElement.scrollHeight-innerHeight,t*t*(3-2*t)),behavior:'instant'})
   finale()
   preview=t<1?requestAnimationFrame(tick):0
 }
 preview=requestAnimationFrame(tick)
}
one('#watch').onclick=()=>runTour(0)
one('#flypast').onclick=endReplay
for(const e of ['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>{cancelAnimationFrame(preview);preview=0},{passive:true})
document.addEventListener('visibilitychange',finale)
function triggers(){
 measure();setup()
 for(const [trigger,fn] of [[story,openingScene],[hangar,showcase],[album,slide]]){
   const v={p:0}
   const motion=gsap.to(v,{p:1,ease:'none',onUpdate:()=>{
      if(trigger===story&&tour)return
      if(trigger.offsetTop>scrollY+H||trigger.offsetTop+trigger.offsetHeight<scrollY){if(trigger===album)slide(v.p);return}
      fn(v.p)
   },scrollTrigger:{trigger,start:'top top',end:()=>'+='+(trigger.offsetHeight-H),scrub:reduced.matches?true:.49,invalidateOnRefresh:true}})
   if(trigger===story)flightTrigger=motion.scrollTrigger
 }
 let queued=false
 function sync(){
  queued=false
  const y=scrollY
  navigation();wake();finale()
  if(y<story.offsetHeight&&craft.parentElement!==space)openingScene(sat(y/(story.offsetHeight-H)),true)
  if(y+H>=hangar.offsetTop-10&&y<hangar.offsetTop+hangar.offsetHeight&&craft.parentElement!==showroom)showcase(sat((y-hangar.offsetTop)/(hangar.offsetHeight-H)),true)
 }
 function resize(){
    measure();navigation();finale()
    if(scrollY<story.offsetHeight)openingScene(sat(scrollY/(story.offsetHeight-H)),true)
    else if(scrollY+H>=hangar.offsetTop-10&&scrollY<hangar.offsetTop+hangar.offsetHeight)showcase(sat((scrollY-hangar.offsetTop)/(hangar.offsetHeight-H)),true)
    slide(sat((scrollY-album.offsetTop)/(album.offsetHeight-H)))
 }
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(sync)}},{passive:true})
 ScrollTrigger.addEventListener('refresh',resize)
 reduced.addEventListener('change',()=>{stop();ScrollTrigger.refresh()})
 document.fonts.ready.then(()=>ScrollTrigger.refresh())
 function viewCabin(){
    stop()
    const shot=location.hash==='#cockpit'?keys[1]:reduced.matches?.428:.325
    scrollTo({top:Math.round(shot*(story.offsetHeight-H)),behavior:'instant'})
    flightTrigger?.update()
    flightTrigger?.getTween()?.progress?.(1)
    openingScene(shot,true)
 }
 addEventListener('hashchange',()=>{if(location.hash==='#interior'||location.hash==='#cockpit')viewCabin()})
 const loaded=()=>{
    ScrollTrigger.refresh()
    if(location.hash==='#arrival')landingReplay()
    else if(location.hash==='#interior'||location.hash==='#cockpit')viewCabin()
    else if(location.hash==='#tour'&&!reduced.matches)runTour(0)
    else if(location.hash==='#finale'){
      if(reduced.matches)scrollTo(0,document.documentElement.scrollHeight)
      else endReplay()
    }
 }
 if(document.readyState==='complete')requestAnimationFrame(loaded)
 else addEventListener('load',loaded,{once:true})
 resize()
 requestAnimationFrame(()=>{if(draw&&scrollY===0&&cache<=.01){opacity(space,0);draw({span:30})}})
 if(!reduced.matches){
   gsap.fromTo('.intro img',{xPercent:-9},{xPercent:9,ease:'none',scrollTrigger:{trigger:'.intro',start:'top 90%',end:'bottom 20%',scrub:true}})
 }
}
triggers()
