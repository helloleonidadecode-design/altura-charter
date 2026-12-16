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
   const mat=new T.MeshBasicMaterial({map:texture,side:T.DoubleSide})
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
   return cache[i]=room
 }
 return (i,f,w,h)=>{
   const room=cache[i]||interior(i);if(!room)return false
   const width=Math.round(w*Math.min(devicePixelRatio,1.75,Math.sqrt(1880000/(w*h))))
   if(renderer.domElement.width!==width||Math.abs(renderer.domElement.height-width*h/w)>1)renderer.setSize(width,Math.round(width*h/w),false)
   camera.aspect=w/h
   const zoom=i===2?1+.75*f:1+.3*f
   camera.fov=2*Math.atan(Math.min(.494,.98/camera.aspect)/zoom)*180/Math.PI
   camera.position.set(i===2?.39*f:f*.018,.012*f,-f*(i===0?1.26:i===1?1.21:.654))
   camera.rotation.order='YXZ'
   camera.rotation.y=i===2?-.37*f:.015*f
   camera.rotation.x=.018*f
   camera.updateProjectionMatrix()
   renderer.render(room,camera)
   return true
 }
}
