import * as T from 'three'
// Reproject the imagery onto the floor, ceiling, bulkhead, seating and sidewalls.
// Each point lives at its cast distance from the original camera.
export function roomCamera(renderer,images){
 const cache=[],camera=new T.PerspectiveCamera(55,1,.045,80)
 function interior(i){
   const img=images[i]
   if(!img.naturalWidth)return null
   const room=new T.Scene()
   const texture=new T.Texture(img)
   texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true
   const mat=new T.MeshBasicMaterial({map:texture,side:T.FrontSide,transparent:true,depthWrite:false})
   // Feather each doorway from the aisle outward while both cameras
   // continue moving. The incoming view reaches full opacity before handoff.
   const dissolve={value:1}
   mat.onBeforeCompile=s=>{
     s.uniforms.progress=dissolve
     s.vertexShader='varying vec2 coord;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ncoord=gl_Position.xy/gl_Position.w;')
     s.fragmentShader='uniform float progress;varying vec2 coord;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
       float d=length(coord*vec2(.92,.36));
       diffuseColor.a*=smoothstep(d-.34,d+.34,progress*1.75-.35);
       #include <opaque_fragment>
     `)
   }
   const aspect=img.naturalWidth/img.naturalHeight
   const nx=132,ny=80
   const geo=new T.PlaneGeometry(2,1,nx,ny)
   const v=geo.attributes.position,uv=geo.attributes.uv
   for(let j=0;j<v.count;j++){
     const u=uv.getX(j),t=1-uv.getY(j)
     const x=(u-.5)*aspect,y=.5-t
     const span=i===0?.98:1.25
     let depth=Math.min(i===0?3.7:i===1?6:3.15,span/Math.abs(x),y>0?.78/y:.98/Math.max(-y,.001))
     // Pairs of seats on either side of the central aisle.
     if(i<2&&t>.265){
       const extent=i===0?.345:.40
       const sx=Math.abs(u-.5)
       const edge=Math.min(1,Math.max(0,(sx-(.5-extent))/.056),Math.max(0,(t-.265)/.064))
       depth+=edge*(Math.min(depth,1.6+.13*Math.abs(x))-depth)
     }
     if(i===2&&t>.60)depth=Math.min(depth,.77/(t-.37))
     v.setXYZ(j,x*depth,y*depth,-depth)
   }
   room.add(new T.Mesh(geo,mat))
   return cache[i]={room,dissolve,aspect}
 }
 return (layers,w,h)=>{
   const ready=layers.map(([i])=>cache[i]||interior(i))
   if(ready.some(item=>!item))return false
   const ratio=Math.min(devicePixelRatio,1.75,Math.sqrt(1880000/(w*h)))
   const width=Math.round(w*ratio),height=Math.round(h*ratio)
   if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
   camera.aspect=w/h
   camera.rotation.order='YXZ'
   renderer.autoClear=false
   renderer.clear()
   for(let n=0;n<layers.length;n++){
     const [i,f,alpha]=layers[n],{room,dissolve,aspect}=ready[n]
     const u=f*(.32+.68*f),towardWindow=i===2
     const zoom=towardWindow?1+.54*u+2.86*u*u:1+.92*u
     camera.fov=2*Math.atan(.498*Math.min(1,aspect/camera.aspect)/zoom)*180/Math.PI
     camera.position.set(towardWindow?.43*u:0,towardWindow?.08*u:.091*u,-u*[1.24,1.28,.71][i])
     const pan=Math.min(1,Math.max(0,(f-.39)/.45))
     const turn=u+.305*Math.sin(Math.PI*u)*pan*pan*(3-2*pan)
     camera.rotation.y=towardWindow?-.434*turn:0
     camera.rotation.x=(towardWindow?.153:.017)*u
     camera.updateProjectionMatrix()
     dissolve.value=n===0?1:alpha
     renderer.render(room,camera)
   }
   renderer.autoClear=true
   return true
 }
}
