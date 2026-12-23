const inlineAssets=Object.fromEntries(["apron", "chair", "coffee", "cut", "deck", "flight", "jet", "land", "light", "long", "lounge", "sky", "suite", "super", "top", "wheels", "window"].map(name=>[name,'media/'+name+'.webp']));

'use strict';
// Stylised coastlines for an illustrative route globe. Coordinates are longitude, latitude.
window.createGlobe=function(canvas){
  const ctx=canvas.getContext('2d');
  const outlines=[
    '-17,15 -16,21 -11,28 -9,32 -5,36 4,37 11,37 11,34 20,31 22,33 30,31 33,31 34,26 37,20 43,12 51,12 49,6 42,-1 39,-5 40,-12 35,-20 32,-25 28,-33 19,-35 12,-17 13,-9 9,-2 10,4 3,6 -5,5 -10,6 -16,12',
    '49,-12 50,-17 47,-25 44,-25 43,-20 44,-16',
    '-9,36 -6,36 -1,37 3,42 8,44 12,42 16,38 17,40 12,45 15,45 21,38 24,37 23,41 28,42 31,46 36,45 41,42 37,41 27,40 26,37 31,36 35,36 35,31 43,13 48,14 53,16 59,21 57,25 55,26 51,24 49,29 48,30 52,27 58,25 65,25 68,24 70,20 72,21 73,16 77,8 80,10 80,15 86,20 90,22 92,21 96,16 98,16 99,8 104,1 103,6 100,13 106,10 110,15 107,21 114,22 121,28 122,31 119,36 123,37 121,40 125,40 127,35 130,36 130,42 137,45 141,53 135,55 142,59 150,59 162,62 156,51 161,55 164,61 171,64 180,67 180,72 168,70 162,69 151,72 142,73 130,71 124,74 113,74 105,78 94,76 86,74 81,71 73,73 71,69 67,70 64,67 59,69 51,68 44,67 43,64 37,66 32,67 27,71 20,70 14,67 7,62 5,59 8,57 12,60 12,56 18,56 21,60 24,65 26,63 24,60 29,59 24,58 21,55 14,54 9,55 8,53 3,51 1,50 -5,48 -2,46 -2,43 -9,43',
    '-6,50 1,51 2,53 -2,56 -2,58 -6,59 -7,56 -4,54 -5,51',
    '-10,51 -6,52 -6,55 -9,55 -11,53',
    '8,55 8,57 11,58 12,55','-23,64 -19,66 -14,66 -13,64 -19,63',
    '79,10 81,8 82,7 81,6 80,6',
    '130,32 134,35 139,36 140,40 142,41 142,37 140,35 135,34 132,32',
    '141,42 140,46 145,44 144,42',
    '96,5 103,1 106,-5 102,-4','106,-6 114,-7 115,-9 107,-7','109,1 117,7 119,3 116,-4 110,-3',
    '120,19 123,17 124,10 126,8 125,5 122,8','132,-2 142,-2 151,-6 150,-10 141,-9',
    '113,-22 115,-35 125,-33 132,-32 138,-35 146,-39 153,-28 149,-22 146,-18 142,-11 139,-17 137,-16 136,-12 132,-11 127,-15 123,-15 120,-19',
    '165,-46 173,-40 177,-37 178,-39 172,-44 168,-47',
    '-81,8 -78,8 -75,11 -70,12 -59,8 -51,4 -50,0 -43,-2 -35,-6 -39,-15 -41,-22 -47,-25 -53,-33 -58,-36 -62,-41 -67,-49 -64,-55 -69,-55 -74,-49 -72,-43 -73,-35 -70,-28 -70,-19 -75,-15 -81,-6 -79,0',
    '-168,66 -162,70 -147,71 -138,70 -128,70 -116,68 -106,70 -92,72 -83,68 -87,64 -94,61 -94,57 -85,54 -82,51 -78,55 -77,60 -72,62 -66,58 -61,56 -55,52 -61,49 -68,47 -60,46 -65,43 -71,42 -74,40 -76,35 -81,31 -80,25 -83,27 -84,30 -90,29 -94,29 -98,26 -97,21 -91,18 -87,22 -86,19 -88,16 -83,14 -82,10 -77,8 -81,7 -85,10 -90,14 -96,16 -105,20 -109,25 -114,30 -111,24 -116,28 -118,34 -123,38 -124,47 -128,51 -134,56 -140,59 -149,61 -154,58 -164,55 -159,59 -166,62',
    '-74,77 -68,72 -58,69 -53,63 -44,60 -39,65 -26,70 -18,76 -20,81 -44,84 -60,82',
    '-82,70 -78,73 -65,68 -64,63 -71,64','-85,22 -81,23 -75,20 -78,20','-74,19 -69,20 -69,18 -73,18'
  ];
  const texture=document.createElement('canvas');texture.width=720;texture.height=360;
  const mask=texture.getContext('2d',{willReadFrequently:true});
  for(const polygon of outlines){
    mask.beginPath();
    for(const vertex of polygon.split(' ')){
      const [x,y]=vertex.split(',').map(Number);
      mask.lineTo(360+x*2,180-y*2);
    }
    mask.fill();
  }
  const pixels=mask.getImageData(0,0,720,360).data,R=Math.PI/180;
  function vector(lat,lon){
    const cos=Math.cos(lat*R);
    return [cos*Math.sin(lon*R),Math.sin(lat*R),cos*Math.cos(lon*R)];
  }
  const dots=[];
  for(let lat=-57;lat<=84;lat+=.79){
    for(let lon=-179;lon<180;lon+=.79/Math.cos(lat*R)){
      const i=4*(Math.floor(180-lat*2)*720+Math.floor(360+lon*2));
      if(pixels[i+3]>100)dots.push(vector(lat,lon));
    }
  }
  let angle=41,pitch=20,target=50,tilt=27,arc=[],active=false,frame=0,last=0;
  let drag=null,vel=0,latVel=0,home=target,homeTilt=tilt,touchTime=0,routeStart=0,hover=0,lean=0;
  const cap=t=>Math.max(-76,Math.min(76,t))
  const turn=(x,y)=>x+((y-x)%360+540)%360-180
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  function draw(time){
    if(!active)return;
    frame=still.matches?0:requestAnimationFrame(draw);
    if(time-last<32&&!still.matches)return;
    const dt=Math.max(.01,Math.min(2.4,(time-last)*.03))
    last=time;
    if(!drag&&!still.matches){
      target+=vel*dt;tilt=cap(tilt+latVel*dt)
      vel*=.89**dt;latVel*=.89**dt
      if(touchTime&&time-touchTime>5700){reset();touchTime=0}
    }
    const w=canvas.clientWidth,s=Math.floor(w*Math.min(devicePixelRatio,1.6));
    if(!w)return;
    if(canvas.width!==s)canvas.width=canvas.height=s;
    ctx.setTransform(s/1000,0,0,s/1000,0,0);
    ctx.clearRect(0,0,1000,1000);
    const gain=drag||still.matches?1:1-.886**dt
    angle+=(target+hover-angle)*gain
    pitch+=(tilt+lean-pitch)*gain
    const spin=(angle+(still.matches||drag?0:Math.sin(time*.00036)*2.2))*R;
    const sa=Math.sin(spin),ca=Math.cos(spin),sb=Math.sin(pitch*R),cb=Math.cos(pitch*R);
    const r=422;
    function screen([x,y,z],height=1){
      const depth=x*sa+z*ca;
      return [500+r*height*(x*ca-z*sa),500-r*height*(y*cb-depth*sb),y*sb+depth*cb];
    }
    const grad=ctx.createRadialGradient(500,500,0,500,500,494);
    [[0,'#0d1016'],[.66,'#0d1119'],[.83,'#171c24'],[.853,'#a4acc0'],[.857,'#bac6d850'],[1,'#d0daef00']].forEach(([t,c])=>grad.addColorStop(t,c));
    ctx.fillStyle=grad;ctx.fillRect(0,0,1000,1000);
    ctx.strokeStyle='#b4c1d21c';ctx.lineWidth=.7;
    ctx.beginPath();
    function line(v,start){const [x,y,d]=screen(v);if(d>0&&!start)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
    for(let lat=-75;lat<=75;lat+=15)for(let lon=-180;lon<=180;lon+=3)line(vector(lat,lon),lon===-180);
    for(let lon=-180;lon<180;lon+=15)for(let lat=-90;lat<=90;lat+=3)line(vector(lat,lon),lat===-90);
    ctx.stroke();
    ctx.fillStyle='#ebefffd6';
    for(const p of dots){
      const [x,y,d]=screen(p);
      if(d<=0)continue;
      const a=1.05+1.3*d;ctx.fillRect(x-a/2,y-a/2,a,a);
    }
    ctx.lineWidth=.89;ctx.strokeStyle='#f7faff62'
    for(const [lat,lon] of [[51,-1],[40,-73],[1,103],[-33,151],[35,139],[25,55],[-26,28],[48,2],[13,100],[21,105],[34,118],[6,79],[-6,107],[24,39]]){
      const src=vector(19,73),end=vector(lat,lon)
      ctx.beginPath()
      for(let i=0;i<=56;i++){
        const t=i/56,v=src.map((x,j)=>x+(end[j]-x)*t)
        const [x,y,z]=screen(v,(1+.17*Math.sin(Math.PI*t))/Math.hypot(...v))
        if(z<0||i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
      }
      ctx.stroke()
    }

    const projected=arc.map(({v,h})=>screen(v,h));
    ctx.lineWidth=3.4;ctx.strokeStyle='#ff454d';ctx.shadowBlur=14;ctx.shadowColor='#e92c49';
    ctx.beginPath();
    const reveal=still.matches?1:Math.min(1,(time-routeStart)/1120)
    projected.forEach(([x,y,z],i)=>{if(i>100*(1-(1-reveal)**3))return;if(!i||z<0||projected[i-1][2]<0)ctx.moveTo(x,y);else ctx.lineTo(x,y)})
    ctx.stroke();
    function point([x,y,d],radius,fill){if(d<0)return;ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill()}
    const t=still.matches?.52:Math.max(0,(time-routeStart)*.00027)%1;
    for(const p of [projected[0],projected.at(-1)]){
      point(p,18,'#ff42523b');point(p,9,'#fff');point(p,6,'#f62e41');
    }
    point(projected[Math.round(t*(projected.length-1))],5,'white');
    ctx.shadowBlur=0;
  }
  const restart=()=>{cancelAnimationFrame(frame);if(active)frame=requestAnimationFrame(draw)};
  new IntersectionObserver(entries=>{active=entries[0].isIntersecting;restart()}).observe(canvas);
  addEventListener('resize',restart);
  still.addEventListener('change',restart);
  function reset(){
    vel=latVel=hover=lean=0
    target=turn(angle,home);tilt=homeTilt
    if(still.matches)restart()
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp}
    target=angle;tilt=pitch;vel=latVel=hover=lean=0
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    const rect=canvas.getBoundingClientRect()
    if(!drag){
      if(e.pointerType==='mouse'&&!still.matches){
        hover=8*((e.clientX-rect.left)/rect.width-.5)
        lean=6*((e.clientY-rect.top)/rect.height-.5)
      }
      return
    }
    if(e.pointerId!==drag.id)return
    const dx=(drag.x-e.clientX)*164/rect.width,dy=(e.clientY-drag.y)*139/rect.height
    const rate=33/Math.max(12,e.timeStamp-drag.time)
    target+=dx;tilt=cap(tilt+dy)
    vel=Math.max(-4,Math.min(4,dx*rate));latVel=Math.max(-3,Math.min(3,dy*rate))
    drag.x=e.clientX;drag.y=e.clientY;drag.time=e.timeStamp
    touchTime=performance.now()
    if(still.matches)restart()
  })
  canvas.addEventListener('lostpointercapture',e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(e.timeStamp-drag.time>85)vel=latVel=0
    drag=null;touchTime=performance.now()
  })
  canvas.addEventListener('pointerleave',()=>{hover=lean=0})
  canvas.addEventListener('dblclick',reset)
  canvas.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key==='Home'){e.preventDefault();reset();return}
    const move={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowDown:[0,-9],ArrowUp:[0,9]}[e.key]
    if(!move)return
    e.preventDefault();vel=latVel=0;target+=move[0];tilt=cap(tilt+move[1]);touchTime=performance.now()
    if(still.matches)restart()
  })
  return {set(a,b){
    home=(a[1]+turn(a[1],b[1]))/2-4;homeTilt=(a[0]+b[0])/2-5
    reset();touchTime=0;routeStart=performance.now()
    const p=vector(...a),q=vector(...b);
    arc=Array.from({length:101},(_,i)=>{
      const t=i/100,v=p.map((x,n)=>x+(q[n]-x)*t);
      return {v,h:(1+.1*Math.sin(t*Math.PI))/Math.hypot(...v)};
    });
    restart();
  }};
};

