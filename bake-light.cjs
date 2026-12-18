// Run from the project root with node bake-light.cjs.
// Voxelize the surfaces to estimate diffuse occlusion, then project an
// extended parallel light through the port windows for a second channel.
const fs=require('fs'),zlib=require('zlib')
const base=fs.existsSync('src/cabin.js')?'src/':''
const output=base?'media/':'dist/media/'
const js=require('esbuild').buildSync({entryPoints:[base+'cabin.js'],bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text
const mod={exports:{}}
new Function('module','exports','require',js)(mod,mod.exports,require)
const {height:H,groups}=mod.exports.cabinModel()
const W=2048,volume=[],r=100
const S=160,sw=608,sh=3200
const near=new Float32Array(sw*sh).fill(20)
for(let n=0;n<7;n++){
 const w=320>>n,h=256>>n,d=1792>>n
 volume.push({w,h,d,N:w*h,data:new Uint8Array(w*h*d)})
}
const {data:vox,N:N0}=volume[0]
function plot(x,y,z){
 const tx=Math.floor(x*r+160),ty=Math.floor(y*r+16),tz=Math.floor(1700+z*r)
 if(tx>0&&tx<320&&ty>0&&ty<256&&tz>0&&tz<1792)vox[tx+ty*320+tz*N0]=255
 const sx=Math.floor((y+.48*x+1.01)*S),sy=Math.floor((-z-.505*x+1.4)*S)
 if(sx<0||sx+1>=sw||sy<0||sy+1>=sh)return
 const i=sx+sy*sw
 near[i]=Math.min(near[i],x);near[i+1]=Math.min(near[i+1],x)
 near[i+sw]=Math.min(near[i+sw],x);near[i+sw+1]=Math.min(near[i+sw+1],x)
}
console.time('lights')
for(const {geo} of groups){
 const v=geo.attributes.position.array
 for(let k=0;k<v.length;k+=9){
   if(geo.attributes.finish.array[4*k/3+3]===13)continue
   const side=(m,t)=>Math.hypot(v[m]-v[t],v[m+1]-v[t+1],v[m+2]-v[t+2])
   const A=side(k+3,k+6),B=side(k,k+6),C=side(k,k+3)
   const temp=B<A&&B<C?k+3:C<A?k+6:k
   if(temp!==k)for(let j=0;j<3;j++){const value=v[k+j];v[k+j]=v[temp+j];v[temp+j]=value}
   const x=v[k],y=v[k+1],z=v[k+2],ax=v[k+3]-x,ay=v[k+4]-y,az=v[k+5]-z,bx=v[k+6]-x,by=v[k+7]-y,bz=v[k+8]-z
   if(temp!==k)for(let j=0;j<3;j++){const value=v[k+j];v[k+j]=v[temp+j];v[temp+j]=value}
   const n=Math.ceil(Math.max(Math.hypot(ax,ay,az),Math.hypot(bx,by,bz))*166)+1
   // Scan along the shortest edge for narrow trim.
   const l=Math.hypot(ax-bx,ay-by,az-bz)
   for(let i=0;i<=n;i++){
     const t=i/n,m=1+Math.ceil(t*l*177)
     for(let j=0;j<=m;j++){
       const u=t*j/m,v=t-u
       plot(x+ax*u+bx*v,y+ay*u+by*v,z+az*u+bz*v)
     }
   }
 }
}
console.timeLog('lights','voxelized')
for(let i=1;i<volume.length;i++){
 const {w,h,d,N,data}=volume[i],src=volume[i-1].data,step=w*2
 for(let z=0;z<d;z++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=2*x+y*4*w+z*N*8,u=k+4*N
   const occ=src[k]+src[k+1]+src[k+step]+src[k+step+1]+src[u]+src[u+1]+src[u+step]+src[u+step+1]
   data[x+y*w+z*N]=Math.min(255,Math.round(occ*.234))
 }
}
function mip(level,x,y,z){
 const {w,h,d,N,data}=volume[level]
 const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z)
 if(i<0||j<0||k<0||i+1>=w||j+1>=h||k+1>=d)return 0
 const s=i+j*w+k*N,a=x-i,b=y-j,c=z-k,B=s+N
 return (1-c)*((1-b)*((1-a)*data[s]+a*data[s+1])+b*((1-a)*data[s+w]+a*data[s+w+1]))+
 c*((1-b)*((1-a)*data[B]+a*data[B+1])+b*((1-a)*data[B+w]+a*data[B+w+1]))
}
const out=new Uint8Array(W*H*2),weight=[0,.31,.28,.274,.232,.191,.154]
const disc=Array.from({length:28},(_,i)=>[Math.sin(i*2.4)*Math.sqrt(i/28),Math.cos(i*2.4)*Math.sqrt(i/28)])
function shade(x,y,z,nx,ny,nz,idx){
 const norm=Math.hypot(nx,ny,nz)||1
 nx/=norm;ny/=norm;nz/=norm
 let ax=160+x*r,ay=16+y*r,az=1700+z*r,ao=0
 for(let i=1;i<7;i++){
   ax*=.5;ay*=.5;az*=.5
   const step=1.19+.35/(1<<i)
   const occ=mip(i,ax+nx*step-.5,ay+ny*step-.5,az+nz*step-.5)
   ao+=weight[i]*occ
 }
 out[idx]=Math.max(1,Math.min(255,Math.round(255*Math.exp(-ao*.0077))))
 const incidence=(-nx+.48*ny+.505*nz)*.822
 if(incidence>.025){
   const sx=(y+.48*x+1.01)*S,sy=(-z-.505*x+1.4)*S
   let shadow=0
   const radius=1.7+Math.max(0,x+1.3)*3.6
   for(const [a,b] of disc){
     const u=Math.floor(sx+a*radius),v=Math.floor(sy+b*radius)
     const depth=near[u+sw*v]
     if(depth>=x-.015-radius/S*.94/Math.max(.18,incidence))shadow++
   }
   out[idx+1]=Math.round(255*shadow/disc.length)
 }
}
for(const {geo} of groups){
 const {position,normal,uv}=geo.attributes,p=position.array,n=normal.array,t=uv.array
 for(let k=0;k<p.length;k+=9){
   const u=k/3*2,x=t[u],y=t[u+1],x1=t[u+2],y1=t[u+3],x2=t[u+4],y2=t[u+5]
   const ax=x1-x,ay=y1-y,bx=x2-x,by=y2-y,det=ax*by-ay*bx
   if(Math.abs(det)<.00001)continue
   const xmin=Math.floor(Math.min(x,x1,x2)),xmax=Math.ceil(Math.max(x,x1,x2))
   const ymin=Math.floor(Math.min(y,y1,y2)),ymax=Math.ceil(Math.max(y,y1,y2))
   for(let j=ymin;j<=ymax;j++)for(let i=xmin;i<=xmax;i++){
     const a=((i+.5-x)*by-(j+.5-y)*bx)/det,b=(ax*(j+.5-y)-ay*(i+.5-x))/det,c=1-a-b
     if(Math.min(a,b,c)<-.00001)continue
     shade(p[k]*c+p[k+3]*a+p[k+6]*b,p[k+1]*c+p[k+4]*a+p[k+7]*b,p[k+2]*c+p[k+5]*a+p[k+8]*b,
        n[k]*c+n[k+3]*a+n[k+6]*b,n[k+1]*c+n[k+4]*a+n[k+7]*b,n[k+2]*c+n[k+5]*a+n[k+8]*b,(j*W+i)*2)
   }
 }
 console.timeLog('lights','baked region')
}
for(let i=0;i<2;i++){
 const src=out.slice()
 for(let k=2*W+2;k<out.length-2*W-2;k+=2){
   if(src[k])continue
   for(const v of [k+2,k-2,k+2*W,k-2*W,k+2*W+2,k+2*W-2,k-2*W-2,k-2*W+2])if(src[v]){
     out[k]=src[v];out[k+1]=src[v+1];break
   }
 }
}
const step=4
for(let i=0;i<out.length;i+=2){
 out[i]=Math.min(63,Math.round(out[i]/step))
 out[i+1]=Math.round(out[i+1]/17)
}
for(let k=out.length-2;k>=2;k-=2){
 out[k]=(out[k]-out[k-2])&63
 out[k+1]=(out[k+1]-out[k-1])&15
}
const buf=zlib.gzipSync(out,{level:9})
console.log({W,H,bytes:buf.length})
fs.writeFileSync(output+'cabins.bin',buf);console.timeEnd('lights')
