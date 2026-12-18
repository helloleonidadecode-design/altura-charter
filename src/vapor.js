import * as T from 'three'

// A scan through a repeatable volume keeps the eddies continuous as the
// camera advances. Scrubbing backward retraces the exact same air.
function turbulence(){
 const n=64,bytes=new Uint8Array(n**3)
 let seed=4521
 for(let i=0;i<bytes.length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   bytes[i]=seed>>>24
 }
 const tex=new T.Data3DTexture(bytes,n,n,n)
 tex.format=T.RedFormat
 tex.minFilter=tex.magFilter=T.LinearFilter
 tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
 tex.needsUpdate=true
 return tex
}

const clouds=`
 precision highp sampler3D;
 uniform sampler2D typeMask;
 uniform sampler3D noiseField;
 uniform vec2 screen;
 uniform float t,letterHeight,portrait;
 varying vec2 v;
 float noise3(vec3 p){
   vec3 pos=floor(p),f=fract(p);
   return texture(noiseField,(pos+f*f*(3.-2.*f)+.5)/64.).r-.5;
 }
 float mist(vec3 p){
   return noise3(p)+.56*noise3(p*2.08+2.4)+.3*noise3(p*4.22-6.7)
                  +.16*noise3(p*8.42)+.08*noise3(p*17.06);
 }
 float typeAt(vec2 p,float spread){
   return textureLod(typeMask,p,log2(max(1.,spread*letterHeight))).a;
 }
 void main(){
   vec2 point=(v-vec2(.5,.485))*screen/letterHeight;
   if(abs(point.y)>2.7+portrait)discard;
   float side=abs(v.x-.5)*2.,flank=smoothstep(-.09,.09,v.x-.5)*2.-1.;
   // The bow of the wake touches the top of the middle letters first.
   float delay=.036+side*.362+clamp(-point.y+.32,0.,1.32)*(.075+.084*portrait);
   float age=t-delay;
   if(age<-.072){
     gl_FragColor=vec4(texture(typeMask,v).a);
     return;
   }
   float wind=max(0.,age+.05);
   vec3 coord=vec3(point*3.5-vec2(flank*wind*2.68,wind*.96),.72+t*1.74);
   vec2 curl=vec2(noise3(coord),noise3(coord+vec3(17.8,6.7,4.33)));
   curl+=.51*vec2(noise3(coord*2.5),noise3(coord*2.5+7.1));
   float f=mist(vec3(coord.xy*1.63+curl*1.65,coord.z*1.2));
   float drift=age+.105*f;
   float ramp=smoothstep(-.04,.25,drift);
   float expand=smoothstep(-.04,.54,age);
   vec2 sweep=vec2(flank*(.24*wind+1.75*wind*wind),.34*wind+point.y*wind*.46);
   vec2 turbulence=curl*(.057*ramp+.61*expand)+vec2(.087,-.11)*f*ramp;
   vec2 texel=letterHeight/screen;
   vec2 pos=v-(sweep+turbulence)*texel;
   float solid=typeAt(pos,.032*ramp)*(1.-smoothstep(.032,.192,drift));
   // Widen the glyphs into low-density vapour. Sample along and across
   // the stream to preserve curls at the edge of the plume.
   float radius=.06+.44*expand;
   vec2 dx=texel*vec2(radius*.52,0.),dy=texel*vec2(0.,radius*.38);
   float core=typeAt(pos,radius);
   float up=typeAt(pos+dy,radius);
   float down=typeAt(pos-dy,radius);
   float sides=typeAt(pos+dx,radius)+typeAt(pos-dx,radius);
   float body=.39*core+.145*(up+down)+.16*sides;
   float envelope=smoothstep(.0,.12,drift)*(1.-smoothstep(.22,.64,drift))*(1.-smoothstep(.76,1.,t));
   float mass=body*max(.0,1.38+1.82*f);
   float density=(1.-exp(-2.95*mass))*envelope;
   float light=clamp(.56+1.15*(down-up)+.57*f+.26*point.y,0.,1.);
   vec3 colour=mix(vec3(.53,.668,.825),vec3(1.,.975,.935),light);
   float alpha=solid+density*(1.-solid);
   gl_FragColor=vec4(vec3(solid)+colour*density*(1.-solid),alpha);
 }`

export function vaporTitle(renderer,title){
 const canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d')
 if(!ctx)return null
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={typeMask:{value:null},noiseField:{value:turbulence()},screen:{value:new T.Vector2()},
    letterHeight:{value:1},t:{value:0},portrait:{value:0}}
 const material=new T.ShaderMaterial({
   uniforms,depthWrite:false,depthTest:false,
   vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:clouds
 })
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
 let dirty=true
 // Keep the accessible heading as native type until the instant of
 // contact. The mask uses the browser's actual word boxes and font.
 function imprint(w,h,width,height){
   const frame=title.parentElement.getBoundingClientRect()
   const font=getComputedStyle(title),size=parseFloat(font.fontSize)
   canvas.width=width;canvas.height=height
   ctx.scale(width/w,height/h)
   ctx.font=font.fontWeight+' '+size+'px '+font.fontFamily
   ctx.textAlign='left'
   ctx.fillStyle='white'
   ctx.letterSpacing=font.letterSpacing
   for(const word of title.children){
     const box=word.getBoundingClientRect()
     const text=word.textContent.toUpperCase()
     const m=ctx.measureText(text)
     const lift=Number.isFinite(m.fontBoundingBoxAscent)?(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)*.5:size*.36
     ctx.save()
     ctx.translate(box.left-frame.left,box.top-frame.top+box.height/2+lift)
     ctx.scale(box.width/m.width,1)
     ctx.fillText(text,0,0)
     ctx.restore()
   }
   const texture=new T.CanvasTexture(canvas)
   uniforms.typeMask.value?.dispose()
   uniforms.typeMask.value=texture
   uniforms.screen.value.set(width,height)
   uniforms.letterHeight.value=size*.73*height/h
   dirty=false
 }
 function paint(t,w,h,portrait){
   const scale=Math.min(devicePixelRatio,1.6,Math.sqrt(1770000/(w*h)),renderer.capabilities.maxTextureSize/Math.max(w,h))
   const width=Math.round(w*scale),height=Math.round(h*scale)
   if(dirty||canvas.width!==width||canvas.height!==height)imprint(w,h,width,height)
   if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
   uniforms.t.value=t
   uniforms.portrait.value=portrait?1:0
   renderer.render(scene,camera)
 }
 paint.invalidate=()=>{dirty=true}
 paint.prepare=async()=>{
   if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(scene,camera)
   else renderer.compile(scene,camera)
 }
 return paint
}
