import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Shared by the browser and the offline light baker. Assign each planar
// face a patch in the same atlas, independent of viewport or camera.
export const WIDTH=2048,PT=72
export function joinery(){
 const sections=[],patches=[]
 let parts=[]
 function add(geom,c,k,x=0,y=0,d=0,yaw=0,pitch=0,roll=0){
   const g=geom.index?geom.toNonIndexed():geom
   g.rotateX(pitch);g.rotateY(yaw);g.rotateZ(roll);g.translate(x,y,-d)
   const {normal,position}=g.attributes
   const count=position.count,n=normal.array,v=position.array
   const a=new Float32Array(count*4),uv=new Float32Array(count*2)
   const rgba=[(c>>16)/255,(c>>8&255)/255,(c&255)/255,k]
   for(let j=0;j<count;j++)a.set(rgba,j*4)
   g.setAttribute('finish',new T.BufferAttribute(a,4))
   g.setAttribute('uv',new T.BufferAttribute(uv,2))
   // Tiny specular fittings use only the live lighting.
   if(k!==4&&k!==2&&k!==9&&k!==12&&k!==13){
     const planes=[]
     for(let j=0;j<n.length;j+=9){
       const X=n[j]+n[j+3]+n[j+6],Y=n[j+1]+n[j+4]+n[j+7],Z=n[j+2]+n[j+5]+n[j+8]
       const sx=Math.round(Math.abs(X)*1000),sy=Math.round(Math.abs(Y)*1000),sz=Math.round(Math.abs(Z)*1000)
       const f=sx>=sy&&sx>=sz?(X>0?0:1):sy>=sz?(Y>0?2:3):(Z>0?4:5)
       const axis=f>>1,u=axis===0?2:0,t=axis===1?2:1
       const P=planes[f]??={ids:[],u,t,l:100,r:-100,b:100,a:-100,v,uv}
       P.ids.push(j)
       for(let m=j;m<j+9;m+=3){
         P.l=Math.min(P.l,v[m+u]);P.r=Math.max(P.r,v[m+u]);P.b=Math.min(P.b,v[m+t]);P.a=Math.max(P.a,v[m+t])
       }
     }
     for(const p of planes)if(p){
       const w=p.r-p.l,h=p.a-p.b
       if(w*h<.0012||w<.012||h<.012)continue
       const scale=k===3?51:k===0?56:PT
       p.w=Math.max(3,Math.round(scale*w+.0001))+5;p.h=Math.max(3,Math.round(scale*h+.0001))+5
       if(p.w<p.h){[p.w,p.h]=[p.h,p.w];[p.u,p.t]=[p.t,p.u];[p.l,p.b]=[p.b,p.l];[p.r,p.a]=[p.a,p.r]}
       patches.push(p)
     }
   }
   parts.push(g)
 }
 function zone(from,to){sections.push({parts,from,to});parts=[]}
 function finalize(){
   patches.sort((a,b)=>b.h-a.h||b.w-a.w)
   const rows=[]
   let height=0
   for(const p of patches){
     let row=rows.find(r=>r.at+p.w<=WIDTH&&r.h>=p.h)
     if(!row){
       row={at:0,y:height,h:p.h};rows.push(row);height+=p.h
     }
     const x=row.at+2.5,y=row.y+2.5
     row.at+=p.w
     const du=(p.w-5)/(p.r-p.l),dv=(p.h-5)/(p.a-p.b)
     for(const j of p.ids)for(let m=j;m<j+9;m+=3){
       p.uv[m/3*2]=x+(p.v[m+p.u]-p.l)*du
       p.uv[m/3*2+1]=y+(p.v[m+p.t]-p.b)*dv
     }
   }
   height=Math.ceil(height/4)*4
   const groups=sections.map(({parts,from,to})=>({from,to,geo:mergeGeometries(parts)}))
   return {groups,height}
 }
 const box=(c,k,x,y,d,w,h,l,r=0,a=0,b=0,z=0)=>add(r?new RoundedBoxGeometry(w,h,l,1,r):new T.BoxGeometry(w,h,l),c,k,x,y,d,a,b,z)
 const ball=(c,k,x,y,d,w,h,l)=>add(new T.SphereGeometry(1,16,10).scale(w,h,l),c,k,x,y,d)
 const V=([x,y,d])=>new T.Vector3(x,y,-d)
 function rod(c,k,a,b,r,r2=r,n=12){
   const start=V(a),end=V(b),v=end.clone().sub(start),m=start.addScaledVector(v,.5)
   const geo=new T.CylinderGeometry(r2,r,v.length(),n)
   geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
   add(geo,c,k,m.x,m.y,-m.z)
 }
 function line(c,k,pts,r,closed=false,detail=1){
   const curve=new T.CatmullRomCurve3(pts.map(V),closed)
   add(new T.TubeGeometry(curve,Math.max(6,Math.round(pts.length*detail)),r,6,closed),c,k)
 }
 function surface(c,k,n,m,fn,flip=false){
   const g=new T.BufferGeometry(),pos=[],ids=[]
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
     const [x,y,d]=fn(i/n,j/m)
     pos.push(x,y,-d)
     const a=j*(n+1)+i
     if(j&&i){
       if(flip)ids.push(a-1,a,a-n-2,a,a-n-1,a-n-2)
       else ids.push(a-1,a-n-2,a,a,a-n-2,a-n-1)
     }
   }
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ids);g.computeVertexNormals()
   add(g,c,k)
 }
 return {add,zone,finalize,box,ball,rod,line,surface}
}