'use strict';
const $ = (selector, el=document) => el.querySelector(selector);
const $$ = (selector, el=document) => [...el.querySelectorAll(selector)];
const icon = id => '<svg aria-hidden="true" class="ic"><use href="#'+id+'"/></svg>';
const clamp = v => Math.min(1,Math.max(0,v));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const jets = [
  {name:'Altura 650',type:'Long range',img:'long',pax:14,range:13200,speed:905,rate:690000},
  {name:'Altura 350',type:'Super midsize',img:'super',pax:9,range:5900,speed:850,rate:480000},
  {name:'Altura 300',type:'Light jet',img:'light',pax:6,range:3500,speed:780,rate:285000}
];
const airports = {
 BOM:['Mumbai','Chhatrapati Shivaji Maharaj International',19.09,72.87],
 DXB:['Dubai','Dubai International',25.25,55.36],
 DEL:['Delhi','Indira Gandhi International',28.56,77.1],
 GOX:['Goa','Manohar International',15.74,73.86],
 BLR:['Bengaluru','Kempegowda International',13.2,77.71],
 CCU:['Kolkata','Netaji Subhas Chandra Bose International',22.65,88.45],
 MAA:['Chennai','Chennai International',12.99,80.17],
 HYD:['Hyderabad','Rajiv Gandhi International',17.23,78.43],
 AMD:['Ahmedabad','Sardar Vallabhbhai Patel International',23.07,72.63],
 PNQ:['Pune','Pune International',18.58,73.92],
 COK:['Kochi','Cochin International',10.15,76.4],
 JAI:['Jaipur','Jaipur International',26.82,75.81],
 UDR:['Udaipur','Maharana Pratap',24.62,73.9],
 IXC:['Chandigarh','Shaheed Bhagat Singh International',30.68,76.79],
 VNS:['Varanasi','Lal Bahadur Shastri International',25.45,82.86],
 GOI:['Goa','Dabolim',15.38,73.83],
 AUH:['Abu Dhabi','Zayed International',24.43,54.64],
 DOH:['Doha','Hamad International',25.27,51.61],
 RUH:['Riyadh','King Khalid International',24.96,46.7],
 MLE:['Malé','Velana International, Maldives',4.19,73.53],
 SIN:['Singapore','Changi',1.36,103.99],
 BKK:['Bangkok','Suvarnabhumi',13.69,100.75],
 HKT:['Phuket','Phuket International',8.11,98.32],
 DPS:['Bali','Ngurah Rai International',-8.75,115.17],
 HND:['Tokyo','Haneda',35.55,139.78],
 HKG:['Hong Kong','Hong Kong International',22.31,113.91],
 SYD:['Sydney','Kingsford Smith',-33.94,151.18],
 LTN:['London','Luton',51.87,-.37],
 LHR:['London','Heathrow',51.47,-.46],
 FAB:['London','Farnborough',51.28,-.78],
 LBG:['Paris','Le Bourget',48.97,2.44],
 CDG:['Paris','Charles de Gaulle',49.01,2.55],
 GVA:['Geneva','Geneva Airport',46.23,6.1],
 ZRH:['Zurich','Zurich Airport',47.45,8.55],
 NCE:['Nice','Côte d’Azur',43.66,7.21],
 FCO:['Rome','Leonardo da Vinci International',41.8,12.25],
 MXP:['Milan','Malpensa',45.63,8.72],
 BCN:['Barcelona','El Prat',41.29,2.08],
 IST:['Istanbul','Istanbul Airport',41.27,28.74],
 ATH:['Athens','Athens International',37.94,23.94],
 CPT:['Cape Town','Cape Town International',-33.96,18.59],
 JNB:['Johannesburg','O.R. Tambo International',-26.14,28.25],
 NBO:['Nairobi','Jomo Kenyatta International',-1.32,36.93],
 TEB:['New York','Teterboro',40.85,-74.06],
 JFK:['New York','John F. Kennedy International',40.64,-73.78],
 VNY:['Los Angeles','Van Nuys',34.21,-118.49],
 LAX:['Los Angeles','Los Angeles International',33.94,-118.41],
 MIA:['Miami','Miami International',25.8,-80.29],
 LAS:['Las Vegas','Harry Reid International',36.08,-115.15],
 SFO:['San Francisco','San Francisco International',37.62,-122.38],
 YYZ:['Toronto','Pearson International',43.68,-79.63],
 YUL:['Montréal','Trudeau International',45.47,-73.74]
};
const city = key => airports[key][0];
const routes = [['BOM','DXB'],['DEL','LTN'],['BLR','MLE'],['DXB','SIN'],['LBG','TEB']];
const rad=Math.PI/180;
function distance(a,b){
  const [,,lat,lng]=airports[a], [,,lat2,lng2]=airports[b];
  const h = Math.sin((lat-lat2)*rad/2)**2+Math.cos(lat*rad)*Math.cos(lat2*rad)*Math.sin((lng-lng2)*rad/2)**2;
  return Math.round(12742*Math.asin(Math.sqrt(h)));
}
const indian = n => n.toLocaleString('en-IN');
const money = n => '₹'+indian(n);
const minutes=(km,jet)=>Math.ceil((km/jet.speed*60+24)/5)*5;
const duration=(km,jet)=>Math.floor(minutes(km,jet)/60)+'h '+String(minutes(km,jet)%60).padStart(2,'0')+'m';
const cost=(km,jet)=>Math.round(Math.max(1,minutes(km,jet)/60)*jet.rate/1000)*1000;
const state={origin:'BOM',destination:'DXB',date:null,returnDate:null,pax:2,jet:null};
const dateLabel = (d,year=false)=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',...(year?{year:'numeric'}:{})});
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const travelers=()=>state.pax+(state.pax===1?' passenger':' passengers');
const pair=(a,b)=>'<div><strong>'+a+'</strong><small>'+city(a)+'</small></div><span class="flight-line">'+icon('plane')+'</span><div><strong>'+b+'</strong><small>'+city(b)+'</small></div>';


