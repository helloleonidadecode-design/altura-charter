(()=>{function fr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function _m(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ii={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},fo={duration:.5,overwrite:!1,delay:0},Mf,Mn,Ne,Si=1e8,Re=1/Si,hf=Math.PI*2,Cx=hf/4,Rx=0,xm=Math.sqrt,Px=Math.cos,Ix=Math.sin,on=function(t){return typeof t=="string"},Ye=function(t){return typeof t=="function"},pr=function(t){return typeof t=="number"},hc=function(t){return typeof t>"u"},$i=function(t){return typeof t=="object"},ni=function(t){return t!==!1},Sf=function(){return typeof window<"u"},ec=function(t){return Ye(t)||on(t)},vm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},An=Array.isArray,uf=/(?:-?\.?\d|\.)+/gi,bf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,bs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,nf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Tf=/[+-]=-?[.\d]+/,ym=/[^,'"\[\]\s]+/gi,Dx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ke,Zi,ff,wf,ci={},sc={},Mm,Sm=function(t){return(sc=po(t,ci))&&Cn},uc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ba=function(t,e){return!e&&console.warn(t)},bm=function(t,e){return t&&(ci[t]=e)&&sc&&(sc[t]=e)||ci},Ta=function(){return 0},Lx={suppressEvents:!0,isStart:!0,kill:!1},nc={suppressEvents:!0,kill:!1},Ux={suppressEvents:!0},Ef={},Vr=[],df={},Tm,ti={},rf={},hm=30,ic=[],Af="",Cf=function(t){var e=t[0],n,i;if($i(e)||Ye(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=ic.length;i--&&!ic[i].targetTest(e););n=ic[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Df(t[i],n)))||t.splice(i,1);return t},Gr=function(t){return t._gsap||Cf(bi(t))[0]._gsap},Rf=function(t,e,n){return(n=t[e])&&Ye(n)?t[e]():hc(n)&&t.getAttribute&&t.getAttribute(e)||n},kn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ze=function(t){return Math.round(t*1e5)/1e5||0},tn=function(t){return Math.round(t*1e7)/1e7||0},Ts=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Nx=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},oc=function(){var t=Vr.length,e=Vr.slice(0),n,i;for(df={},Vr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Pf=function(t){return!!(t._initted||t._startAt||t.add)},wm=function(t,e,n,i){Vr.length&&!Mn&&oc(),t.render(e,n,i||!!(Mn&&e<0&&Pf(t))),Vr.length&&!Mn&&oc()},Em=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(ym).length<2?e:on(t)?t.trim():t},Am=function(t){return t},hi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Fx=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},po=function(t,e){for(var n in e)t[n]=e[n];return t},um=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=$i(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},ac=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ya=function(t){var e=t.parent||ke,n=t.keyframes?Fx(An(t.keyframes)):hi;if(ni(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Ox=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Cm=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},fc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Hr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ys=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Bx=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},pf=function(t,e,n,i){return t._startAt&&(Mn?t._startAt.revert(nc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},zx=function r(t){return!t||t._ts&&r(t.parent)},fm=function(t){return t._repeat?mo(t._tTime,t=t.duration()+t._rDelay)*t:0},mo=function(t,e){var n=Math.floor(t=tn(t/e));return t&&n===t?n-1:n},lc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},dc=function(t){return t._end=tn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Re)||0))},pc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=tn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),dc(t),n._dirty||ys(n,t)),t},Rm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=lc(t.rawTime(),e),(!e._dur||Aa(0,e.totalDuration(),n)-e._tTime>Re)&&e.render(n,!0)),ys(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Re}},Ji=function(t,e,n,i){return e.parent&&Hr(e),e._start=tn((pr(n)?n:n||t!==ke?Mi(t,n,e):t._time)+e._delay),e._end=tn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Cm(t,e,"_first","_last",t._sort?"_start":0),mf(e)||(t._recent=e),i||Rm(t,e),t._ts<0&&pc(t,t._tTime),t},Pm=function(t,e){return(ci.ScrollTrigger||uc("scrollTrigger",e))&&ci.ScrollTrigger.create(e,t)},Im=function(t,e,n,i,s){if(Nf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Tm!==ei.frame)return Vr.push(t),t._lazy=[s,i],1},kx=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},mf=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Vx=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&kx(t)&&!(!t._initted&&mf(t))||(t._ts<0||t._dp._ts<0)&&!mf(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Aa(0,t._tDur,e),h=mo(l,a),t._yoyo&&h&1&&(o=1-o),h!==mo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Mn||i||t._zTime===Re||!e&&t._zTime){if(!t._initted&&Im(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Re:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&pf(t,e,n,!0),t._onUpdate&&!n&&li(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&li(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Hr(t,1),!n&&!Mn&&(li(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Gx=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},go=function(t,e,n,i){var s=t._repeat,o=tn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:tn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&pc(t,t._tTime=t._tDur*a),t.parent&&dc(t),n||ys(t.parent,t),t},dm=function(t){return t instanceof yn?ys(t):go(t,t._dur)},Hx={_start:0,endTime:Ta,totalDuration:Ta},Mi=function r(t,e,n){var i=t.labels,s=t._recent||Hx,o=t.duration()>=Si?s.endTime(!1):t._dur,a,l,c;return on(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(An(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Ma=function(t,e,n){var i=pr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ni(l.vars.inherit)&&l.parent;o.immediateRender=ni(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Qe(e[0],o,e[s+1])},Wr=function(t,e){return t||t===0?e(t):e},Aa=function(t,e,n){return n<t?t:n>e?e:n},Sn=function(t,e){return!on(t)||!(e=Dx.exec(t))?"":e[1]},Wx=function(t,e,n){return Wr(n,function(i){return Aa(t,e,i)})},gf=[].slice,Dm=function(t,e){return t&&$i(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&$i(t[0]))&&!t.nodeType&&t!==Zi},Xx=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return on(i)&&!e||Dm(i,1)?(s=n).push.apply(s,bi(i)):n.push(i)})||n},bi=function(t,e,n){return Ne&&!e&&Ne.selector?Ne.selector(t):on(t)&&!n&&(ff||!_o())?gf.call((e||wf).querySelectorAll(t),0):An(t)?Xx(t,n):Dm(t)?gf.call(t,0):t?[t]:[]},_f=function(t){return t=bi(t)[0]||ba("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return bi(e,n.querySelectorAll?n:n===t?ba("Invalid scope")||wf.createElement("div"):t)}},Lm=function(t){return t.sort(function(){return .5-Math.random()})},Um=function(t){if(Ye(t))return t;var e=$i(t)?t:{each:t},n=Ms(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return on(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(f,d,g){var _=(g||e).length,m=o[_],p,b,M,x,A,v,w,C,S;if(!m){if(S=e.grid==="auto"?0:(e.grid||[1,Si])[1],!S){for(w=-Si;w<(w=g[S++].getBoundingClientRect().left)&&S<_;);S<_&&S--}for(m=o[_]=[],p=l?Math.min(S,_)*h-.5:i%S,b=S===Si?0:l?_*u/S-.5:i/S|0,w=0,C=Si,v=0;v<_;v++)M=v%S-p,x=b-(v/S|0),m[v]=A=c?Math.abs(c==="y"?x:M):xm(M*M+x*x),A>w&&(w=A),A<C&&(C=A);i==="random"&&Lm(m),m.max=w-C,m.min=C,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(S>_?_-1:c?c==="y"?_/S:S:Math.max(S,_/S))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Sn(e.amount||e.each)||0,n=n&&_<0?Hm(n):n}return _=(m[f]-m.min)/m.max||0,tn(m.b+(n?n(_):_)*m.v)+m.u}},xf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=tn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(pr(n)?0:Sn(n))}},Nm=function(t,e){var n=An(t),i,s;return!n&&$i(t)&&(i=n=t.radius||Si,t.values?(t=bi(t.values),(s=!pr(t[0]))&&(i*=i)):t=xf(t.increment)),Wr(e,n?Ye(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Si,h=0,u=t.length,f,d;u--;)s?(f=t[u].x-a,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-a),f<c&&(c=f,h=u);return h=!i||c<=i?t[h]:o,s||h===o||pr(o)?h:h+Sn(o)}:xf(t))},Fm=function(t,e,n,i){return Wr(An(t)?!e:n===!0?!!(n=0):!i,function(){return An(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},qx=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Yx=function(t,e){return function(n){return t(parseFloat(n))+(e||Sn(n))}},Zx=function(t,e,n){return Bm(t,e,0,1,n)},Om=function(t,e,n){return Wr(n,function(i){return t[~~e(i)]})},Jx=function r(t,e,n){var i=e-t;return An(t)?Om(t,r(0,t.length),e):Wr(n,function(s){return(i+(s-t)%i)%i+t})},$x=function r(t,e,n){var i=e-t,s=i*2;return An(t)?Om(t,r(0,t.length-1),e):Wr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},xo=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?ym:uf),n+=t.substr(e,i-e)+Fm(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Bm=function(t,e,n,i,s){var o=e-t,a=i-n;return Wr(s,function(l){return n+((l-t)/o*a||0)})},Kx=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var o=on(t),a={},l,c,h,u,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(An(t)&&!An(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(g){g*=u;var _=Math.min(f,~~g);return h[_](g-_)},n=e}else i||(t=po(An(t)?[]:{},t));if(!h){for(l in e)Lf.call(a,t,l,"get",e[l]);s=function(g){return Bf(g,a)||(o?t.p:t)}}}return Wr(n,s)},pm=function(t,e,n){var i=t.labels,s=Si,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},li=function(t,e,n){var i=t.vars,s=i[e],o=Ne,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Vr.length&&oc(),a&&(Ne=a),h=l?s.apply(c,l):s.call(c),Ne=o,h},xa=function(t){return Hr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Mn),t.progress()<1&&li(t,"onInterrupt"),t},uo,zm=[],km=function(t){if(t)if(t=!t.name&&t.default||t,Sf()||t.headless){var e=t.name,n=Ye(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Ta,render:Bf,add:Lf,kill:dv,modifier:fv,rawVars:0},o={targetTest:0,get:0,getSetter:mc,aliases:{},register:0};if(_o(),t!==i){if(ti[e])return;hi(i,hi(ac(t,s),o)),po(i.prototype,po(s,ac(t,o))),ti[i.prop=e]=i,t.targetTest&&(ic.push(i),Ef[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}bm(e,i),t.register&&t.register(Cn,i,Vn)}else zm.push(t)},Ce=255,va={aqua:[0,Ce,Ce],lime:[0,Ce,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ce],navy:[0,0,128],white:[Ce,Ce,Ce],olive:[128,128,0],yellow:[Ce,Ce,0],orange:[Ce,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ce,0,0],pink:[Ce,192,203],cyan:[0,Ce,Ce],transparent:[Ce,Ce,Ce,0]},sf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ce+.5|0},Vm=function(t,e,n){var i=t?pr(t)?[t>>16,t>>8&Ce,t&Ce]:0:va.black,s,o,a,l,c,h,u,f,d,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),va[t])i=va[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ce,i&Ce,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ce,t&Ce]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(uf),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=sf(l+1/3,s,o),i[1]=sf(l,s,o),i[2]=sf(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(bf),n&&i.length<4&&(i[3]=1),i}else i=t.match(uf)||va.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Ce,o=i[1]/Ce,a=i[2]/Ce,u=Math.max(s,o,a),f=Math.min(s,o,a),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===s?(o-a)/d+(o<a?6:0):u===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Gm=function(t){var e=[],n=[],i=-1;return t.split(dr).forEach(function(s){var o=s.match(bs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},mm=function(t,e,n){var i="",s=(t+i).match(dr),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(f){return(f=Vm(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=Gm(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(dr,"1").split(bs),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(dr),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},dr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in va)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),Qx=/hsl[a]?\(/,If=function(t){var e=t.join(" "),n;if(dr.lastIndex=0,dr.test(e))return n=Qx.test(e),t[1]=mm(t[1],n),t[0]=mm(t[0],n,Gm(t[1])),!0},wa,ei=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,f,d,g=function _(m){var p=r()-i,b=m===!0,M,x,A,v;if((p>t||p<0)&&(n+=p-e),i+=p,A=i-n,M=A-o,(M>0||b)&&(v=++u.frame,f=A-u.time*1e3,u.time=A=A/1e3,o+=M+(M>=s?4:s-M),x=1),b||(l=c(_)),x)for(d=0;d<a.length;d++)a[d](A,f,v,m)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Mm&&(!ff&&Sf()&&(Zi=ff=window,wf=Zi.document||{},ci.gsap=Cn,(Zi.gsapVersions||(Zi.gsapVersions=[])).push(Cn.version),Sm(sc||Zi.GreenSockGlobals||!Zi.gsap&&Zi||{}),zm.forEach(km)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},wa=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),wa=0,c=Ta},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=u.time*1e3+s},add:function(m,p,b){var M=p?function(x,A,v,w){m(x,A,v,w),u.remove(M)}:m;return u.remove(m),a[b?"unshift":"push"](M),_o(),M},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},u}(),_o=function(){return!wa&&ei.wake()},_e={},jx=/^[\d.\-M][\d.\-,\s]/,tv=/["']/g,ev=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(tv,"").trim():+c,i=l.substr(a+1).trim();return e},nv=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},iv=function(t){var e=(t+"").split("("),n=_e[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[ev(e[1])]:nv(t).split(",").map(Em)):_e._CE&&jx.test(t)?_e._CE("",t):n},Hm=function(t){return function(e){return 1-t(1-e)}},Wm=function r(t,e){for(var n=t._first,i;n;)n instanceof yn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Ms=function(t,e){return t&&(Ye(t)?t:_e[t]||iv(t))||e},ws=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return kn(t,function(a){_e[a]=ci[a]=s,_e[o=a.toLowerCase()]=n;for(var l in s)_e[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_e[a+"."+l]=s[l]}),s},Xm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},of=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/hf*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Ix((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Xm(a);return s=hf/s,l.config=function(c,h){return r(t,c,h)},l},af=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Xm(n);return i.config=function(s){return r(t,s)},i};kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;ws(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});_e.Linear.easeNone=_e.none=_e.Linear.easeIn;ws("Elastic",of("in"),of("out"),of());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};ws("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ws("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});ws("Circ",function(r){return-(xm(1-r*r)-1)});ws("Sine",function(r){return r===1?1:-Px(r*Cx)+1});ws("Back",af("in"),af("out"),af());_e.SteppedEase=_e.steps=ci.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Re;return function(a){return((i*Aa(0,o,a)|0)+s)*n}}};fo.ease=_e["quad.out"];kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Af+=r+","+r+"Params,"});var Df=function(t,e){this.id=Rx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Rf,this.set=e?e.getSetter:mc},Ea=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,go(this,+e.duration,1,1),this.data=e.data,Ne&&(this._ctx=Ne,Ne.data.push(this)),wa||ei.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,go(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(_o(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(pc(this,n),!s._dp||s.parent||Rm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ji(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Re||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),wm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+fm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+fm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?mo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Re?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?lc(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Re?0:this._rts,this.totalTime(Aa(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),dc(this),Bx(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(_o(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Re&&(this._tTime-=Re)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ji(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ni(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?lc(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Ux);var i=Mn;return Mn=n,Pf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Mn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,dm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,dm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Mi(this,n),ni(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ni(i)),this._dur||(this._zTime=-Re),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Re:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Re,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Re)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=Ye(n)?n:Am,a=function(){var c=i.then;i.then=null,Ye(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){xa(this)},r}();hi(Ea.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Re,_prom:0,_ps:!1,_rts:1});var yn=function(r){_m(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ni(n.sortChildren),ke&&Ji(n.parent||ke,fr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Pm(fr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Ma(0,arguments,this),this},e.from=function(i,s,o){return Ma(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Ma(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,ya(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Qe(i,s,Mi(this,o),1),this},e.call=function(i,s,o){return Ji(this,Qe.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Qe(i,o,Mi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,ya(o).immediateRender=ni(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,ya(a).immediateRender=ni(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:tn(i),u=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,_,m,p,b,M,x,A,v,w;if(this!==ke&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,x=this._start,M=this._ts,p=!M,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(v=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(f=tn(h%m),h===l?(_=this._repeat,f=c):(A=tn(h/m),_=~~A,_&&_===A&&(f=c,_--),f>c&&(f=c)),A=mo(this._tTime,m),!a&&this._tTime&&A!==_&&this._tTime-A*m-this._dur<=0&&(A=_),v&&_&1&&(f=c-f,w=1),_!==A&&!this._lock){var C=v&&A&1,S=C===(v&&_&1);if(_<A&&(C=!C),a=C?0:h%c?c:h,this._lock=1,this.render(a||(w?0:tn(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&li(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;Wm(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=Gx(this,tn(a),tn(f)),b&&(h-=f-(f=b._start))),this._tTime=h,this._time=f,this._act=!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&!s&&!A&&(li(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!p){b=0,g&&(h+=this._zTime=-Re);break}}d=g}else{d=this._last;for(var y=i<0?i:f;d;){if(g=d._prev,(d._act||y<=d._end)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(y-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(y-d._start)*d._ts,s,o||Mn&&Pf(d)),f!==this._time||!this._ts&&!p){b=0,g&&(h+=this._zTime=y?-Re:Re);break}}d=g}}if(b&&!s&&(this.pause(),b.render(f>=a?0:-Re)._zTime=f>=a?1:-1,this._ts))return this._start=x,dc(this),this.render(i,s,o);this._onUpdate&&!s&&li(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Hr(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(li(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(pr(s)||(s=Mi(this,s,i)),!(i instanceof Ea)){if(An(i))return i.forEach(function(a){return o.add(a,s)}),this;if(on(i))return this.addLabel(i,s);if(Ye(i))i=Qe.delayedCall(0,i);else return this}return this!==i?Ji(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Si);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Qe?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return on(i)?this.removeLabel(i):Ye(i)?this.killTweensOf(i):(i.parent===this&&fc(this,i),i===this._recent&&(this._recent=this._last),ys(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=tn(ei.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Mi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Qe.delayedCall(0,s||Ta,o);return a.data="isPause",this._hasPause=1,Ji(this,a,Mi(this,i))},e.removePause=function(i){var s=this._first;for(i=Mi(this,i);s;)s._start===i&&s.data==="isPause"&&Hr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)kr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=bi(i),l=this._first,c=pr(s),h;l;)l instanceof Qe?Nx(l._targets,a)&&(c?(!kr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Mi(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,g=Qe.to(o,hi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Re,onStart:function(){if(o.pause(),!d){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&go(g,m,0,1).render(g._time,!0,!0),d=1}h&&h.apply(g,u||[])}},s));return f?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,hi({startAt:{time:Mi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),pm(this,Mi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),pm(this,Mi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Re)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ys(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ys(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Si,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ji(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=h/o._ts,o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;go(o,o===ke&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(ke._ts&&(wm(ke,lc(i,ke)),Tm=ei.frame),ei.frame>=hm){hm+=ii.autoSleep||120;var s=ke._first;if((!s||!s._ts)&&ii.autoSleep&&ei._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ei.sleep()}}},t}(Ea);hi(yn.prototype,{_lock:0,_hasPause:0,_forcing:0});var rv=function(t,e,n,i,s,o,a){var l=new Vn(this._pt,t,e,0,1,Of,null,s),c=0,h=0,u,f,d,g,_,m,p,b;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=xo(i)),o&&(b=[n,i],o(b,t,e),n=b[0],i=b[1]),f=n.match(nf)||[];u=nf.exec(i);)g=u[0],_=i.substring(c,u.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?Ts(m,g)-m:parseFloat(g)-m,m:d&&d<4?Math.round:0},c=nf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Tf.test(i)||p)&&(l.e=0),this._pt=l,l},Lf=function(t,e,n,i,s,o,a,l,c,h){Ye(i)&&(i=i(s||0,t,o));var u=t[e],f=n!=="get"?n:Ye(u)?c?t[e.indexOf("set")||!Ye(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=Ye(u)?c?cv:Zm:Ff,g;if(on(i)&&(~i.indexOf("random(")&&(i=xo(i)),i.charAt(1)==="="&&(g=Ts(f,i)+(Sn(f)||0),(g||g===0)&&(i=g))),!h||f!==i||vf)return!isNaN(f*i)&&i!==""?(g=new Vn(this._pt,t,e,+f||0,i-(f||0),typeof u=="boolean"?uv:Jm,0,d),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&uc(e,i),rv.call(this,t,e,f,i,d,l||ii.stringFilter,c))},sv=function(t,e,n,i,s){if(Ye(t)&&(t=Sa(t,s,e,n,i)),!$i(t)||t.style&&t.nodeType||An(t)||vm(t))return on(t)?Sa(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Sa(t[a],s,e,n,i);return o},Uf=function(t,e,n,i,s,o){var a,l,c,h;if(ti[t]&&(a=new ti[t]).init(s,a.rawVars?e[t]:sv(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Vn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==uo))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},kr,vf,Nf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,b=p&&p.data==="nested"?p.vars.targets:m,M=t._overwrite==="auto"&&!Mf,x=t.timeline,A,v,w,C,S,y,D,U,B,H,Z,W,et;if(x&&(!f||!s)&&(s="none"),t._ease=Ms(s,fo.ease),t._yEase=u?Hm(Ms(u===!0?s:u,fo.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(U=m[0]?Gr(m[0]).harness:0,W=U&&i[U.prop],A=ac(i,Ef),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!d?_.render(-1,!0):_.revert(h&&g?nc:Lx),_._lazy=0),o){if(Hr(t._startAt=Qe.set(m,hi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ni(l),startAt:null,delay:0,onUpdate:c&&function(){return li(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn||!a&&!d)&&t._startAt.revert(nc),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),w=hi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ni(l),immediateRender:a,stagger:0,parent:p},A),W&&(w[U.prop]=W),Hr(t._startAt=Qe.set(m,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn?t._startAt.revert(nc):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Re,Re);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ni(l)||l&&!g,v=0;v<m.length;v++){if(S=m[v],D=S._gsap||Cf(m)[v]._gsap,t._ptLookup[v]=H={},df[D.id]&&Vr.length&&oc(),Z=b===m?v:b.indexOf(S),U&&(B=new U).init(S,W||A,t,Z,b)!==!1&&(t._pt=C=new Vn(t._pt,S,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(q){H[q]=C}),B.priority&&(y=1)),!U||W)for(w in A)ti[w]&&(B=Uf(w,A,t,Z,S,b))?B.priority&&(y=1):H[w]=C=Lf.call(t,S,w,"get",A[w],Z,b,0,i.stringFilter);t._op&&t._op[v]&&t.kill(S,t._op[v]),M&&t._pt&&(kr=t,ke.killTweensOf(S,H,t.globalTime(e)),et=!t.parent,kr=0),t._pt&&l&&(df[D.id]=1)}y&&zf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!et,f&&e<=0&&x.render(Si,!0,!0)},ov=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return vf=1,t.vars[e]="+=0",Nf(t,a),vf=0,l?ba(e+" not eligible for reset"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Ze(n)+Sn(u.e)),u.b&&(u.b=h.s+Sn(u.b))},av=function(t,e){var n=t[0]?Gr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=po({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},lv=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(An(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Sa=function(t,e,n,i,s){return Ye(t)?t.call(e,n,i,s):on(t)&&~t.indexOf("random(")?xo(t):t},qm=Af+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ym={};kn(qm+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Ym[r]=1});var Qe=function(r){_m(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ya(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,b=i.parent||ke,M=(An(n)||vm(n)?pr(n[0]):"length"in i)?[n]:bi(n),x,A,v,w,C,S,y,D;if(a._targets=M.length?Cf(M):ba("GSAP target "+n+" not found. https://gsap.com",!ii.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||ec(c)||ec(h)){if(i=a.vars,x=a.timeline=new yn({data:"nested",defaults:_||{},targets:b&&b.data==="nested"?b.vars.targets:M}),x.kill(),x.parent=x._dp=fr(a),x._start=0,f||ec(c)||ec(h)){if(w=M.length,y=f&&Um(f),$i(f))for(C in f)~qm.indexOf(C)&&(D||(D={}),D[C]=f[C]);for(A=0;A<w;A++)v=ac(i,Ym),v.stagger=0,p&&(v.yoyoEase=p),D&&po(v,D),S=M[A],v.duration=+Sa(c,fr(a),A,S,M),v.delay=(+Sa(h,fr(a),A,S,M)||0)-a._delay,!f&&w===1&&v.delay&&(a._delay=h=v.delay,a._start+=h,v.delay=0),x.to(S,v,y?y(A,S,M):0),x._ease=_e.none;x.duration()?c=h=0:a.timeline=0}else if(g){ya(hi(x.vars.defaults,{ease:"none"})),x._ease=Ms(g.ease||i.ease||"none");var U=0,B,H,Z;if(An(g))g.forEach(function(W){return x.to(M,W,">")}),x.duration();else{v={};for(C in g)C==="ease"||C==="easeEach"||lv(C,g[C],v,g.easeEach);for(C in v)for(B=v[C].sort(function(W,et){return W.t-et.t}),U=0,A=0;A<B.length;A++)H=B[A],Z={ease:H.e,duration:(H.t-(A?B[A-1].t:0))/100*c},Z[C]=H.v,x.to(M,Z,U),U+=Z.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return d===!0&&!Mf&&(kr=fr(a),ke.killTweensOf(M),kr=0),Ji(b,fr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===tn(b._time)&&ni(u)&&zx(fr(a))&&b.data!=="nested")&&(a._tTime=-Re,a.render(Math.max(0,-h)||0)),m&&Pm(fr(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Re&&!h?l:i<Re?0:i,f,d,g,_,m,p,b,M,x;if(!c)Vx(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,o);if(f=tn(u%_),u===l?(g=this._repeat,f=c):(m=tn(u/_),g=~~m,g&&g===m?(f=c,g--):f>c&&(f=c)),p=this._yoyo&&g&1,p&&(x=this._yEase,f=c-f),m=mo(this._tTime,_),f===a&&!o&&this._initted&&g===m)return this._tTime=u,this;g!==m&&(M&&this._yEase&&Wm(M,p),this.vars.repeatRefresh&&!p&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(tn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Im(this,h?i:f,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=b=(x||this._ease)(f/c),this._from&&(this.ratio=b=1-b),!a&&u&&!s&&!m&&(li(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(b,d.d),d=d._next;M&&M.render(i<0?i:M._dur*M._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&pf(this,i,s,o),li(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&li(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&pf(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Hr(this,1),!s&&!(h&&!a)&&(u||a||p)&&(li(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){wa||ei.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Nf(this,c),h=this._ease(c/this._dur),ov(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(pc(this,0),this.parent||Cm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?xa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,kr&&kr.vars.overwrite!==!0)._first||xa(this),this.parent&&o!==this.timeline.totalDuration()&&go(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?bi(i):a,c=this._ptLookup,h=this._pt,u,f,d,g,_,m,p;if((!s||s==="all")&&Ox(a,l))return s==="all"&&(this._pt=0),xa(this);for(u=this._op=this._op||[],s!=="all"&&(on(s)&&(_={},kn(s,function(b){return _[b]=1}),s=_),s=av(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],s==="all"?(u[p]=s,g=f,d={}):(d=u[p]=u[p]||{},g=s);for(_ in g)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&fc(this,m,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&h&&xa(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Ma(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Ma(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return ke.killTweensOf(i,s,o)},t}(Ea);hi(Qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});kn("staggerTo,staggerFrom,staggerFromTo",function(r){Qe[r]=function(){var t=new yn,e=gf.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Ff=function(t,e,n){return t[e]=n},Zm=function(t,e,n){return t[e](n)},cv=function(t,e,n,i){return t[e](i.fp,n)},hv=function(t,e,n){return t.setAttribute(e,n)},mc=function(t,e){return Ye(t[e])?Zm:hc(t[e])&&t.setAttribute?hv:Ff},Jm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},uv=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Of=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Bf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},fv=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},dv=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?fc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},pv=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},zf=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Vn=function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Jm,this.d=l||this,this.set=c||Ff,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=pv,this.m=n,this.mt=s,this.tween=i},r}();kn(Af+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Ef[r]=1});ci.TweenMax=ci.TweenLite=Qe;ci.TimelineLite=ci.TimelineMax=yn;ke=new yn({sortChildren:!1,defaults:fo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ii.stringFilter=If;var Ss=[],rc={},mv=[],gm=0,gv=0,lf=function(t){return(rc[t]||mv).map(function(e){return e()})},yf=function(){var t=Date.now(),e=[];t-gm>2&&(lf("matchMediaInit"),Ss.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Zi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),lf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),gm=t,lf("matchMedia"))},$m=function(){function r(e,n){this.selector=n&&_f(n),this.data=[],this._r=[],this.isReverted=!1,this.id=gv++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ye(n)&&(s=i,i=n,n=Ye);var o=this,a=function(){var c=Ne,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=_f(s)),Ne=o,u=i.apply(o,arguments),Ye(u)&&o._r.push(u),Ne=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Ye?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ne;Ne=null,n(this),Ne=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Qe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof yn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Qe)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Ss.length;o--;)Ss[o].id===this.id&&Ss.splice(o,1)},t.revert=function(n){this.kill(n||{})},r}(),_v=function(){function r(e){this.contexts=[],this.scope=e,Ne&&Ne.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){$i(n)||(n={matches:n});var o=new $m(0,s||this.scope),a=o.conditions={},l,c,h;Ne&&!o.selector&&(o.selector=Ne.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Zi.matchMedia(n[c]),l&&(Ss.indexOf(o)<0&&Ss.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(yf):l.addEventListener("change",yf)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),cc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return km(i)})},timeline:function(t){return new yn(t)},getTweensOf:function(t,e){return ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){on(t)&&(t=bi(t)[0]);var s=Gr(t||{}).get,o=n?Am:Em;return n==="native"&&(n=""),t&&(e?o((ti[e]&&ti[e].get||s)(t,e,n,i)):function(a,l,c){return o((ti[a]&&ti[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=bi(t),t.length>1){var i=t.map(function(h){return Cn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=ti[e],a=Gr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;uo._pt=0,u.init(t,n?h+n:h,uo,0,[t]),u.render(1,u),uo._pt&&Bf(1,uo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Cn.to(t,hi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ms(t.ease,fo.ease)),um(fo,t||{})},config:function(t){return um(ii,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ti[a]&&!ci[a]&&ba(e+" effect requires "+a+" plugin.")}),rf[e]=function(a,l,c){return n(bi(a),hi(l||{},s),c)},o&&(yn.prototype[e]=function(a,l,c){return this.add(rf[e](a,$i(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){_e[t]=Ms(e)},parseEase:function(t,e){return arguments.length?Ms(t,e):_e},getById:function(t){return ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new yn(t),i,s;for(n.smoothChildTiming=ni(t.smoothChildTiming),ke.remove(n),n._dp=0,n._time=n._tTime=ke._time,i=ke._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Qe&&i.vars.onComplete===i._targets[0]))&&Ji(n,i,i._start-i._delay),i=s;return Ji(ke,n,0),n},context:function(t,e){return t?new $m(t,e):Ne},matchMedia:function(t){return new _v(t)},matchMediaRefresh:function(){return Ss.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||yf()},addEventListener:function(t,e){var n=rc[t]||(rc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=rc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Jx,wrapYoyo:$x,distribute:Um,random:Fm,snap:Nm,normalize:Zx,getUnit:Sn,clamp:Wx,splitColor:Vm,toArray:bi,selector:_f,mapRange:Bm,pipe:qx,unitize:Yx,interpolate:Kx,shuffle:Lm},install:Sm,effects:rf,ticker:ei,updateRoot:yn.updateRoot,plugins:ti,globalTimeline:ke,core:{PropTween:Vn,globals:bm,Tween:Qe,Timeline:yn,Animation:Ea,getCache:Gr,_removeLinkedListItem:fc,reverting:function(){return Mn},context:function(t){return t&&Ne&&(Ne.data.push(t),t._ctx=Ne),Ne},suppressOverwrites:function(t){return Mf=t}}};kn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return cc[r]=Qe[r]});ei.add(yn.updateRoot);uo=cc.to({},{duration:0});var xv=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},vv=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=xv(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},cf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(on(s)&&(l={},kn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}vv(a,s)}}}},Cn=cc.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},cf("roundProps",xf),cf("modifiers"),cf("snap",Nm))||cc;Qe.version=yn.version=Cn.version="3.13.0";Mm=1;Sf()&&_o();var yv=_e.Power0,Mv=_e.Power1,Sv=_e.Power2,bv=_e.Power3,Tv=_e.Power4,wv=_e.Linear,Ev=_e.Quad,Av=_e.Cubic,Cv=_e.Quart,Rv=_e.Quint,Pv=_e.Strong,Iv=_e.Elastic,Dv=_e.Back,Lv=_e.SteppedEase,Uv=_e.Bounce,Nv=_e.Sine,Fv=_e.Expo,Ov=_e.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Km,Xr,yo,Xf,Rs,Bv,Qm,qf,zv=function(){return typeof window<"u"},gr={},Cs=180/Math.PI,Mo=Math.PI/180,vo=Math.atan2,jm=1e8,Yf=/([A-Z])/g,kv=/(left|right|width|margin|padding|x)/i,Vv=/[\s,\(]\S/,Ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Vf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Gv=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Hv=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Wv=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},ag=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},lg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Xv=function(t,e,n){return t.style[e]=n},qv=function(t,e,n){return t.style.setProperty(e,n)},Yv=function(t,e,n){return t._gsap[e]=n},Zv=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Jv=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},$v=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ve="transform",ri=Ve+"Origin",Kv=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in gr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ki[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=mr(i,a)}):this.tfm[t]=o.x?o[t]:mr(i,t),t===ri&&(this.tfm.zOrigin=o.zOrigin);else return Ki.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ve)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ri,e,"")),t=Ve}(s||e)&&this.props.push(t,e,s[t])},cg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Qv=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Yf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=qf(),(!s||!s.isStart)&&!n[Ve]&&(cg(n),i.zOrigin&&n[ri]&&(n[ri]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},hg=function(t,e){var n={target:t,props:[],revert:Qv,save:Kv};return t._gsap||Cn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},ug,Gf=function(t,e){var n=Xr.createElementNS?Xr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Xr.createElement(t);return n&&n.style?n:Xr.createElement(t)},Ti=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Yf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,So(e)||e,1)||""},tg="O,Moz,ms,Ms,Webkit".split(","),So=function(t,e,n){var i=e||Rs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(tg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?tg[o]:"")+t},Hf=function(){zv()&&window.document&&(Km=window,Xr=Km.document,yo=Xr.documentElement,Rs=Gf("div")||{style:{}},Bv=Gf("div"),Ve=So(Ve),ri=Ve+"Origin",Rs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ug=!!So("perspective"),qf=Cn.core.reverting,Xf=1)},eg=function(t){var e=t.ownerSVGElement,n=Gf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),yo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),yo.removeChild(n),s},ng=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},fg=function(t){var e,n;try{e=t.getBBox()}catch{e=eg(t),n=1}return e&&(e.width||e.height)||n||(e=eg(t)),e&&!e.width&&!e.x&&!e.y?{x:+ng(t,["x","cx","x1"])||0,y:+ng(t,["y","cy","y1"])||0,width:0,height:0}:e},dg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&fg(t))},Ps=function(t,e){if(e){var n=t.style,i;e in gr&&e!==ri&&(e=Ve),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Yf,"-$1").toLowerCase())):n.removeAttribute(e)}},qr=function(t,e,n,i,s,o){var a=new Vn(t._pt,e,n,0,1,o?lg:ag);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},ig={deg:1,rad:1,turn:1},jv={grid:1,flex:1},Yr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Rs.style,l=kv.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=i==="px",d=i==="%",g,_,m,p;if(i===o||!s||ig[i]||ig[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),p=t.getCTM&&dg(t),(d||o==="%")&&(gr[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[h],Ze(d?s/g*u:s/100*g);if(a[l?"width":"height"]=u+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Xr||!_.appendChild)&&(_=Xr.body),m=_._gsap,m&&d&&m.width&&l&&m.time===ei.time&&!m.uncache)return Ze(s/m.width*u);if(d&&(e==="height"||e==="width")){var b=t.style[e];t.style[e]=u+i,g=t[h],b?t.style[e]=b:Ps(t,e)}else(d||o==="%")&&!jv[Ti(_,"display")]&&(a.position=Ti(t,"position")),_===t&&(a.position="static"),_.appendChild(Rs),g=Rs[h],_.removeChild(Rs),a.position="absolute";return l&&d&&(m=Gr(_),m.time=ei.time,m.width=_[h]),Ze(f?g*s/u:g&&s?u/g*s:0)},mr=function(t,e,n,i){var s;return Xf||Hf(),e in Ki&&e!=="transform"&&(e=Ki[e],~e.indexOf(",")&&(e=e.split(",")[0])),gr[e]&&e!=="transform"?(s=Pa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:_c(Ti(t,ri))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=gc[e]&&gc[e](t,e,n)||Ti(t,e)||Rf(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Yr(t,e,s,n)+n:s},ty=function(t,e,n,i){if(!n||n==="none"){var s=So(e,t,1),o=s&&Ti(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Ti(t,"borderTopColor"))}var a=new Vn(this._pt,t.style,e,0,1,Of),l=0,c=0,h,u,f,d,g,_,m,p,b,M,x,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ti(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=Ti(t,e)||i,_?t.style[e]=_:Ps(t,e)),h=[n,i],If(h),n=h[0],i=h[1],f=n.match(bs)||[],A=i.match(bs)||[],A.length){for(;u=bs.exec(i);)m=u[0],b=i.substring(l,u.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),m!==(_=f[c++]||"")&&(d=parseFloat(_)||0,x=_.substr((d+"").length),m.charAt(1)==="="&&(m=Ts(d,m)+x),p=parseFloat(m),M=m.substr((p+"").length),l=bs.lastIndex-M.length,M||(M=M||ii.units[e]||x,l===i.length&&(i+=M,a.e+=M)),x!==M&&(d=Yr(t,e,_,M)||0),a._pt={_next:a._pt,p:b||c===1?b:",",s:d,c:p-d,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?lg:ag;return Tf.test(i)&&(a.e=0),this._pt=a,a},rg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ey=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=rg[n]||n,e[1]=rg[i]||i,e.join(" ")},ny=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],gr[a]&&(l=1,a=a==="transformOrigin"?ri:Ve),Ps(n,a);l&&(Ps(n,Ve),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Pa(n,1),o.uncache=1,cg(i)))}},gc={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Vn(t._pt,e,n,0,0,ny);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Ra=[1,0,0,1,0,0],pg={},mg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},sg=function(t){var e=Ti(t,Ve);return mg(e)?Ra:e.substr(7).match(bf).map(Ze)},Zf=function(t,e){var n=t._gsap||Gr(t),i=t.style,s=sg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ra:s):(s===Ra&&!t.offsetParent&&t!==yo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,yo.appendChild(t)),s=sg(t),l?i.display=l:Ps(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):yo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Wf=function(t,e,n,i,s,o){var a=t._gsap,l=s||Zf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],m=l[3],p=l[4],b=l[5],M=e.split(" "),x=parseFloat(M[0])||0,A=parseFloat(M[1])||0,v,w,C,S;n?l!==Ra&&(w=d*m-g*_)&&(C=x*(m/w)+A*(-_/w)+(_*b-m*p)/w,S=x*(-g/w)+A*(d/w)-(d*b-g*p)/w,x=C,A=S):(v=fg(t),x=v.x+(~M[0].indexOf("%")?x/100*v.width:x),A=v.y+(~(M[1]||M[0]).indexOf("%")?A/100*v.height:A)),i||i!==!1&&a.smooth?(p=x-c,b=A-h,a.xOffset=u+(p*d+b*_)-p,a.yOffset=f+(p*g+b*m)-b):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=A,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ri]="0px 0px",o&&(qr(o,a,"xOrigin",c,x),qr(o,a,"yOrigin",h,A),qr(o,a,"xOffset",u,a.xOffset),qr(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+A)},Pa=function(t,e){var n=t._gsap||new Df(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Ti(t,ri)||"0",h,u,f,d,g,_,m,p,b,M,x,A,v,w,C,S,y,D,U,B,H,Z,W,et,q,mt,L,F,$,ut,N,K;return h=u=f=_=m=p=b=M=x=0,d=g=1,n.svg=!!(t.getCTM&&dg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ve]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ve]!=="none"?l[Ve]:"")),i.scale=i.rotate=i.translate="none"),w=Zf(t,n.svg),n.svg&&(n.uncache?(q=t.getBBox(),c=n.xOrigin-q.x+"px "+(n.yOrigin-q.y)+"px",et=""):et=!e&&t.getAttribute("data-svg-origin"),Wf(t,et||c,!!et||n.originIsAbsolute,n.smooth!==!1,w)),A=n.xOrigin||0,v=n.yOrigin||0,w!==Ra&&(D=w[0],U=w[1],B=w[2],H=w[3],h=Z=w[4],u=W=w[5],w.length===6?(d=Math.sqrt(D*D+U*U),g=Math.sqrt(H*H+B*B),_=D||U?vo(U,D)*Cs:0,b=B||H?vo(B,H)*Cs+_:0,b&&(g*=Math.abs(Math.cos(b*Mo))),n.svg&&(h-=A-(A*D+v*B),u-=v-(A*U+v*H))):(K=w[6],ut=w[7],L=w[8],F=w[9],$=w[10],N=w[11],h=w[12],u=w[13],f=w[14],C=vo(K,$),m=C*Cs,C&&(S=Math.cos(-C),y=Math.sin(-C),et=Z*S+L*y,q=W*S+F*y,mt=K*S+$*y,L=Z*-y+L*S,F=W*-y+F*S,$=K*-y+$*S,N=ut*-y+N*S,Z=et,W=q,K=mt),C=vo(-B,$),p=C*Cs,C&&(S=Math.cos(-C),y=Math.sin(-C),et=D*S-L*y,q=U*S-F*y,mt=B*S-$*y,N=H*y+N*S,D=et,U=q,B=mt),C=vo(U,D),_=C*Cs,C&&(S=Math.cos(C),y=Math.sin(C),et=D*S+U*y,q=Z*S+W*y,U=U*S-D*y,W=W*S-Z*y,D=et,Z=q),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),d=Ze(Math.sqrt(D*D+U*U+B*B)),g=Ze(Math.sqrt(W*W+K*K)),C=vo(Z,W),b=Math.abs(C)>2e-4?C*Cs:0,x=N?1/(N<0?-N:N):0),n.svg&&(et=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!mg(Ti(t,Ve)),et&&t.setAttribute("transform",et))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(d*=-1,b+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Ze(d),n.scaleY=Ze(g),n.rotation=Ze(_)+a,n.rotationX=Ze(m)+a,n.rotationY=Ze(p)+a,n.skewX=b+a,n.skewY=M+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ri]=_c(c)),n.xOffset=n.yOffset=0,n.force3D=ii.force3D,n.renderTransform=n.svg?ry:ug?gg:iy,n.uncache=0,n},_c=function(t){return(t=t.split(" "))[0]+" "+t[1]},kf=function(t,e,n){var i=Sn(e);return Ze(parseFloat(e)+parseFloat(Yr(t,"x",n+"px",i)))+i},iy=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,gg(t,e)},Es="0deg",Ca="0px",As=") ",gg=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,b=n.target,M=n.zOrigin,x="",A=p==="auto"&&t&&t!==1||p===!0;if(M&&(u!==Es||h!==Es)){var v=parseFloat(h)*Mo,w=Math.sin(v),C=Math.cos(v),S;v=parseFloat(u)*Mo,S=Math.cos(v),o=kf(b,o,w*S*-M),a=kf(b,a,-Math.sin(v)*-M),l=kf(b,l,C*S*-M+M)}m!==Ca&&(x+="perspective("+m+As),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(A||o!==Ca||a!==Ca||l!==Ca)&&(x+=l!==Ca||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+As),c!==Es&&(x+="rotate("+c+As),h!==Es&&(x+="rotateY("+h+As),u!==Es&&(x+="rotateX("+u+As),(f!==Es||d!==Es)&&(x+="skew("+f+", "+d+As),(g!==1||_!==1)&&(x+="scale("+g+", "+_+As),b.style[Ve]=x||"translate(0, 0)"},ry=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,b=n.forceCSS,M=parseFloat(o),x=parseFloat(a),A,v,w,C,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Mo,c*=Mo,A=Math.cos(l)*u,v=Math.sin(l)*u,w=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(h*=Mo,S=Math.tan(c-h),S=Math.sqrt(1+S*S),w*=S,C*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),A*=S,v*=S)),A=Ze(A),v=Ze(v),w=Ze(w),C=Ze(C)):(A=u,C=f,v=w=0),(M&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(M=Yr(d,"x",o,"px"),x=Yr(d,"y",a,"px")),(g||_||m||p)&&(M=Ze(M+g-(g*A+_*w)+m),x=Ze(x+_-(g*v+_*C)+p)),(i||s)&&(S=d.getBBox(),M=Ze(M+i/100*S.width),x=Ze(x+s/100*S.height)),S="matrix("+A+","+v+","+w+","+C+","+M+","+x+")",d.setAttribute("transform",S),b&&(d.style[Ve]=S)},sy=function(t,e,n,i,s){var o=360,a=on(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Cs:1),c=l-i,h=i+c+"deg",u,f;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*jm)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*jm)%o-~~(c/o)*o)),t._pt=f=new Vn(t._pt,e,n,i,c,Gv),f.e=h,f.u="deg",t._props.push(n),f},og=function(t,e){for(var n in e)t[n]=e[n];return t},oy=function(t,e,n){var i=og({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ve]=e,a=Pa(n,1),Ps(n,Ve),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ve],o[Ve]=e,a=Pa(n,1),o[Ve]=c);for(l in gr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(d=Sn(c),g=Sn(h),u=d!==g?Yr(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new Vn(t._pt,a,l,u,f-u,Vf),t._pt.u=g||0,t._props.push(l));og(a,i)};kn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});gc[t>1?"border"+r:r]=function(a,l,c,h,u){var f,d;if(arguments.length<4)return f=o.map(function(g){return mr(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,u)}});var Jf={name:"css",register:Hf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,f,d,g,_,m,p,b,M,x,A,v,w,C;Xf||Hf(),this.styles=this.styles||hg(t),C=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ti[_]&&Uf(_,e,n,i,t,s)))){if(d=typeof h,g=gc[_],d==="function"&&(h=h.call(n,i,t,s),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=xo(h)),g)g(this,t,_,h,n)&&(w=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",dr.lastIndex=0,dr.test(c)||(m=Sn(c),p=Sn(h)),p?m!==p&&(c=Yr(t,_,c,p)+p):m&&(h+=m),this.add(a,"setProperty",c,h,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],on(c)&&~c.indexOf("random(")&&(c=xo(c)),Sn(c+"")||c==="auto"||(c+=ii.units[_]||Sn(mr(t,_))||""),(c+"").charAt(1)==="="&&(c=mr(t,_))):c=mr(t,_),f=parseFloat(c),b=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),b&&(h=h.substr(2)),u=parseFloat(h),_ in Ki&&(_==="autoAlpha"&&(f===1&&mr(t,"visibility")==="hidden"&&u&&(f=0),C.push("visibility",0,a.visibility),qr(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Ki[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in gr,M){if(this.styles.save(_),d==="string"&&h.substring(0,6)==="var(--"&&(h=Ti(t,h.substring(4,h.indexOf(")"))),u=parseFloat(h)),x||(A=t._gsap,A.renderTransform&&!e.parseTransform||Pa(t,e.parseTransform),v=e.smoothOrigin!==!1&&A.smooth,x=this._pt=new Vn(this._pt,a,Ve,0,1,A.renderTransform,A,0,-1),x.dep=1),_==="scale")this._pt=new Vn(this._pt,A,"scaleY",A.scaleY,(b?Ts(A.scaleY,b+u):u)-A.scaleY||0,Vf),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(ri,0,a[ri]),h=ey(h),A.svg?Wf(t,h,0,v,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==A.zOrigin&&qr(this,A,"zOrigin",A.zOrigin,p),qr(this,a,_,_c(c),_c(h)));continue}else if(_==="svgOrigin"){Wf(t,h,1,v,0,this);continue}else if(_ in pg){sy(this,A,_,f,b?Ts(f,b+h):h);continue}else if(_==="smoothOrigin"){qr(this,A,"smooth",A.smooth,h);continue}else if(_==="force3D"){A[_]=h;continue}else if(_==="transform"){oy(this,h,t);continue}}else _ in a||(_=So(_)||_);if(M||(u||u===0)&&(f||f===0)&&!Vv.test(h)&&_ in a)m=(c+"").substr((f+"").length),u||(u=0),p=Sn(h)||(_ in ii.units?ii.units[_]:m),m!==p&&(f=Yr(t,_,c,p)),this._pt=new Vn(this._pt,M?A:a,_,f,(b?Ts(f,b+u):u)-f,!M&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?Wv:Vf),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Hv);else if(_ in a)ty.call(this,t,_,c,b?b+h:h);else if(_ in t)this.add(t,_,c||t[_],b?b+h:h,i,s);else if(_!=="parseTransform"){uc(_,h);continue}M||(_ in a?C.push(_,0,a[_]):typeof t[_]=="function"?C.push(_,2,t[_]()):C.push(_,1,c||t[_])),o.push(_)}}w&&zf(this)},render:function(t,e){if(e.tween._time||!qf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:mr,aliases:Ki,getSetter:function(t,e,n){var i=Ki[e];return i&&i.indexOf(",")<0&&(e=i),e in gr&&e!==ri&&(t._gsap.x||mr(t,"x"))?n&&Qm===n?e==="scale"?Zv:Yv:(Qm=n||{})&&(e==="scale"?Jv:$v):t.style&&!hc(t.style[e])?Xv:~e.indexOf("-")?qv:mc(t,e)},core:{_removeProperty:Ps,_getMatrix:Zf}};Cn.utils.checkPrefix=So;Cn.core.getStyleSaver=hg;(function(r,t,e,n){var i=kn(r+","+t+","+e,function(s){gr[s]=1});kn(t,function(s){ii.units[s]="deg",pg[s]=1}),Ki[i[13]]=r+","+t,kn(n,function(s){var o=s.split(":");Ki[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ii.units[r]="px"});Cn.registerPlugin(Jf);var Ia=Cn.registerPlugin(Jf)||Cn,Nw=Ia.core.Tween;function _g(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function ay(r,t,e){return t&&_g(r.prototype,t),e&&_g(r,e),r}/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var bn,yc,ly,ui,Zr,Jr,To,vg,Is,La,yg,_r,zi,Mg,Sg=function(){return bn||typeof window<"u"&&(bn=window.gsap)&&bn.registerPlugin&&bn},bg=1,bo=[],he=[],ki=[],Ua=Date.now,$f=function(t,e){return e},cy=function(){var t=La.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,he),i.push.apply(i,ki),he=n,ki=i,$f=function(o,a){return e[o](a)}},vr=function(t,e){return~ki.indexOf(t)&&ki[ki.indexOf(t)+1][e]},Na=function(t){return!!~yg.indexOf(t)},Hn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Gn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},xc="scrollLeft",vc="scrollTop",Kf=function(){return _r&&_r.isPressed||he.cache++},Mc=function(t,e){var n=function i(s){if(s||s===0){bg&&(ui.history.scrollRestoration="manual");var o=_r&&_r.isPressed;s=i.v=Math.round(s)||(_r&&_r.iOS?1:0),t(s),i.cacheID=he.cache,o&&$f("ss",s)}else(e||he.cache!==i.cacheID||$f("ref"))&&(i.cacheID=he.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Rn={s:xc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Mc(function(r){return arguments.length?ui.scrollTo(r,en.sc()):ui.pageXOffset||Zr[xc]||Jr[xc]||To[xc]||0})},en={s:vc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Rn,sc:Mc(function(r){return arguments.length?ui.scrollTo(Rn.sc(),r):ui.pageYOffset||Zr[vc]||Jr[vc]||To[vc]||0})},Wn=function(t,e){return(e&&e._ctx&&e._ctx.selector||bn.utils.toArray)(t)[0]||(typeof t=="string"&&bn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},hy=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},xr=function(t,e){var n=e.s,i=e.sc;Na(t)&&(t=Zr.scrollingElement||Jr);var s=he.indexOf(t),o=i===en.sc?1:2;!~s&&(s=he.push(t)-1),he[s+o]||Hn(t,"scroll",Kf);var a=he[s+o],l=a||(he[s+o]=Mc(vr(t,n),!0)||(Na(t)?i:Mc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=bn.getProperty(t,"scrollBehavior")==="smooth"),l},Sc=function(t,e,n){var i=t,s=t,o=Ua(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,_){var m=Ua();_||m-o>l?(s=i,i=g,a=o,o=m):n?i+=g:i=s+(g-s)/(m-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,m=s,p=Ua();return(g||g===0)&&g!==i&&h(g),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-_)*1e3};return{update:h,reset:u,getVelocity:f}},Da=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},xg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Tg=function(){La=bn.core.globals().ScrollTrigger,La&&La.core&&cy()},wg=function(t){return bn=t||Sg(),!yc&&bn&&typeof document<"u"&&document.body&&(ui=window,Zr=document,Jr=Zr.documentElement,To=Zr.body,yg=[ui,Zr,Jr,To],ly=bn.utils.clamp,Mg=bn.core.context||function(){},Is="onpointerenter"in To?"pointer":"mouse",vg=Je.isTouch=ui.matchMedia&&ui.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ui||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,zi=Je.eventTypes=("ontouchstart"in Jr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Jr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return bg=0},500),Tg(),yc=1),yc};Rn.op=en;he.cache=0;var Je=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){yc||wg(bn)||console.warn("Please gsap.registerPlugin(Observer)"),La||Tg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,f=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,b=n.onDrag,M=n.onPress,x=n.onRelease,A=n.onRight,v=n.onLeft,w=n.onUp,C=n.onDown,S=n.onChangeX,y=n.onChangeY,D=n.onChange,U=n.onToggleX,B=n.onToggleY,H=n.onHover,Z=n.onHoverEnd,W=n.onMove,et=n.ignoreCheck,q=n.isNormalizer,mt=n.onGestureStart,L=n.onGestureEnd,F=n.onWheel,$=n.onEnable,ut=n.onDisable,N=n.onClick,K=n.scrollSpeed,j=n.capture,Q=n.allowClicks,dt=n.lockAxis,Tt=n.onLockAxis;this.target=a=Wn(a)||Jr,this.vars=n,d&&(d=bn.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,K=K||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ui.getComputedStyle(To).lineHeight)||22);var St,Nt,st,nt,P,Lt,gt,O=this,yt=0,Xt=0,Ct=n.passive||!h&&n.passive!==!1,R=xr(a,Rn),T=xr(a,en),Y=R(),at=T(),lt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&zi[0]==="pointerdown",ot=Na(a),Rt=a.ownerDocument||Zr,wt=[0,0,0],It=[0,0,0],ee=0,Mt=function(){return ee=Ua()},Et=function(bt,Dt){return(O.event=bt)&&d&&hy(bt.target,d)||Dt&&lt&&bt.pointerType!=="touch"||et&&et(bt,Dt)},$t=function(){O._vx.reset(),O._vy.reset(),Nt.pause(),u&&u(O)},Yt=function(){var bt=O.deltaX=xg(wt),Dt=O.deltaY=xg(It),vt=Math.abs(bt)>=i,qt=Math.abs(Dt)>=i;D&&(vt||qt)&&D(O,bt,Dt,wt,It),vt&&(A&&O.deltaX>0&&A(O),v&&O.deltaX<0&&v(O),S&&S(O),U&&O.deltaX<0!=yt<0&&U(O),yt=O.deltaX,wt[0]=wt[1]=wt[2]=0),qt&&(C&&O.deltaY>0&&C(O),w&&O.deltaY<0&&w(O),y&&y(O),B&&O.deltaY<0!=Xt<0&&B(O),Xt=O.deltaY,It[0]=It[1]=It[2]=0),(nt||st)&&(W&&W(O),st&&(m&&st===1&&m(O),b&&b(O),st=0),nt=!1),Lt&&!(Lt=!1)&&Tt&&Tt(O),P&&(F(O),P=!1),St=0},Ft=function(bt,Dt,vt){wt[vt]+=bt,It[vt]+=Dt,O._vx.update(bt),O._vy.update(Dt),c?St||(St=requestAnimationFrame(Yt)):Yt()},V=function(bt,Dt){dt&&!gt&&(O.axis=gt=Math.abs(bt)>Math.abs(Dt)?"x":"y",Lt=!0),gt!=="y"&&(wt[2]+=bt,O._vx.update(bt,!0)),gt!=="x"&&(It[2]+=Dt,O._vy.update(Dt,!0)),c?St||(St=requestAnimationFrame(Yt)):Yt()},rt=function(bt){if(!Et(bt,1)){bt=Da(bt,h);var Dt=bt.clientX,vt=bt.clientY,qt=Dt-O.x,zt=vt-O.y,Gt=O.isDragging;O.x=Dt,O.y=vt,(Gt||(qt||zt)&&(Math.abs(O.startX-Dt)>=s||Math.abs(O.startY-vt)>=s))&&(st=Gt?2:1,Gt||(O.isDragging=!0),V(qt,zt))}},xt=O.onPress=function(ft){Et(ft,1)||ft&&ft.button||(O.axis=gt=null,Nt.pause(),O.isPressed=!0,ft=Da(ft),yt=Xt=0,O.startX=O.x=ft.clientX,O.startY=O.y=ft.clientY,O._vx.reset(),O._vy.reset(),Hn(q?a:Rt,zi[1],rt,Ct,!0),O.deltaX=O.deltaY=0,M&&M(O))},I=O.onRelease=function(ft){if(!Et(ft,1)){Gn(q?a:Rt,zi[1],rt,!0);var bt=!isNaN(O.y-O.startY),Dt=O.isDragging,vt=Dt&&(Math.abs(O.x-O.startX)>3||Math.abs(O.y-O.startY)>3),qt=Da(ft);!vt&&bt&&(O._vx.reset(),O._vy.reset(),h&&Q&&bn.delayedCall(.08,function(){if(Ua()-ee>300&&!ft.defaultPrevented){if(ft.target.click)ft.target.click();else if(Rt.createEvent){var zt=Rt.createEvent("MouseEvents");zt.initMouseEvent("click",!0,!0,ui,1,qt.screenX,qt.screenY,qt.clientX,qt.clientY,!1,!1,!1,!1,0,null),ft.target.dispatchEvent(zt)}}})),O.isDragging=O.isGesturing=O.isPressed=!1,u&&Dt&&!q&&Nt.restart(!0),st&&Yt(),p&&Dt&&p(O),x&&x(O,vt)}},ct=function(bt){return bt.touches&&bt.touches.length>1&&(O.isGesturing=!0)&&mt(bt,O.isDragging)},X=function(){return(O.isGesturing=!1)||L(O)},it=function(bt){if(!Et(bt)){var Dt=R(),vt=T();Ft((Dt-Y)*K,(vt-at)*K,1),Y=Dt,at=vt,u&&Nt.restart(!0)}},pt=function(bt){if(!Et(bt)){bt=Da(bt,h),F&&(P=!0);var Dt=(bt.deltaMode===1?l:bt.deltaMode===2?ui.innerHeight:1)*g;Ft(bt.deltaX*Dt,bt.deltaY*Dt,0),u&&!q&&Nt.restart(!0)}},_t=function(bt){if(!Et(bt)){var Dt=bt.clientX,vt=bt.clientY,qt=Dt-O.x,zt=vt-O.y;O.x=Dt,O.y=vt,nt=!0,u&&Nt.restart(!0),(qt||zt)&&V(qt,zt)}},Vt=function(bt){O.event=bt,H(O)},Pt=function(bt){O.event=bt,Z(O)},Zt=function(bt){return Et(bt)||Da(bt,h)&&N(O)};Nt=O._dc=bn.delayedCall(f||.25,$t).pause(),O.deltaX=O.deltaY=0,O._vx=Sc(0,50,!0),O._vy=Sc(0,50,!0),O.scrollX=R,O.scrollY=T,O.isDragging=O.isGesturing=O.isPressed=!1,Mg(this),O.enable=function(ft){return O.isEnabled||(Hn(ot?Rt:a,"scroll",Kf),o.indexOf("scroll")>=0&&Hn(ot?Rt:a,"scroll",it,Ct,j),o.indexOf("wheel")>=0&&Hn(a,"wheel",pt,Ct,j),(o.indexOf("touch")>=0&&vg||o.indexOf("pointer")>=0)&&(Hn(a,zi[0],xt,Ct,j),Hn(Rt,zi[2],I),Hn(Rt,zi[3],I),Q&&Hn(a,"click",Mt,!0,!0),N&&Hn(a,"click",Zt),mt&&Hn(Rt,"gesturestart",ct),L&&Hn(Rt,"gestureend",X),H&&Hn(a,Is+"enter",Vt),Z&&Hn(a,Is+"leave",Pt),W&&Hn(a,Is+"move",_t)),O.isEnabled=!0,O.isDragging=O.isGesturing=O.isPressed=nt=st=!1,O._vx.reset(),O._vy.reset(),Y=R(),at=T(),ft&&ft.type&&xt(ft),$&&$(O)),O},O.disable=function(){O.isEnabled&&(bo.filter(function(ft){return ft!==O&&Na(ft.target)}).length||Gn(ot?Rt:a,"scroll",Kf),O.isPressed&&(O._vx.reset(),O._vy.reset(),Gn(q?a:Rt,zi[1],rt,!0)),Gn(ot?Rt:a,"scroll",it,j),Gn(a,"wheel",pt,j),Gn(a,zi[0],xt,j),Gn(Rt,zi[2],I),Gn(Rt,zi[3],I),Gn(a,"click",Mt,!0),Gn(a,"click",Zt),Gn(Rt,"gesturestart",ct),Gn(Rt,"gestureend",X),Gn(a,Is+"enter",Vt),Gn(a,Is+"leave",Pt),Gn(a,Is+"move",_t),O.isEnabled=O.isPressed=O.isDragging=!1,ut&&ut(O))},O.kill=O.revert=function(){O.disable();var ft=bo.indexOf(O);ft>=0&&bo.splice(ft,1),_r===O&&(_r=0)},bo.push(O),q&&Na(a)&&(_r=O),O.enable(_)},ay(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Je.version="3.13.0";Je.create=function(r){return new Je(r)};Je.register=wg;Je.getAll=function(){return bo.slice()};Je.getById=function(r){return bo.filter(function(t){return t.vars.id===r})[0]};Sg()&&bn.registerPlugin(Je);/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ht,Ao,fe,Ie,pi,we,fd,Bc,Za,Ga,Oa,bc,Pn,Gc,sd,qn,Eg,Ag,Co,Hg,Qf,Wg,Xn,od,Xg,qg,$r,ad,dd,Ro,pd,zc,ld,jf,Tc=1,In=Date.now,td=In(),Ai=0,Ba=0,Cg=function(t,e,n){var i=di(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Rg=function(t,e){return e&&(!di(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},uy=function r(){return Ba&&requestAnimationFrame(r)},Pg=function(){return Gc=1},Ig=function(){return Gc=0},Qi=function(t){return t},za=function(t){return Math.round(t*1e5)/1e5||0},Yg=function(){return typeof window<"u"},Zg=function(){return Ht||Yg()&&(Ht=window.gsap)&&Ht.registerPlugin&&Ht},Os=function(t){return!!~fd.indexOf(t)},Jg=function(t){return(t==="Height"?pd:fe["inner"+t])||pi["client"+t]||we["client"+t]},$g=function(t){return vr(t,"getBoundingClientRect")||(Os(t)?function(){return Oc.width=fe.innerWidth,Oc.height=pd,Oc}:function(){return yr(t)})},fy=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=vr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Jg(s):t["client"+s])||0}},dy=function(t,e){return!e||~ki.indexOf(t)?$g(t):function(){return Oc}},ji=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=vr(t,n))?o()-$g(t)()[s]:Os(t)?(pi[n]||we[n])-Jg(i):t[n]-t["offset"+i])},wc=function(t,e){for(var n=0;n<Co.length;n+=3)(!e||~e.indexOf(Co[n+1]))&&t(Co[n],Co[n+1],Co[n+2])},di=function(t){return typeof t=="string"},Dn=function(t){return typeof t=="function"},ka=function(t){return typeof t=="number"},Ds=function(t){return typeof t=="object"},Fa=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},ed=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},wo=Math.abs,Kg="left",Qg="top",md="right",gd="bottom",Us="width",Ns="height",Ha="Right",Wa="Left",Xa="Top",qa="Bottom",nn="padding",wi="margin",Io="Width",_d="Height",an="px",Ei=function(t){return fe.getComputedStyle(t)},py=function(t){var e=Ei(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Dg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},yr=function(t,e){var n=e&&Ei(t)[sd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ht.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},kc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},jg=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},my=function(t){return function(e){return Ht.utils.snap(jg(t),e)}},xd=function(t){var e=Ht.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},gy=function(t){return function(e,n){return xd(jg(t))(e,n.direction)}},Ec=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},pn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},dn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ac=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Lg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Cc={toggleActions:"play",anticipatePin:0},Vc={top:0,left:0,center:.5,bottom:1,right:1},Lc=function(t,e){if(di(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Vc?Vc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Rc=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,u=s.fontSize,f=s.indent,d=s.fontWeight,g=Ie.createElement("div"),_=Os(n)||vr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?we:n,b=t.indexOf("start")!==-1,M=b?c:h,x="border-color:"+M+";font-size:"+u+";color:"+M+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(x+=(i===en?md:gd)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=b,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=x,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],Uc(g,0,i,b),g},Uc=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Io]=1,s["border"+a+Io]=0,s[n.p]=e+"px",Ht.set(t,s)},ue=[],cd={},Ja,Ug=function(){return In()-Ai>34&&(Ja||(Ja=requestAnimationFrame(Mr)))},Eo=function(){(!Xn||!Xn.isPressed||Xn.startX>we.clientWidth)&&(he.cache++,Xn?Ja||(Ja=requestAnimationFrame(Mr)):Mr(),Ai||zs("scrollStart"),Ai=In())},nd=function(){qg=fe.innerWidth,Xg=fe.innerHeight},Va=function(t){he.cache++,(t===!0||!Pn&&!Wg&&!Ie.fullscreenElement&&!Ie.webkitFullscreenElement&&(!od||qg!==fe.innerWidth||Math.abs(fe.innerHeight-Xg)>fe.innerHeight*.25))&&Bc.restart(!0)},Bs={},_y=[],t0=function r(){return dn(re,"scrollEnd",r)||Ls(!0)},zs=function(t){return Bs[t]&&Bs[t].map(function(e){return e()})||_y},fi=[],e0=function(t){for(var e=0;e<fi.length;e+=5)(!t||fi[e+4]&&fi[e+4].query===t)&&(fi[e].style.cssText=fi[e+1],fi[e].getBBox&&fi[e].setAttribute("transform",fi[e+2]||""),fi[e+3].uncache=1)},vd=function(t,e){var n;for(qn=0;qn<ue.length;qn++)n=ue[qn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));zc=!0,e&&e0(e),e||zs("revert")},n0=function(t,e){he.cache++,(e||!Yn)&&he.forEach(function(n){return Dn(n)&&n.cacheID++&&(n.rec=0)}),di(t)&&(fe.history.scrollRestoration=dd=t)},Yn,Fs=0,Ng,xy=function(){if(Ng!==Fs){var t=Ng=Fs;requestAnimationFrame(function(){return t===Fs&&Ls(!0)})}},i0=function(){we.appendChild(Ro),pd=!Xn&&Ro.offsetHeight||fe.innerHeight,we.removeChild(Ro)},Fg=function(t){return Za(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Ls=function(t,e){if(pi=Ie.documentElement,we=Ie.body,fd=[fe,Ie,pi,we],Ai&&!t&&!zc){pn(re,"scrollEnd",t0);return}i0(),Yn=re.isRefreshing=!0,he.forEach(function(i){return Dn(i)&&++i.cacheID&&(i.rec=i())});var n=zs("refreshInit");Hg&&re.sort(),e||vd(),he.forEach(function(i){Dn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ue.slice(0).forEach(function(i){return i.refresh()}),zc=!1,ue.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),ld=1,Fg(!0),ue.forEach(function(i){var s=ji(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Fg(!1),ld=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),he.forEach(function(i){Dn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),n0(dd,1),Bc.pause(),Fs++,Yn=2,Mr(2),ue.forEach(function(i){return Dn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Yn=re.isRefreshing=!1,zs("refresh")},hd=0,Nc=1,Ya,Mr=function(t){if(t===2||!Yn&&!zc){re.isUpdating=!0,Ya&&Ya.update(0);var e=ue.length,n=In(),i=n-td>=50,s=e&&ue[0].scroll();if(Nc=hd>s?-1:1,Yn||(hd=s),i&&(Ai&&!Gc&&n-Ai>200&&(Ai=0,zs("scrollEnd")),Oa=td,td=n),Nc<0){for(qn=e;qn-- >0;)ue[qn]&&ue[qn].update(0,i);Nc=1}else for(qn=0;qn<e;qn++)ue[qn]&&ue[qn].update(0,i);re.isUpdating=!1}Ja=0},ud=[Kg,Qg,gd,md,wi+qa,wi+Ha,wi+Xa,wi+Wa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Fc=ud.concat([Us,Ns,"boxSizing","max"+Io,"max"+_d,"position",wi,nn,nn+Xa,nn+Ha,nn+qa,nn+Wa]),vy=function(t,e,n){Po(n);var i=t._gsap;if(i.spacerIsNative)Po(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},id=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=ud.length,o=e.style,a=t.style,l;s--;)l=ud[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[gd]=a[md]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Us]=kc(t,Rn)+an,o[Ns]=kc(t,en)+an,o[nn]=a[wi]=a[Qg]=a[Kg]="0",Po(i),a[Us]=a["max"+Io]=n[Us],a[Ns]=a["max"+_d]=n[Ns],a[nn]=n[nn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},yy=/([A-Z])/g,Po=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ht.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(yy,"-$1").toLowerCase())}},Pc=function(t){for(var e=Fc.length,n=t.style,i=[],s=0;s<e;s++)i.push(Fc[s],n[Fc[s]]);return i.t=t,i},My=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Oc={left:0,top:0},Og=function(t,e,n,i,s,o,a,l,c,h,u,f,d,g){Dn(t)&&(t=t(l)),di(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Lc("0"+t.substr(3),n):0));var _=d?d.time():0,m,p,b;if(d&&d.seek(0),isNaN(t)||(t=+t),ka(t))d&&(t=Ht.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,t)),a&&Uc(a,n,i,!0);else{Dn(e)&&(e=e(l));var M=(t||"0").split(" "),x,A,v,w;b=Wn(e,l)||we,x=yr(b)||{},(!x||!x.left&&!x.top)&&Ei(b).display==="none"&&(w=b.style.display,b.style.display="block",x=yr(b),w?b.style.display=w:b.style.removeProperty("display")),A=Lc(M[0],x[i.d]),v=Lc(M[1]||"0",n),t=x[i.p]-c[i.p]-h+A+s-v,a&&Uc(a,v,i,n-v<20||a._isStart&&v>20),n-=n-v}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var C=t+n,S=o._isStart;m="scroll"+i.d2,Uc(o,C,i,S&&C>20||!S&&(u?Math.max(we[m],pi[m]):o.parentNode[m])<=C+1),u&&(c=yr(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+an))}return d&&b&&(m=yr(b),d.seek(f),p=yr(b),d._caScrollDist=m[i.p]-p[i.p],t=t/d._caScrollDist*f),d&&d.seek(_),d?t:Math.round(t)},Sy=/(webkit|moz|length|cssText|inset)/i,Bg=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===we){t._stOrig=s.cssText,a=Ei(t);for(o in a)!+o&&!Sy.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ht.core.getCache(t).uncache=1,e.appendChild(t)}},r0=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Ic=function(t,e,n){var i={};i[e.p]="+="+n,Ht.set(t,i)},zg=function(t,e){var n=xr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,u){var f=o.tween,d=l.onComplete,g={};c=c||n();var _=r0(n,c,function(){f.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+h*f.ratio+u*f.ratio*f.ratio)},l.onUpdate=function(){he.cache++,o.tween&&Mr()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Ht.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},pn(t,"wheel",n.wheelHandler),re.isTouch&&pn(t,"touchmove",n.wheelHandler),s},re=function(){function r(e,n){Ao||r.register(Ht)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ad(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ba){this.update=this.refresh=this.kill=Qi;return}n=Dg(di(n)||ka(n)||n.nodeType?{trigger:n}:n,Cc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,u=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,b=s.onSnapComplete,M=s.once,x=s.snap,A=s.pinReparent,v=s.pinSpacer,w=s.containerAnimation,C=s.fastScrollEnd,S=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Rn:en,D=!u&&u!==0,U=Wn(n.scroller||fe),B=Ht.core.getCache(U),H=Os(U),Z=("pinType"in n?n.pinType:vr(U,"pinType")||H&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],et=D&&n.toggleActions.split(" "),q="markers"in n?n.markers:Cc.markers,mt=H?0:parseFloat(Ei(U)["border"+y.p2+Io])||0,L=this,F=n.onRefreshInit&&function(){return n.onRefreshInit(L)},$=fy(U,H,y),ut=dy(U,H),N=0,K=0,j=0,Q=xr(U,y),dt,Tt,St,Nt,st,nt,P,Lt,gt,O,yt,Xt,Ct,R,T,Y,at,lt,ot,Rt,wt,It,ee,Mt,Et,$t,Yt,Ft,V,rt,xt,I,ct,X,it,pt,_t,Vt,Pt;if(L._startClamp=L._endClamp=!1,L._dir=y,m*=45,L.scroller=U,L.scroll=w?w.time.bind(w):Q,Nt=Q(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(Hg=1,n.refreshPriority===-9999&&(Ya=L)),B.tweenScroll=B.tweenScroll||{top:zg(U,en),left:zg(U,Rn)},L.tweenTo=dt=B.tweenScroll[y.p],L.scrubDuration=function(vt){ct=ka(vt)&&vt,ct?I?I.duration(vt):I=Ht.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ct,paused:!0,onComplete:function(){return p&&p(L)}}):(I&&I.progress(1).kill(),I=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(u),rt=0,l||(l=i.vars.id)),x&&((!Ds(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in we.style&&Ht.set(H?[we,pi]:U,{scrollBehavior:"auto"}),he.forEach(function(vt){return Dn(vt)&&vt.target===(H?Ie.scrollingElement||pi:U)&&(vt.smooth=!1)}),St=Dn(x.snapTo)?x.snapTo:x.snapTo==="labels"?my(i):x.snapTo==="labelsDirectional"?gy(i):x.directional!==!1?function(vt,qt){return xd(x.snapTo)(vt,In()-K<500?0:qt.direction)}:Ht.utils.snap(x.snapTo),X=x.duration||{min:.1,max:2},X=Ds(X)?Ga(X.min,X.max):Ga(X,X),it=Ht.delayedCall(x.delay||ct/2||.1,function(){var vt=Q(),qt=In()-K<500,zt=dt.tween;if((qt||Math.abs(L.getVelocity())<10)&&!zt&&!Gc&&N!==vt){var Gt=(vt-nt)/R,te=i&&!D?i.totalProgress():Gt,Wt=qt?0:(te-xt)/(In()-Oa)*1e3||0,oe=Ht.utils.clamp(-Gt,1-Gt,wo(Wt/2)*Wt/.185),me=Gt+(x.inertia===!1?0:oe),le,ge,ce=x,sn=ce.onStart,Se=ce.onInterrupt,fn=ce.onComplete;if(le=St(me,L),ka(le)||(le=me),ge=Math.max(0,Math.round(nt+le*R)),vt<=P&&vt>=nt&&ge!==vt){if(zt&&!zt._initted&&zt.data<=wo(ge-vt))return;x.inertia===!1&&(oe=le-Gt),dt(ge,{duration:X(wo(Math.max(wo(me-te),wo(le-te))*.185/Wt/.05||0)),ease:x.ease||"power3",data:wo(ge-vt),onInterrupt:function(){return it.restart(!0)&&Se&&Se(L)},onComplete:function(){L.update(),N=Q(),i&&!D&&(I?I.resetTo("totalProgress",le,i._tTime/i._tDur):i.progress(le)),rt=xt=i&&!D?i.totalProgress():L.progress,b&&b(L),fn&&fn(L)}},vt,oe*R,ge-vt-oe*R),sn&&sn(L,dt.tween)}}else L.isActive&&N!==vt&&it.restart(!0)}).pause()),l&&(cd[l]=L),f=L.trigger=Wn(f||d!==!0&&d),Pt=f&&f._gsap&&f._gsap.stRevert,Pt&&(Pt=Pt(L)),d=d===!0?f:Wn(d),di(a)&&(a={targets:f,className:a}),d&&(g===!1||g===wi||(g=!g&&d.parentNode&&d.parentNode.style&&Ei(d.parentNode).display==="flex"?!1:nn),L.pin=d,Tt=Ht.core.getCache(d),Tt.spacer?T=Tt.pinState:(v&&(v=Wn(v),v&&!v.nodeType&&(v=v.current||v.nativeElement),Tt.spacerIsNative=!!v,v&&(Tt.spacerState=Pc(v))),Tt.spacer=lt=v||Ie.createElement("div"),lt.classList.add("pin-spacer"),l&&lt.classList.add("pin-spacer-"+l),Tt.pinState=T=Pc(d)),n.force3D!==!1&&Ht.set(d,{force3D:!0}),L.spacer=lt=Tt.spacer,V=Ei(d),Mt=V[g+y.os2],Rt=Ht.getProperty(d),wt=Ht.quickSetter(d,y.a,an),id(d,lt,V),at=Pc(d)),q){Xt=Ds(q)?Dg(q,Lg):Lg,O=Rc("scroller-start",l,U,y,Xt,0),yt=Rc("scroller-end",l,U,y,Xt,0,O),ot=O["offset"+y.op.d2];var Zt=Wn(vr(U,"content")||U);Lt=this.markerStart=Rc("start",l,Zt,y,Xt,ot,0,w),gt=this.markerEnd=Rc("end",l,Zt,y,Xt,ot,0,w),w&&(Vt=Ht.quickSetter([Lt,gt],y.a,an)),!Z&&!(ki.length&&vr(U,"fixedMarkers")===!0)&&(py(H?we:U),Ht.set([O,yt],{force3D:!0}),$t=Ht.quickSetter(O,y.a,an),Ft=Ht.quickSetter(yt,y.a,an))}if(w){var ft=w.vars.onUpdate,bt=w.vars.onUpdateParams;w.eventCallback("onUpdate",function(){L.update(0,0,1),ft&&ft.apply(w,bt||[])})}if(L.previous=function(){return ue[ue.indexOf(L)-1]},L.next=function(){return ue[ue.indexOf(L)+1]},L.revert=function(vt,qt){if(!qt)return L.kill(!0);var zt=vt!==!1||!L.enabled,Gt=Pn;zt!==L.isReverted&&(zt&&(pt=Math.max(Q(),L.scroll.rec||0),j=L.progress,_t=i&&i.progress()),Lt&&[Lt,gt,O,yt].forEach(function(te){return te.style.display=zt?"none":"block"}),zt&&(Pn=L,L.update(zt)),d&&(!A||!L.isActive)&&(zt?vy(d,lt,T):id(d,lt,Ei(d),Et)),zt||L.update(zt),Pn=Gt,L.isReverted=zt)},L.refresh=function(vt,qt,zt,Gt){if(!((Pn||!L.enabled)&&!qt)){if(d&&vt&&Ai){pn(r,"scrollEnd",t0);return}!Yn&&F&&F(L),Pn=L,dt.tween&&!zt&&(dt.tween.kill(),dt.tween=0),I&&I.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren&&i.getChildren(!0,!0,!1).forEach(function(ne){return ne.vars.immediateRender&&ne.render(0,!0,!0)})),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var te=$(),Wt=ut(),oe=w?w.duration():ji(U,y),me=R<=.01||!R,le=0,ge=Gt||0,ce=Ds(zt)?zt.end:n.end,sn=n.endTrigger||f,Se=Ds(zt)?zt.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),fn=L.pinnedContainer=n.pinnedContainer&&Wn(n.pinnedContainer,L),Bn=f&&Math.max(0,ue.indexOf(L))||0,Be=Bn,ze,E,G,tt,J,k,ht,Ut,Bt,kt,Kt,Qt,Jt;for(q&&Ds(zt)&&(Qt=Ht.getProperty(O,y.p),Jt=Ht.getProperty(yt,y.p));Be-- >0;)k=ue[Be],k.end||k.refresh(0,1)||(Pn=L),ht=k.pin,ht&&(ht===f||ht===d||ht===fn)&&!k.isReverted&&(kt||(kt=[]),kt.unshift(k),k.revert(!0,!0)),k!==ue[Be]&&(Bn--,Be--);for(Dn(Se)&&(Se=Se(L)),Se=Cg(Se,"start",L),nt=Og(Se,f,te,y,Q(),Lt,O,L,Wt,mt,Z,oe,w,L._startClamp&&"_startClamp")||(d?-.001:0),Dn(ce)&&(ce=ce(L)),di(ce)&&!ce.indexOf("+=")&&(~ce.indexOf(" ")?ce=(di(Se)?Se.split(" ")[0]:"")+ce:(le=Lc(ce.substr(2),te),ce=di(Se)?Se:(w?Ht.utils.mapRange(0,w.duration(),w.scrollTrigger.start,w.scrollTrigger.end,nt):nt)+le,sn=f)),ce=Cg(ce,"end",L),P=Math.max(nt,Og(ce||(sn?"100% 0":oe),sn,te,y,Q()+le,gt,yt,L,Wt,mt,Z,oe,w,L._endClamp&&"_endClamp"))||-.001,le=0,Be=Bn;Be--;)k=ue[Be],ht=k.pin,ht&&k.start-k._pinPush<=nt&&!w&&k.end>0&&(ze=k.end-(L._startClamp?Math.max(0,k.start):k.start),(ht===f&&k.start-k._pinPush<nt||ht===fn)&&isNaN(Se)&&(le+=ze*(1-k.progress)),ht===d&&(ge+=ze));if(nt+=le,P+=le,L._startClamp&&(L._startClamp+=le),L._endClamp&&!Yn&&(L._endClamp=P||-.001,P=Math.min(P,ji(U,y))),R=P-nt||(nt-=.01)&&.001,me&&(j=Ht.utils.clamp(0,1,Ht.utils.normalize(nt,P,pt))),L._pinPush=ge,Lt&&le&&(ze={},ze[y.a]="+="+le,fn&&(ze[y.p]="-="+Q()),Ht.set([Lt,gt],ze)),d&&!(ld&&L.end>=ji(U,y)))ze=Ei(d),tt=y===en,G=Q(),It=parseFloat(Rt(y.a))+ge,!oe&&P>1&&(Kt=(H?Ie.scrollingElement||pi:U).style,Kt={style:Kt,value:Kt["overflow"+y.a.toUpperCase()]},H&&Ei(we)["overflow"+y.a.toUpperCase()]!=="scroll"&&(Kt.style["overflow"+y.a.toUpperCase()]="scroll")),id(d,lt,ze),at=Pc(d),E=yr(d,!0),Ut=Z&&xr(U,tt?Rn:en)(),g?(Et=[g+y.os2,R+ge+an],Et.t=lt,Be=g===nn?kc(d,y)+R+ge:0,Be&&(Et.push(y.d,Be+an),lt.style.flexBasis!=="auto"&&(lt.style.flexBasis=Be+an)),Po(Et),fn&&ue.forEach(function(ne){ne.pin===fn&&ne.vars.pinSpacing!==!1&&(ne._subPinOffset=!0)}),Z&&Q(pt)):(Be=kc(d,y),Be&&lt.style.flexBasis!=="auto"&&(lt.style.flexBasis=Be+an)),Z&&(J={top:E.top+(tt?G-nt:Ut)+an,left:E.left+(tt?Ut:G-nt)+an,boxSizing:"border-box",position:"fixed"},J[Us]=J["max"+Io]=Math.ceil(E.width)+an,J[Ns]=J["max"+_d]=Math.ceil(E.height)+an,J[wi]=J[wi+Xa]=J[wi+Ha]=J[wi+qa]=J[wi+Wa]="0",J[nn]=ze[nn],J[nn+Xa]=ze[nn+Xa],J[nn+Ha]=ze[nn+Ha],J[nn+qa]=ze[nn+qa],J[nn+Wa]=ze[nn+Wa],Y=My(T,J,A),Yn&&Q(0)),i?(Bt=i._initted,Qf(1),i.render(i.duration(),!0,!0),ee=Rt(y.a)-It+R+ge,Yt=Math.abs(R-ee)>1,Z&&Yt&&Y.splice(Y.length-2,2),i.render(0,!0,!0),Bt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Qf(0)):ee=R,Kt&&(Kt.value?Kt.style["overflow"+y.a.toUpperCase()]=Kt.value:Kt.style.removeProperty("overflow-"+y.a));else if(f&&Q()&&!w)for(E=f.parentNode;E&&E!==we;)E._pinOffset&&(nt-=E._pinOffset,P-=E._pinOffset),E=E.parentNode;kt&&kt.forEach(function(ne){return ne.revert(!1,!0)}),L.start=nt,L.end=P,Nt=st=Yn?pt:Q(),!w&&!Yn&&(Nt<pt&&Q(pt),L.scroll.rec=0),L.revert(!1,!0),K=In(),it&&(N=-1,it.restart(!0)),Pn=0,i&&D&&(i._initted||_t)&&i.progress()!==_t&&i.progress(_t||0,!0).render(i.time(),!0,!0),(me||j!==L.progress||w||_||i&&!i._initted)&&(i&&!D&&(i._initted||j||i.vars.immediateRender!==!1)&&i.totalProgress(w&&nt<-.001&&!j?Ht.utils.normalize(nt,P,0):j,!0),L.progress=me||(Nt-nt)/R===j?0:j),d&&g&&(lt._pinOffset=Math.round(L.progress*ee)),I&&I.invalidate(),isNaN(Qt)||(Qt-=Ht.getProperty(O,y.p),Jt-=Ht.getProperty(yt,y.p),Ic(O,y,Qt),Ic(Lt,y,Qt-(Gt||0)),Ic(yt,y,Jt),Ic(gt,y,Jt-(Gt||0))),me&&!Yn&&L.update(),h&&!Yn&&!Ct&&(Ct=!0,h(L),Ct=!1)}},L.getVelocity=function(){return(Q()-st)/(In()-Oa)*1e3||0},L.endAnimation=function(){Fa(L.callbackAnimation),i&&(I?I.progress(1):i.paused()?D||Fa(i,L.direction<0,1):Fa(i,i.reversed()))},L.labelToScroll=function(vt){return i&&i.labels&&(nt||L.refresh()||nt)+i.labels[vt]/i.duration()*R||0},L.getTrailing=function(vt){var qt=ue.indexOf(L),zt=L.direction>0?ue.slice(0,qt).reverse():ue.slice(qt+1);return(di(vt)?zt.filter(function(Gt){return Gt.vars.preventOverlaps===vt}):zt).filter(function(Gt){return L.direction>0?Gt.end<=nt:Gt.start>=P})},L.update=function(vt,qt,zt){if(!(w&&!zt&&!vt)){var Gt=Yn===!0?pt:L.scroll(),te=vt?0:(Gt-nt)/R,Wt=te<0?0:te>1?1:te||0,oe=L.progress,me,le,ge,ce,sn,Se,fn,Bn;if(qt&&(st=Nt,Nt=w?Q():Gt,x&&(xt=rt,rt=i&&!D?i.totalProgress():Wt)),m&&d&&!Pn&&!Tc&&Ai&&(!Wt&&nt<Gt+(Gt-st)/(In()-Oa)*m?Wt=1e-4:Wt===1&&P>Gt+(Gt-st)/(In()-Oa)*m&&(Wt=.9999)),Wt!==oe&&L.enabled){if(me=L.isActive=!!Wt&&Wt<1,le=!!oe&&oe<1,Se=me!==le,sn=Se||!!Wt!=!!oe,L.direction=Wt>oe?1:-1,L.progress=Wt,sn&&!Pn&&(ge=Wt&&!oe?0:Wt===1?1:oe===1?2:3,D&&(ce=!Se&&et[ge+1]!=="none"&&et[ge+1]||et[ge],Bn=i&&(ce==="complete"||ce==="reset"||ce in i))),S&&(Se||Bn)&&(Bn||u||!i)&&(Dn(S)?S(L):L.getTrailing(S).forEach(function(G){return G.endAnimation()})),D||(I&&!Pn&&!Tc?(I._dp._time-I._start!==I._time&&I.render(I._dp._time-I._start),I.resetTo?I.resetTo("totalProgress",Wt,i._tTime/i._tDur):(I.vars.totalProgress=Wt,I.invalidate().restart())):i&&i.totalProgress(Wt,!!(Pn&&(K||vt)))),d){if(vt&&g&&(lt.style[g+y.os2]=Mt),!Z)wt(za(It+ee*Wt));else if(sn){if(fn=!vt&&Wt>oe&&P+1>Gt&&Gt+1>=ji(U,y),A)if(!vt&&(me||fn)){var Be=yr(d,!0),ze=Gt-nt;Bg(d,we,Be.top+(y===en?ze:0)+an,Be.left+(y===en?0:ze)+an)}else Bg(d,lt);Po(me||fn?Y:at),Yt&&Wt<1&&me||wt(It+(Wt===1&&!fn?ee:0))}}x&&!dt.tween&&!Pn&&!Tc&&it.restart(!0),a&&(Se||M&&Wt&&(Wt<1||!jf))&&Za(a.targets).forEach(function(G){return G.classList[me||M?"add":"remove"](a.className)}),o&&!D&&!vt&&o(L),sn&&!Pn?(D&&(Bn&&(ce==="complete"?i.pause().totalProgress(1):ce==="reset"?i.restart(!0).pause():ce==="restart"?i.restart(!0):i[ce]()),o&&o(L)),(Se||!jf)&&(c&&Se&&ed(L,c),W[ge]&&ed(L,W[ge]),M&&(Wt===1?L.kill(!1,1):W[ge]=0),Se||(ge=Wt===1?1:3,W[ge]&&ed(L,W[ge]))),C&&!me&&Math.abs(L.getVelocity())>(ka(C)?C:2500)&&(Fa(L.callbackAnimation),I?I.progress(1):Fa(i,ce==="reverse"?1:!Wt,1))):D&&o&&!Pn&&o(L)}if(Ft){var E=w?Gt/w.duration()*(w._caScrollDist||0):Gt;$t(E+(O._isFlipped?1:0)),Ft(E)}Vt&&Vt(-Gt/w.duration()*(w._caScrollDist||0))}},L.enable=function(vt,qt){L.enabled||(L.enabled=!0,pn(U,"resize",Va),H||pn(U,"scroll",Eo),F&&pn(r,"refreshInit",F),vt!==!1&&(L.progress=j=0,Nt=st=N=Q()),qt!==!1&&L.refresh())},L.getTween=function(vt){return vt&&dt?dt.tween:I},L.setPositions=function(vt,qt,zt,Gt){if(w){var te=w.scrollTrigger,Wt=w.duration(),oe=te.end-te.start;vt=te.start+oe*vt/Wt,qt=te.start+oe*qt/Wt}L.refresh(!1,!1,{start:Rg(vt,zt&&!!L._startClamp),end:Rg(qt,zt&&!!L._endClamp)},Gt),L.update()},L.adjustPinSpacing=function(vt){if(Et&&vt){var qt=Et.indexOf(y.d)+1;Et[qt]=parseFloat(Et[qt])+vt+an,Et[1]=parseFloat(Et[1])+vt+an,Po(Et)}},L.disable=function(vt,qt){if(L.enabled&&(vt!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,qt||I&&I.pause(),pt=0,Tt&&(Tt.uncache=1),F&&dn(r,"refreshInit",F),it&&(it.pause(),dt.tween&&dt.tween.kill()&&(dt.tween=0)),!H)){for(var zt=ue.length;zt--;)if(ue[zt].scroller===U&&ue[zt]!==L)return;dn(U,"resize",Va),H||dn(U,"scroll",Eo)}},L.kill=function(vt,qt){L.disable(vt,qt),I&&!qt&&I.kill(),l&&delete cd[l];var zt=ue.indexOf(L);zt>=0&&ue.splice(zt,1),zt===qn&&Nc>0&&qn--,zt=0,ue.forEach(function(Gt){return Gt.scroller===L.scroller&&(zt=1)}),zt||Yn||(L.scroll.rec=0),i&&(i.scrollTrigger=null,vt&&i.revert({kill:!1}),qt||i.kill()),Lt&&[Lt,gt,O,yt].forEach(function(Gt){return Gt.parentNode&&Gt.parentNode.removeChild(Gt)}),Ya===L&&(Ya=0),d&&(Tt&&(Tt.uncache=1),zt=0,ue.forEach(function(Gt){return Gt.pin===d&&zt++}),zt||(Tt.spacer=0)),n.onKill&&n.onKill(L)},ue.push(L),L.enable(!1,!1),Pt&&Pt(L),i&&i.add&&!R){var Dt=L.update;L.update=function(){L.update=Dt,he.cache++,nt||P||L.refresh()},Ht.delayedCall(.01,L.update),R=.01,nt=P=0}else L.refresh();d&&xy()},r.register=function(n){return Ao||(Ht=n||Zg(),Yg()&&window.document&&r.enable(),Ao=Ba),Ao},r.defaults=function(n){if(n)for(var i in n)Cc[i]=n[i];return Cc},r.disable=function(n,i){Ba=0,ue.forEach(function(o){return o[i?"kill":"disable"](n)}),dn(fe,"wheel",Eo),dn(Ie,"scroll",Eo),clearInterval(bc),dn(Ie,"touchcancel",Qi),dn(we,"touchstart",Qi),Ec(dn,Ie,"pointerdown,touchstart,mousedown",Pg),Ec(dn,Ie,"pointerup,touchend,mouseup",Ig),Bc.kill(),wc(dn);for(var s=0;s<he.length;s+=3)Ac(dn,he[s],he[s+1]),Ac(dn,he[s],he[s+2])},r.enable=function(){if(fe=window,Ie=document,pi=Ie.documentElement,we=Ie.body,Ht&&(Za=Ht.utils.toArray,Ga=Ht.utils.clamp,ad=Ht.core.context||Qi,Qf=Ht.core.suppressOverwrites||Qi,dd=fe.history.scrollRestoration||"auto",hd=fe.pageYOffset||0,Ht.core.globals("ScrollTrigger",r),we)){Ba=1,Ro=document.createElement("div"),Ro.style.height="100vh",Ro.style.position="absolute",i0(),uy(),Je.register(Ht),r.isTouch=Je.isTouch,$r=Je.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),od=Je.isTouch===1,pn(fe,"wheel",Eo),fd=[fe,Ie,pi,we],Ht.matchMedia?(r.matchMedia=function(c){var h=Ht.matchMedia(),u;for(u in c)h.add(u,c[u]);return h},Ht.addEventListener("matchMediaInit",function(){return vd()}),Ht.addEventListener("matchMediaRevert",function(){return e0()}),Ht.addEventListener("matchMedia",function(){Ls(0,1),zs("matchMedia")}),Ht.matchMedia().add("(orientation: portrait)",function(){return nd(),nd})):console.warn("Requires GSAP 3.11.0 or later"),nd(),pn(Ie,"scroll",Eo);var n=we.hasAttribute("style"),i=we.style,s=i.borderTopStyle,o=Ht.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=yr(we),en.m=Math.round(a.top+en.sc())||0,Rn.m=Math.round(a.left+Rn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(we.setAttribute("style",""),we.removeAttribute("style")),bc=setInterval(Ug,250),Ht.delayedCall(.5,function(){return Tc=0}),pn(Ie,"touchcancel",Qi),pn(we,"touchstart",Qi),Ec(pn,Ie,"pointerdown,touchstart,mousedown",Pg),Ec(pn,Ie,"pointerup,touchend,mouseup",Ig),sd=Ht.utils.checkPrefix("transform"),Fc.push(sd),Ao=In(),Bc=Ht.delayedCall(.2,Ls).pause(),Co=[Ie,"visibilitychange",function(){var c=fe.innerWidth,h=fe.innerHeight;Ie.hidden?(Eg=c,Ag=h):(Eg!==c||Ag!==h)&&Va()},Ie,"DOMContentLoaded",Ls,fe,"load",Ls,fe,"resize",Va],wc(pn),ue.forEach(function(c){return c.enable(0,1)}),l=0;l<he.length;l+=3)Ac(dn,he[l],he[l+1]),Ac(dn,he[l],he[l+2])}},r.config=function(n){"limitCallbacks"in n&&(jf=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(bc)||(bc=i)&&setInterval(Ug,i),"ignoreMobileResize"in n&&(od=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(wc(dn)||wc(pn,n.autoRefreshEvents||"none"),Wg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Wn(n),o=he.indexOf(s),a=Os(s);~o&&he.splice(o,a?6:2),i&&(a?ki.unshift(fe,i,we,i,pi,i):ki.unshift(s,i))},r.clearMatchMedia=function(n){ue.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(di(n)?Wn(n):n).getBoundingClientRect(),a=o[s?Us:Ns]*i||0;return s?o.right-a>0&&o.left+a<fe.innerWidth:o.bottom-a>0&&o.top+a<fe.innerHeight},r.positionInViewport=function(n,i,s){di(n)&&(n=Wn(n));var o=n.getBoundingClientRect(),a=o[s?Us:Ns],l=i==null?a/2:i in Vc?Vc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/fe.innerWidth:(o.top+l)/fe.innerHeight},r.killAll=function(n){if(ue.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Bs.killAll||[];Bs={},i.forEach(function(s){return s()})}},r}();re.version="3.13.0";re.saveStyles=function(r){return r?Za(r).forEach(function(t){if(t&&t.style){var e=fi.indexOf(t);e>=0&&fi.splice(e,5),fi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ht.core.getCache(t),ad())}}):fi};re.revert=function(r,t){return vd(!r,t)};re.create=function(r,t){return new re(r,t)};re.refresh=function(r){return r?Va(!0):(Ao||re.register())&&Ls(!0)};re.update=function(r){return++he.cache&&Mr(r===!0?2:0)};re.clearScrollMemory=n0;re.maxScroll=function(r,t){return ji(r,t?Rn:en)};re.getScrollFunc=function(r,t){return xr(Wn(r),t?Rn:en)};re.getById=function(r){return cd[r]};re.getAll=function(){return ue.filter(function(r){return r.vars.id!=="ScrollSmoother"})};re.isScrolling=function(){return!!Ai};re.snapDirectional=xd;re.addEventListener=function(r,t){var e=Bs[r]||(Bs[r]=[]);~e.indexOf(t)||e.push(t)};re.removeEventListener=function(r,t){var e=Bs[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};re.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var u=[],f=[],d=Ht.delayedCall(i,function(){h(u,f),u=[],f=[]}).pause();return function(g){u.length||d.restart(!0),u.push(g.trigger),f.push(g),s<=u.length&&d.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Dn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Dn(s)&&(s=s(),pn(re,"refresh",function(){return s=t.batchMax()})),Za(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(re.create(c))}),e};var kg=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},rd=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Je.isTouch?" pinch-zoom":""):"none",t===pi&&r(we,e)},Dc={auto:1,scroll:1},by=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ht.core.getCache(s),a=In(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==we&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Dc[(l=Ei(s)).overflowY]||Dc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Os(s)&&(Dc[(l=Ei(s)).overflowY]||Dc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},s0=function(t,e,n,i){return Je.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&by,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&pn(Ie,Je.eventTypes[0],Gg,!1,!0)},onDisable:function(){return dn(Ie,Je.eventTypes[0],Gg,!0)}})},Ty=/(input|label|select|textarea)/i,Vg,Gg=function(t){var e=Ty.test(t.target.tagName);(e||Vg)&&(t._gsapAllow=!0,Vg=e)},wy=function(t){Ds(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Wn(t.target)||pi,h=Ht.core.globals().ScrollSmoother,u=h&&h.get(),f=$r&&(t.content&&Wn(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),d=xr(c,en),g=xr(c,Rn),_=1,m=(Je.isTouch&&fe.visualViewport?fe.visualViewport.scale*fe.visualViewport.width:fe.outerWidth)/fe.innerWidth,p=0,b=Dn(i)?function(){return i(a)}:function(){return i||2.8},M,x,A=s0(c,t.type,!0,s),v=function(){return x=!1},w=Qi,C=Qi,S=function(){l=ji(c,en),C=Ga($r?1:0,l),n&&(w=Ga(0,ji(c,Rn))),M=Fs},y=function(){f._gsap.y=za(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},D=function(){if(x){requestAnimationFrame(v);var q=za(a.deltaY/2),mt=C(d.v-q);if(f&&mt!==d.v+d.offset){d.offset=mt-d.v;var L=za((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",d.cacheID=he.cache,Mr()}return!0}d.offset&&y(),x=!0},U,B,H,Z,W=function(){S(),U.isActive()&&U.vars.scrollY>l&&(d()>l?U.progress(1)&&d(l):U.resetTo("scrollY",l))};return f&&Ht.set(f,{y:"+=0"}),t.ignoreCheck=function(et){return $r&&et.type==="touchmove"&&D(et)||_>1.05&&et.type!=="touchstart"||a.isGesturing||et.touches&&et.touches.length>1},t.onPress=function(){x=!1;var et=_;_=za((fe.visualViewport&&fe.visualViewport.scale||1)/m),U.pause(),et!==_&&rd(c,_>1.01?!0:n?!1:"x"),B=g(),H=d(),S(),M=Fs},t.onRelease=t.onGestureStart=function(et,q){if(d.offset&&y(),!q)Z.restart(!0);else{he.cache++;var mt=b(),L,F;n&&(L=g(),F=L+mt*.05*-et.velocityX/.227,mt*=kg(g,L,F,ji(c,Rn)),U.vars.scrollX=w(F)),L=d(),F=L+mt*.05*-et.velocityY/.227,mt*=kg(d,L,F,ji(c,en)),U.vars.scrollY=C(F),U.invalidate().duration(mt).play(.01),($r&&U.vars.scrollY>=l||L>=l-1)&&Ht.to({},{onUpdate:W,duration:mt})}o&&o(et)},t.onWheel=function(){U._ts&&U.pause(),In()-p>1e3&&(M=0,p=In())},t.onChange=function(et,q,mt,L,F){if(Fs!==M&&S(),q&&n&&g(w(L[2]===q?B+(et.startX-et.x):g()+q-L[1])),mt){d.offset&&y();var $=F[2]===mt,ut=$?H+et.startY-et.y:d()+mt-F[1],N=C(ut);$&&ut!==N&&(H+=N-ut),d(N)}(mt||q)&&Mr()},t.onEnable=function(){rd(c,n?!1:"x"),re.addEventListener("refresh",W),pn(fe,"resize",W),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),A.enable()},t.onDisable=function(){rd(c,!0),dn(fe,"resize",W),re.removeEventListener("refresh",W),A.kill()},t.lockAxis=t.lockAxis!==!1,a=new Je(t),a.iOS=$r,$r&&!d()&&d(1),$r&&Ht.ticker.add(Qi),Z=a._dc,U=Ht.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:r0(d,d(),function(){return U.pause()})},onUpdate:Mr,onComplete:Z.vars.onComplete}),a};re.sort=function(r){if(Dn(r))return ue.sort(r);var t=fe.pageYOffset||0;return re.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+fe.innerHeight}),ue.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};re.observe=function(r){return new Je(r)};re.normalizeScroll=function(r){if(typeof r>"u")return Xn;if(r===!0&&Xn)return Xn.enable();if(r===!1){Xn&&Xn.kill(),Xn=r;return}var t=r instanceof Je?r:wy(r);return Xn&&Xn.target===t.target&&Xn.kill(),Os(t.target)&&(Xn=t),t};re.core={_getVelocityProp:Sc,_inputObserver:s0,_scrollers:he,_proxies:ki,bridge:{ss:function(){Ai||zs("scrollStart"),Ai=In()},ref:function(){return Pn}}};Zg()&&Ht.registerPlugin(re);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hh="174";var I0=0,ip=1,D0=2;var rp=1,Wh=2,sr=3,Ir=0,Jn=1,oi=2,Fr=0,qs=1,Nl=2,sp=3,op=4,L0=5,rs=100,U0=101,N0=102,F0=103,O0=104,B0=200,z0=201,k0=202,V0=203,ph=204,mh=205,G0=206,H0=207,W0=208,X0=209,q0=210,Y0=211,Z0=212,J0=213,$0=214,Xh=0,qh=1,Yh=2,Ys=3,Zh=4,Jh=5,$h=6,Kh=7,ap=0,K0=1,Q0=2,Or=0,j0=1,t_=2,e_=3,n_=4,i_=5,r_=6,s_=7;var lp=300,eo=301,no=302,sa=303,Qh=304,Fl=306,ss=1e3,is=1001,gh=1002,si=1003,o_=1004;var Ol=1005;var _i=1006,jh=1007;var us=1008,cp=1008,or=1009,hp=1010,up=1011,oa=1012,tu=1013,fs=1014,ar=1015,aa=1016,eu=1017,nu=1018,io=1020,fp=35902,dp=1021,pp=1022,Li=1023,mp=1024,gp=1025,Xs=1026,Zs=1027,_p=1028,iu=1029,xp=1030,ru=1031;var su=1033,Bl=33776,zl=33777,kl=33778,Vl=33779,ou=35840,au=35841,lu=35842,cu=35843,hu=36196,uu=37492,fu=37496,du=37808,pu=37809,mu=37810,gu=37811,_u=37812,xu=37813,vu=37814,yu=37815,Mu=37816,Su=37817,bu=37818,Tu=37819,wu=37820,Eu=37821,Gl=36492,Au=36494,Cu=36495,vp=36283,Ru=36284,Pu=36285,Iu=36286;var sl=2300,_h=2301,dh=2302,Yd=2400,Zd=2401,Jd=2402;var a_=3200,l_=3201;var yp=0,c_=1,Br="",Tn="srgb",Js="srgb-linear",ol="linear",Ee="srgb";var Ws=7680;var $d=519,h_=512,u_=513,f_=514,Mp=515,d_=516,p_=517,m_=518,g_=519,xh=35044;var Sp="300 es",nr=2e3,al=2001;var Dr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yd=Math.PI/180,vh=180/Math.PI;function Cr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function de(r,t,e){return Math.max(t,Math.min(e,r))}function Ey(r,t){return(r%t+t)%t}function Md(r,t,e){return(1-e)*r+e*t}function er(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var At=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],M=i[4],x=i[7],A=i[2],v=i[5],w=i[8];return s[0]=o*_+a*b+l*A,s[3]=o*m+a*M+l*v,s[6]=o*p+a*x+l*w,s[1]=c*_+h*b+u*A,s[4]=c*m+h*M+u*v,s[7]=c*p+h*x+u*w,s[2]=f*_+d*b+g*A,s[5]=f*m+d*M+g*v,s[8]=f*p+d*x+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sd.makeScale(t,e)),this}rotate(t){return this.premultiply(Sd.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sd=new se;function bp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ll(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function __(){let r=ll("canvas");return r.style.display="block",r}var o0={};function ds(r){r in o0||(o0[r]=!0,console.warn(r))}function x_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function v_(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function y_(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var a0=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l0=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ay(){let r={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ee&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(i.r=Jo(i.r),i.g=Jo(i.g),i.b=Jo(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Br?ol:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Js]:{primaries:t,whitePoint:n,transfer:ol,toXYZ:a0,fromXYZ:l0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:a0,fromXYZ:l0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),r}var ve=Ay();function Rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Jo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Do,yh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Do===void 0&&(Do=ll("canvas")),Do.width=t.width,Do.height=t.height;let n=Do.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Do}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ll("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Rr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rr(e[n]/255)*255):e[n]=Rr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cy=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(bd(i[o].image)):s.push(bd(i[o]))}else s=bd(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function bd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?yh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ry=0,wn=class r extends Dr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=is,i=is,s=_i,o=us,a=Li,l=or,c=r.DEFAULT_ANISOTROPY,h=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Cr(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case gh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case gh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=lp;wn.DEFAULT_ANISOTROPY=1;var He=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,A=(p+1)/2,v=(h+f)/4,w=(u+_)/4,C=(g+m)/4;return M>x&&M>A?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=v/n,s=w/n):x>A?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=v/i,s=C/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=w/s,i=C/s),this.set(n,i,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mh=class extends Dr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new wn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new $o(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Mh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cl=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let A=Math.sqrt(M),v=Math.atan2(A,p*b);m=Math.sin(m*v)/A,a=Math.sin(a*v)/A}let x=a*b;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(c0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(c0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Td.copy(this).projectOnVector(t),this.sub(Td)}reflect(t){return this.sub(Td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Td=new z,c0=new Wi,os=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(s,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hc.copy(n.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($a),Wc.subVectors(this.max,$a),Lo.subVectors(t.a,$a),Uo.subVectors(t.b,$a),No.subVectors(t.c,$a),Kr.subVectors(Uo,Lo),Qr.subVectors(No,Uo),ks.subVectors(Lo,No);let e=[0,-Kr.z,Kr.y,0,-Qr.z,Qr.y,0,-ks.z,ks.y,Kr.z,0,-Kr.x,Qr.z,0,-Qr.x,ks.z,0,-ks.x,-Kr.y,Kr.x,0,-Qr.y,Qr.x,0,-ks.y,ks.x,0];return!wd(e,Lo,Uo,No,Wc)||(e=[1,0,0,0,1,0,0,0,1],!wd(e,Lo,Uo,No,Wc))?!1:(Xc.crossVectors(Kr,Qr),e=[Xc.x,Xc.y,Xc.z],wd(e,Lo,Uo,No,Wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Sr=[new z,new z,new z,new z,new z,new z,new z,new z],Vi=new z,Hc=new os,Lo=new z,Uo=new z,No=new z,Kr=new z,Qr=new z,ks=new z,$a=new z,Wc=new z,Xc=new z,Vs=new z;function wd(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Vs.fromArray(r,s);let a=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Py=new os,Ka=new z,Ed=new z,Ko=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Py.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ka.subVectors(t,this.center);let e=Ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ka,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ka.copy(t.center).add(Ed)),this.expandByPoint(Ka.copy(t.center).sub(Ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},br=new z,Ad=new z,qc=new z,jr=new z,Cd=new z,Yc=new z,Rd=new z,bh=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,br)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=br.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(br.copy(this.origin).addScaledVector(this.direction,e),br.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ad.copy(t).add(e).multiplyScalar(.5),qc.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(Ad);let s=t.distanceTo(e)*.5,o=-this.direction.dot(qc),a=jr.dot(this.direction),l=-jr.dot(qc),c=jr.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ad).addScaledVector(qc,f),d}intersectSphere(t,e){br.subVectors(t.center,this.origin);let n=br.dot(this.direction),i=br.dot(br)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,br)!==null}intersectTriangle(t,e,n,i,s){Cd.subVectors(e,t),Yc.subVectors(n,t),Rd.crossVectors(Cd,Yc);let o=this.direction.dot(Rd),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jr.subVectors(this.origin,t);let l=a*this.direction.dot(Yc.crossVectors(jr,Yc));if(l<0)return null;let c=a*this.direction.dot(Cd.cross(jr));if(c<0||l+c>o)return null;let h=-a*jr.dot(Rd);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Fo.setFromMatrixColumn(t,0).length(),s=1/Fo.setFromMatrixColumn(t,1).length(),o=1/Fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iy,t,Dy)}lookAt(t,e,n){let i=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ts.crossVectors(n,mi),ts.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ts.crossVectors(n,mi)),ts.normalize(),Zc.crossVectors(mi,ts),i[0]=ts.x,i[4]=Zc.x,i[8]=mi.x,i[1]=ts.y,i[5]=Zc.y,i[9]=mi.y,i[2]=ts.z,i[6]=Zc.z,i[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],M=n[7],x=n[11],A=n[15],v=i[0],w=i[4],C=i[8],S=i[12],y=i[1],D=i[5],U=i[9],B=i[13],H=i[2],Z=i[6],W=i[10],et=i[14],q=i[3],mt=i[7],L=i[11],F=i[15];return s[0]=o*v+a*y+l*H+c*q,s[4]=o*w+a*D+l*Z+c*mt,s[8]=o*C+a*U+l*W+c*L,s[12]=o*S+a*B+l*et+c*F,s[1]=h*v+u*y+f*H+d*q,s[5]=h*w+u*D+f*Z+d*mt,s[9]=h*C+u*U+f*W+d*L,s[13]=h*S+u*B+f*et+d*F,s[2]=g*v+_*y+m*H+p*q,s[6]=g*w+_*D+m*Z+p*mt,s[10]=g*C+_*U+m*W+p*L,s[14]=g*S+_*B+m*et+p*F,s[3]=b*v+M*y+x*H+A*q,s[7]=b*w+M*D+x*Z+A*mt,s[11]=b*C+M*U+x*W+A*L,s[15]=b*S+M*B+x*et+A*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,A=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,v=e*b+n*M+i*x+s*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=b*w,t[1]=(_*f*s-u*m*s-_*i*d+n*m*d+u*i*p-n*f*p)*w,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*w,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*w,t[4]=M*w,t[5]=(h*m*s-g*f*s+g*i*d-e*m*d-h*i*p+e*f*p)*w,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*w,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*w,t[8]=x*w,t[9]=(g*u*s-h*_*s-g*n*d+e*_*d+h*n*p-e*u*p)*w,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=A*w,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*m+e*u*m)*w,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,_=o*h,m=o*u,p=a*u,b=l*c,M=l*h,x=l*u,A=n.x,v=n.y,w=n.z;return i[0]=(1-(_+p))*A,i[1]=(d+x)*A,i[2]=(g-M)*A,i[3]=0,i[4]=(d-x)*v,i[5]=(1-(f+p))*v,i[6]=(m+b)*v,i[7]=0,i[8]=(g+M)*w,i[9]=(m-b)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Fo.set(i[0],i[1],i[2]).length(),o=Fo.set(i[4],i[5],i[6]).length(),a=Fo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Gi.copy(this);let c=1/s,h=1/o,u=1/a;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,e.setFromRotationMatrix(Gi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=nr){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===nr)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===al)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=nr){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h,g,_;if(a===nr)g=(o+s)*u,_=-2*u;else if(a===al)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fo=new z,Gi=new Fe,Iy=new z(0,0,0),Dy=new z(1,1,1),ts=new z,Zc=new z,mi=new z,h0=new Fe,u0=new Wi,Xi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return h0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(h0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return u0.setFromEuler(this),this.setFromQuaternion(u0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var hl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ly=0,f0=new z,Oo=new Wi,Tr=new Fe,Jc=new z,Qa=new z,Uy=new z,Ny=new Wi,d0=new z(1,0,0),p0=new z(0,1,0),m0=new z(0,0,1),g0={type:"added"},Fy={type:"removed"},Bo={type:"childadded",child:null},Pd={type:"childremoved",child:null},En=class r extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new z,e=new Xi,n=new Wi,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new se}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.premultiply(Oo),this}rotateX(t){return this.rotateOnAxis(d0,t)}rotateY(t){return this.rotateOnAxis(p0,t)}rotateZ(t){return this.rotateOnAxis(m0,t)}translateOnAxis(t,e){return f0.copy(t).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(d0,t)}translateY(t){return this.translateOnAxis(p0,t)}translateZ(t){return this.translateOnAxis(m0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jc.copy(t):Jc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(Qa,Jc,this.up):Tr.lookAt(Jc,Qa,this.up),this.quaternion.setFromRotationMatrix(Tr),i&&(Tr.extractRotation(i.matrixWorld),Oo.setFromRotationMatrix(Tr),this.quaternion.premultiply(Oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(g0),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fy),Pd.child=t,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(g0),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,Uy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Ny,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};En.DEFAULT_UP=new z(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new z,wr=new z,Id=new z,Er=new z,zo=new z,ko=new z,_0=new z,Dd=new z,Ld=new z,Ud=new z,Nd=new He,Fd=new He,Od=new He,Ar=class r{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Hi.subVectors(t,e),i.cross(Hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Hi.subVectors(i,e),wr.subVectors(n,e),Id.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(wr),l=Hi.dot(Id),c=wr.dot(wr),h=wr.dot(Id),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Er.x),l.addScaledVector(o,Er.y),l.addScaledVector(a,Er.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Nd.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Nd.fromBufferAttribute(t,e),Fd.fromBufferAttribute(t,n),Od.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Nd,s.x),o.addScaledVector(Fd,s.y),o.addScaledVector(Od,s.z),o}static isFrontFacing(t,e,n,i){return Hi.subVectors(n,e),wr.subVectors(t,e),Hi.cross(wr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Hi.cross(wr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;zo.subVectors(i,n),ko.subVectors(s,n),Dd.subVectors(t,n);let l=zo.dot(Dd),c=ko.dot(Dd);if(l<=0&&c<=0)return e.copy(n);Ld.subVectors(t,i);let h=zo.dot(Ld),u=ko.dot(Ld);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(zo,o);Ud.subVectors(t,s);let d=zo.dot(Ud),g=ko.dot(Ud);if(g>=0&&d<=g)return e.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ko,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return _0.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(_0,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(zo,o).addScaledVector(ko,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},M_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},$c={h:0,s:0,l:0};function Bd(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=Ey(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Bd(o,s,t+1/3),this.g=Bd(o,s,t),this.b=Bd(o,s,t-1/3)}return ve.toWorkingColorSpace(this,i),this}setStyle(t,e=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=M_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ve.fromWorkingColorSpace(Un.copy(this),t),Math.round(de(Un.r*255,0,255))*65536+Math.round(de(Un.g*255,0,255))*256+Math.round(de(Un.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,s=Un.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Tn){ve.fromWorkingColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL($c);let n=Md(es.h,$c.h,e),i=Md(es.s,$c.s,e),s=Md(es.l,$c.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new pe;pe.NAMES=M_;var Oy=0,ir=class extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=qs,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==Ir&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ph&&(n.blendSrc=this.blendSrc),this.blendDst!==mh&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$d&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rr=class extends ir{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new z,Kc=new At,By=0,gn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:By++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=ar,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=er(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}};var ul=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fl=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},zy=0,Ci=new Fe,zd=new En,Vo=new z,gi=new os,ja=new os,mn=new z,_n=class r extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?fl:ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new se().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return zd.lookAt(t),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ko);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ja.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(gi.min,ja.min),gi.expandByPoint(mn),mn.addVectors(gi.max,ja.max),gi.expandByPoint(mn)):(gi.expandByPoint(ja.min),gi.expandByPoint(ja.max))}gi.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)mn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(Vo.fromBufferAttribute(t,c),mn.add(Vo)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let c=new z,h=new z,u=new z,f=new At,d=new At,g=new At,_=new z,m=new z;function p(C,S,y){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(_),a[S].add(_),a[y].add(_),l[C].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,S=b.length;C<S;++C){let y=b[C],D=y.start,U=y.count;for(let B=D,H=D+U;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new z,x=new z,A=new z,v=new z;function w(C){A.fromBufferAttribute(i,C),v.copy(A);let S=a[C];M.copy(S),M.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(v,S);let D=x.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,S=b.length;C<S;++C){let y=b[C],D=y.start,U=y.count;for(let B=D,H=D+U;B<H;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new gn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},x0=new Fe,Gs=new bh,Qc=new Ko,v0=new z,jc=new z,th=new z,eh=new z,kd=new z,nh=new z,y0=new z,ih=new z,$e=class extends En{constructor(t=new _n,e=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){nh.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(kd.fromBufferAttribute(u,t),o?nh.addScaledVector(kd,h):nh.addScaledVector(kd.sub(e),h))}e.add(nh)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(s),Gs.copy(t.ray).recast(t.near),!(Qc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Qc,v0)===null||Gs.origin.distanceToSquared(v0)>(t.far-t.near)**2))&&(x0.copy(s).invert(),Gs.copy(t.ray).applyMatrix4(x0),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,A=M;x<A;x+=3){let v=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);i=rh(this,p,t,n,c,h,u,v,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);i=rh(this,o,t,n,c,h,u,b,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,A=M;x<A;x+=3){let v=x,w=x+1,C=x+2;i=rh(this,p,t,n,c,h,u,v,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,M=m+1,x=m+2;i=rh(this,o,t,n,c,h,u,b,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function ky(r,t,e,n,i,s,o,a){let l;if(t.side===Jn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Ir,a),l===null)return null;ih.copy(a),ih.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ih);return c<e.near||c>e.far?null:{distance:c,point:ih.clone(),object:r}}function rh(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,jc),r.getVertexPosition(l,th),r.getVertexPosition(c,eh);let h=ky(r,t,e,n,jc,th,eh,y0);if(h){let u=new z;Ar.getBarycoord(y0,jc,th,eh,u),i&&(h.uv=Ar.getInterpolatedAttribute(i,a,l,c,u,new At)),s&&(h.uv1=Ar.getInterpolatedAttribute(s,a,l,c,u,new At)),o&&(h.normal=Ar.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Ar.getNormal(jc,th,eh,f.normal),h.face=f,h.barycoord=u}return h}var Ii=class r extends _n{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(_,m,p,b,M,x,A,v,w,C,S){let y=x/w,D=A/C,U=x/2,B=A/2,H=v/2,Z=w+1,W=C+1,et=0,q=0,mt=new z;for(let L=0;L<W;L++){let F=L*D-B;for(let $=0;$<Z;$++){let ut=$*y-U;mt[_]=ut*b,mt[m]=F*M,mt[p]=H,c.push(mt.x,mt.y,mt.z),mt[_]=0,mt[m]=0,mt[p]=v>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push($/w),u.push(1-L/C),et+=1}}for(let L=0;L<C;L++)for(let F=0;F<w;F++){let $=f+F+Z*L,ut=f+F+Z*(L+1),N=f+(F+1)+Z*(L+1),K=f+(F+1)+Z*L;l.push($,ut,K),l.push(ut,N,K),q+=6}a.addGroup(d,q,S),d+=q,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ro(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fn(r){let t={};for(let e=0;e<r.length;e++){let n=ro(r[e]);for(let i in n)t[i]=n[i]}return t}function Vy(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Tp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var S_={clone:ro,merge:Fn},Gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ir{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gy,this.fragmentShader=Hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ro(t.uniforms),this.uniformsGroups=Vy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},dl=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=nr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new z,M0=new At,S0=new At,ln=class extends dl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vh*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,M0,S0),e.subVectors(S0,M0)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yd*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Go=-90,Ho=1,Th=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(Go,Ho,t,e);i.layers=this.layers,this.add(i);let s=new ln(Go,Ho,t,e);s.layers=this.layers,this.add(s);let o=new ln(Go,Ho,t,e);o.layers=this.layers,this.add(o);let a=new ln(Go,Ho,t,e);a.layers=this.layers,this.add(a);let l=new ln(Go,Ho,t,e);l.layers=this.layers,this.add(l);let c=new ln(Go,Ho,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===nr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===al)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends wn{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:eo,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wh=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_i}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ii(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Fr});s.uniforms.tEquirect.value=e;let o=new $e(i,s),a=e.minFilter;return e.minFilter===us&&(e.minFilter=_i),new Th(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Ri=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wy={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var $s=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zn=new z,jo=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=er(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=er(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=er(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=er(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=er(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ta=class extends ir{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wo,tl=new z,Xo=new z,qo=new z,Yo=new At,el=new At,b_=new Fe,sh=new z,nl=new z,oh=new z,b0=new At,Vd=new At,T0=new At,gl=class extends En{constructor(t=new ta){if(super(),this.isSprite=!0,this.type="Sprite",Wo===void 0){Wo=new _n;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ml(e,5);Wo.setIndex([0,1,2,0,2,3]),Wo.setAttribute("position",new jo(n,3,0,!1)),Wo.setAttribute("uv",new jo(n,2,3,!1))}this.geometry=Wo,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),b_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-qo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;ah(sh.set(-.5,-.5,0),qo,o,Xo,i,s),ah(nl.set(.5,-.5,0),qo,o,Xo,i,s),ah(oh.set(.5,.5,0),qo,o,Xo,i,s),b0.set(0,0),Vd.set(1,0),T0.set(1,1);let a=t.ray.intersectTriangle(sh,nl,oh,!1,tl);if(a===null&&(ah(nl.set(-.5,.5,0),qo,o,Xo,i,s),Vd.set(0,1),a=t.ray.intersectTriangle(sh,oh,nl,!1,tl),a===null))return;let l=t.ray.origin.distanceTo(tl);l<t.near||l>t.far||e.push({distance:l,point:tl.clone(),uv:Ar.getInterpolation(tl,sh,nl,oh,b0,Vd,T0,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ah(r,t,e,n,i,s){Yo.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(el.x=s*Yo.x-i*Yo.y,el.y=i*Yo.x+s*Yo.y):el.copy(Yo),r.copy(t),r.x+=el.x,r.y+=el.y,r.applyMatrix4(b_)}var Ks=class extends wn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=si,h=si,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gd=new z,Xy=new z,qy=new se,tr=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Gd.subVectors(n,e).cross(Xy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Gd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qy.getNormalMatrix(t),i=this.coplanarPoint(Gd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Ko,lh=new z,ea=class{constructor(t=new tr,e=new tr,n=new tr,i=new tr,s=new tr,o=new tr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],m=i[11],p=i[12],b=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,m-d,x-p).normalize(),n[1].setComponents(l+s,f+c,m+d,x+p).normalize(),n[2].setComponents(l+o,f+h,m+g,x+b).normalize(),n[3].setComponents(l-o,f-h,m-g,x-b).normalize(),n[4].setComponents(l-a,f-u,m-_,x-M).normalize(),e===nr)n[5].setComponents(l+a,f+u,m+_,x+M).normalize();else if(e===al)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(lh.x=i.normal.x>0?t.max.x:t.min.x,lh.y=i.normal.y>0?t.max.y:t.min.y,lh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(lh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var as=class extends wn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_l=class extends wn{constructor(t,e,n,i,s,o,a,l,c,h=Xs){if(h!==Xs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=fs),n===void 0&&h===Zs&&(n=io),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new At:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],s=[],o=[],a=new z,l=new Fe;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(de(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(de(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},na=class extends xi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eh=class extends na{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wp(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var ch=new z,Hd=new wp,Wd=new wp,Xd=new wp,ia=class extends xi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ch.subVectors(i[0],i[1]).add(i[0]),c=ch);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ch.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Hd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Wd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Xd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Hd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Wd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Xd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hd.calc(l),Wd.calc(l),Xd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function w0(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Yy(r,t){let e=1-r;return e*e*t}function Zy(r,t){return 2*(1-r)*r*t}function Jy(r,t){return r*r*t}function il(r,t,e,n){return Yy(r,t)+Zy(r,e)+Jy(r,n)}function $y(r,t){let e=1-r;return e*e*e*t}function Ky(r,t){let e=1-r;return 3*e*e*r*t}function Qy(r,t){return 3*(1-r)*r*r*t}function jy(r,t){return r*r*r*t}function rl(r,t,e,n,i){return $y(r,t)+Ky(r,e)+Qy(r,n)+jy(r,i)}var xl=class extends xi{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(rl(t,i.x,s.x,o.x,a.x),rl(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ah=class extends xi{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(rl(t,i.x,s.x,o.x,a.x),rl(t,i.y,s.y,o.y,a.y),rl(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends xi{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends xi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends xi{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(il(t,i.x,s.x,o.x),il(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends xi{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(il(t,i.x,s.x,o.x),il(t,i.y,s.y,o.y),il(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(w0(a,l.x,c.x,h.x,u.x),w0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new At().fromArray(i))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:ia,CubicBezierCurve:xl,CubicBezierCurve3:Ah,EllipseCurve:na,LineCurve:vl,LineCurve3:Ch,QuadraticBezierCurve:yl,QuadraticBezierCurve3:Ml,SplineCurve:Sl}),Ph=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Rh[i.type]().fromJSON(i))}return this}},Qs=class extends Ph{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vl(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new yl(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new xl(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new na(t,e,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Lr=class r extends _n{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function b(){let x=new z,A=new z,v=0,w=(e-t)/n;for(let C=0;C<=s;C++){let S=[],y=C/s,D=y*(e-t)+t;for(let U=0;U<=i;U++){let B=U/i,H=B*l+a,Z=Math.sin(H),W=Math.cos(H);A.x=D*Z,A.y=-y*n+m,A.z=D*W,u.push(A.x,A.y,A.z),x.set(Z,w,W).normalize(),f.push(x.x,x.y,x.z),d.push(B,1-y),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){let y=_[S][C],D=_[S+1][C],U=_[S+1][C+1],B=_[S][C+1];(t>0||S!==0)&&(h.push(y,D,B),v+=3),(e>0||S!==s-1)&&(h.push(D,U,B),v+=3)}c.addGroup(p,v,0),p+=v}function M(x){let A=g,v=new At,w=new z,C=0,S=x===!0?t:e,y=x===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let D=g;for(let U=0;U<=i;U++){let H=U/i*l+a,Z=Math.cos(H),W=Math.sin(H);w.x=S*W,w.y=m*y,w.z=S*Z,u.push(w.x,w.y,w.z),f.push(0,y,0),v.x=Z*.5+.5,v.y=W*.5*y+.5,d.push(v.x,v.y),g++}for(let U=0;U<i;U++){let B=A+U,H=D+U;x===!0?h.push(H,H+1,B):h.push(H+1,H,B),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ur=class extends Qs{constructor(t){super(t),this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Qs().fromJSON(i))}return this}},Kd=class{static triangulate(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,o=T_(t,0,s,n,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,f,d,g;if(i&&(o=r1(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<s;_+=n)f=t[_],d=t[_+1],f<l&&(l=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return bl(o,a,n,l,c,g,0),a}};function T_(r,t,e,n,i){let s,o;if(i===m1(r,t,e,n)>0)for(s=t;s<e;s+=n)o=E0(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=E0(s,r[s],r[s+1],o);return o&&Du(o,o.next)&&(wl(o),o=o.next),o}function js(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Du(e,e.next)||Ge(e.prev,e,e.next)===0)){if(wl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bl(r,t,e,n,i,s,o){if(!r)return;!o&&s&&c1(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?e1(r,n,i,s):t1(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),wl(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=n1(js(r),t,e),bl(r,t,e,n,i,s,2)):o===2&&i1(r,t,e,n,i,s):bl(js(r),t,e,n,i,s,1);break}}}function t1(r){let t=r.prev,e=r,n=r.next;if(Ge(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zo(i,a,s,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e1(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ge(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Qd(d,g,t,e,n),b=Qd(_,m,t,e,n),M=r.prevZ,x=r.nextZ;for(;M&&M.z>=p&&x&&x.z<=b;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Zo(a,h,l,u,c,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Zo(a,h,l,u,c,f,x.x,x.y)&&Ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Zo(a,h,l,u,c,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Zo(a,h,l,u,c,f,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function n1(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Du(i,s)&&w_(i,n,n.next,s)&&Tl(i,s)&&Tl(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),wl(n),wl(n.next),n=r=s),n=n.next}while(n!==r);return js(n)}function i1(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f1(o,a)){let l=E_(o,a);o=js(o,o.next),l=js(l,l.next),bl(o,t,e,n,i,s,0),bl(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function r1(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=T_(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(u1(c));for(i.sort(s1),s=0;s<i.length;s++)e=o1(i[s],e);return e}function s1(r,t){return r.x-t.x}function o1(r,t){let e=a1(r,t);if(!e)return t;let n=E_(e,r);return js(n,n.next),js(e,e.next)}function a1(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Zo(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Tl(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&l1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function l1(r,t){return Ge(r.prev,r,t.prev)<0&&Ge(t.next,r,r.next)<0}function c1(r,t,e,n){let i=r;do i.z===0&&(i.z=Qd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,h1(i)}function h1(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Qd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function u1(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Zo(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function f1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!d1(r,t)&&(Tl(r,t)&&Tl(t,r)&&p1(r,t)&&(Ge(r.prev,r,t.prev)||Ge(r,t.prev,t))||Du(r,t)&&Ge(r.prev,r,r.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Du(r,t){return r.x===t.x&&r.y===t.y}function w_(r,t,e,n){let i=uh(Ge(r,t,e)),s=uh(Ge(r,t,n)),o=uh(Ge(e,n,r)),a=uh(Ge(e,n,t));return!!(i!==s&&o!==a||i===0&&hh(r,e,t)||s===0&&hh(r,n,t)||o===0&&hh(e,r,n)||a===0&&hh(e,t,n))}function hh(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function uh(r){return r>0?1:r<0?-1:0}function d1(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&w_(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Tl(r,t){return Ge(r.prev,r,r.next)<0?Ge(r,t,r.next)>=0&&Ge(r,r.prev,t)>=0:Ge(r,t,r.prev)<0||Ge(r,r.next,t)<0}function p1(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function E_(r,t){let e=new jd(r.i,r.x,r.y),n=new jd(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function E0(r,t,e,n){let i=new jd(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function jd(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function m1(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Pr=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];A0(t),C0(n,t);let o=t.length;e.forEach(A0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,C0(n,e[l]);let a=Kd.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function A0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function C0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var El=class r extends _n{constructor(t=new Ur([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Pe(i,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:g1,M,x=!1,A,v,w,C;p&&(M=p.getSpacedPoints(h),x=!0,f=!1,A=p.computeFrenetFrames(h,!1),v=new z,w=new z,C=new z),f||(m=0,d=0,g=0,_=0);let S=a.extractPoints(c),y=S.shape,D=S.holes;if(!Pr.isClockWise(y)){y=y.reverse();for(let st=0,nt=D.length;st<nt;st++){let P=D[st];Pr.isClockWise(P)&&(D[st]=P.reverse())}}let B=Pr.triangulateShape(y,D),H=y;for(let st=0,nt=D.length;st<nt;st++){let P=D[st];y=y.concat(P)}function Z(st,nt,P){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(nt,P)}let W=y.length,et=B.length;function q(st,nt,P){let Lt,gt,O,yt=st.x-nt.x,Xt=st.y-nt.y,Ct=P.x-st.x,R=P.y-st.y,T=yt*yt+Xt*Xt,Y=yt*R-Xt*Ct;if(Math.abs(Y)>Number.EPSILON){let at=Math.sqrt(T),lt=Math.sqrt(Ct*Ct+R*R),ot=nt.x-Xt/at,Rt=nt.y+yt/at,wt=P.x-R/lt,It=P.y+Ct/lt,ee=((wt-ot)*R-(It-Rt)*Ct)/(yt*R-Xt*Ct);Lt=ot+yt*ee-st.x,gt=Rt+Xt*ee-st.y;let Mt=Lt*Lt+gt*gt;if(Mt<=2)return new At(Lt,gt);O=Math.sqrt(Mt/2)}else{let at=!1;yt>Number.EPSILON?Ct>Number.EPSILON&&(at=!0):yt<-Number.EPSILON?Ct<-Number.EPSILON&&(at=!0):Math.sign(Xt)===Math.sign(R)&&(at=!0),at?(Lt=-Xt,gt=yt,O=Math.sqrt(T)):(Lt=yt,gt=Xt,O=Math.sqrt(T/2))}return new At(Lt/O,gt/O)}let mt=[];for(let st=0,nt=H.length,P=nt-1,Lt=st+1;st<nt;st++,P++,Lt++)P===nt&&(P=0),Lt===nt&&(Lt=0),mt[st]=q(H[st],H[P],H[Lt]);let L=[],F,$=mt.concat();for(let st=0,nt=D.length;st<nt;st++){let P=D[st];F=[];for(let Lt=0,gt=P.length,O=gt-1,yt=Lt+1;Lt<gt;Lt++,O++,yt++)O===gt&&(O=0),yt===gt&&(yt=0),F[Lt]=q(P[Lt],P[O],P[yt]);L.push(F),$=$.concat(F)}for(let st=0;st<m;st++){let nt=st/m,P=d*Math.cos(nt*Math.PI/2),Lt=g*Math.sin(nt*Math.PI/2)+_;for(let gt=0,O=H.length;gt<O;gt++){let yt=Z(H[gt],mt[gt],Lt);Q(yt.x,yt.y,-P)}for(let gt=0,O=D.length;gt<O;gt++){let yt=D[gt];F=L[gt];for(let Xt=0,Ct=yt.length;Xt<Ct;Xt++){let R=Z(yt[Xt],F[Xt],Lt);Q(R.x,R.y,-P)}}}let ut=g+_;for(let st=0;st<W;st++){let nt=f?Z(y[st],$[st],ut):y[st];x?(w.copy(A.normals[0]).multiplyScalar(nt.x),v.copy(A.binormals[0]).multiplyScalar(nt.y),C.copy(M[0]).add(w).add(v),Q(C.x,C.y,C.z)):Q(nt.x,nt.y,0)}for(let st=1;st<=h;st++)for(let nt=0;nt<W;nt++){let P=f?Z(y[nt],$[nt],ut):y[nt];x?(w.copy(A.normals[st]).multiplyScalar(P.x),v.copy(A.binormals[st]).multiplyScalar(P.y),C.copy(M[st]).add(w).add(v),Q(C.x,C.y,C.z)):Q(P.x,P.y,u/h*st)}for(let st=m-1;st>=0;st--){let nt=st/m,P=d*Math.cos(nt*Math.PI/2),Lt=g*Math.sin(nt*Math.PI/2)+_;for(let gt=0,O=H.length;gt<O;gt++){let yt=Z(H[gt],mt[gt],Lt);Q(yt.x,yt.y,u+P)}for(let gt=0,O=D.length;gt<O;gt++){let yt=D[gt];F=L[gt];for(let Xt=0,Ct=yt.length;Xt<Ct;Xt++){let R=Z(yt[Xt],F[Xt],Lt);x?Q(R.x,R.y+M[h-1].y,M[h-1].x+P):Q(R.x,R.y,u+P)}}}N(),K();function N(){let st=i.length/3;if(f){let nt=0,P=W*nt;for(let Lt=0;Lt<et;Lt++){let gt=B[Lt];dt(gt[2]+P,gt[1]+P,gt[0]+P)}nt=h+m*2,P=W*nt;for(let Lt=0;Lt<et;Lt++){let gt=B[Lt];dt(gt[0]+P,gt[1]+P,gt[2]+P)}}else{for(let nt=0;nt<et;nt++){let P=B[nt];dt(P[2],P[1],P[0])}for(let nt=0;nt<et;nt++){let P=B[nt];dt(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(st,i.length/3-st,0)}function K(){let st=i.length/3,nt=0;j(H,nt),nt+=H.length;for(let P=0,Lt=D.length;P<Lt;P++){let gt=D[P];j(gt,nt),nt+=gt.length}n.addGroup(st,i.length/3-st,1)}function j(st,nt){let P=st.length;for(;--P>=0;){let Lt=P,gt=P-1;gt<0&&(gt=st.length-1);for(let O=0,yt=h+m*2;O<yt;O++){let Xt=W*O,Ct=W*(O+1),R=nt+Lt+Xt,T=nt+gt+Xt,Y=nt+gt+Ct,at=nt+Lt+Ct;Tt(R,T,Y,at)}}}function Q(st,nt,P){l.push(st),l.push(nt),l.push(P)}function dt(st,nt,P){St(st),St(nt),St(P);let Lt=i.length/3,gt=b.generateTopUV(n,i,Lt-3,Lt-2,Lt-1);Nt(gt[0]),Nt(gt[1]),Nt(gt[2])}function Tt(st,nt,P,Lt){St(st),St(nt),St(Lt),St(nt),St(P),St(Lt);let gt=i.length/3,O=b.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);Nt(O[0]),Nt(O[1]),Nt(O[3]),Nt(O[1]),Nt(O[2]),Nt(O[3])}function St(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function Nt(st){s.push(st.x),s.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _1(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Rh[i.type]().fromJSON(i)),new r(n,t.options)}},g1={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new At(s,o),new At(a,l),new At(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new At(o,1-l),new At(c,1-u),new At(f,1-g),new At(_,1-p)]:[new At(a,1-l),new At(h,1-u),new At(d,1-g),new At(m,1-p)]}};function _1(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ls=class r extends _n{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let M=0;M<c;M++){let x=M*u-s;g.push(x,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,x=b+c*(p+1),A=b+1+c*(p+1),v=b+1+c*p;d.push(M,x,v),d.push(x,A,v)}this.setIndex(d),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Al=class r extends _n{constructor(t=new Ur([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(i,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Pr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Pr.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=Pr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];i.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],M=b[0]+u,x=b[1]+u,A=b[2]+u;n.push(M,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return x1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function x1(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Nr=class r extends _n{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let v=A/e;u.x=-t*Math.cos(i+v*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+v*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(v+x,1-M),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],x=h[p][b],A=h[p+1][b],v=h[p+1][b+1];(p!==0||o>0)&&d.push(M,x,v),(p!==n-1||l<Math.PI)&&d.push(x,A,v)}this.setIndex(d),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cl=class r extends _n{constructor(t=new Ml(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new At,h=new z,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function _(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);let x=o.normals[M],A=o.binormals[M];for(let v=0;v<=i;v++){let w=v/i*Math.PI*2,C=Math.sin(w),S=-Math.cos(w);l.x=S*x.x+C*A.x,l.y=S*x.y+C*A.y,l.z=S*x.z+C*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=i;x++){let A=(i+1)*(M-1)+(x-1),v=(i+1)*M+(x-1),w=(i+1)*M+x,C=(i+1)*(M-1)+x;g.push(A,v,C),g.push(v,w,C)}}function b(){for(let M=0;M<=e;M++)for(let x=0;x<=i;x++)c.x=M/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Rh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Rl=class extends ir{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Pl=class extends ir{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yp,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ih=class extends ir{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dh=class extends ir{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fh(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function v1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var to=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lh=class extends to{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zd:s=t,a=2*e-n;break;case Jd:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zd:o=t,l=2*n-e;break;case Jd:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+b*o[c+A]+M*o[l+A]+x*o[u+A];return s}},Uh=class extends to{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Nh=class extends to{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Di=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fh(e,this.TimeBufferType),this.values=fh(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fh(t.times,Array),values:fh(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sl:e=this.InterpolantFactoryMethodDiscrete;break;case _h:e=this.InterpolantFactoryMethodLinear;break;case dh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sl;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&v1(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dh,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=_h;var cs=class extends Di{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=sl;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends Di{};Fh.prototype.ValueTypeName="color";var Oh=class extends Di{};Oh.prototype.ValueTypeName="number";var Bh=class extends to{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Il=class extends Di{InterpolantFactoryMethodLinear(t){return new Bh(this.times,this.values,this.getValueSize(),t)}};Il.prototype.ValueTypeName="quaternion";Il.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Di{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=sl;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var zh=class extends Di{};zh.prototype.ValueTypeName="vector";var kh=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},A_=new kh,Vh=class{constructor(t){this.manager=t!==void 0?t:A_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dl=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ll=class extends Dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},qd=new Fe,R0=new z,P0=new z,tp=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;R0.setFromMatrixPosition(t.matrixWorld),e.position.copy(R0),P0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(P0),e.updateMatrixWorld(),qd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ul=class extends dl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ep=class extends tp{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new ep}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Ep="\\[\\]\\.:\\/",y1=new RegExp("["+Ep+"]","g"),Ap="[^"+Ep+"]",M1="[^"+Ep.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",Ap),b1=/(WCOD+)?/.source.replace("WCOD",M1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ap),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ap),E1=new RegExp("^"+S1+b1+T1+w1+"$"),A1=["material","materials","bones","map"],np=class{constructor(t,e,n){let i=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(t){let e=E1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);A1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=np;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kw=new Float32Array(1);function Cp(r,t,e,n){let i=C1(n);switch(e){case dp:return r*t;case mp:return r*t;case gp:return r*t*2;case _p:return r*t/i.components*i.byteLength;case iu:return r*t/i.components*i.byteLength;case xp:return r*t*2/i.components*i.byteLength;case ru:return r*t*2/i.components*i.byteLength;case pp:return r*t*3/i.components*i.byteLength;case Li:return r*t*4/i.components*i.byteLength;case su:return r*t*4/i.components*i.byteLength;case Bl:case zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kl:case Vl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case au:case cu:return Math.max(r,16)*Math.max(t,8)/4;case ou:case lu:return Math.max(r,8)*Math.max(t,8)/2;case hu:case uu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case du:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case mu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case gu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case _u:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case xu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case vu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case yu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Mu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Su:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case bu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Tu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case wu:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Eu:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Au:case Cu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case vp:case Ru:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Pu:case Iu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C1(r){switch(r){case or:case hp:return{byteLength:1,components:1};case oa:case up:case aa:return{byteLength:2,components:1};case eu:case nu:return{byteLength:2,components:4};case fs:case tu:case ar:return{byteLength:4,components:1};case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function K_(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function L1(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,F1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Z1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,iM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,sM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,oM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hM="gl_FragColor = linearToOutputTexel( gl_FragColor );",uM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_M=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,SM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,EM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,AM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,DM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,LM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,UM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,HM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$M=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,QM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_S=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,MS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ES=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,CS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,DS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,US=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,VS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,GS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,YS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ZS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$S=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,QS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ob=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ab=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ub=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:U1,alphahash_pars_fragment:N1,alphamap_fragment:F1,alphamap_pars_fragment:O1,alphatest_fragment:B1,alphatest_pars_fragment:z1,aomap_fragment:k1,aomap_pars_fragment:V1,batching_pars_vertex:G1,batching_vertex:H1,begin_vertex:W1,beginnormal_vertex:X1,bsdfs:q1,iridescence_fragment:Y1,bumpmap_pars_fragment:Z1,clipping_planes_fragment:J1,clipping_planes_pars_fragment:$1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:Q1,color_fragment:j1,color_pars_fragment:tM,color_pars_vertex:eM,color_vertex:nM,common:iM,cube_uv_reflection_fragment:rM,defaultnormal_vertex:sM,displacementmap_pars_vertex:oM,displacementmap_vertex:aM,emissivemap_fragment:lM,emissivemap_pars_fragment:cM,colorspace_fragment:hM,colorspace_pars_fragment:uM,envmap_fragment:fM,envmap_common_pars_fragment:dM,envmap_pars_fragment:pM,envmap_pars_vertex:mM,envmap_physical_pars_fragment:EM,envmap_vertex:gM,fog_vertex:_M,fog_pars_vertex:xM,fog_fragment:vM,fog_pars_fragment:yM,gradientmap_pars_fragment:MM,lightmap_pars_fragment:SM,lights_lambert_fragment:bM,lights_lambert_pars_fragment:TM,lights_pars_begin:wM,lights_toon_fragment:AM,lights_toon_pars_fragment:CM,lights_phong_fragment:RM,lights_phong_pars_fragment:PM,lights_physical_fragment:IM,lights_physical_pars_fragment:DM,lights_fragment_begin:LM,lights_fragment_maps:UM,lights_fragment_end:NM,logdepthbuf_fragment:FM,logdepthbuf_pars_fragment:OM,logdepthbuf_pars_vertex:BM,logdepthbuf_vertex:zM,map_fragment:kM,map_pars_fragment:VM,map_particle_fragment:GM,map_particle_pars_fragment:HM,metalnessmap_fragment:WM,metalnessmap_pars_fragment:XM,morphinstance_vertex:qM,morphcolor_vertex:YM,morphnormal_vertex:ZM,morphtarget_pars_vertex:JM,morphtarget_vertex:$M,normal_fragment_begin:KM,normal_fragment_maps:QM,normal_pars_fragment:jM,normal_pars_vertex:tS,normal_vertex:eS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:rS,clearcoat_pars_fragment:sS,iridescence_pars_fragment:oS,opaque_fragment:aS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:hS,dithering_fragment:uS,dithering_pars_fragment:fS,roughnessmap_fragment:dS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:_S,shadowmask_pars_fragment:xS,skinbase_vertex:vS,skinning_pars_vertex:yS,skinning_vertex:MS,skinnormal_vertex:SS,specularmap_fragment:bS,specularmap_pars_fragment:TS,tonemapping_fragment:wS,tonemapping_pars_fragment:ES,transmission_fragment:AS,transmission_pars_fragment:CS,uv_pars_fragment:RS,uv_pars_vertex:PS,uv_vertex:IS,worldpos_vertex:DS,background_vert:LS,background_frag:US,backgroundCube_vert:NS,backgroundCube_frag:FS,cube_vert:OS,cube_frag:BS,depth_vert:zS,depth_frag:kS,distanceRGBA_vert:VS,distanceRGBA_frag:GS,equirect_vert:HS,equirect_frag:WS,linedashed_vert:XS,linedashed_frag:qS,meshbasic_vert:YS,meshbasic_frag:ZS,meshlambert_vert:JS,meshlambert_frag:$S,meshmatcap_vert:KS,meshmatcap_frag:QS,meshnormal_vert:jS,meshnormal_frag:tb,meshphong_vert:eb,meshphong_frag:nb,meshphysical_vert:ib,meshphysical_frag:rb,meshtoon_vert:sb,meshtoon_frag:ob,points_vert:ab,points_frag:lb,shadow_vert:cb,shadow_frag:hb,sprite_vert:ub,sprite_frag:fb},Ot={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},lr={basic:{uniforms:Fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Fn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Fn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Fn([Ot.points,Ot.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Fn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Fn([Ot.common,Ot.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Fn([Ot.sprite,Ot.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Fn([Ot.common,Ot.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Fn([Ot.lights,Ot.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};lr.physical={uniforms:Fn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Lu={r:0,b:0,g:0},so=new Xi,db=new Fe;function pb(r,t,e,n,i,s,o){let a=new pe(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1,A=g(M);A===null?p(a,l):A&&A.isColor&&(p(A,1),x=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Fl)?(h===void 0&&(h=new $e(new Ii(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ro(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),so.copy(x.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(db.makeRotationFromEuler(so)),h.material.toneMapped=ve.getTransfer(A.colorSpace)!==Ee,(u!==A||f!==A.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new $e(new ls(2,2),new Nn({name:"BackgroundMaterial",uniforms:ro(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ve.getTransfer(A.colorSpace)!==Ee,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Lu,Tp(r)),n.buffers.color.setClear(Lu.r,Lu.g,Lu.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:b}}function mb(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(y,D,U,B,H){let Z=!1,W=u(B,U,D);s!==W&&(s=W,c(s.object)),Z=d(y,B,U,H),Z&&g(y,B,U,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(y,D,U,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,D,U){let B=U.wireframe===!0,H=n[y.id];H===void 0&&(H={},n[y.id]=H);let Z=H[D.id];Z===void 0&&(Z={},H[D.id]=Z);let W=Z[B];return W===void 0&&(W=f(l()),Z[B]=W),W}function f(y){let D=[],U=[],B=[];for(let H=0;H<e;H++)D[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,D,U,B){let H=s.attributes,Z=D.attributes,W=0,et=U.getAttributes();for(let q in et)if(et[q].location>=0){let L=H[q],F=Z[q];if(F===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(F=y.instanceColor)),L===void 0||L.attribute!==F||F&&L.data!==F.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function g(y,D,U,B){let H={},Z=D.attributes,W=0,et=U.getAttributes();for(let q in et)if(et[q].location>=0){let L=Z[q];L===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(L=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(L=y.instanceColor));let F={};F.attribute=L,L&&L.data&&(F.data=L.data),H[q]=F,W++}s.attributes=H,s.attributesNum=W,s.index=B}function _(){let y=s.newAttributes;for(let D=0,U=y.length;D<U;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){let U=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;U[y]=1,B[y]===0&&(r.enableVertexAttribArray(y),B[y]=1),H[y]!==D&&(r.vertexAttribDivisor(y,D),H[y]=D)}function b(){let y=s.newAttributes,D=s.enabledAttributes;for(let U=0,B=D.length;U<B;U++)D[U]!==y[U]&&(r.disableVertexAttribArray(U),D[U]=0)}function M(y,D,U,B,H,Z,W){W===!0?r.vertexAttribIPointer(y,D,U,H,Z):r.vertexAttribPointer(y,D,U,B,H,Z)}function x(y,D,U,B){_();let H=B.attributes,Z=U.getAttributes(),W=D.defaultAttributeValues;for(let et in Z){let q=Z[et];if(q.location>=0){let mt=H[et];if(mt===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor)),mt!==void 0){let L=mt.normalized,F=mt.itemSize,$=t.get(mt);if($===void 0)continue;let ut=$.buffer,N=$.type,K=$.bytesPerElement,j=N===r.INT||N===r.UNSIGNED_INT||mt.gpuType===tu;if(mt.isInterleavedBufferAttribute){let Q=mt.data,dt=Q.stride,Tt=mt.offset;if(Q.isInstancedInterleavedBuffer){for(let St=0;St<q.locationSize;St++)p(q.location+St,Q.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let St=0;St<q.locationSize;St++)m(q.location+St);r.bindBuffer(r.ARRAY_BUFFER,ut);for(let St=0;St<q.locationSize;St++)M(q.location+St,F/q.locationSize,N,L,dt*K,(Tt+F/q.locationSize*St)*K,j)}else{if(mt.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,mt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);r.bindBuffer(r.ARRAY_BUFFER,ut);for(let Q=0;Q<q.locationSize;Q++)M(q.location+Q,F/q.locationSize,N,L,F*K,F/q.locationSize*Q*K,j)}}else if(W!==void 0){let L=W[et];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(q.location,L);break;case 3:r.vertexAttrib3fv(q.location,L);break;case 4:r.vertexAttrib4fv(q.location,L);break;default:r.vertexAttrib1fv(q.location,L)}}}}b()}function A(){C();for(let y in n){let D=n[y];for(let U in D){let B=D[U];for(let H in B)h(B[H].object),delete B[H];delete D[U]}delete n[y]}}function v(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let U in D){let B=D[U];for(let H in B)h(B[H].object),delete B[H];delete D[U]}delete n[y.id]}function w(y){for(let D in n){let U=n[D];if(U[y.id]===void 0)continue;let B=U[y.id];for(let H in B)h(B[H].object),delete B[H];delete U[y.id]}}function C(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function gb(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _b(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Li&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===aa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==or&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ar&&!C)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,v=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:v}}function xb(r){let t=this,e=null,n=0,i=!1,s=!1,o=new tr,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:n,M=b*4,x=p.clippingState||null;l.value=x,x=h(g,f,M,d);for(let A=0;A!==M;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function vb(r){let t=new WeakMap;function e(o,a){return a===sa?o.mapping=eo:a===Qh&&(o.mapping=no),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sa||a===Qh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wh(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ca=4,C_=[.125,.215,.35,.446,.526,.582],lo=20,Rp=new Ul,R_=new pe,Pp=null,Ip=0,Dp=0,Lp=!1,ao=(1+Math.sqrt(5))/2,la=1/ao,P_=[new z(-ao,la,0),new z(ao,la,0),new z(-la,0,ao),new z(la,0,ao),new z(0,ao,-la),new z(0,ao,la),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],yb=new z,Fu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=yb}=s;Pp=this._renderer.getRenderTarget(),Ip=this._renderer.getActiveCubeFace(),Dp=this._renderer.getActiveMipmapLevel(),Lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pp,Ip,Dp),this._renderer.xr.enabled=Lp,t.scissorTest=!1,Uu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===eo||t.mapping===no?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pp=this._renderer.getRenderTarget(),Ip=this._renderer.getActiveCubeFace(),Dp=this._renderer.getActiveMipmapLevel(),Lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:aa,format:Li,colorSpace:Js,depthBuffer:!1},i=I_(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I_(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mb(s)),this._blurMaterial=Sb(s,t,e)}return i}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,Rp)}_sceneToCubeUV(t,e,n,i,s){let l=new ln(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(R_),u.toneMapping=Or,u.autoClear=!1;let g=new rr({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),_=new $e(new Ii,g),m=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(R_),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let x=this._cubeSize;Uu(i,M*x,b>2?x:0,x,x),u.setRenderTarget(i),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===eo||t.mapping===no;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=L_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D_());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Uu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Rp)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=P_[(i-s-1)%P_.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*lo-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):lo;m>lo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lo}`);let p=[],b=0;for(let w=0;w<lo;++w){let C=w/_,S=Math.exp(-C*C/2);p.push(S),w===0?b+=S:w<m&&(b+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let x=this._sizeLods[i],A=3*x*(i>M-ca?i-M+ca:0),v=4*(this._cubeSize-x);Uu(e,A,v,3*x,2*x),l.setRenderTarget(e),l.render(u,Rp)}};function Mb(r){let t=[],e=[],n=[],i=r,s=r-ca+1+C_.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ca?l=C_[o-r+ca-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let v=0;v<d;v++){let w=v%3*2/3-1,C=v>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(S,_*g*v),M.set(f,m*g*v);let y=[v,v,v,v,v,v];x.set(y,p*g*v)}let A=new _n;A.setAttribute("position",new gn(b,_)),A.setAttribute("uv",new gn(M,m)),A.setAttribute("faceIndex",new gn(x,p)),t.push(A),i>ca&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function I_(r,t,e){let n=new Pi(r,t,e);return n.texture.mapping=Fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uu(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Sb(r,t,e){let n=new Float32Array(lo),i=new z(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:lo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function D_(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function L_(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function Hp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bb(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sa||l===Qh,h=l===eo||l===no;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Fu(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Fu(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tb(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wb(r,t,e,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let M=0,x=b.length;M<x;M+=3){let A=b[M+0],v=b[M+1],w=b[M+2];f.push(A,v,v,w,w,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let A=M+0,v=M+1,w=M+2;f.push(A,v,v,w,w,A)}}else return;let m=new(bp(f)?fl:ul)(f,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Eb(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ab(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cb(r,t,e){let n=new WeakMap,i=new He;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let v=new Float32Array(x*A*4*u),w=new cl(v,x,A,u);w.type=ar,w.needsUpdate=!0;let C=M*4;for(let y=0;y<u;y++){let D=m[y],U=p[y],B=b[y],H=x*A*4*y;for(let Z=0;Z<D.count;Z++){let W=Z*C;d===!0&&(i.fromBufferAttribute(D,Z),v[H+W+0]=i.x,v[H+W+1]=i.y,v[H+W+2]=i.z,v[H+W+3]=0),g===!0&&(i.fromBufferAttribute(U,Z),v[H+W+4]=i.x,v[H+W+5]=i.y,v[H+W+6]=i.z,v[H+W+7]=0),_===!0&&(i.fromBufferAttribute(B,Z),v[H+W+8]=i.x,v[H+W+9]=i.y,v[H+W+10]=i.z,v[H+W+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new At(x,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Rb(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Q_=new wn,U_=new _l(1,1),j_=new cl,tx=new Sh,ex=new pl,N_=[],F_=[],O_=new Float32Array(16),B_=new Float32Array(9),z_=new Float32Array(4);function ua(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=N_[i];if(s===void 0&&(s=new Float32Array(i),N_[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function cn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function hn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Bu(r,t){let e=F_[t];e===void 0&&(e=new Int32Array(t),F_[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Pb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ib(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2fv(this.addr,t),hn(e,t)}}function Db(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;r.uniform3fv(this.addr,t),hn(e,t)}}function Lb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4fv(this.addr,t),hn(e,t)}}function Ub(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;z_.set(n),r.uniformMatrix2fv(this.addr,!1,z_),hn(e,n)}}function Nb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;B_.set(n),r.uniformMatrix3fv(this.addr,!1,B_),hn(e,n)}}function Fb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;O_.set(n),r.uniformMatrix4fv(this.addr,!1,O_),hn(e,n)}}function Ob(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Bb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2iv(this.addr,t),hn(e,t)}}function zb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;r.uniform3iv(this.addr,t),hn(e,t)}}function kb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4iv(this.addr,t),hn(e,t)}}function Vb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Gb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2uiv(this.addr,t),hn(e,t)}}function Hb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;r.uniform3uiv(this.addr,t),hn(e,t)}}function Wb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4uiv(this.addr,t),hn(e,t)}}function Xb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(U_.compareFunction=Mp,s=U_):s=Q_,e.setTexture2D(t||s,i)}function qb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tx,i)}function Yb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ex,i)}function Zb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||j_,i)}function Jb(r){switch(r){case 5126:return Pb;case 35664:return Ib;case 35665:return Db;case 35666:return Lb;case 35674:return Ub;case 35675:return Nb;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return zb;case 35669:case 35673:return kb;case 5125:return Vb;case 36294:return Gb;case 36295:return Hb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Zb}}function $b(r,t){r.uniform1fv(this.addr,t)}function Kb(r,t){let e=ua(t,this.size,2);r.uniform2fv(this.addr,e)}function Qb(r,t){let e=ua(t,this.size,3);r.uniform3fv(this.addr,e)}function jb(r,t){let e=ua(t,this.size,4);r.uniform4fv(this.addr,e)}function tT(r,t){let e=ua(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function eT(r,t){let e=ua(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function nT(r,t){let e=ua(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function iT(r,t){r.uniform1iv(this.addr,t)}function rT(r,t){r.uniform2iv(this.addr,t)}function sT(r,t){r.uniform3iv(this.addr,t)}function oT(r,t){r.uniform4iv(this.addr,t)}function aT(r,t){r.uniform1uiv(this.addr,t)}function lT(r,t){r.uniform2uiv(this.addr,t)}function cT(r,t){r.uniform3uiv(this.addr,t)}function hT(r,t){r.uniform4uiv(this.addr,t)}function uT(r,t,e){let n=this.cache,i=t.length,s=Bu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Q_,s[o])}function fT(r,t,e){let n=this.cache,i=t.length,s=Bu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||tx,s[o])}function dT(r,t,e){let n=this.cache,i=t.length,s=Bu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ex,s[o])}function pT(r,t,e){let n=this.cache,i=t.length,s=Bu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||j_,s[o])}function mT(r){switch(r){case 5126:return $b;case 35664:return Kb;case 35665:return Qb;case 35666:return jb;case 35674:return tT;case 35675:return eT;case 35676:return nT;case 5124:case 35670:return iT;case 35667:case 35671:return rT;case 35668:case 35672:return sT;case 35669:case 35673:return oT;case 5125:return aT;case 36294:return lT;case 36295:return cT;case 36296:return hT;case 35678:case 36198:case 36298:case 36306:case 35682:return uT;case 35679:case 36299:case 36307:return fT;case 35680:case 36300:case 36308:case 36293:return dT;case 36289:case 36303:case 36311:case 36292:return pT}}var Np=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jb(e.type)}},Fp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mT(e.type)}},Op=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Up=/(\w+)(\])?(\[|\.)?/g;function k_(r,t){r.seq.push(t),r.map[t.id]=t}function gT(r,t,e){let n=r.name,i=n.length;for(Up.lastIndex=0;;){let s=Up.exec(n),o=Up.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){k_(e,c===void 0?new Np(a,r,t):new Fp(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Op(a),k_(e,u)),e=u}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);gT(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function V_(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var _T=37297,xT=0;function vT(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var G_=new se;function yT(r){ve._getMatrix(G_,ve.workingColorSpace,r);let t=`mat3( ${G_.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(r)){case ol:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function H_(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+vT(r.getShaderSource(t),o)}else return i}function MT(r,t){let e=yT(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ST(r,t){let e;switch(t){case j0:e="Linear";break;case t_:e="Reinhard";break;case e_:e="Cineon";break;case n_:e="ACESFilmic";break;case r_:e="AgX";break;case s_:e="Neutral";break;case i_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nu=new z;function bT(){ve.getLuminanceCoefficients(Nu);let r=Nu.x.toFixed(4),t=Nu.y.toFixed(4),e=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hl).join(`
`)}function wT(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ET(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Hl(r){return r!==""}function W_(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function X_(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var AT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bp(r){return r.replace(AT,RT)}var CT=new Map;function RT(r,t){let e=ae[t];if(e===void 0){let n=CT.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bp(e)}var PT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q_(r){return r.replace(PT,IT)}function IT(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Y_(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function DT(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===sr&&(t="SHADOWMAP_TYPE_VSM"),t}function LT(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case eo:case no:t="ENVMAP_TYPE_CUBE";break;case Fl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function UT(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case no:t="ENVMAP_MODE_REFRACTION";break}return t}function NT(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ap:t="ENVMAP_BLENDING_MULTIPLY";break;case K0:t="ENVMAP_BLENDING_MIX";break;case Q0:t="ENVMAP_BLENDING_ADD";break}return t}function FT(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function OT(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=DT(e),c=LT(e),h=UT(e),u=NT(e),f=FT(e),d=TT(e),g=wT(s),_=i.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hl).join(`
`),p.length>0&&(p+=`
`)):(m=[Y_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hl).join(`
`),p=[Y_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Or?"#define TONE_MAPPING":"",e.toneMapping!==Or?ae.tonemapping_pars_fragment:"",e.toneMapping!==Or?ST("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,MT("linearToOutputTexel",e.outputColorSpace),bT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hl).join(`
`)),o=Bp(o),o=W_(o,e),o=X_(o,e),a=Bp(a),a=W_(a,e),a=X_(a,e),o=q_(o),a=q_(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,x=b+p+a,A=V_(i,i.VERTEX_SHADER,M),v=V_(i,i.FRAGMENT_SHADER,x);i.attachShader(_,A),i.attachShader(_,v),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(D){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(A).trim(),H=i.getShaderInfoLog(v).trim(),Z=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,A,v);else{let et=H_(i,A,"vertex"),q=H_(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+et+`
`+q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||H==="")&&(W=!1);W&&(D.diagnostics={runnable:Z,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(A),i.deleteShader(v),C=new ha(i,_),S=ET(i,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,_T)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xT++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=v,this}var BT=0,zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kp(t),e.set(t,n)),n}},kp=class{constructor(t){this.id=BT++,this.code=t,this.usedTimes=0}};function zT(r,t,e,n,i,s,o){let a=new hl,l=new zp,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,U,B){let H=U.fog,Z=B.geometry,W=S.isMeshStandardMaterial?U.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),q=et&&et.mapping===Fl?et.image.height:null,mt=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let L=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,F=L!==void 0?L.length:0,$=0;Z.morphAttributes.position!==void 0&&($=1),Z.morphAttributes.normal!==void 0&&($=2),Z.morphAttributes.color!==void 0&&($=3);let ut,N,K,j;if(mt){let ft=lr[mt];ut=ft.vertexShader,N=ft.fragmentShader}else ut=S.vertexShader,N=S.fragmentShader,l.update(S),K=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let Q=r.getRenderTarget(),dt=r.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,St=B.isBatchedMesh===!0,Nt=!!S.map,st=!!S.matcap,nt=!!et,P=!!S.aoMap,Lt=!!S.lightMap,gt=!!S.bumpMap,O=!!S.normalMap,yt=!!S.displacementMap,Xt=!!S.emissiveMap,Ct=!!S.metalnessMap,R=!!S.roughnessMap,T=S.anisotropy>0,Y=S.clearcoat>0,at=S.dispersion>0,lt=S.iridescence>0,ot=S.sheen>0,Rt=S.transmission>0,wt=T&&!!S.anisotropyMap,It=Y&&!!S.clearcoatMap,ee=Y&&!!S.clearcoatNormalMap,Mt=Y&&!!S.clearcoatRoughnessMap,Et=lt&&!!S.iridescenceMap,$t=lt&&!!S.iridescenceThicknessMap,Yt=ot&&!!S.sheenColorMap,Ft=ot&&!!S.sheenRoughnessMap,V=!!S.specularMap,rt=!!S.specularColorMap,xt=!!S.specularIntensityMap,I=Rt&&!!S.transmissionMap,ct=Rt&&!!S.thicknessMap,X=!!S.gradientMap,it=!!S.alphaMap,pt=S.alphaTest>0,_t=!!S.alphaHash,Vt=!!S.extensions,Pt=Or;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=r.toneMapping);let Zt={shaderID:mt,shaderType:S.type,shaderName:S.name,vertexShader:ut,fragmentShader:N,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:St,batchingColor:St&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Js,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:st,envMap:nt,envMapMode:nt&&et.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:Lt,bumpMap:gt,normalMap:O,displacementMap:f&&yt,emissiveMap:Xt,normalMapObjectSpace:O&&S.normalMapType===c_,normalMapTangentSpace:O&&S.normalMapType===yp,metalnessMap:Ct,roughnessMap:R,anisotropy:T,anisotropyMap:wt,clearcoat:Y,clearcoatMap:It,clearcoatNormalMap:ee,clearcoatRoughnessMap:Mt,dispersion:at,iridescence:lt,iridescenceMap:Et,iridescenceThicknessMap:$t,sheen:ot,sheenColorMap:Yt,sheenRoughnessMap:Ft,specularMap:V,specularColorMap:rt,specularIntensityMap:xt,transmission:Rt,transmissionMap:I,thicknessMap:ct,gradientMap:X,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:pt,alphaHash:_t,combine:S.combine,mapUv:Nt&&_(S.map.channel),aoMapUv:P&&_(S.aoMap.channel),lightMapUv:Lt&&_(S.lightMap.channel),bumpMapUv:gt&&_(S.bumpMap.channel),normalMapUv:O&&_(S.normalMap.channel),displacementMapUv:yt&&_(S.displacementMap.channel),emissiveMapUv:Xt&&_(S.emissiveMap.channel),metalnessMapUv:Ct&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:wt&&_(S.anisotropyMap.channel),clearcoatMapUv:It&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(S.sheenRoughnessMap.channel),specularMapUv:V&&_(S.specularMap.channel),specularColorMapUv:rt&&_(S.specularColorMap.channel),specularIntensityMapUv:xt&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:ct&&_(S.thicknessMap.channel),alphaMapUv:it&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(O||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Nt||it),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&ve.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Xt&&S.emissiveMap.isVideoTexture===!0&&ve.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===oi,flipSided:S.side===Jn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(b(y,S),M(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let y=g[S.type],D;if(y){let U=lr[y];D=S_.clone(U.uniforms)}else D=S.uniforms;return D}function A(S,y){let D;for(let U=0,B=h.length;U<B;U++){let H=h[U];if(H.cacheKey===y){D=H,++D.usedTimes;break}}return D===void 0&&(D=new OT(r,y,S,s),h.push(D)),D}function v(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:v,releaseShaderCache:w,programs:h,dispose:C}}function kT(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function VT(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Z_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function J_(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||VT),n.length>1&&n.sort(f||Z_),i.length>1&&i.sort(f||Z_)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function GT(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new J_,r.set(n,[o])):i>=s.length?(o=new J_,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function HT(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new pe};break;case"SpotLight":e={position:new z,direction:new z,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new z,halfWidth:new z,halfHeight:new z};break}return r[t.id]=e,e}}}function WT(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var XT=0;function qT(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function YT(r){let t=new HT,e=WT(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,s=new Fe,o=new Fe;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,M=0,x=0,A=0,v=0,w=0;c.sort(qT);for(let S=0,y=c.length;S<y;S++){let D=c[S],U=D.color,B=D.intensity,H=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],B);w++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let et=D.shadow,q=e.get(D);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=D.shadow.matrix,b++}n.directional[d]=W,d++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(U).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;let et=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,et.updateMatrices(D),D.castShadow&&v++),n.spotLightMatrix[_]=et.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Z,x++}_++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(U).multiplyScalar(B),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=W,m++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let et=D.shadow,q=e.get(D);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=W,g++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(B),W.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=W,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-v,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=w,n.version=XT++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function $_(r){let t=new YT(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ZT(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new $_(r),t.set(i,[a])):s>=o.length?(a=new $_(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var JT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$T=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function KT(r,t,e){let n=new ea,i=new At,s=new At,o=new He,a=new Ih({depthPacking:l_}),l=new Dh,c={},h=e.maxTextureSize,u={[Ir]:Jn,[Jn]:Ir,[oi]:oi},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:JT,fragmentShader:$T}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rp;let p=this.type;this.render=function(v,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let S=r.getRenderTarget(),y=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Fr),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==sr&&this.type===sr,H=p===sr&&this.type!==sr;for(let Z=0,W=v.length;Z<W;Z++){let et=v[Z],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let mt=q.getFrameExtents();if(i.multiply(mt),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/mt.x),i.x=s.x*mt.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/mt.y),i.y=s.y*mt.y,q.mapSize.y=s.y)),q.map===null||B===!0||H===!0){let F=this.type!==sr?{minFilter:si,magFilter:si}:{};q.map!==null&&q.map.dispose(),q.map=new Pi(i.x,i.y,F),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();let L=q.getViewportCount();for(let F=0;F<L;F++){let $=q.getViewport(F);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),U.viewport(o),q.updateMatrices(et,F),n=q.getFrustum(),x(w,C,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===sr&&b(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,y,D)};function b(v,w){let C=t.update(_);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Pi(i.x,i.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,r.setRenderTarget(v.mapPass),r.clear(),r.renderBufferDirect(w,null,C,f,_,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,r.setRenderTarget(v.map),r.clear(),r.renderBufferDirect(w,null,C,d,_,null)}function M(v,w,C,S){let y=null,D=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)y=D;else if(y=C.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=y.uuid,B=w.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let Z=H[B];Z===void 0&&(Z=y.clone(),H[B]=Z,w.addEventListener("dispose",A)),y=Z}if(y.visible=w.visible,y.wireframe=w.wireframe,S===sr?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=r.properties.get(y);U.light=C}return y}function x(v,w,C,S,y){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&y===sr)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);let B=t.update(v),H=v.material;if(Array.isArray(H)){let Z=B.groups;for(let W=0,et=Z.length;W<et;W++){let q=Z[W],mt=H[q.materialIndex];if(mt&&mt.visible){let L=M(v,mt,S,y);v.onBeforeShadow(r,v,w,C,B,L,q),r.renderBufferDirect(C,null,B,L,v,q),v.onAfterShadow(r,v,w,C,B,L,q)}}}else if(H.visible){let Z=M(v,H,S,y);v.onBeforeShadow(r,v,w,C,B,Z,null),r.renderBufferDirect(C,null,B,Z,v,null),v.onAfterShadow(r,v,w,C,B,Z,null)}}let U=v.children;for(let B=0,H=U.length;B<H;B++)x(U[B],w,C,S,y)}function A(v){v.target.removeEventListener("dispose",A);for(let C in c){let S=c[C],y=v.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var QT={[Xh]:qh,[Yh]:$h,[Zh]:Kh,[Ys]:Jh,[qh]:Xh,[$h]:Yh,[Kh]:Zh,[Jh]:Ys};function jT(r,t){function e(){let I=!1,ct=new He,X=null,it=new He(0,0,0,0);return{setMask:function(pt){X!==pt&&!I&&(r.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){I=pt},setClear:function(pt,_t,Vt,Pt,Zt){Zt===!0&&(pt*=Pt,_t*=Pt,Vt*=Pt),ct.set(pt,_t,Vt,Pt),it.equals(ct)===!1&&(r.clearColor(pt,_t,Vt,Pt),it.copy(ct))},reset:function(){I=!1,X=null,it.set(-1,0,0,0)}}}function n(){let I=!1,ct=!1,X=null,it=null,pt=null;return{setReversed:function(_t){if(ct!==_t){let Vt=t.get("EXT_clip_control");ct?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Pt=pt;pt=null,this.setClear(Pt)}ct=_t},getReversed:function(){return ct},setTest:function(_t){_t?Q(r.DEPTH_TEST):dt(r.DEPTH_TEST)},setMask:function(_t){X!==_t&&!I&&(r.depthMask(_t),X=_t)},setFunc:function(_t){if(ct&&(_t=QT[_t]),it!==_t){switch(_t){case Xh:r.depthFunc(r.NEVER);break;case qh:r.depthFunc(r.ALWAYS);break;case Yh:r.depthFunc(r.LESS);break;case Ys:r.depthFunc(r.LEQUAL);break;case Zh:r.depthFunc(r.EQUAL);break;case Jh:r.depthFunc(r.GEQUAL);break;case $h:r.depthFunc(r.GREATER);break;case Kh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=_t}},setLocked:function(_t){I=_t},setClear:function(_t){pt!==_t&&(ct&&(_t=1-_t),r.clearDepth(_t),pt=_t)},reset:function(){I=!1,X=null,it=null,pt=null,ct=!1}}}function i(){let I=!1,ct=null,X=null,it=null,pt=null,_t=null,Vt=null,Pt=null,Zt=null;return{setTest:function(ft){I||(ft?Q(r.STENCIL_TEST):dt(r.STENCIL_TEST))},setMask:function(ft){ct!==ft&&!I&&(r.stencilMask(ft),ct=ft)},setFunc:function(ft,bt,Dt){(X!==ft||it!==bt||pt!==Dt)&&(r.stencilFunc(ft,bt,Dt),X=ft,it=bt,pt=Dt)},setOp:function(ft,bt,Dt){(_t!==ft||Vt!==bt||Pt!==Dt)&&(r.stencilOp(ft,bt,Dt),_t=ft,Vt=bt,Pt=Dt)},setLocked:function(ft){I=ft},setClear:function(ft){Zt!==ft&&(r.clearStencil(ft),Zt=ft)},reset:function(){I=!1,ct=null,X=null,it=null,pt=null,_t=null,Vt=null,Pt=null,Zt=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,x=null,A=null,v=null,w=new pe(0,0,0),C=0,S=!1,y=null,D=null,U=null,B=null,H=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=et>=2);let mt=null,L={},F=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),ut=new He().fromArray(F),N=new He().fromArray($);function K(I,ct,X,it){let pt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(I,_t),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<X;Vt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(ct+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return _t}let j={};j[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),o.setFunc(Ys),gt(!1),O(ip),Q(r.CULL_FACE),P(Fr);function Q(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function dt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Tt(I,ct){return u[I]!==ct?(r.bindFramebuffer(I,ct),u[I]=ct,I===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ct),I===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function St(I,ct){let X=d,it=!1;if(I){X=f.get(ct),X===void 0&&(X=[],f.set(ct,X));let pt=I.textures;if(X.length!==pt.length||X[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Vt=pt.length;_t<Vt;_t++)X[_t]=r.COLOR_ATTACHMENT0+_t;X.length=pt.length,it=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,it=!0);it&&r.drawBuffers(X)}function Nt(I){return g!==I?(r.useProgram(I),g=I,!0):!1}let st={[rs]:r.FUNC_ADD,[U0]:r.FUNC_SUBTRACT,[N0]:r.FUNC_REVERSE_SUBTRACT};st[F0]=r.MIN,st[O0]=r.MAX;let nt={[B0]:r.ZERO,[z0]:r.ONE,[k0]:r.SRC_COLOR,[ph]:r.SRC_ALPHA,[q0]:r.SRC_ALPHA_SATURATE,[W0]:r.DST_COLOR,[G0]:r.DST_ALPHA,[V0]:r.ONE_MINUS_SRC_COLOR,[mh]:r.ONE_MINUS_SRC_ALPHA,[X0]:r.ONE_MINUS_DST_COLOR,[H0]:r.ONE_MINUS_DST_ALPHA,[Y0]:r.CONSTANT_COLOR,[Z0]:r.ONE_MINUS_CONSTANT_COLOR,[J0]:r.CONSTANT_ALPHA,[$0]:r.ONE_MINUS_CONSTANT_ALPHA};function P(I,ct,X,it,pt,_t,Vt,Pt,Zt,ft){if(I===Fr){_===!0&&(dt(r.BLEND),_=!1);return}if(_===!1&&(Q(r.BLEND),_=!0),I!==L0){if(I!==m||ft!==S){if((p!==rs||x!==rs)&&(r.blendEquation(r.FUNC_ADD),p=rs,x=rs),ft)switch(I){case qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nl:r.blendFunc(r.ONE,r.ONE);break;case sp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case op:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case sp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case op:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,M=null,A=null,v=null,w.set(0,0,0),C=0,m=I,S=ft}return}pt=pt||ct,_t=_t||X,Vt=Vt||it,(ct!==p||pt!==x)&&(r.blendEquationSeparate(st[ct],st[pt]),p=ct,x=pt),(X!==b||it!==M||_t!==A||Vt!==v)&&(r.blendFuncSeparate(nt[X],nt[it],nt[_t],nt[Vt]),b=X,M=it,A=_t,v=Vt),(Pt.equals(w)===!1||Zt!==C)&&(r.blendColor(Pt.r,Pt.g,Pt.b,Zt),w.copy(Pt),C=Zt),m=I,S=!1}function Lt(I,ct){I.side===oi?dt(r.CULL_FACE):Q(r.CULL_FACE);let X=I.side===Jn;ct&&(X=!X),gt(X),I.blending===qs&&I.transparent===!1?P(Fr):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let it=I.stencilWrite;a.setTest(it),it&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function gt(I){y!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),y=I)}function O(I){I!==I0?(Q(r.CULL_FACE),I!==D&&(I===ip?r.cullFace(r.BACK):I===D0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):dt(r.CULL_FACE),D=I}function yt(I){I!==U&&(W&&r.lineWidth(I),U=I)}function Xt(I,ct,X){I?(Q(r.POLYGON_OFFSET_FILL),(B!==ct||H!==X)&&(r.polygonOffset(ct,X),B=ct,H=X)):dt(r.POLYGON_OFFSET_FILL)}function Ct(I){I?Q(r.SCISSOR_TEST):dt(r.SCISSOR_TEST)}function R(I){I===void 0&&(I=r.TEXTURE0+Z-1),mt!==I&&(r.activeTexture(I),mt=I)}function T(I,ct,X){X===void 0&&(mt===null?X=r.TEXTURE0+Z-1:X=mt);let it=L[X];it===void 0&&(it={type:void 0,texture:void 0},L[X]=it),(it.type!==I||it.texture!==ct)&&(mt!==X&&(r.activeTexture(X),mt=X),r.bindTexture(I,ct||j[I]),it.type=I,it.texture=ct)}function Y(){let I=L[mt];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function at(){try{r.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{r.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{r.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{r.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{r.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{r.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{r.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{r.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{r.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{r.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(I){ut.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),ut.copy(I))}function Ft(I){N.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),N.copy(I))}function V(I,ct){let X=c.get(ct);X===void 0&&(X=new WeakMap,c.set(ct,X));let it=X.get(I);it===void 0&&(it=r.getUniformBlockIndex(ct,I.name),X.set(I,it))}function rt(I,ct){let it=c.get(ct).get(I);l.get(ct)!==it&&(r.uniformBlockBinding(ct,it,I.__bindingPointIndex),l.set(ct,it))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},mt=null,L={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,x=null,A=null,v=null,w=new pe(0,0,0),C=0,S=!1,y=null,D=null,U=null,B=null,H=null,ut.set(0,0,r.canvas.width,r.canvas.height),N.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:dt,bindFramebuffer:Tt,drawBuffers:St,useProgram:Nt,setBlending:P,setMaterial:Lt,setFlipSided:gt,setCullFace:O,setLineWidth:yt,setPolygonOffset:Xt,setScissorTest:Ct,activeTexture:R,bindTexture:T,unbindTexture:Y,compressedTexImage2D:at,compressedTexImage3D:lt,texImage2D:Et,texImage3D:$t,updateUBOMapping:V,uniformBlockBinding:rt,texStorage2D:ee,texStorage3D:Mt,texSubImage2D:ot,texSubImage3D:Rt,compressedTexSubImage2D:wt,compressedTexSubImage3D:It,scissor:Yt,viewport:Ft,reset:xt}}function tw(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):ll("canvas")}function _(R,T,Y){let at=1,lt=Ct(R);if((lt.width>Y||lt.height>Y)&&(at=Y/Math.max(lt.width,lt.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(at*lt.width),Rt=Math.floor(at*lt.height);u===void 0&&(u=g(ot,Rt));let wt=T?g(ot,Rt):u;return wt.width=ot,wt.height=Rt,wt.getContext("2d").drawImage(R,0,0,ot,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+ot+"x"+Rt+")."),wt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(R,T,Y,at,lt=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ot=T;if(T===r.RED&&(Y===r.FLOAT&&(ot=r.R32F),Y===r.HALF_FLOAT&&(ot=r.R16F),Y===r.UNSIGNED_BYTE&&(ot=r.R8)),T===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.R8UI),Y===r.UNSIGNED_SHORT&&(ot=r.R16UI),Y===r.UNSIGNED_INT&&(ot=r.R32UI),Y===r.BYTE&&(ot=r.R8I),Y===r.SHORT&&(ot=r.R16I),Y===r.INT&&(ot=r.R32I)),T===r.RG&&(Y===r.FLOAT&&(ot=r.RG32F),Y===r.HALF_FLOAT&&(ot=r.RG16F),Y===r.UNSIGNED_BYTE&&(ot=r.RG8)),T===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.RG8UI),Y===r.UNSIGNED_SHORT&&(ot=r.RG16UI),Y===r.UNSIGNED_INT&&(ot=r.RG32UI),Y===r.BYTE&&(ot=r.RG8I),Y===r.SHORT&&(ot=r.RG16I),Y===r.INT&&(ot=r.RG32I)),T===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(ot=r.RGB16UI),Y===r.UNSIGNED_INT&&(ot=r.RGB32UI),Y===r.BYTE&&(ot=r.RGB8I),Y===r.SHORT&&(ot=r.RGB16I),Y===r.INT&&(ot=r.RGB32I)),T===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(ot=r.RGBA16UI),Y===r.UNSIGNED_INT&&(ot=r.RGBA32UI),Y===r.BYTE&&(ot=r.RGBA8I),Y===r.SHORT&&(ot=r.RGBA16I),Y===r.INT&&(ot=r.RGBA32I)),T===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(ot=r.RGB9_E5),T===r.RGBA){let Rt=lt?ol:ve.getTransfer(at);Y===r.FLOAT&&(ot=r.RGBA32F),Y===r.HALF_FLOAT&&(ot=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(ot=Rt===Ee?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(ot=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(ot=r.RGB5_A1)}return(ot===r.R16F||ot===r.R32F||ot===r.RG16F||ot===r.RG32F||ot===r.RGBA16F||ot===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(R,T){let Y;return R?T===null||T===fs||T===io?Y=r.DEPTH24_STENCIL8:T===ar?Y=r.DEPTH32F_STENCIL8:T===oa&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fs||T===io?Y=r.DEPTH_COMPONENT24:T===ar?Y=r.DEPTH_COMPONENT32F:T===oa&&(Y=r.DEPTH_COMPONENT16),Y}function A(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==si&&R.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function v(R){let T=R.target;T.removeEventListener("dispose",v),C(T),T.isVideoTexture&&h.delete(T)}function w(R){let T=R.target;T.removeEventListener("dispose",w),y(T)}function C(R){let T=n.get(R);if(T.__webglInit===void 0)return;let Y=R.source,at=f.get(Y);if(at){let lt=at[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&S(R),Object.keys(at).length===0&&f.delete(Y)}n.remove(R)}function S(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let Y=R.source,at=f.get(Y);delete at[T.__cacheKey],o.memory.textures--}function y(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let lt=0;lt<T.__webglFramebuffer[at].length;lt++)r.deleteFramebuffer(T.__webglFramebuffer[at][lt]);else r.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)r.deleteFramebuffer(T.__webglFramebuffer[at]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=R.textures;for(let at=0,lt=Y.length;at<lt;at++){let ot=n.get(Y[at]);ot.__webglTexture&&(r.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Y[at])}n.remove(R)}let D=0;function U(){D=0}function B(){let R=D;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function H(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Z(R,T){let Y=n.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let at=R.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(Y,R,T);return}}e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+T)}function W(R,T){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){N(Y,R,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+T)}function et(R,T){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){N(Y,R,T);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+T)}function q(R,T){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){K(Y,R,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+T)}let mt={[ss]:r.REPEAT,[is]:r.CLAMP_TO_EDGE,[gh]:r.MIRRORED_REPEAT},L={[si]:r.NEAREST,[o_]:r.NEAREST_MIPMAP_NEAREST,[Ol]:r.NEAREST_MIPMAP_LINEAR,[_i]:r.LINEAR,[jh]:r.LINEAR_MIPMAP_NEAREST,[us]:r.LINEAR_MIPMAP_LINEAR},F={[h_]:r.NEVER,[g_]:r.ALWAYS,[u_]:r.LESS,[Mp]:r.LEQUAL,[f_]:r.EQUAL,[m_]:r.GEQUAL,[d_]:r.GREATER,[p_]:r.NOTEQUAL};function $(R,T){if(T.type===ar&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===jh||T.magFilter===Ol||T.magFilter===us||T.minFilter===_i||T.minFilter===jh||T.minFilter===Ol||T.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,mt[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,mt[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,mt[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===si||T.minFilter!==Ol&&T.minFilter!==us||T.type===ar&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ut(R,T){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",v));let at=T.source,lt=f.get(at);lt===void 0&&(lt={},f.set(at,lt));let ot=H(T);if(ot!==R.__cacheKey){lt[ot]===void 0&&(lt[ot]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[ot].usedTimes++;let Rt=lt[R.__cacheKey];Rt!==void 0&&(lt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(T)),R.__cacheKey=ot,R.__webglTexture=lt[ot].texture}return Y}function N(R,T,Y){let at=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=r.TEXTURE_3D);let lt=ut(R,T),ot=T.source;e.bindTexture(at,R.__webglTexture,r.TEXTURE0+Y);let Rt=n.get(ot);if(ot.version!==Rt.__version||lt===!0){e.activeTexture(r.TEXTURE0+Y);let wt=ve.getPrimaries(ve.workingColorSpace),It=T.colorSpace===Br?null:ve.getPrimaries(T.colorSpace),ee=T.colorSpace===Br||wt===It?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=_(T.image,!1,i.maxTextureSize);Mt=Xt(T,Mt);let Et=s.convert(T.format,T.colorSpace),$t=s.convert(T.type),Yt=M(T.internalFormat,Et,$t,T.colorSpace,T.isVideoTexture);$(at,T);let Ft,V=T.mipmaps,rt=T.isVideoTexture!==!0,xt=Rt.__version===void 0||lt===!0,I=ot.dataReady,ct=A(T,Mt);if(T.isDepthTexture)Yt=x(T.format===Zs,T.type),xt&&(rt?e.texStorage2D(r.TEXTURE_2D,1,Yt,Mt.width,Mt.height):e.texImage2D(r.TEXTURE_2D,0,Yt,Mt.width,Mt.height,0,Et,$t,null));else if(T.isDataTexture)if(V.length>0){rt&&xt&&e.texStorage2D(r.TEXTURE_2D,ct,Yt,V[0].width,V[0].height);for(let X=0,it=V.length;X<it;X++)Ft=V[X],rt?I&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,Ft.width,Ft.height,Et,$t,Ft.data):e.texImage2D(r.TEXTURE_2D,X,Yt,Ft.width,Ft.height,0,Et,$t,Ft.data);T.generateMipmaps=!1}else rt?(xt&&e.texStorage2D(r.TEXTURE_2D,ct,Yt,Mt.width,Mt.height),I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Et,$t,Mt.data)):e.texImage2D(r.TEXTURE_2D,0,Yt,Mt.width,Mt.height,0,Et,$t,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Yt,V[0].width,V[0].height,Mt.depth);for(let X=0,it=V.length;X<it;X++)if(Ft=V[X],T.format!==Li)if(Et!==null)if(rt){if(I)if(T.layerUpdates.size>0){let pt=Cp(Ft.width,Ft.height,T.format,T.type);for(let _t of T.layerUpdates){let Vt=Ft.data.subarray(_t*pt/Ft.data.BYTES_PER_ELEMENT,(_t+1)*pt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,_t,Ft.width,Ft.height,1,Et,Vt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,Ft.width,Ft.height,Mt.depth,Et,Ft.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Yt,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?I&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,Ft.width,Ft.height,Mt.depth,Et,$t,Ft.data):e.texImage3D(r.TEXTURE_2D_ARRAY,X,Yt,Ft.width,Ft.height,Mt.depth,0,Et,$t,Ft.data)}else{rt&&xt&&e.texStorage2D(r.TEXTURE_2D,ct,Yt,V[0].width,V[0].height);for(let X=0,it=V.length;X<it;X++)Ft=V[X],T.format!==Li?Et!==null?rt?I&&e.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,Ft.width,Ft.height,Et,Ft.data):e.compressedTexImage2D(r.TEXTURE_2D,X,Yt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?I&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,Ft.width,Ft.height,Et,$t,Ft.data):e.texImage2D(r.TEXTURE_2D,X,Yt,Ft.width,Ft.height,0,Et,$t,Ft.data)}else if(T.isDataArrayTexture)if(rt){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Yt,Mt.width,Mt.height,Mt.depth),I)if(T.layerUpdates.size>0){let X=Cp(Mt.width,Mt.height,T.format,T.type);for(let it of T.layerUpdates){let pt=Mt.data.subarray(it*X/Mt.data.BYTES_PER_ELEMENT,(it+1)*X/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,it,Mt.width,Mt.height,1,Et,$t,pt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Et,$t,Mt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Yt,Mt.width,Mt.height,Mt.depth,0,Et,$t,Mt.data);else if(T.isData3DTexture)rt?(xt&&e.texStorage3D(r.TEXTURE_3D,ct,Yt,Mt.width,Mt.height,Mt.depth),I&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Et,$t,Mt.data)):e.texImage3D(r.TEXTURE_3D,0,Yt,Mt.width,Mt.height,Mt.depth,0,Et,$t,Mt.data);else if(T.isFramebufferTexture){if(xt)if(rt)e.texStorage2D(r.TEXTURE_2D,ct,Yt,Mt.width,Mt.height);else{let X=Mt.width,it=Mt.height;for(let pt=0;pt<ct;pt++)e.texImage2D(r.TEXTURE_2D,pt,Yt,X,it,0,Et,$t,null),X>>=1,it>>=1}}else if(V.length>0){if(rt&&xt){let X=Ct(V[0]);e.texStorage2D(r.TEXTURE_2D,ct,Yt,X.width,X.height)}for(let X=0,it=V.length;X<it;X++)Ft=V[X],rt?I&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,Et,$t,Ft):e.texImage2D(r.TEXTURE_2D,X,Yt,Et,$t,Ft);T.generateMipmaps=!1}else if(rt){if(xt){let X=Ct(Mt);e.texStorage2D(r.TEXTURE_2D,ct,Yt,X.width,X.height)}I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Et,$t,Mt)}else e.texImage2D(r.TEXTURE_2D,0,Yt,Et,$t,Mt);m(T)&&p(at),Rt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function K(R,T,Y){if(T.image.length!==6)return;let at=ut(R,T),lt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+Y);let ot=n.get(lt);if(lt.version!==ot.__version||at===!0){e.activeTexture(r.TEXTURE0+Y);let Rt=ve.getPrimaries(ve.workingColorSpace),wt=T.colorSpace===Br?null:ve.getPrimaries(T.colorSpace),It=T.colorSpace===Br||Rt===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ee=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Et=[];for(let it=0;it<6;it++)!ee&&!Mt?Et[it]=_(T.image[it],!0,i.maxCubemapSize):Et[it]=Mt?T.image[it].image:T.image[it],Et[it]=Xt(T,Et[it]);let $t=Et[0],Yt=s.convert(T.format,T.colorSpace),Ft=s.convert(T.type),V=M(T.internalFormat,Yt,Ft,T.colorSpace),rt=T.isVideoTexture!==!0,xt=ot.__version===void 0||at===!0,I=lt.dataReady,ct=A(T,$t);$(r.TEXTURE_CUBE_MAP,T);let X;if(ee){rt&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,V,$t.width,$t.height);for(let it=0;it<6;it++){X=Et[it].mipmaps;for(let pt=0;pt<X.length;pt++){let _t=X[pt];T.format!==Li?Yt!==null?rt?I&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,0,0,_t.width,_t.height,Yt,_t.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,V,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,0,0,_t.width,_t.height,Yt,Ft,_t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,V,_t.width,_t.height,0,Yt,Ft,_t.data)}}}else{if(X=T.mipmaps,rt&&xt){X.length>0&&ct++;let it=Ct(Et[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,V,it.width,it.height)}for(let it=0;it<6;it++)if(Mt){rt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Et[it].width,Et[it].height,Yt,Ft,Et[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,V,Et[it].width,Et[it].height,0,Yt,Ft,Et[it].data);for(let pt=0;pt<X.length;pt++){let Vt=X[pt].image[it].image;rt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,0,0,Vt.width,Vt.height,Yt,Ft,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,V,Vt.width,Vt.height,0,Yt,Ft,Vt.data)}}else{rt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Yt,Ft,Et[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,V,Yt,Ft,Et[it]);for(let pt=0;pt<X.length;pt++){let _t=X[pt];rt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,0,0,Yt,Ft,_t.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,V,Yt,Ft,_t.image[it])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),ot.__version=lt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function j(R,T,Y,at,lt,ot){let Rt=s.convert(Y.format,Y.colorSpace),wt=s.convert(Y.type),It=M(Y.internalFormat,Rt,wt,Y.colorSpace),ee=n.get(T),Mt=n.get(Y);if(Mt.__renderTarget=T,!ee.__hasExternalTextures){let Et=Math.max(1,T.width>>ot),$t=Math.max(1,T.height>>ot);lt===r.TEXTURE_3D||lt===r.TEXTURE_2D_ARRAY?e.texImage3D(lt,ot,It,Et,$t,T.depth,0,Rt,wt,null):e.texImage2D(lt,ot,It,Et,$t,0,Rt,wt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),O(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,lt,Mt.__webglTexture,0,gt(T)):(lt===r.TEXTURE_2D||lt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,at,lt,Mt.__webglTexture,ot),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Q(R,T,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let at=T.depthTexture,lt=at&&at.isDepthTexture?at.type:null,ot=x(T.stencilBuffer,lt),Rt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=gt(T);O(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt,ot,T.width,T.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,ot,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ot,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,R)}else{let at=T.textures;for(let lt=0;lt<at.length;lt++){let ot=at[lt],Rt=s.convert(ot.format,ot.colorSpace),wt=s.convert(ot.type),It=M(ot.internalFormat,Rt,wt,ot.colorSpace),ee=gt(T);Y&&O(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,It,T.width,T.height):O(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,It,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,It,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function dt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(T.depthTexture);at.__renderTarget=T,(!at.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let lt=at.__webglTexture,ot=gt(T);if(T.depthTexture.format===Xs)O(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0);else if(T.depthTexture.format===Zs)O(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Tt(R){let T=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",lt)};at.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=at}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");dt(T.__webglFramebuffer,R)}else if(Y){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=r.createRenderbuffer(),Q(T.__webglDepthbuffer[at],R,!1);else{let lt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer[at];r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Q(T.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(R,T,Y){let at=n.get(R);T!==void 0&&j(at.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&Tt(R)}function Nt(R){let T=R.texture,Y=n.get(R),at=n.get(T);R.addEventListener("dispose",w);let lt=R.textures,ot=R.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture()),at.__version=T.version,o.memory.textures++),ot){Y.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[wt]=[];for(let It=0;It<T.mipmaps.length;It++)Y.__webglFramebuffer[wt][It]=r.createFramebuffer()}else Y.__webglFramebuffer[wt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)Y.__webglFramebuffer[wt]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let wt=0,It=lt.length;wt<It;wt++){let ee=n.get(lt[wt]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&O(R)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let wt=0;wt<lt.length;wt++){let It=lt[wt];Y.__webglColorRenderbuffer[wt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[wt]);let ee=s.convert(It.format,It.colorSpace),Mt=s.convert(It.type),Et=M(It.internalFormat,ee,Mt,It.colorSpace,R.isXRRenderTarget===!0),$t=gt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,Et,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,Y.__webglColorRenderbuffer[wt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),Q(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ot){e.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture),$(r.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)j(Y.__webglFramebuffer[wt][It],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,It);else j(Y.__webglFramebuffer[wt],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let wt=0,It=lt.length;wt<It;wt++){let ee=lt[wt],Mt=n.get(ee);e.bindTexture(r.TEXTURE_2D,Mt.__webglTexture),$(r.TEXTURE_2D,ee),j(Y.__webglFramebuffer,R,ee,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,0),m(ee)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let wt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(wt,at.__webglTexture),$(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)j(Y.__webglFramebuffer[It],R,T,r.COLOR_ATTACHMENT0,wt,It);else j(Y.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,wt,0);m(T)&&p(wt),e.unbindTexture()}R.depthBuffer&&Tt(R)}function st(R){let T=R.textures;for(let Y=0,at=T.length;Y<at;Y++){let lt=T[Y];if(m(lt)){let ot=b(R),Rt=n.get(lt).__webglTexture;e.bindTexture(ot,Rt),p(ot),e.unbindTexture()}}}let nt=[],P=[];function Lt(R){if(R.samples>0){if(O(R)===!1){let T=R.textures,Y=R.width,at=R.height,lt=r.COLOR_BUFFER_BIT,ot=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=n.get(R),wt=T.length>1;if(wt)for(let It=0;It<T.length;It++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=r.STENCIL_BUFFER_BIT)),wt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[It]);let ee=n.get(T[It]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,Y,at,0,0,Y,at,lt,r.NEAREST),l===!0&&(nt.length=0,P.length=0,nt.push(r.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.resolveDepthBuffer===!1&&(nt.push(ot),P.push(ot),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),wt)for(let It=0;It<T.length;It++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[It]);let ee=n.get(T[It]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,ee,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function gt(R){return Math.min(i.maxSamples,R.samples)}function O(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Xt(R,T){let Y=R.colorSpace,at=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Js&&Y!==Br&&(ve.getTransfer(Y)===Ee?(at!==Li||lt!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=St,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=O}function ew(r,t){function e(n,i=Br){let s,o=ve.getTransfer(i);if(n===or)return r.UNSIGNED_BYTE;if(n===eu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===fp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===hp)return r.BYTE;if(n===up)return r.SHORT;if(n===oa)return r.UNSIGNED_SHORT;if(n===tu)return r.INT;if(n===fs)return r.UNSIGNED_INT;if(n===ar)return r.FLOAT;if(n===aa)return r.HALF_FLOAT;if(n===dp)return r.ALPHA;if(n===pp)return r.RGB;if(n===Li)return r.RGBA;if(n===mp)return r.LUMINANCE;if(n===gp)return r.LUMINANCE_ALPHA;if(n===Xs)return r.DEPTH_COMPONENT;if(n===Zs)return r.DEPTH_STENCIL;if(n===_p)return r.RED;if(n===iu)return r.RED_INTEGER;if(n===xp)return r.RG;if(n===ru)return r.RG_INTEGER;if(n===su)return r.RGBA_INTEGER;if(n===Bl||n===zl||n===kl||n===Vl)if(o===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ou||n===au||n===lu||n===cu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ou)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===au)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hu||n===uu||n===fu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hu||n===uu)return o===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===du||n===pu||n===mu||n===gu||n===_u||n===xu||n===vu||n===yu||n===Mu||n===Su||n===bu||n===Tu||n===wu||n===Eu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===du)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_u)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Su)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Au||n===Cu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Gl)return o===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vp||n===Ru||n===Pu||n===Iu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Iu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new wn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:nw,fragmentShader:iw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gp=class extends Dr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Vp,m=e.getContextAttributes(),p=null,b=null,M=[],x=[],A=new At,v=null,w=new ln;w.viewport=new He;let C=new ln;C.viewport=new He;let S=[w,C],y=new Gh,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=M[N];return K===void 0&&(K=new Qo,M[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=M[N];return K===void 0&&(K=new Qo,M[N]=K),K.getGripSpace()},this.getHand=function(N){let K=M[N];return K===void 0&&(K=new Qo,M[N]=K),K.getHandSpace()};function B(N){let K=x.indexOf(N.inputSource);if(K===-1)return;let j=M[K];j!==void 0&&(j.update(N.inputSource,N.frame,c||o),j.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let N=0;N<M.length;N++){let K=x[N];K!==null&&(x[N]=null,M[N].disconnect(K))}D=null,U=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,b=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Q=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Zs:Xs,Q=m.stencil?io:fs);let Tt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Tt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Pi(f.textureWidth,f.textureHeight,{format:Li,type:or,depthTexture:new _l(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Pi(d.framebufferWidth,d.framebufferHeight,{format:Li,type:or,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(N){for(let K=0;K<N.removed.length;K++){let j=N.removed[K],Q=x.indexOf(j);Q>=0&&(x[Q]=null,M[Q].disconnect(j))}for(let K=0;K<N.added.length;K++){let j=N.added[K],Q=x.indexOf(j);if(Q===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=x.length){x.push(j),Q=Tt;break}else if(x[Tt]===null){x[Tt]=j,Q=Tt;break}if(Q===-1)break}let dt=M[Q];dt&&dt.connect(j)}}let W=new z,et=new z;function q(N,K,j){W.setFromMatrixPosition(K.matrixWorld),et.setFromMatrixPosition(j.matrixWorld);let Q=W.distanceTo(et),dt=K.projectionMatrix.elements,Tt=j.projectionMatrix.elements,St=dt[14]/(dt[10]-1),Nt=dt[14]/(dt[10]+1),st=(dt[9]+1)/dt[5],nt=(dt[9]-1)/dt[5],P=(dt[8]-1)/dt[0],Lt=(Tt[8]+1)/Tt[0],gt=St*P,O=St*Lt,yt=Q/(-P+Lt),Xt=yt*-P;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Xt),N.translateZ(yt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),dt[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ct=St+yt,R=Nt+yt,T=gt-Xt,Y=O+(Q-Xt),at=st*Nt/R*Ct,lt=nt*Nt/R*Ct;N.projectionMatrix.makePerspective(T,Y,at,lt,Ct,R),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function mt(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let K=N.near,j=N.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(j=_.depthFar)),y.near=C.near=w.near=K,y.far=C.far=w.far=j,(D!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,U=y.far),w.layers.mask=N.layers.mask|2,C.layers.mask=N.layers.mask|4,y.layers.mask=w.layers.mask|C.layers.mask;let Q=N.parent,dt=y.cameras;mt(y,Q);for(let Tt=0;Tt<dt.length;Tt++)mt(dt[Tt],Q);dt.length===2?q(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),L(N,y,Q)};function L(N,K,j){j===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(j.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=vh*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let F=null;function $(N,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let j=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Q=!1;j.length!==y.cameras.length&&(y.cameras.length=0,Q=!0);for(let St=0;St<j.length;St++){let Nt=j[St],st=null;if(d!==null)st=d.getViewport(Nt);else{let P=u.getViewSubImage(f,Nt);st=P.viewport,St===0&&(t.setRenderTargetTextures(b,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(b))}let nt=S[St];nt===void 0&&(nt=new ln,nt.layers.enable(St),nt.viewport=new He,S[St]=nt),nt.matrix.fromArray(Nt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Nt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(st.x,st.y,st.width,st.height),St===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Q===!0&&y.cameras.push(nt)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let St=u.getDepthInformation(j[0]);St&&St.isValid&&St.texture&&_.init(t,St,i.renderState)}}for(let j=0;j<M.length;j++){let Q=x[j],dt=M[j];Q!==null&&dt!==void 0&&dt.update(Q,K,c||o)}F&&F(N,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let ut=new K_;ut.setAnimationLoop($),this.setAnimationLoop=function(N){F=N},this.dispose=function(){}}},oo=new Xi,rw=new Fe;function sw(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tp(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,x=b.envMapRotation;M&&(m.envMap.value=M,oo.copy(x),oo.x*=-1,oo.y*=-1,oo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),m.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(oo)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ow(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=i[b.id];x===void 0&&(g(b),x=h(b),i[b.id]=x,b.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(b,A);let v=t.render.frame;s[b.id]!==v&&(f(b),s[b.id]=v)}function h(b){let M=u();b.__bindingPointIndex=M;let x=r.createBuffer(),A=b.__size,v=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,A,v),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=i[b.id],x=b.uniforms,A=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let v=0,w=x.length;v<w;v++){let C=Array.isArray(x[v])?x[v]:[x[v]];for(let S=0,y=C.length;S<y;S++){let D=C[S];if(d(D,v,S,A)===!0){let U=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],H=0;for(let Z=0;Z<B.length;Z++){let W=B[Z],et=_(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,U+H,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,M,x,A){let v=b.value,w=M+"_"+x;if(A[w]===void 0)return typeof v=="number"||typeof v=="boolean"?A[w]=v:A[w]=v.clone(),!0;{let C=A[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[w]=v,!0}else if(C.equals(v)===!1)return C.copy(v),!0}return!1}function g(b){let M=b.uniforms,x=0,A=16;for(let w=0,C=M.length;w<C;w++){let S=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,D=S.length;y<D;y++){let U=S[y],B=Array.isArray(U.value)?U.value:[U.value];for(let H=0,Z=B.length;H<Z;H++){let W=B[H],et=_(W),q=x%A,mt=q%et.boundary,L=q+mt;x+=mt,L!==0&&A-L<et.storage&&(x+=A-L),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=et.storage}}}let v=x%A;return v>0&&(x+=A-v),b.__size=x,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Ou=class{constructor(t={}){let{canvas:e=__(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=Or,this.toneMappingExposure=1;let x=this,A=!1,v=0,w=0,C=null,S=-1,y=null,D=new He,U=new He,B=null,H=new pe(0),Z=0,W=e.width,et=e.height,q=1,mt=null,L=null,F=new He(0,0,W,et),$=new He(0,0,W,et),ut=!1,N=new ea,K=!1,j=!1;this.transmissionResolutionScale=1;let Q=new Fe,dt=new Fe,Tt=new z,St=new He,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function nt(){return C===null?q:1}let P=n;function Lt(E,G){return e.getContext(E,G)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hh}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),P===null){let G="webgl2";if(P=Lt(G,E),P===null)throw Lt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let gt,O,yt,Xt,Ct,R,T,Y,at,lt,ot,Rt,wt,It,ee,Mt,Et,$t,Yt,Ft,V,rt,xt,I;function ct(){gt=new Tb(P),gt.init(),rt=new ew(P,gt),O=new _b(P,gt,t,rt),yt=new jT(P,gt),O.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Xt=new Ab(P),Ct=new kT,R=new tw(P,gt,yt,Ct,O,rt,Xt),T=new vb(x),Y=new bb(x),at=new L1(P),xt=new mb(P,at),lt=new wb(P,at,Xt,xt),ot=new Rb(P,lt,at,Xt),Yt=new Cb(P,O,R),Mt=new xb(Ct),Rt=new zT(x,T,Y,gt,O,xt,Mt),wt=new sw(x,Ct),It=new GT,ee=new ZT(gt),$t=new pb(x,T,Y,yt,ot,d,l),Et=new KT(x,ot,O),I=new ow(P,Xt,O,yt),Ft=new gb(P,gt,Xt),V=new Eb(P,gt,Xt),Xt.programs=Rt.programs,x.capabilities=O,x.extensions=gt,x.properties=Ct,x.renderLists=It,x.shadowMap=Et,x.state=yt,x.info=Xt}ct();let X=new Gp(x,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(W,et,!1))},this.getSize=function(E){return E.set(W,et)},this.setSize=function(E,G,tt=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,et=G,e.width=Math.floor(E*q),e.height=Math.floor(G*q),tt===!0&&(e.style.width=E+"px",e.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(W*q,et*q).floor()},this.setDrawingBufferSize=function(E,G,tt){W=E,et=G,q=tt,e.width=Math.floor(E*tt),e.height=Math.floor(G*tt),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(F)},this.setViewport=function(E,G,tt,J){E.isVector4?F.set(E.x,E.y,E.z,E.w):F.set(E,G,tt,J),yt.viewport(D.copy(F).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy($)},this.setScissor=function(E,G,tt,J){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,G,tt,J),yt.scissor(U.copy($).multiplyScalar(q).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){yt.setScissorTest(ut=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){L=E},this.getClearColor=function(E){return E.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,tt=!0){let J=0;if(E){let k=!1;if(C!==null){let ht=C.texture.format;k=ht===su||ht===ru||ht===iu}if(k){let ht=C.texture.type,Ut=ht===or||ht===fs||ht===oa||ht===io||ht===eu||ht===nu,Bt=$t.getClearColor(),kt=$t.getClearAlpha(),Kt=Bt.r,Qt=Bt.g,Jt=Bt.b;Ut?(g[0]=Kt,g[1]=Qt,g[2]=Jt,g[3]=kt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Kt,_[1]=Qt,_[2]=Jt,_[3]=kt,P.clearBufferiv(P.COLOR,0,_))}else J|=P.COLOR_BUFFER_BIT}G&&(J|=P.DEPTH_BUFFER_BIT),tt&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),$t.dispose(),It.dispose(),ee.dispose(),Ct.dispose(),T.dispose(),Y.dispose(),ot.dispose(),xt.dispose(),I.dispose(),Rt.dispose(),X.dispose(),X.removeEventListener("sessionstart",vt),X.removeEventListener("sessionend",qt),zt.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Xt.autoReset,G=Et.enabled,tt=Et.autoUpdate,J=Et.needsUpdate,k=Et.type;ct(),Xt.autoReset=E,Et.enabled=G,Et.autoUpdate=tt,Et.needsUpdate=J,Et.type=k}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){let G=E.target;G.removeEventListener("dispose",Vt),Pt(G)}function Pt(E){Zt(E),Ct.remove(E)}function Zt(E){let G=Ct.get(E).programs;G!==void 0&&(G.forEach(function(tt){Rt.releaseProgram(tt)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,tt,J,k,ht){G===null&&(G=Nt);let Ut=k.isMesh&&k.matrixWorld.determinant()<0,Bt=sn(E,G,tt,J,k);yt.setMaterial(J,Ut);let kt=tt.index,Kt=1;if(J.wireframe===!0){if(kt=lt.getWireframeAttribute(tt),kt===void 0)return;Kt=2}let Qt=tt.drawRange,Jt=tt.attributes.position,ne=Qt.start*Kt,xe=(Qt.start+Qt.count)*Kt;ht!==null&&(ne=Math.max(ne,ht.start*Kt),xe=Math.min(xe,(ht.start+ht.count)*Kt)),kt!==null?(ne=Math.max(ne,0),xe=Math.min(xe,kt.count)):Jt!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Jt.count));let Xe=xe-ne;if(Xe<0||Xe===1/0)return;xt.setup(k,J,Bt,tt,kt);let qe,Me=Ft;if(kt!==null&&(qe=at.get(kt),Me=V,Me.setIndex(qe)),k.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*nt()),Me.setMode(P.LINES)):Me.setMode(P.TRIANGLES);else if(k.isLine){let jt=J.linewidth;jt===void 0&&(jt=1),yt.setLineWidth(jt*nt()),k.isLineSegments?Me.setMode(P.LINES):k.isLineLoop?Me.setMode(P.LINE_LOOP):Me.setMode(P.LINE_STRIP)}else k.isPoints?Me.setMode(P.POINTS):k.isSprite&&Me.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let jt=k._multiDrawStarts,vn=k._multiDrawCounts,Te=k._multiDrawCount,Bi=kt?at.get(kt).bytesPerElement:1,ho=Ct.get(J).currentProgram.getUniforms();for(let ai=0;ai<Te;ai++)ho.setValue(P,"_gl_DrawID",ai),Me.render(jt[ai]/Bi,vn[ai])}else if(k.isInstancedMesh)Me.renderInstances(ne,Xe,k.count);else if(tt.isInstancedBufferGeometry){let jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,vn=Math.min(tt.instanceCount,jt);Me.renderInstances(ne,Xe,vn)}else Me.render(ne,Xe)};function ft(E,G,tt){E.transparent===!0&&E.side===oi&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,le(E,G,tt),E.side=Ir,E.needsUpdate=!0,le(E,G,tt),E.side=oi):le(E,G,tt)}this.compile=function(E,G,tt=null){tt===null&&(tt=E),p=ee.get(tt),p.init(G),M.push(p),tt.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==tt&&E.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let J=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ht=k.material;if(ht)if(Array.isArray(ht))for(let Ut=0;Ut<ht.length;Ut++){let Bt=ht[Ut];ft(Bt,tt,k),J.add(Bt)}else ft(ht,tt,k),J.add(ht)}),p=M.pop(),J},this.compileAsync=function(E,G,tt=null){let J=this.compile(E,G,tt);return new Promise(k=>{function ht(){if(J.forEach(function(Ut){Ct.get(Ut).currentProgram.isReady()&&J.delete(Ut)}),J.size===0){k(E);return}setTimeout(ht,10)}gt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let bt=null;function Dt(E){bt&&bt(E)}function vt(){zt.stop()}function qt(){zt.start()}let zt=new K_;zt.setAnimationLoop(Dt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(E){bt=E,X.setAnimationLoop(E),E===null?zt.stop():zt.start()},X.addEventListener("sessionstart",vt),X.addEventListener("sessionend",qt),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(G),G=X.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,G,C),p=ee.get(E,M.length),p.init(G),M.push(p),dt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N.setFromProjectionMatrix(dt),j=this.localClippingEnabled,K=Mt.init(this.clippingPlanes,j),m=It.get(E,b.length),m.init(),b.push(m),X.enabled===!0&&X.isPresenting===!0){let ht=x.xr.getDepthSensingMesh();ht!==null&&Gt(ht,G,-1/0,x.sortObjects)}Gt(E,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(mt,L),st=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,st&&$t.addToRenderList(m,E),this.info.render.frame++,K===!0&&Mt.beginShadows();let tt=p.state.shadowsArray;Et.render(tt,E,G),K===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,k=m.transmissive;if(p.setupLights(),G.isArrayCamera){let ht=G.cameras;if(k.length>0)for(let Ut=0,Bt=ht.length;Ut<Bt;Ut++){let kt=ht[Ut];Wt(J,k,E,kt)}st&&$t.render(E);for(let Ut=0,Bt=ht.length;Ut<Bt;Ut++){let kt=ht[Ut];te(m,E,kt,kt.viewport)}}else k.length>0&&Wt(J,k,E,G),st&&$t.render(E),te(m,E,G);C!==null&&w===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,G),xt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],K===!0&&Mt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Gt(E,G,tt,J){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||N.intersectsSprite(E)){J&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);let Ut=ot.update(E),Bt=E.material;Bt.visible&&m.push(E,Ut,Bt,tt,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||N.intersectsObject(E))){let Ut=ot.update(E),Bt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),St.copy(Ut.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Bt)){let kt=Ut.groups;for(let Kt=0,Qt=kt.length;Kt<Qt;Kt++){let Jt=kt[Kt],ne=Bt[Jt.materialIndex];ne&&ne.visible&&m.push(E,Ut,ne,tt,St.z,Jt)}}else Bt.visible&&m.push(E,Ut,Bt,tt,St.z,null)}}let ht=E.children;for(let Ut=0,Bt=ht.length;Ut<Bt;Ut++)Gt(ht[Ut],G,tt,J)}function te(E,G,tt,J){let k=E.opaque,ht=E.transmissive,Ut=E.transparent;p.setupLightsView(tt),K===!0&&Mt.setGlobalState(x.clippingPlanes,tt),J&&yt.viewport(D.copy(J)),k.length>0&&oe(k,G,tt),ht.length>0&&oe(ht,G,tt),Ut.length>0&&oe(Ut,G,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Wt(E,G,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Pi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?aa:or,minFilter:us,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let ht=p.state.transmissionRenderTarget[J.id],Ut=J.viewport||D;ht.setSize(Ut.z*x.transmissionResolutionScale,Ut.w*x.transmissionResolutionScale);let Bt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(H),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),st&&$t.render(tt);let kt=x.toneMapping;x.toneMapping=Or;let Kt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),K===!0&&Mt.setGlobalState(x.clippingPlanes,J),oe(E,tt,J),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Jt=0,ne=G.length;Jt<ne;Jt++){let xe=G[Jt],Xe=xe.object,qe=xe.geometry,Me=xe.material,jt=xe.group;if(Me.side===oi&&Xe.layers.test(J.layers)){let vn=Me.side;Me.side=Jn,Me.needsUpdate=!0,me(Xe,tt,J,qe,Me,jt),Me.side=vn,Me.needsUpdate=!0,Qt=!0}}Qt===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}x.setRenderTarget(Bt),x.setClearColor(H,Z),Kt!==void 0&&(J.viewport=Kt),x.toneMapping=kt}function oe(E,G,tt){let J=G.isScene===!0?G.overrideMaterial:null;for(let k=0,ht=E.length;k<ht;k++){let Ut=E[k],Bt=Ut.object,kt=Ut.geometry,Kt=J===null?Ut.material:J,Qt=Ut.group;Bt.layers.test(tt.layers)&&me(Bt,G,tt,kt,Kt,Qt)}}function me(E,G,tt,J,k,ht){E.onBeforeRender(x,G,tt,J,k,ht),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,G,tt,J,E,ht),k.transparent===!0&&k.side===oi&&k.forceSinglePass===!1?(k.side=Jn,k.needsUpdate=!0,x.renderBufferDirect(tt,G,J,k,E,ht),k.side=Ir,k.needsUpdate=!0,x.renderBufferDirect(tt,G,J,k,E,ht),k.side=oi):x.renderBufferDirect(tt,G,J,k,E,ht),E.onAfterRender(x,G,tt,J,k,ht)}function le(E,G,tt){G.isScene!==!0&&(G=Nt);let J=Ct.get(E),k=p.state.lights,ht=p.state.shadowsArray,Ut=k.state.version,Bt=Rt.getParameters(E,k.state,ht,G,tt),kt=Rt.getProgramCacheKey(Bt),Kt=J.programs;J.environment=E.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(E.isMeshStandardMaterial?Y:T).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",Vt),Kt=new Map,J.programs=Kt);let Qt=Kt.get(kt);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===Ut)return ce(E,Bt),Qt}else Bt.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Bt,x),Qt=Rt.acquireProgram(Bt,kt),Kt.set(kt,Qt),J.uniforms=Bt.uniforms;let Jt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=Mt.uniform),ce(E,Bt),J.needsLights=fn(E),J.lightsStateVersion=Ut,J.needsLights&&(Jt.ambientLightColor.value=k.state.ambient,Jt.lightProbe.value=k.state.probe,Jt.directionalLights.value=k.state.directional,Jt.directionalLightShadows.value=k.state.directionalShadow,Jt.spotLights.value=k.state.spot,Jt.spotLightShadows.value=k.state.spotShadow,Jt.rectAreaLights.value=k.state.rectArea,Jt.ltc_1.value=k.state.rectAreaLTC1,Jt.ltc_2.value=k.state.rectAreaLTC2,Jt.pointLights.value=k.state.point,Jt.pointLightShadows.value=k.state.pointShadow,Jt.hemisphereLights.value=k.state.hemi,Jt.directionalShadowMap.value=k.state.directionalShadowMap,Jt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Jt.spotShadowMap.value=k.state.spotShadowMap,Jt.spotLightMatrix.value=k.state.spotLightMatrix,Jt.spotLightMap.value=k.state.spotLightMap,Jt.pointShadowMap.value=k.state.pointShadowMap,Jt.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function ge(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=ha.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function ce(E,G){let tt=Ct.get(E);tt.outputColorSpace=G.outputColorSpace,tt.batching=G.batching,tt.batchingColor=G.batchingColor,tt.instancing=G.instancing,tt.instancingColor=G.instancingColor,tt.instancingMorph=G.instancingMorph,tt.skinning=G.skinning,tt.morphTargets=G.morphTargets,tt.morphNormals=G.morphNormals,tt.morphColors=G.morphColors,tt.morphTargetsCount=G.morphTargetsCount,tt.numClippingPlanes=G.numClippingPlanes,tt.numIntersection=G.numClipIntersection,tt.vertexAlphas=G.vertexAlphas,tt.vertexTangents=G.vertexTangents,tt.toneMapping=G.toneMapping}function sn(E,G,tt,J,k){G.isScene!==!0&&(G=Nt),R.resetTextureUnits();let ht=G.fog,Ut=J.isMeshStandardMaterial?G.environment:null,Bt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Js,kt=(J.isMeshStandardMaterial?Y:T).get(J.envMap||Ut),Kt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Qt=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Jt=!!tt.morphAttributes.position,ne=!!tt.morphAttributes.normal,xe=!!tt.morphAttributes.color,Xe=Or;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Xe=x.toneMapping);let qe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Me=qe!==void 0?qe.length:0,jt=Ct.get(J),vn=p.state.lights;if(K===!0&&(j===!0||E!==y)){let zn=E===y&&J.id===S;Mt.setState(J,E,zn)}let Te=!1;J.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==vn.state.version||jt.outputColorSpace!==Bt||k.isBatchedMesh&&jt.batching===!1||!k.isBatchedMesh&&jt.batching===!0||k.isBatchedMesh&&jt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&jt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&jt.instancing===!1||!k.isInstancedMesh&&jt.instancing===!0||k.isSkinnedMesh&&jt.skinning===!1||!k.isSkinnedMesh&&jt.skinning===!0||k.isInstancedMesh&&jt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&jt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&jt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&jt.instancingMorph===!1&&k.morphTexture!==null||jt.envMap!==kt||J.fog===!0&&jt.fog!==ht||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Mt.numPlanes||jt.numIntersection!==Mt.numIntersection)||jt.vertexAlphas!==Kt||jt.vertexTangents!==Qt||jt.morphTargets!==Jt||jt.morphNormals!==ne||jt.morphColors!==xe||jt.toneMapping!==Xe||jt.morphTargetsCount!==Me)&&(Te=!0):(Te=!0,jt.__version=J.version);let Bi=jt.currentProgram;Te===!0&&(Bi=le(J,G,k));let ho=!1,ai=!1,_a=!1,Ue=Bi.getUniforms(),vi=jt.uniforms;if(yt.useProgram(Bi.program)&&(ho=!0,ai=!0,_a=!0),J.id!==S&&(S=J.id,ai=!0),ho||y!==E){yt.buffers.depth.getReversed()?(Q.copy(E.projectionMatrix),v_(Q),y_(Q),Ue.setValue(P,"projectionMatrix",Q)):Ue.setValue(P,"projectionMatrix",E.projectionMatrix),Ue.setValue(P,"viewMatrix",E.matrixWorldInverse);let jn=Ue.map.cameraPosition;jn!==void 0&&jn.setValue(P,Tt.setFromMatrixPosition(E.matrixWorld)),O.logarithmicDepthBuffer&&Ue.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ue.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ai=!0,_a=!0)}if(k.isSkinnedMesh){Ue.setOptional(P,k,"bindMatrix"),Ue.setOptional(P,k,"bindMatrixInverse");let zn=k.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ue.setValue(P,"boneTexture",zn.boneTexture,R))}k.isBatchedMesh&&(Ue.setOptional(P,k,"batchingTexture"),Ue.setValue(P,"batchingTexture",k._matricesTexture,R),Ue.setOptional(P,k,"batchingIdTexture"),Ue.setValue(P,"batchingIdTexture",k._indirectTexture,R),Ue.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Ue.setValue(P,"batchingColorTexture",k._colorsTexture,R));let yi=tt.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Yt.update(k,tt,Bi),(ai||jt.receiveShadow!==k.receiveShadow)&&(jt.receiveShadow=k.receiveShadow,Ue.setValue(P,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(vi.envMap.value=kt,vi.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(vi.envMapIntensity.value=G.environmentIntensity),ai&&(Ue.setValue(P,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&Se(vi,_a),ht&&J.fog===!0&&wt.refreshFogUniforms(vi,ht),wt.refreshMaterialUniforms(vi,J,q,et,p.state.transmissionRenderTarget[E.id]),ha.upload(P,ge(jt),vi,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ha.upload(P,ge(jt),vi,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ue.setValue(P,"center",k.center),Ue.setValue(P,"modelViewMatrix",k.modelViewMatrix),Ue.setValue(P,"normalMatrix",k.normalMatrix),Ue.setValue(P,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let zn=J.uniformsGroups;for(let jn=0,ef=zn.length;jn<ef;jn++){let vs=zn[jn];I.update(vs,Bi),I.bind(vs,Bi)}}return Bi}function Se(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function fn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,G,tt){Ct.get(E.texture).__webglTexture=G,Ct.get(E.depthTexture).__webglTexture=tt;let J=Ct.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=tt===void 0,J.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){let tt=Ct.get(E);tt.__webglFramebuffer=G,tt.__useDefaultFramebuffer=G===void 0};let Bn=P.createFramebuffer();this.setRenderTarget=function(E,G=0,tt=0){C=E,v=G,w=tt;let J=!0,k=null,ht=!1,Ut=!1;if(E){let kt=Ct.get(E);if(kt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(kt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(kt.__hasExternalTextures)R.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(kt.__boundDepthTexture!==Jt){if(Jt!==null&&Ct.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ut=!0);let Qt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[G])?k=Qt[G][tt]:k=Qt[G],ht=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?k=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?k=Qt[tt]:k=Qt,D.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else D.copy(F).multiplyScalar(q).floor(),U.copy($).multiplyScalar(q).floor(),B=ut;if(tt!==0&&(k=Bn),yt.bindFramebuffer(P.FRAMEBUFFER,k)&&J&&yt.drawBuffers(E,k),yt.viewport(D),yt.scissor(U),yt.setScissorTest(B),ht){let kt=Ct.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,kt.__webglTexture,tt)}else if(Ut){let kt=Ct.get(E.texture),Kt=G;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,tt,Kt)}else if(E!==null&&tt!==0){let kt=Ct.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,kt.__webglTexture,tt)}S=-1},this.readRenderTargetPixels=function(E,G,tt,J,k,ht,Ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){yt.bindFramebuffer(P.FRAMEBUFFER,Bt);try{let kt=E.texture,Kt=kt.format,Qt=kt.type;if(!O.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-J&&tt>=0&&tt<=E.height-k&&P.readPixels(G,tt,J,k,rt.convert(Kt),rt.convert(Qt),ht)}finally{let kt=C!==null?Ct.get(C).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,G,tt,J,k,ht,Ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){let kt=E.texture,Kt=kt.format,Qt=kt.type;if(!O.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=E.width-J&&tt>=0&&tt<=E.height-k){yt.bindFramebuffer(P.FRAMEBUFFER,Bt);let Jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.bufferData(P.PIXEL_PACK_BUFFER,ht.byteLength,P.STREAM_READ),P.readPixels(G,tt,J,k,rt.convert(Kt),rt.convert(Qt),0);let ne=C!==null?Ct.get(C).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,ne);let xe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await x_(P,xe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ht),P.deleteBuffer(Jt),P.deleteSync(xe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,tt=0){E.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-tt),k=Math.floor(E.image.width*J),ht=Math.floor(E.image.height*J),Ut=G!==null?G.x:0,Bt=G!==null?G.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,tt,0,0,Ut,Bt,k,ht),yt.unbindTexture()};let Be=P.createFramebuffer(),ze=P.createFramebuffer();this.copyTextureToTexture=function(E,G,tt=null,J=null,k=0,ht=null){E.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],G=arguments[2],ht=arguments[3]||0,tt=null),ht===null&&(k!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let Ut,Bt,kt,Kt,Qt,Jt,ne,xe,Xe,qe=E.isCompressedTexture?E.mipmaps[ht]:E.image;if(tt!==null)Ut=tt.max.x-tt.min.x,Bt=tt.max.y-tt.min.y,kt=tt.isBox3?tt.max.z-tt.min.z:1,Kt=tt.min.x,Qt=tt.min.y,Jt=tt.isBox3?tt.min.z:0;else{let yi=Math.pow(2,-k);Ut=Math.floor(qe.width*yi),Bt=Math.floor(qe.height*yi),E.isDataArrayTexture?kt=qe.depth:E.isData3DTexture?kt=Math.floor(qe.depth*yi):kt=1,Kt=0,Qt=0,Jt=0}J!==null?(ne=J.x,xe=J.y,Xe=J.z):(ne=0,xe=0,Xe=0);let Me=rt.convert(G.format),jt=rt.convert(G.type),vn;G.isData3DTexture?(R.setTexture3D(G,0),vn=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),vn=P.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),vn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let Te=P.getParameter(P.UNPACK_ROW_LENGTH),Bi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ho=P.getParameter(P.UNPACK_SKIP_PIXELS),ai=P.getParameter(P.UNPACK_SKIP_ROWS),_a=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,qe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jt);let Ue=E.isDataArrayTexture||E.isData3DTexture,vi=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let yi=Ct.get(E),zn=Ct.get(G),jn=Ct.get(yi.__renderTarget),ef=Ct.get(zn.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,jn.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ef.__webglFramebuffer);for(let vs=0;vs<kt;vs++)Ue&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,k,Jt+vs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(G).__webglTexture,ht,Xe+vs)),P.blitFramebuffer(Kt,Qt,Ut,Bt,ne,xe,Ut,Bt,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Ct.has(E)){let yi=Ct.get(E),zn=Ct.get(G);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Be),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ze);for(let jn=0;jn<kt;jn++)Ue?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yi.__webglTexture,k,Jt+jn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yi.__webglTexture,k),vi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,zn.__webglTexture,ht,Xe+jn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,zn.__webglTexture,ht),k!==0?P.blitFramebuffer(Kt,Qt,Ut,Bt,ne,xe,Ut,Bt,P.COLOR_BUFFER_BIT,P.NEAREST):vi?P.copyTexSubImage3D(vn,ht,ne,xe,Xe+jn,Kt,Qt,Ut,Bt):P.copyTexSubImage2D(vn,ht,ne,xe,Kt,Qt,Ut,Bt);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vi?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(vn,ht,ne,xe,Xe,Ut,Bt,kt,Me,jt,qe.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(vn,ht,ne,xe,Xe,Ut,Bt,kt,Me,qe.data):P.texSubImage3D(vn,ht,ne,xe,Xe,Ut,Bt,kt,Me,jt,qe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ht,ne,xe,Ut,Bt,Me,jt,qe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ht,ne,xe,qe.width,qe.height,Me,qe.data):P.texSubImage2D(P.TEXTURE_2D,ht,ne,xe,Ut,Bt,Me,jt,qe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Bi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ho),P.pixelStorei(P.UNPACK_SKIP_ROWS,ai),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_a),ht===0&&G.generateMipmaps&&P.generateMipmap(vn),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,G,tt=null,J=null,k=0){return E.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,J=arguments[1]||null,E=arguments[2],G=arguments[3],k=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,G,tt,J,k)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){v=0,w=0,C=null,yt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};function aw(){let t=new Uint8Array(262144),e=313;for(let i=0;i<t.length;i++)e=Math.imul(1664525,e)+1013904223>>>0,t[i]=e>>>24;let n=new Ks(t,256,256);return n.wrapS=n.wrapT=ss,n.generateMipmaps=!0,n.minFilter=cp,n.magFilter=_i,n.needsUpdate=!0,n}var lw=`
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
 }`;function nx(r,t,e){let n=new Ri;r.add(n);let i={grain:{value:aw()}};for(let m of["travel","velocity","clearance","noseGap","unfold"])i[m]={value:0};let s=new Nn({uniforms:i,vertexShader:`varying vec3 field;
   void main(){field=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(field,1.);}`,fragmentShader:lw,transparent:!0,depthWrite:!1});i.fade={value:0};let o=new $e(new ls(210,94),s);o.rotation.x=-Math.PI/2,o.position.z=18,o.renderOrder=1,n.add(o),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,t.shadowMap.type=Wh;let a=matchMedia("(max-width:700px)").matches?768:1280;e.castShadow=!0,e.shadow.mapSize.set(a,a),Object.assign(e.shadow.camera,{left:-16,right:16,top:15,bottom:-15,near:.1,far:42}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-24e-5,e.shadow.normalBias=.024;let l=new Rl({color:1450041,transparent:!0,depthWrite:!1}),c=new $e(o.geometry,l);c.rotation.copy(o.rotation),c.position.copy(o.position),c.receiveShadow=!0,c.renderOrder=2,n.add(c);let h=new Nn({uniforms:{grain:i.grain,age:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;uniform float age;uniform sampler2D grain;
     void main(){
       vec2 uv=st-vec2(.55,.46);
       float noise=texture2D(grain,.029*st+age*.01).r*.76+texture2D(grain,.075*st-age*.018).b*.24;
       float m=1.-smoothstep(.03,.455,length(uv+vec2(.068,.214)*(noise-.5)));
       gl_FragColor=vec4(.867,.918,.986,m*(.61+.37*noise)*smoothstep(.0,.104,age)*(1.-smoothstep(.13,.95,age)));
     }`}),u=[-1,1].map(m=>{let p=new $e(new ls(1,1),h);return p.position.z=m*1.91+.35,p.renderOrder=3,n.add(p),p}),f=[],d=new rr({color:16773839,transparent:!0}),g=new rr({color:9920809,transparent:!0});for(let m of[-1,1])for(let p=0;p<5;p++){let b=new Ri;b.position.z=m*15.33;let M=new $e(new Lr(.048,.098,.14,8),g);M.position.y=.07,b.add(M);let x=new $e(new Nr(.069,10,7),d);x.position.y=.174,b.add(x),n.add(b),f.push({group:b,j:p})}let _="";return({shadowOnly:m=!1,landing:p=0,lift:b=0,compression:M=0,fade:x=0,distance:A=0,speed:v=0,alt:w=0,pitch:C=0,smoke:S=0,open:y=0})=>{let D=[C,M,p,b,y].join("/");x>.001&&D!==_&&(t.shadowMap.needsUpdate=!0,_=D),n.visible=x>1e-4,o.visible=!m,d.opacity=g.opacity=x;for(let{group:U,j:B}of f)U.visible=!m,U.position.x=(B-2)*19+(4.5-A)%19,U.scale.x=1+4*v;n.position.y=-2.42-w,i.fade.value=x,i.travel.value=A,i.velocity.value=v,i.clearance.value=w,i.noseGap.value=Math.max(0,10.75*Math.sin(C)),i.unfold.value=y**7,l.opacity=x*.57*Math.exp(-.155*w),h.uniforms.age.value=S;for(let U of u)U.visible=S>0&&S<1,U.position.x=-1.37-12.8*S,U.position.y=.19+.86*S,U.scale.set(1.16+21.4*S,.47+2.24*S,1)}}var Wl=new z;function Ui(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Wl.copy(t),Wl[n]=0,Wl.normalize();let c=.5*o/(o+a),h=1-Wl.angleTo(r)/l;return Math.sign(Wl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var fa=class extends Ii{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new z,_=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Ui(g,l,"z","y",s,n),f[p+1]=1-Ui(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Ui(g,l,"z","y",s,n),f[p+1]=1-Ui(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[p+0]=1-Ui(g,l,"x","z",s,t),f[p+1]=Ui(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Ui(g,l,"x","z",s,t),f[p+1]=1-Ui(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[p+0]=1-Ui(g,l,"x","y",s,t),f[p+1]=1-Ui(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[p+0]=Ui(g,l,"x","y",s,t),f[p+1]=1-Ui(g,l,"y","x",s,e);break}}};function ku(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new _n,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=ix(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=ix(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ix(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new gn(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Ke=Math.PI,un=Math.cos,xn=Math.sin,Xl=(...r)=>new z(...r),da=r=>Math.max(0,Math.min(1,r));function rx(r){let t=new Ou({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=new $s,n=new ln(30,1,.035,240);function i(V){let rt=new Ri;return V.add(rt),rt}let s=i(e),o=i(s),a=i(s),l=i(s),c=i(s),h=i(s),u=document.createElement("canvas");u.width=1024,u.height=512;let f=u.getContext("2d"),d=f.createLinearGradient(0,0,0,512);["#225598","#4a8fd9","#b3d9ff","#f3f6ff","#fcffff","#66799a","#283a57","#c5c6ce","#656975","#434757"].forEach((V,rt)=>d.addColorStop([0,.27,.408,.468,.495,.501,.53,.584,.741,1][rt],V)),f.fillStyle=d,f.fillRect(0,0,1024,512);for(let[V,rt,xt,I]of[[98,129,54,99],[71,88,80,17],[748,144,183,21],[687,225,7,41],[409,89,218,24],[35,219,493,7]])f.fillStyle="#fff",f.fillRect(V,rt,xt,I);let g=new as(u);g.mapping=sa,g.colorSpace=Tn,e.environment=g,e.environmentIntensity=.68;let _=new Ll(16775405,10990799,.87);e.add(_);let m=new ra(16773340,2.19);m.position.set(5,13,7),e.add(m);let p=new ra(13034495,1.37);p.position.set(2,2,-6),e.add(p);let b=[],M=[],x=[],A=[],v=(V,rt=.25,xt=.29)=>new Pl({color:V,metalness:rt,roughness:xt,side:oi}),w=v(16776437,.235,.245),C=v(13292507,.79,.155),S=v(593948,.4,.44),y=v(14549023,.32,.215),D=v(8913684),U=v(16119023,.95,.135),B=v(5002076),H=v(464164,.68,.11),Z=v(7815717,.12,.24),W=v(15909242,.83,.22),et=v(15323051,.02,.74),q=v(16772046,.05,.62),mt=v(1319735,.06,.92),L=v(1316123,.03,.81),F=new Ks(new Uint8Array([18,29,43,255]),1,1);F.needsUpdate=!0;let $={value:F};H.onBeforeCompile=V=>{V.uniforms.cabinMap=$,V.vertexShader=`varying vec3 pane;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pane=position;`),V.fragmentShader=`uniform sampler2D cabinMap; varying vec3 pane;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
     float cockpit=step(7.8,pane.x);
     float h=(pane.y-.155)*1.92+.5-cockpit*.288;
     float ray=normalize(cameraPosition-pane).y;
     float band=1.-smoothstep(.014,.127,abs(h-.32-ray*.47+.023*sin(pane.x*6.4)));
     vec3 tint=mix(vec3(.135,.231,.33),vec3(.006,.017,.043),smoothstep(.05,.84,h));
     outgoingLight=outgoingLight*.36+(tint+vec3(.08,.109,.12)*band)*(1.-cockpit*.38);
     // Reveal the bedroom through the curved port on the reverse dolly.
     float nearPane=(1.-smoothstep(1.1,8.5,length(cameraPosition-pane)))*(1.-cockpit);
     vec2 uv=vec2(.50-(pane.x-.50)*1.85,.5+(pane.y-.155)*1.89);
     vec3 inside=texture2D(cabinMap,clamp(uv,0.,1.)).rgb;
     outgoingLight=mix(outgoingLight,inside*.53+outgoingLight*.63,nearPane);
     #include <opaque_fragment>
   `)};function ut(V,rt,xt,I=0,ct=0,X=0){let it=new $e(rt,xt);return it.position.set(I,ct,X),V.add(it),it}let N=(V,rt,xt,I,ct,X,it,pt,_t=0)=>ut(V,_t?new fa(X,it,pt,1,_t):new Ii(X,it,pt),rt,xt,I,ct),K=(V,rt,xt,I,ct,X,it,pt)=>{let _t=ut(V,new Nr(1,28,16),rt,xt,I,ct);return _t.scale.set(X,it,pt),_t};function j(V,rt,xt,I,ct,X=ct,it=14){let pt=Xl(...I).sub(Xl(...xt)),_t=Xl(...xt).addScaledVector(pt,.5),Vt=ut(V,new Lr(X,ct,pt.length(),it),rt,..._t.toArray());return Vt.quaternion.setFromUnitVectors(Xl(0,1,0),pt.normalize()),Vt}function Q(V,rt,xt,I,ct){let X=[],it=[];for(let _t=0;_t<=I;_t++)for(let Vt=0;Vt<=xt;Vt++){X.push(...ct(Vt/xt,_t/I));let Pt=_t*(xt+1)+Vt;_t&&Vt&&it.push(Pt-1,Pt-xt-2,Pt,Pt,Pt-xt-2,Pt-xt-1)}let pt=new _n;return pt.setAttribute("position",new Pe(X,3)),pt.setIndex(it),pt.computeVertexNormals(),ut(V,pt,rt)}let dt=[[-12.45,.05,.56],[-12.33,.17,.54],[-11.9,.29,.49],[-10,.64,.34],[-8,.98,.15],[-6,1.205,.028],[-5,1.25,0],[7.7,1.25,0],[8.16,1.235,-.009],[8.68,1.19,-.033],[9.1,1.116,-.085],[9.55,1.014,-.16],[10,.898,-.249],[10.5,.752,-.315],[11,.611,-.366],[11.45,.458,-.409],[11.84,.279,-.43],[12.04,.162,-.433],[12.143,.069,-.43],[12.17,.001,-.43]];function Tt(V){let rt=1;for(;rt<dt.length-1&&V>dt[rt][0];)rt++;let[xt,I,ct]=dt[rt-1],[X,it,pt]=dt[rt],_t=da((V-xt)/(X-xt));return[I+(it-I)*_t,ct+(pt-ct)*_t]}function St(V,rt,xt=0){let[I,ct]=Tt(V);return[V,ct+(I+xt)*un(rt),(I+xt)*xn(rt)]}function Nt(V,rt,xt,I){let[ct,X]=Tt(V);return[V,rt,xt*(Math.sqrt(Math.max(1e-5,ct*ct-(rt-X)**2))+I)]}let st=w.clone(),nt=(V,rt,xt,I)=>Q(V,st,rt.length-1,80,(ct,X)=>St(rt[Math.round(ct*(rt.length-1))][0],xt+(I-xt)*X));nt(o,dt.slice(0,7),0,Ke*2),nt(o,dt.slice(7),0,Ke*2);let P=dt.slice(6,8);nt(o,P,1.83,Ke*2-1.83),nt(a,P,-1.83,1.83);let Lt=v(6881302,.38,.26),gt=v(3359833,.45,.19),O=v(9475228,.46,.35),yt=V=>1.83+.48*da((V+6.7)/18.6)+.18*xn(Ke*da((V+5.6)/17))+.22*da((-V-6)/6);for(let V of[-1,1]){let xt=function(Pt,Zt){let ft=(bt,Dt,vt,qt,zt=1)=>Q(bt,Dt,Pt.length-1,32,(Gt,te)=>{let[Wt,oe,me,le,ge,ce]=Pt[Math.round(Gt*(Pt.length-1))],sn=vt+te*(qt-vt),Se=xn(sn)*ge*zt*(1+.43*un(sn));return[Wt+le*(un(sn)-1)*.5,oe+Se*un(ce||0),V*(me-Se*xn(ce||0))]});ft(o,Zt,0,Ke*2),ft(o,U,-.51,.51,1.05),ft(o,C,2.26,2.3,1.035)},_t=function(Pt,Zt){Q(o,Pt,Zt.length-1,64,(ft,bt)=>{let[Dt,vt]=Zt[Math.round(ft*(Zt.length-1))];return[Dt,it+vt*un(2*Ke*bt),X+vt*xn(2*Ke*bt)]})};for(let[Pt,Zt,ft]of[[y,0,.174],[Lt,.174,1],[U,-.017,-.008]])Q(o,Pt,158,ft===1?24:5,(bt,Dt)=>{let vt=-12.35+24.38*bt,qt=yt(vt);return St(vt,V*(qt+(Ke-qt)*(Zt+Dt*(ft-Zt))),.013)});Q(o,O,1,60,(Pt,Zt)=>St(10.92+.018*Pt-.31*un(Zt*Ke),Zt*Ke*V,.012));let rt=(Pt,Zt,ft,bt,Dt,vt,qt,zt=.66)=>Q(Pt,Zt,76,5,(Gt,te)=>{let Wt=2*Ke*Gt,oe=un(Wt),me=xn(Wt);return Nt(ft+te*Dt*Math.sign(oe)*Math.abs(oe)**zt,bt+te*vt*Math.sign(me)*Math.abs(me)**zt,V,qt+.005*(1-te*te))});for(let Pt=0;Pt<9;Pt++){let Zt=5.12-Pt*1.155;rt(a,O,Zt,.155,.293,.31,.009),rt(a,U,Zt,.155,.279,.299,.016),rt(a,S,Zt,.155,.254,.265,.025),rt(a,H,Zt,.155,.237,.246,.033)}V>0&&(rt(a,O,6.98,.032,.57,.876,.031,.29),rt(a,w,6.98,.032,.55,.853,.037,.29),rt(a,C,7.322,.078,.031,.123,.048));for(let Pt=0;Pt<3;Pt++)for(let[Zt,ft]of[[O,.025],[S,.012],[H,0]])Q(o,Zt,30,13,(bt,Dt)=>{let vt=[.025,.654,1.087][Pt],qt=[.609,1.042,1.55][Pt],zt=Pt===2?.085*(2*Dt-1)**6:0,Gt=vt+(qt-vt)*bt+(bt*2-1)*ft-(Pt===2?bt*(zt+.14*Dt):0),te=.053+.493*Dt+.04*Gt+ft*(2*Dt-1)+.035*Dt*xn(Gt*2.1)+.06*bt*(Pt===2?1:0),Wt=0,oe=3.95;for(let me=0;me<15;me++){let le=(Wt+oe)*.5,[ge,ce]=Tt(8.03+le*un(Gt));Math.hypot(te-ce,le*xn(Gt))<ge+.034-.74*ft?Wt=le:oe=le}return[8.03+Wt*un(Gt),te,V*Wt*xn(Gt)]});j(o,C,[10.9,-.456,.59*V],[11.14,-.54,.656*V],.028,.017),j(o,U,[11.14,-.54,.656*V],[11.31,-.54,.656*V],.017),K(o,U,-5.84,.988,11.839*V,.093,.04,.032),xt([[2,-.57,.68,5.35,.34],[1.45,-.535,1.6,4.65,.265],[-.9,-.425,5.14,3.29,.185],[-4.5,-.172,10.8,1.02,.066],[-4.9,-.092,11.32,.79,.052,.22],[-5.1,.03,11.54,.74,.045,.8]],w),xt([[-5.1,.03,11.54,.74,.045,.8],[-5.25,.21,11.63,.69,.04,1.22],[-5.92,1.14,11.88,.285,.021,1.45],[-5.98,1.18,11.89,.2,.003,1.49]],y),xt([[-9.4,4.2,0,2.8,.15],[-11.94,4.33,4.34,.65,.045],[-12.07,4.33,4.41,.48,.005]],w);let I=i(s),ct=i(s);I.position.set(-2.81,-.52,V*1.65),ct.position.set(-1.77,-.31,V*1.71),x.push(I),A.push(ct);for(let[Pt,Zt,ft,bt]of[[I,5,.78,-1.75],[ct,4,.88,-1.8]]){Q(Pt,w,4,16,(Dt,vt)=>[bt*Dt-ft*(.92+un(2*Ke*vt))*(.5-.24*Dt),.19*Dt+.039*xn(2*Ke*vt),Zt*V*Dt]);for(let Dt of[0,.34,.68,.996])j(Pt,B,[bt*Dt,.19*Dt,V*Dt*Zt],[bt*Dt-ft*(1-.5*Dt),.19*Dt+.028,V*Dt*Zt],.009)}N(o,w,-6.69,.44,1.47*V,2.34,.36,1.29,.169);let X=2.19*V,it=.547,pt=(Pt,Zt,ft,bt,Dt)=>j(o,Dt,[Pt,it,X],[Zt,it,X],ft,bt,48);_t(C,[[-8.97,.378],[-8.975,.423],[-8.38,.538],[-8.28,.596]]),_t(Lt,[[-8.34,.596],[-7.79,.713],[-7.45,.777]]),_t(y,[[-7.45,.777],[-6.88,.853],[-6.26,.887],[-5.66,.884],[-5.14,.851],[-5.04,.823]]),_t(U,[[-5.04,.823],[-4.96,.808],[-4.889,.781],[-4.855,.732],[-4.894,.684],[-4.95,.665]]),_t(gt,[[-4.95,.665],[-5.22,.655],[-5.4,.652]]),_t(O,[[-6.05,.893],[-6.036,.893]]),pt(-8.96,-8.95,.385,.385,S),pt(-5.44,-5.42,.65,.65,S);let Vt=i(s);Vt.position.set(0,it,X),b.push(Vt);for(let Pt=0;Pt<30;Pt++)Q(Vt,Pt%3?B:C,3,7,(Zt,ft)=>{let bt=Pt*Ke/15+.163*Zt+.424*ft*ft,Dt=.161+ft*.479;return[-5.32+.063*Zt-.012*ft,Dt*un(bt),Dt*xn(bt)]});pt(-5.34,-5.15,.193,.091,C),K(o,U,-5.152,it,X,.056,.091,.091);for(let[Pt,Zt,ft]of[[-1.35,1.91,.404],[9.4,.146,.267]]){let bt=i(s),Dt=i(bt),vt=i(Dt),qt=Pt<0,zt=qt?-.65:-.89,Gt=2.42-ft+zt;bt.position.set(Pt,zt,Zt*V),Dt.position.y=-Gt,M.push({pivot:bt,axle:Dt,tyres:vt,main:qt,k:V,r:ft,len:Gt}),j(bt,C,[0,0,0],[0,-Gt*.72,0],.104,.084),j(bt,U,[-.59,.046,0],[0,-Gt*.619,0],.038),j(bt,C,[.34,0,0],[0,-Gt*.43,0],.028);for(let te of[.33,.57,.68])j(bt,B,[0,-Gt*te,0],[0,-Gt*te-.041,0],.111);j(Dt,U,[0,.59,0],[0,0,0],.064),j(Dt,B,[-.143,.285,0],[0,.12,0],.032),j(Dt,C,[-.143,.285,0],[0,.51,0],.026),j(Dt,C,[0,0,-.19],[0,0,.19],.09);for(let te of qt?[-.163,.163]:[0]){let Wt=qt?.131:.105,oe=[[.51,-1],[.72,-1],[.9,-.954],[.98,-.73],[1,-.45],[1,.45],[.98,.73],[.9,.954],[.72,1],[.51,1]];Q(vt,L,oe.length-1,36,(me,le)=>{let[ge,ce]=oe[Math.round(me*(oe.length-1))];return[ft*ge*un(2*Ke*le),ft*ge*xn(2*Ke*le),te+Wt*ce]}),j(vt,U,[0,0,te-Wt],[0,0,te+Wt],ft*.563,ft*.563,34),j(vt,B,[0,0,te-Wt-.008],[0,0,te+Wt+.008],ft*.43,ft*.43,34),j(vt,C,[0,0,te-Wt-.021],[0,0,te+Wt+.021],ft*.249,ft*.249,26);for(let me=0;me<8;me++)K(vt,U,.35*ft*un(me*Ke/4),.35*ft*xn(me*Ke/4),te+(Wt+.01)*V,.018,.018,.015);j(vt,S,[0,0,te+(Wt+.022)*V],[0,0,te+(Wt+.026)*V],.051,.051),j(vt,C,[0,0,te+(Wt+.027)*V],[0,0,te+(Wt+.031)*V],.032,.032),N(vt,q,.82*ft,0,te+.981*Wt*V,.056,.021,.006)}}}for(let V of[-3.69,1.36,3.7])N(a,w,V,1.375,0,.164,.292,.05,.02).rotation.z=.391,N(a,C,V-.052,1.245,0,.367,.042,.23,.021);function Xt(V,rt,xt,I){let ct=new Ur(V.map(([it,pt])=>new At(it,pt))),X=new El(ct,{depth:rt,bevelEnabled:!1});ut(o,X,I,0,0,xt-rt/2)}Xt([[-11.95,.6],[-12.13,4.09],[-11.94,4.29],[-10.14,4.29],[-7.54,1.36],[-6.28,1.08]],.23,0,y);for(let V of[-1,1])Xt([[-11.98,2.77],[-11.98,2.62],[-9.36,1.12],[-8.97,1.12]],.01,.126*V,w),Xt([[-11.51,2.97],[-10.86,3.85],[-10.63,3.85],[-11.25,2.97]],.01,.12*V,w),Xt([[-11.06,2.97],[-10.61,3.74],[-10.13,2.97],[-10.48,2.97],[-10.65,3.32],[-10.81,2.97]],.01,.12*V,w);N(l,mt,1.31,-.714,0,12.64,.09,2.04,.035);for(let V of[-1,1])N(l,W,1.3,-.658,V*.34,12.55,.01,.012),N(l,Z,1.3,-.446,V*.975,12.6,.43,.107,.04),N(l,W,1.3,-.22,V*.975,12.6,.013,.1);function Ct(V,rt,xt){N(l,Z,V,-.56,rt,.62,.22,.64,.05),N(l,et,V,-.382,rt,.74,.17,.64,.071),N(l,et,V-.315*xt,-.122,rt,.185,.74,.62,.061).rotation.z=xt*.12,N(l,q,V-.345*xt,.267,rt,.185,.21,.52,.062);for(let I of[-1,1])N(l,et,V,-.295,rt+.316*I,.68,.374,.101,.046),N(l,Z,V,-.103,rt+.316*I,.553,.021,.092,.009)}for(let V of[-1,1]){for(let rt of[-1.51,4.43]){Ct(rt-1.04,V*.617,1),Ct(rt+1.04,V*.617,-1),N(l,Z,rt,-.134,V*.627,.68,.063,.586,.031),N(l,W,rt,-.169,V*.627,.635,.01,.54),j(l,C,[rt,-.68,V*.627],[rt,-.16,V*.627],.062);for(let xt of[-1,1])j(l,q,[rt+.166*xt,-.104,V*.642],[rt+.166*xt,-.08,V*.642],.1)}N(l,Z,6.82,-.204,V*.715,1.32,.926,.521,.04),N(l,q,6.82,.268,V*.715,1.33,.042,.55,.012)}N(l,et,1.45,-.4,-.68,2.76,.34,.655,.075),N(l,et,1.45,-.051,-.95,2.76,.59,.184,.072);for(let V of[.44,1.12,1.8,2.48])N(l,q,V,-.175,-.636,.665,.156,.55,.058);for(let V of[.44,2.46])N(l,mt,V,.015,-.761,.38,.34,.143,.056).rotation.x=.27;Ct(.53,.637,1),Ct(2.38,.637,-1),N(l,Z,1.45,-.092,.646,.577,.075,.55,.03),N(l,q,-4.03,-.344,-.11,1.83,.55,1.54,.12),N(l,mt,-3.499,-.031,-.11,.62,.109,1.53,.038);for(let V of[-1,1])N(l,et,-4.55,.01,-.11+V*.363,.48,.196,.66,.091);N(l,Z,-3.054,-.035,0,.071,1.3,2.11,.035),N(l,Z,-4.91,-.037,0,.11,1.3,2.05,.035),N(l,Z,7.51,-.037,0,.154,1.3,2.05,.035);for(let[V,rt,xt,I]of[[C,.566,.859,.04],[S,.522,.827,.056],[Z,.458,.767,.064],[S,.42,.751,.073]])Q(c,V,48,14,(ct,X)=>{let it=un(ct*Ke*2),pt=xn(ct*Ke*2);return Nt(6.98+X*rt*Math.sign(it)*Math.abs(it)**.295,.032+X*xt*Math.sign(pt)*Math.abs(pt)**.295,1,I)});N(c,Z,7.317,.047,1.332,.116,1.313,.025,.01),N(c,W,7.276,.051,1.353,.012,1.235,.014),N(c,et,6.794,-.19,1.344,.22,.681,.067,.032),N(c,q,6.794,.121,1.352,.21,.196,.083,.036),N(c,Z,6.985,-.541,1.391,.734,.226,.043),N(c,U,6.985,-.65,1.37,.964,.024,.192),N(c,W,6.985,.638,1.198,.681,.028,.034),h.position.set(6.98,-.677,1.29);let R=i(h),T=i(h);T.position.set(0,-.875,1.202);for(let V of[-.525,.525]){j(h,w,[V,-.065,.02],[V,-.883,1.21],.077),j(h,C,[V,-.105,0],[V,-.924,1.207],.029),j(T,w,[V,0,0],[V,-.768,.974],.077),j(T,C,[V,-.046,0],[V,-.805,.964],.029),j(h,U,[V-.031,-.875,1.202],[V+.031,-.875,1.202],.099),j(R,U,[V,.895,.04],[V,-.737,2.143],.029);for(let rt of[0,4,8])j(R,C,[V,-rt*.199,.04+rt*.263],[V,.895-rt*.204,.04+rt*.263],.021)}for(let V=0;V<=8;V++){let rt=V<=4?h:T,xt=-V*.201+(V<=4?0:.875),I=V*.262-(V<=4?0:1.202);N(rt,w,0,xt,.081+I,1.04,.089,.289,.015),N(rt,B,0,.046+xt,.108+I,.918,.009,.212),N(rt,U,0,.039+xt,.222+I,1,.023,.018)}N(T,S,0,-.827,.973,1.041,.082,.112);let Y=i(h);N(Y,w,0,-.555,.65,1.11,.13,1.62,.06).rotation.x=.62,N(T,w,0,-.54,.407,1.06,.11,1.23,.049).rotation.x=.67,N(c,q,6.983,.619,1.218,.571,.019,.028);let at=new rr({color:16775111});for(let V=0;V<8;V++){let rt=V<=4?h:T;for(let xt of[-1,1])N(rt,at,xt*.458,.048-.201*V+(V<=4?0:.875),.22+V*.262-(V<=4?0:1.202),.048,.018,.021)}for(let V of[l,o,a,c,h,R,T,Y,...x,...A,...b,...M.flatMap(rt=>[rt.pivot,rt.axle,rt.tyres])]){let rt=new Map;for(let xt of[...V.children]){if(!xt.isMesh)continue;xt.updateMatrix();let I=xt.geometry.index?xt.geometry.toNonIndexed():xt.geometry;I.deleteAttribute("uv"),I.applyMatrix4(xt.matrix),rt.has(xt.material)||rt.set(xt.material,[]),rt.get(xt.material).push(I),V.remove(xt)}for(let[xt,I]of rt){let ct=ut(V,ku(I),xt);ct.castShadow=V!==l,ct.receiveShadow=V!==l&&V!==R&&V!==a&&xt!==H&&xt!==st}}let lt=document.createElement("canvas");lt.width=lt.height=64;let ot=lt.getContext("2d"),Rt=ot.createRadialGradient(32,32,0,32,32,32);for(let[V,rt]of[[0,"#fff"],[.09,"#fffb"],[.27,"#ffffff55"],[1,"#ffffff00"]])Rt.addColorStop(V,rt);ot.fillStyle=Rt,ot.fillRect(0,0,64,64);let wt=new as(lt);function It(V,rt,xt,I,ct){let X=new gl(new ta({map:wt,color:ct,transparent:!0,depthWrite:!1,blending:Nl}));return X.position.set(V,rt,xt),X.scale.setScalar(I),s.add(X),X}let ee=[It(1.45,-.51,1.79,1.46,16768927),It(1.45,-.51,-1.79,1.46,16768927)],Mt=It(-5.924,1.15,11.9,1.24,16726307),Et=nx(e,t,m),$t,Yt;function Ft({az:V=0,el:rt=0,bank:xt=0,span:I=32,focus:ct=0,fy:X=0,fz:it=0,lift:pt=0,landing:_t=0,open:Vt=0,pitch:Pt=0,compression:Zt=0,fade:ft=0,distance:bt=0,speed:Dt=0,alt:vt=0,smoke:qt=0,spin:zt=0,shadowOnly:Gt=!1,noseGear:te=_t,flap:Wt=0,spoilers:oe=0,clock:me=0,light:le=0,tyreRun:ge=0,noseRun:ce=0},sn=1){if($t=r.clientWidth,Yt=r.clientHeight,!$t||!Yt)return;let Se=sn*Math.min(1.75,devicePixelRatio,Math.sqrt(188e4/($t*Yt))),fn=Math.round($t*Se),Bn=Math.round(Yt*Se);(r.width!==fn||r.height!==Bn)&&t.setSize(fn,Bn,!1),n.aspect=$t/Yt,n.near=Math.max(.015,I*.091),n.far=I*4.5+45,n.fov=2*Math.atan(.24/n.aspect)*180/Ke;let Be=I/.48;n.position.set(ct+xn(V)*un(rt)*Be,X+Be*xn(rt),it+Be*un(V)*un(rt)),n.lookAt(ct,X,it),n.rotateZ(xt),n.updateProjectionMatrix();let ze=-1.35,E=-2.42+.404+Zt;s.rotation.set(0,0,Pt),s.position.set(ze-ze*un(Pt)+E*xn(Pt),-Zt+E-E*un(Pt)-ze*xn(Pt),0);for(let{pivot:ht,axle:Ut,main:Bt,k:kt,r:Kt,len:Qt,tyres:Jt}of M){let ne=Bt?_t:te;ht.visible=ne>.001;let xe=(1-ne)*Ke*.5;ht.rotation.x=Bt?kt*xe:0,ht.rotation.z=Bt?0:-xe;let Xe=Bt?Zt:Zt+Math.max(0,-10.75*Math.tan(Pt));Ut.position.y=-Qt+Xe,Jt.rotation.z=-(Bt?ge:ce)/Kt}for(let ht of b)ht.rotation.x=zt;for(let ht of x)ht.rotation.z=.107*Wt;for(let ht of A)ht.rotation.z=-.128*oe;for(let ht of ee)ht.material.opacity=le*.94;let G=me%1.46;Mt.material.opacity=.16+.83*(Math.exp(-((G-.25)**2)/.0019)+Math.exp(-((G-.44)**2)/.0019)),a.visible=pt<.996,l.visible=pt>.002,a.scale.y=Math.max(.005,1-pt),a.position.y=-.31*pt,c.visible=h.visible=Vt>.001,h.rotation.x=-2.212*(1-Vt),h.scale.y=1-Zt/1.743,Y.scale.y=.94+.06*Vt;let tt=da((Vt-.24)/.76);T.rotation.x=2.97*(1-tt*tt*(3-2*tt)),R.visible=Vt>.24;let J=da((Vt-.24)/.76);R.scale.y=.01+.99*J,R.rotation.x=.59*(1-J),Et({shadowOnly:Gt,landing:_t,lift:pt,compression:Zt,fade:ft,distance:bt,speed:Dt,alt:vt,pitch:Pt,smoke:qt,open:Vt}),t.render(e,n);let k=Xl(6.98,.03,1.38).applyMatrix4(s.matrixWorld).project(n);Ft.entry=[50*(1+k.x),50*(1-k.y)]}return Ft.glassView=$,Ft.renderer=t,Ft}var qi=Math.PI,Xp=r=>Math.max(0,Math.min(1,r)),Vu=r=>Xp(r)**2*(3-2*Xp(r)),Wp=(r,t,e)=>new z(r,t,-e);function cw(){let r=document.createElement("canvas");r.width=r.height=256;let t=r.getContext("2d"),e=t.createImageData(256,256),n=1987,i=()=>(n=Math.imul(n,16807)>>>0,n/4294967296),s=Array.from({length:256},()=>i());for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=4*(l+a*256),h=Math.round(l+2*Math.sin(a*qi/128)+1.8*Math.sin(a*qi/64+l*.15));e.data[c]=255*i(),e.data[c+1]=(s[h&255]*.68+.32*i())*255,e.data[c+2]=255*(.55*i()+.45*s[a]),e.data[c+3]=255}t.putImageData(e,0,0);let o=new as(r);return o.wrapS=o.wrapT=ss,o}function sx(r,t){let e=new $s,n=new ln(68,1,.018,45);e.background=t;let i=cw(),s=new Nn({uniforms:{noiseMap:{value:i}},vertexShader:`
    attribute vec4 finish;
    varying vec3 point,n;
    varying vec4 base;
    void main(){
      base=finish;
      point=position;
      n=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,fragmentShader:`
    uniform sampler2D noiseMap;
    varying vec3 point,n;
    varying vec4 base;
    float sq(float x){return x*x;}
    void main(){
      vec3 N=normalize(n),eye=normalize(cameraPosition-point);
      vec3 P=point;
      float x=abs(P.x),y=P.y,d=-P.z;
      float kind=base.w;
      vec3 rgb=base.rgb;
      vec3 tex=texture2D(noiseMap,vec2(P.x+.73*P.z,P.y+.05*P.z)*vec2(.68,.4)).rgb-.5;
      vec3 bounce=vec3(1.,.84,.67);
      float strip=exp(-9.*abs(x-.63)-5.*abs(y-2.16));
      float wall=exp(-6.*abs(x-1.07)-8.*abs(y-1.81));
      float window=exp(-3.*sq(y-1.28)-1.5*sq(x-1.15));
      float glow=(.62+.38*cos((d-1.95)*4.488))*window;
      float floorLight=.48+.52*smoothstep(.0,.54,y);
      float cover=1.-.18*smoothstep(1.06,1.31,x);
      vec3 refl=reflect(-eye,N);
      float fresnel=pow(1.-max(0.,dot(N,eye)),3.);
      vec3 light=bounce*(.71+.23*N.y+.08*N.z+.07*N.x+.27*y)
                +vec3(.65,.81,1.)*(.13+.48*glow)
                +vec3(1.,.76,.43)*(.5*strip+.52*wall);
      light*=floorLight*cover;
      float seam=1.-.105*exp(-8.*abs(y-.72))*smoothstep(.75,1.15,x);
      vec3 spec=vec3(1.,.85,.61)*pow(max(0.,dot(refl,normalize(vec3(-.4,1.,-.33)))),18.);
      float shine=.06;
      // Warm bounced light with soft occlusion under upholstery and armrests.
      float cushion=1.-smoothstep(.05,.31,abs(x-.79));
      float seat=d<3.?1.:smoothstep(7.3,7.65,d)*(1.-smoothstep(10.55,10.8,d));
      float contact=1.-.37*exp(-13.*abs(y-.562))*seat*cushion;
      contact*=1.-.46*exp(-15.*abs(y-.81))*smoothstep(14.48,15.21,d);
      contact*=1.-.23*exp(-11.*abs(y-.566))*smoothstep(3.48,3.67,d)*(1.-smoothstep(6.8,7.1,d))*smoothstep(.55,1.1,-P.x);
      if(kind>4.5){
        float seatBack=1.-smoothstep(.18,.42,abs(d-2.07));
        contact*=1.-.27*exp(-30.*abs(abs(x-.717)-.19))*seatBack;
        contact*=1.-.31*exp(-19.*abs(y-1.237))*seatBack;
        contact*=1.-.18*exp(-30.*abs(abs(x-.717)-.344))*seat;
        contact*=1.-.15*exp(-21.*abs(y-.49))*smoothstep(.8,1.13,x);
      }
      if(y<.05)contact*=1.-.65*smoothstep(.2,.65,x);
      light*=contact;
      light=mix(light,light*.69+.042,kind>4.5?.98:.56);
      if(kind<.5){
         rgb+=.029*tex.r;
      }else if(kind<1.5){
         // Glossy walnut, with a darker stripe down the cathedral grain.
         float lines=sin(61.*(P.x+.62*P.z)+sin(6.*y+P.z)+tex.g*3.3);
         rgb*=1.+.27*tex.g+.048*lines+.062*sin(24.*P.x+17.*P.z);
         rgb+=vec3(.082,.05,.026)*fresnel;
         shine=.38;
         spec+=vec3(.27,.3,.34)*exp(-14.*abs(refl.y-.1));
      }else if(kind<2.5){
         rgb*=.7+.44*refl.y+.23*refl.z+.4*sin(8.*refl.y);
         spec+=vec3(.87,.93,1.)*exp(-10.*abs(refl.y-.12));
         shine=.94;
      }else if(kind<3.5){
         vec2 uv=vec2(P.x+P.z,P.x-P.z)*2.12;
         vec2 band=abs(fract(uv)-.5);
         float check=1.-smoothstep(.003,.008+length(fwidth(uv))*.33,min(band.x,band.y));
         rgb+=.147*check+.064*tex.r;
         rgb*=.69+.31*(1.-smoothstep(.19,.61,x));
         rgb+=.075*exp(-9.*sq(x-.23))*(.6+.4*cos(d*4.488));
      }else if(kind<4.5){
         gl_FragColor=vec4(rgb,1.);return;
      }else{
         rgb+=.023*tex.b;
         rgb*=.99+.009*cos(P.y*53.+.2*sin(P.z*8.));
         rgb*=.93+.075*dot(N,normalize(vec3(.1,1.,-.12)));
         shine=.024;
      }
      // Indirect shadow in corners, under ledges and along the kick panels.
      float corner=1.-.17*exp(-13.*abs(y-.053))-.125*exp(-11.*abs(y-.81))*smoothstep(.85,1.29,x);
      vec3 outColor=rgb*pow(max(vec3(.01),light),vec3(.73))*corner*seam+shine*spec;
      gl_FragColor=vec4(min(outColor,vec3(.89))+.11*(1.-exp(-max(vec3(0.),outColor-.89)*6.)),1.);
    }`,side:oi}),o=15259581,a=15918291,l=13350297,c=10322792,h=1978440,u=8601887,f=6040092,d=15121526,g=13358303,_=1185826,m=16773827,p=16775922,b=[],M=[];function x(F,$,ut,N,K,j,Q=0,dt=0,Tt=0){F.rotateX(dt),F.rotateY(Q),F.rotateZ(Tt),F.translate(N,K,-j);let St=F.attributes.position,Nt=new Float32Array(St.count*4),st=[($>>16)/255,($>>8&255)/255,($&255)/255,ut];for(let nt=0;nt<St.count;nt++)Nt.set(st,4*nt);F.setAttribute("finish",new gn(Nt,4)),F.deleteAttribute("uv"),b.push(F.index?F.toNonIndexed():F)}function A(F,$){let ut=ku(b),N=new $e(ut,s);e.add(N),M.push({chunk:N,start:F,end:$}),b=[]}let v=(F,$,ut,N,K,j,Q,dt,Tt=0,St=0,Nt=0,st=0)=>x(Tt?new fa(j,Q,dt,2,Tt):new Ii(j,Q,dt),F,$,ut,N,K,St,Nt,st),w=(F,$,ut,N,K,j,Q,dt)=>x(new Nr(1,20,14).scale(j,Q,dt),F,$,ut,N,K);function C(F,$,ut,N,K,j=K){let Q=Wp(...ut),dt=Wp(...N),Tt=dt.clone().sub(Q),St=Q.addScaledVector(Tt,.5),Nt=new Lr(j,K,Tt.length(),12);Nt.applyQuaternion(new Wi().setFromUnitVectors(new z(0,1,0),Tt.normalize())),x(Nt,F,$,St.x,St.y,-St.z)}function S(F,$,ut,N,K,j,Q,dt,Tt,St=.59){let Nt=[];for(let st=0;st<64;st++){let nt=st*qi/32,P=Lt=>Math.sign(Lt)*Math.abs(Lt)**St;Nt.push(Wp(ut+j*P(Math.cos(nt)),N+Q*P(Math.sin(nt)),K+dt*P(Math.cos(nt))))}x(new Cl(new ia(Nt,!0),64,Tt,8,!0),F,$,0,0,0)}let y=1.275;function D(F,$,ut){let N=ut?.59:.41,K=ut?.382:.335,j=new Ur;j.moveTo(-.705,.762),j.lineTo(.705,.762),j.lineTo(.705,1.799),j.lineTo(-.705,1.799),j.closePath();let Q=new Qs;for(let dt=0;dt<=64;dt++){let Tt=dt*qi/32,St=Nt=>Math.sign(Nt)*Math.abs(Nt)**.59;Q[dt?"lineTo":"moveTo"](N*St(Math.cos(Tt)),y+K*St(Math.sin(Tt)))}j.holes.push(Q),x(new Al(j),o,0,1.308*F,0,$,qi/2);for(let[dt,Tt,St,Nt,st]of[[1.306,.036,.047,l,0],[1.28,.006,.021,d,2],[1.329,-.006,.024,c,2],[1.36,-.021,.026,_,0],[1.382,-.03,.013,g,2]])S(Nt,st,dt*F,y,$,0,K+Tt,N+Tt,St)}v(3688038,3,0,-.063,8.3,2.77,.126,18.6);for(let F of[-1,1]){for(let $=0;$<12;$++)D(F,.55+$*1.4,$<2);v(u,1,F*1.279,.38,8.24,.18,.797,17),v(f,1,F*1.225,.749,8.24,.22,.091,17,.032),v(d,2,F*1.118,.762,8.24,.009,.013,17),v(m,4,F*1.176,.123,8.24,.025,.019,17),v(d,2,F*1.16,.072,8.24,.04,.115,17);for(let $=0;$<12;$++){let ut=($+.5)*qi/24;v(o,0,F*(.82+.49*Math.cos(ut)),1.724+.474*Math.sin(ut),8.24,.047,.083,17,0,0,0,F*ut)}v(l,0,F*1.269,1.754,8.24,.133,.11,17,.045),v(m,4,F*1.19,1.815,8.24,.035,.028,17),v(d,2,F*.666,2.148,8.24,.052,.026,17),v(m,4,F*.631,2.138,8.24,.046,.024,17),v(a,0,F*.753,2.191,8.24,.173,.077,17,.026);for(let $=0;$<=11;$++)w(p,4,F*.92,2.11,.55+$*1.4,.044,.017,.044)}v(o,0,0,2.222,8.24,1.33,.16,17,.04),A(-1,17);function U(F,$){for(let ut of[-1,1]){let N=$/2;v(u,1,ut*(N+1.4)/2,1.113,F,1.402-N,2.28,.13,.034),v(f,1,ut*(N+.039),1.006,F-.068,.093,2.018,.092,.02),v(d,2,ut*(N+.068),1,F-.117,.009,1.991,.011),v(d,2,ut*(N-.005),1,F+.011,.012,2.018,.148),v(f,1,ut*(N+.14),.087,F-.069,.265,.174,.04)}v(u,1,0,2.111,F,$+.09,.271,.133,.019),v(d,2,0,1.988,F-.09,$+.12,.018,.02),v(m,4,0,1.965,F,.561,.013,.045),v(d,2,0,.006,F,$,.012,.026)}function B(F,$,ut=1,N=!1){let K=F*(N?.717:.803),j=Q=>$+Q*ut;v(_,0,K,.117,$,.49,.214,.52,.043),v(f,1,K,.255,$,.718,.202,.701,.058),v(d,2,K,.291,$,.722,.019,.706,.009),v(l,5,K,.391,$,.71,.171,.716,.071),v(a,5,K,.474,j(-.019),.683,.191,.681,.093),v(c,5,K,.908,j(.313),.666,1.184,.202,.095,0,-ut*.085),v(o,5,K,.927,j(.278),.682,1.177,.204,.094,0,-ut*.085),v(a,5,K,.889,j(.175),.493,.738,.145,.07,0,-ut*.074);for(let Q of[-1,1])v(o,5,K+Q*.268,.893,j(.185),.145,.822,.232,.072,0,-ut*.113,Q*-.041),v(l,5,K+Q*.355,.541,$,.125,.337,.64,.059),v(f,1,K+Q*.355,.706,$,.127,.045,.629,.02),v(o,5,K+Q*.355,.752,j(.058),.127,.064,.481,.028),v(d,2,K+Q*.355,.734,j(-.25),.082,.011,.053,.005),N&&(v(h,5,K+Q*.164,.974,j(.061),.065,.776,.028,.011,0,-ut*.125,-Q*.276),v(g,2,K+Q*.112,.774,j(.026),.069,.092,.029,.009,0,-ut*.125,-Q*.276));for(let Q=-3;Q<=3;Q++)v(14008997,5,K+Q*.056,.926,j(.102),.004,.576,.006,0,0,-ut*.074);v(a,5,K,1.371,j(.196),.49,.247,.175,.083,0,-ut*.095),v(l,5,K,1.255,j(.186),.391,.008,.142),N?v(g,2,K,.587,j(.039),.112,.072,.057,.014):(v(h,5,K,.737,j(.046),.424,.374,.158,.077,0,-ut*.26,.077*F),v(d,2,K,.72,j(-.035),.385,.01,.009,0,0,0,.077*F))}for(let F of[-1,1]){B(F,1.879,1,!0),v(_,0,F*1.132,.69,1.475,.266,.347,2.34,.056),v(u,1,F*1.12,.861,1.53,.239,.055,2.11,.019),v(g,2,F*1.119,.893,1.505,.101,.014,.265,.006),v(_,0,F*.852,1.416,3.069,.292,.437,.043,.019);for(let $=0;$<6;$++)v(7963020,2,F*.853,1.546-$*.044,3.041,.223,.007,.01);C(_,0,[F*.779,.51,1.044],[F*.779,.884,1.078],.047);for(let $ of[-1,1])C(_,0,[F*.779,.884,1.078],[F*.779+.145*$,.942,1.098],.025),C(_,0,[F*.779+.145*$,.929,1.098],[F*.779+.154*$,1.032,1.092],.03),w(g,2,F*.779+.154*$,1.027,1.092,.025,.012,.025)}U(3.18,.851),v(_,0,0,.395,1.254,.543,.791,1.737,.042),v(3817543,2,0,.793,1.254,.568,.048,1.714,.014),v(_,0,0,2.01,1.22,.945,.291,2.54,.055);for(let F of[!1,!0]){let $=F?1.864:.811,ut=F?-1:1;for(let N=0;N<5;N++)for(let K=-1;K<=1;K++){let j=F?.277:.162,Q=K*j,dt=.641+N*.298;v(2106673,0,Q,$,dt,j-.006,.023,.292,.005);for(let Tt=-1;Tt<=1;Tt++)for(let St=-2;St<=2;St++){let Nt=Q+Tt*j*.258,st=dt+St*.051;(St+N)%4===0?C(g,2,[Nt,$,st],[Nt,$+ut*.031,st+.007],.012,.009):v((Tt+St+N+K)%6===0?10082044:5330525,0,Nt,$+ut*.015,st,.026,.02,.026,.004),v((N+K+Tt+St)%5?9475213:m,4,Nt,$+ut*.014,st-.022,.021,.006,.004)}}}for(let F of[-1,1])v(_,0,.048*F,.862,1.299,.06,.05,.305,.019),C(g,2,[.048*F,.872,1.29],[.048*F,1.025,1.338],.023),v(2500916,0,.063*F,1.034,1.338,.117,.056,.061,.024),v(14606287,2,.063*F,1.062,1.338,.084,.006,.023);A(0,3.38),v(u,1,-.887,.212,5.351,.788,.412,3.81,.046),v(d,2,-.491,.279,5.351,.008,.029,3.79),v(o,5,-1.199,.781,5.351,.225,.781,3.776,.098);for(let F=0;F<4;F++){let $=3.95+F*.93;v(a,5,-.874,.471,$,.802,.203,.924,.068),v(a,5,-1.061,.819,$,.226,.747,.924,.094,0,0,.17),v([h,13139768,h,l][F],5,-.886,.771,$,.176,.468,.454,.082,.07*F,.19*(F%2?1:-1),.24)}v(u,1,1.01,.432,5.311,.581,.844,3.811,.033),v(l,2,.721,.128,5.311,.018,.063,3.79),v(a,0,1.007,.89,5.311,.64,.082,3.85,.023),v(m,4,.703,.847,5.311,.032,.01,3.834);for(let F=0;F<6;F++){let $=3.726+F*.633;v(f,1,.708,.48,$,.029,.697,.621,.012),v(u,1,.691,.48,$,.008,.67,.593),v(d,2,.681,.727,$,.019,.027,.182,.008)}function H(F,$,ut){w(15132123,2,F,ut+.114,$,.093,.135,.092);for(let N=0;N<12;N++){let K=N*2.4,j=.033+.008*N,Q=F+j*Math.sin(K),dt=$+j*Math.cos(K),Tt=ut+.442-.012*N;C(4543542,0,[F,ut+.2,$],[Q,Tt,dt],.004),w(N%4?a:15313036,5,Q,Tt,dt,.052,.047,.052)}}H(1,6.079,.93);for(let F of[-1,1]){B(F,7.962),B(F,10.332,-1),v(u,1,F*.956,.737,9.142,.668,.067,.856,.032),v(d,2,F*.956,.715,9.142,.68,.013,.863,.005),C(g,2,[F*1.047,0,9.142],[F*1.047,.736,9.142],.052);for(let $ of[-1,1]){let ut=9.139+$*.199;C(p,0,[F*.87,.772,ut],[F*.87,.79,ut],.122),C(p,0,[F*.87,.792,ut],[F*.87,.879,ut],.044,.057),C(f,1,[F*.87,.879,ut],[F*.87,.881,ut],.051)}}U(11.22,1.072),A(3.3,11.38),v(u,1,0,1.069,15.966,2.81,2.288,.192),v(d,2,-.28,1.062,15.854,1.762,1.777,.052,.023);for(let F=0;F<9;F++)v(o,5,-.28,.313+F*.19,15.796,1.688,.186,.111,.054);for(let F of[-1,1]){let $=-.269+F*.677;v(f,1,$,1.51,15.682,.087,.151,.044,.02),C(d,2,[$,1.544,15.696],[$,1.487,15.637],.035,.04),w(m,4,$,1.475,15.622,.031,.022,.029)}v(u,1,-.277,.249,14.646,1.574,.497,2.147,.086),v(l,5,-.277,.464,14.631,1.58,.319,2.146,.112),v(p,5,-.277,.659,14.614,1.652,.305,2.204,.147),v(11510678,5,-.277,.806,13.916,1.617,.093,.555,.043);for(let F=0;F<8;F++)v(o,5,-.277,.854,13.732+F*.039,1.53,.005,.012);for(let F of[-1,1]){let $=-.28+F*.364;v(h,5,$,1.009,15.47,.712,.566,.207,.094,0,-.23),v(p,5,$,.954,15.213,.682,.417,.251,.112,0,-.339,.05*F)}v(12548417,5,-.278,.94,14.933,.599,.292,.186,.082,0,-.246),v(u,1,1.113,.393,13.295,.382,.812,3.508,.058),v(a,0,1.108,.812,13.295,.443,.058,3.494,.023),H(1.098,13.715,.838),A(11.34,16.1);let Z=[[.101,0,1.207,-.18],[.159,0,1.254,.325],[.202,0,1.296,.758],[.26,.018,1.346,2.78],[.321,-.044,1.32,4.77],[.383,.047,1.277,7.18],[.434,0,1.316,10.77],[.477,.089,1.293,12.06],[.514,.097,1.298,12.988],[.55,-.232,1.302,14.003],[.582,-.805,1.275,14.55],[.607,-1.408,1.275,14.55]];function W(F,$){let ut=Math.max(0,Math.min(Z.length-2,Z.findLastIndex(st=>st[0]<=F))),N=Z[ut],K=Z[ut+1],j=Z[Math.max(0,ut-1)],Q=Z[Math.min(Z.length-1,ut+2)],dt=K[0]-N[0],Tt=Xp((F-N[0])/dt),St=dt*(K[$]-j[$])/(K[0]-j[0]),Nt=dt*(Q[$]-N[$])/(Q[0]-N[0]);return N[$]+(K[$]-N[$])*Vu(Tt)+Tt*(1-Tt)*((1-Tt)*St-Tt*Nt)}let et=new ln(70,1,.053,30),q=new Pi(384,384);function mt(F){let $=Vu((F-.602)/.078);et.position.set(-1.184,.12*$+1.268,-14.55+.191*$),et.lookAt(.03,.936,-15.401-.15*$);for(let{chunk:ut,start:N,end:K}of M)ut.visible=K>11.3;return r.setRenderTarget(q),r.render(e,et),r.setRenderTarget(null),q.texture}function L(F,$,ut,N=1){let K=N*Math.min(1.52,devicePixelRatio,Math.sqrt(162e4/($*ut))),j=Math.round($*K),Q=Math.round(ut*K);(r.domElement.width!==j||r.domElement.height!==Q)&&r.setSize(j,Q,!1);let dt=Vu((F-.493)/.092),Tt=W(F,3),St=W(F,1),Nt=W(F,2);for(let{chunk:st,start:nt,end:P}of M)st.visible=Tt<P+.46&&Tt>nt-16.5;return n.aspect=$/ut,n.fov=($/ut<.834?93:Math.min(79,2*Math.atan(1.14*ut/$)*180/qi))+4*Math.sin(dt*qi),n.position.set(St,Nt,-Tt),n.rotation.order="YXZ",n.rotation.y=dt*qi/2+.032*Math.sin((F-.205)*29)*(1-dt),n.rotation.x=-.042-.066*Math.sin(qi*Vu((F-.117)/.377))+.042*dt,n.rotation.z=.01*Math.sin(31*F)*(1-dt)-.035*Math.sin(dt*qi),n.updateProjectionMatrix(),r.render(e,n),!0}return{travel:L,reflect:mt}}function ox(r){let t=r.renderer,e=document.querySelector(".sky"),n=new wn(e);n.colorSpace=Tn,e.naturalWidth?n.needsUpdate=!0:e.addEventListener("load",()=>{n.needsUpdate=!0},{once:!0});let i=sx(t,n);function s(o,a,l,c){let h=Math.max(0,Math.min(1,(o-.486)/.12)),u=Math.min(.94,.68*a/l/(e.naturalWidth/e.naturalHeight||1.65));return n.repeat.set(u,.68),n.offset.set((1-u)*(.83-.67*h),.025),i.travel(o,a,l,c)}return s.reflect=o=>{r.glassView.value=i.reflect(o)},s}var hw=r=>Math.max(0,Math.min(1,r)),ql=(r,t,e)=>hw((r-t)/(e-t)),ax=(r,t,e)=>r+(t-r)*e,We=(r,t,e)=>{let n=ql(r,t,e);return n*n*(3-2*n)},qp=Math.PI,$n=.856,Yp=.895,Gu=.943,lx=1370,uw=lx*(Gu-$n);function Zp(r){let t=ql(r,$n,Gu);return lx*Math.min(r-$n,0)+uw*(t-t**3+.5*t**4-.5)}function Jp(r,t,e=0){let n=t<.834,i=We(r,.611,.752),s=We(r,.757,.861),o=We(r,.747,.806),a=We(r,.762,.817),l=We(r,.811,$n+.004),c=We(r,.786,.837),h=ql($n-r,0,$n-.766),u=h*(.94+5.9*h+1.65*h*h),f=1-We(r,$n,Gu),d=Zp(r),g=We(r,$n+.004,Yp),_=Math.max(0,r-$n)*27,m=Math.max(0,r-Yp)*27,p=.096*We(r,$n,.865)+.177*Math.sin(10.7*_)*Math.exp(-5.1*_)*(1-We(r,.89,.919)),b=.094*Math.sin(14*m)*Math.exp(-6.5*m)*(1-We(r,.913,.932)),M=.017*We(r,.73,.79)+.065*l-.082*g-b/10.75,x=We(r,.944,.998),A=ql(r,$n,Gu),v=We(r,.796,.882),w=We(r,.86,.977),C=.004*Math.sin(_*9)*Math.exp(-4.8*_),S=We(r,.953,1),y=S*(1-Math.cos(e*.43))*.5,D=S*Math.sin(e*.32),U=n?0:Math.max(0,t-1.83)*12.6,H=(n?25.7:22.45)+U+(n?.68:2.65)*v+(n?.52:.85)*w-(n?.32:.82)*y,Z=H*Math.exp(Math.log((n?.145:.318)/H)*(1-i)),W=.067+.208*We(r,.663,.751)+.285*v-.088*w+.024*D,et=.012+.085*We(r,.645,.754)-.071*s+.025*w+(n?.104:0)*s+.009*y,q=ax(.5,n?-.13:-.98,i**2.28)+(n?.7:2.01)*v-(n?.41:.43)*w+.16*D,mt=ax(.155,n?-.18:.02,i**2.68)+.26*s-.28*Math.sin(s*qp)-.112*w-.052*Math.sin(_*10.4)*Math.exp(-3.8*_)+(n?1.14:0)*s+.08*y,L=.042*Math.sin(i*qp)-.012*Math.sin(qp*v)+C,F=112*r+d*.52+e*1.7*S;return{az:W,el:et,span:Z,focus:q,fy:mt,fz:1.28*(1-i**2),bank:L,landing:o,noseGear:a,open:x,pitch:M,compression:p,flap:We(r,.749,.824)*(1-We(r,.922,.971)),spoilers:We(r,.86,.874)*(1-We(r,.917,.946)),fade:c,alt:u,distance:d,speed:f,smoke:ql(r,$n,.893),spin:F,tyreRun:Math.max(0,d-Zp($n)),noseRun:Math.max(0,d-Zp(Yp)),light:1-We(r,.9,.94),clock:r*27+e*S}}function $p(r,t,e){let{az:n,fy:i,el:s,alt:o,span:a,speed:l,distance:c}=t,h=.5+e*((i+2.42+o)*Math.cos(s)-18*Math.sin(s))/(a+8.64),u=-.075*c+4*(n-.46);r.style.transformOrigin="50% 63.5%",r.style.transform="translate3d("+u+"%,"+(h-.65)*100+"%,0) scale(1.41,"+(e<.834?1.63:1.51)+")",r.style.setProperty("--drift",-.189*c+"%"),r.style.setProperty("--streak",l*2.3+"px")}Ia.registerPlugin(re);re.config({ignoreMobileResize:!0});var ie=r=>document.querySelector(r),xs=r=>Array.from(document.querySelectorAll(r)),ps=r=>Math.max(0,Math.min(1,r)),gs=(r,t,e)=>ps((r-t)/(e-t));function ye(r,t,e){let n=gs(r,t,e);return n*n*(3-2*n)}var cr=(r,t,e)=>r+(t-r)*e,Le=(r,t)=>{r.style.opacity=t,r.style.visibility=t<1e-4?"hidden":"visible"},Mx=ie(".stage"),Kn=ie(".story"),Qn=ie("#craft"),ms=ie("#airspace"),em=ie("#showroom"),cx=ie(".approach"),fw=ie(".atmosphere"),dw=ie(".shade"),hx=ie(".opening"),pw=ie(".story-controls"),mw=xs(".scenes>div"),gw=xs(".interiors img"),Yu=ie("#runway"),Kp=ie(".shadow"),Yl=ie("#airspace img"),Hu=ie("#showroom img"),ux=ie(".inspect"),fx=ie("#pins"),_w=ie("#a-title"),Oe,nm,On=matchMedia("(prefers-reduced-motion:reduce)"),je=innerWidth,be=Mx.offsetHeight,Fi=je/be<.834;function dx(){je=innerWidth,be=Mx.offsetHeight,Fi=je/be<.834}function xw(){if(!On.matches&&Qn.getContext("webgl2",{alpha:!0,antialias:!0}))try{Oe=rx(Qn),nm=ox(Oe)}catch(r){console.warn("Switching to pre-rendered aircraft",r),Oe=null}}var co=[0,.18,.327,.465,.757,1],px=["In flight","Flight deck","Lounge","Suite","Cruise","Arrival"];function ga(r,t=0){ur();let e=r.offsetTop+(r.offsetHeight-r.firstElementChild.offsetHeight)*t;window.scrollTo({top:e,behavior:On.matches?"instant":"smooth"})}var vw=ie(".timeline");co.forEach((r,t)=>{let e=document.createElement("button");e.setAttribute("aria-label","View "+px[t]),e.title=px[t],e.onclick=()=>t===5&&!On.matches?am():ga(Kn,r),vw.append(e)});var yw=xs(".timeline button"),zr=ie("#play"),Oi,im,Sx=ie("#replay");function ur(){Oi&&(cancelAnimationFrame(Oi.frame),im?.update(),im?.getTween()?.progress(1),Oi=null,ju(),hr<1&&_s>=.602&&scrollY<Kn.offsetHeight&&Zl(_s,!0),zr.classList.remove("on"),zr.lastElementChild.textContent="Play tour",zr.setAttribute("aria-label","Play flight tour"))}zr.onclick=()=>Oi?ur():Qu();function am(){if(ur(),On.matches){ga(Kn,1);return}Qu(.741)}Sx.onclick=am;function Qu(r){let t=Kn.offsetHeight-be,e={f:r??scrollY/t};e.f>.965&&(e.f=0),zr.classList.add("on"),zr.lastElementChild.textContent="Pause",zr.setAttribute("aria-label","Pause flight tour");let n=()=>{scrollTo({top:t*e.f,behavior:"instant"}),Zl(e.f)},i=0,s=o=>{Oi&&(i&&(e.f=Math.min(1,e.f+Math.min(126,o-i)/27e3)),i=o,n(),e.f>=1?ur():Oi.frame=requestAnimationFrame(s))};Oi={frame:requestAnimationFrame(s)},n()}for(let r of["wheel","touchstart","keydown"])window.addEventListener(r,t=>{zr.contains(t.target)||ur()},{passive:!0});document.addEventListener("click",r=>{zr.contains(r.target)||ur()},!0);ie("#scroll").onclick=()=>ga(Kn,co[1]);ie("#skip").onclick=()=>{ur(),ie("#plan").scrollIntoView()};var _s=-1,Zu=0,jl=0,Qp=0,bx=ie("#air-picture"),Wu=0,Ju=!1;function Tx(r){if(jl=0,!(!Oe||document.hidden||On.matches||Oi||_s<.953||Qn.parentElement!==ms||scrollY>Kn.offsetHeight-be*.25)){if(Ju){bx.classList.add("drift");return}if(r-Qp>=32){Zu+=Math.min(.09,(r-Qp)/1e3),Qp=r;let t=Jp(_s,je/be,Zu);$p(Yu,t,je/be),Oe(t,Math.max(.93,hr))}jl=requestAnimationFrame(Tx)}}function ju(){!jl&&!Oi&&_s>=.953&&scrollY<=Kn.offsetHeight-be*.25&&(jl=requestAnimationFrame(Tx))}document.addEventListener("visibilitychange",ju);var mx=0,pa=0,Xu=0,hr=1,tf;function lm(r){let t=performance.now(),e=t-mx;mx=t,e>80&&e<3e3?Wu++:e<45&&(Wu=Math.max(0,Wu-1)),Wu>=3&&(Ju=!0),e>1600?pa=0:e>42?pa++:pa=Math.max(0,pa-1),Xu=e<20?Xu+1:0,Xu>45&&hr<1&&(hr=Math.min(1,hr*1.18),Xu=0),pa>=3&&(hr=Math.max(.55,hr*.78),pa=0),Oe(r,hr),hr<1&&!Oi&&(tf=setTimeout(()=>{!Oi&&(!jl||Ju)&&Oe(r,1)},220))}function Zl(r,t=!1){if(r===_s&&!t)return;clearTimeout(tf),_s=r,_s<=.953?(Zu=0,bx.classList.remove("drift")):ju();let e=On.matches?co[Math.min(5,Math.floor(r*5.7))]:r,n=1-ye(e,.012,.085);Le(hx,n),hx.inert=e>.075,pw.classList.toggle("start",e<.055);let i=gs(e,0,.158),s=Math.exp(3.62*i**2.19),o=ye(e,.12,.147);Le(cx,Oe?1-o:o>=1?0:1),cx.style.transform="scale("+s+")",fw.style.transform="scale("+(1+.16*i-.11*ye(e,.681,.92))+")";let a=[[.115,.163,.225,.288],[.235,.288,.373,.438],[.385,.438,.509,.579],[.533,.579,.605,.651]],l=[];for(let u=0;u<3;u++){let[f,d,g,_]=a[u];e>f&&e<_&&l.push([u,gs(e,f,_),ye(e,f,d)])}let c=e>=.602,h=Oe&&e>.103&&e<.602&&nm(e,je,be,hr);if(gw.forEach((u,f)=>{let[d,g,_,m]=a[f],p=ye(e,f===0?.113:d,g)*(1-ye(e,f===3?_:a[f+1][1]-.007,m));if(u.style.zIndex=f+2,Le(u,Oe?0:p),p>0&&(!h||f===3)){let b=gs(e,d,m);u.style.transformOrigin=f===2?"78% 36%":f===1?"50% 44%":"50% 50%",u.style.transform="scale("+(1+b*b*(f===3?2.72:.48))+")"}}),(h||c)&&Qn.parentElement!==ms&&ms.append(Qn),Le(ms,h?ye(e,.108,.128)*(1-ye(e,.588,.602)):c?Oe?ye(e,.602,.645):1:0),c||Le(Yu,0),Le(Kp,0),h){Le(Qn,1),Le(Yl,0);let u=ye(e,.112,.148);ms.style.maskImage=u<1?"radial-gradient(ellipse "+(10+104*u)+"% "+(9+102*u)+"% at 50% "+(Fi?38:42)+"%, black 62%, transparent 100%)":"none"}else if(c){ms.style.maskImage="none";let u=Jp(e,je/be,Zu),{fade:f,pitch:d,alt:g}=u;if(Le(Yu,f),f>0&&$p(Yu,u,je/be),Le(Qn,Oe?1:0),Oe)e>.602&&e<.686&&nm.reflect(e),lm(u);else{let m="media/"+(e>.942?"land":e>.794?"wheels":"flight")+".webp";Yl.getAttribute("src")!==m&&(Yl.src=m);let p=je/be;Yl.style.transform="translateY("+-Math.min(4,g*1.35)+"%) rotate("+-d+"rad) scale("+(Fi?1.034:1)+")",Kp.style.top=50+.207*p*590/1050*100+"%",Le(Kp,.62*ye(e,.822,$n))}Le(Yl,Oe?0:1)}dw.style.opacity=1,mw.forEach((u,f)=>{let[d,g,_,m]=f===3?[.695,.74,.798,.853]:f===4?[.881,.937,1.07,1.1]:a[f],p=ye(e,d+.01,g)*(1-ye(e,_-.005,m-.022));f===4&&(Sx.disabled=p<.98),Le(u,p),u.style.transform="translateY("+(1-p)*26+"px)"}),yw.forEach((u,f)=>{let d=gs(e,co[f],co[f+1]??1.01);u.style.setProperty("--progress",(e>=co[f]?f===0||f===5?100:Math.max(20,d*100):0)+"%"),u.setAttribute("aria-current",f===co.findLastIndex(g=>g<=e)?"step":"false")}),window.Altura?.sound(e)}var Ni=ie("#aircraft"),Mw=ie(".spec-copy"),Sw=ie(".cut-copy"),wx=xs("#view-controls button");wx.forEach((r,t)=>r.onclick=()=>ga(Ni,[.195,.538,.759][t]));var gx=-1;function jp(r,t=!1){if(r===gx&&!t)return;clearTimeout(tf),gx=r;let e=On.matches?[.18,.51,.76,1][Math.min(3,Math.floor(r*3.5))]:r,n=ye(e,.038,.19),i=ye(e,.273,.492),s=ye(e,.556,.752),o=ye(e,.823,.991),a=ye(e,.35,.483)*(1-ye(e,.811,.907)),l=ye(e,.881,.976),c=ye(e,.954,.998),h=Fi?29.6:Math.max(29,33.8*je/be),u=cr(cr(h,Fi?Math.max(16,31*je/be):19.4,i),Fi?26.75:29.8,o),f=Fi?cr(cr(-.52,-1.18,i),-.12,o):cr(-.198*s,-.05,o),d=cr(cr(Fi?0:-4.22*n,1.22,i),0,o),g=cr(Fi?-1.13*i:0,1.1,o),_=cr(1.564-.57*s,.124,o),m=ie("#apron");Le(m,l),Qn.parentElement!==em&&em.append(Qn),Le(Qn,Oe?1:0);let p={el:_,bank:f,span:u-(Fi?1.16:5.4)*l,focus:d-.73*l,fy:g-.6*l,az:.31*o,lift:a,landing:l,compression:.096*l,open:c,spin:74*e,clock:27*e,fade:l,shadowOnly:!0};if(Oe)lm(p);else{let v=e>.96?"media/land.webp":e>.93?"media/flight.webp":a>.22?"media/cut.webp":"media/top.webp";Hu.getAttribute("src")!==v&&(Hu.src=v),Hu.style.transform=a>.22?"translateY("+100*g/u*Math.cos(_)*je/be+"%) rotate("+(f+.22)+"rad) scale("+22/u*Math.max(1,je/be*590/1050)+")":Fi&&e<.92?"rotate(-36deg) scale(1.36)":"none"}Le(Hu,Oe?0:1);let b=ie("#enter");Le(b,c),b.inert=c<.8;let[M,x]=Oe?.entry||[74,50];b.style.left=M+"%",b.style.top=x+"%",Le(_w,1-n),Le(Mw,n*(1-ye(e,.255,.359))),Le(Sw,ye(e,.315,.441)*(1-ye(e,.82,.926)));let A=ye(e,.463,.534)*(1-ye(e,.819,.877));Le(ux,A),Le(fx,A),fx.inert=ux.inert=A<.5,xs("#pins button").forEach((v,w)=>{let C=([-4,-1.55,1.37,4.36,6.84][w]-d)/u;v.style.left=50+100*C*Math.cos(f)+"%",v.style.top=50+100*(C*Math.sin(f)+g/u*Math.cos(_))*je/be+"%"}),wx.forEach((v,w)=>v.setAttribute("aria-pressed",w===(e<.37||e>.91?0:e<.609?1:2)))}ie("#enter").onclick=()=>{ur(),ie("figure button").click()};var ma=ie("#cabin"),rm=ie(".track"),sm=xs(".album-title button"),cm=()=>Math.max(0,rm.offsetWidth+rm.offsetLeft*2-je),Ex=0;function tm(r){Ex=r,rm.style.transform="translate3d("+-r*cm()+"px,0,0)",ie(".album-rule").style.setProperty("--pos",5+95*r+"%"),sm[0].disabled=r<.001,sm[1].disabled=r>.999}sm.forEach((r,t)=>r.onclick=()=>ga(ma,ps(Ex+(t*2-1)*je*.65/Math.max(1,cm()))));xs("figure button").forEach(r=>r.addEventListener("focus",()=>{r.matches(":focus-visible")&&ga(ma,ps((r.offsetLeft-je*.16)/cm()))}));var $u=ie("header"),_x=xs("nav a"),bw=ie("#routes"),Tw=ie("#departures");function xx(){let r=scrollY,t=[bw,Tw].some(n=>r>=n.offsetTop-48&&r<n.offsetTop+n.offsetHeight-48);$u.classList.toggle("solid",r>Kn.offsetHeight-86),$u.classList.toggle("dark",t);let e=_x.findLastIndex(n=>ie(n.hash).offsetTop<r+be*.32);_x.forEach((n,i)=>{i===e?n.setAttribute("aria-current","location"):n.removeAttribute("aria-current")})}var tc=ie(".closing"),qu=ie("#final-air"),vx=ie("#final-air img"),ww=ie(".final-sky"),Yi=0,Jl=0,yx=0,$l=0,Kl=-1,Ql=0;function Ew(r){let t=ye(r,.575,.786),e=ye(r,.5,1),n=ye(r,.015,.385),i=qu.clientHeight,s=innerHeight-ie("footer").offsetHeight-$u.offsetHeight,o=Fi?.87:Math.min(.536,Math.max(.32,(s-12)*3.23/je)),l=24.75/o*(1.09-.09*e),c=Math.max(je*o*.145+10,s*.5),h=Math.min(be*.15,Math.max(0,be*.27-c)),u=1-(1-r)**2.42,f=ye(r,.89,1)*Math.sin(Ql*.37),d=.062+.039*Math.sin(Math.PI*r)-.062*ye(r,.573,.81)-.039*Math.sin(Math.PI*r)*ye(r,.62,1),g=.099*t+.081*Math.sin(Math.PI*gs(r,.58,.706)),_=-(1-u)*(.55+.51*o),m=(1-t)*.114*be,p=Math.max(0,tc.getBoundingClientRect().bottom-$u.offsetHeight-c-je*o*.162-8),b=i/2-c-Math.min(p,m+h*(1-e));if(qu.style.transform="translate3d("+_*100+"%,"+b+"px,0)",ww.style.backgroundPosition="50% 50%,"+(50+9*r)+"% "+(55+44*r)+"%",Qn.parentElement!==qu&&qu.append(Qn),Le(Qn,Oe?1:0),Le(vx,Oe?0:1),Oe){let M={span:l,el:.046-.027*e+.008*f,az:.309-.211*e+.024*f,fy:.891,landing:n,noseGear:ye(r,.06,.413),pitch:d,compression:g,fade:t*.41,shadowOnly:!0,alt:(1-t)*3,clock:8*r+Ql,flap:.5*(1-e),spin:64*r+Ql,tyreRun:Math.max(0,u-.875)*83,noseRun:Math.max(0,u-.97)*83};r>=1?Oe(M,1):lm(M)}else vx.style.transform="scale("+o*1.12*Math.max(1,je/i*.562)+") rotate("+-d+"rad)"}function om(r){if(Jl=0,document.hidden||scrollY+innerHeight<tc.offsetTop){Yi=0,Kl=-1;return}let t=tc.offsetTop-be*.11,e=document.documentElement.scrollHeight-innerHeight,n=On.matches?1:gs(scrollY,t,e-1);if(n===0&&Yi===0&&Kl===0)return;let i=Math.min(.105,Math.max(.008,(r-yx)/1e3)),s=n-Yi;if(n===1&&Yi===1&&i<.041){Jl=requestAnimationFrame(om);return}Kl=n,yx=r;let o=Math.sign(s)*Math.min(Math.abs(s)*(1-Math.exp(-i*9)),i*(s<0?.78:.42));Yi=On.matches||Math.abs(s)<.001?n:Yi+o,Yi===1&&!On.matches?Ql+=i:Ql=0,clearTimeout(tf),Ew(Yi),!On.matches&&(n!==Yi||n===1&&!Ju)&&(Jl=requestAnimationFrame(om))}function Ku(){if(scrollY+innerHeight<tc.offsetTop){Yi=0,Kl=-1;return}Jl||(Jl=requestAnimationFrame(om))}function Ax(){ur(),cancelAnimationFrame($l),Yi=0,Kl=-1;let r=0,t=e=>{r||(r=e);let n=gs(e-r,0,4250);scrollTo({top:cr(tc.offsetTop-70,document.documentElement.scrollHeight-innerHeight,n*n*(3-2*n)),behavior:"instant"}),Ku(),$l=n<1?requestAnimationFrame(t):0};$l=requestAnimationFrame(t)}ie("#watch").onclick=()=>Qu(0);ie("#flypast").onclick=Ax;for(let r of["wheel","touchstart","keydown","pointerdown"])addEventListener(r,()=>{cancelAnimationFrame($l),$l=0},{passive:!0});document.addEventListener("visibilitychange",Ku);function Aw(){dx(),xw();for(let[i,s]of[[Kn,Zl],[Ni,jp],[ma,tm]]){let o={p:0},a=Ia.to(o,{p:1,ease:"none",onUpdate:()=>{if(!(i===Kn&&Oi)){if(i.offsetTop>scrollY+be||i.offsetTop+i.offsetHeight<scrollY){i===ma&&tm(o.p);return}s(o.p)}},scrollTrigger:{trigger:i,start:"top top",end:()=>"+="+(i.offsetHeight-be),scrub:On.matches?!0:.49,invalidateOnRefresh:!0}});i===Kn&&(im=a.scrollTrigger)}let r=!1;function t(){r=!1;let i=scrollY;xx(),ju(),Ku(),i<Kn.offsetHeight&&Qn.parentElement!==ms&&Zl(ps(i/(Kn.offsetHeight-be)),!0),i+be>=Ni.offsetTop-10&&i<Ni.offsetTop+Ni.offsetHeight&&Qn.parentElement!==em&&jp(ps((i-Ni.offsetTop)/(Ni.offsetHeight-be)),!0)}function e(){dx(),xx(),Ku(),scrollY<Kn.offsetHeight?Zl(ps(scrollY/(Kn.offsetHeight-be)),!0):scrollY+be>=Ni.offsetTop-10&&scrollY<Ni.offsetTop+Ni.offsetHeight&&jp(ps((scrollY-Ni.offsetTop)/(Ni.offsetHeight-be)),!0),tm(ps((scrollY-ma.offsetTop)/(ma.offsetHeight-be)))}addEventListener("scroll",()=>{r||(r=!0,requestAnimationFrame(t))},{passive:!0}),re.addEventListener("refresh",e),On.addEventListener("change",()=>{ur(),re.refresh()}),document.fonts.ready.then(()=>re.refresh());let n=()=>{re.refresh(),location.hash==="#arrival"?am():location.hash==="#tour"&&!On.matches?Qu(0):location.hash==="#finale"&&(On.matches?scrollTo(0,document.documentElement.scrollHeight):Ax())};document.readyState==="complete"?requestAnimationFrame(n):addEventListener("load",n,{once:!0}),e(),requestAnimationFrame(()=>{Oe&&scrollY===0&&(Le(ms,0),Oe({span:30}))}),On.matches||Ia.fromTo(".intro img",{xPercent:-9},{xPercent:9,ease:"none",scrollTrigger:{trigger:".intro",start:"top 90%",end:"bottom 20%",scrub:!0}})}Aw();})();
