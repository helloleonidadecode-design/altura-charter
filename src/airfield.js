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
   // Blur along travel, with a constant texture scale as the jet slows.
   // High frequencies drop out at speed and reappear as the brakes bite.
   vec2 stride=vec2(.54*velocity,0.);
   vec2 uv=p*vec2(.064,.22);
   vec3 n=mix(texture2D(grain,uv).rgb,
     .5*(texture2D(grain,uv-stride*.021).rgb+texture2D(grain,uv+stride*.021).rgb),.68*velocity)-.5;
   vec3 a=texture2D(grain,p*.0029).rgb-.5;
   vec3 b=texture2D(grain,vec2(.0021,.12)*p).rgb-.5;
   float pebble=(n.x+.47*n.y+.58*n.z)*(1.-.79*velocity);
   float seams=(1.-.92*velocity)*ink(mod(p.x+4.,7.)-3.5,.014)+ink(mod(p.y+.55,6.)-3.,.018);
   vec3 stone=vec3(.535,.51,.484)+.07*a.r+.031*a.b+.027*b.y+.061*pebble-.135*min(1.,seams);
   // Rubber deposited along the wheel paths and pale concrete joints.
   float track=exp(-.46*pow(abs(abs(z)-1.95),2.))+.4*exp(-.58*z*z);
   stone-=(.101+.078*b.z+.063*a.x)*track;
   float stripe=ink(z-12.4,.16)+ink(z+12.4,.16);
   float bars=(1.-smoothstep(4.64-.68*velocity,4.69+.68*velocity,abs(mod(p.x+11.,23.)-11.5)))*(ink(z-8.9,.62)+ink(z+8.9,.62));
   float line=ink(z+.68,.124)*ink(mod(p.x+14.,33.)-16.5,7.1);
   stone=mix(stone,vec3(.939,.927,.872)+pebble*.038,clamp(stripe+.84*bars+.75*line,0.,1.)*(.94+.07*b.x));
   stone=mix(stone,vec3(.984,.684,.229),.71*ink(z-14.86,.072));
   float verge=smoothstep(15.8,16.04,abs(z)+.072*n.g);
   vec3 grass=vec3(.653,.637,.307)+.214*a.g+.147*b.x+.115*pebble;
   grass+=.031*sin(z*6.6+.22*a.r)*(.6+.4*velocity);
   grass+=vec3(.11,.075,.034)*smoothstep(.1,.4,n.z)*(1.-velocity);
   vec3 colour=mix(stone,grass,verge);
   float far=smoothstep(10.,29.,-z);
   colour=mix(colour,vec3(.772,.797,.835),.29*far);
   // Soft ambient contact under fuselage, tyres and stair feet is separate
   // from the moving, directional shadow of the aircraft.
   vec2 q=field.xz;
   float occ=.411*occlusion(q,vec2(9.95,1.85+clearance))+.126*occlusion(q+vec2(4.,0.),vec2(3.,8.));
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
       float noise=texture2D(grain,.029*st+age*.01).r*.76+texture2D(grain,.075*st-age*.018).b*.24;
       float m=1.-smoothstep(.03,.455,length(uv+vec2(.068,.214)*(noise-.5)));
       gl_FragColor=vec4(.867,.918,.986,m*(.61+.37*noise)*smoothstep(.0,.104,age)*(1.-smoothstep(.13,.95,age)));
     }`
 })
 const puffs=[-1,1].map(k=>{
   const puff=new T.Mesh(new T.PlaneGeometry(1,1),haze)
   puff.position.z=k*1.91+.35;puff.renderOrder=3
   field.add(puff);return puff
 })
 // Low runway edge fixtures pass the lens with the markings.
 const fixtures=[]
 const white=new T.MeshBasicMaterial({color:0xfff2cf,transparent:true})
 const bronze=new T.MeshBasicMaterial({color:0x976129,transparent:true})
 for(const k of [-1,1])for(let j=0;j<5;j++){
   const group=new T.Group()
   group.position.z=k*15.33
   const base=new T.Mesh(new T.CylinderGeometry(.048,.098,.14,8),bronze)
   base.position.y=.07;group.add(base)
   const lens=new T.Mesh(new T.SphereGeometry(.069,10,7),white)
   lens.position.y=.174;group.add(lens)
   field.add(group);fixtures.push({group,j})
 }
 let lastPose=''
 return ({shadowOnly=false,landing=0,lift=0,compression=0,fade=0,distance=0,speed=0,alt=0,pitch=0,smoke=0,open=0})=>{
   const pose=[pitch,compression,landing,lift,open].join('/')
   if(fade>.001&&pose!==lastPose){renderer.shadowMap.needsUpdate=true;lastPose=pose}
   field.visible=fade>.0001
   plane.visible=!shadowOnly
   white.opacity=bronze.opacity=fade
   for(const {group,j} of fixtures){
     group.visible=!shadowOnly
     group.position.x=(j-2)*19+((4.5-distance)%19)
     group.scale.x=1+4*speed
   }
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
     puff.position.x=-1.37-12.8*smoke
     puff.position.y=.19+.86*smoke
     puff.scale.set(1.16+21.4*smoke,.47+2.24*smoke,1)
   }
 }
}