const header=$("#header");
const menu=$('.mobile-menu');
function toggleMenu(open){
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  menu.innerHTML=(open?'Close':'Menu')+icon(open?'x':'menu');
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
document.addEventListener('focusin',e=>{if(header.classList.contains('open')&&!header.contains(e.target))toggleMenu(false)});
$('#hero-seats').textContent=jets[0].pax+' guests';
$('#hero-range').textContent=indian(jets[0].range)+' km';

document.addEventListener('click',e=>{if(header.classList.contains('open')&&!e.composedPath().includes(menu))toggleMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggleMenu(false);menu.focus()}});
function tabs(el,index){
  $$('button',el).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
}
// A quiet, locally synthesized ambient score. It starts only on request.
let audioCtx,mix,playing=false;
function toggleSound(){
  if(!audioCtx){
    audioCtx=new AudioContext();
    mix=audioCtx.createGain();mix.gain.value=0;mix.connect(audioCtx.destination);
    const low=audioCtx.createBiquadFilter();low.type='lowpass';low.frequency.value=440;low.connect(mix);window.alturaWind=low;
    const noise=audioCtx.createBuffer(1,audioCtx.sampleRate*5,audioCtx.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*.32-.16;
    const wind=audioCtx.createBufferSource();wind.buffer=noise;wind.loop=true;wind.connect(low);wind.start();
    [73.42,110,146.83,220.1,277.18,329.63,440,554.37].forEach((freq,i)=>{
      const voice=audioCtx.createOscillator(),volume=audioCtx.createGain(),lfo=audioCtx.createOscillator(),depth=audioCtx.createGain();
      voice.frequency.value=freq;volume.gain.value=.028/(1+i*.5);
      depth.gain.value=volume.gain.value*.9;lfo.frequency.value=.045+i*.018;
      lfo.connect(depth);depth.connect(volume.gain);voice.connect(volume);volume.connect(mix);lfo.start();voice.start();
    });
  }
  playing=!playing;
  if(playing)audioCtx.resume();
  mix.gain.setTargetAtTime(playing?.84:0,audioCtx.currentTime,playing?.65:.13);
  for(const btn of $$('.sound')){
    btn.setAttribute('aria-pressed',String(playing))
    btn.title='Turn sound '+(playing?'off':'on')
    btn.setAttribute('aria-label',btn.title)
  }
}
$$('.sound').forEach(btn=>btn.onclick=toggleSound)
document.addEventListener('visibilitychange',()=>{if(audioCtx&&playing)document.hidden?audioCtx.suspend():audioCtx.resume()});
const dialog=$('#booking'),panel=$('#panel');
const airportLabel=key=>city(key)+' <small>'+key+'</small>';
function updateForm(){
  updateEnquiryTrip();
  for(const key of ['origin','destination'])$('#'+key).innerHTML=airportLabel(state[key]);
  $('#date').textContent=state.date?dateLabel(state.date)+ (state.returnDate?' – '+dateLabel(state.returnDate):''):'Select date';
  $('#pax').innerHTML=state.pax+(state.pax===1?' Guest':' Guests');
}
updateForm();
function openSheet(step,title,markup){
  $('#step').textContent=step;
  $('#dialog-title').textContent=title;
  panel.innerHTML=markup;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('#dialog-title').focus({preventScroll:true});
}
const action=(label,back='')=>'<div class="action-row">'+(back?'<button class="back">'+back+'</button>':'')+'<button class="cta" id="next">'+label+'</button></div>';
function bindNext(next,back){
  $('#next').onclick=next;
  if($('.back',panel))$('.back',panel).onclick=back;
}
function finishPicker(done){
  updateForm();
  if(done)done();else dialog.close();
}
$('.close',dialog).onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function airportPicker(key,done){
  const other=key==='origin'?'destination':'origin';
  openSheet('Flight planner',key==='origin'?'Flying from':'Flying to','<input id="query" placeholder="City, airport or IATA code" autocomplete="off" aria-label="Search airports"><div class="list"></div>');
  const query=$('#query'),list=$('.list');
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function results(){
    const q=normalize(query.value.trim());
    const codes=Object.keys(airports).filter(code=>normalize(code+' '+airports[code].slice(0,2).join(' ')).includes(q));
    list.innerHTML=codes.map(code=>'<button class="list-item '+(code===state[key]?'selected':'')+'" data-code="'+code+'" '+(code===state[other]?'disabled':'')+'><div><strong>'+city(code)+'</strong><small>'+airports[code][1]+'</small></div><b>'+code+'</b></button>').join('')||'<p class="note">No matching airport in the sample network. Try another city or airport code.</p>';
    list.scrollTop=0;
    $$('button',list).forEach(b=>b.onclick=()=>{state[key]=b.dataset.code;finishPicker(done)});
  }
  query.oninput=results;query.onkeydown=e=>{if(e.key==='Enter')$('button:enabled',list)?.click()};
  results();query.focus();
}
function datePicker(done){
  const first=today(),last=new Date(first);last.setDate(last.getDate()+365);
  let out=state.date>=first?state.date:null,ret=out?state.returnDate:null,round=!!ret;
  let view=new Date((out||first).getFullYear(),(out||first).getMonth(),1);
  openSheet('Flight planner','Travel dates','<div class="tabbar"><button>One way</button><button>Round trip</button></div><div class="month"></div><div class="calendar"></div><p class="note" id="dates-text" aria-live="polite"></p>'+action('Apply dates'));
  function draw(){
    tabs($('.tabbar'),+round);
    const year=view.getFullYear(),m=view.getMonth(),days=new Date(year,m+1,0).getDate();
    $('.month').innerHTML='<button class="round" aria-label="Previous month" '+(view<=first?'disabled':'')+'>'+icon('down')+'</button><strong>'+view.toLocaleDateString('en-GB',{month:'long',year:'numeric'})+'</strong><button class="round" aria-label="Next month" '+(new Date(year,m+1,1)>last?'disabled':'')+'>'+icon('down')+'</button>';
    $$('.month button').forEach((b,i)=>b.onclick=()=>{view.setMonth(m+(i?1:-1));draw()});
    const cal=$('.calendar');
    cal.innerHTML=['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>'<small>'+d+'</small>').join('')+'<span></span>'.repeat((view.getDay()+6)%7);
    for(let n=1;n<=days;n++){
      const d=new Date(year,m,n),b=document.createElement('button');
      b.textContent=n;b.disabled=d<first||d>last;
      const chosen=+d===+out||+d===+ret;
      b.className='day'+(chosen?' chosen':ret&&d>out&&d<ret?' between':'');
      b.setAttribute('aria-label',dateLabel(d,true));b.setAttribute('aria-pressed',chosen);
      b.onclick=()=>{
        if(round&&out&&!ret&&d>=out)ret=d;
        else {out=d;ret=null}
        const restoreFocus=document.activeElement===b;
        draw();
        if(restoreFocus) { const dayButtons=[...cal.querySelectorAll('.day')]; dayButtons[n-1]?.focus({preventScroll:true}); }
      };
      cal.append(b);
    }
    $('#dates-text').textContent=out?'Depart '+dateLabel(out,true)+(round?ret?' / Return '+dateLabel(ret,true):' / Choose a return date':''):'Choose a departure date';
    $('#next').disabled=!out||(round&&!ret);
  }
  $$('.tabbar button').forEach((b,i)=>b.onclick=()=>{round=!!i;if(!round)ret=null;draw()});
  draw();
  bindNext(()=>{state.date=out;state.returnDate=ret;finishPicker(done)});
}
function passengerPicker(done){
  let n=state.pax;
  openSheet('Flight planner','Passengers','<div class="counter"><div>Guests<small>Up to 14 per jet</small></div><div class="adjust"><button class="round" aria-label="Remove a passenger">'+icon('minus')+'</button><b aria-live="polite"></b><button class="round" aria-label="Add a passenger">'+icon('plus')+'</button></div></div>'+action('Apply'));
  const [minus,plus]=$$('.counter button');
  function render(){$('.counter b').textContent=n;minus.disabled=n<=1;plus.disabled=n>=14}
  minus.onclick=()=>{n--;render()};plus.onclick=()=>{n++;render()};render();
  bindNext(()=>{state.pax=n;finishPicker(done)});
}
function pick(k,done){
  if(k==='date')datePicker(done);
  else if(k==='pax')passengerPicker(done);
  else airportPicker(k,done);
}
function review(message=''){
  const name=state.jet===null?'Plan your flight':jets[state.jet].name;
  const fields=$$('#planner .field').map(b=>b.outerHTML.replace(/ id="[^"]*"/g,'')).join('');
  openSheet('Private charter',name,'<div class="review">'+fields+'</div>'+(message?'<p class="feedback">'+message+'</p>':'')+action('Search flights')+'<p class="note">Preview sample aircraft and estimated charter prices.</p>');
  $$('[data-pick]',panel).forEach(b=>b.onclick=()=>pick(b.dataset.pick,()=>review()));
  bindNext(search);
}
function search(){
  if(!state.date||state.date<today()){datePicker(search);return}
  if(state.origin===state.destination){review('Choose two different airports.');return}
  const km=distance(state.origin,state.destination);
  const options=jets.filter(j=>j.pax>=state.pax&&j.range>=km).reverse();
  if(!options.length){const routeFits=jets.some(j=>j.range>=km);review(routeFits?'No sample aircraft fits both your group size and route. Try fewer passengers or a shorter route.':'This route exceeds our sample fleet’s nonstop range. Choose airports closer together.');return}
  const preferred=jets[state.jet];
  if(preferred&&options.includes(preferred))options.sort((a,b)=>Number(b===preferred)-Number(a===preferred));
  const total=j=>cost(km,j)*(state.returnDate?2:1);
  const brief='<div class="brief"><div>'+state.origin+' to '+state.destination+' / '+travelers()+'<br>'+dateLabel(state.date,true)+(state.returnDate?' – '+dateLabel(state.returnDate,true):'')+'</div><button class="edit">Edit trip</button></div>';
  const warning=preferred&&!options.includes(preferred)?'<p class="feedback">'+preferred.name+' cannot accommodate this trip. Choose one of these alternatives.</p>':'';
  const choices=options.map(j=>'<button class="jet-choice '+(preferred===j?'active':'')+'"><img src="'+inlineAssets[j.img]+'" alt=""><div><strong>'+j.name+'</strong><small>'+j.type+' / '+j.pax+' seats / '+duration(km,j)+'</small><b>'+money(total(j))+'</b></div></button>').join('');
  openSheet('Sample charter quotes','Select a jet',brief+warning+choices+'<p class="note">Estimated '+(state.returnDate?'round-trip':'one-way')+' prices for the whole jet. Flight times are per leg.</p>');
  $('.edit').onclick=()=>review();
  $$('.jet-choice').forEach((b,i)=>b.onclick=()=>itinerary(options[i],km,total(options[i])));
}
function itinerary(j,km,amount,finished=false){
  state.jet=jets.indexOf(j);updateEnquiryTrip();
  const rows=[['Aircraft',j.name],['Passengers',state.pax],['Departure',dateLabel(state.date,true)]];
  if(state.returnDate)rows.push(['Return',dateLabel(state.returnDate,true)]);
  rows.push(['Flight time per leg',duration(km,j)]);
  const markup='<div class="schedule"><div class="scenic-route">'+pair(state.origin,state.destination)+'</div>'+rows.map(([key,value])=>'<p><span>'+key+'</span><b>'+value+'</b></p>').join('')+'</div><div class="total"><span>Estimated total</span><b>'+money(amount)+'</b></div><p class="note">'+(finished?'Your sample itinerary is ready to download. No flight has been reserved or charged.':'This is a demo. Creating an itinerary will not make a real booking or send a request.')+'</p>';
  openSheet(finished?'Altura / Trip preview':'Charter summary',finished?'Itinerary ready':'Review your trip',markup+action(finished?'Download itinerary':'Create itinerary',finished?'Done':'Change jet'));
  if(!finished)bindNext(()=>itinerary(j,km,amount,true),search);
  else bindNext(()=>{
    const trip=state.origin+' to '+state.destination;
    const lines=['ALTURA  /  PRIVATE CHARTER','Sample itinerary — no reservation or payment', '',city(state.origin)+' ('+state.origin+') to '+city(state.destination)+' ('+state.destination+')',...rows.map(([k,v])=>k+' — '+v),'Estimated total — '+money(amount)];
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
    a.download='Altura-'+trip.replaceAll(' ','-')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
  },()=>dialog.close());
}
$$('#planner [data-pick]').forEach(b=>b.onclick=()=>pick(b.dataset.pick));
$('.swap').onclick=()=>{[state.origin,state.destination]=[state.destination,state.origin];updateForm()};
$('#find').onclick=()=>{state.jet=null;updateEnquiryTrip();search()};
$$('[data-book]').forEach(b=>b.onclick=()=>{state.jet=null;updateEnquiryTrip();review()});

function ticker(){
  const now=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'
  $$('.local time').forEach(el=>el.textContent=now)
}
ticker();setInterval(ticker,10000)
function fly(a,b,i=null){
  state.origin=a;state.destination=b;state.jet=i;updateForm();review()
}
let route=0
const globe=window.createGlobe?.($('#world'))
function showRoute(i){
  route=i
  const [a,b]=routes[i],km=distance(a,b),jet=jets.filter(j=>j.range>=km).at(-1)
  tabs($('.cities'),i)
  $('#pair').innerHTML=pair(a,b)
  $('#flight-info').innerHTML=[['Distance',indian(km)+' km'],['Flight time',duration(km,jet)],['Sample fare from',money(cost(km,jet))]].map(([l,v])=>'<p><span>'+l+'</span><b>'+v+'</b></p>').join('')
  globe?.set(airports[a].slice(2),airports[b].slice(2))
  $('.flaps').textContent=city(b)
}
routes.forEach(([a,b],i)=>{
  const btn=document.createElement('button')
  btn.innerHTML=city(a)+icon('plane')+city(b);btn.setAttribute('aria-label',city(a)+' to '+city(b))
  btn.onclick=()=>{showRoute(i);manualRoute=true};$('.cities').append(btn)
})
let manualRoute=false
showRoute(0)
const routeView=$('#routes')
let lastRouteIndex=0
function cycleRoutes(){
  if(reduceMotion.matches||manualRoute||innerWidth<950||innerHeight<680)return
  const local=-routeView.getBoundingClientRect().top/(routeView.offsetHeight-innerHeight)
  if(local<0||local>1)return
  const index=Math.min(routes.length-1,Math.floor(local*routes.length))
  if(index!==lastRouteIndex){lastRouteIndex=index;showRoute(index)}
}
addEventListener('scroll',cycleRoutes,{passive:true})
$('#book-route').onclick=()=>fly(...routes[route])
jets.forEach((j,i)=>{
  const card=document.createElement('article');card.className='fleet-entry'
  card.innerHTML='<div class="jet-name"><h3>'+j.name+'</h3><span>'+j.type+'</span></div><img loading="lazy" src="'+inlineAssets[j.img]+'" alt="'+j.name+' side profile"><div class="jet-properties">'+[['Passengers','Up to '+j.pax],['Nonstop range',indian(j.range)+' km'],['Cruise speed',j.speed+' km/h'],['Sample hourly rate',money(j.rate)]].map(([k,v])=>'<p>'+k+'<b>'+v+'</b></p>').join('')+'</div><button class="cta">Charter this jet</button>'
  $('button',card).onclick=()=>fly(state.origin,state.destination,i)
  $('#cards').append(card)
})
for(const code of ['GOX','DEL','DXB','MLE','BKK','SIN','HND','CDG','LTN']){
  const km=distance('BOM',code),jet=jets.filter(j=>j.range>=km).at(-1)
  const row=document.createElement('button');row.className='row'
  row.setAttribute('aria-label','Plan Mumbai to '+city(code)+', from '+money(cost(km,jet)))
  row.innerHTML='<span class="board-city"></span><span>'+code+'</span><span>'+duration(km,jet)+'</span><span>'+money(cost(km,jet))+'</span><span class="plan-row">Plan flight</span>'
  row.onclick=()=>fly('BOM',code)
  const target=$('.board-city',row)
  target.textContent=city(code)
  $('#board-list').append(row)
}
const photos=[['lounge','The main lounge'],['coffee','Breakfast above the clouds'],['suite','The private suite'],['chair','Leather and cashmere'],['deck','The flight deck'],['window','The view at cruise']]
let picture=0
const light=$('#lightbox')
function gallery(i){
  picture=(i+photos.length)%photos.length
  const [file,name]=photos[picture]
  $('img',light).src=''+inlineAssets[file]+'';$('img',light).alt=name
  $('p',light).textContent=name
  if(!light.open)light.showModal()
}
photos.forEach(([file,name],i)=>{
  const fig=document.createElement('figure')
  fig.innerHTML='<button aria-label="Enlarge '+name+'"><img loading="lazy" alt="'+name+'" src="'+inlineAssets[file]+'"></button><figcaption>'+name+'</figcaption>'
  $('button',fig).onclick=()=>gallery(i);$('.track').append(fig)
})
$('.close',light).onclick=()=>light.close()
$$('#lightbox div button').forEach((b,i)=>b.onclick=()=>gallery(picture+2*i-1))
light.onkeydown=e=>{if(e.key==='ArrowLeft')gallery(picture-1);if(e.key==='ArrowRight')gallery(picture+1)}
const rooms=[['Private suite','A full bed and a door you can close for an overnight flight.'],['Club seats','Four leather seats face each other across two tables.'],['Lounge','A long sofa, two armchairs and space to put your feet up.'],['Forward cabin','Meet around the table or work by the window.'],['Galley','Space for your crew to prepare drinks and meals.']]
function selectRoom(i){
  tabs($('#pins'),i)
  $('#room-note').innerHTML='<strong>'+rooms[i][0]+'</strong>'+rooms[i][1]
  $('#board').onclick=()=>gallery([2,3,0,0,1][i])
}
rooms.forEach(([name],i)=>{
  const b=document.createElement('button')
  b.innerHTML='+<span>'+name+'</span>';b.setAttribute('aria-label',name);b.onclick=()=>selectRoom(i)
  $('#pins').append(b)
})
selectRoom(2)
window.Altura={showRoute, sound(p){
  if(!playing)return
  const filter=window.alturaWind
  if(filter)filter.frequency.setTargetAtTime(150+660*Math.abs(p-.4)+710*Math.exp(-240*(p-.63)**2),audioCtx.currentTime,.14)
}}

// The demo creates plain text locally. Enquiry values never enter a URL.
const enquiryForm=$('#enquiry'),enquiryMessage=$('#enquiry-message')
function currentTrip(){
  const {origin,destination,date,returnDate,jet}=state
  const route=city(origin)+' ('+origin+') to '+city(destination)+' ('+destination+')'
  return [route,travelers(),date&&dateLabel(date,true),returnDate&&'Return '+dateLabel(returnDate,true),jets[jet]?.name].filter(Boolean).join('  /  ')
}
function updateEnquiryTrip(){
  $('#trip-summary').textContent=currentTrip()
}
enquiryMessage.oninput=()=>enquiryMessage.setCustomValidity('')
enquiryForm.onsubmit=e=>{
  e.preventDefault()
  const message=enquiryMessage.value.trim()
  if(!message){
    enquiryMessage.setCustomValidity('Add a message to preview your enquiry.')
    enquiryMessage.reportValidity()
    return
  }
  const name=$('#enquiry-name').value.trim(),email=$('#enquiry-email').value.trim()
  const draft=['Altura charter enquiry',name,email,$('#include-trip').checked?currentTrip():''].filter(Boolean).join('\n')+'\n\n'+message
  openSheet('Contact us  /  Demo','Your enquiry','<textarea class="draft" readonly rows="9" aria-label="Enquiry text"></textarea><p class="draft-status" role="status">Nothing has been sent. Copy this text to use in your own message.</p>'+action('Copy enquiry','Edit'))
  const area=$('.draft',panel),status=$('.draft-status',panel)
  area.value=draft
  bindNext(async()=>{
    try{
      await navigator.clipboard.writeText(draft)
      status.textContent='Enquiry copied to your clipboard. Nothing was sent.'
    }catch{
      area.focus();area.select();area.setSelectionRange(0,draft.length)
      status.textContent='Text selected. Choose Copy on your device to copy the enquiry.'
    }
  },()=>{dialog.close();enquiryMessage.focus({preventScroll:true})})
}
$$('[data-info]').forEach(button=>{
  button.onclick=()=>openSheet('Altura  /  Demo',button.textContent,document.getElementById(button.dataset.info).innerHTML)
})



/* Studio refinement: accessibility and visibility management. */
const studioStory=document.querySelector('.story');
if('IntersectionObserver' in window){
 const studioObserver=new IntersectionObserver(entries=>{
   for(const entry of entries)studioStory.classList.toggle('scene-hidden',!entry.isIntersecting);
 });
 studioObserver.observe(studioStory);
}
document.addEventListener('visibilitychange',()=>{
 document.documentElement.classList.toggle('page-hidden',document.hidden);
});
document.querySelector('.skip-link').addEventListener('click',()=>{
 requestAnimationFrame(()=>document.getElementById('plan-heading').focus({preventScroll:true}));
});
