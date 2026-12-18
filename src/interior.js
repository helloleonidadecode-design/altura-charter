import * as T from 'three'
import {cabinModel} from './cabin'
import {finish} from './materials'

const PI=Math.PI,sat=x=>Math.max(0,Math.min(1,x)),smooth=t=>sat(t)**2*(3-2*sat(t))
export function cabinScene(renderer,sky,light){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.018,45)
 scene.background=sky
 const {height,groups}=cabinModel()
 const surface=finish(height,light,sky)
 const areas=groups.map(({geo,from:start,to:end})=>{
   const chunk=new T.Mesh(geo,surface)
   scene.add(chunk)
   return {chunk,start,end}
 })
 const path=[
   [.101,0,1.239,-.214],[.159,0,1.275,.182],[.202,0,1.323,.645],
   [.26,.018,1.346,2.78],[.321,-.028,1.26,4.655],[.383,.047,1.277,7.18],
   [.434,0,1.316,10.77],[.477,.111,1.237,12.13],[.514,.097,1.298,12.988],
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
    surface.uniforms.viewSize.value.set(384,384)
    renderer.setRenderTarget(target)
    renderer.render(scene,reverse)
    renderer.setRenderTarget(null)
    return target.texture
 }
 function travel(p,w,h,quality=1){
    const scale=quality*Math.min(1.52,devicePixelRatio,Math.sqrt(1620000/(w*h)))
    const width=Math.round(w*scale),height=Math.round(h*scale)
    if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
    surface.uniforms.viewSize.value.set(width,height)
    const yaw=smooth((p-.493)/.092),d=sample(p,3),x=sample(p,1),y=sample(p,2)
    for(const {chunk,start,end} of areas)chunk.visible=d<end+.46&&d>start-16.5
    camera.aspect=w/h
    camera.fov=(w/h<.834?96:Math.min(83,2*Math.atan(1.208*h/w)*180/PI))+4*Math.sin(yaw*PI)
    camera.position.set(x,y,-d)
    camera.rotation.order='YXZ'
    camera.rotation.y=yaw*PI/2+.032*Math.sin((p-.205)*29)*(1-yaw)
    camera.rotation.x=-.042-.047*Math.sin(PI*smooth((p-.117)/.377))+.042*yaw
    camera.rotation.z=.01*Math.sin(31*p)*(1-yaw)-.035*Math.sin(yaw*PI)
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
    return true
 }
 return {travel,reflect}
}
