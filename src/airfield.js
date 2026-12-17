import * as T from 'three'

// Repeating, mipmapped grain. Each channel carries independent asphalt noise.
function grain(){
 const N=256,bytes=new Uint8Array(N*N*4)
 let state=313
 for(let i=0;i<bytes.length;i++){
   state=(Math.imul(1664525,state)+1013904223)>>>0
   bytes[i]=state>>>24
 }
 const tex=new T.DataTexture(bytes,N,N)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter
 tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}
const pavement=`
 uniform sampler2D grain;
 uniform float fade,travel,velocity,clearance,noseGap,unfold;
 varying vec3 field;
 float ink(float x,float w){
   float aa=.5*fwidth(x)+.009;
   return 1.-smoothstep(w-aa,w+aa,abs(x));
 }
 float occlusion(vec2 d,vec2 r){
   vec2 q=d/r;
   return exp(-dot(q,q));
 }
 void main(){
   vec2 p=field.xz+vec2(travel,0.);
   float z=p.y;
   vec2 flow=vec2(p.x/(1.+8.*velocity),z);
   vec3 n=texture2D(grain,flow*vec2(.046,.19)).rgb-.5;
   vec3 a=texture2D(grain,p*.0029).rgb-.5;
   vec3 b=texture2D(grain,vec2(.013,.12)*flow).rgb-.5;
   float pebble=n.x+.47*n.y+.58*n.z;
   float seams=ink(mod(p.x+4.,7.)-3.5,.014)+ink(mod(p.y+.55,6.)-3.,.018);
   vec3 stone=vec3(.51,.492,.482)+.07*a.r+.031*a.b+.027*b.y+.061*pebble-.135*min(1.,seams);
   // Rubber deposited along the wheel paths and pale concrete joints.
   float track=exp(-.46*pow(abs(abs(z)-1.95),2.))+.4*exp(-.58*z*z);
   stone-=(.101+.078*b.z+.063*a.x)*track;
   float stripe=ink(z-12.4,.16)+ink(z+12.4,.16);
   float bars=ink(mod(p.x+12.,30.)-15.,5.65)*(ink(z-7.8,.63)+ink(z+7.8,.63));
   float line=ink(z+.68,.124)*ink(mod(p.x+14.,33.)-16.5,7.1);
   stone=mix(stone,vec3(.939,.927,.872)+pebble*.038,clamp(stripe+.84*bars+.75*line,0.,1.)*(.94+.07*b.x));
   stone=mix(stone,vec3(.984,.684,.229),.71*ink(z-14.86,.072));
   float verge=smoothstep(15.8,16.04,abs(z)+.072*n.g);
   vec3 grass=vec3(.533,.568,.292)+.147*a.g+.075*b.x+.058*pebble;
   vec3 colour=mix(stone,grass,verge);
   float far=smoothstep(10.,29.,-z);
   colour=mix(colour,vec3(.772,.797,.835),.29*far);
   // Soft ambient contact under fuselage, tyres and stair feet is separate
   // from the moving, directional shadow of the aircraft.
   vec2 q=field.xz;
   float occ=.317*occlusion(q,vec2(9.95,1.85+clearance))+.126*occlusion(q+vec2(4.,0.),vec2(3.,8.));
   occ+=.68*occlusion(vec2(q.x+1.35,abs(q.y)-1.91),vec2(.58,.56));
   occ+=.78*occlusion(q-vec2(9.4,0.),vec2(.47,.43))*exp(-6.*noseGap);
   occ+=unfold*.72*occlusion(q-vec2(6.98,3.461),vec2(.63,.244));
   colour*=1.-min(.83,occ)*exp(-1.25*clearance);
   gl_FragColor=vec4(colour,(1.-smoothstep(14.,25.,-z))*fade);
 }`

export function airfield(scene,renderer,sun){
 const field=new T.Group()
 scene.add(field)
 const uniforms={grain:{value:grain()}}
 for(const key of ['travel','velocity','clearance','noseGap','unfold'])uniforms[key]={value:0}
 const mat=new T.ShaderMaterial({
   uniforms,
   vertexShader:`varying vec3 field;
   void main(){field=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(field,1.);}`,
   fragmentShader:pavement,
   transparent:true,depthWrite:false
 })
 uniforms.fade={value:0}
 const plane=new T.Mesh(new T.PlaneGeometry(210,94),mat)
 plane.rotation.x=-Math.PI/2
 plane.position.z=18;plane.renderOrder=1;field.add(plane)
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 const res=matchMedia('(max-width:700px)').matches?768:1280
 sun.castShadow=true;sun.shadow.mapSize.set(res,res)
 Object.assign(sun.shadow.camera,{left:-16,right:16,top:15,bottom:-15,near:.1,far:42})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00024;sun.shadow.normalBias=.024
 const shade=new T.ShadowMaterial({color:0x162039,transparent:true,depthWrite:false})
 const silhouette=new T.Mesh(plane.geometry,shade)
 silhouette.rotation.copy(plane.rotation);silhouette.position.copy(plane.position)
 silhouette.receiveShadow=true;silhouette.renderOrder=2;field.add(silhouette)
 // Thin, wind-sheared puffs only at main-gear contact. Progress is
 // deterministic so the tour also plays cleanly in reverse.
 const haze=new T.ShaderMaterial({
   uniforms:{grain:uniforms.grain,age:{value:0}},
   transparent:true,depthWrite:false,
   vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 st;uniform float age;uniform sampler2D grain;
     void main(){
       vec2 uv=st-vec2(.55,.46);
       float noise=texture2D(grain,.024*st+age*.01).r;
       float m=1.-smoothstep(.03,.455,length(uv+vec2(.013,.089)*(noise-.5)));
       gl_FragColor=vec4(.867,.918,.986,m*(.49+.33*noise)*smoothstep(.0,.104,age)*(1.-smoothstep(.13,.95,age)));
     }`
 })
 const puffs=[-1,1].map(k=>{
   const puff=new T.Mesh(new T.PlaneGeometry(1,1),haze)
   puff.position.z=k*1.91+.35;puff.renderOrder=3
   field.add(puff);return puff
 })
 let lastPose=''
 return ({shadowOnly=false,landing=0,lift=0,compression=0,fade=0,distance=0,speed=0,alt=0,pitch=0,smoke=0,open=0})=>{
   const pose=[pitch,compression,landing,lift,open].join('/')
   if(pose!==lastPose){renderer.shadowMap.needsUpdate=true;lastPose=pose}
   field.visible=fade>.0001
   plane.visible=!shadowOnly
   field.position.y=-2.42-alt
   uniforms.fade.value=fade
   uniforms.travel.value=distance
   uniforms.velocity.value=speed
   uniforms.clearance.value=alt
   uniforms.noseGap.value=Math.max(0,10.75*Math.sin(pitch))
   uniforms.unfold.value=open**7
   shade.opacity=fade*.57*Math.exp(-.155*alt)
   haze.uniforms.age.value=smoke
   for(const puff of puffs){
     puff.visible=smoke>0&&smoke<1
     puff.position.x=-1.37-9.8*smoke
     puff.position.y=.19+.86*smoke
     puff.scale.set(.85+17.4*smoke,.43+2.37*smoke,1)
   }
 }
}
