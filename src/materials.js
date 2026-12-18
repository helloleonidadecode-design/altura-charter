import * as T from 'three'
import {WIDTH} from './joinery'

// Independent octaves for grain, hide pores and the directional wool weave.
function noise(){
 let s=5317
 const a=new Uint8Array(256*256*4)
 for(let i=0;i<a.length;i++){
    s=(Math.imul(s,1664525)+1013904223)>>>0
    a[i]=s>>>24
 }
 const tex=new T.DataTexture(a,256,256)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
 tex.minFilter=T.LinearMipMapLinearFilter;tex.magFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}
export async function loadLighting(){
 const response=await fetch('media/cabins.bin?v=7')
 if(!response.ok)throw Error('Cabin lighting '+response.status)
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
 const data=new Uint8Array(await new Response(stream).arrayBuffer())
 let shade=0,sun=0
 for(let i=0;i<data.length;i+=2){
   shade=(shade+data[i])&63;sun=(sun+data[i+1])&15
   data[i]=Math.round(shade*255/63);data[i+1]=sun*17
 }
 const tex=new T.DataTexture(data,WIDTH,data.length/(2*WIDTH),T.RGFormat)
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}
export function finish(height,light,sky){
 const neutral=new T.DataTexture(new Uint8Array([217,0]),1,1,T.RGFormat)
 neutral.needsUpdate=true
 const mat=new T.ShaderMaterial({
   side:T.DoubleSide,
   uniforms:{panorama:{value:sky},viewSize:{value:new T.Vector2(1,1)},atlas:{value:neutral},tex:{value:noise()},size:{value:new T.Vector2(WIDTH,height)}},
   vertexShader:`
   attribute vec4 finish;
   uniform vec2 size;
   varying vec2 lightUv;
   varying vec3 P,N;
   varying vec4 pigment;
   void main(){
     P=position;N=normal;lightUv=uv/size;pigment=finish;
     gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,
   fragmentShader:`
   varying vec2 lightUv;
   varying vec3 P,N;
   varying vec4 pigment;
   uniform sampler2D atlas,tex,panorama;
   uniform vec2 viewSize;
   float sq(float v){return v*v;}
   float ramp(float a,float b,float x){return smoothstep(a,b,x);}
   float grain(vec2 uv){return texture2D(tex,uv).x-.5;}
   // A local reflection of the glazing, lower sideboard and light strips.
   // Recompute ray intersections as the camera advances between the seats.
   vec3 interiorReflection(vec3 pos,vec3 R,float rough){
     float reach=min((1.295-sign(R.x)*pos.x)/max(.002,abs(R.x)),8.);
     vec3 wall=pos+max(0.,reach)*R;
     vec2 win=abs(vec2(mod(-wall.z+.15,1.4)-.7,wall.y-1.275));
     float b=.012+rough*.24+.023*reach;
     float rect=length(max(vec2(0.),win-vec2(.25,.18)))-.11;
     float glass=(1.-ramp(-b,b,rect))*(1.-smoothstep(3.,7.,reach));
     vec3 room=mix(vec3(.031,.017,.011),vec3(.54,.4,.28),smoothstep(.6,1.8,wall.y));
     room+=vec3(3.65,2.28,1.29)*exp(-abs(wall.y-1.808)/(b*.45));
     room+=vec3(.84,.63,.47)*exp(-abs(wall.y-.8)/(b*.59));
     room+=vec3(2.65,2.23,1.94)*exp(-abs(wall.y-1.07)/(b*1.37))*glass;
     room+=vec3(2.93,4.5,5.84)*glass;
     float x=abs(pos.x+R.x*(2.149-pos.y)/max(.0001,R.y));
     vec3 ceiling=vec3(.94,.724,.495)+vec3(4.1,2.89,1.48)*exp(-abs(x-.592)/(b*.48));
     room=mix(room,ceiling,smoothstep(1.83,2.19,wall.y));
     return room;
   }
   vec3 grade(vec3 v){
     v=max(vec3(0.),v);
     // Smooth shoulder above diffuse white, retaining contrast in the shadows.
     vec3 q=min(vec3(.55),v)+.47*(1.-exp(-max(vec3(0.),v-.55)*2.08));
     return pow(q,vec3(.45455));
   }
   void main(){
     float kind=pigment.w;
     vec3 V=normalize(cameraPosition-P);
     vec3 n=normalize(N);
     if(dot(n,V)<0.)n=-n;
     float x=abs(P.x),d=-P.z,y=P.y;
     float rel=mod(d+.15,1.4)-.7;
     vec3 base=pigment.xyz;
     if(kind>12.5){
       vec2 frame=gl_FragCoord.xy/viewSize;
       float wide=min(.94,.68*viewSize.x/viewSize.y/1.7778);
       float blend=smoothstep(.3,1.24,abs(cameraPosition.x));
       vec2 uv=frame*vec2(wide,.68)+vec2((1.-wide)*(.83-.67*blend),.025);
       float oblique=pow(1.-abs(V.x),2.);
       vec2 q=(vec2(rel,y-1.275))/((d<3.)?vec2(.566,.349):vec2(.354,.28));
       float edge=smoothstep(.67,1.09,pow(pow(abs(q.x),3.)+pow(abs(q.y),3.),.333));
       vec3 window=pow(texture2D(panorama,uv).rgb,vec3(.455));
       float gleam=exp(-60.*sq(V.y-.64*V.z+.35))+.25*exp(-170.*sq(V.y-.64*V.z+.5));
       vec3 daylight=mix(window*vec3(.94,1.,1.045),vec3(.525,.698,.8),.24*oblique);
       daylight+=vec3(.088,.074,.051)*gleam*(.56+oblique)+vec3(.052,.042,.034)*oblique;
       gl_FragColor=vec4(mix(daylight*(1.-.156*edge),window,blend),1.);
       return;
     }
     if(kind>11.5){
       float edge=abs(dot(n,V));
       float t=clamp((x-1.267)*9.,0.,1.);
       float band=mod(-P.z+.15,1.4)-.7;
       vec2 a=vec2(band,y-1.275)/((d<3.)?vec2(.59,.373):vec2(.378,.304));
       float shadow=.12*exp(-21.*abs(length(a*.93)-1.12));
       vec3 c=base*(.74+.19*edge+.093*n.y-shadow)+vec3(.081,.093,.116)*t;
       gl_FragColor=vec4(c,1.);return;
     }
     if(kind>3.5&&kind<4.5){gl_FragColor=vec4(base,1.);return;}
     vec2 lm=texture2D(atlas,lightUv).rg;
     if(lightUv.x<.000001||lm.x<.002)lm=vec2(.79,0.);
     float ao=lm.r;

     // Project fine textures along each item's local major surfaces.
     vec2 grainUv=abs(n.x)>.65?vec2(P.z,y):abs(n.y)>.65?vec2(P.z,P.x):vec2(P.x,y);
     vec3 pores=texture2D(tex,grainUv*1.53).rgb-.5;
     float thin=abs(dot(n,V));
     float gloss=.018,rough=.57;
     if(kind<.5){
       base+=.023*pores.x;rough=.66;
     }else if(kind<1.5){
       vec2 uv=grainUv;
       if(abs(n.y)>.6)uv=uv.yx;
       float burl=grain(uv*vec2(.034,.016))+.35*grain(uv*vec2(.073,.035));
       uv.x+=.019*sin(8.*uv.y+3.*uv.x)+.021*burl+.004*grain(uv*.06);
       float w=.31*grain(uv*vec2(.46,.007))+.26*grain(uv*vec2(.15,.006))+.174*grain(uv*vec2(1.6,.056));
       float curl=sin(139.*uv.x+4.8*burl+w*3.4);
       base*=.96+w+.069*curl+.13*burl;
       base+=.024*pores.z;
       gloss=.085;rough=.21;
     }else if(kind<2.5){
       rough=.116;gloss=.83;
     }else if(kind<3.5){
       vec2 f=vec2(P.z+P.x,P.z-P.x)*2.09;
       vec2 a=abs(fract(f)-.5);
       float thread=1.-smoothstep(.002,.008+.5*length(fwidth(f)),min(a.x,a.y));
       base+=.127*thread+.124*pores.r+.039*grain(grainUv*.117);
       gloss=.003;rough=.94;
     }else if(kind<6.5){
       // Semi-aniline leather, with diamond seams on the seat inserts.
       base+=pores.g*.034+grain(grainUv*.136)*.019;
       n=normalize(n+pores*.052);
       if(kind>5.5){
         vec2 tile=vec2(P.x*9.1+y*6.34,P.x*9.1-y*6.34);
         vec2 dx=fract(tile)-.5;
         float line=min(abs(dx.x),abs(dx.y));
         float seam=1.-smoothstep(.006,.036+length(fwidth(tile))*.43,line);
         base*=1.-(.13*seam+.047*exp(-line*12.))*(1.-smoothstep(.21,.58,length(fwidth(tile))));
         n=normalize(n+vec3(.031*sin(6.283*tile.x)+.03*sin(6.283*tile.y),.042*sin(6.283*tile.x)-.04*sin(6.283*tile.y),0.));
       }
       gloss=.042;rough=.476;
     }else if(kind<7.5||kind>9.5){
       vec2 uv=grainUv*vec2(345.,280.);
       float yarn=sin(uv.x+step(.5,fract(uv.y*.159))*3.14159)*sin(uv.y);
       float threads=1.-smoothstep(.51,3.31,length(fwidth(uv)));
       base*=1.+.25*pores.x+.064*yarn*threads+.051*grain(grainUv*.14);
       base+=.035*(1.-thin);
       n=normalize(n+.083*pores);
       gloss=.009;rough=.87;
     }else if(kind<8.5){
       float m=grain(grainUv*.035)+.39*grain(grainUv*.137)+pores.z*.097;
       base=mix(base,vec3(.968,.923,.846),.59+m*.16)-.119*exp(-52.*abs(m-.054));
       gloss=.093;rough=.254;
     }else{
       vec2 panel=vec2((x-.118)/.093,(mod(d-.512+.1525,.305)-.1525)/.134);
       vec3 screen=vec3(.035,.082,.109);
       float line=step(.89,fract(panel.y*9.))*(1.-step(.39,abs(panel.x)));
       vec2 cell=fract((panel+.5)*vec2(17.,9.));
       float letters=step(.22,cell.y)*step(cell.y,.65)*step(.29,cell.x)*step(cell.x,.79);
       letters*=step(.36,fract(panel.x*4.39+floor(panel.y*9.)*.439));
       screen+=vec3(.19,.45,.49)*line;
       screen+=mix(vec3(.43,.86,.81),vec3(.87,.71,.47),step(.2,panel.y))*letters;
       gl_FragColor=vec4(screen,1.);return;
     }
     // Integrated skylight, bounced amber light, ceiling cove and floor wash.
     float sy=.55+.45*n.y;
     vec3 lambert=vec3(.421,.345,.271)*(.66+.44*sy+.19*y);
     float w1=exp(-2.8*sq(y-1.31))*(.66+.34*cos(rel*4.488));
     vec3 L=normalize(vec3(1.34*sign(P.x)-P.x,1.32-y,rel));
     float lobes=(.24+.76*max(0.,dot(n,L)))*exp(-.91*sq(1.31-x));
     float port=w1*(.09+1.51*lobes);
     vec3 cool=vec3(.704,.878,1.123);
     lambert+=cool*(port+.25*sy);
     float strip=exp(-6.35*abs(x-.586)-7.4*abs(y-2.13));
     float edge=exp(-8.*abs(x-1.157)-8.6*abs(y-1.837));
     float pin=exp(-15.*sq(x-.91)-15.*sq(rel)-3.61*sq(y-2.119));
     float spot=exp(-12.*sq(x-.88)-11.*sq(rel)-1.14*sq(y-.76))*max(0.,n.y);
     float back=exp(-7.*abs(d-15.85)-12.*abs(abs(P.x+.232)-.916));
     float read=exp(-8.*sq(d-15.617)-12.*sq(abs(P.x+.232)-.663)-17.*sq(y-1.261));
     vec3 amber=vec3(1.0,.612,.271);
     lambert+=amber*(1.43*strip+1.71*edge+.49*pin+.51*spot+1.38*back+1.54*read);
     lambert*=.68+.32*smoothstep(.0,.48,y);
     vec3 sunDir=normalize(vec3(-1.,.48,.505));
     vec3 sun=vec3(1.,.861,.684)*max(0.,dot(n,sunDir))*lm.g;
     float obscurance=.048+.952*pow(ao,1.81);
     vec3 R=reflect(-V,n);
     float fres=pow(1.-thin,4.8);
     vec3 env=interiorReflection(P,R,rough);
     float spec=pow(max(0.,dot(R,sunDir)),8.+100.*(1.-rough))*lm.g;
     vec3 rgb=pow(max(vec3(0.),base),vec3(2.2));
     if(kind>1.5&&kind<2.5)rgb*=mix(lambert*.16,min(env,vec3(1.51)),.74)*(.59+.41*ao);
     else{
       rgb*=(lambert*obscurance+1.17*sun);
       float sheen=gloss*(.39+.88*fres);
       rgb+=sheen*(env+vec3(1.,.9,.8)*spec*3.)*(.32+.68*ao);
     }
     vec3 color=grade(rgb);
     gl_FragColor=vec4(color,1.);
   }`
 })
 light.then(texture=>{
    if(texture&&texture.image.height===height)mat.uniforms.atlas.value=texture
    else console.warn('Cabin light map unavailable')
 })
 return mat
}
