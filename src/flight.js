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
const keys=[0,.184,.335,.481,.794,1],chapters=['In flight','Flight deck','Lounge','Suite','Cruise','Arrival']
function jump(el,p=0){stop();const y=el.offsetTop+(el.offsetHeight-el.firstElementChild.offsetHeight)*p;window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'})}
const timeline=one('.timeline')
keys.forEach((x,i)=>{
  const b=document.createElement('button');b.setAttribute('aria-label','View '+chapters[i]);b.title=chapters[i]
  b.onclick=()=>jump(story,x);timeline.append(b)
})
const chaptersUI=all('.timeline button')
const play=one('#play')
let tour
function stop(){
 if(tour)tour.kill()
 tour=null;play.classList.remove('on');play.lastElementChild.textContent='Play tour'
 play.setAttribute('aria-label','Play flight tour')
}
play.onclick=()=>{
 if(tour){stop();return}
 const current=story.offsetHeight-H,obj={f:scrollY/current}
 if(obj.f>.965)obj.f=0
 play.classList.add('on');play.lastElementChild.textContent='Pause'
 play.setAttribute('aria-label','Pause flight tour')
 tour=gsap.to(obj,{duration:23*(1-obj.f),f:1,ease:'none',onUpdate:()=>scrollTo({top:current*obj.f,behavior:'instant'}),onComplete:stop})
}
for(const ev of ['wheel','touchstart','keydown'])window.addEventListener(ev,e=>{if(!play.contains(e.target))stop()},{passive:true})
document.addEventListener('click',e=>{if(!play.contains(e.target))stop()},true)
one('#scroll').onclick=()=>jump(story,keys[1])
one('#skip').onclick=()=>{stop();one('#plan').scrollIntoView()}
let cache=-1
function openingScene(progress,force=false){
 if(progress===cache&&!force)return
 cache=progress
 let p=reduced.matches?keys[Math.min(5,Math.floor(progress*5.7))]:progress
 const fade=1-ease(p,.012,.085)
 opacity(opening,fade)
 opening.inert=p>.075
 controls.classList.toggle('start',p<.055)
 opacity(plane,p<.153?1:0)
 const approach=lin(p,0,.151)
 const z=Math.exp(3.12*approach**2.32)
 plane.style.transform='scale('+z+')'
 sky.style.transform='scale('+(1+.2*approach-.17*ease(p,.685,.95))+')'
 const arrival=ease(p,.803,.93)
 opacity(runway,arrival)
 const times=[[.123,.166,.224,.285],[.245,.292,.369,.427],[.393,.441,.515,.584],[.549,.597,.61,.661]]
 let room=-1
 for(let i=0;i<times.length;i++){
   const [a,b,c,d]=times[i]
   if(p>=(i===0?.106:b)&&p<(i===3?d:times[i+1][1]))room=i
 }
 if(p>=.108&&p<.123)room=0
 let rendered=false
 if(room>=0&&room<3&&draw){
   const [a,b,c,d]=times[room],v=lin(p,b,d)
   rendered=cabin(room,Math.pow(v,1.47),W,H)
 }
 rooms.forEach((img,i)=>{
   const [a,b,c,d]=times[i]
   const show=i===0?ease(p,.107,.15):ease(p,a,b)
   const alpha=show*(1-ease(p,i===3?c:times[i+1][1],i===3?d:times[i+1][1]+.001))
   if(i!==3)img.style.zIndex=i+2
   const f=lin(p,b,d)
   opacity(img,rendered&&i<=room?0:alpha)
   if(alpha>0){
     img.style.transformOrigin=i===2?'78% 45%':i===1?'50% 44%':'50% 50%'
     img.style.transform='scale('+(1+f*f*(i===3?2.4:draw?0:.17))+')'
   }
 })
 const outside=p>=.635
 const entry=ease(p,.13,.151)
 if(p<.151){
   const center=portrait?38:42
   const half=plane.offsetWidth*z*.042*100/W
   const h=plane.offsetHeight*z*.0215*100/H
   const delta=mix(h,63,entry)
   const t=mix(half*.84,68,entry),b=mix(half*1.08,68,entry)
   space.style.clipPath='polygon('+(50-t)+'% '+(center-delta)+'%,'+(50+t)+'% '+(center-delta)+'%,'+(50+b)+'% '+(center+delta)+'%,'+(50-b)+'% '+(center+delta)+'%)'
 }else space.style.clipPath='none'
 if((rendered||outside)&&craft.parentElement!==space)space.append(craft)
 opacity(space,rendered?1:outside?ease(p,.632,.685):0)
 if(rendered){
   opacity(craft,room===0?ease(p,.122,.15):1)
   opacity(aBackup,0)
 }else if(outside){
   const unroll=ease(p,.625,.786),land=ease(p,.798,.954),legs=ease(p,.789,.879)
   const span=mix(.36,portrait?25.6:Math.max(30,15*W/H),unroll**2.28)
   const endHeight=.209*span*H/W-2.42
   const fy=mix(.175,.73,unroll)+(endHeight-.73)*land
   const elevation=mix(.008,.136,unroll)-.103*land
   const pos={az:.23*Math.sin(unroll*Math.PI*.68)-.155*land,el:elevation,span,focus:mix(-3.302,0,unroll),fy,fz:1.245*(1-unroll),bank:.065*Math.sin(unroll*Math.PI),landing:legs,open:ease(p,.937,.995)}
   opacity(craft,draw?1:0)
   if(draw)draw(pos)
   else{
     const path=p>.90?'media/land.webp':'media/flight.webp'
     if(aBackup.getAttribute('src')!==path)aBackup.src=path
     aBackup.style.transform='translateY('+(portrait?11*land:0)+'%) scale('+(portrait?1.17:1)+')'
   }
   opacity(aBackup,draw?0:1)
   shadow.style.top=(50+(fy+2.4)/span*W/H*100)+'%'
   opacity(shadow,ease(p,.87,.945))
 }else opacity(shadow,0)
 shade.style.opacity=1-.28*ease(p,.106,.154)+.28*ease(p,.641,.75)
 scenes.forEach((el,i)=>{
   const [a,b,c,d]=i===3?[.72,.759,.811,.871]:i===4?[.898,.954,1.07,1.1]:times[i]
   const show=ease(p,a+.01,b)*(1-ease(p,c-.005,d-.022))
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
 if(draw)draw({el,bank,span,focus,fy,az:.19*close,lift})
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
   gsap.to(v,{p:1,ease:'none',onUpdate:()=>{
      if(trigger.offsetTop>scrollY+H||trigger.offsetTop+trigger.offsetHeight<scrollY){if(trigger===album)slide(v.p);return}
      fn(v.p)
   },scrollTrigger:{trigger,start:'top top',end:()=>'+='+(trigger.offsetHeight-H),scrub:reduced.matches?true:.34,invalidateOnRefresh:true}})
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
 addEventListener('load',()=>ScrollTrigger.refresh())
 resize()
 requestAnimationFrame(()=>{if(draw&&scrollY===0){opacity(space,0);draw({span:30})}})
 if(!reduced.matches){
   gsap.fromTo('.intro img',{xPercent:-9},{xPercent:9,ease:'none',scrollTrigger:{trigger:'.intro',start:'top 90%',end:'bottom 20%',scrub:true}})
   gsap.fromTo('.last-jet',{xPercent:-70,yPercent:-50},{xPercent:0,yPercent:0,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom 70%',scrub:true}})
   gsap.fromTo('.closing',{backgroundPosition:'50% 30%'},{backgroundPosition:'50% 85%',ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom 40%',scrub:true}})
 }
}
triggers()
