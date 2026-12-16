import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const pi=Math.PI, cos=Math.cos,sin=Math.sin, V=(...p)=>new T.Vector3(...p)
const sat=x=>Math.max(0,Math.min(1,x))
export function buildJet(canvas) {
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.035,240)
 function group(parent){let obj=new T.Group();parent.add(obj);return obj}
 const craft=group(scene),frame=group(craft),top=group(craft),inside=group(craft),door=group(craft),gear=group(craft),stairs=group(craft)
 const env=document.createElement('canvas');env.width=512;env.height=256
 const g=env.getContext('2d'),gradient=g.createLinearGradient(0,0,0,256)
 ;['#5282bd','#86b2e8','#e4f3ff','#ffffff','#5a6983','#25344e','#afbad1','#efe7da','#647592'].forEach((c,i)=>gradient.addColorStop([0,.34,.45,.498,.501,.55,.62,.8,1][i],c))
 g.fillStyle=gradient;g.fillRect(0,0,512,256);g.fillStyle='#fff';g.fillRect(78,65,15,99);g.fillRect(198,65,70,69)
 const sky=new T.CanvasTexture(env);sky.mapping=T.EquirectangularReflectionMapping;sky.colorSpace=T.SRGBColorSpace;scene.environment=sky
 scene.environmentIntensity=.75
 const skyLight=new T.HemisphereLight(0xfff8ed,0xabbcd9,1.04);scene.add(skyLight)
 const sun=new T.DirectionalLight(0xffecd5,2.18);sun.position.set(-4,7,4);scene.add(sun)
 const rim=new T.DirectionalLight(0xc6e3ff,1.1);rim.position.set(2,2,-6);scene.add(rim)
 const mat=(color,metalness=.25,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
 const white=mat(0xfbfafa,.38,.23),steel=mat(0xbbcad6,.93,.16),black=mat(0x09101c,.4,.44),red=mat(0xd0061d,.34,.245),ruby=mat(0x880314),chrome=mat(0xf5f4ef,.95,.135),seal=mat(0x4c535c),glass=mat(0x071524,.68,.11),wood=mat(0x774225,.12,.24),gold=mat(0xf2c17a,.83,.22),leather=mat(0xe9cfab,.02,.74),ivory=mat(0xffebce,.05,.62),carpet=mat(0x142337,.06,.92),rubber=mat(0x14151b,.03,.81)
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
 const rings=[[-12.3,.06,.49],[-11.9,.28,.43],[-10,.67,.3],[-8,.96,.16],[-6,1.19,.04],[-5,1.25,0],[7.7,1.25,0],[8.5,1.21,-.02],[9,1.14,-.067],[9.55,1.03,-.145],[10.15,.84,-.28],[10.62,.68,-.35],[11.36,.44,-.404],[11.84,.245,-.45],[12.14,.065,-.47],[12.18,.001,-.47]]
 const hull=(o,list,from,to)=>sheet(o,white,list.length-1,42,(u,v)=>{
  const [x,r,y]=list[Math.round(u*(list.length-1))],a=from+(to-from)*v
  return [x,y+r*cos(a),r*sin(a)]
 })
 hull(frame,rings.slice(0,6),0,pi*2);hull(frame,rings.slice(6),0,pi*2)
 const cabin=rings.slice(5,7)
 hull(frame,cabin,1.83,pi*2-1.83);hull(top,cabin,-1.83,1.83)
 // Narrow longitudinal ribbons on the polished belly.
 for(const k of [-1,1]){
   for(const f of [0,1])sheet(frame,f?ruby:red,36,2,(u,v)=>{
     const x=-6+u*13.6,a=1.97+.34*u+.05*sin(u*pi)+(f?.144+v*.028:v*.12)*(1-.91*u),r=1.26-.061*(1-sat(u*13.6))
     return [x,r*cos(a),k*r*sin(a)]
   })
   for(let i=0;i<11;i++){
     let x=5.33-i*.959
     for(const [m,z,w,h] of [[steel,1.222,.246,.32],[seal,1.238,.222,.292],[glass,1.245,.203,.272]]){
       const win=oval(top,m,x,.175,z*k,w,h,.057);win.rotation.x=-k*.142
     }
   }
   // Curved windshield across the nose.
   for (let i=0;i<2;i++) for(const [m,p] of [[steel,.039],[black,.023],[glass,0]]){
     sheet(frame,m,16,6,(u,v)=>{
       const angle=i?.794+(.663+2*p)*u-p:.036+(.705+2*p)*u-p
       const h=.045+.475*v+.074*angle+p*(2*v-1)
       let lo=0,hi=3.65
       for(let j=0;j<14;j++){
         const mid=(lo+hi)*.5,x=8.41+mid*cos(angle),b=rings.findIndex(a=>a[0]>=x),[x0,r0,y0]=rings[b-1],[x1,r1,y1]=rings[b]
         const t=(x-x0)/(x1-x0),r=r0+(r1-r0)*t+.036-p*.56,y=y0+(y1-y0)*t
         if(Math.hypot(h-y,mid*sin(angle))<r)lo=mid;else hi=mid
       }
       return [8.41+lo*cos(angle),h,k*lo*sin(angle)]
     })
   }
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
   // Engine mounting, nacelles and recessed fan.
   box(frame,white,-6.38,.37,1.52*k,2.34,.31,1.36,.13)
   const z=2.22*k,y=.46
   const body=(x1,x2,r1,r2,m)=>rod(frame,m,[x1,y,z],[x2,y,z],r1,r2,48)
   body(-8.7,-8.22,.467,.615,steel);body(-8.22,-6.51,.62,.887,ruby);body(-6.51,-4.88,.89,.843,red)
   body(-4.89,-4.74,.845,.805,chrome);body(-4.735,-4.71,.747,.742,black)
   body(-8.721,-8.71,.374,.374,black)
   for(let i=0;i<26;i++){let a=i*pi/13;box(frame,seal,-4.679,y+.444*cos(a),z+.444*sin(a),.028,.536,.05).rotation.x=a+.255}
   body(-4.69,-4.5,.201,.082,steel)
   // Landing gear, struts, tyres and wheel hubs.
   for(const [x,b,r] of [[-1.35,1.91,.386],[9.4,.155,.261]]){
     const h=-2.42+r
     rod(gear,steel,[x,-.66,b*k],[x,h,b*k],.108,.081)
     rod(gear,seal,[x-.65,-.75,b*k],[x,h+.23,b*k],.046)
     for(const d of x<0?[-.167,.167]:[0]){
       const a=(b+d)*k
       rod(gear,rubber,[x,h,a-.133],[x,h,a+.133],r,r,32)
       rod(gear,steel,[x,h,a-.142],[x,h,a+.142],r*.6,r*.6,24)
       rod(gear,seal,[x,h,a-.146],[x,h,a+.146],r*.32,r*.32,24)
     }
   }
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
 // Airstair deployment at the forward port entry.
 box(door,black,6.92,.012,1.241,1.1,1.73,.117,.053)
 box(door,wood,6.92,.012,1.303,.93,1.49,.014)
 box(door,black,6.915,-.041,1.313,.762,1.377,.012)
 box(door,gold,6.915,.638,1.324,.751,.033,.014)
 box(door,leather,6.72,-.23,1.326,.286,.965,.018)
 box(door,wood,6.95,-.635,1.34,.88,.11,.035)
 for(let k of [-.506,.506]){
    rod(stairs,steel,[6.92+k,-.86,1.35],[6.92+k,-2.4,3.1],.049)
    rod(stairs,chrome,[6.92+k,.019,1.35],[6.92+k,-1.521,3.1],.024)
    for(let i of [0,4,8])rod(stairs,chrome,[6.92+k,-.86-i*.19,1.35+i*.217],[6.92+k,.019-i*.19,1.35+i*.217],.018)
 }
 for(let i=0;i<=8;i++)box(stairs,white,6.92,-.83-i*.19,1.35+i*.217,1.01,.084,.263,.015)
 // Batch static meshes per material to limit draw calls on phones.
 for(const o of [inside,frame,top,gear,door,stairs]){
   const batches=new Map()
   for(const obj of [...o.children]){
     obj.updateMatrix()
     const geo=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry
     geo.deleteAttribute("uv");geo.applyMatrix4(obj.matrix)
     if(!batches.has(obj.material))batches.set(obj.material,[])
     batches.get(obj.material).push(geo);o.remove(obj)
   }
   for(const [m,geos] of batches)mesh(o,mergeGeometries(geos),m)
 }
 let w,h
 function render({az=0,el=0,bank=0,span=32,focus=0,fy=0,fz=0,lift=0,landing=0,open=0}){
   if(w!==canvas.clientWidth||h!==canvas.clientHeight){
     w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return
     let ratio=Math.min(1.75,devicePixelRatio,Math.sqrt(1880000/(w*h)))
     renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false)
   }
   camera.aspect=w/h
   camera.near=Math.max(.015,span*.091);camera.far=span*4.5+45
   camera.fov=2*Math.atan(.24/camera.aspect)*180/pi
   const r=span/.48
   camera.position.set(focus+sin(az)*cos(el)*r,fy+r*sin(el),fz+r*cos(az)*cos(el));camera.lookAt(focus,fy,fz);camera.rotateZ(bank)
   camera.updateProjectionMatrix()
   craft.rotation.set(0,0,0)
   gear.visible=landing>.01;gear.scale.y=.36+.64*landing;gear.position.y=-.55*(1-landing)
   top.visible=lift<.996;inside.visible=lift>.002;top.scale.y=Math.max(.005,1-lift);top.position.y=-.31*lift
   door.visible=stairs.visible=open>.005;stairs.scale.set(1,open,open);stairs.position.set(0,-.83*(1-open),1.35*(1-open));door.scale.y=open;door.position.y=-.82*(1-open)
   renderer.render(scene,camera)
 }
 render.renderer=renderer
 return render
}
