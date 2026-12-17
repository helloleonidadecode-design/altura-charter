import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// A single continuous walk-through, laid out in metres down the aisle.
// The pilot seats, joinery, window reveals and cabin share world space.
const PI=Math.PI
const sat=x=>Math.max(0,Math.min(1,x))
const smooth=t=>sat(t)**2*(3-2*sat(t))
const V=(x,y,d)=>new T.Vector3(x,y,-d)
function fabric(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=256
 const ctx=canvas.getContext('2d'),data=ctx.createImageData(256,256)
 let seed=1987
 const rnd=()=>{seed=Math.imul(seed,16807)>>>0;return seed/4294967296}
 const bands=Array.from({length:256},()=>rnd())
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   const n=4*(x+y*256)
   const c=Math.round(x+2*Math.sin(y*PI/128)+1.8*Math.sin(y*PI/64+x*.15))
   data.data[n]=255*rnd();data.data[n+1]=(bands[c&255]*.68+.32*rnd())*255
   data.data[n+2]=255*(.55*rnd()+.45*bands[y]);data.data[n+3]=255
 }
 ctx.putImageData(data,0,0)
 const tex=new T.CanvasTexture(canvas)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 return tex
}
export function cabinScene(renderer,sky){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.018,45)
 scene.background=sky
 const grain=fabric()
 const surface=new T.ShaderMaterial({
   uniforms:{noiseMap:{value:grain}},
   vertexShader:`
    attribute vec4 finish;
    varying vec3 point,n;
    varying vec4 base;
    void main(){
      base=finish;
      point=position;
      n=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,
   fragmentShader:`
    uniform sampler2D noiseMap;
    varying vec3 point,n;
    varying vec4 base;
    float sq(float x){return x*x;}
    void main(){
      vec3 N=normalize(n),eye=normalize(cameraPosition-point);
      vec3 P=point;
      float x=abs(P.x),y=P.y,d=-P.z;
      float kind=base.w;
      vec3 rgb=base.rgb;
      vec3 tex=texture2D(noiseMap,vec2(P.x+.73*P.z,P.y+.05*P.z)*vec2(.68,.4)).rgb-.5;
      vec3 bounce=vec3(1.,.84,.67);
      float strip=exp(-9.*abs(x-.63)-5.*abs(y-2.16));
      float wall=exp(-6.*abs(x-1.07)-8.*abs(y-1.81));
      float window=exp(-3.*sq(y-1.28)-1.5*sq(x-1.15));
      float glow=(.62+.38*cos((d-1.95)*4.488))*window;
      float floorLight=.48+.52*smoothstep(.0,.54,y);
      float cover=1.-.18*smoothstep(1.06,1.31,x);
      vec3 refl=reflect(-eye,N);
      float fresnel=pow(1.-max(0.,dot(N,eye)),3.);
      vec3 light=bounce*(.71+.23*N.y+.08*N.z+.07*N.x+.27*y)
                +vec3(.65,.81,1.)*(.13+.48*glow)
                +vec3(1.,.76,.43)*(.5*strip+.52*wall);
      light*=floorLight*cover;
      float seam=1.-.105*exp(-8.*abs(y-.72))*smoothstep(.75,1.15,x);
      vec3 spec=vec3(1.,.85,.61)*pow(max(0.,dot(refl,normalize(vec3(-.4,1.,-.33)))),18.);
      float shine=.06;
      // Warm bounced light with soft occlusion under upholstery and armrests.
      float cushion=1.-smoothstep(.05,.31,abs(x-.79));
      float seat=d<3.?1.:smoothstep(7.3,7.65,d)*(1.-smoothstep(10.55,10.8,d));
      float contact=1.-.37*exp(-13.*abs(y-.562))*seat*cushion;
      contact*=1.-.46*exp(-15.*abs(y-.81))*smoothstep(14.48,15.21,d);
      contact*=1.-.23*exp(-11.*abs(y-.566))*smoothstep(3.48,3.67,d)*(1.-smoothstep(6.8,7.1,d))*smoothstep(.55,1.1,-P.x);
      if(kind>4.5){
        float seatBack=1.-smoothstep(.18,.42,abs(d-2.07));
        contact*=1.-.27*exp(-30.*abs(abs(x-.717)-.19))*seatBack;
        contact*=1.-.31*exp(-19.*abs(y-1.237))*seatBack;
        contact*=1.-.18*exp(-30.*abs(abs(x-.717)-.344))*seat;
        contact*=1.-.15*exp(-21.*abs(y-.49))*smoothstep(.8,1.13,x);
      }
      if(y<.05)contact*=1.-.65*smoothstep(.2,.65,x);
      light*=contact;
      light=mix(light,light*.69+.042,kind>4.5?.98:.56);
      if(kind<.5){
         rgb+=.029*tex.r;
      }else if(kind<1.5){
         // Glossy walnut, with a darker stripe down the cathedral grain.
         float lines=sin(61.*(P.x+.62*P.z)+sin(6.*y+P.z)+tex.g*3.3);
         rgb*=1.+.27*tex.g+.048*lines+.062*sin(24.*P.x+17.*P.z);
         rgb+=vec3(.082,.05,.026)*fresnel;
         shine=.38;
         spec+=vec3(.27,.3,.34)*exp(-14.*abs(refl.y-.1));
      }else if(kind<2.5){
         rgb*=.7+.44*refl.y+.23*refl.z+.4*sin(8.*refl.y);
         spec+=vec3(.87,.93,1.)*exp(-10.*abs(refl.y-.12));
         shine=.94;
      }else if(kind<3.5){
         vec2 uv=vec2(P.x+P.z,P.x-P.z)*2.12;
         vec2 band=abs(fract(uv)-.5);
         float check=1.-smoothstep(.003,.008+length(fwidth(uv))*.33,min(band.x,band.y));
         rgb+=.147*check+.064*tex.r;
         rgb*=.69+.31*(1.-smoothstep(.19,.61,x));
         rgb+=.075*exp(-9.*sq(x-.23))*(.6+.4*cos(d*4.488));
      }else if(kind<4.5){
         gl_FragColor=vec4(rgb,1.);return;
      }else{
         rgb+=.023*tex.b;
         rgb*=.99+.009*cos(P.y*53.+.2*sin(P.z*8.));
         rgb*=.93+.075*dot(N,normalize(vec3(.1,1.,-.12)));
         shine=.024;
      }
      // Indirect shadow in corners, under ledges and along the kick panels.
      float corner=1.-.17*exp(-13.*abs(y-.053))-.125*exp(-11.*abs(y-.81))*smoothstep(.85,1.29,x);
      vec3 outColor=rgb*pow(max(vec3(.01),light),vec3(.73))*corner*seam+shine*spec;
      gl_FragColor=vec4(min(outColor,vec3(.89))+.11*(1.-exp(-max(vec3(0.),outColor-.89)*6.)),1.);
    }`,
   side:T.DoubleSide
 })
 const cream=0xe8d7bd,linen=0xf2e4d3,butter=0xcbb599,edge=0x9d8368,navy=0x1e3048,
   oak=0x83411f,walnut=0x5c2a1c,gold=0xe6bc76,chrome=0xcbd4df,ink=0x121822,
   glow=0xfff2c3,white=0xfffaf2
 let batches=[]
 const areas=[]
 function part(geo,color,k,x,y,d,angle=0,tilt=0,roll=0){
    geo.rotateX(tilt);geo.rotateY(angle);geo.rotateZ(roll);geo.translate(x,y,-d)
    const v=geo.attributes.position,values=new Float32Array(v.count*4)
    const rgb=[(color>>16)/255,(color>>8&255)/255,(color&255)/255,k]
    for(let i=0;i<v.count;i++)values.set(rgb,4*i)
    geo.setAttribute('finish',new T.BufferAttribute(values,4));geo.deleteAttribute('uv')
    batches.push(geo.index?geo.toNonIndexed():geo)
 }
 function bake(start,end){
   const merged=mergeGeometries(batches)
   const chunk=new T.Mesh(merged,surface)
   scene.add(chunk);areas.push({chunk,start,end})
   batches=[]
 }
 const box=(c,k,x,y,d,w,h,l,r=0,a=0,b=0,z=0)=>part(r?new RoundedBoxGeometry(w,h,l,2,r):new T.BoxGeometry(w,h,l),c,k,x,y,d,a,b,z)
 const ball=(c,k,x,y,d,w,h,l)=>part(new T.SphereGeometry(1,20,14).scale(w,h,l),c,k,x,y,d)
 function rod(c,k,a,b,r,r2=r){
   const start=V(...a),end=V(...b),v=end.clone().sub(start),m=start.addScaledVector(v,.5)
   const geo=new T.CylinderGeometry(r2,r,v.length(),12)
   geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
   part(geo,c,k,m.x,m.y,-m.z)
 }
 function arc(c,k,x,y,d,w,h,dz,r,exponent=.59){
   const pts=[]
   for(let j=0;j<64;j++){
     const t=j*PI/32,f=q=>Math.sign(q)*Math.abs(q)**exponent
     pts.push(V(x+w*f(Math.cos(t)),y+h*f(Math.sin(t)),d+dz*f(Math.cos(t))))
   }
   part(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),64,r,8,true),c,k,0,0,0)
 }
 // The holes are actual apertures in the lining. A sky behind them is
 // visible from every seat and fills the frame as the camera exits.
 const windowY=1.275
 function port(s,d,deck){
   const w=deck?.59:.41,h=deck?.382:.335
   const shape=new T.Shape()
   shape.moveTo(-.705,.762);shape.lineTo(.705,.762);shape.lineTo(.705,1.799);shape.lineTo(-.705,1.799);shape.closePath()
   const cut=new T.Path()
   for(let i=0;i<=64;i++){
     const a=i*PI/32,f=t=>Math.sign(t)*Math.abs(t)**.59
     cut[i?'lineTo':'moveTo'](w*f(Math.cos(a)),windowY+h*f(Math.sin(a)))
   }
   shape.holes.push(cut)
   part(new T.ShapeGeometry(shape),cream,0,1.308*s,0,d,PI/2)
   for(const [dx,off,r,c,k] of [[1.306,.036,.047,butter,0],[1.28,.006,.021,gold,2],[1.329,-.006,.024,edge,2],[1.36,-.021,.026,ink,0],[1.382,-.03,.013,chrome,2]]){
     arc(c,k,dx*s,windowY,d,0,h+off,w+off,r)
   }
 }
 box(0x384666,3,0,-.063,8.3,2.77,.126,18.6)
 for(const s of [-1,1]){
   for(let i=0;i<12;i++)port(s,.55+i*1.4,i<2)
   box(oak,1,s*1.279,.38,8.24,.18,.797,17)
   box(walnut,1,s*1.225,.749,8.24,.22,.091,17,.032)
   box(gold,2,s*1.118,.762,8.24,.009,.013,17)
   box(glow,4,s*1.176,.123,8.24,.025,.019,17)
   box(gold,2,s*1.16,.072,8.24,.04,.115,17)
   // Curved lintel, valance, pearl ceiling and continuous light channels.
   for(let j=0;j<12;j++){
     const a=(j+.5)*PI/24
     box(cream,0,s*(.82+.49*Math.cos(a)),1.724+.474*Math.sin(a),8.24,.047,.083,17,0,0,0,s*a)
   }
   box(butter,0,s*1.269,1.754,8.24,.133,.11,17,.045)
   box(glow,4,s*1.19,1.815,8.24,.035,.028,17)
   box(gold,2,s*.666,2.148,8.24,.052,.026,17)
   box(glow,4,s*.631,2.138,8.24,.046,.024,17)
   box(linen,0,s*.753,2.191,8.24,.173,.077,17,.026)
   for(let j=0;j<=11;j++)ball(white,4,s*.92,2.11,.55+j*1.4,.044,.017,.044)
 }
 box(cream,0,0,2.222,8.24,1.33,.16,17,.04)
 bake(-1,17)
 function doorway(d,width){
   for(const s of [-1,1]){
     const left=width/2
     box(oak,1,s*(left+1.4)/2,1.113,d,1.402-left,2.28,.13,.034)
     box(walnut,1,s*(left+.039),1.006,d-.068,.093,2.018,.092,.02)
     box(gold,2,s*(left+.068),1,d-.117,.009,1.991,.011)
     box(gold,2,s*(left-.005),1,d+.011,.012,2.018,.148)
     box(walnut,1,s*(left+.14),.087,d-.069,.265,.174,.04)
   }
   box(oak,1,0,2.111,d,width+.09,.271,.133,.019)
   box(gold,2,0,1.988,d-.09,width+.12,.018,.02)
   box(glow,4,0,1.965,d,.561,.013,.045)
   box(gold,2,0,.006,d,width,.012,.026)
 }
 function chair(s,d,f=1,pilot=false){
   const x=s*(pilot?.717:.803),p=(v)=>d+v*f
   box(ink,0,x,.117,d,.49,.214,.52,.043)
   box(walnut,1,x,.255,d,.718,.202,.701,.058)
   box(gold,2,x,.291,d,.722,.019,.706,.009)
   box(butter,5,x,.391,d,.71,.171,.716,.071)
   box(linen,5,x,.474,p(-.019),.683,.191,.681,.093)
   box(edge,5,x,.908,p(.313),.666,1.184,.202,.095,0,-f*.085)
   box(cream,5,x,.927,p(.278),.682,1.177,.204,.094,0,-f*.085)
   box(linen,5,x,.889,p(.175),.493,.738,.145,.07,0,-f*.074)
   for(const t of [-1,1]){
     box(cream,5,x+t*.268,.893,p(.185),.145,.822,.232,.072,0,-f*.113,t*-.041)
     box(butter,5,x+t*.355,.541,d,.125,.337,.64,.059)
     box(walnut,1,x+t*.355,.706,d,.127,.045,.629,.02)
     box(cream,5,x+t*.355,.752,p(.058),.127,.064,.481,.028)
     box(gold,2,x+t*.355,.734,p(-.25),.082,.011,.053,.005)
     if(pilot){
       box(navy,5,x+t*.164,.974,p(.061),.065,.776,.028,.011,0,-f*.125,-t*.276)
       box(chrome,2,x+t*.112,.774,p(.026),.069,.092,.029,.009,0,-f*.125,-t*.276)
     }
   }
   for(let i=-3;i<=3;i++)box(0xd5c2a5,5,x+i*.056,.926,p(.102),.004,.576,.006,0,0,-f*.074)
   box(linen,5,x,1.371,p(.196),.49,.247,.175,.083,0,-f*.095)
   box(butter,5,x,1.255,p(.186),.391,.008,.142)
   if(pilot)box(chrome,2,x,.587,p(.039),.112,.072,.057,.014)
   else{
     box(navy,5,x,.737,p(.046),.424,.374,.158,.077,0,-f*.26,.077*s)
     box(gold,2,x,.72,p(-.035),.385,.01,.009,0,0,0,.077*s)
   }
 }
 for(const s of [-1,1]){
   chair(s,1.879,1,true)
   box(ink,0,s*1.132,.69,1.475,.266,.347,2.34,.056)
   box(oak,1,s*1.12,.861,1.53,.239,.055,2.11,.019)
   box(chrome,2,s*1.119,.893,1.505,.101,.014,.265,.006)
   box(ink,0,s*.852,1.416,3.069,.292,.437,.043,.019)
   for(let i=0;i<6;i++)box(0x79818c,2,s*.853,1.546-i*.044,3.041,.223,.007,.01)
   rod(ink,0,[s*.779,.51,1.044],[s*.779,.884,1.078],.047)
   for(let t of [-1,1]){
     rod(ink,0,[s*.779,.884,1.078],[s*.779+.145*t,.942,1.098],.025)
     rod(ink,0,[s*.779+.145*t,.929,1.098],[s*.779+.154*t,1.032,1.092],.03)
     ball(chrome,2,s*.779+.154*t,1.027,1.092,.025,.012,.025)
   }
 }
 doorway(3.18,.851)
 box(ink,0,0,.395,1.254,.543,.791,1.737,.042)
 box(0x3a4047,2,0,.793,1.254,.568,.048,1.714,.014)
 box(ink,0,0,2.01,1.22,.945,.291,2.54,.055)
 for(const ceiling of [false,true]){
   const y=ceiling?1.864:.811,dir=ceiling?-1:1
   for(let i=0;i<5;i++)for(let j=-1;j<=1;j++){
     const w=ceiling?.277:.162,x=j*w,d=.641+i*.298
     box(0x202531,0,x,y,d,w-.006,.023,.292,.005)
     for(let a=-1;a<=1;a++)for(let b=-2;b<=2;b++){
       const u=x+a*w*.258,v=d+b*.051
       if((b+i)%4===0)rod(chrome,2,[u,y,v],[u,y+dir*.031,v+.007],.012,.009)
       else box((a+b+i+j)%6===0?0x99d6fc:0x51565d,0,u,y+dir*.015,v,.026,.02,.026,.004)
       box((i+j+a+b)%5?0x90948d:glow,4,u,y+dir*.014,v-.022,.021,.006,.004)
     }
   }
 }
 for(const k of [-1,1]){
   box(ink,0,.048*k,.862,1.299,.06,.05,.305,.019)
   rod(chrome,2,[.048*k,.872,1.29],[.048*k,1.025,1.338],.023)
   box(0x262934,0,.063*k,1.034,1.338,.117,.056,.061,.024)
   box(0xdedfcf,2,.063*k,1.062,1.338,.084,.006,.023)
 }
 bake(0,3.38)
 // Lounge divan, storage, bar and club seating.
 box(oak,1,-.887,.212,5.351,.788,.412,3.81,.046)
 box(gold,2,-.491,.279,5.351,.008,.029,3.79)
 box(cream,5,-1.199,.781,5.351,.225,.781,3.776,.098)
 for(let i=0;i<4;i++){
   const d=3.95+i*.93
   box(linen,5,-.874,.471,d,.802,.203,.924,.068)
   box(linen,5,-1.061,.819,d,.226,.747,.924,.094,0,0,.17)
   box([navy,0xc87f38,navy,butter][i],5,-.886,.771,d,.176,.468,.454,.082,.07*i,.19*(i%2?1:-1),.24)
 }
 box(oak,1,1.01,.432,5.311,.581,.844,3.811,.033)
 box(butter,2,.721,.128,5.311,.018,.063,3.79)
 box(linen,0,1.007,.89,5.311,.64,.082,3.85,.023)
 box(glow,4,.703,.847,5.311,.032,.01,3.834)
 for(let i=0;i<6;i++){
   const d=3.726+i*.633
   box(walnut,1,.708,.48,d,.029,.697,.621,.012)
   box(oak,1,.691,.48,d,.008,.67,.593)
   box(gold,2,.681,.727,d,.019,.027,.182,.008)
 }
 function flowers(x,d,y){
   ball(0xe6e5db,2,x,y+.114,d,.093,.135,.092)
   for(let i=0;i<12;i++){
     const t=i*2.4,r=.033+.008*i
     const X=x+r*Math.sin(t),D=d+r*Math.cos(t),Y=y+.442-.012*i
     rod(0x455436,0,[x,y+.2,d],[X,Y,D],.004)
     ball(i%4?linen:0xe9a88c,5,X,Y,D,.052,.047,.052)
   }
 }
 flowers(1,6.079,.93)
 for(const s of [-1,1]){
   chair(s,7.962);chair(s,10.332,-1)
   box(oak,1,s*.956,.737,9.142,.668,.067,.856,.032)
   box(gold,2,s*.956,.715,9.142,.68,.013,.863,.005)
   rod(chrome,2,[s*1.047,0,9.142],[s*1.047,.736,9.142],.052)
   for(let t of [-1,1]){
     const d=9.139+t*.199
     rod(white,0,[s*.87,.772,d],[s*.87,.79,d],.122)
     rod(white,0,[s*.87,.792,d],[s*.87,.879,d],.044,.057)
     rod(walnut,1,[s*.87,.879,d],[s*.87,.881,d],.051)
   }
 }
 doorway(11.22,1.072)
 bake(3.3,11.38)
 // Aft suite. Keep a sight line to the windows while passing the bed.
 box(oak,1,0,1.069,15.966,2.81,2.288,.192)
 box(gold,2,-.28,1.062,15.854,1.762,1.777,.052,.023)
 for(let i=0;i<9;i++)box(cream,5,-.28,.313+i*.19,15.796,1.688,.186,.111,.054)
 for(const s of [-1,1]){
   const x=-.269+s*.677
   box(walnut,1,x,1.51,15.682,.087,.151,.044,.02)
   rod(gold,2,[x,1.544,15.696],[x,1.487,15.637],.035,.04)
   ball(glow,4,x,1.475,15.622,.031,.022,.029)
 }
 box(oak,1,-.277,.249,14.646,1.574,.497,2.147,.086)
 box(butter,5,-.277,.464,14.631,1.58,.319,2.146,.112)
 box(white,5,-.277,.659,14.614,1.652,.305,2.204,.147)
 box(0xafa396,5,-.277,.806,13.916,1.617,.093,.555,.043)
 for(let i=0;i<8;i++)box(cream,5,-.277,.854,13.732+i*.039,1.53,.005,.012)
 for(const s of [-1,1]){
   const x=-.28+s*.364
   box(navy,5,x,1.009,15.47,.712,.566,.207,.094,0,-.23)
   box(white,5,x,.954,15.213,.682,.417,.251,.112,0,-.339,.05*s)
 }
 box(0xbf7941,5,-.278,.94,14.933,.599,.292,.186,.082,0,-.246)
 box(oak,1,1.113,.393,13.295,.382,.812,3.508,.058)
 box(linen,0,1.108,.812,13.295,.443,.058,3.494,.023)
 flowers(1.098,13.715,.838)
 bake(11.34,16.1)
 const path=[
   [.101,0,1.207,-.18],[.159,0,1.254,.325],[.202,0,1.296,.758],
   [.26,.018,1.346,2.78],[.321,-.044,1.32,4.77],[.383,.047,1.277,7.18],
   [.434,0,1.316,10.77],[.477,.089,1.293,12.06],[.514,.097,1.298,12.988],
   [.55,-.232,1.302,14.003],[.582,-.805,1.275,14.55],[.607,-1.408,1.275,14.55]
 ]
 // Hermite interpolation preserves velocity across each threshold.
 function sample(p,j){
   const i=Math.max(0,Math.min(path.length-2,path.findLastIndex(row=>row[0]<=p)))
   const a=path[i],b=path[i+1],prev=path[Math.max(0,i-1)],next=path[Math.min(path.length-1,i+2)]
   const span=b[0]-a[0],t=sat((p-a[0])/span)
   const m0=span*(b[j]-prev[j])/(b[0]-prev[0]),m1=span*(next[j]-a[j])/(next[0]-a[0])
   return a[j]+(b[j]-a[j])*smooth(t)+t*(1-t)*((1-t)*m0-t*m1)
 }
 const reverse=new T.PerspectiveCamera(70,1,.053,30)
 const target=new T.WebGLRenderTarget(384,384)
 function reflect(p){
    // Film the suite looking in through the exit port, with real parallax.
    const t=smooth((p-.602)/.078)
    reverse.position.set(-1.184,.12*t+1.268,-14.55+.191*t)
    reverse.lookAt(.03,.936,-15.401-.15*t)
    for(const {chunk,start,end} of areas)chunk.visible=end>11.3
    renderer.setRenderTarget(target)
    renderer.render(scene,reverse)
    renderer.setRenderTarget(null)
    return target.texture
 }
 function travel(p,w,h,quality=1){
    const scale=quality*Math.min(1.52,devicePixelRatio,Math.sqrt(1620000/(w*h)))
    const width=Math.round(w*scale),height=Math.round(h*scale)
    if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
    const yaw=smooth((p-.493)/.092),d=sample(p,3),x=sample(p,1),y=sample(p,2)
    for(const {chunk,start,end} of areas)chunk.visible=d<end+.46&&d>start-16.5
    camera.aspect=w/h
    camera.fov=(w/h<.834?93:Math.min(79,2*Math.atan(1.14*h/w)*180/PI))+4*Math.sin(yaw*PI)
    camera.position.set(x,y,-d)
    camera.rotation.order='YXZ'
    camera.rotation.y=yaw*PI/2+.032*Math.sin((p-.205)*29)*(1-yaw)
    camera.rotation.x=-.042-.066*Math.sin(PI*smooth((p-.117)/.377))+.042*yaw
    camera.rotation.z=.01*Math.sin(31*p)*(1-yaw)-.035*Math.sin(yaw*PI)
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
    return true
 }
 return {travel,reflect}
}
