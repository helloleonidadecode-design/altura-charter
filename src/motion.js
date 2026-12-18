// Distances are metres in the aircraft's local frame. The runway, wheel
// rotation and camera track all reference the same integrated ground run.
const sat=t=>Math.max(0,Math.min(1,t))
const range=(v,a,b)=>sat((v-a)/(b-a))
const mix=(a,b,f)=>a+(b-a)*f
const ease=(p,a,b)=>{const t=range(p,a,b);return t*t*(3-2*t)}
const SC= Math.PI
export const contact=.856, noseDown=.895, stopped=.943
const speedScale=1370
const run=speedScale*(stopped-contact)
function advance(p){
 const t=range(p,contact,stopped)
 // Constant final approach speed. Brake pressure builds after contact and
 // tapers off at walking pace. The derivative reaches zero at the stop.
 return speedScale*Math.min(p-contact,0)+run*(t-t**3+.5*t**4-.5)
}
export function landingShot(p,aspect,seconds=0){
 const mobile=aspect<.834
 const out=ease(p,.611,.752), approach=ease(p,.757,.861)
 // Establish the runway before leaving the clean cruise configuration.
 // Lock both sets of wheels before the flare, also when scrubbing back.
 const final=.791
 const ground=ease(p,.76,final)
 const lower=ease(p,final,.821),noseGear=ease(p,final+.004,.824)
 const flare=ease(p,.827,contact+.004)
 const left=range(contact-p,0,contact-.766)
 const alt=left*(.94+5.9*left+1.65*left*left)
 const speed=1-ease(p,contact,stopped)
 const distance=advance(p)
 const settle=ease(p,contact+.004,noseDown)
 const elapsed=Math.max(0,p-contact)*27
 const noseTime=Math.max(0,p-noseDown)*27
 // The body drops over the main struts and rebounds once. Nose contact
 // compresses its own shorter shock, without lifting the main tyres.
 const main=.096*ease(p,contact,.865)+.177*Math.sin(10.7*elapsed)*Math.exp(-5.1*elapsed)*(1-ease(p,.89,.919))
 const noseLoad=.094*Math.sin(14*noseTime)*Math.exp(-6.5*noseTime)*(1-ease(p,.913,.932))
 const pitch=.017*ease(p,.73,.79)+.065*flare-.082*settle-noseLoad/10.75
 const opening=ease(p,.944,.998)
 const roll=range(p,contact,stopped)
 const pan=ease(p,.771,.882)
 const stop=ease(p,.86,.977)
 const rock=.004*Math.sin(elapsed*9)*Math.exp(-4.8*elapsed)
 const idle=ease(p,.953,1)
 const breathe=idle*(1-Math.cos(seconds*.43))*.5
 const slide=idle*Math.sin(seconds*.32)
 const widen=mobile?0:Math.max(0,aspect-1.83)*12.6
 // Start alongside the turbine. The camera overtakes the aircraft on
 // short final, then trucks gently back along the fuselage as it stops.
 const cruise=(mobile?27.35:26.6)+widen
 const wide=cruise+(mobile?-.97:-1.5)*pan+(mobile?.52:.85)*stop-(mobile?.32:.82)*breathe
 const span=wide*Math.exp(Math.log((mobile?.145:.318)/wide)*(1-out))
 const az=.067+.208*ease(p,.663,.751)+.285*pan-.088*stop+.024*slide
 const el=.012+.085*ease(p,.645,.754)-.071*approach+.025*stop+(mobile?.104:0)*approach+.009*breathe
 const focus=mix(.50,mobile?-.13:.145,out**2.28)+(mobile?.7:.885)*pan-(mobile?.41:.43)*stop+.16*slide
 const fy=mix(.155,mobile?-.18:.02,out**2.68)+.26*approach-.28*Math.sin(approach*SC)-.112*stop
      -.052*Math.sin(elapsed*10.4)*Math.exp(-3.8*elapsed)+(mobile?1.14:0)*approach+.08*breathe
 const bank=.042*Math.sin(out*SC)-.012*Math.sin(SC*pan)+rock
 const spin=112*p+distance*.52+seconds*1.7*idle
 return {az,el,span,focus,fy,fz:1.28*(1-out**2),bank,landing:lower,noseGear,open:opening,pitch,
   compression:main,flap:ease(p,.749,.824)*(1-ease(p,.922,.971)),
   spoilers:ease(p,.86,.874)*(1-ease(p,.917,.946)),
   fade:ground,alt,distance,speed,smoke:range(p,contact,.893),spin,
   tyreRun:Math.max(0,distance-advance(contact)),noseRun:Math.max(0,distance-advance(noseDown)),
   light:ground*(1-ease(p,.9,.94)),clock:p*27+seconds*idle}
}

// Match the far end of the WebGL surface to the same band of trees in
// the panorama. The nearer trees move faster than the distant mountains.
export function landscape(el,pose,aspect){
 const {az,fy,el:tilt,alt,span,speed,distance}=pose
 const horizon=.5+aspect*((fy+2.42+alt)*Math.cos(tilt)-18*Math.sin(tilt))/(span+8.64)
 const x=-.075*distance+4*(az-.46)
 el.style.transformOrigin='50% 63.5%'
 el.style.transform='translate3d('+x+'%,'+((horizon-.65)*100)+'%,0) scale(1.41,'+(aspect<.834?1.63:1.51)+')'
 el.style.setProperty('--drift',(-.189*distance)+'%')
 el.style.setProperty('--streak',(speed*2.3)+'px')
}
