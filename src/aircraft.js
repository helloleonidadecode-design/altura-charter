import * as T from 'three'
import {airfield} from './airfield'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const pi=Math.PI, cos=Math.cos,sin=Math.sin, V=(...p)=>new T.Vector3(...p)
const sat=x=>Math.max(0,Math.min(1,x))
export function buildJet(canvas) {
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.035,240)
 function group(parent){let obj=new T.Group();parent.add(obj);return obj}
 const craft=group(scene),frame=group(craft),top=group(craft),inside=group(craft),door=group(craft),stairs=group(craft)
 // A long horizon in the reflection map gives the metal a crisp moving
 // highlight as the camera travels past the wing and intake lips.
 const env=document.createElement('canvas');env.width=1024;env.height=512
 const g=env.getContext('2d'),gradient=g.createLinearGradient(0,0,0,512)
 ;['#225598','#4a8fd9','#b3d9ff','#f3f6ff','#fcffff','#66799a','#283a57','#c5c6ce','#656975','#434757'].forEach((c,i)=>gradient.addColorStop([0,.27,.408,.468,.495,.501,.53,.584,.741,1][i],c))
 g.fillStyle=gradient;g.fillRect(0,0,1024,512)
 for(const [x,y,w,h] of [[98,129,54,99],[71,88,80,17],[748,144,183,21],[687,225,7,41],[409,89,218,24],[35,219,493,7]]){
   g.fillStyle='#fff';g.fillRect(x,y,w,h)
 }
 const sky=new T.CanvasTexture(env);sky.mapping=T.EquirectangularReflectionMapping;sky.colorSpace=T.SRGBColorSpace;scene.environment=sky
 scene.environmentIntensity=.68
 const skyLight=new T.HemisphereLight(0xfff8ed,0xa7b4cf,.87);scene.add(skyLight)
 const sun=new T.DirectionalLight(0xfff0dc,2.19);sun.position.set(5,13,7);scene.add(sun)
 const rim=new T.DirectionalLight(0xc6e3ff,1.37);rim.position.set(2,2,-6);scene.add(rim)
 const rotors=[],legs=[],flaps=[],spoilers=[]
 const mat=(color,metalness=.25,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
 const white=mat(0xfffcf5,.235,.245),steel=mat(0xcad3db,.79,.155),black=mat(0x09101c,.4,.44),red=mat(0xde001f,.32,.215),ruby=mat(0x880314),chrome=mat(0xf5f4ef,.95,.135),seal=mat(0x4c535c),glass=mat(0x071524,.68,.11),wood=mat(0x774225,.12,.24),gold=mat(0xf2c17a,.83,.22),leather=mat(0xe9cfab,.02,.74),ivory=mat(0xffebce,.05,.62),carpet=mat(0x142337,.06,.92),rubber=mat(0x14151b,.03,.81)
 // Glazing reflects the sky band and cloud line as a function of view
 // direction. Keep a dark tint through the top of the curved windows.
 const cabinMap=new T.DataTexture(new Uint8Array([18,29,43,255]),1,1)
 cabinMap.needsUpdate=true
 const glassView={value:cabinMap}
 glass.onBeforeCompile=shader=>{
   shader.uniforms.cabinMap=glassView
   shader.vertexShader='varying vec3 pane;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npane=position;')
   shader.fragmentShader='uniform sampler2D cabinMap; varying vec3 pane;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float cockpit=step(7.8,pane.x);
     float h=(pane.y-.155)*1.92+.5-cockpit*.288;
     float ray=normalize(cameraPosition-pane).y;
     float band=1.-smoothstep(.014,.127,abs(h-.32-ray*.47+.023*sin(pane.x*6.4)));
     vec3 tint=mix(vec3(.135,.231,.33),vec3(.006,.017,.043),smoothstep(.05,.84,h));
     outgoingLight=outgoingLight*.36+(tint+vec3(.08,.109,.12)*band)*(1.-cockpit*.38);
     // Reveal the bedroom through the curved port on the reverse dolly.
     float nearPane=(1.-smoothstep(1.1,8.5,length(cameraPosition-pane)))*(1.-cockpit);
     vec2 uv=vec2(.50-(pane.x-.50)*1.85,.5+(pane.y-.155)*1.89);
     vec3 inside=texture2D(cabinMap,clamp(uv,0.,1.)).rgb;
     outgoingLight=mix(outgoingLight,inside*.53+outgoingLight*.63,nearPane);
     #include <opaque_fragment>
   `)
 }
 function mesh(parent,geo,material,x=0,y=0,z=0){
   let obj=new T.Mesh(geo,material);obj.position.set(x,y,z);parent.add(obj);return obj
 }
 const box=(o,m,x,y,z,w,h,d,r=0)=>mesh(o,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m,x,y,z)
 const oval=(o,m,x,y,z,w,h,d)=>{const obj=mesh(o,new T.SphereGeometry(1,28,16),m,x,y,z);obj.scale.set(w,h,d);return obj}
 function rod(o,m,a,b,r,t=r,n=14){
   const v=V(...b).sub(V(...a)),c=V(...a).addScaledVector(v,.5)
   let obj=mesh(o,new T.CylinderGeometry(t,r,v.length(),n),m,...c.toArray())
   obj.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return obj
 }
 function sheet(o,m,nu,nv,fn){
   const pos=[],index=[]
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
     pos.push(...fn(i/nu,j/nv));let a=j*(nu+1)+i
     if(j&&i)index.push(a-1,a-nu-2,a,a,a-nu-2,a-nu-1)
   }
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals()
   return mesh(o,geo,m)
 }
 // Sections along the centreline, in metres. Sample the tapered ends more
 // closely than the constant-width pressure cabin so the highlights flow.
 const rings=[[-12.45,.05,.56],[-12.33,.17,.54],[-11.9,.29,.49],[-10,.64,.34],[-8,.98,.15],[-6,1.205,.028],[-5,1.25,0],[7.7,1.25,0],[8.16,1.235,-.009],[8.68,1.19,-.033],[9.1,1.116,-.085],[9.55,1.014,-.16],[10,.898,-.249],[10.5,.752,-.315],[11,.611,-.366],[11.45,.458,-.409],[11.84,.279,-.43],[12.04,.162,-.433],[12.143,.069,-.43],[12.17,.001,-.43]]
 function section(x){
   let j=1
   while(j<rings.length-1&&x>rings[j][0])j++
   const [x0,r0,c0]=rings[j-1],[x1,r1,c1]=rings[j],t=sat((x-x0)/(x1-x0))
   return [r0+(r1-r0)*t,c0+(c1-c0)*t]
 }
 function surface(x,a,pad=0){
   const [r,y]=section(x)
   return [x,y+(r+pad)*cos(a),(r+pad)*sin(a)]
 }
 function side(x,y,k,pad){
   const [r,c]=section(x)
   return [x,y,k*(Math.sqrt(Math.max(.00001,r*r-(y-c)**2))+pad)]
 }
 // Keep the contiguous nose, pressure cabin and tail on the same
 // lighting path, including when the removable top is cut away.
 const shell=white.clone()
 const hull=(o,list,from,to)=>sheet(o,shell,list.length-1,80,(u,v)=>surface(list[Math.round(u*(list.length-1))][0],from+(to-from)*v))
 hull(frame,rings.slice(0,7),0,pi*2);hull(frame,rings.slice(7),0,pi*2)
 const cabin=rings.slice(6,8)
 hull(frame,cabin,1.83,pi*2-1.83);hull(top,cabin,-1.83,1.83)
 // The lower paint follows the fuselage sections right around the keel.
 const garnet=mat(0x690016,.38,.26),tint=mat(0x334459,.45,.19)
 const seam=mat(0x90949c,.46,.35)
 const edge=x=>1.83+.48*sat((x+6.7)/18.6)+.18*sin(pi*sat((x+5.6)/17))+.22*sat((-x-6)/6)
 for(const k of [-1,1]){
   for(const [m,start,end] of [[red,0,.174],[garnet,.174,1],[chrome,-.017,-.008]]){
     sheet(frame,m,158,end===1?24:5,(u,v)=>{
       const x=-12.35+24.38*u,a=edge(x)
       return surface(x,k*(a+(pi-a)*(start+v*(end-start))),.013)
     })
   }
   sheet(frame,seam,1,60,(u,v)=>surface(10.92+.018*u-.31*cos(v*pi),v*pi*k,.012))
   // Curved rectangular window reveals with three inset bevels.
   const panel=(o,m,x,y,w,h,pad,r=.66)=>sheet(o,m,76,5,(u,v)=>{
     const a=2*pi*u,c=cos(a),s=sin(a)
     return side(x+v*w*Math.sign(c)*Math.abs(c)**r,y+v*h*Math.sign(s)*Math.abs(s)**r,k,pad+.005*(1-v*v))
   })
   for(let i=0;i<9;i++){
     const x=5.12-i*1.155
     panel(top,seam,x,.155,.293,.31,.009)
     panel(top,chrome,x,.155,.279,.299,.016)
     panel(top,black,x,.155,.254,.265,.025)
     panel(top,glass,x,.155,.237,.246,.033)
   }
   // The entry seal stays visible throughout cruise.
   if(k>0){
     panel(top,seam,6.98,.032,.57,.876,.031,.29)
     panel(top,white,6.98,.032,.55,.853,.037,.29)
     panel(top,steel,7.322,.078,.031,.123,.048)
   }
   // Wrap the six windshield panes around the tapered forebody. Angles
   // vary with height to rake the aft edge and leave structural pillars.
   for(let i=0;i<3;i++)for(const [m,p] of [[seam,.025],[black,.012],[glass,0]]){
     sheet(frame,m,30,13,(u,v)=>{
       const lo=[.025,.654,1.087][i],hi=[.609,1.042,1.55][i]
       const corners=i===2?.085*(2*v-1)**6:0
       const angle=lo+(hi-lo)*u+(u*2-1)*p-(i===2?u*(corners+.14*v):0)
       const h=.053+.493*v+.04*angle+p*(2*v-1)+.035*v*sin(angle*2.1)+.06*u*(i===2?1:0)
       let a=0,b=3.95
       for(let j=0;j<15;j++){
         const d=(a+b)*.5,[r,y]=section(8.03+d*cos(angle))
         if(Math.hypot(h-y,d*sin(angle))<r+.034-.74*p)a=d;else b=d
       }
       return [8.03+a*cos(angle),h,k*a*sin(angle)]
     })
   }
   // Pitot probes and navigation lights.
   rod(frame,steel,[10.9,-.456,.59*k],[11.14,-.54,.656*k],.028,.017)
   rod(frame,chrome,[11.14,-.54,.656*k],[11.31,-.54,.656*k],.017)
   oval(frame,chrome,-5.84,.988,11.839*k,.093,.04,.032)
   // Swept aerofoil sections, leading edge and ailerons.
   function wing(stations,base){
      const surface=(o,m,left,right,scale=1)=>sheet(o,m,stations.length-1,32,(u,v)=>{
        const [x,y,z,chord,h,tip]=stations[Math.round(u*(stations.length-1))]
        const a=left+v*(right-left),s=sin(a)*h*scale*(1+.43*cos(a))
        return [x+chord*(cos(a)-1)*.5,y+s*cos(tip||0),k*(z-s*sin(tip||0))]
      })
      surface(frame,base,0,pi*2)
      surface(frame,chrome,-.51,.51,1.05)
      surface(frame,steel,2.26,2.30,1.035)
   }
   wing([[2,-.57,.68,5.35,.34],[1.45,-.535,1.6,4.65,.265],[-.9,-.425,5.14,3.29,.185],[-4.5,-.172,10.8,1.02,.066],[-4.9,-.092,11.32,.79,.052,.22],[-5.1,.03,11.54,.74,.045,.8]],white)
   wing([[-5.1,.03,11.54,.74,.045,.8],[-5.25,.21,11.63,.69,.04,1.22],[-5.92,1.14,11.88,.285,.021,1.45],[-5.98,1.18,11.89,.2,.003,1.49]],red)
   wing([[-9.4,4.2,0,2.8,.15],[-11.94,4.33,4.34,.65,.045],[-12.07,4.33,4.41,.48,.005]],white)
   // Hinged, slotted flaps and speed brakes follow the swept wing.
   const flap=group(craft),brake=group(craft)
   flap.position.set(-2.81,-.52,k*1.65)
   brake.position.set(-1.77,-.31,k*1.71)
   flaps.push(flap);spoilers.push(brake)
   for(const [obj,length,depth,sweep] of [[flap,5,.78,-1.75],[brake,4,.88,-1.8]]){
     sheet(obj,white,4,16,(u,v)=>[sweep*u-depth*(.92+cos(2*pi*v))*(.5-.24*u),.19*u+.039*sin(2*pi*v),length*k*u])
     for(let t of [0,.34,.68,.996]){
       rod(obj,seal,[sweep*t,.19*t, k*t*length],[sweep*t-depth*(1-.5*t),.19*t+.028,k*t*length],.009)
     }
   }
   // Pylon, exhaust cone, annular nacelle and acoustic inlet liner.
   box(frame,white,-6.69,.44,1.47*k,2.34,.36,1.29,.169)
   const z=2.19*k,y=.547
   const body=(x1,x2,r1,r2,m)=>rod(frame,m,[x1,y,z],[x2,y,z],r1,r2,48)
   function cowl(m,profile){
     sheet(frame,m,profile.length-1,64,(u,v)=>{
       const [x,r]=profile[Math.round(u*(profile.length-1))]
       return [x,y+r*cos(2*pi*v),z+r*sin(2*pi*v)]
     })
   }
   cowl(steel,[[-8.97,.378],[-8.975,.423],[-8.38,.538],[-8.28,.596]])
   cowl(garnet,[[-8.34,.596],[-7.79,.713],[-7.45,.777]])
   cowl(red,[[-7.45,.777],[-6.88,.853],[-6.26,.887],[-5.66,.884],[-5.14,.851],[-5.04,.823]])
   cowl(chrome,[[-5.04,.823],[-4.96,.808],[-4.889,.781],[-4.855,.732],[-4.894,.684],[-4.95,.665]])
   cowl(tint,[[-4.95,.665],[-5.22,.655],[-5.4,.652]])
   cowl(seam,[[-6.05,.893],[-6.036,.893]])
   body(-8.96,-8.95,.385,.385,black)
   body(-5.44,-5.42,.65,.65,black)
   const turbine=group(craft)
   turbine.position.set(0,y,z);rotors.push(turbine)
   for(let i=0;i<30;i++){
     sheet(turbine,i%3?seal:steel,3,7,(u,v)=>{
       const a=i*pi/15+.163*u+.424*v*v,r=.161+v*.479
       return [-5.32+.063*u-.012*v,r*cos(a),r*sin(a)]
     })
   }
   body(-5.34,-5.15,.193,.091,steel)
   oval(frame,chrome,-5.152,y,z,.056,.091,.091)
   // Main legs retract inboard, nose pair folds aft. Local wheel origins
   // stay fixed to the axle as the oleo strut compresses at touchdown.
   for(const [x,b,r] of [[-1.35,1.91,.404],[9.4,.146,.267]]){
     const pivot=group(craft),axle=group(pivot),tyres=group(axle)
     const main=x<0,height=main?-.65:-.89,len=2.42-r+height
     pivot.position.set(x,height,b*k);axle.position.y=-len
     legs.push({pivot,axle,tyres,main,k,r,len})
     rod(pivot,steel,[0,0,0],[0,-len*.72,0],.104,.084)
     rod(pivot,chrome,[-.59,.046,0],[0,-len*.619,0],.038)
     rod(pivot,steel,[.34,0,0],[0,-len*.43,0],.028)
     for(let t of [.33,.57,.68])rod(pivot,seal,[0,-len*t,0],[0,-len*t-.041,0],.111)
     rod(axle,chrome,[0,.59,0],[0,0,0],.064)
     rod(axle,seal,[-.143,.285,0],[0,.12,0],.032)
     rod(axle,steel,[-.143,.285,0],[0,.51,0],.026)
     rod(axle,steel,[0,0,-.19],[0,0,.19],.09)
     for(const d of main?[-.163,.163]:[0]){
       const w=main?.131:.105
       const shape=[[.51,-1],[.72,-1],[.9,-.954],[.98,-.73],[1,-.45],[1,.45],[.98,.73],[.9,.954],[.72,1],[.51,1]]
       sheet(tyres,rubber,shape.length-1,36,(u,v)=>{
         const [radius,s]=shape[Math.round(u*(shape.length-1))]
         return [r*radius*cos(2*pi*v),r*radius*sin(2*pi*v),d+w*s]
       })
       rod(tyres,chrome,[0,0,d-w],[0,0,d+w],r*.563,r*.563,34)
       rod(tyres,seal,[0,0,d-w-.008],[0,0,d+w+.008],r*.43,r*.43,34)
       rod(tyres,steel,[0,0,d-w-.021],[0,0,d+w+.021],r*.249,r*.249,26)
       for(let j=0;j<8;j++)oval(tyres,chrome,.35*r*cos(j*pi/4),.35*r*sin(j*pi/4),d+(w+.01)*k,.018,.018,.015)
       rod(tyres,black,[0,0,d+(w+.022)*k],[0,0,d+(w+.026)*k],.051,.051)
       rod(tyres,steel,[0,0,d+(w+.027)*k],[0,0,d+(w+.031)*k],.032,.032)
       box(tyres,ivory,.82*r,0,d+.981*w*k,.056,.021,.006)
     }
   }
 }
 for(const x of [-3.69,1.36,3.7]) {
   box(top,white,x,1.375,0,.164,.292,.05,.02).rotation.z=.391
   box(top,steel,x-.052,1.245,0,.367,.042,.23,.021)
 }
 // Fin, rudder and blade motif
 function fin(poly,depth,offset,m){
   const path=new T.Shape(poly.map(([x,y])=>new T.Vector2(x,y)))
   const geo=new T.ExtrudeGeometry(path,{depth:depth,bevelEnabled:false})
   mesh(frame,geo,m,0,0,offset-depth/2)
 }
 fin([[-11.95,.6],[-12.13,4.09],[-11.94,4.29],[-10.14,4.29],[-7.54,1.36],[-6.28,1.08]],.23,0,red)
 for(let k of [-1,1]){
   fin([[-11.98,2.77],[-11.98,2.62],[-9.36,1.12],[-8.97,1.12]],.01,.126*k,white)
   fin([[-11.51,2.97],[-10.86,3.85],[-10.63,3.85],[-11.25,2.97]],.01,.12*k,white)
   fin([[-11.06,2.97],[-10.61,3.74],[-10.13,2.97],[-10.48,2.97],[-10.65,3.32],[-10.81,2.97]],.01,.12*k,white)
 }
 // Cabin furniture and floor, visible when the shell retracts.
 box(inside,carpet,1.31,-.714,0,12.64,.09,2.04,.035)
 for(const k of [-1,1]){
   box(inside,gold,1.3,-.658,k*.34,12.55,.01,.012)
   box(inside,wood,1.3,-.446,k*.975,12.6,.43,.107,.04)
   box(inside,gold,1.3,-.22,k*.975,12.6,.013,.1)
 }
 function seat(x,z,s){
   box(inside,wood,x,-.56,z,.62,.22,.64,.05)
   box(inside,leather,x,-.382,z,.74,.17,.64,.071)
   box(inside,leather,x-.315*s,-.122,z,.185,.74,.62,.061).rotation.z=s*.12
   box(inside,ivory,x-.345*s,.267,z,.185,.21,.52,.062)
   for(let k of [-1,1]){
     box(inside,leather,x,-.295,z+.316*k,.68,.374,.101,.046)
     box(inside,wood,x,-.103,z+.316*k,.553,.021,.092,.009)
   }
 }
 for(const k of [-1,1]){
   for(const x of [-1.51,4.43]) {
     seat(x-1.04,k*.617,1);seat(x+1.04,k*.617,-1)
     box(inside,wood,x,-.134,k*.627,.68,.063,.586,.031)
     box(inside,gold,x,-.169,k*.627,.635,.01,.54)
     rod(inside,steel,[x,-.68,k*.627],[x,-.16,k*.627],.062)
     for(let i of [-1,1])rod(inside,ivory,[x+.166*i,-.104,k*.642],[x+.166*i,-.08,k*.642],.1)
   }
   box(inside,wood,6.82,-.204,k*.715,1.32,.926,.521,.04)
   box(inside,ivory,6.82,.268,k*.715,1.33,.042,.55,.012)
 }
 box(inside,leather,1.45,-.4,-.68,2.76,.34,.655,.075)
 box(inside,leather,1.45,-.051,-.95,2.76,.59,.184,.072)
 for(let x of [.44,1.12,1.8,2.48])box(inside,ivory,x,-.175,-.636,.665,.156,.55,.058)
 for(let x of [.44,2.46])box(inside,carpet,x,.015,-.761,.38,.34,.143,.056).rotation.x=.27
 seat(.53,.637,1);seat(2.38,.637,-1)
 box(inside,wood,1.45,-.092,.646,.577,.075,.55,.03)
 box(inside,ivory,-4.03,-.344,-.11,1.83,.55,1.54,.12)
 box(inside,carpet,-3.499,-.031,-.11,.62,.109,1.53,.038)
 for(let k of [-1,1])box(inside,leather,-4.55,.01,-.11+k*.363,.48,.196,.66,.091)
 box(inside,wood,-3.054,-.035,0,.071,1.3,2.11,.035)
 box(inside,wood,-4.91,-.037,0,.11,1.3,2.05,.035)
 box(inside,wood,7.51,-.037,0,.154,1.3,2.05,.035)
 // Airstair pivot at the sill. Treads and folding rails move as an
 // assembly. A curved rim around the entry follows the pressure shell.
 for(const [m,w,h,pad] of [[steel,.566,.859,.04],[black,.522,.827,.056],[wood,.458,.767,.064],[black,.42,.751,.073]]){
   sheet(door,m,48,14,(u,v)=>{
     const c=cos(u*pi*2),s=sin(u*pi*2)
     return side(6.98+v*w*Math.sign(c)*Math.abs(c)**.295,.032+v*h*Math.sign(s)*Math.abs(s)**.295,1,pad)
   })
 }
 box(door,wood,7.317,.047,1.332,.116,1.313,.025,.01)
 box(door,gold,7.276,.051,1.353,.012,1.235,.014)
 box(door,leather,6.794,-.19,1.344,.22,.681,.067,.032)
 box(door,ivory,6.794,.121,1.352,.21,.196,.083,.036)
 box(door,wood,6.985,-.541,1.391,.734,.226,.043)
 box(door,chrome,6.985,-.65,1.37,.964,.024,.192)
 box(door,gold,6.985,.638,1.198,.681,.028,.034)
 stairs.position.set(6.98,-.677,1.29)
 const rails=group(stairs),lower=group(stairs)
 lower.position.set(0,-.875,1.202)
 for(const k of [-.525,.525]){
    rod(stairs,white,[k,-.065,.02],[k,-.883,1.21],.077)
    rod(stairs,steel,[k,-.105,0],[k,-.924,1.207],.029)
    rod(lower,white,[k,0,0],[k,-.768,.974],.077)
    rod(lower,steel,[k,-.046,0],[k,-.805,.964],.029)
    rod(stairs,chrome,[k-.031,-.875,1.202],[k+.031,-.875,1.202],.099)
    rod(rails,chrome,[k,.895,.04],[k,-.737,2.143],.029)
    for(let i of [0,4,8])rod(rails,steel,[k,-i*.199,.04+i*.263],[k,.895-i*.204,.04+i*.263],.021)
 }
 for(let i=0;i<=8;i++){
   const part=i<=4?stairs:lower
   const y=-i*.201+(i<=4?0:.875),z=i*.262-(i<=4?0:1.202)
   box(part,white,0,y,.081+z,1.04,.089,.289,.015)
   box(part,seal,0,.046+y,.108+z,.918,.009,.212)
   box(part,chrome,0,.039+y,.222+z,1,.023,.018)
 }
 box(lower,black,0,-.827,.973,1.041,.082,.112)
 // The outer skin hinges down with the stair, then folds under it.
 const skin=group(stairs)
 box(skin,white,0,-.555,.65,1.11,.13,1.62,.06).rotation.x=.62
 box(lower,white,0,-.54,.407,1.06,.11,1.23,.049).rotation.x=.67
 box(door,ivory,6.983,.619,1.218,.571,.019,.028)
 const glow=new T.MeshBasicMaterial({color:0xfff7c7})
 for(let i=0;i<8;i++){
   const part=i<=4?stairs:lower
   for(const s of [-1,1])box(part,glow,s*.458,.048-.201*i+(i<=4?0:.875),.22+i*.262-(i<=4?0:1.202),.048,.018,.021)
 }
 // Batch static meshes per material to limit draw calls on phones.
 for(const o of [inside,frame,top,door,stairs,rails,lower,skin,...flaps,...spoilers,...rotors,...legs.flatMap(leg=>[leg.pivot,leg.axle,leg.tyres])]){
   const batches=new Map()
   for(const obj of [...o.children]){
     if(!obj.isMesh)continue
     obj.updateMatrix()
     const geo=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry
     geo.deleteAttribute("uv");geo.applyMatrix4(obj.matrix)
     if(!batches.has(obj.material))batches.set(obj.material,[])
     batches.get(obj.material).push(geo);o.remove(obj)
   }
   for(const [m,geos] of batches){
     const part=mesh(o,mergeGeometries(geos),m)
     part.castShadow=o!==inside
     part.receiveShadow=o!==inside&&o!==rails&&o!==top&&m!==glass&&m!==shell
   }
 }
 // Position lights and warm landing lamps with a small optical halo.
 const bulb=document.createElement('canvas');bulb.width=bulb.height=64
 const ctx=bulb.getContext('2d'),halo=ctx.createRadialGradient(32,32,0,32,32,32)
 for(const [s,c] of [[0,'#fff'],[.09,'#fffb'],[.27,'#ffffff55'],[1,'#ffffff00']])halo.addColorStop(s,c)
 ctx.fillStyle=halo;ctx.fillRect(0,0,64,64)
 const lightmap=new T.CanvasTexture(bulb)
 function lamp(x,y,z,size,color){
   const sprite=new T.Sprite(new T.SpriteMaterial({map:lightmap,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
   sprite.position.set(x,y,z);sprite.scale.setScalar(size);craft.add(sprite);return sprite
 }
 const lamps=[lamp(1.45,-.51,1.79,1.46,0xffdf9f),lamp(1.45,-.51,-1.79,1.46,0xffdf9f)]
 const beacon=lamp(-5.924,1.15,11.9,1.24,0xff3923)
 const field=airfield(scene,renderer,sun)
 let w,h
 function render({az=0,el=0,bank=0,span=32,focus=0,fy=0,fz=0,lift=0,landing=0,open=0,pitch=0,compression=0,fade=0,distance=0,speed=0,alt=0,smoke=0,spin=0,shadowOnly=false,noseGear=landing,flap=0,spoilers:brake=0,clock=0,light=0,tyreRun=0,noseRun=0},quality=1){
   w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return
   const ratio=quality*Math.min(1.75,devicePixelRatio,Math.sqrt(1880000/(w*h)))
   const width=Math.round(w*ratio),height=Math.round(h*ratio)
   if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
   camera.aspect=w/h
   camera.near=Math.max(.015,span*.091);camera.far=span*4.5+45
   camera.fov=2*Math.atan(.24/camera.aspect)*180/pi
   const r=span/.48
   camera.position.set(focus+sin(az)*cos(el)*r,fy+r*sin(el),fz+r*cos(az)*cos(el));camera.lookAt(focus,fy,fz);camera.rotateZ(bank)
   camera.updateProjectionMatrix()
   // Anchor rotation about the main-wheel axle, not the aircraft origin.
   // The belly settles while the oleos shorten and tyre contact stays put.
   const axis=-1.35,level=-2.42+.404+compression
   craft.rotation.set(0,0,pitch)
   craft.position.set(axis-axis*cos(pitch)+level*sin(pitch),-compression+level-level*cos(pitch)-axis*sin(pitch),0)
   for(const {pivot,axle,main,k,r,len,tyres} of legs){
     const amount=main?landing:noseGear
     pivot.visible=amount>.001
     const swing=(1-amount)*pi*.5
     pivot.rotation.x=main?k*swing:0
     pivot.rotation.z=main?0:-swing
     const stroke=main?compression:compression+Math.max(0,-10.75*Math.tan(pitch))
     axle.position.y=-len+stroke
     tyres.rotation.z=-(main?tyreRun:noseRun)/r
   }
   for(const fan of rotors)fan.rotation.x=spin
   for(const surface of flaps)surface.rotation.z=.107*flap
   for(const surface of spoilers)surface.rotation.z=-.128*brake
   for(const lamp of lamps)lamp.material.opacity=light*.94
   const phase=clock%1.46
   beacon.material.opacity=.16+.83*(Math.exp(-((phase-.25)**2)/.0019)+Math.exp(-((phase-.44)**2)/.0019))
   top.visible=lift<.996;inside.visible=lift>.002;top.scale.y=Math.max(.005,1-lift);top.position.y=-.31*lift
   door.visible=stairs.visible=open>.001
   stairs.rotation.x=-2.212*(1-open)
   stairs.scale.y=1-compression/1.743
   skin.scale.y=.94+.06*open
   const extension=sat((open-.24)/.76)
   lower.rotation.x=2.97*(1-extension*extension*(3-2*extension))
   rails.visible=open>.24
   const rail=sat((open-.24)/.76)
   rails.scale.y=.01+.99*rail
   rails.rotation.x=.59*(1-rail)
   field({shadowOnly,landing,lift,compression,fade,distance,speed,alt,pitch,smoke,open})
   renderer.render(scene,camera)
   const handle=V(6.98,.03,1.38).applyMatrix4(craft.matrixWorld).project(camera)
   render.entry=[50*(1+handle.x),50*(1-handle.y)]
 }
 render.glassView=glassView
 render.renderer=renderer
 return render
}
