import * as T from 'three'
import {joinery} from './joinery'

const pi=Math.PI,{sin,cos,sqrt,abs,pow,exp}=Math
const rounded=(x,k)=>Math.sign(x)*pow(abs(x),k)
export function cabinModel(){
 const {box,add,ball,line,rod,surface,zone,finalize}=joinery()
 const parchment=0xe7dac5,porcelain=0xfffaf3,ivory=0xece3d5,putty=0xc6af91,
   piping=0xae9071,ink=0x151922,slate=0x34363a,navy=0x203146,espresso=0x381b14,
   wood=0x8f5130,veneer=0x774129,brass=0xecce99,nickel=0xcbd3db,lamp=0xffefbb,
   cognac=0xb26738,black=0x090d12
 // A continuous ring of curved panels around each tapered window reveal.
 function port(s,d,pilot){
   const w=pilot?.59:.378,h=pilot?.373:.304,ex=pilot?.47:.665
   const ring=(t,b=0)=>[1.273,(h+b)*rounded(sin(t),ex)+1.275,d+(w+b)*rounded(cos(t),ex)]
   const face=new T.Shape()
   face.moveTo(-.7,.785);face.lineTo(.7,.785);face.lineTo(.7,1.763);face.lineTo(-.7,1.763);face.closePath()
   const cut=new T.Path()
   for(let i=0;i<=48;i++){
     const [,y,f]=ring(i*pi/24,.081)
     cut[i?'lineTo':'moveTo'](f-d,y)
   }
   face.holes.push(cut)
   add(new T.ShapeGeometry(face),parchment,0,s*1.273,0,d,-s*pi/2)
   for(const [a,b,c,e,color,mat] of [
     [1.273,.081,1.27,.067,parchment,0],[1.27,.067,1.268,.054,putty,0],
     [1.268,.054,1.275,.037,parchment,0],[1.275,.037,1.326,.009,putty,0],
     [1.326,.009,1.342,0,brass,2],[1.342,0,1.37,-.014,ink,0],
     [1.37,-.014,1.384,-.024,0x4e5965,0]
   ])surface(color,mat===0?12:mat,48,1,(u,v)=>{
      const [,y,f]=ring(u*2*pi,b+(e-b)*v)
      return [s*(a+(c-a)*v),y,f]
   },s>0)
   const pane=new T.Shape()
   for(let i=0;i<=48;i++){
     const [,y,f]=ring(i*pi/24,-.023)
     pane[i?'lineTo':'moveTo'](f-d,y)
   }
   add(new T.ShapeGeometry(pane),0xffffff,13,s*1.384,0,d,-s*pi/2)
   box(0xb8a892,0,s*1.271,1.283,d+.698,.004,.949,.002)
   box(ink,0,s*1.122,.809,d,.071,.008,.182,.003)
   for(let i=0;i<4;i++)box(i===0?lamp:0x747474,4,s*1.122,.814,d-.06+i*.04,.019,.002,.007)
 }
 box(0x474654,3,0,-.048,8.12,2.8,.096,17.5)
 // Cove lighting is recessed behind the valance. Each strip has a
 // separate outward-facing diffuser and warm return on the curved lining.
 for(const s of [-1,1]){
   for(let i=0;i<11;i++)port(s,.55+i*1.4,i<2)
   box(parchment,0,s*1.292,1.273,15.959,.038,.976,1.414)
   box(veneer,1,s*1.23,.426,8.15,.15,.748,17)
   box(wood,1,s*1.176,.753,8.15,.238,.103,17,.019)
   box(brass,2,s*1.054,.781,8.15,.009,.009,17)
   box(espresso,1,s*1.084,.701,8.15,.092,.046,17,.012)
   box(lamp,4,s*1.124,.107,8.15,.019,.01,17)
   box(ink,0,s*1.158,.061,8.15,.05,.086,17)
   surface(parchment,0,24,1,(u,v)=>[s*(.693+.602*cos(u*pi/2)),1.644+.509*sin(u*pi/2),17*v-.35],s<0)
   box(putty,0,s*1.245,1.741,8.15,.125,.078,17,.037)
   box(brass,2,s*1.179,1.743,8.15,.01,.014,17)
   box(lamp,4,s*1.204,1.786,8.15,.034,.016,17)
   box(parchment,0,s*.703,2.153,8.15,.23,.086,17,.042)
   box(lamp,4,s*.587,2.117,8.15,.033,.016,17)
   box(brass,2,s*.562,2.139,8.15,.005,.009,17)
   for(let j=0;j<12;j++){
     const d=.55+j*1.4
     for(const [r,c,m,off] of [[.048,brass,2,0],[.031,porcelain,4,.006]]){
       rod(c,m,[s*.912,2.126,d],[s*.912,2.108-off,d],r,r,20)
     }
     const pts=[]
     for(let i=0;i<11;i++)pts.push([s*(.693+.599*cos(pi*i/20)),1.644+.506*sin(pi*i/20),d+.7])
     line(0xc2b19a,12,pts,.0012)
   }
 }
 box(parchment,0,0,2.173,8.15,1.13,.057,17)
 zone(-1,17)
 function jamb(d,w){
   const edge=w/2
   for(const s of [-1,1]){
     box(veneer,1,s*(edge+1.37)/2,1.08,d,1.374-edge,2.25,.118,.019)
     box(espresso,1,s*(edge+.036),1.009,d-.064,.086,2.038,.062,.01)
     box(brass,2,s*(edge+.071),1,d-.098,.006,1.999,.011)
     box(brass,2,s*(edge-.008),1,d+.007,.007,2.03,.146)
     box(espresso,1,s*(edge+.082),.068,d-.076,.182,.136,.046,.015)
     box(ink,0,s*.947,1.21,d-.062,.003,1.879,.007)
     box(brass,2,s*(edge+.123),1.073,d-.067,.017,.244,.027,.007)
     box(ink,0,s*(edge+.164),.14,d-.067,.146,.081,.014,.005)
     for(let i=0;i<5;i++)box(0x686566,2,s*(edge+.164),.118+i*.011,d-.078,.12,.003,.006)
   }
   box(veneer,1,0,2.084,d,w+.033,.198,.13,.016)
   box(brass,2,0,1.991,d-.084,w+.122,.009,.018)
   box(lamp,4,0,1.982,d,.54,.008,.036)
   box(brass,2,0,.003,d,w,.006,.018)
 }
 // Stuffed cushions are two sewn surfaces with softly pinched corners,
 // a welt at the perimeter and tension creases running in from the seams.
 function cushion(x,y,d,w,h,depth,yaw,lean,roll,color,type,seed,trim){
   function point(a,b,side){
     const u=2*a-1,v=2*b-1,tx=abs(u),ty=abs(v)
     const ax=1-tx,ay=1-ty
     const squeeze=1-.095*(tx*ty)**5
     let X=w*.5*(u*(.975+.036*ty**2))*squeeze,Y=h*.5*(v*(.988+.021*tx**3))*squeeze
     const puff=pow(Math.max(0,(1-u*u)*(1-v*v)),.416)
     const folds=(.028*sin(29*v+seed+9*u)+.05*sin(v*14+10*u*u+seed))*exp(-6*ax)
         +(.051*cos(u*22+seed+v*9)+.031*sin(u*45+seed))*exp(-7*ay)
     const valley=.082*exp(-((u+.21*seed%1)**2)*32)*exp(-ay*6)
     let Z=side*depth*(.5*puff+(folds-valley)*Math.min(1,5*puff))
     const t=Y*cos(roll)-X*sin(roll)
     X=X*cos(roll)+Y*sin(roll)
     Y=t*cos(lean)-Z*sin(lean)
     Z=Z*cos(lean)+t*sin(lean)
     return [x+X*cos(yaw)+Z*sin(yaw),y+Y,d+X*sin(yaw)-Z*cos(yaw)]
   }
   for(const face of [1,-1])surface(color,type,26,21,(u,v)=>point(u,v,face),face<0)
   const loop=[]
   for(const [u,v,du,dv] of [[0,0,1,0],[1,0,0,1],[1,1,-1,0],[0,1,0,-1]])
     for(let i=0;i<16;i++)loop.push(point(u+du*i/16,v+dv*i/16,0))
   line(trim||color,5,loop,.0045,true)
 }
 function seat(s,d,f,deck){
   const x=s*(deck?.719:.818),p=t=>d+t*f
   box(black,0,x,.139,d,.483,.246,.537,.052)
   box(espresso,1,x,.269,d,.703,.166,.724,.053)
   box(brass,2,x,.286,d,.71,.009,.733,.004)
   box(putty,5,x,.394,d,.678,.15,.688,.066)
   box(ivory,5,x,.474,p(-.032),.658,.168,.685,.075)
   box(putty,5,x,.913,p(.334),.664,1.107,.204,.096,0,-f*.093)
   box(0xe1d3be,5,x,.929,p(.267),.667,1.146,.189,.093,0,-f*.092)
   // Seat centre and shoulder bolsters taper at the headrest.
   surface(ivory,6,32,36,(u,v)=>{
     const a=2*u-1,y=.532+v*.757
     const quilt=sin(8*pi*u+v*6)*sin(8*pi*u-v*6)
     return [x+a*(.232+.021*sin(v*pi)),y,p(.066+.076*v+.037*a*a-.026*sin(2*pi*v)+.0028*quilt)]
   },f<0)
   for(const t of [-1,1]){
     surface(parchment,5,18,22,(u,v)=>{
       const a=u*pi*2
       return [x+t*(.259+.013*sin(v*pi)-.026*v*v)+.077*rounded(cos(a),.73),.492+.839*v,
         p(.126+v*.123-.115*sin(a)*(.79+.21*sin(v*pi)))]
     },f>0)
     const welt=[0,.15,.35,.52,.72,.87,1].map(v=>[x+t*(.216+.012*sin(v*pi)-.017*v),.536+.684*v,p(.058+.127*v-.027*sin(v*pi))])
     line(piping,5,welt,.0045,false,2)
     box(parchment,5,x+t*.354,.532,d,.133,.327,.69,.061)
     box(wood,1,x+t*.354,.694,d,.135,.059,.687,.025)
     box(brass,2,x+t*.354,.707,d,.136,.007,.651,.003)
     box(ivory,5,x+t*.354,.752,p(.047),.128,.074,.514,.033)
     box(ink,0,x+t*.354,.728,p(-.265),.091,.012,.082,.005)
     for(const u of [-1,1])box(nickel,2,x+t*.354+u*.019,.738,p(-.265),.022,.012,.041,.006)
     if(deck){
       // Stitched webbing conforms to the lumbar section and drapes
       // from the shoulder to the common quick release on the seat.
       surface(0x544d45,10,4,24,(u,v)=>[x+t*(.019+.178*v+.045*(u-.5)),.593+.704*v,p(-.071+.165*v-.044*sin(pi*v))],t<0)
       box(0x504638,0,x+t*.062,.764,p(-.071),.054,.088,.017,.005,0,-.112,-t*.24)
       box(nickel,2,x+t*.062,.765,p(-.08),.039,.051,.011,.004,0,-.112,-t*.24)
     }
   }
   box(parchment,5,x,1.34,p(.251),.511,.303,.172,.079,0,-f*.1)
   box(ivory,5,x,1.359,p(.175),.493,.25,.132,.059,0,-f*.098)
   for(const j of [-1,1])line(piping,5,[[-.208,j*.091],[-.148,j*.112],[.148,j*.112],[.208,j*.091]].map(([a,b])=>[x+a,1.355+b,p(.119+b*.11)]),.002,false,3)
   if(f===1&&!deck){
      box(putty,5,x,.976,p(.441),.513,.579,.045,.021,0,-.093)
      box(veneer,1,x,1.038,p(.469),.423,.248,.019,.009,0,-.093)
      box(brass,2,x,1.038,p(.48),.406,.229,.014,.007,0,-.093)
      box(black,0,x,1.038,p(.486),.399,.221,.012,.005,0,-.093)
      box(putty,5,x,.753,p(.449),.469,.094,.03,.014,0,-.093)
   }
   if(deck){
     rod(ink,0,[x,.591,p(-.079)],[x,.591,p(-.034)],.055)
     rod(nickel,2,[x,.591,p(-.082)],[x,.591,p(-.079)],.043)
     box(black,0,x,.591,p(-.089),.061,.019,.015,.007)
   }else cushion(x,.746,p(-.064),.459,.371,.187,f===1?0:pi,-.24,.052*s,navy,7,d,0x75664d)
 }


 for(const s of [-1,1]){
   seat(s,1.879,1,true)
   box(ink,0,s*1.15,.685,1.398,.251,.374,2.461,.044)
   box(wood,1,s*1.15,.857,1.398,.243,.041,2.347,.019)
   box(ink,0,s*1.119,.888,1.44,.153,.027,.426,.008)
   for(let i=0;i<6;i++)rod(nickel,2,[s*1.13,.895,1.284+.059*i],[s*1.13,.923,1.284+.059*i],.015,.01)
   box(ink,0,s*.852,1.436,3.079,.281,.429,.045,.019)
   for(let i=0;i<12;i++)box(0x595e64,2,s*.853,1.579-i*.027,3.053,.219,.006,.012)
   rod(slate,0,[s*.719,.442,1.104],[s*.719,.83,1.185],.027)
   line(ink,0,[[-.133,.956],[-.131,.877],[-.088,.852],[.088,.852],[.131,.877],[.133,.956]].map(([a,y])=>[s*.719+a,y,1.207]),.017,false,3)
   box(black,0,s*.719,.855,1.207,.119,.073,.064,.019)
   box(slate,0,s*.719,.856,1.175,.092,.052,.012,.005)
   for(const a of [-1,1]){
     box(ink,0,s*.719+a*.13,.958,1.207,.042,.039,.048,.013)
     box(a===s?0x822524:slate,0,s*.719+a*.127,.977,1.207,.019,.008,.016,.004)
   }
 }
 jamb(3.18,.899)
 // The centre pedestal sits below the pilots' armrests. End both
 // switch banks ahead of the seatbacks to keep the aisle clear.
 const fascia=0x30353b
 box(ink,0,0,.321,1.039,.367,.642,1.368,.036)
 box(fascia,0,0,.643,1.039,.386,.043,1.351,.016)
 box(black,0,0,.664,1.039,.365,.014,1.271,.006)
 box(putty,0,0,2.092,1.011,.613,.142,1.512,.061)
 box(slate,0,0,2.057,1.005,.565,.091,1.423,.034)
 box(ink,0,0,2.015,1.018,.53,.023,1.299,.011)
 for(const s of [-1,1]){
   box(0x484e54,2,s*.182,.661,1.04,.005,.006,1.287)
   box(0x484e54,2,s*.267,2.016,1.018,.004,.004,1.282)
 }
 for(const ceiling of [false,true]){
   const y=ceiling?1.999:.675,dir=ceiling?-1:1
   for(let i=0;i<4;i++)for(let j=-1;j<=1;j++){
     const w=ceiling?.171:.118,x=j*w,d=.562+i*.305
     box(0x262b32,0,x,y,d,w-.003,.012,.3,.004)
     for(const a of [-1,1])for(const b of [-1,1])ball(0x949caa,2,x+a*w*.43,y+dir*.006,d+b*.136,.0026,.002,.0026)
     if(!ceiling&&j!==0&&i<2){
       box(black,0,x,.685,d,.106,.012,.276,.004)
       box(0x193340,9,x,.692,d-.05,.093,.004,.134)
       for(const a of [-1,1])box(0xa2b7bd,4,x+a*.045,.694,d-.05,.001,.001,.126)
       for(let m=0;m<4;m++)for(let n=0;n<6;n++)box(0x55585d,0,x+(n-2.5)*.015,.692,d+.044+.021*m,.011,.008,.014)
       continue
     }
     if(!ceiling&&j===0&&i>=2)continue
     for(let m=0;m<4;m++)for(let n=0;n<4;n++){
       const u=x+(n-1.5)*w*.218,v=d+(m-1.5)*.064
       if((n+i)%3===0){
         rod(black,0,[u,y,v],[u,y+dir*.012,v],.008)
         rod(nickel,2,[u,y+dir*.012,v],[u,y+dir*.026,v+.005],.003,.0025)
       }else if(i===1&&ceiling){
         rod(0x6e747a,0,[u,y,v],[u,y+dir*.017,v],.011)
         box(porcelain,4,u,y+dir*.018,v,.002,.001,.01)
       }else{
         box(black,0,u,y+dir*.011,v,.021,.012,.032)
         box(0x596168,0,u,y+dir*.017,v,.015,.008,.022)
         if((i*j+2*n+m)%4===1)box(i%2?0xe7be7e:0x8ddae8,4,u,y+dir*.022,v-.005,.012,.002,.004)
       }
       box(0xc9c7bc,4,u,y+dir*.007,v-.023,.011,.001,.002)
     }
   }
 }
 // Paired throttle quadrant with recessed tracks and detents.
 for(const s of [-1,1]){
   box(slate,0,.027*s,.701,1.285,.051,.055,.345,.014)
   box(black,0,.027*s,.727,1.285,.019,.008,.311,.004)
   for(let i=0;i<9;i++)box(0xd6d0bd,4,.046*s,.729,1.151+i*.033,.007,.001,.002)
   rod(nickel,2,[.027*s,.724,1.299],[.027*s,.813,1.339],.011)
   box(ink,0,.035*s,.822,1.339,.064,.037,.046,.011)
   box(nickel,2,.035*s,.841,1.339,.044,.003,.011)
   rod(black,0,[.026*s,.681,1.542],[.026*s,.697,1.542],.016)
   box(0xd1b080,4,.026*s,.698,1.546,.002,.002,.013)
 }
 zone(-1,3.34)

 // Club lounge and credenza. Dark, continuous grain with recessed pulls.
 function credenza(x,y,d,w,l,count){
   box(espresso,1,x,y*.477,d,w-.019,y*.934,l-.029,.021)
   const edge=x-w*.5
   box(putty,8,x,y-.029,d,w+.043,.063,l+.03,.016)
   box(brass,2,edge-.012,y-.068,d,.018,.009,l-.009)
   box(lamp,4,edge-.009,y-.078,d,.009,.008,l-.019)
   box(lamp,4,edge+.024,.098,d,.011,.009,l-.039)
   for(let i=0;i<count;i++){
     const len=l/count,z=d+len*(i-(count-1)/2)
     box(wood,1,edge,.407,z,.035,.533,len-.005,.008)
     box(wood,1,edge,y-.151,z,.035,.125,len-.005,.007)
     box(espresso,1,edge-.018,y-.147,z,.003,.042,.162)
     box(brass,2,edge-.024,y-.136,z,.015,.009,.172,.004)
     box(brass,2,edge-.017,.135,z,.002,.007,len-.013)
   }
 }
 function drink(x,y,d){
   rod(porcelain,0,[x,y,d],[x,y+.009,d],.067,.089,28)
   rod(brass,2,[x,y+.009,d],[x,y+.011,d],.089,.089,28)
   rod(porcelain,0,[x,y+.011,d],[x,y+.016,d],.09,.09,28)
   rod(porcelain,0,[x,y+.016,d],[x,y+.096,d],.033,.05,28)
   rod(espresso,1,[x,y+.096,d],[x,y+.0965,d],.044,.044,28)
   line(porcelain,0,[[x+.044,y+.086,d],[x+.073,y+.079,d],[x+.065,y+.056,d],[x+.039,y+.049,d]],.005,false,4)
 }
 function stems(x,y,d){
   // Fluted smoked bronze vase with separate leaves and orchid petals.
   rod(veneer,2,[x,y+.001,d],[x,y+.143,d],.066,.057,32)
   rod(brass,2,[x,y+.142,d],[x,y+.148,d],.058,.058,32)
   for(let b=0;b<3;b++){
     const sway=b===1?-.092:.024+b*.029,sg=b===2?1:-1
     function twig(t){return [x+sway*(1-cos(1.91*t)),y+.119+(.37-.054*b)*sin(1.62*t),d+sg*.101*t*t]}
     line(0x45532c,0,[0,.25,.5,.75,1].map(twig),.0026,false,3)
     for(let n=0;n<4;n++){
       const t=.554+n*.142,[X,Y,D]=twig(t)
       if(n===3){ball(0x99a066,0,X,Y,D,.009,.011,.009);continue}
       for(let k=0;k<5;k++){
         const a=k*2*pi/5+b+.4*n
         surface(k===2?0xffe7ce:porcelain,5,5,5,(u,v)=>{
           const h=(u-.5)*.042*(.1+.9*sin(v*2.69))
           return [X+sin(a)*.032*v+cos(a)*h,Y+cos(a)*.032*v-sin(a)*h,D+.009*sin(v*5)-h*h*16+.015*v*(k%2)]
         })
       }
       ball(0xc8913e,0,X,Y,D-.009,.008,.01,.007)
     }
   }
   for(let i=0;i<7;i++){
     const a=i*2.4
     surface(0x394633,0,5,12,(u,v)=>[x+.123*v*cos(a)+.04*(u-.5)*sin(a)*sin(pi*v),y+.148+.076*sin(3*v)+.061*(i%2)*v-.019*abs(u-.5),d+.124*v*sin(a)-.04*(u-.5)*cos(a)*sin(pi*v)])
   }
 }
 box(veneer,1,-.899,.228,5.351,.803,.355,3.79,.042)
 box(lamp,4,-.521,.094,5.351,.008,.012,3.719)
 box(brass,2,-.496,.274,5.351,.006,.008,3.77)
 for(let i=0;i<4;i++){
   const d=3.958+i*.93
   box(parchment,5,-.879,.459,d,.824,.213,.925,.073)
   box(ivory,5,-1.107,.843,d,.249,.681,.924,.096,0,0,.157)
   line(piping,5,[[-.574,d-.451],[-.49,d-.439],[-.467,d-.38],[-.466,d+.38],[-.49,d+.439],[-.574,d+.451]].map(([a,b])=>[a,.486,b]),.003,false,4)
 }
 for(const [i,d] of [4.079,4.494,6.391,6.802].entries())
    cushion(-.873,.77,d,.491,.464,.188,pi/2,(i%2?-.224:-.105),i%2?.175:-.146,[navy,cognac,0xad9479,navy][i],7,i+3,putty)
 credenza(1.023,.887,5.305,.568,3.751,6)
 stems(1.041,.891,6.358)
 box(veneer,1,.966,.907,4.741,.304,.034,.414,.013)
 box(brass,2,.966,.923,4.741,.305,.006,.406)
 box(ink,0,.966,.928,4.741,.295,.008,.393)
 drink(.966,.932,4.661)
 for(const s of [-1,1]){
   seat(s,7.962,1,false);seat(s,10.332,-1,false)
   box(wood,1,s*.957,.757,9.151,.701,.058,.837,.023)
   box(brass,2,s*.957,.744,9.151,.705,.008,.842,.004)
   box(espresso,1,s*1.112,.409,9.151,.089,.686,.377,.03)
   drink(s*.917,.787,9.07+s*.095)
 }
 jamb(11.22,1.069)
 zone(3.27,11.33)

 // Suite: upholstered head wall, paired lights, linen with gravity drape.
 box(wood,1,0,1.078,15.969,2.8,2.232,.149)
 box(espresso,1,-.232,1.144,15.854,1.742,1.55,.126,.059)
 for(let s of [-1,1]){
   const x=-.232+s*.897
   box(lamp,4,x,1.244,15.869,.025,1.39,.009)
   box(brass,2,x+s*.028,1.244,15.874,.009,1.399,.018)
 }
 box(lamp,4,-.232,1.94,15.847,1.764,.019,.035)
 for(let j=0;j<7;j++)box(j%2?0xdcc9af:0xe2d0b7,5,-.232,.668+j*.188,15.774,1.719,.185,.106,.039)
 for(const s of [-1,1]){
   const x=-.232+s*.691
   rod(brass,2,[x,1.48,15.754],[x,1.48,15.693],.055,.055,24)
   rod(espresso,2,[x,1.48,15.698],[x-s*.05,1.443,15.569],.012)
   rod(brass,2,[x-s*.05,1.477,15.565],[x-s*.05,1.45,15.561],.04,.04,24)
   rod(0xffebc6,4,[x-s*.05,1.449,15.561],[x-s*.05,1.372,15.549],.041,.057,24)
   rod(brass,2,[x-s*.05,1.373,15.549],[x-s*.05,1.368,15.549],.057,.057,24)
 }
 box(espresso,1,-.231,.237,14.62,1.598,.445,2.154,.061)
 box(lamp,4,-.231,.093,13.544,1.483,.009,.01)
 box(putty,5,-.231,.41,14.62,1.611,.289,2.139,.089)
 box(porcelain,5,-.231,.55,14.62,1.622,.241,2.146,.089)
 function sheet(a,b,cover){
   const u=2*a-1,r=abs(u)
   const drop=Math.max(0,(r-.77)/.23),end=Math.max(0,(.157-b)/.157)
   const x=.996*(u-.188*drop*drop*Math.sign(u))
   const depth=cover?13.744+b*.591+.023*sin(4*u):13.281+2.36*b+.21*end*end
   const pleat=sin(28*u+sin(4*depth))*.007+cos(41*u-3*depth)*.004+sin(7*u+depth*7)*.01
   const fall=.366*drop**1.6+(cover?0:.285)*end**1.7
   const surface=.727+.029*cos(3.6*u)+.011*sin(3*depth+u*3)+pleat*(.51+drop+end)
   return [-.231+x+.092*Math.sign(u)*drop+pleat*drop+(cover?.014*Math.sign(u)*drop:0),surface-fall+(cover?.023+.005*cos(u*18):0),depth]
 }
 surface(porcelain,11,86,52,(a,b)=>sheet(a,b,false))
 surface(0x9e7956,7,86,18,(a,b)=>sheet(a,b,true))
 for(const b of [.032,.067,.937,.97]){
   line(0xe2cfad,5,Array.from({length:65},(_,j)=>sheet(j/64,b,true)),.003,false)
 }
 for(let i=0;i<98;i++){
   const [x,y,d]=sheet(i/97,0,true)
   line(0xb49975,5,[[x,y,d],[x+.002,y-.008,d-.011],[x+.003*sin(i),y-.011,d-.027]],.0027)
 }
 for(const s of [-1,1]){
   const x=-.232+s*.377
   cushion(x,1.023,15.426,.787,.584,.234,s*.082,-.194,.045*s,navy,7,s+4,piping)
   cushion(x,.972,15.176,.764,.478,.257,s*.043,-.258,-s*.049,porcelain,11,1.23*s,ivory)
 }
 cushion(-.232,.922,14.943,.661,.309,.171,.014,-.177,.019,0xa77041,7,4.1,putty)
 credenza(1.106,.862,13.469,.383,3.919,6)
 stems(1.084,.866,14.519)
 for(const [n,y,c] of [[0,.889,navy],[1,.925,putty]]){
    box(c,5,1.074,y,13.292,.237,.033,.322,.005,.063+n*.105)
    box(ivory,0,1.078,y,13.292,.229,.027,.323,.002,.063+n*.105)
 }
 zone(11.3,16.2)
 return finalize()
}
