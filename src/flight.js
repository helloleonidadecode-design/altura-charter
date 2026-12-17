import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {buildJet} from './aircraft'
import {roomCamera} from './rooms'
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
let draw,cabin
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let W=innerWidth,H=stage.offsetHeight,portrait=W/H<.834
function measure(){W=innerWidth;H=stage.offsetHeight;portrait=W/H<.834}
function setup(){
 if(!reduced.matches&&craft.getContext('webgl2',{alpha:true,antialias:true})){
    try{
      draw=buildJet(craft);cabin=roomCamera(draw.renderer,rooms)
    }catch(err){console.warn('Switching to pre-rendered aircraft',err);draw=null}
 }
}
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
 flightTrigger?.update()
 flightTrigger?.getTween()?.progress(1)
 tour=null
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
function runTour(from){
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
   if(last)obj.f=Math.min(1,obj.f+Math.min(126,now-last)/27000)
   last=now
   follow()
   if(obj.f>=1)stop()
   else tour.frame=requestAnimationFrame(advance)
 }
 tour={frame:requestAnimationFrame(advance)}
 follow()
}
for(const ev of ['wheel','touchstart','keydown'])window.addEventListener(ev,e=>{if(!play.contains(e.target))stop()},{passive:true})
document.addEventListener('click',e=>{if(!play.contains(e.target))stop()},true)
one('#scroll').onclick=()=>jump(story,keys[1])
one('#skip').onclick=()=>{stop();one('#plan').scrollIntoView()}
let cache=-1
// Lower the drawing-buffer cost only if consecutive animation frames
// miss the time budget. Restore crisp detail as soon as the view rests.
let lastDraw=0,overruns=0,fast=0,quality=1,restFrame
function paint(pos){
 const now=performance.now(),elapsed=now-lastDraw
 lastDraw=now
 if(elapsed>1600)overruns=0
 else if(elapsed>42)overruns++
 else overruns=Math.max(0,overruns-1)
 fast=elapsed<20?fast+1:0
 if(fast>45&&quality<1){quality=Math.min(1,quality*1.18);fast=0}
 if(overruns>=3){quality=Math.max(.55,quality*.78);overruns=0}
 draw(pos,quality)
 if(quality<1)restFrame=setTimeout(()=>{
   if(!tour)draw(pos,1)
 },220)
}
function openingScene(progress,force=false){
 if(progress===cache&&!force)return
 clearTimeout(restFrame)
 cache=progress
 let p=reduced.matches?keys[Math.min(5,Math.floor(progress*5.7))]:progress
 const fade=1-ease(p,.012,.085)
 opacity(opening,fade)
 opening.inert=p>.075
 controls.classList.toggle('start',p<.055)
 // The view pulls out of the suite window on a logarithmic dolly,
 // then tracks the flight on a single continuous camera path.
 const approach=lin(p,0,.158)
 const z=Math.exp(3.62*approach**2.19)
 const through=ease(p,.117,.15)
 opacity(plane,through>=1?0:1)
 plane.style.transform='scale('+z+')'
 sky.style.transform='scale('+(1+.16*approach-.11*ease(p,.681,.92))+')'
 const times=[[.115,.163,.225,.288],[.235,.288,.373,.438],[.385,.438,.509,.579],[.533,.579,.605,.651]]
 const layers=[]
 for(let i=0;i<3;i++){
   const [a,b,c,d]=times[i]
   if(p>a&&p<d)layers.push([i,lin(p,a,d),ease(p,a,b)])
 }
 const outside=p>=.602
 const rendered=draw&&layers.length&&cabin(layers,W,H)
 rooms.forEach((img,i)=>{
   const [a,b,c,d]=times[i]
   const alpha=ease(p,i===0?.113:a,b)*(1-ease(p,i===3?c:times[i+1][1]-.007,d))
   img.style.zIndex=i+2
   opacity(img,rendered&&i<3?0:alpha)
   if(alpha>0&&(!rendered||i===3)){
     const f=lin(p,a,d)
     img.style.transformOrigin=i===2?'78% 36%':i===1?'50% 44%':'50% 50%'
     img.style.transform='scale('+(1+f*f*(i===3?2.72:.48))+')'
   }
 })
 if((rendered||outside)&&craft.parentElement!==space)space.append(craft)
 opacity(space,rendered?through:outside?1:0)
 if(!outside)opacity(runway,0)
 opacity(shadow,0)
 if(rendered){
   opacity(craft,1)
   opacity(aBackup,0)
   // A soft reflection over the windscreen replaces the hard polygon cut.
   const edge=ease(p,.122,.147)
   space.style.maskImage=edge<1?'radial-gradient(ellipse '+(26+138*edge)+'% '+(13+129*edge)+'% at 50% '+(portrait?38:42)+'%, black 42%, transparent 100%)':'none'
 }else if(outside){
   space.style.maskImage='none'
   const out=ease(p,.611,.769),track=ease(p,.751,.943)
   const approach=ease(p,.751,.842),level=ease(p,.85,.936)
   const ground=ease(p,.765,.827)
   const deploy=ease(p,.751,.819),touch=.862,brake=.938
   const sink=1-lin(p,.778,touch)
   const alt=5.3*sink*(.47+.53*sink)
   const roll=lin(p,touch,brake)
   // Integrate forward speed, so horizon, pavement and tyres agree on
   // distance and stop together. Main contact precedes the nose wheel.
   const speed=1-ease(p,touch,brake)
   const distance=1060*(Math.min(p-touch,0)+(brake-touch)*(roll-roll**3+.5*roll**4-.5))
   const bump=Math.sin(Math.PI*lin(p,touch,.879))
   const pitch=.023*ease(p,.725,.816)+.042*ease(p,.814,.859)-.065*ease(p,.867,.906)-.005*Math.sin(Math.PI*lin(p,.906,.922))
   const compression=.069*ease(p,touch,.875)+.109*bump-.021*Math.sin(Math.PI*lin(p,.879,.905))
   const opening=ease(p,.941,.995)
   const aspect=W/H
   const cruise=portrait?26.7:Math.max(29.1,14.1*aspect)
   const stopSpan=portrait?27.5:Math.max(27.7,14.1*aspect)
   const wide=mix(cruise,stopSpan,track)
   const span=wide*Math.exp(Math.log((portrait?.145:.318)/wide)*(1-out))
   const az=.067+.28*ease(p,.663,.777)+.141*track+.044*Math.sin(track*Math.PI)
   const el=.012+.113*ease(p,.645,.754)-.098*approach+.034*level+(portrait?.074:0)*approach
   const fy=mix(.155,.785,out**2.68)-.69*approach-.159*bump+.106*level+(portrait?1.32:0)*approach
   const bank=.042*Math.sin(out*Math.PI)-.018*Math.sin(Math.PI*track)
   const focus=mix(.08,-.43,out**2.24)+(portrait?.42:.67)*track
   const pos={az,el,span,focus,fy,fz:1.28*(1-out**2),bank,landing:deploy,open:opening,pitch,compression,
     fade:ground,alt,distance,speed,smoke:lin(p,touch,.896),spin:82*p+distance*.37}
   opacity(runway,ground)
   if(ground>0){
     // Match the photographed tree line to the receding edge of the runway.
     const horizon=.5+aspect*((fy+2.42+alt)*Math.cos(el)-17*Math.sin(el))/(span+8.16)
     runway.style.transformOrigin='50% 63.5%'
     runway.style.transform='translate3d('+(-12-.16*distance)+'%,'+((horizon-.651)*100)+'%,0) scale(1.34,'+(portrait?1.57:1.51)+')'
     runway.style.filter=speed>.01?'blur('+(speed*1.85)+'px)':'none'
   }
   opacity(craft,draw?1:0)
   if(draw)paint(pos)
   else{
     const path=p>.862?'media/land.webp':'media/flight.webp'
     if(aBackup.getAttribute('src')!==path)aBackup.src=path
     aBackup.style.transform='translateY('+((portrait?2*track:0)-3*Math.sin(Math.PI*approach))+'%) rotate('+(-pitch)+'rad) scale('+(portrait?1.034:1)+')'
     shadow.style.top=(50+(.207*aspect*590/1050)*100)+'%'
     opacity(shadow,.62*ease(p,.833,.863))
   }
   opacity(aBackup,draw?0:1)
 }
 shade.style.opacity=1-.28*ease(p,.106,.154)+.28*ease(p,.641,.75)
 scenes.forEach((el,i)=>{
   const [a,b,c,d]=i===3?[.695,.74,.798,.853]:i===4?[.881,.937,1.07,1.1]:times[i]
   const show=ease(p,a+.01,b)*(1-ease(p,c-.005,d-.022))
   if(i===4)replay.disabled=show<.98
   opacity(el,show);el.style.transform='translateY('+(1-show)*26+'px)'
 })
 chaptersUI.forEach((el,i)=>{
   let amount=lin(p,keys[i],keys[i+1]??1.01)
   el.style.setProperty('--progress',(p>=keys[i]?(i===0||i===5?100:Math.max(20,amount*100)):0)+'%')
   el.setAttribute('aria-current',i===keys.findLastIndex(k=>k<=p)?'step':'false')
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
 const lift=ease(p,.35,.483)*(1-ease(p,.839,.935))
 const size=portrait?29.6:Math.max(29,33.8*W/H)
 const span=mix(mix(size,portrait?Math.max(16,31*W/H):19.4,push),portrait?26.75:29.8,close)
 const bank=portrait?mix(mix(-.52,-1.18,push),-.12,close):mix(-.198*tilt,-.05,close)
 const focus=mix(mix(portrait?0:-4.22*reveal,1.22,push),0,close)
 const fy=mix(portrait?-1.13*push:0,1.1,close)
 const el=mix(1.564-.57*tilt,.15,close)
 if(craft.parentElement!==showroom)showroom.append(craft)
 opacity(craft,draw?1:0)
 if(draw)paint({el,bank,span,focus,fy,az:.19*close,lift})
 else {
   const path=p>.93?'media/flight.webp':lift>.22?'media/cut.webp':'media/top.webp'
   if(bBackup.getAttribute('src')!==path)bBackup.src=path
   bBackup.style.transform=lift>.22?'translateY('+(100*fy/span*Math.cos(el)*W/H)+'%) rotate('+(bank+.22)+'rad) scale('+(22/span*Math.max(1,W/H*590/1050))+')':portrait&&p<.92?'rotate(-36deg) scale(1.36)':'none'
 }
 opacity(bBackup,draw?0:1)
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
  navigation()
  if(y<story.offsetHeight&&craft.parentElement!==space)openingScene(sat(y/(story.offsetHeight-H)),true)
  if(y+H>=hangar.offsetTop-10&&y<hangar.offsetTop+hangar.offsetHeight&&craft.parentElement!==showroom)showcase(sat((y-hangar.offsetTop)/(hangar.offsetHeight-H)),true)
 }
 function resize(){
    measure();navigation()
    if(scrollY<story.offsetHeight)openingScene(sat(scrollY/(story.offsetHeight-H)),true)
    else if(scrollY+H>=hangar.offsetTop-10&&scrollY<hangar.offsetTop+hangar.offsetHeight)showcase(sat((scrollY-hangar.offsetTop)/(hangar.offsetHeight-H)),true)
    slide(sat((scrollY-album.offsetTop)/(album.offsetHeight-H)))
 }
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(sync)}},{passive:true})
 ScrollTrigger.addEventListener('refresh',resize)
 reduced.addEventListener('change',()=>{stop();ScrollTrigger.refresh()})
 document.fonts.ready.then(()=>ScrollTrigger.refresh())
 const loaded=()=>{
    ScrollTrigger.refresh()
    if(location.hash==='#arrival')landingReplay()
 }
 if(document.readyState==='complete')requestAnimationFrame(loaded)
 else addEventListener('load',loaded,{once:true})
 resize()
 requestAnimationFrame(()=>{if(draw&&scrollY===0){opacity(space,0);draw({span:30})}})
 if(!reduced.matches){
   gsap.fromTo('.intro img',{xPercent:-9},{xPercent:9,ease:'none',scrollTrigger:{trigger:'.intro',start:'top 90%',end:'bottom 20%',scrub:true}})
   gsap.fromTo('.last-jet',{xPercent:-70,yPercent:-50},{xPercent:0,yPercent:0,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom 70%',scrub:true}})
   gsap.fromTo('.closing',{backgroundPosition:'50% 30%'},{backgroundPosition:'50% 85%',ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom 40%',scrub:true}})
 }
}
triggers()
