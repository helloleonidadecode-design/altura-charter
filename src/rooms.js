import * as T from 'three'
import {cabinScene} from './interior'

export function roomCamera(draw){
 const renderer=draw.renderer
 const image=document.querySelector('.sky')
 const sky=new T.Texture(image)
 sky.colorSpace=T.SRGBColorSpace
 if(image.naturalWidth)sky.needsUpdate=true
 else image.addEventListener('load',()=>{sky.needsUpdate=true},{once:true})
 const render=cabinScene(renderer,sky)
 function visit(p,w,h,q){
   // Keep the horizon inside the windows as the lens turns across the bed.
   const s=Math.max(0,Math.min(1,(p-.486)/.12))
   const sx=Math.min(.94,.68*w/h/(image.naturalWidth/image.naturalHeight||1.65))
   sky.repeat.set(sx,.68)
   sky.offset.set((1-sx)*(.83-.67*s),.025)
   return render.travel(p,w,h,q)
 }
 visit.reflect=p=>{draw.glassView.value=render.reflect(p)}
 return visit
}
