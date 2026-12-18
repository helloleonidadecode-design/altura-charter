(()=>{function yr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Cm(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},xo={duration:.5,overwrite:!1,delay:0},Nf,An,Ot,Ai=1e8,Dt=1/Ai,wf=Math.PI*2,Xx=wf/4,qx=0,Rm=Math.sqrt,Yx=Math.cos,Zx=Math.sin,cn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},br=function(e){return typeof e=="number"},Sc=function(e){return typeof e>"u"},nr=function(e){return typeof e=="object"},ai=function(e){return e!==!1},Of=function(){return typeof window<"u"},pc=function(e){return Kt(e)||cn(e)},Pm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Un=Array.isArray,Ef=/(?:-?\.?\d|\.)+/gi,Bf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Cs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,xf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zf=/[+-]=-?[.\d]+/,Im=/[^,'"\[\]\s]+/gi,Jx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Wt,er,Af,kf,pi={},xc={},Dm,Lm=function(e){return(xc=vo(e,pi))&&Fn},Tc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Da=function(e,t){return!t&&console.warn(e)},Um=function(e,t){return e&&(pi[e]=t)&&xc&&(xc[e]=t)||pi},La=function(){return 0},$x={suppressEvents:!0,isStart:!0,kill:!1},mc={suppressEvents:!0,kill:!1},Kx={suppressEvents:!0},Vf={},$r=[],Cf={},Fm,si={},vf={},Mm=30,gc=[],Gf="",Hf=function(e){var t=e[0],n,i;if(nr(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=gc.length;i--&&!gc[i].targetTest(t););n=gc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Yf(e[i],n)))||e.splice(i,1);return e},Kr=function(e){return e._gsap||Hf(Ci(e))[0]._gsap},Wf=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():Sc(n)&&e.getAttribute&&e.getAttribute(t)||n},qn=function(e,t){return(e=e.split(",")).forEach(t)||e},Qt=function(e){return Math.round(e*1e5)/1e5||0},nn=function(e){return Math.round(e*1e7)/1e7||0},Rs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Qx=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},vc=function(){var e=$r.length,t=$r.slice(0),n,i;for(Cf={},$r.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Xf=function(e){return!!(e._initted||e._startAt||e.add)},Nm=function(e,t,n,i){$r.length&&!An&&vc(),e.render(t,n,i||!!(An&&t<0&&Xf(e))),$r.length&&!An&&vc()},Om=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Im).length<2?t:cn(e)?e.trim():e},Bm=function(e){return e},mi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},jx=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},vo=function(e,t){for(var n in t)e[n]=t[n];return e},bm=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=nr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},yc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ra=function(e){var t=e.parent||Wt,n=e.keyframes?jx(Un(e.keyframes)):mi;if(ai(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},ev=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},zm=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},wc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Qr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ws=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},tv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Rf=function(e,t,n,i){return e._startAt&&(An?e._startAt.revert(mc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},nv=function r(e){return!e||e._ts&&r(e.parent)},Sm=function(e){return e._repeat?yo(e._tTime,e=e.duration()+e._rDelay)*e:0},yo=function(e,t){var n=Math.floor(e=nn(e/t));return e&&n===e?n-1:n},Mc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ec=function(e){return e._end=nn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Dt)||0))},Ac=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=nn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ec(e),n._dirty||ws(n,e)),e},km=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Mc(e.rawTime(),t),(!t._dur||Na(0,t.totalDuration(),n)-t._tTime>Dt)&&t.render(n,!0)),ws(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Dt}},tr=function(e,t,n,i){return t.parent&&Qr(t),t._start=nn((br(n)?n:n||e!==Wt?Ei(e,n,t):e._time)+t._delay),t._end=nn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),zm(e,t,"_first","_last",e._sort?"_start":0),Pf(t)||(e._recent=t),i||km(e,t),e._ts<0&&Ac(e,e._tTime),e},Vm=function(e,t){return(pi.ScrollTrigger||Tc("scrollTrigger",t))&&pi.ScrollTrigger.create(t,e)},Gm=function(e,t,n,i,s){if($f(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!An&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Fm!==oi.frame)return $r.push(e),e._lazy=[s,i],1},iv=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Pf=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},rv=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&iv(e)&&!(!e._initted&&Pf(e))||(e._ts<0||e._dp._ts<0)&&!Pf(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=Na(0,e._tDur,t),u=yo(l,a),e._yoyo&&u&1&&(o=1-o),u!==yo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||An||i||e._zTime===Dt||!t&&e._zTime){if(!e._initted&&Gm(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?Dt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Rf(e,t,n,!0),e._onUpdate&&!n&&di(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&di(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Qr(e,1),!n&&!An&&(di(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},sv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Mo=function(e,t,n,i){var s=e._repeat,o=nn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:nn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Ac(e,e._tTime=e._tDur*a),e.parent&&Ec(e),n||ws(e.parent,e),e},Tm=function(e){return e instanceof En?ws(e):Mo(e,e._dur)},ov={_start:0,endTime:La,totalDuration:La},Ei=function r(e,t,n){var i=e.labels,s=e._recent||ov,o=e.duration()>=Ai?s.endTime(!1):e._dur,a,l,c;return cn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Un(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Pa=function(e,t,n){var i=br(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ai(l.vars.inherit)&&l.parent;o.immediateRender=ai(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new tn(t[0],o,t[s+1])},jr=function(e,t){return e||e===0?t(e):t},Na=function(e,t,n){return n<e?e:n>t?t:n},Cn=function(e,t){return!cn(e)||!(t=Jx.exec(e))?"":t[1]},av=function(e,t,n){return jr(n,function(i){return Na(e,t,i)})},If=[].slice,Hm=function(e,t){return e&&nr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&nr(e[0]))&&!e.nodeType&&e!==er},lv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return cn(i)&&!t||Hm(i,1)?(s=n).push.apply(s,Ci(i)):n.push(i)})||n},Ci=function(e,t,n){return Ot&&!t&&Ot.selector?Ot.selector(e):cn(e)&&!n&&(Af||!bo())?If.call((t||kf).querySelectorAll(e),0):Un(e)?lv(e,n):Hm(e)?If.call(e,0):e?[e]:[]},Df=function(e){return e=Ci(e)[0]||Da("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ci(t,n.querySelectorAll?n:n===e?Da("Invalid scope")||kf.createElement("div"):e)}},Wm=function(e){return e.sort(function(){return .5-Math.random()})},Xm=function(e){if(Kt(e))return e;var t=nr(e)?e:{each:e},n=Es(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,f=i;return cn(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(d,h,g){var _=(g||t).length,p=o[_],m,b,v,x,w,T,S,P,M;if(!p){if(M=t.grid==="auto"?0:(t.grid||[1,Ai])[1],!M){for(S=-Ai;S<(S=g[M++].getBoundingClientRect().left)&&M<_;);M<_&&M--}for(p=o[_]=[],m=l?Math.min(M,_)*u-.5:i%M,b=M===Ai?0:l?_*f/M-.5:i/M|0,S=0,P=Ai,T=0;T<_;T++)v=T%M-m,x=b-(T/M|0),p[T]=w=c?Math.abs(c==="y"?x:v):Rm(v*v+x*x),w>S&&(S=w),w<P&&(P=w);i==="random"&&Wm(p),p.max=S-P,p.min=P,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(M>_?_-1:c?c==="y"?_/M:M:Math.max(M,_/M))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Cn(t.amount||t.each)||0,n=n&&_<0?e0(n):n}return _=(p[d]-p.min)/p.max||0,nn(p.b+(n?n(_):_)*p.v)+p.u}},Lf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=nn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(br(n)?0:Cn(n))}},qm=function(e,t){var n=Un(e),i,s;return!n&&nr(e)&&(i=n=e.radius||Ai,e.values?(e=Ci(e.values),(s=!br(e[0]))&&(i*=i)):e=Lf(e.increment)),jr(t,n?Kt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ai,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!i||c<=i?e[u]:o,s||u===o||br(o)?u:u+Cn(o)}:Lf(e))},Ym=function(e,t,n,i){return jr(Un(e)?!t:n===!0?!!(n=0):!i,function(){return Un(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},cv=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},uv=function(e,t){return function(n){return e(parseFloat(n))+(t||Cn(n))}},hv=function(e,t,n){return Jm(e,t,0,1,n)},Zm=function(e,t,n){return jr(n,function(i){return e[~~t(i)]})},fv=function r(e,t,n){var i=t-e;return Un(e)?Zm(e,r(0,e.length),t):jr(n,function(s){return(i+(s-e)%i)%i+e})},dv=function r(e,t,n){var i=t-e,s=i*2;return Un(e)?Zm(e,r(0,e.length-1),t):jr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},So=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?Im:Ef),n+=e.substr(t,i-t)+Ym(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},Jm=function(e,t,n,i,s){var o=t-e,a=i-n;return jr(s,function(l){return n+((l-e)/o*a||0)})},pv=function r(e,t,n,i){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=cn(e),a={},l,c,u,f,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Un(e)&&!Un(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(r(e[c-1],e[c]));f--,s=function(g){g*=f;var _=Math.min(d,~~g);return u[_](g-_)},n=t}else i||(e=vo(Un(e)?[]:{},e));if(!u){for(l in t)Zf.call(a,e,l,"get",t[l]);s=function(g){return jf(g,a)||(o?e.p:e)}}}return jr(n,s)},wm=function(e,t,n){var i=e.labels,s=Ai,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},di=function(e,t,n){var i=e.vars,s=i[t],o=Ot,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&$r.length&&vc(),a&&(Ot=a),u=l?s.apply(c,l):s.call(c),Ot=o,u},Aa=function(e){return Qr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!An),e.progress()<1&&di(e,"onInterrupt"),e},_o,$m=[],Km=function(e){if(e)if(e=!e.name&&e.default||e,Of()||e.headless){var t=e.name,n=Kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:La,render:jf,add:Zf,kill:Pv,modifier:Rv,rawVars:0},o={targetTest:0,get:0,getSetter:Cc,aliases:{},register:0};if(bo(),e!==i){if(si[t])return;mi(i,mi(yc(e,s),o)),vo(i.prototype,vo(s,yc(e,o))),si[i.prop=t]=i,e.targetTest&&(gc.push(i),Vf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Um(t,i),e.register&&e.register(Fn,i,Yn)}else $m.push(e)},It=255,Ca={aqua:[0,It,It],lime:[0,It,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,It],navy:[0,0,128],white:[It,It,It],olive:[128,128,0],yellow:[It,It,0],orange:[It,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[It,0,0],pink:[It,192,203],cyan:[0,It,It],transparent:[It,It,It,0]},yf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*It+.5|0},Qm=function(e,t,n){var i=e?br(e)?[e>>16,e>>8&It,e&It]:0:Ca.black,s,o,a,l,c,u,f,d,h,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ca[e])i=Ca[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&It,i&It,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&It,e&It]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Ef),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=yf(l+1/3,s,o),i[1]=yf(l,s,o),i[2]=yf(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Bf),n&&i.length<4&&(i[3]=1),i}else i=e.match(Ef)||Ca.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/It,o=i[1]/It,a=i[2]/It,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},jm=function(e){var t=[],n=[],i=-1;return e.split(Mr).forEach(function(s){var o=s.match(Cs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Em=function(e,t,n){var i="",s=(e+i).match(Mr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=Qm(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=jm(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Mr,"1").split(Cs),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Mr),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},Mr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ca)r+="|"+e+"\\b";return new RegExp(r+")","gi")}(),mv=/hsl[a]?\(/,qf=function(e){var t=e.join(" "),n;if(Mr.lastIndex=0,Mr.test(t))return n=mv.test(t),e[1]=Em(e[1],n),e[0]=Em(e[0],n,jm(e[1])),!0},Ua,oi=function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,g=function _(p){var m=r()-i,b=p===!0,v,x,w,T;if((m>e||m<0)&&(n+=m-t),i+=m,w=i-n,v=w-o,(v>0||b)&&(T=++f.frame,d=w-f.time*1e3,f.time=w=w/1e3,o+=v+(v>=s?4:s-v),x=1),b||(l=c(_)),x)for(h=0;h<a.length;h++)a[h](w,d,T,p)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Dm&&(!Af&&Of()&&(er=Af=window,kf=er.document||{},pi.gsap=Fn,(er.gsapVersions||(er.gsapVersions=[])).push(Fn.version),Lm(xc||er.GreenSockGlobals||!er.gsap&&er||{}),$m.forEach(Km)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},Ua=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ua=0,c=La},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,m,b){var v=m?function(x,w,T,S){p(x,w,T,S),f.remove(v)}:p;return f.remove(p),a[b?"unshift":"push"](v),bo(),v},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&h>=m&&h--},_listeners:a},f}(),bo=function(){return!Ua&&oi.wake()},vt={},gv=/^[\d.\-M][\d.\-,\s]/,_v=/["']/g,xv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(_v,"").trim():+c,i=l.substr(a+1).trim();return t},vv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},yv=function(e){var t=(e+"").split("("),n=vt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[xv(t[1])]:vv(e).split(",").map(Om)):vt._CE&&gv.test(e)?vt._CE("",e):n},e0=function(e){return function(t){return 1-e(1-t)}},t0=function r(e,t){for(var n=e._first,i;n;)n instanceof En?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Es=function(e,t){return e&&(Kt(e)?e:vt[e]||yv(e))||t},Ps=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return qn(e,function(a){vt[a]=pi[a]=s,vt[o=a.toLowerCase()]=n;for(var l in s)vt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=vt[a+"."+l]=s[l]}),s},n0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Mf=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/wf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Zx((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:n0(a);return s=wf/s,l.config=function(c,u){return r(e,c,u)},l},bf=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:n0(n);return i.config=function(s){return r(e,s)},i};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ps(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});vt.Linear.easeNone=vt.none=vt.Linear.easeIn;Ps("Elastic",Mf("in"),Mf("out"),Mf());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ps("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ps("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ps("Circ",function(r){return-(Rm(1-r*r)-1)});Ps("Sine",function(r){return r===1?1:-Yx(r*Xx)+1});Ps("Back",bf("in"),bf("out"),bf());vt.SteppedEase=vt.steps=pi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Dt;return function(a){return((i*Na(0,o,a)|0)+s)*n}}};xo.ease=vt["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Gf+=r+","+r+"Params,"});var Yf=function(e,t){this.id=qx++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Wf,this.set=t?t.getSetter:Cc},Fa=function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Mo(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),Ua||oi.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Mo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(bo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Ac(this,n),!s._dp||s.parent||km(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&tr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Dt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Nm(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Sm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Sm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?yo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Dt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Mc(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Dt?0:this._rts,this.totalTime(Na(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),Ec(this),tv(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(bo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Dt&&(this._tTime-=Dt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&tr(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ai(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Mc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Kx);var i=An;return An=n,Xf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),An=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Tm(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Tm(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ei(this,n),ai(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ai(i)),this._dur||(this._zTime=-Dt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Dt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Dt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Dt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=Kt(n)?n:Bm,a=function(){var c=i.then;i.then=null,Kt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){Aa(this)},r}();mi(Fa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Dt,_prom:0,_ps:!1,_rts:1});var En=function(r){Cm(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ai(n.sortChildren),Wt&&tr(n.parent||Wt,yr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Vm(yr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Pa(0,arguments,this),this},t.from=function(i,s,o){return Pa(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Pa(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Ra(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new tn(i,s,Ei(this,o),1),this},t.call=function(i,s,o){return tr(this,tn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new tn(i,o,Ei(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Ra(o).immediateRender=ai(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,f){return a.startAt=o,Ra(a).immediateRender=ai(a.immediateRender),this.staggerTo(i,s,a,l,c,u,f)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:nn(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,h,g,_,p,m,b,v,x,w,T,S;if(this!==Wt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,v=this._ts,m=!v,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(d=nn(u%p),u===l?(_=this._repeat,d=c):(w=nn(u/p),_=~~w,_&&_===w&&(d=c,_--),d>c&&(d=c)),w=yo(this._tTime,p),!a&&this._tTime&&w!==_&&this._tTime-w*p-this._dur<=0&&(w=_),T&&_&1&&(d=c-d,S=1),_!==w&&!this._lock){var P=T&&w&1,M=P===(T&&_&1);if(_<w&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(S?0:nn(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&di(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;t0(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=sv(this,nn(a),nn(d)),b&&(u-=d-(d=b._start))),this._tTime=u,this._time=d,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!s&&!w&&(di(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||d>=h._start)&&h._ts&&b!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=-Dt);break}}h=g}else{h=this._last;for(var y=i<0?i:d;h;){if(g=h._prev,(h._act||y<=h._end)&&h._ts&&b!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(y-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(y-h._start)*h._ts,s,o||An&&Xf(h)),d!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=y?-Dt:Dt);break}}h=g}}if(b&&!s&&(this.pause(),b.render(d>=a?0:-Dt)._zTime=d>=a?1:-1,this._ts))return this._start=x,Ec(this),this.render(i,s,o);this._onUpdate&&!s&&di(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Qr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(di(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(br(s)||(s=Ei(this,s,i)),!(i instanceof Fa)){if(Un(i))return i.forEach(function(a){return o.add(a,s)}),this;if(cn(i))return this.addLabel(i,s);if(Kt(i))i=tn.delayedCall(0,i);else return this}return this!==i?tr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ai);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof tn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return cn(i)?this.removeLabel(i):Kt(i)?this.killTweensOf(i):(i.parent===this&&wc(this,i),i===this._recent&&(this._recent=this._last),ws(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nn(oi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ei(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=tn.delayedCall(0,s||La,o);return a.data="isPause",this._hasPause=1,tr(this,a,Ei(this,i))},t.removePause=function(i){var s=this._first;for(i=Ei(this,i);s;)s._start===i&&s.data==="isPause"&&Qr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Jr!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Ci(i),l=this._first,c=br(s),u;l;)l instanceof tn?Qx(l._targets,a)&&(c?(!Jr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Ei(o,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,g=tn.to(o,mi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Dt,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&Mo(g,p,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,f||[])}},s));return d?g.render(0):g},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,mi({startAt:{time:Ei(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),wm(this,Ei(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),wm(this,Ei(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Dt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ws(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ws(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ai,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,tr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Mo(o,o===Wt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Wt._ts&&(Nm(Wt,Mc(i,Wt)),Fm=oi.frame),oi.frame>=Mm){Mm+=li.autoSleep||120;var s=Wt._first;if((!s||!s._ts)&&li.autoSleep&&oi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||oi.sleep()}}},e}(Fa);mi(En.prototype,{_lock:0,_hasPause:0,_forcing:0});var Mv=function(e,t,n,i,s,o,a){var l=new Yn(this._pt,e,t,0,1,Qf,null,s),c=0,u=0,f,d,h,g,_,p,m,b;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=So(i)),o&&(b=[n,i],o(b,e,t),n=b[0],i=b[1]),d=n.match(xf)||[];f=xf.exec(i);)g=f[0],_=i.substring(c,f.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),g!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?Rs(p,g)-p:parseFloat(g)-p,m:h&&h<4?Math.round:0},c=xf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(zf.test(i)||m)&&(l.e=0),this._pt=l,l},Zf=function(e,t,n,i,s,o,a,l,c,u){Kt(i)&&(i=i(s||0,e,o));var f=e[t],d=n!=="get"?n:Kt(f)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Kt(f)?c?Ev:s0:Kf,g;if(cn(i)&&(~i.indexOf("random(")&&(i=So(i)),i.charAt(1)==="="&&(g=Rs(d,i)+(Cn(d)||0),(g||g===0)&&(i=g))),!u||d!==i||Uf)return!isNaN(d*i)&&i!==""?(g=new Yn(this._pt,e,t,+d||0,i-(d||0),typeof f=="boolean"?Cv:o0,0,h),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!f&&!(t in e)&&Tc(t,i),Mv.call(this,e,t,d,i,h,l||li.stringFilter,c))},bv=function(e,t,n,i,s){if(Kt(e)&&(e=Ia(e,s,t,n,i)),!nr(e)||e.style&&e.nodeType||Un(e)||Pm(e))return cn(e)?Ia(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Ia(e[a],s,t,n,i);return o},Jf=function(e,t,n,i,s,o){var a,l,c,u;if(si[e]&&(a=new si[e]).init(s,a.rawVars?t[e]:bv(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Yn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==_o))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Jr,Uf,$f=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,d=i.keyframes,h=i.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,b=m&&m.data==="nested"?m.vars.targets:p,v=e._overwrite==="auto"&&!Nf,x=e.timeline,w,T,S,P,M,y,F,N,V,q,z,Y,C;if(x&&(!d||!s)&&(s="none"),e._ease=Es(s,xo.ease),e._yEase=f?e0(Es(f===!0?s:f,xo.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(N=p[0]?Kr(p[0]).harness:0,Y=N&&i[N.prop],w=yc(i,Vf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&g?mc:$x),_._lazy=0),o){if(Qr(e._startAt=tn.set(p,mi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&ai(l),startAt:null,delay:0,onUpdate:c&&function(){return di(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An||!a&&!h)&&e._startAt.revert(mc),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),S=mi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ai(l),immediateRender:a,stagger:0,parent:m},w),Y&&(S[N.prop]=Y),Qr(e._startAt=tn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An?e._startAt.revert(mc):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Dt,Dt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&ai(l)||l&&!g,T=0;T<p.length;T++){if(M=p[T],F=M._gsap||Hf(p)[T]._gsap,e._ptLookup[T]=q={},Cf[F.id]&&$r.length&&vc(),z=b===p?T:b.indexOf(M),N&&(V=new N).init(M,Y||w,e,z,b)!==!1&&(e._pt=P=new Yn(e._pt,M,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(R){q[R]=P}),V.priority&&(y=1)),!N||Y)for(S in w)si[S]&&(V=Jf(S,w,e,z,M,b))?V.priority&&(y=1):q[S]=P=Zf.call(e,M,S,"get",w[S],z,b,0,i.stringFilter);e._op&&e._op[T]&&e.kill(M,e._op[T]),v&&e._pt&&(Jr=e,Wt.killTweensOf(M,q,e.globalTime(t)),C=!e.parent,Jr=0),e._pt&&l&&(Cf[F.id]=1)}y&&ed(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!C,d&&t<=0&&x.render(Ai,!0,!0)},Sv=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Uf=1,e.vars[t]="+=0",$f(e,a),Uf=0,l?Da(t+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Qt(n)+Cn(f.e)),f.b&&(f.b=u.s+Cn(f.b))},Tv=function(e,t){var n=e[0]?Kr(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=vo({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},wv=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Un(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ia=function(e,t,n,i,s){return Kt(e)?e.call(t,n,i,s):cn(e)&&~e.indexOf("random(")?So(e):e},i0=Gf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",r0={};qn(i0+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return r0[r]=1});var tn=function(r){Cm(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Ra(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,b=i.parent||Wt,v=(Un(n)||Pm(n)?br(n[0]):"length"in i)?[n]:Ci(n),x,w,T,S,P,M,y,F;if(a._targets=v.length?Hf(v):Da("GSAP target "+n+" not found. https://gsap.com",!li.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,g||d||pc(c)||pc(u)){if(i=a.vars,x=a.timeline=new En({data:"nested",defaults:_||{},targets:b&&b.data==="nested"?b.vars.targets:v}),x.kill(),x.parent=x._dp=yr(a),x._start=0,d||pc(c)||pc(u)){if(S=v.length,y=d&&Xm(d),nr(d))for(P in d)~i0.indexOf(P)&&(F||(F={}),F[P]=d[P]);for(w=0;w<S;w++)T=yc(i,r0),T.stagger=0,m&&(T.yoyoEase=m),F&&vo(T,F),M=v[w],T.duration=+Ia(c,yr(a),w,M,v),T.delay=(+Ia(u,yr(a),w,M,v)||0)-a._delay,!d&&S===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),x.to(M,T,y?y(w,M,v):0),x._ease=vt.none;x.duration()?c=u=0:a.timeline=0}else if(g){Ra(mi(x.vars.defaults,{ease:"none"})),x._ease=Es(g.ease||i.ease||"none");var N=0,V,q,z;if(Un(g))g.forEach(function(Y){return x.to(v,Y,">")}),x.duration();else{T={};for(P in g)P==="ease"||P==="easeEach"||wv(P,g[P],T,g.easeEach);for(P in T)for(V=T[P].sort(function(Y,C){return Y.t-C.t}),N=0,w=0;w<V.length;w++)q=V[w],z={ease:q.e,duration:(q.t-(w?V[w-1].t:0))/100*c},z[P]=q.v,x.to(v,z,N),N+=z.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return h===!0&&!Nf&&(Jr=yr(a),Wt.killTweensOf(v),Jr=0),tr(b,yr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!g&&a._start===nn(b._time)&&ai(f)&&nv(yr(a))&&b.data!=="nested")&&(a._tTime=-Dt,a.render(Math.max(0,-u)||0)),p&&Vm(yr(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-Dt&&!u?l:i<Dt?0:i,d,h,g,_,p,m,b,v,x;if(!c)rv(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(d=nn(f%_),f===l?(g=this._repeat,d=c):(p=nn(f/_),g=~~p,g&&g===p?(d=c,g--):d>c&&(d=c)),m=this._yoyo&&g&1,m&&(x=this._yEase,d=c-d),p=yo(this._tTime,_),d===a&&!o&&this._initted&&g===p)return this._tTime=f,this;g!==p&&(v&&this._yEase&&t0(v,m),this.vars.repeatRefresh&&!m&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(nn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Gm(this,u?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=b=(x||this._ease)(d/c),this._from&&(this.ratio=b=1-b),!a&&f&&!s&&!p&&(di(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(b,h.d),h=h._next;v&&v.render(i<0?i:v._dur*v._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Rf(this,i,s,o),di(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&di(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Rf(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Qr(this,1),!s&&!(u&&!a)&&(f||a||m)&&(di(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Ua||oi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||$f(this,c),u=this._ease(c/this._dur),Sv(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Ac(this,0),this.parent||zm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Aa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Jr&&Jr.vars.overwrite!==!0)._first||Aa(this),this.parent&&o!==this.timeline.totalDuration()&&Mo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ci(i):a,c=this._ptLookup,u=this._pt,f,d,h,g,_,p,m;if((!s||s==="all")&&ev(a,l))return s==="all"&&(this._pt=0),Aa(this);for(f=this._op=this._op||[],s!=="all"&&(cn(s)&&(_={},qn(s,function(b){return _[b]=1}),s=_),s=Tv(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],s==="all"?(f[m]=s,g=d,h={}):(h=f[m]=f[m]||{},g=s);for(_ in g)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&wc(this,p,"_pt"),delete d[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Aa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Pa(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Pa(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Wt.killTweensOf(i,s,o)},e}(Fa);mi(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(r){tn[r]=function(){var e=new En,t=If.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Kf=function(e,t,n){return e[t]=n},s0=function(e,t,n){return e[t](n)},Ev=function(e,t,n,i){return e[t](i.fp,n)},Av=function(e,t,n){return e.setAttribute(t,n)},Cc=function(e,t){return Kt(e[t])?s0:Sc(e[t])&&e.setAttribute?Av:Kf},o0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Cv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Qf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},jf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Rv=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},Pv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?wc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Iv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},ed=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Yn=function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||o0,this.d=l||this,this.set=c||Kf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Iv,this.m=n,this.mt=s,this.tween=i},r}();qn(Gf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Vf[r]=1});pi.TweenMax=pi.TweenLite=tn;pi.TimelineLite=pi.TimelineMax=En;Wt=new En({sortChildren:!1,defaults:xo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});li.stringFilter=qf;var As=[],_c={},Dv=[],Am=0,Lv=0,Sf=function(e){return(_c[e]||Dv).map(function(t){return t()})},Ff=function(){var e=Date.now(),t=[];e-Am>2&&(Sf("matchMediaInit"),As.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=er.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Sf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Am=e,Sf("matchMedia"))},a0=function(){function r(t,n){this.selector=n&&Df(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Lv++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Kt(n)&&(s=i,i=n,n=Kt);var o=this,a=function(){var c=Ot,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Df(s)),Ot=o,f=i.apply(o,arguments),Kt(f)&&o._r.push(f),Ot=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Kt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ot;Ot=null,n(this),Ot=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof En?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof tn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=As.length;o--;)As[o].id===this.id&&As.splice(o,1)},e.revert=function(n){this.kill(n||{})},r}(),Uv=function(){function r(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){nr(n)||(n={matches:n});var o=new a0(0,s||this.scope),a=o.conditions={},l,c,u;Ot&&!o.selector&&(o.selector=Ot.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=er.matchMedia(n[c]),l&&(As.indexOf(o)<0&&As.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ff):l.addEventListener("change",Ff)));return u&&i(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),bc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Km(i)})},timeline:function(e){return new En(e)},getTweensOf:function(e,t){return Wt.getTweensOf(e,t)},getProperty:function(e,t,n,i){cn(e)&&(e=Ci(e)[0]);var s=Kr(e||{}).get,o=n?Bm:Om;return n==="native"&&(n=""),e&&(t?o((si[t]&&si[t].get||s)(e,t,n,i)):function(a,l,c){return o((si[a]&&si[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ci(e),e.length>1){var i=e.map(function(u){return Fn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}e=e[0]||{};var o=si[t],a=Kr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;_o._pt=0,f.init(e,n?u+n:u,_o,0,[e]),f.render(1,f),_o._pt&&jf(1,_o)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Fn.to(e,mi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Wt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Es(e.ease,xo.ease)),bm(xo,e||{})},config:function(e){return bm(li,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!si[a]&&!pi[a]&&Da(t+" effect requires "+a+" plugin.")}),vf[t]=function(a,l,c){return n(Ci(a),mi(l||{},s),c)},o&&(En.prototype[t]=function(a,l,c){return this.add(vf[t](a,nr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){vt[e]=Es(t)},parseEase:function(e,t){return arguments.length?Es(e,t):vt},getById:function(e){return Wt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new En(e),i,s;for(n.smoothChildTiming=ai(e.smoothChildTiming),Wt.remove(n),n._dp=0,n._time=n._tTime=Wt._time,i=Wt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&tr(n,i,i._start-i._delay),i=s;return tr(Wt,n,0),n},context:function(e,t){return e?new a0(e,t):Ot},matchMedia:function(e){return new Uv(e)},matchMediaRefresh:function(){return As.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ff()},addEventListener:function(e,t){var n=_c[e]||(_c[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=_c[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:fv,wrapYoyo:dv,distribute:Xm,random:Ym,snap:qm,normalize:hv,getUnit:Cn,clamp:av,splitColor:Qm,toArray:Ci,selector:Df,mapRange:Jm,pipe:cv,unitize:uv,interpolate:pv,shuffle:Wm},install:Lm,effects:vf,ticker:oi,updateRoot:En.updateRoot,plugins:si,globalTimeline:Wt,core:{PropTween:Yn,globals:Um,Tween:tn,Timeline:En,Animation:Fa,getCache:Kr,_removeLinkedListItem:wc,reverting:function(){return An},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return Nf=e}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return bc[r]=tn[r]});oi.add(En.updateRoot);_o=bc.to({},{duration:0});var Fv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Nv=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Fv(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Tf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(cn(s)&&(l={},qn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Nv(a,s)}}}},Fn=bc.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)An?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Tf("roundProps",Lf),Tf("modifiers"),Tf("snap",qm))||bc;tn.version=En.version=Fn.version="3.13.0";Dm=1;Of()&&bo();var Ov=vt.Power0,Bv=vt.Power1,zv=vt.Power2,kv=vt.Power3,Vv=vt.Power4,Gv=vt.Linear,Hv=vt.Quad,Wv=vt.Cubic,Xv=vt.Quart,qv=vt.Quint,Yv=vt.Strong,Zv=vt.Elastic,Jv=vt.Back,$v=vt.SteppedEase,Kv=vt.Bounce,Qv=vt.Sine,jv=vt.Expo,e1=vt.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var l0,es,wo,od,Us,t1,c0,ad,n1=function(){return typeof window<"u"},Tr={},Ls=180/Math.PI,Eo=Math.PI/180,To=Math.atan2,u0=1e8,ld=/([A-Z])/g,i1=/(left|right|width|margin|padding|x)/i,r1=/[\s,\(]\S/,ir={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},s1=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},o1=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},a1=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},x0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},v0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},l1=function(e,t,n){return e.style[t]=n},c1=function(e,t,n){return e.style.setProperty(t,n)},u1=function(e,t,n){return e._gsap[t]=n},h1=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},f1=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},d1=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Xt="transform",ci=Xt+"Origin",p1=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Tr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ir[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Sr(i,a)}):this.tfm[e]=o.x?o[e]:Sr(i,e),e===ci&&(this.tfm.zOrigin=o.zOrigin);else return ir.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Xt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ci,t,"")),e=Xt}(s||t)&&this.props.push(e,t,s[e])},y0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},m1=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ld,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=ad(),(!s||!s.isStart)&&!n[Xt]&&(y0(n),i.zOrigin&&n[ci]&&(n[ci]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},M0=function(e,t){var n={target:e,props:[],revert:m1,save:p1};return e._gsap||Fn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},b0,id=function(e,t){var n=es.createElementNS?es.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):es.createElement(e);return n&&n.style?n:es.createElement(e)},Ri=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ld,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Ao(t)||t,1)||""},h0="O,Moz,ms,Ms,Webkit".split(","),Ao=function(e,t,n){var i=t||Us,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(h0[o]+e in s););return o<0?null:(o===3?"ms":o>=0?h0[o]:"")+e},rd=function(){n1()&&window.document&&(l0=window,es=l0.document,wo=es.documentElement,Us=id("div")||{style:{}},t1=id("div"),Xt=Ao(Xt),ci=Xt+"Origin",Us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",b0=!!Ao("perspective"),ad=Fn.core.reverting,od=1)},f0=function(e){var t=e.ownerSVGElement,n=id("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),wo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),wo.removeChild(n),s},d0=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},S0=function(e){var t,n;try{t=e.getBBox()}catch{t=f0(e),n=1}return t&&(t.width||t.height)||n||(t=f0(e)),t&&!t.width&&!t.x&&!t.y?{x:+d0(e,["x","cx","x1"])||0,y:+d0(e,["y","cy","y1"])||0,width:0,height:0}:t},T0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&S0(e))},Fs=function(e,t){if(t){var n=e.style,i;t in Tr&&t!==ci&&(t=Xt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ld,"-$1").toLowerCase())):n.removeAttribute(t)}},ts=function(e,t,n,i,s,o){var a=new Yn(e._pt,t,n,0,1,o?v0:x0);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},p0={deg:1,rad:1,turn:1},g1={grid:1,flex:1},ns=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Us.style,l=i1.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",h=i==="%",g,_,p,m;if(i===o||!s||p0[i]||p0[o])return s;if(o!=="px"&&!d&&(s=r(e,t,n,"px")),m=e.getCTM&&T0(e),(h||o==="%")&&(Tr[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],Qt(h?s/g*f:s/100*g);if(a[l?"width":"height"]=f+(d?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===es||!_.appendChild)&&(_=es.body),p=_._gsap,p&&h&&p.width&&l&&p.time===oi.time&&!p.uncache)return Qt(s/p.width*f);if(h&&(t==="height"||t==="width")){var b=e.style[t];e.style[t]=f+i,g=e[u],b?e.style[t]=b:Fs(e,t)}else(h||o==="%")&&!g1[Ri(_,"display")]&&(a.position=Ri(e,"position")),_===e&&(a.position="static"),_.appendChild(Us),g=Us[u],_.removeChild(Us),a.position="absolute";return l&&h&&(p=Kr(_),p.time=oi.time,p.width=_[u]),Qt(d?g*s/f:g&&s?f/g*s:0)},Sr=function(e,t,n,i){var s;return od||rd(),t in ir&&t!=="transform"&&(t=ir[t],~t.indexOf(",")&&(t=t.split(",")[0])),Tr[t]&&t!=="transform"?(s=za(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Pc(Ri(e,ci))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Rc[t]&&Rc[t](e,t,n)||Ri(e,t)||Wf(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ns(e,t,s,n)+n:s},_1=function(e,t,n,i){if(!n||n==="none"){var s=Ao(t,e,1),o=s&&Ri(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Ri(e,"borderTopColor"))}var a=new Yn(this._pt,e.style,t,0,1,Qf),l=0,c=0,u,f,d,h,g,_,p,m,b,v,x,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ri(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Ri(e,t)||i,_?e.style[t]=_:Fs(e,t)),u=[n,i],qf(u),n=u[0],i=u[1],d=n.match(Cs)||[],w=i.match(Cs)||[],w.length){for(;f=Cs.exec(i);)p=f[0],b=i.substring(l,f.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),p!==(_=d[c++]||"")&&(h=parseFloat(_)||0,x=_.substr((h+"").length),p.charAt(1)==="="&&(p=Rs(h,p)+x),m=parseFloat(p),v=p.substr((m+"").length),l=Cs.lastIndex-v.length,v||(v=v||li.units[t]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(h=ns(e,t,_,v)||0),a._pt={_next:a._pt,p:b||c===1?b:",",s:h,c:m-h,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?v0:x0;return zf.test(i)&&(a.e=0),this._pt=a,a},m0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},x1=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=m0[n]||n,t[1]=m0[i]||i,t.join(" ")},v1=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Tr[a]&&(l=1,a=a==="transformOrigin"?ci:Xt),Fs(n,a);l&&(Fs(n,Xt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",za(n,1),o.uncache=1,y0(i)))}},Rc={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Yn(e._pt,t,n,0,0,v1);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Ba=[1,0,0,1,0,0],w0={},E0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},g0=function(e){var t=Ri(e,Xt);return E0(t)?Ba:t.substr(7).match(Bf).map(Qt)},cd=function(e,t){var n=e._gsap||Kr(e),i=e.style,s=g0(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ba:s):(s===Ba&&!e.offsetParent&&e!==wo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,wo.appendChild(e)),s=g0(e),l?i.display=l:Fs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):wo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},sd=function(e,t,n,i,s,o){var a=e._gsap,l=s||cd(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],g=l[1],_=l[2],p=l[3],m=l[4],b=l[5],v=t.split(" "),x=parseFloat(v[0])||0,w=parseFloat(v[1])||0,T,S,P,M;n?l!==Ba&&(S=h*p-g*_)&&(P=x*(p/S)+w*(-_/S)+(_*b-p*m)/S,M=x*(-g/S)+w*(h/S)-(h*b-g*m)/S,x=P,w=M):(T=S0(e),x=T.x+(~v[0].indexOf("%")?x/100*T.width:x),w=T.y+(~(v[1]||v[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&a.smooth?(m=x-c,b=w-u,a.xOffset=f+(m*h+b*_)-m,a.yOffset=d+(m*g+b*p)-b):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=w,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ci]="0px 0px",o&&(ts(o,a,"xOrigin",c,x),ts(o,a,"yOrigin",u,w),ts(o,a,"xOffset",f,a.xOffset),ts(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+w)},za=function(e,t){var n=e._gsap||new Yf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Ri(e,ci)||"0",u,f,d,h,g,_,p,m,b,v,x,w,T,S,P,M,y,F,N,V,q,z,Y,C,R,k,D,$,ce,he,O,ee;return u=f=d=_=p=m=b=v=x=0,h=g=1,n.svg=!!(e.getCTM&&T0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Xt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Xt]!=="none"?l[Xt]:"")),i.scale=i.rotate=i.translate="none"),S=cd(e,n.svg),n.svg&&(n.uncache?(R=e.getBBox(),c=n.xOrigin-R.x+"px "+(n.yOrigin-R.y)+"px",C=""):C=!t&&e.getAttribute("data-svg-origin"),sd(e,C||c,!!C||n.originIsAbsolute,n.smooth!==!1,S)),w=n.xOrigin||0,T=n.yOrigin||0,S!==Ba&&(F=S[0],N=S[1],V=S[2],q=S[3],u=z=S[4],f=Y=S[5],S.length===6?(h=Math.sqrt(F*F+N*N),g=Math.sqrt(q*q+V*V),_=F||N?To(N,F)*Ls:0,b=V||q?To(V,q)*Ls+_:0,b&&(g*=Math.abs(Math.cos(b*Eo))),n.svg&&(u-=w-(w*F+T*V),f-=T-(w*N+T*q))):(ee=S[6],he=S[7],D=S[8],$=S[9],ce=S[10],O=S[11],u=S[12],f=S[13],d=S[14],P=To(ee,ce),p=P*Ls,P&&(M=Math.cos(-P),y=Math.sin(-P),C=z*M+D*y,R=Y*M+$*y,k=ee*M+ce*y,D=z*-y+D*M,$=Y*-y+$*M,ce=ee*-y+ce*M,O=he*-y+O*M,z=C,Y=R,ee=k),P=To(-V,ce),m=P*Ls,P&&(M=Math.cos(-P),y=Math.sin(-P),C=F*M-D*y,R=N*M-$*y,k=V*M-ce*y,O=q*y+O*M,F=C,N=R,V=k),P=To(N,F),_=P*Ls,P&&(M=Math.cos(P),y=Math.sin(P),C=F*M+N*y,R=z*M+Y*y,N=N*M-F*y,Y=Y*M-z*y,F=C,z=R),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),h=Qt(Math.sqrt(F*F+N*N+V*V)),g=Qt(Math.sqrt(Y*Y+ee*ee)),P=To(z,Y),b=Math.abs(P)>2e-4?P*Ls:0,x=O?1/(O<0?-O:O):0),n.svg&&(C=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!E0(Ri(e,Xt)),C&&e.setAttribute("transform",C))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(h*=-1,b+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Qt(h),n.scaleY=Qt(g),n.rotation=Qt(_)+a,n.rotationX=Qt(p)+a,n.rotationY=Qt(m)+a,n.skewX=b+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ci]=Pc(c)),n.xOffset=n.yOffset=0,n.force3D=li.force3D,n.renderTransform=n.svg?M1:b0?A0:y1,n.uncache=0,n},Pc=function(e){return(e=e.split(" "))[0]+" "+e[1]},td=function(e,t,n){var i=Cn(t);return Qt(parseFloat(t)+parseFloat(ns(e,"x",n+"px",i)))+i},y1=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,A0(e,t)},Is="0deg",Oa="0px",Ds=") ",A0=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,b=n.target,v=n.zOrigin,x="",w=m==="auto"&&e&&e!==1||m===!0;if(v&&(f!==Is||u!==Is)){var T=parseFloat(u)*Eo,S=Math.sin(T),P=Math.cos(T),M;T=parseFloat(f)*Eo,M=Math.cos(T),o=td(b,o,S*M*-v),a=td(b,a,-Math.sin(T)*-v),l=td(b,l,P*M*-v+v)}p!==Oa&&(x+="perspective("+p+Ds),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(w||o!==Oa||a!==Oa||l!==Oa)&&(x+=l!==Oa||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ds),c!==Is&&(x+="rotate("+c+Ds),u!==Is&&(x+="rotateY("+u+Ds),f!==Is&&(x+="rotateX("+f+Ds),(d!==Is||h!==Is)&&(x+="skew("+d+", "+h+Ds),(g!==1||_!==1)&&(x+="scale("+g+", "+_+Ds),b.style[Xt]=x||"translate(0, 0)"},M1=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,b=n.forceCSS,v=parseFloat(o),x=parseFloat(a),w,T,S,P,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Eo,c*=Eo,w=Math.cos(l)*f,T=Math.sin(l)*f,S=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(u*=Eo,M=Math.tan(c-u),M=Math.sqrt(1+M*M),S*=M,P*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),w*=M,T*=M)),w=Qt(w),T=Qt(T),S=Qt(S),P=Qt(P)):(w=f,P=d,T=S=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=ns(h,"x",o,"px"),x=ns(h,"y",a,"px")),(g||_||p||m)&&(v=Qt(v+g-(g*w+_*S)+p),x=Qt(x+_-(g*T+_*P)+m)),(i||s)&&(M=h.getBBox(),v=Qt(v+i/100*M.width),x=Qt(x+s/100*M.height)),M="matrix("+w+","+T+","+S+","+P+","+v+","+x+")",h.setAttribute("transform",M),b&&(h.style[Xt]=M)},b1=function(e,t,n,i,s){var o=360,a=cn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ls:1),c=l-i,u=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*u0)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*u0)%o-~~(c/o)*o)),e._pt=d=new Yn(e._pt,t,n,i,c,s1),d.e=u,d.u="deg",e._props.push(n),d},_0=function(e,t){for(var n in t)e[n]=t[n];return e},S1=function(e,t,n){var i=_0({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Xt]=t,a=za(n,1),Fs(n,Xt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Xt],o[Xt]=t,a=za(n,1),o[Xt]=c);for(l in Tr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Cn(c),g=Cn(u),f=h!==g?ns(n,l,c,g):parseFloat(c),d=parseFloat(u),e._pt=new Yn(e._pt,a,l,f,d-f,nd),e._pt.u=g||0,e._props.push(l));_0(a,i)};qn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Rc[e>1?"border"+r:r]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(g){return Sr(a,g,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(g,_){return h[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,h,f)}});var ud={name:"css",register:rd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,d,h,g,_,p,m,b,v,x,w,T,S,P;od||rd(),this.styles=this.styles||M0(e),P=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(si[_]&&Jf(_,t,n,i,e,s)))){if(h=typeof u,g=Rc[_],h==="function"&&(u=u.call(n,i,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=So(u)),g)g(this,e,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Mr.lastIndex=0,Mr.test(c)||(p=Cn(c),m=Cn(u)),m?p!==m&&(c=ns(e,_,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),P.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],cn(c)&&~c.indexOf("random(")&&(c=So(c)),Cn(c+"")||c==="auto"||(c+=li.units[_]||Cn(Sr(e,_))||""),(c+"").charAt(1)==="="&&(c=Sr(e,_))):c=Sr(e,_),d=parseFloat(c),b=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),b&&(u=u.substr(2)),f=parseFloat(u),_ in ir&&(_==="autoAlpha"&&(d===1&&Sr(e,"visibility")==="hidden"&&f&&(d=0),P.push("visibility",0,a.visibility),ts(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=ir[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Tr,v){if(this.styles.save(_),h==="string"&&u.substring(0,6)==="var(--"&&(u=Ri(e,u.substring(4,u.indexOf(")"))),f=parseFloat(u)),x||(w=e._gsap,w.renderTransform&&!t.parseTransform||za(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,x=this._pt=new Yn(this._pt,a,Xt,0,1,w.renderTransform,w,0,-1),x.dep=1),_==="scale")this._pt=new Yn(this._pt,w,"scaleY",w.scaleY,(b?Rs(w.scaleY,b+f):f)-w.scaleY||0,nd),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){P.push(ci,0,a[ci]),u=x1(u),w.svg?sd(e,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==w.zOrigin&&ts(this,w,"zOrigin",w.zOrigin,m),ts(this,a,_,Pc(c),Pc(u)));continue}else if(_==="svgOrigin"){sd(e,u,1,T,0,this);continue}else if(_ in w0){b1(this,w,_,d,b?Rs(d,b+u):u);continue}else if(_==="smoothOrigin"){ts(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){S1(this,u,e);continue}}else _ in a||(_=Ao(_)||_);if(v||(f||f===0)&&(d||d===0)&&!r1.test(u)&&_ in a)p=(c+"").substr((d+"").length),f||(f=0),m=Cn(u)||(_ in li.units?li.units[_]:p),p!==m&&(d=ns(e,_,c,m)),this._pt=new Yn(this._pt,v?w:a,_,d,(b?Rs(d,b+f):f)-d,!v&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?a1:nd),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=o1);else if(_ in a)_1.call(this,e,_,c,b?b+u:u);else if(_ in e)this.add(e,_,c||e[_],b?b+u:u,i,s);else if(_!=="parseTransform"){Tc(_,u);continue}v||(_ in a?P.push(_,0,a[_]):typeof e[_]=="function"?P.push(_,2,e[_]()):P.push(_,1,c||e[_])),o.push(_)}}S&&ed(this)},render:function(e,t){if(t.tween._time||!ad())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Sr,aliases:ir,getSetter:function(e,t,n){var i=ir[t];return i&&i.indexOf(",")<0&&(t=i),t in Tr&&t!==ci&&(e._gsap.x||Sr(e,"x"))?n&&c0===n?t==="scale"?h1:u1:(c0=n||{})&&(t==="scale"?f1:d1):e.style&&!Sc(e.style[t])?l1:~t.indexOf("-")?c1:Cc(e,t)},core:{_removeProperty:Fs,_getMatrix:cd}};Fn.utils.checkPrefix=Ao;Fn.core.getStyleSaver=M0;(function(r,e,t,n){var i=qn(r+","+e+","+t,function(s){Tr[s]=1});qn(e,function(s){li.units[s]="deg",w0[s]=1}),ir[i[13]]=r+","+e,qn(n,function(s){var o=s.split(":");ir[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){li.units[r]="px"});Fn.registerPlugin(ud);var ka=Fn.registerPlugin(ud)||Fn,tE=ka.core.Tween;function C0(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function T1(r,e,t){return e&&C0(r.prototype,e),t&&C0(r,t),r}/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Rn,Lc,w1,gi,is,rs,Ro,P0,Ns,Ga,I0,wr,Hi,D0,L0=function(){return Rn||typeof window<"u"&&(Rn=window.gsap)&&Rn.registerPlugin&&Rn},U0=1,Co=[],ht=[],Wi=[],Ha=Date.now,hd=function(e,t){return t},E1=function(){var e=Ga.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ht),i.push.apply(i,Wi),ht=n,Wi=i,hd=function(o,a){return t[o](a)}},Ar=function(e,t){return~Wi.indexOf(e)&&Wi[Wi.indexOf(e)+1][t]},Wa=function(e){return!!~I0.indexOf(e)},Jn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Zn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Ic="scrollLeft",Dc="scrollTop",fd=function(){return wr&&wr.isPressed||ht.cache++},Uc=function(e,t){var n=function i(s){if(s||s===0){U0&&(gi.history.scrollRestoration="manual");var o=wr&&wr.isPressed;s=i.v=Math.round(s)||(wr&&wr.iOS?1:0),e(s),i.cacheID=ht.cache,o&&hd("ss",s)}else(t||ht.cache!==i.cacheID||hd("ref"))&&(i.cacheID=ht.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Nn={s:Ic,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Uc(function(r){return arguments.length?gi.scrollTo(r,rn.sc()):gi.pageXOffset||is[Ic]||rs[Ic]||Ro[Ic]||0})},rn={s:Dc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Nn,sc:Uc(function(r){return arguments.length?gi.scrollTo(Nn.sc(),r):gi.pageYOffset||is[Dc]||rs[Dc]||Ro[Dc]||0})},$n=function(e,t){return(t&&t._ctx&&t._ctx.selector||Rn.utils.toArray)(e)[0]||(typeof e=="string"&&Rn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},A1=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Er=function(e,t){var n=t.s,i=t.sc;Wa(e)&&(e=is.scrollingElement||rs);var s=ht.indexOf(e),o=i===rn.sc?1:2;!~s&&(s=ht.push(e)-1),ht[s+o]||Jn(e,"scroll",fd);var a=ht[s+o],l=a||(ht[s+o]=Uc(Ar(e,n),!0)||(Wa(e)?i:Uc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Rn.getProperty(e,"scrollBehavior")==="smooth"),l},Fc=function(e,t,n){var i=e,s=e,o=Ha(),a=o,l=t||50,c=Math.max(500,l*3),u=function(g,_){var p=Ha();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(g){var _=a,p=s,m=Ha();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:f,getVelocity:d}},Va=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},R0=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},F0=function(){Ga=Rn.core.globals().ScrollTrigger,Ga&&Ga.core&&E1()},N0=function(e){return Rn=e||L0(),!Lc&&Rn&&typeof document<"u"&&document.body&&(gi=window,is=document,rs=is.documentElement,Ro=is.body,I0=[gi,is,rs,Ro],w1=Rn.utils.clamp,D0=Rn.core.context||function(){},Ns="onpointerenter"in Ro?"pointer":"mouse",P0=jt.isTouch=gi.matchMedia&&gi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in gi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Hi=jt.eventTypes=("ontouchstart"in rs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in rs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return U0=0},500),F0(),Lc=1),Lc};Nn.op=rn;ht.cache=0;var jt=function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Lc||N0(Rn)||console.warn("Please gsap.registerPlugin(Observer)"),Ga||F0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,b=n.onDrag,v=n.onPress,x=n.onRelease,w=n.onRight,T=n.onLeft,S=n.onUp,P=n.onDown,M=n.onChangeX,y=n.onChangeY,F=n.onChange,N=n.onToggleX,V=n.onToggleY,q=n.onHover,z=n.onHoverEnd,Y=n.onMove,C=n.ignoreCheck,R=n.isNormalizer,k=n.onGestureStart,D=n.onGestureEnd,$=n.onWheel,ce=n.onEnable,he=n.onDisable,O=n.onClick,ee=n.scrollSpeed,Q=n.capture,K=n.allowClicks,ge=n.lockAxis,ke=n.onLockAxis;this.target=a=$n(a)||rs,this.vars=n,h&&(h=Rn.utils.toArray(h)),i=i||1e-9,s=s||0,g=g||1,ee=ee||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(gi.getComputedStyle(Ro).lineHeight)||22);var De,Ke,ae,ne,L,Te,ue,B=this,ye=0,Ge=0,Ae=n.passive||!u&&n.passive!==!1,I=Er(a,Nn),E=Er(a,rn),J=I(),oe=E(),le=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Hi[0]==="pointerdown",se=Wa(a),we=a.ownerDocument||is,Ee=[0,0,0],Pe=[0,0,0],tt=0,Me=function(){return tt=Ha()},Ce=function(be,Ie){return(B.event=be)&&h&&A1(be.target,h)||Ie&&le&&be.pointerType!=="touch"||C&&C(be,Ie)},Je=function(){B._vx.reset(),B._vy.reset(),Ke.pause(),f&&f(B)},qe=function(){var be=B.deltaX=R0(Ee),Ie=B.deltaY=R0(Pe),ve=Math.abs(be)>=i,Xe=Math.abs(Ie)>=i;F&&(ve||Xe)&&F(B,be,Ie,Ee,Pe),ve&&(w&&B.deltaX>0&&w(B),T&&B.deltaX<0&&T(B),M&&M(B),N&&B.deltaX<0!=ye<0&&N(B),ye=B.deltaX,Ee[0]=Ee[1]=Ee[2]=0),Xe&&(P&&B.deltaY>0&&P(B),S&&B.deltaY<0&&S(B),y&&y(B),V&&B.deltaY<0!=Ge<0&&V(B),Ge=B.deltaY,Pe[0]=Pe[1]=Pe[2]=0),(ne||ae)&&(Y&&Y(B),ae&&(p&&ae===1&&p(B),b&&b(B),ae=0),ne=!1),Te&&!(Te=!1)&&ke&&ke(B),L&&($(B),L=!1),De=0},Ue=function(be,Ie,ve){Ee[ve]+=be,Pe[ve]+=Ie,B._vx.update(be),B._vy.update(Ie),c?De||(De=requestAnimationFrame(qe)):qe()},W=function(be,Ie){ge&&!ue&&(B.axis=ue=Math.abs(be)>Math.abs(Ie)?"x":"y",Te=!0),ue!=="y"&&(Ee[2]+=be,B._vx.update(be,!0)),ue!=="x"&&(Pe[2]+=Ie,B._vy.update(Ie,!0)),c?De||(De=requestAnimationFrame(qe)):qe()},re=function(be){if(!Ce(be,1)){be=Va(be,u);var Ie=be.clientX,ve=be.clientY,Xe=Ie-B.x,Oe=ve-B.y,Ve=B.isDragging;B.x=Ie,B.y=ve,(Ve||(Xe||Oe)&&(Math.abs(B.startX-Ie)>=s||Math.abs(B.startY-ve)>=s))&&(ae=Ve?2:1,Ve||(B.isDragging=!0),W(Xe,Oe))}},xe=B.onPress=function(pe){Ce(pe,1)||pe&&pe.button||(B.axis=ue=null,Ke.pause(),B.isPressed=!0,pe=Va(pe),ye=Ge=0,B.startX=B.x=pe.clientX,B.startY=B.y=pe.clientY,B._vx.reset(),B._vy.reset(),Jn(R?a:we,Hi[1],re,Ae,!0),B.deltaX=B.deltaY=0,v&&v(B))},U=B.onRelease=function(pe){if(!Ce(pe,1)){Zn(R?a:we,Hi[1],re,!0);var be=!isNaN(B.y-B.startY),Ie=B.isDragging,ve=Ie&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),Xe=Va(pe);!ve&&be&&(B._vx.reset(),B._vy.reset(),u&&K&&Rn.delayedCall(.08,function(){if(Ha()-tt>300&&!pe.defaultPrevented){if(pe.target.click)pe.target.click();else if(we.createEvent){var Oe=we.createEvent("MouseEvents");Oe.initMouseEvent("click",!0,!0,gi,1,Xe.screenX,Xe.screenY,Xe.clientX,Xe.clientY,!1,!1,!1,!1,0,null),pe.target.dispatchEvent(Oe)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,f&&Ie&&!R&&Ke.restart(!0),ae&&qe(),m&&Ie&&m(B),x&&x(B,ve)}},fe=function(be){return be.touches&&be.touches.length>1&&(B.isGesturing=!0)&&k(be,B.isDragging)},Z=function(){return(B.isGesturing=!1)||D(B)},ie=function(be){if(!Ce(be)){var Ie=I(),ve=E();Ue((Ie-J)*ee,(ve-oe)*ee,1),J=Ie,oe=ve,f&&Ke.restart(!0)}},me=function(be){if(!Ce(be)){be=Va(be,u),$&&(L=!0);var Ie=(be.deltaMode===1?l:be.deltaMode===2?gi.innerHeight:1)*g;Ue(be.deltaX*Ie,be.deltaY*Ie,0),f&&!R&&Ke.restart(!0)}},_e=function(be){if(!Ce(be)){var Ie=be.clientX,ve=be.clientY,Xe=Ie-B.x,Oe=ve-B.y;B.x=Ie,B.y=ve,ne=!0,f&&Ke.restart(!0),(Xe||Oe)&&W(Xe,Oe)}},ze=function(be){B.event=be,q(B)},Re=function(be){B.event=be,z(B)},Ye=function(be){return Ce(be)||Va(be,u)&&O(B)};Ke=B._dc=Rn.delayedCall(d||.25,Je).pause(),B.deltaX=B.deltaY=0,B._vx=Fc(0,50,!0),B._vy=Fc(0,50,!0),B.scrollX=I,B.scrollY=E,B.isDragging=B.isGesturing=B.isPressed=!1,D0(this),B.enable=function(pe){return B.isEnabled||(Jn(se?we:a,"scroll",fd),o.indexOf("scroll")>=0&&Jn(se?we:a,"scroll",ie,Ae,Q),o.indexOf("wheel")>=0&&Jn(a,"wheel",me,Ae,Q),(o.indexOf("touch")>=0&&P0||o.indexOf("pointer")>=0)&&(Jn(a,Hi[0],xe,Ae,Q),Jn(we,Hi[2],U),Jn(we,Hi[3],U),K&&Jn(a,"click",Me,!0,!0),O&&Jn(a,"click",Ye),k&&Jn(we,"gesturestart",fe),D&&Jn(we,"gestureend",Z),q&&Jn(a,Ns+"enter",ze),z&&Jn(a,Ns+"leave",Re),Y&&Jn(a,Ns+"move",_e)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=ne=ae=!1,B._vx.reset(),B._vy.reset(),J=I(),oe=E(),pe&&pe.type&&xe(pe),ce&&ce(B)),B},B.disable=function(){B.isEnabled&&(Co.filter(function(pe){return pe!==B&&Wa(pe.target)}).length||Zn(se?we:a,"scroll",fd),B.isPressed&&(B._vx.reset(),B._vy.reset(),Zn(R?a:we,Hi[1],re,!0)),Zn(se?we:a,"scroll",ie,Q),Zn(a,"wheel",me,Q),Zn(a,Hi[0],xe,Q),Zn(we,Hi[2],U),Zn(we,Hi[3],U),Zn(a,"click",Me,!0),Zn(a,"click",Ye),Zn(we,"gesturestart",fe),Zn(we,"gestureend",Z),Zn(a,Ns+"enter",ze),Zn(a,Ns+"leave",Re),Zn(a,Ns+"move",_e),B.isEnabled=B.isPressed=B.isDragging=!1,he&&he(B))},B.kill=B.revert=function(){B.disable();var pe=Co.indexOf(B);pe>=0&&Co.splice(pe,1),wr===B&&(wr=0)},Co.push(B),R&&Wa(a)&&(wr=B),B.enable(_)},T1(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();jt.version="3.13.0";jt.create=function(r){return new jt(r)};jt.register=N0;jt.getAll=function(){return Co.slice()};jt.getById=function(r){return Co.filter(function(e){return e.vars.id===r})[0]};L0()&&Rn.registerPlugin(jt);/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var He,Do,dt,Lt,vi,Et,Ad,Kc,il,Ka,qa,Nc,On,tu,yd,Qn,O0,B0,Lo,eg,dd,tg,Kn,Md,ng,ig,ss,bd,Cd,Uo,Rd,Qc,Sd,pd,Oc=1,Bn=Date.now,md=Bn(),Di=0,Ya=0,z0=function(e,t,n){var i=xi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},k0=function(e,t){return t&&(!xi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},C1=function r(){return Ya&&requestAnimationFrame(r)},V0=function(){return tu=1},G0=function(){return tu=0},rr=function(e){return e},Za=function(e){return Math.round(e*1e5)/1e5||0},rg=function(){return typeof window<"u"},sg=function(){return He||rg()&&(He=window.gsap)&&He.registerPlugin&&He},Gs=function(e){return!!~Ad.indexOf(e)},og=function(e){return(e==="Height"?Rd:dt["inner"+e])||vi["client"+e]||Et["client"+e]},ag=function(e){return Ar(e,"getBoundingClientRect")||(Gs(e)?function(){return $c.width=dt.innerWidth,$c.height=Rd,$c}:function(){return Cr(e)})},R1=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Ar(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?og(s):e["client"+s])||0}},P1=function(e,t){return!t||~Wi.indexOf(e)?ag(e):function(){return $c}},sr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ar(e,n))?o()-ag(e)()[s]:Gs(e)?(vi[n]||Et[n])-og(i):e[n]-e["offset"+i])},Bc=function(e,t){for(var n=0;n<Lo.length;n+=3)(!t||~t.indexOf(Lo[n+1]))&&e(Lo[n],Lo[n+1],Lo[n+2])},xi=function(e){return typeof e=="string"},zn=function(e){return typeof e=="function"},Ja=function(e){return typeof e=="number"},Os=function(e){return typeof e=="object"},Xa=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},gd=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},Po=Math.abs,lg="left",cg="top",Pd="right",Id="bottom",zs="width",ks="height",Qa="Right",ja="Left",el="Top",tl="Bottom",sn="padding",Pi="margin",No="Width",Dd="Height",un="px",Ii=function(e){return dt.getComputedStyle(e)},I1=function(e){var t=Ii(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},H0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Cr=function(e,t){var n=t&&Ii(e)[yd]!=="matrix(1, 0, 0, 1, 0, 0)"&&He.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},jc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},ug=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},D1=function(e){return function(t){return He.utils.snap(ug(e),t)}},Ld=function(e){var t=He.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},L1=function(e){return function(t,n){return Ld(ug(e))(t,n.direction)}},zc=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},yn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},kc=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},W0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Vc={toggleActions:"play",anticipatePin:0},eu={top:0,left:0,center:.5,bottom:1,right:1},qc=function(e,t){if(xi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in eu?eu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Gc=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,g=Lt.createElement("div"),_=Gs(n)||Ar(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?Et:n,b=e.indexOf("start")!==-1,v=b?c:u,x="border-color:"+v+";font-size:"+f+";color:"+v+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===rn?Pd:Id)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=b,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=x,g.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Yc(g,0,i,b),g},Yc=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+No]=1,s["border"+a+No]=0,s[n.p]=t+"px",He.set(e,s)},ft=[],Td={},rl,X0=function(){return Bn()-Di>34&&(rl||(rl=requestAnimationFrame(Rr)))},Io=function(){(!Kn||!Kn.isPressed||Kn.startX>Et.clientWidth)&&(ht.cache++,Kn?rl||(rl=requestAnimationFrame(Rr)):Rr(),Di||Ws("scrollStart"),Di=Bn())},_d=function(){ig=dt.innerWidth,ng=dt.innerHeight},$a=function(e){ht.cache++,(e===!0||!On&&!tg&&!Lt.fullscreenElement&&!Lt.webkitFullscreenElement&&(!Md||ig!==dt.innerWidth||Math.abs(dt.innerHeight-ng)>dt.innerHeight*.25))&&Kc.restart(!0)},Hs={},U1=[],hg=function r(){return vn(rt,"scrollEnd",r)||Bs(!0)},Ws=function(e){return Hs[e]&&Hs[e].map(function(t){return t()})||U1},_i=[],fg=function(e){for(var t=0;t<_i.length;t+=5)(!e||_i[t+4]&&_i[t+4].query===e)&&(_i[t].style.cssText=_i[t+1],_i[t].getBBox&&_i[t].setAttribute("transform",_i[t+2]||""),_i[t+3].uncache=1)},Ud=function(e,t){var n;for(Qn=0;Qn<ft.length;Qn++)n=ft[Qn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Qc=!0,t&&fg(t),t||Ws("revert")},dg=function(e,t){ht.cache++,(t||!jn)&&ht.forEach(function(n){return zn(n)&&n.cacheID++&&(n.rec=0)}),xi(e)&&(dt.history.scrollRestoration=Cd=e)},jn,Vs=0,q0,F1=function(){if(q0!==Vs){var e=q0=Vs;requestAnimationFrame(function(){return e===Vs&&Bs(!0)})}},pg=function(){Et.appendChild(Uo),Rd=!Kn&&Uo.offsetHeight||dt.innerHeight,Et.removeChild(Uo)},Y0=function(e){return il(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Bs=function(e,t){if(vi=Lt.documentElement,Et=Lt.body,Ad=[dt,Lt,vi,Et],Di&&!e&&!Qc){yn(rt,"scrollEnd",hg);return}pg(),jn=rt.isRefreshing=!0,ht.forEach(function(i){return zn(i)&&++i.cacheID&&(i.rec=i())});var n=Ws("refreshInit");eg&&rt.sort(),t||Ud(),ht.forEach(function(i){zn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ft.slice(0).forEach(function(i){return i.refresh()}),Qc=!1,ft.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Sd=1,Y0(!0),ft.forEach(function(i){var s=sr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Y0(!1),Sd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ht.forEach(function(i){zn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),dg(Cd,1),Kc.pause(),Vs++,jn=2,Rr(2),ft.forEach(function(i){return zn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),jn=rt.isRefreshing=!1,Ws("refresh")},wd=0,Zc=1,nl,Rr=function(e){if(e===2||!jn&&!Qc){rt.isUpdating=!0,nl&&nl.update(0);var t=ft.length,n=Bn(),i=n-md>=50,s=t&&ft[0].scroll();if(Zc=wd>s?-1:1,jn||(wd=s),i&&(Di&&!tu&&n-Di>200&&(Di=0,Ws("scrollEnd")),qa=md,md=n),Zc<0){for(Qn=t;Qn-- >0;)ft[Qn]&&ft[Qn].update(0,i);Zc=1}else for(Qn=0;Qn<t;Qn++)ft[Qn]&&ft[Qn].update(0,i);rt.isUpdating=!1}rl=0},Ed=[lg,cg,Id,Pd,Pi+tl,Pi+Qa,Pi+el,Pi+ja,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Jc=Ed.concat([zs,ks,"boxSizing","max"+No,"max"+Dd,"position",Pi,sn,sn+el,sn+Qa,sn+tl,sn+ja]),N1=function(e,t,n){Fo(n);var i=e._gsap;if(i.spacerIsNative)Fo(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},xd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Ed.length,o=t.style,a=e.style,l;s--;)l=Ed[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Id]=a[Pd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[zs]=jc(e,Nn)+un,o[ks]=jc(e,rn)+un,o[sn]=a[Pi]=a[cg]=a[lg]="0",Fo(i),a[zs]=a["max"+No]=n[zs],a[ks]=a["max"+Dd]=n[ks],a[sn]=n[sn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},O1=/([A-Z])/g,Fo=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||He.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(O1,"-$1").toLowerCase())}},Hc=function(e){for(var t=Jc.length,n=e.style,i=[],s=0;s<t;s++)i.push(Jc[s],n[Jc[s]]);return i.t=e,i},B1=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},$c={left:0,top:0},Z0=function(e,t,n,i,s,o,a,l,c,u,f,d,h,g){zn(e)&&(e=e(l)),xi(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?qc("0"+e.substr(3),n):0));var _=h?h.time():0,p,m,b;if(h&&h.seek(0),isNaN(e)||(e=+e),Ja(e))h&&(e=He.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),a&&Yc(a,n,i,!0);else{zn(t)&&(t=t(l));var v=(e||"0").split(" "),x,w,T,S;b=$n(t,l)||Et,x=Cr(b)||{},(!x||!x.left&&!x.top)&&Ii(b).display==="none"&&(S=b.style.display,b.style.display="block",x=Cr(b),S?b.style.display=S:b.style.removeProperty("display")),w=qc(v[0],x[i.d]),T=qc(v[1]||"0",n),e=x[i.p]-c[i.p]-u+w+s-T,a&&Yc(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var P=e+n,M=o._isStart;p="scroll"+i.d2,Yc(o,P,i,M&&P>20||!M&&(f?Math.max(Et[p],vi[p]):o.parentNode[p])<=P+1),f&&(c=Cr(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+un))}return h&&b&&(p=Cr(b),h.seek(d),m=Cr(b),h._caScrollDist=p[i.p]-m[i.p],e=e/h._caScrollDist*d),h&&h.seek(_),h?e:Math.round(e)},z1=/(webkit|moz|length|cssText|inset)/i,J0=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Et){e._stOrig=s.cssText,a=Ii(e);for(o in a)!+o&&!z1.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;He.core.getCache(e).uncache=1,t.appendChild(e)}},mg=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Wc=function(e,t,n){var i={};i[t.p]="+="+n,He.set(e,i)},$0=function(e,t){var n=Er(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,g={};c=c||n();var _=mg(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ht.cache++,o.tween&&Rr()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=He.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},yn(e,"wheel",n.wheelHandler),rt.isTouch&&yn(e,"touchmove",n.wheelHandler),s},rt=function(){function r(t,n){Do||r.register(He)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),bd(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ya){this.update=this.refresh=this.kill=rr;return}n=H0(xi(n)||Ja(n)||n.nodeType?{trigger:n}:n,Vc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,b=s.onSnapComplete,v=s.once,x=s.snap,w=s.pinReparent,T=s.pinSpacer,S=s.containerAnimation,P=s.fastScrollEnd,M=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Nn:rn,F=!f&&f!==0,N=$n(n.scroller||dt),V=He.core.getCache(N),q=Gs(N),z=("pinType"in n?n.pinType:Ar(N,"pinType")||q&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],C=F&&n.toggleActions.split(" "),R="markers"in n?n.markers:Vc.markers,k=q?0:parseFloat(Ii(N)["border"+y.p2+No])||0,D=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(D)},ce=R1(N,q,y),he=P1(N,q),O=0,ee=0,Q=0,K=Er(N,y),ge,ke,De,Ke,ae,ne,L,Te,ue,B,ye,Ge,Ae,I,E,J,oe,le,se,we,Ee,Pe,tt,Me,Ce,Je,qe,Ue,W,re,xe,U,fe,Z,ie,me,_e,ze,Re;if(D._startClamp=D._endClamp=!1,D._dir=y,p*=45,D.scroller=N,D.scroll=S?S.time.bind(S):K,Ke=K(),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(eg=1,n.refreshPriority===-9999&&(nl=D)),V.tweenScroll=V.tweenScroll||{top:$0(N,rn),left:$0(N,Nn)},D.tweenTo=ge=V.tweenScroll[y.p],D.scrubDuration=function(ve){fe=Ja(ve)&&ve,fe?U?U.duration(ve):U=He.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:fe,paused:!0,onComplete:function(){return m&&m(D)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(f),re=0,l||(l=i.vars.id)),x&&((!Os(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Et.style&&He.set(q?[Et,vi]:N,{scrollBehavior:"auto"}),ht.forEach(function(ve){return zn(ve)&&ve.target===(q?Lt.scrollingElement||vi:N)&&(ve.smooth=!1)}),De=zn(x.snapTo)?x.snapTo:x.snapTo==="labels"?D1(i):x.snapTo==="labelsDirectional"?L1(i):x.directional!==!1?function(ve,Xe){return Ld(x.snapTo)(ve,Bn()-ee<500?0:Xe.direction)}:He.utils.snap(x.snapTo),Z=x.duration||{min:.1,max:2},Z=Os(Z)?Ka(Z.min,Z.max):Ka(Z,Z),ie=He.delayedCall(x.delay||fe/2||.1,function(){var ve=K(),Xe=Bn()-ee<500,Oe=ge.tween;if((Xe||Math.abs(D.getVelocity())<10)&&!Oe&&!tu&&O!==ve){var Ve=(ve-ne)/I,et=i&&!F?i.totalProgress():Ve,We=Xe?0:(et-xe)/(Bn()-qa)*1e3||0,at=He.utils.clamp(-Ve,1-Ve,Po(We/2)*We/.185),_t=Ve+(x.inertia===!1?0:at),ct,xt,ut=x,ln=ut.onStart,Tt=ut.onInterrupt,xn=ut.onComplete;if(ct=De(_t,D),Ja(ct)||(ct=_t),xt=Math.max(0,Math.round(ne+ct*I)),ve<=L&&ve>=ne&&xt!==ve){if(Oe&&!Oe._initted&&Oe.data<=Po(xt-ve))return;x.inertia===!1&&(at=ct-Ve),ge(xt,{duration:Z(Po(Math.max(Po(_t-et),Po(ct-et))*.185/We/.05||0)),ease:x.ease||"power3",data:Po(xt-ve),onInterrupt:function(){return ie.restart(!0)&&Tt&&Tt(D)},onComplete:function(){D.update(),O=K(),i&&!F&&(U?U.resetTo("totalProgress",ct,i._tTime/i._tDur):i.progress(ct)),re=xe=i&&!F?i.totalProgress():D.progress,b&&b(D),xn&&xn(D)}},ve,at*I,xt-ve-at*I),ln&&ln(D,ge.tween)}}else D.isActive&&O!==ve&&ie.restart(!0)}).pause()),l&&(Td[l]=D),d=D.trigger=$n(d||h!==!0&&h),Re=d&&d._gsap&&d._gsap.stRevert,Re&&(Re=Re(D)),h=h===!0?d:$n(h),xi(a)&&(a={targets:d,className:a}),h&&(g===!1||g===Pi||(g=!g&&h.parentNode&&h.parentNode.style&&Ii(h.parentNode).display==="flex"?!1:sn),D.pin=h,ke=He.core.getCache(h),ke.spacer?E=ke.pinState:(T&&(T=$n(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),ke.spacerIsNative=!!T,T&&(ke.spacerState=Hc(T))),ke.spacer=le=T||Lt.createElement("div"),le.classList.add("pin-spacer"),l&&le.classList.add("pin-spacer-"+l),ke.pinState=E=Hc(h)),n.force3D!==!1&&He.set(h,{force3D:!0}),D.spacer=le=ke.spacer,W=Ii(h),Me=W[g+y.os2],we=He.getProperty(h),Ee=He.quickSetter(h,y.a,un),xd(h,le,W),oe=Hc(h)),R){Ge=Os(R)?H0(R,W0):W0,B=Gc("scroller-start",l,N,y,Ge,0),ye=Gc("scroller-end",l,N,y,Ge,0,B),se=B["offset"+y.op.d2];var Ye=$n(Ar(N,"content")||N);Te=this.markerStart=Gc("start",l,Ye,y,Ge,se,0,S),ue=this.markerEnd=Gc("end",l,Ye,y,Ge,se,0,S),S&&(ze=He.quickSetter([Te,ue],y.a,un)),!z&&!(Wi.length&&Ar(N,"fixedMarkers")===!0)&&(I1(q?Et:N),He.set([B,ye],{force3D:!0}),Je=He.quickSetter(B,y.a,un),Ue=He.quickSetter(ye,y.a,un))}if(S){var pe=S.vars.onUpdate,be=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){D.update(0,0,1),pe&&pe.apply(S,be||[])})}if(D.previous=function(){return ft[ft.indexOf(D)-1]},D.next=function(){return ft[ft.indexOf(D)+1]},D.revert=function(ve,Xe){if(!Xe)return D.kill(!0);var Oe=ve!==!1||!D.enabled,Ve=On;Oe!==D.isReverted&&(Oe&&(me=Math.max(K(),D.scroll.rec||0),Q=D.progress,_e=i&&i.progress()),Te&&[Te,ue,B,ye].forEach(function(et){return et.style.display=Oe?"none":"block"}),Oe&&(On=D,D.update(Oe)),h&&(!w||!D.isActive)&&(Oe?N1(h,le,E):xd(h,le,Ii(h),Ce)),Oe||D.update(Oe),On=Ve,D.isReverted=Oe)},D.refresh=function(ve,Xe,Oe,Ve){if(!((On||!D.enabled)&&!Xe)){if(h&&ve&&Di){yn(r,"scrollEnd",hg);return}!jn&&$&&$(D),On=D,ge.tween&&!Oe&&(ge.tween.kill(),ge.tween=0),U&&U.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren&&i.getChildren(!0,!0,!1).forEach(function(it){return it.vars.immediateRender&&it.render(0,!0,!0)})),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var et=ce(),We=he(),at=S?S.duration():sr(N,y),_t=I<=.01||!I,ct=0,xt=Ve||0,ut=Os(Oe)?Oe.end:n.end,ln=n.endTrigger||d,Tt=Os(Oe)?Oe.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),xn=D.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,D),Wn=d&&Math.max(0,ft.indexOf(D))||0,Gt=Wn,Ht,A,X,te,j,H,de,Le,Ne,Be,$e,Qe,Ze;for(R&&Os(Oe)&&(Qe=He.getProperty(B,y.p),Ze=He.getProperty(ye,y.p));Gt-- >0;)H=ft[Gt],H.end||H.refresh(0,1)||(On=D),de=H.pin,de&&(de===d||de===h||de===xn)&&!H.isReverted&&(Be||(Be=[]),Be.unshift(H),H.revert(!0,!0)),H!==ft[Gt]&&(Wn--,Gt--);for(zn(Tt)&&(Tt=Tt(D)),Tt=z0(Tt,"start",D),ne=Z0(Tt,d,et,y,K(),Te,B,D,We,k,z,at,S,D._startClamp&&"_startClamp")||(h?-.001:0),zn(ut)&&(ut=ut(D)),xi(ut)&&!ut.indexOf("+=")&&(~ut.indexOf(" ")?ut=(xi(Tt)?Tt.split(" ")[0]:"")+ut:(ct=qc(ut.substr(2),et),ut=xi(Tt)?Tt:(S?He.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,ne):ne)+ct,ln=d)),ut=z0(ut,"end",D),L=Math.max(ne,Z0(ut||(ln?"100% 0":at),ln,et,y,K()+ct,ue,ye,D,We,k,z,at,S,D._endClamp&&"_endClamp"))||-.001,ct=0,Gt=Wn;Gt--;)H=ft[Gt],de=H.pin,de&&H.start-H._pinPush<=ne&&!S&&H.end>0&&(Ht=H.end-(D._startClamp?Math.max(0,H.start):H.start),(de===d&&H.start-H._pinPush<ne||de===xn)&&isNaN(Tt)&&(ct+=Ht*(1-H.progress)),de===h&&(xt+=Ht));if(ne+=ct,L+=ct,D._startClamp&&(D._startClamp+=ct),D._endClamp&&!jn&&(D._endClamp=L||-.001,L=Math.min(L,sr(N,y))),I=L-ne||(ne-=.01)&&.001,_t&&(Q=He.utils.clamp(0,1,He.utils.normalize(ne,L,me))),D._pinPush=xt,Te&&ct&&(Ht={},Ht[y.a]="+="+ct,xn&&(Ht[y.p]="-="+K()),He.set([Te,ue],Ht)),h&&!(Sd&&D.end>=sr(N,y)))Ht=Ii(h),te=y===rn,X=K(),Pe=parseFloat(we(y.a))+xt,!at&&L>1&&($e=(q?Lt.scrollingElement||vi:N).style,$e={style:$e,value:$e["overflow"+y.a.toUpperCase()]},q&&Ii(Et)["overflow"+y.a.toUpperCase()]!=="scroll"&&($e.style["overflow"+y.a.toUpperCase()]="scroll")),xd(h,le,Ht),oe=Hc(h),A=Cr(h,!0),Le=z&&Er(N,te?Nn:rn)(),g?(Ce=[g+y.os2,I+xt+un],Ce.t=le,Gt=g===sn?jc(h,y)+I+xt:0,Gt&&(Ce.push(y.d,Gt+un),le.style.flexBasis!=="auto"&&(le.style.flexBasis=Gt+un)),Fo(Ce),xn&&ft.forEach(function(it){it.pin===xn&&it.vars.pinSpacing!==!1&&(it._subPinOffset=!0)}),z&&K(me)):(Gt=jc(h,y),Gt&&le.style.flexBasis!=="auto"&&(le.style.flexBasis=Gt+un)),z&&(j={top:A.top+(te?X-ne:Le)+un,left:A.left+(te?Le:X-ne)+un,boxSizing:"border-box",position:"fixed"},j[zs]=j["max"+No]=Math.ceil(A.width)+un,j[ks]=j["max"+Dd]=Math.ceil(A.height)+un,j[Pi]=j[Pi+el]=j[Pi+Qa]=j[Pi+tl]=j[Pi+ja]="0",j[sn]=Ht[sn],j[sn+el]=Ht[sn+el],j[sn+Qa]=Ht[sn+Qa],j[sn+tl]=Ht[sn+tl],j[sn+ja]=Ht[sn+ja],J=B1(E,j,w),jn&&K(0)),i?(Ne=i._initted,dd(1),i.render(i.duration(),!0,!0),tt=we(y.a)-Pe+I+xt,qe=Math.abs(I-tt)>1,z&&qe&&J.splice(J.length-2,2),i.render(0,!0,!0),Ne||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),dd(0)):tt=I,$e&&($e.value?$e.style["overflow"+y.a.toUpperCase()]=$e.value:$e.style.removeProperty("overflow-"+y.a));else if(d&&K()&&!S)for(A=d.parentNode;A&&A!==Et;)A._pinOffset&&(ne-=A._pinOffset,L-=A._pinOffset),A=A.parentNode;Be&&Be.forEach(function(it){return it.revert(!1,!0)}),D.start=ne,D.end=L,Ke=ae=jn?me:K(),!S&&!jn&&(Ke<me&&K(me),D.scroll.rec=0),D.revert(!1,!0),ee=Bn(),ie&&(O=-1,ie.restart(!0)),On=0,i&&F&&(i._initted||_e)&&i.progress()!==_e&&i.progress(_e||0,!0).render(i.time(),!0,!0),(_t||Q!==D.progress||S||_||i&&!i._initted)&&(i&&!F&&(i._initted||Q||i.vars.immediateRender!==!1)&&i.totalProgress(S&&ne<-.001&&!Q?He.utils.normalize(ne,L,0):Q,!0),D.progress=_t||(Ke-ne)/I===Q?0:Q),h&&g&&(le._pinOffset=Math.round(D.progress*tt)),U&&U.invalidate(),isNaN(Qe)||(Qe-=He.getProperty(B,y.p),Ze-=He.getProperty(ye,y.p),Wc(B,y,Qe),Wc(Te,y,Qe-(Ve||0)),Wc(ye,y,Ze),Wc(ue,y,Ze-(Ve||0))),_t&&!jn&&D.update(),u&&!jn&&!Ae&&(Ae=!0,u(D),Ae=!1)}},D.getVelocity=function(){return(K()-ae)/(Bn()-qa)*1e3||0},D.endAnimation=function(){Xa(D.callbackAnimation),i&&(U?U.progress(1):i.paused()?F||Xa(i,D.direction<0,1):Xa(i,i.reversed()))},D.labelToScroll=function(ve){return i&&i.labels&&(ne||D.refresh()||ne)+i.labels[ve]/i.duration()*I||0},D.getTrailing=function(ve){var Xe=ft.indexOf(D),Oe=D.direction>0?ft.slice(0,Xe).reverse():ft.slice(Xe+1);return(xi(ve)?Oe.filter(function(Ve){return Ve.vars.preventOverlaps===ve}):Oe).filter(function(Ve){return D.direction>0?Ve.end<=ne:Ve.start>=L})},D.update=function(ve,Xe,Oe){if(!(S&&!Oe&&!ve)){var Ve=jn===!0?me:D.scroll(),et=ve?0:(Ve-ne)/I,We=et<0?0:et>1?1:et||0,at=D.progress,_t,ct,xt,ut,ln,Tt,xn,Wn;if(Xe&&(ae=Ke,Ke=S?K():Ve,x&&(xe=re,re=i&&!F?i.totalProgress():We)),p&&h&&!On&&!Oc&&Di&&(!We&&ne<Ve+(Ve-ae)/(Bn()-qa)*p?We=1e-4:We===1&&L>Ve+(Ve-ae)/(Bn()-qa)*p&&(We=.9999)),We!==at&&D.enabled){if(_t=D.isActive=!!We&&We<1,ct=!!at&&at<1,Tt=_t!==ct,ln=Tt||!!We!=!!at,D.direction=We>at?1:-1,D.progress=We,ln&&!On&&(xt=We&&!at?0:We===1?1:at===1?2:3,F&&(ut=!Tt&&C[xt+1]!=="none"&&C[xt+1]||C[xt],Wn=i&&(ut==="complete"||ut==="reset"||ut in i))),M&&(Tt||Wn)&&(Wn||f||!i)&&(zn(M)?M(D):D.getTrailing(M).forEach(function(X){return X.endAnimation()})),F||(U&&!On&&!Oc?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",We,i._tTime/i._tDur):(U.vars.totalProgress=We,U.invalidate().restart())):i&&i.totalProgress(We,!!(On&&(ee||ve)))),h){if(ve&&g&&(le.style[g+y.os2]=Me),!z)Ee(Za(Pe+tt*We));else if(ln){if(xn=!ve&&We>at&&L+1>Ve&&Ve+1>=sr(N,y),w)if(!ve&&(_t||xn)){var Gt=Cr(h,!0),Ht=Ve-ne;J0(h,Et,Gt.top+(y===rn?Ht:0)+un,Gt.left+(y===rn?0:Ht)+un)}else J0(h,le);Fo(_t||xn?J:oe),qe&&We<1&&_t||Ee(Pe+(We===1&&!xn?tt:0))}}x&&!ge.tween&&!On&&!Oc&&ie.restart(!0),a&&(Tt||v&&We&&(We<1||!pd))&&il(a.targets).forEach(function(X){return X.classList[_t||v?"add":"remove"](a.className)}),o&&!F&&!ve&&o(D),ln&&!On?(F&&(Wn&&(ut==="complete"?i.pause().totalProgress(1):ut==="reset"?i.restart(!0).pause():ut==="restart"?i.restart(!0):i[ut]()),o&&o(D)),(Tt||!pd)&&(c&&Tt&&gd(D,c),Y[xt]&&gd(D,Y[xt]),v&&(We===1?D.kill(!1,1):Y[xt]=0),Tt||(xt=We===1?1:3,Y[xt]&&gd(D,Y[xt]))),P&&!_t&&Math.abs(D.getVelocity())>(Ja(P)?P:2500)&&(Xa(D.callbackAnimation),U?U.progress(1):Xa(i,ut==="reverse"?1:!We,1))):F&&o&&!On&&o(D)}if(Ue){var A=S?Ve/S.duration()*(S._caScrollDist||0):Ve;Je(A+(B._isFlipped?1:0)),Ue(A)}ze&&ze(-Ve/S.duration()*(S._caScrollDist||0))}},D.enable=function(ve,Xe){D.enabled||(D.enabled=!0,yn(N,"resize",$a),q||yn(N,"scroll",Io),$&&yn(r,"refreshInit",$),ve!==!1&&(D.progress=Q=0,Ke=ae=O=K()),Xe!==!1&&D.refresh())},D.getTween=function(ve){return ve&&ge?ge.tween:U},D.setPositions=function(ve,Xe,Oe,Ve){if(S){var et=S.scrollTrigger,We=S.duration(),at=et.end-et.start;ve=et.start+at*ve/We,Xe=et.start+at*Xe/We}D.refresh(!1,!1,{start:k0(ve,Oe&&!!D._startClamp),end:k0(Xe,Oe&&!!D._endClamp)},Ve),D.update()},D.adjustPinSpacing=function(ve){if(Ce&&ve){var Xe=Ce.indexOf(y.d)+1;Ce[Xe]=parseFloat(Ce[Xe])+ve+un,Ce[1]=parseFloat(Ce[1])+ve+un,Fo(Ce)}},D.disable=function(ve,Xe){if(D.enabled&&(ve!==!1&&D.revert(!0,!0),D.enabled=D.isActive=!1,Xe||U&&U.pause(),me=0,ke&&(ke.uncache=1),$&&vn(r,"refreshInit",$),ie&&(ie.pause(),ge.tween&&ge.tween.kill()&&(ge.tween=0)),!q)){for(var Oe=ft.length;Oe--;)if(ft[Oe].scroller===N&&ft[Oe]!==D)return;vn(N,"resize",$a),q||vn(N,"scroll",Io)}},D.kill=function(ve,Xe){D.disable(ve,Xe),U&&!Xe&&U.kill(),l&&delete Td[l];var Oe=ft.indexOf(D);Oe>=0&&ft.splice(Oe,1),Oe===Qn&&Zc>0&&Qn--,Oe=0,ft.forEach(function(Ve){return Ve.scroller===D.scroller&&(Oe=1)}),Oe||jn||(D.scroll.rec=0),i&&(i.scrollTrigger=null,ve&&i.revert({kill:!1}),Xe||i.kill()),Te&&[Te,ue,B,ye].forEach(function(Ve){return Ve.parentNode&&Ve.parentNode.removeChild(Ve)}),nl===D&&(nl=0),h&&(ke&&(ke.uncache=1),Oe=0,ft.forEach(function(Ve){return Ve.pin===h&&Oe++}),Oe||(ke.spacer=0)),n.onKill&&n.onKill(D)},ft.push(D),D.enable(!1,!1),Re&&Re(D),i&&i.add&&!I){var Ie=D.update;D.update=function(){D.update=Ie,ht.cache++,ne||L||D.refresh()},He.delayedCall(.01,D.update),I=.01,ne=L=0}else D.refresh();h&&F1()},r.register=function(n){return Do||(He=n||sg(),rg()&&window.document&&r.enable(),Do=Ya),Do},r.defaults=function(n){if(n)for(var i in n)Vc[i]=n[i];return Vc},r.disable=function(n,i){Ya=0,ft.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(dt,"wheel",Io),vn(Lt,"scroll",Io),clearInterval(Nc),vn(Lt,"touchcancel",rr),vn(Et,"touchstart",rr),zc(vn,Lt,"pointerdown,touchstart,mousedown",V0),zc(vn,Lt,"pointerup,touchend,mouseup",G0),Kc.kill(),Bc(vn);for(var s=0;s<ht.length;s+=3)kc(vn,ht[s],ht[s+1]),kc(vn,ht[s],ht[s+2])},r.enable=function(){if(dt=window,Lt=document,vi=Lt.documentElement,Et=Lt.body,He&&(il=He.utils.toArray,Ka=He.utils.clamp,bd=He.core.context||rr,dd=He.core.suppressOverwrites||rr,Cd=dt.history.scrollRestoration||"auto",wd=dt.pageYOffset||0,He.core.globals("ScrollTrigger",r),Et)){Ya=1,Uo=document.createElement("div"),Uo.style.height="100vh",Uo.style.position="absolute",pg(),C1(),jt.register(He),r.isTouch=jt.isTouch,ss=jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Md=jt.isTouch===1,yn(dt,"wheel",Io),Ad=[dt,Lt,vi,Et],He.matchMedia?(r.matchMedia=function(c){var u=He.matchMedia(),f;for(f in c)u.add(f,c[f]);return u},He.addEventListener("matchMediaInit",function(){return Ud()}),He.addEventListener("matchMediaRevert",function(){return fg()}),He.addEventListener("matchMedia",function(){Bs(0,1),Ws("matchMedia")}),He.matchMedia().add("(orientation: portrait)",function(){return _d(),_d})):console.warn("Requires GSAP 3.11.0 or later"),_d(),yn(Lt,"scroll",Io);var n=Et.hasAttribute("style"),i=Et.style,s=i.borderTopStyle,o=He.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Cr(Et),rn.m=Math.round(a.top+rn.sc())||0,Nn.m=Math.round(a.left+Nn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Et.setAttribute("style",""),Et.removeAttribute("style")),Nc=setInterval(X0,250),He.delayedCall(.5,function(){return Oc=0}),yn(Lt,"touchcancel",rr),yn(Et,"touchstart",rr),zc(yn,Lt,"pointerdown,touchstart,mousedown",V0),zc(yn,Lt,"pointerup,touchend,mouseup",G0),yd=He.utils.checkPrefix("transform"),Jc.push(yd),Do=Bn(),Kc=He.delayedCall(.2,Bs).pause(),Lo=[Lt,"visibilitychange",function(){var c=dt.innerWidth,u=dt.innerHeight;Lt.hidden?(O0=c,B0=u):(O0!==c||B0!==u)&&$a()},Lt,"DOMContentLoaded",Bs,dt,"load",Bs,dt,"resize",$a],Bc(yn),ft.forEach(function(c){return c.enable(0,1)}),l=0;l<ht.length;l+=3)kc(vn,ht[l],ht[l+1]),kc(vn,ht[l],ht[l+2])}},r.config=function(n){"limitCallbacks"in n&&(pd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Nc)||(Nc=i)&&setInterval(X0,i),"ignoreMobileResize"in n&&(Md=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Bc(vn)||Bc(yn,n.autoRefreshEvents||"none"),tg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=$n(n),o=ht.indexOf(s),a=Gs(s);~o&&ht.splice(o,a?6:2),i&&(a?Wi.unshift(dt,i,Et,i,vi,i):Wi.unshift(s,i))},r.clearMatchMedia=function(n){ft.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(xi(n)?$n(n):n).getBoundingClientRect(),a=o[s?zs:ks]*i||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},r.positionInViewport=function(n,i,s){xi(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[s?zs:ks],l=i==null?a/2:i in eu?eu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},r.killAll=function(n){if(ft.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Hs.killAll||[];Hs={},i.forEach(function(s){return s()})}},r}();rt.version="3.13.0";rt.saveStyles=function(r){return r?il(r).forEach(function(e){if(e&&e.style){var t=_i.indexOf(e);t>=0&&_i.splice(t,5),_i.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),He.core.getCache(e),bd())}}):_i};rt.revert=function(r,e){return Ud(!r,e)};rt.create=function(r,e){return new rt(r,e)};rt.refresh=function(r){return r?$a(!0):(Do||rt.register())&&Bs(!0)};rt.update=function(r){return++ht.cache&&Rr(r===!0?2:0)};rt.clearScrollMemory=dg;rt.maxScroll=function(r,e){return sr(r,e?Nn:rn)};rt.getScrollFunc=function(r,e){return Er($n(r),e?Nn:rn)};rt.getById=function(r){return Td[r]};rt.getAll=function(){return ft.filter(function(r){return r.vars.id!=="ScrollSmoother"})};rt.isScrolling=function(){return!!Di};rt.snapDirectional=Ld;rt.addEventListener=function(r,e){var t=Hs[r]||(Hs[r]=[]);~t.indexOf(e)||t.push(e)};rt.removeEventListener=function(r,e){var t=Hs[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};rt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],d=[],h=He.delayedCall(i,function(){u(f,d),f=[],d=[]}).pause();return function(g){f.length||h.restart(!0),f.push(g.trigger),d.push(g),s<=f.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&zn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return zn(s)&&(s=s(),yn(rt,"refresh",function(){return s=e.batchMax()})),il(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(rt.create(c))}),t};var K0=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},vd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(jt.isTouch?" pinch-zoom":""):"none",e===vi&&r(Et,t)},Xc={auto:1,scroll:1},k1=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||He.core.getCache(s),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Et&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Xc[(l=Ii(s)).overflowY]||Xc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Gs(s)&&(Xc[(l=Ii(s)).overflowY]||Xc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},gg=function(e,t,n,i){return jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&k1,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&yn(Lt,jt.eventTypes[0],j0,!1,!0)},onDisable:function(){return vn(Lt,jt.eventTypes[0],j0,!0)}})},V1=/(input|label|select|textarea)/i,Q0,j0=function(e){var t=V1.test(e.target.tagName);(t||Q0)&&(e._gsapAllow=!0,Q0=t)},G1=function(e){Os(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=$n(e.target)||vi,u=He.core.globals().ScrollSmoother,f=u&&u.get(),d=ss&&(e.content&&$n(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=Er(c,rn),g=Er(c,Nn),_=1,p=(jt.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,m=0,b=zn(i)?function(){return i(a)}:function(){return i||2.8},v,x,w=gg(c,e.type,!0,s),T=function(){return x=!1},S=rr,P=rr,M=function(){l=sr(c,rn),P=Ka(ss?1:0,l),n&&(S=Ka(0,sr(c,Nn))),v=Vs},y=function(){d._gsap.y=Za(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},F=function(){if(x){requestAnimationFrame(T);var R=Za(a.deltaY/2),k=P(h.v-R);if(d&&k!==h.v+h.offset){h.offset=k-h.v;var D=Za((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",d._gsap.y=D+"px",h.cacheID=ht.cache,Rr()}return!0}h.offset&&y(),x=!0},N,V,q,z,Y=function(){M(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return d&&He.set(d,{y:"+=0"}),e.ignoreCheck=function(C){return ss&&C.type==="touchmove"&&F(C)||_>1.05&&C.type!=="touchstart"||a.isGesturing||C.touches&&C.touches.length>1},e.onPress=function(){x=!1;var C=_;_=Za((dt.visualViewport&&dt.visualViewport.scale||1)/p),N.pause(),C!==_&&vd(c,_>1.01?!0:n?!1:"x"),V=g(),q=h(),M(),v=Vs},e.onRelease=e.onGestureStart=function(C,R){if(h.offset&&y(),!R)z.restart(!0);else{ht.cache++;var k=b(),D,$;n&&(D=g(),$=D+k*.05*-C.velocityX/.227,k*=K0(g,D,$,sr(c,Nn)),N.vars.scrollX=S($)),D=h(),$=D+k*.05*-C.velocityY/.227,k*=K0(h,D,$,sr(c,rn)),N.vars.scrollY=P($),N.invalidate().duration(k).play(.01),(ss&&N.vars.scrollY>=l||D>=l-1)&&He.to({},{onUpdate:Y,duration:k})}o&&o(C)},e.onWheel=function(){N._ts&&N.pause(),Bn()-m>1e3&&(v=0,m=Bn())},e.onChange=function(C,R,k,D,$){if(Vs!==v&&M(),R&&n&&g(S(D[2]===R?V+(C.startX-C.x):g()+R-D[1])),k){h.offset&&y();var ce=$[2]===k,he=ce?q+C.startY-C.y:h()+k-$[1],O=P(he);ce&&he!==O&&(q+=O-he),h(O)}(k||R)&&Rr()},e.onEnable=function(){vd(c,n?!1:"x"),rt.addEventListener("refresh",Y),yn(dt,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),w.enable()},e.onDisable=function(){vd(c,!0),vn(dt,"resize",Y),rt.removeEventListener("refresh",Y),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new jt(e),a.iOS=ss,ss&&!h()&&h(1),ss&&He.ticker.add(rr),z=a._dc,N=He.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:mg(h,h(),function(){return N.pause()})},onUpdate:Rr,onComplete:z.vars.onComplete}),a};rt.sort=function(r){if(zn(r))return ft.sort(r);var e=dt.pageYOffset||0;return rt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ft.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};rt.observe=function(r){return new jt(r)};rt.normalizeScroll=function(r){if(typeof r>"u")return Kn;if(r===!0&&Kn)return Kn.enable();if(r===!1){Kn&&Kn.kill(),Kn=r;return}var e=r instanceof jt?r:G1(r);return Kn&&Kn.target===e.target&&Kn.kill(),Gs(e.target)&&(Kn=e),e};rt.core={_getVelocityProp:Fc,_inputObserver:gg,_scrollers:ht,_proxies:Wi,bridge:{ss:function(){Di||Ws("scrollStart"),Di=Bn()},ref:function(){return On}}};sg()&&He.registerPlugin(rt);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var th="174";var Gg=0,xp=1,Hg=2;var vp=1,nh=2,pr=3,zr=0,ti=1,hi=2,Wr=0,Ks=1,Gl=2,yp=3,Mp=4,Wg=5,ds=100,Xg=101,qg=102,Yg=103,Zg=104,Jg=200,$g=201,Kg=202,Qg=203,Au=204,Cu=205,jg=206,e_=207,t_=208,n_=209,i_=210,r_=211,s_=212,o_=213,a_=214,ih=0,rh=1,sh=2,Qs=3,oh=4,ah=5,lh=6,ch=7,bp=0,l_=1,c_=2,Xr=0,u_=1,h_=2,f_=3,d_=4,p_=5,m_=6,g_=7;var Sp=300,so=301,oo=302,fa=303,uh=304,Hl=306,cr=1e3,fs=1001,Ru=1002,ui=1003,__=1004;var Wl=1005;var bn=1006,hh=1007;var xs=1008,Xl=1008,mr=1009,Tp=1010,wp=1011,da=1012,fh=1013,vs=1014,gr=1015,pa=1016,dh=1017,ph=1018,ao=1020,Ep=35902,Ap=1021,Cp=1022,Bi=1023,Rp=1024,Pp=1025,$s=1026,js=1027,ql=1028,mh=1029,ma=1030,gh=1031;var _h=1033,Yl=33776,Zl=33777,Jl=33778,$l=33779,xh=35840,vh=35841,yh=35842,Mh=35843,bh=36196,Sh=37492,Th=37496,wh=37808,Eh=37809,Ah=37810,Ch=37811,Rh=37812,Ph=37813,Ih=37814,Dh=37815,Lh=37816,Uh=37817,Fh=37818,Nh=37819,Oh=37820,Bh=37821,Kl=36492,zh=36494,kh=36495,Ip=36283,Vh=36284,Gh=36285,Hh=36286;var pl=2300,Pu=2301,Eu=2302,lp=2400,cp=2401,up=2402;var x_=3200,v_=3201;var Dp=0,y_=1,qr="",Pn="srgb",eo="srgb-linear",ml="linear",Ct="srgb";var Js=7680;var hp=519,M_=512,b_=513,S_=514,Lp=515,T_=516,w_=517,E_=518,A_=519,Iu=35044;var Up="300 es",lr=2e3,gl=2001;var kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fd=Math.PI/180,Du=180/Math.PI;function Nr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function mt(r,e,t){return Math.max(e,Math.min(t,r))}function H1(r,e){return(r%e+e)%e}function Nd(r,e,t){return(1-t)*r+t*e}function ar(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],_=i[0],p=i[3],m=i[6],b=i[1],v=i[4],x=i[7],w=i[2],T=i[5],S=i[8];return s[0]=o*_+a*b+l*w,s[3]=o*p+a*v+l*T,s[6]=o*m+a*x+l*S,s[1]=c*_+u*b+f*w,s[4]=c*p+u*v+f*T,s[7]=c*m+u*x+f*S,s[2]=d*_+h*b+g*w,s[5]=d*p+h*v+g*T,s[8]=d*m+h*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,g=t*f+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Od.makeScale(e,t)),this}rotate(e){return this.premultiply(Od.makeRotation(-e)),this}translate(e,t){return this.premultiply(Od.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Od=new ot;function Fp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _l(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function C_(){let r=_l("canvas");return r.style.display="block",r}var _g={};function ys(r){r in _g||(_g[r]=!0,console.warn(r))}function R_(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function P_(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function I_(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xg=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vg=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W1(){let r={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ct&&(i.r=Or(i.r),i.g=Or(i.g),i.b=Or(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(i.r=ea(i.r),i.g=ea(i.g),i.b=ea(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qr?ml:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[eo]:{primaries:e,whitePoint:n,transfer:ml,toXYZ:xg,fromXYZ:vg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:xg,fromXYZ:vg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),r}var bt=W1();function Or(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ea(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Oo,Lu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oo===void 0&&(Oo=_l("canvas")),Oo.width=e.width,Oo.height=e.height;let n=Oo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_l("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Or(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Or(t[n]/255)*255):t[n]=Or(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X1=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Bd(i[o].image)):s.push(Bd(i[o]))}else s=Bd(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Lu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var q1=0,In=class r extends kr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=fs,i=fs,s=bn,o=xs,a=Bi,l=mr,c=r.DEFAULT_ANISOTROPY,u=qr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Nr(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Sp;In.DEFAULT_ANISOTROPY=1;var Yt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(h+1)/2,w=(m+1)/2,T=(u+d)/4,S=(f+_)/4,P=(g+p)/4;return v>x&&v>w?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=S/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=P/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=S/s,i=P/s),this.set(n,i,s,t),this}let b=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(f-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uu=class extends kr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new In(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Uu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xl=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ui,this.minFilter=ui,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ui,this.minFilter=ui,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==h||u!==g){let p=1-a,m=l*d+c*h+u*g+f*_,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,m*b);p=Math.sin(p*T)/w,a=Math.sin(a*T)/w}let x=a*b;if(l=l*p+d*x,c=c*p+h*x,u=u*p+g*x,f=f*p+_*x,p===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-a*h,e[t+2]=c*g+u*h+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),d=l(n/2),h=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zd.copy(this).projectOnVector(e),this.sub(zd)}reflect(e){return this.sub(zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zd=new G,yg=new Zi,ps=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(s,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nu.copy(n.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sl),iu.subVectors(this.max,sl),Bo.subVectors(e.a,sl),zo.subVectors(e.b,sl),ko.subVectors(e.c,sl),os.subVectors(zo,Bo),as.subVectors(ko,zo),Xs.subVectors(Bo,ko);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Xs.z,Xs.y,os.z,0,-os.x,as.z,0,-as.x,Xs.z,0,-Xs.x,-os.y,os.x,0,-as.y,as.x,0,-Xs.y,Xs.x,0];return!kd(t,Bo,zo,ko,iu)||(t=[1,0,0,0,1,0,0,0,1],!kd(t,Bo,zo,ko,iu))?!1:(ru.crossVectors(os,as),t=[ru.x,ru.y,ru.z],kd(t,Bo,zo,ko,iu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pr=[new G,new G,new G,new G,new G,new G,new G,new G],Xi=new G,nu=new ps,Bo=new G,zo=new G,ko=new G,os=new G,as=new G,Xs=new G,sl=new G,iu=new G,ru=new G,qs=new G;function kd(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){qs.fromArray(r,s);let a=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Y1=new ps,ol=new G,Vd=new G,ia=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ol.subVectors(e,this.center);let t=ol.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ol,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ol.copy(e.center).add(Vd)),this.expandByPoint(ol.copy(e.center).sub(Vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ir=new G,Gd=new G,su=new G,ls=new G,Hd=new G,ou=new G,Wd=new G,Fu=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gd.copy(e).add(t).multiplyScalar(.5),su.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(Gd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(su),a=ls.dot(this.direction),l=-ls.dot(su),c=ls.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Gd).addScaledVector(su,d),h}intersectSphere(e,t){Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),i=Ir.dot(Ir)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,i,s){Hd.subVectors(t,e),ou.subVectors(n,e),Wd.crossVectors(Hd,ou);let o=this.direction.dot(Wd),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);let l=a*this.direction.dot(ou.crossVectors(ls,ou));if(l<0)return null;let c=a*this.direction.dot(Hd.cross(ls));if(c<0||l+c>o)return null;let u=-a*ls.dot(Wd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class r{constructor(e,t,n,i,s,o,a,l,c,u,f,d,h,g,_,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,f,d,h,g,_,p)}set(e,t,n,i,s,o,a,l,c,u,f,d,h,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vo.setFromMatrixColumn(e,0).length(),s=1/Vo.setFromMatrixColumn(e,1).length(),o=1/Vo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,g=c*u,_=c*f;t[0]=d+_*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,g=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,h=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=o*l,h=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z1,e,J1)}lookAt(e,t,n){let i=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),cs.crossVectors(n,yi),cs.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),cs.crossVectors(n,yi)),cs.normalize(),au.crossVectors(yi,cs),i[0]=cs.x,i[4]=au.x,i[8]=yi.x,i[1]=cs.y,i[5]=au.y,i[9]=yi.y,i[2]=cs.z,i[6]=au.z,i[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],_=n[6],p=n[10],m=n[14],b=n[3],v=n[7],x=n[11],w=n[15],T=i[0],S=i[4],P=i[8],M=i[12],y=i[1],F=i[5],N=i[9],V=i[13],q=i[2],z=i[6],Y=i[10],C=i[14],R=i[3],k=i[7],D=i[11],$=i[15];return s[0]=o*T+a*y+l*q+c*R,s[4]=o*S+a*F+l*z+c*k,s[8]=o*P+a*N+l*Y+c*D,s[12]=o*M+a*V+l*C+c*$,s[1]=u*T+f*y+d*q+h*R,s[5]=u*S+f*F+d*z+h*k,s[9]=u*P+f*N+d*Y+h*D,s[13]=u*M+f*V+d*C+h*$,s[2]=g*T+_*y+p*q+m*R,s[6]=g*S+_*F+p*z+m*k,s[10]=g*P+_*N+p*Y+m*D,s[14]=g*M+_*V+p*C+m*$,s[3]=b*T+v*y+x*q+w*R,s[7]=b*S+v*F+x*z+w*k,s[11]=b*P+v*N+x*Y+w*D,s[15]=b*M+v*V+x*C+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+s*l*f-i*c*f-s*a*d+n*c*d+i*a*h-n*l*h)+_*(+t*l*h-t*c*d+s*o*d-i*o*h+i*c*u-s*l*u)+p*(+t*c*f-t*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+m*(-i*a*u-t*l*f+t*a*d+i*o*f-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],_=e[13],p=e[14],m=e[15],b=f*p*c-_*d*c+_*l*h-a*p*h-f*l*m+a*d*m,v=g*d*c-u*p*c-g*l*h+o*p*h+u*l*m-o*d*m,x=u*_*c-g*f*c+g*a*h-o*_*h-u*a*m+o*f*m,w=g*f*l-u*_*l-g*a*d+o*_*d+u*a*p-o*f*p,T=t*b+n*v+i*x+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=b*S,e[1]=(_*d*s-f*p*s-_*i*h+n*p*h+f*i*m-n*d*m)*S,e[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*S,e[3]=(f*l*s-a*d*s-f*i*c+n*d*c+a*i*h-n*l*h)*S,e[4]=v*S,e[5]=(u*p*s-g*d*s+g*i*h-t*p*h-u*i*m+t*d*m)*S,e[6]=(g*l*s-o*p*s-g*i*c+t*p*c+o*i*m-t*l*m)*S,e[7]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*h+t*l*h)*S,e[8]=x*S,e[9]=(g*f*s-u*_*s-g*n*h+t*_*h+u*n*m-t*f*m)*S,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*m+t*a*m)*S,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*S,e[12]=w*S,e[13]=(u*_*i-g*f*i+g*n*d-t*_*d-u*n*p+t*f*p)*S,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*S,e[15]=(o*f*i-u*a*i+u*n*l-t*f*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,g=s*f,_=o*u,p=o*f,m=a*f,b=l*c,v=l*u,x=l*f,w=n.x,T=n.y,S=n.z;return i[0]=(1-(_+m))*w,i[1]=(h+x)*w,i[2]=(g-v)*w,i[3]=0,i[4]=(h-x)*T,i[5]=(1-(d+m))*T,i[6]=(p+b)*T,i[7]=0,i[8]=(g+v)*S,i[9]=(p-b)*S,i[10]=(1-(d+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Vo.set(i[0],i[1],i[2]).length(),o=Vo.set(i[4],i[5],i[6]).length(),a=Vo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],qi.copy(this);let c=1/s,u=1/o,f=1/a;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=u,qi.elements[5]*=u,qi.elements[6]*=u,qi.elements[8]*=f,qi.elements[9]*=f,qi.elements[10]*=f,t.setFromRotationMatrix(qi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=lr){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),h,g;if(a===lr)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===gl)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=lr){let l=this.elements,c=1/(t-e),u=1/(n-i),f=1/(o-s),d=(t+e)*c,h=(n+i)*u,g,_;if(a===lr)g=(o+s)*f,_=-2*f;else if(a===gl)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vo=new G,qi=new Bt,Z1=new G(0,0,0),J1=new G(1,1,1),cs=new G,au=new G,yi=new G,Mg=new Bt,bg=new Zi,Ji=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bg.setFromEuler(this),this.setFromQuaternion(bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var vl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$1=0,Sg=new G,Go=new Zi,Dr=new Bt,lu=new G,al=new G,K1=new G,Q1=new Zi,Tg=new G(1,0,0),wg=new G(0,1,0),Eg=new G(0,0,1),Ag={type:"added"},j1={type:"removed"},Ho={type:"childadded",child:null},Xd={type:"childremoved",child:null},Dn=class r extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new G,t=new Ji,n=new Zi,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ot}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.multiply(Go),this}rotateOnWorldAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.premultiply(Go),this}rotateX(e){return this.rotateOnAxis(Tg,e)}rotateY(e){return this.rotateOnAxis(wg,e)}rotateZ(e){return this.rotateOnAxis(Eg,e)}translateOnAxis(e,t){return Sg.copy(e).applyQuaternion(this.quaternion),this.position.add(Sg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tg,e)}translateY(e){return this.translateOnAxis(wg,e)}translateZ(e){return this.translateOnAxis(Eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lu.copy(e):lu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(al,lu,this.up):Dr.lookAt(lu,al,this.up),this.quaternion.setFromRotationMatrix(Dr),i&&(Dr.extractRotation(i.matrixWorld),Go.setFromRotationMatrix(Dr),this.quaternion.premultiply(Go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ag),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j1),Xd.child=e,this.dispatchEvent(Xd),Xd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ag),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,e,K1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,Q1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Dn.DEFAULT_UP=new G(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new G,Lr=new G,qd=new G,Ur=new G,Wo=new G,Xo=new G,Cg=new G,Yd=new G,Zd=new G,Jd=new G,$d=new Yt,Kd=new Yt,Qd=new Yt,Fr=class r{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yi.subVectors(e,t),i.cross(Yi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Yi.subVectors(i,t),Lr.subVectors(n,t),qd.subVectors(e,t);let o=Yi.dot(Yi),a=Yi.dot(Lr),l=Yi.dot(qd),c=Lr.dot(Lr),u=Lr.dot(qd),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ur)===null?!1:Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ur.x),l.addScaledVector(o,Ur.y),l.addScaledVector(a,Ur.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return $d.setScalar(0),Kd.setScalar(0),Qd.setScalar(0),$d.fromBufferAttribute(e,t),Kd.fromBufferAttribute(e,n),Qd.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector($d,s.x),o.addScaledVector(Kd,s.y),o.addScaledVector(Qd,s.z),o}static isFrontFacing(e,t,n,i){return Yi.subVectors(n,t),Lr.subVectors(e,t),Yi.cross(Lr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),Yi.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Wo.subVectors(i,n),Xo.subVectors(s,n),Yd.subVectors(e,n);let l=Wo.dot(Yd),c=Xo.dot(Yd);if(l<=0&&c<=0)return t.copy(n);Zd.subVectors(e,i);let u=Wo.dot(Zd),f=Xo.dot(Zd);if(u>=0&&f<=u)return t.copy(i);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Wo,o);Jd.subVectors(e,s);let h=Wo.dot(Jd),g=Xo.dot(Jd);if(g>=0&&h<=g)return t.copy(s);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Xo,a);let p=u*g-h*f;if(p<=0&&f-u>=0&&h-g>=0)return Cg.subVectors(s,i),a=(f-u)/(f-u+(h-g)),t.copy(i).addScaledVector(Cg,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Wo,o).addScaledVector(Xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},D_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},cu={h:0,s:0,l:0};function jd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=H1(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=jd(o,s,e+1/3),this.g=jd(o,s,e),this.b=jd(o,s,e-1/3)}return bt.toWorkingColorSpace(this,i),this}setStyle(e,t=Pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let n=D_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return bt.fromWorkingColorSpace(Vn.copy(this),e),Math.round(mt(Vn.r*255,0,255))*65536+Math.round(mt(Vn.g*255,0,255))*256+Math.round(mt(Vn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace(Vn.copy(this),t);let n=Vn.r,i=Vn.g,s=Vn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Pn){bt.fromWorkingColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,i=Vn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(cu);let n=Nd(us.h,cu.h,t),i=Nd(us.s,cu.s,t),s=Nd(us.l,cu.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new gt;gt.NAMES=D_;var ey=0,ur=class extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Ks,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Au,this.blendDst=Cu,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==zr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Au&&(n.blendSrc=this.blendSrc),this.blendDst!==Cu&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hr=class extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new G,uu=new Se,ty=0,fn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ty++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=gr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uu.fromBufferAttribute(this,t),uu.applyMatrix3(e),this.setXY(t,uu.x,uu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}};var yl=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ml=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ny=0,Li=new Bt,ep=new Dn,qo=new G,Mi=new ps,ll=new ps,Mn=new G,an=class r extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?Ml:yl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,n){return Li.makeTranslation(e,t,n),this.applyMatrix4(Li),this}scale(e,t,n){return Li.makeScale(e,t,n),this.applyMatrix4(Li),this}lookAt(e){return ep.lookAt(e),ep.updateMatrix(),this.applyMatrix4(ep.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ll.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Mi.min,ll.min),Mi.expandByPoint(Mn),Mn.addVectors(Mi.max,ll.max),Mi.expandByPoint(Mn)):(Mi.expandByPoint(ll.min),Mi.expandByPoint(ll.max))}Mi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(qo.fromBufferAttribute(e,c),Mn.add(qo)),i=Math.max(i,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new G,l[P]=new G;let c=new G,u=new G,f=new G,d=new Se,h=new Se,g=new Se,_=new G,p=new G;function m(P,M,y){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),d.fromBufferAttribute(s,P),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),u.sub(c),f.sub(c),h.sub(d),g.sub(d);let F=1/(h.x*g.y-g.x*h.y);isFinite(F)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(F),p.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(F),a[P].add(_),a[M].add(_),a[y].add(_),l[P].add(p),l[M].add(p),l[y].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,M=b.length;P<M;++P){let y=b[P],F=y.start,N=y.count;for(let V=F,q=F+N;V<q;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new G,x=new G,w=new G,T=new G;function S(P){w.fromBufferAttribute(i,P),T.copy(w);let M=a[P];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(T,M);let F=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,F)}for(let P=0,M=b.length;P<M;++P){let y=b[P],F=y.start,N=y.count;for(let V=F,q=F+N;V<q;V+=3)S(e.getX(V+0)),S(e.getX(V+1)),S(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,f=new G;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[h++]}return new fn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rg=new Bt,Ys=new Fu,hu=new ia,Pg=new G,fu=new G,du=new G,pu=new G,tp=new G,mu=new G,Ig=new G,gu=new G,zt=class extends Dn{constructor(e=new an,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){mu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(tp.fromBufferAttribute(f,e),o?mu.addScaledVector(tp,u):mu.addScaledVector(tp.sub(t),u))}t.add(mu)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(s),Ys.copy(e.ray).recast(e.near),!(hu.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(hu,Pg)===null||Ys.origin.distanceToSquared(Pg)>(e.far-e.near)**2))&&(Rg.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(Rg),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],b=Math.max(p.start,h.start),v=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=b,w=v;x<w;x+=3){let T=a.getX(x),S=a.getX(x+1),P=a.getX(x+2);i=_u(this,m,e,n,c,u,f,T,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let p=g,m=_;p<m;p+=3){let b=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=_u(this,o,e,n,c,u,f,b,v,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],b=Math.max(p.start,h.start),v=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=b,w=v;x<w;x+=3){let T=x,S=x+1,P=x+2;i=_u(this,m,e,n,c,u,f,T,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=g,m=_;p<m;p+=3){let b=p,v=p+1,x=p+2;i=_u(this,o,e,n,c,u,f,b,v,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function iy(r,e,t,n,i,s,o,a){let l;if(e.side===ti?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===zr,a),l===null)return null;gu.copy(a),gu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(gu);return c<t.near||c>t.far?null:{distance:c,point:gu.clone(),object:r}}function _u(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,fu),r.getVertexPosition(l,du),r.getVertexPosition(c,pu);let u=iy(r,e,t,n,fu,du,pu,Ig);if(u){let f=new G;Fr.getBarycoord(Ig,fu,du,pu,f),i&&(u.uv=Fr.getInterpolatedAttribute(i,a,l,c,f,new Se)),s&&(u.uv1=Fr.getInterpolatedAttribute(s,a,l,c,f,new Se)),o&&(u.normal=Fr.getInterpolatedAttribute(o,a,l,c,f,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Fr.getNormal(fu,du,pu,d.normal),u.face=d,u.barycoord=f}return u}var Ni=class r extends an{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function g(_,p,m,b,v,x,w,T,S,P,M){let y=x/S,F=w/P,N=x/2,V=w/2,q=T/2,z=S+1,Y=P+1,C=0,R=0,k=new G;for(let D=0;D<Y;D++){let $=D*F-V;for(let ce=0;ce<z;ce++){let he=ce*y-N;k[_]=he*b,k[p]=$*v,k[m]=q,c.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[m]=T>0?1:-1,u.push(k.x,k.y,k.z),f.push(ce/S),f.push(1-D/P),C+=1}}for(let D=0;D<P;D++)for(let $=0;$<S;$++){let ce=d+$+z*D,he=d+$+z*(D+1),O=d+($+1)+z*(D+1),ee=d+($+1)+z*D;l.push(ce,he,ee),l.push(he,O,ee),R+=6}a.addGroup(h,R,M),h+=R,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gn(r){let e={};for(let t=0;t<r.length;t++){let n=lo(r[t]);for(let i in n)e[i]=n[i]}return e}function ry(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Np(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var L_={clone:lo,merge:Gn},sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sy,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=ry(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bl=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=lr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new G,Dg=new Se,Lg=new Se,hn=class extends bl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Du*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Du*2*Math.atan(Math.tan(Fd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,Lg),t.subVectors(Lg,Dg)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fd*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yo=-90,Zo=1,Nu=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Yo,Zo,e,t);i.layers=this.layers,this.add(i);let s=new hn(Yo,Zo,e,t);s.layers=this.layers,this.add(s);let o=new hn(Yo,Zo,e,t);o.layers=this.layers,this.add(o);let a=new hn(Yo,Zo,e,t);a.layers=this.layers,this.add(a);let l=new hn(Yo,Zo,e,t);l.layers=this.layers,this.add(l);let c=new hn(Yo,Zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===lr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sl=class extends In{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:so,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ou=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ni(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:Wr});s.uniforms.tEquirect.value=t;let o=new zt(i,s),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=bn),new Nu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Ui=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Vr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=Nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new G,sa=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ar(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ar(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ar(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ar(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oa=class extends ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jo,cl=new G,$o=new G,Ko=new G,Qo=new Se,ul=new Se,U_=new Bt,xu=new G,hl=new G,vu=new G,Ug=new Se,np=new Se,Fg=new Se,wl=class extends Dn{constructor(e=new oa){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new an;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tl(t,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new sa(n,3,0,!1)),Jo.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=Jo,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$o.setFromMatrixScale(this.matrixWorld),U_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$o.multiplyScalar(-Ko.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;yu(xu.set(-.5,-.5,0),Ko,o,$o,i,s),yu(hl.set(.5,-.5,0),Ko,o,$o,i,s),yu(vu.set(.5,.5,0),Ko,o,$o,i,s),Ug.set(0,0),np.set(1,0),Fg.set(1,1);let a=e.ray.intersectTriangle(xu,hl,vu,!1,cl);if(a===null&&(yu(hl.set(-.5,.5,0),Ko,o,$o,i,s),np.set(0,1),a=e.ray.intersectTriangle(xu,vu,hl,!1,cl),a===null))return;let l=e.ray.origin.distanceTo(cl);l<e.near||l>e.far||t.push({distance:l,point:cl.clone(),uv:Fr.getInterpolation(cl,xu,hl,vu,Ug,np,Fg,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yu(r,e,t,n,i,s){Qo.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ul.x=s*Qo.x-i*Qo.y,ul.y=i*Qo.x+s*Qo.y):ul.copy(Qo),r.copy(e),r.x+=ul.x,r.y+=ul.y,r.applyMatrix4(U_)}var $i=class extends In{constructor(e=null,t=1,n=1,i,s,o,a,l,c=ui,u=ui,f,d){super(null,o,a,l,c,u,i,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ip=new G,ly=new G,cy=new ot,or=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ip.subVectors(n,t).cross(ly.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ip),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cy.getNormalMatrix(e),i=this.coplanarPoint(ip).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new ia,Mu=new G,aa=class{constructor(e=new or,t=new or,n=new or,i=new or,s=new or,o=new or){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lr){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],f=i[6],d=i[7],h=i[8],g=i[9],_=i[10],p=i[11],m=i[12],b=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,p-h,x-m).normalize(),n[1].setComponents(l+s,d+c,p+h,x+m).normalize(),n[2].setComponents(l+o,d+u,p+g,x+b).normalize(),n[3].setComponents(l-o,d-u,p-g,x-b).normalize(),n[4].setComponents(l-a,d-f,p-_,x-v).normalize(),t===lr)n[5].setComponents(l+a,d+f,p+_,x+v).normalize();else if(t===gl)n[5].setComponents(a,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mu.x=i.normal.x>0?e.max.x:e.min.x,Mu.y=i.normal.y>0?e.max.y:e.min.y,Mu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends In{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends In{constructor(e,t,n,i,s,o,a,l,c,u=$s){if(u!==$s&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$s&&(n=vs),n===void 0&&u===js&&(n=ao),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,h=(o-u)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Se:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,i=[],s=[],o=[],a=new G,l=new Bt;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(mt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],h*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},la=class extends bi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bu=class extends la{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Op(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,i(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var bu=new G,rp=new Op,sp=new Op,op=new Op,ca=class extends bi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(bu.subVectors(i[0],i[1]).add(i[0]),c=bu);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(bu.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),rp.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,_,p),sp.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,_,p),op.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(rp.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),sp.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),op.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(rp.calc(l),sp.calc(l),op.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ng(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function uy(r,e){let t=1-r;return t*t*e}function hy(r,e){return 2*(1-r)*r*e}function fy(r,e){return r*r*e}function fl(r,e,t,n){return uy(r,e)+hy(r,t)+fy(r,n)}function dy(r,e){let t=1-r;return t*t*t*e}function py(r,e){let t=1-r;return 3*t*t*r*e}function my(r,e){return 3*(1-r)*r*r*e}function gy(r,e){return r*r*r*e}function dl(r,e,t,n,i){return dy(r,e)+py(r,t)+my(r,n)+gy(r,i)}var Al=class extends bi{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(dl(e,i.x,s.x,o.x,a.x),dl(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zu=class extends bi{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(dl(e,i.x,s.x,o.x,a.x),dl(e,i.y,s.y,o.y,a.y),dl(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends bi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ku=class extends bi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends bi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(fl(e,i.x,s.x,o.x),fl(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends bi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(fl(e,i.x,s.x,o.x),fl(e,i.y,s.y,o.y),fl(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Ng(a,l.x,c.x,u.x,f.x),Ng(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:Bu,CatmullRomCurve3:ca,CubicBezierCurve:Al,CubicBezierCurve3:zu,EllipseCurve:la,LineCurve:Cl,LineCurve3:ku,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:Pl,SplineCurve:Il}),Gu=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Vu[i.type]().fromJSON(i))}return this}},to=class extends Gu{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Rl(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Al(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new la(e,t,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Gr=class r extends an{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],d=[],h=[],g=0,_=[],p=n/2,m=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(h,2));function b(){let x=new G,w=new G,T=0,S=(t-e)/n;for(let P=0;P<=s;P++){let M=[],y=P/s,F=y*(t-e)+e;for(let N=0;N<=i;N++){let V=N/i,q=V*l+a,z=Math.sin(q),Y=Math.cos(q);w.x=F*z,w.y=-y*n+p,w.z=F*Y,f.push(w.x,w.y,w.z),x.set(z,S,Y).normalize(),d.push(x.x,x.y,x.z),h.push(V,1-y),M.push(g++)}_.push(M)}for(let P=0;P<i;P++)for(let M=0;M<s;M++){let y=_[M][P],F=_[M+1][P],N=_[M+1][P+1],V=_[M][P+1];(e>0||M!==0)&&(u.push(y,F,V),T+=3),(t>0||M!==s-1)&&(u.push(F,N,V),T+=3)}c.addGroup(m,T,0),m+=T}function v(x){let w=g,T=new Se,S=new G,P=0,M=x===!0?e:t,y=x===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,p*y,0),d.push(0,y,0),h.push(.5,.5),g++;let F=g;for(let N=0;N<=i;N++){let q=N/i*l+a,z=Math.cos(q),Y=Math.sin(q);S.x=M*Y,S.y=p*y,S.z=M*z,f.push(S.x,S.y,S.z),d.push(0,y,0),T.x=z*.5+.5,T.y=Y*.5*y+.5,h.push(T.x,T.y),g++}for(let N=0;N<i;N++){let V=w+N,q=F+N;x===!0?u.push(q,q+1,V):u.push(q+1,q,V),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fr=class extends to{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new to().fromJSON(i))}return this}},fp=class{static triangulate(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,o=F_(e,0,s,n,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,u,f,d,h,g;if(i&&(o=My(e,t,o,n)),e.length>80*n){l=u=e[0],c=f=e[1];for(let _=n;_<s;_+=n)d=e[_],h=e[_+1],d<l&&(l=d),h<c&&(c=h),d>u&&(u=d),h>f&&(f=h);g=Math.max(u-l,f-c),g=g!==0?32767/g:0}return Dl(o,a,n,l,c,g,0),a}};function F_(r,e,t,n,i){let s,o;if(i===Dy(r,e,t,n)>0)for(s=e;s<t;s+=n)o=Og(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=Og(s,r[s],r[s+1],o);return o&&Wh(o,o.next)&&(Ul(o),o=o.next),o}function no(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Wh(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ul(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dl(r,e,t,n,i,s,o){if(!r)return;!o&&s&&Ey(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?xy(r,n,i,s):_y(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Ul(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=vy(no(r),e,t),Dl(r,e,t,n,i,s,2)):o===2&&yy(r,e,t,n,i,s):Dl(no(r),e,t,n,i,s,1);break}}}function _y(r){let e=r.prev,t=r,n=r.next;if(qt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,h=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&jo(i,a,s,l,o,c,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xy(r,e,t,n){let i=r.prev,s=r,o=r.next;if(qt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,d=o.y,h=a<l?a<c?a:c:l<c?l:c,g=u<f?u<d?u:d:f<d?f:d,_=a>l?a>c?a:c:l>c?l:c,p=u>f?u>d?u:d:f>d?f:d,m=dp(h,g,e,t,n),b=dp(_,p,e,t,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&jo(a,u,l,f,c,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=h&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&jo(a,u,l,f,c,d,x.x,x.y)&&qt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&jo(a,u,l,f,c,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=h&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&jo(a,u,l,f,c,d,x.x,x.y)&&qt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vy(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Wh(i,s)&&N_(i,n,n.next,s)&&Ll(i,s)&&Ll(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ul(n),Ul(n.next),n=r=s),n=n.next}while(n!==r);return no(n)}function yy(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ry(o,a)){let l=O_(o,a);o=no(o,o.next),l=no(l,l.next),Dl(o,e,t,n,i,s,0),Dl(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function My(r,e,t,n){let i=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=F_(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Cy(c));for(i.sort(by),s=0;s<i.length;s++)t=Sy(i[s],t);return t}function by(r,e){return r.x-e.x}function Sy(r,e){let t=Ty(r,e);if(!t)return e;let n=O_(t,r);return no(n,n.next),no(t,t.next)}function Ty(r,e){let t=e,n=-1/0,i,s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,f;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&jo(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(s-t.x),Ll(t,r)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&wy(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function wy(r,e){return qt(r.prev,r,e.prev)<0&&qt(e.next,r,r.next)<0}function Ey(r,e,t,n){let i=r;do i.z===0&&(i.z=dp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Ay(i)}function Ay(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function dp(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Cy(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function jo(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Ry(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Py(r,e)&&(Ll(r,e)&&Ll(e,r)&&Iy(r,e)&&(qt(r.prev,r,e.prev)||qt(r,e.prev,e))||Wh(r,e)&&qt(r.prev,r,r.next)>0&&qt(e.prev,e,e.next)>0)}function qt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Wh(r,e){return r.x===e.x&&r.y===e.y}function N_(r,e,t,n){let i=Tu(qt(r,e,t)),s=Tu(qt(r,e,n)),o=Tu(qt(t,n,r)),a=Tu(qt(t,n,e));return!!(i!==s&&o!==a||i===0&&Su(r,t,e)||s===0&&Su(r,n,e)||o===0&&Su(t,r,n)||a===0&&Su(t,e,n))}function Su(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Tu(r){return r>0?1:r<0?-1:0}function Py(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&N_(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ll(r,e){return qt(r.prev,r,r.next)<0?qt(r,e,r.next)>=0&&qt(r,r.prev,e)>=0:qt(r,e,r.prev)<0||qt(r,r.next,e)<0}function Iy(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function O_(r,e){let t=new pp(r.i,r.x,r.y),n=new pp(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Og(r,e,t,n){let i=new pp(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ul(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function pp(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dy(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Br=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Bg(e),zg(n,e);let o=e.length;t.forEach(Bg);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,zg(n,t[l]);let a=fp.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Bg(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function zg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Fl=class r extends an{constructor(e=new fr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Rt(i,3)),this.setAttribute("uv",new Rt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ly,v,x=!1,w,T,S,P;m&&(v=m.getSpacedPoints(u),x=!0,d=!1,w=m.computeFrenetFrames(u,!1),T=new G,S=new G,P=new G),d||(p=0,h=0,g=0,_=0);let M=a.extractPoints(c),y=M.shape,F=M.holes;if(!Br.isClockWise(y)){y=y.reverse();for(let ae=0,ne=F.length;ae<ne;ae++){let L=F[ae];Br.isClockWise(L)&&(F[ae]=L.reverse())}}let V=Br.triangulateShape(y,F),q=y;for(let ae=0,ne=F.length;ae<ne;ae++){let L=F[ae];y=y.concat(L)}function z(ae,ne,L){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ne,L)}let Y=y.length,C=V.length;function R(ae,ne,L){let Te,ue,B,ye=ae.x-ne.x,Ge=ae.y-ne.y,Ae=L.x-ae.x,I=L.y-ae.y,E=ye*ye+Ge*Ge,J=ye*I-Ge*Ae;if(Math.abs(J)>Number.EPSILON){let oe=Math.sqrt(E),le=Math.sqrt(Ae*Ae+I*I),se=ne.x-Ge/oe,we=ne.y+ye/oe,Ee=L.x-I/le,Pe=L.y+Ae/le,tt=((Ee-se)*I-(Pe-we)*Ae)/(ye*I-Ge*Ae);Te=se+ye*tt-ae.x,ue=we+Ge*tt-ae.y;let Me=Te*Te+ue*ue;if(Me<=2)return new Se(Te,ue);B=Math.sqrt(Me/2)}else{let oe=!1;ye>Number.EPSILON?Ae>Number.EPSILON&&(oe=!0):ye<-Number.EPSILON?Ae<-Number.EPSILON&&(oe=!0):Math.sign(Ge)===Math.sign(I)&&(oe=!0),oe?(Te=-Ge,ue=ye,B=Math.sqrt(E)):(Te=ye,ue=Ge,B=Math.sqrt(E/2))}return new Se(Te/B,ue/B)}let k=[];for(let ae=0,ne=q.length,L=ne-1,Te=ae+1;ae<ne;ae++,L++,Te++)L===ne&&(L=0),Te===ne&&(Te=0),k[ae]=R(q[ae],q[L],q[Te]);let D=[],$,ce=k.concat();for(let ae=0,ne=F.length;ae<ne;ae++){let L=F[ae];$=[];for(let Te=0,ue=L.length,B=ue-1,ye=Te+1;Te<ue;Te++,B++,ye++)B===ue&&(B=0),ye===ue&&(ye=0),$[Te]=R(L[Te],L[B],L[ye]);D.push($),ce=ce.concat($)}for(let ae=0;ae<p;ae++){let ne=ae/p,L=h*Math.cos(ne*Math.PI/2),Te=g*Math.sin(ne*Math.PI/2)+_;for(let ue=0,B=q.length;ue<B;ue++){let ye=z(q[ue],k[ue],Te);K(ye.x,ye.y,-L)}for(let ue=0,B=F.length;ue<B;ue++){let ye=F[ue];$=D[ue];for(let Ge=0,Ae=ye.length;Ge<Ae;Ge++){let I=z(ye[Ge],$[Ge],Te);K(I.x,I.y,-L)}}}let he=g+_;for(let ae=0;ae<Y;ae++){let ne=d?z(y[ae],ce[ae],he):y[ae];x?(S.copy(w.normals[0]).multiplyScalar(ne.x),T.copy(w.binormals[0]).multiplyScalar(ne.y),P.copy(v[0]).add(S).add(T),K(P.x,P.y,P.z)):K(ne.x,ne.y,0)}for(let ae=1;ae<=u;ae++)for(let ne=0;ne<Y;ne++){let L=d?z(y[ne],ce[ne],he):y[ne];x?(S.copy(w.normals[ae]).multiplyScalar(L.x),T.copy(w.binormals[ae]).multiplyScalar(L.y),P.copy(v[ae]).add(S).add(T),K(P.x,P.y,P.z)):K(L.x,L.y,f/u*ae)}for(let ae=p-1;ae>=0;ae--){let ne=ae/p,L=h*Math.cos(ne*Math.PI/2),Te=g*Math.sin(ne*Math.PI/2)+_;for(let ue=0,B=q.length;ue<B;ue++){let ye=z(q[ue],k[ue],Te);K(ye.x,ye.y,f+L)}for(let ue=0,B=F.length;ue<B;ue++){let ye=F[ue];$=D[ue];for(let Ge=0,Ae=ye.length;Ge<Ae;Ge++){let I=z(ye[Ge],$[Ge],Te);x?K(I.x,I.y+v[u-1].y,v[u-1].x+L):K(I.x,I.y,f+L)}}}O(),ee();function O(){let ae=i.length/3;if(d){let ne=0,L=Y*ne;for(let Te=0;Te<C;Te++){let ue=V[Te];ge(ue[2]+L,ue[1]+L,ue[0]+L)}ne=u+p*2,L=Y*ne;for(let Te=0;Te<C;Te++){let ue=V[Te];ge(ue[0]+L,ue[1]+L,ue[2]+L)}}else{for(let ne=0;ne<C;ne++){let L=V[ne];ge(L[2],L[1],L[0])}for(let ne=0;ne<C;ne++){let L=V[ne];ge(L[0]+Y*u,L[1]+Y*u,L[2]+Y*u)}}n.addGroup(ae,i.length/3-ae,0)}function ee(){let ae=i.length/3,ne=0;Q(q,ne),ne+=q.length;for(let L=0,Te=F.length;L<Te;L++){let ue=F[L];Q(ue,ne),ne+=ue.length}n.addGroup(ae,i.length/3-ae,1)}function Q(ae,ne){let L=ae.length;for(;--L>=0;){let Te=L,ue=L-1;ue<0&&(ue=ae.length-1);for(let B=0,ye=u+p*2;B<ye;B++){let Ge=Y*B,Ae=Y*(B+1),I=ne+Te+Ge,E=ne+ue+Ge,J=ne+ue+Ae,oe=ne+Te+Ae;ke(I,E,J,oe)}}}function K(ae,ne,L){l.push(ae),l.push(ne),l.push(L)}function ge(ae,ne,L){De(ae),De(ne),De(L);let Te=i.length/3,ue=b.generateTopUV(n,i,Te-3,Te-2,Te-1);Ke(ue[0]),Ke(ue[1]),Ke(ue[2])}function ke(ae,ne,L,Te){De(ae),De(ne),De(Te),De(ne),De(L),De(Te);let ue=i.length/3,B=b.generateSideWallUV(n,i,ue-6,ue-3,ue-2,ue-1);Ke(B[0]),Ke(B[1]),Ke(B[3]),Ke(B[1]),Ke(B[2]),Ke(B[3])}function De(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function Ke(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Uy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Vu[i.type]().fromJSON(i)),new r(n,e.options)}},Ly={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Se(s,o),new Se(a,l),new Se(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[i*3],h=e[i*3+1],g=e[i*3+2],_=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-f),new Se(d,1-g),new Se(_,1-m)]:[new Se(a,1-l),new Se(u,1-f),new Se(h,1-g),new Se(p,1-m)]}};function Uy(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dr=class r extends an{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,d=t/l,h=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let b=m*d-o;for(let v=0;v<c;v++){let x=v*f-s;g.push(x,-b,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let v=b+c*m,x=b+c*(m+1),w=b+1+c*(m+1),T=b+1+c*m;h.push(v,x,T),h.push(x,w,T)}this.setIndex(h),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ua=class r extends an{constructor(e=new fr([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(i,3)),this.setAttribute("normal",new Rt(s,3)),this.setAttribute("uv",new Rt(o,2));function c(u){let f=i.length/3,d=u.extractPoints(t),h=d.shape,g=d.holes;Br.isClockWise(h)===!1&&(h=h.reverse());for(let p=0,m=g.length;p<m;p++){let b=g[p];Br.isClockWise(b)===!0&&(g[p]=b.reverse())}let _=Br.triangulateShape(h,g);for(let p=0,m=g.length;p<m;p++){let b=g[p];h=h.concat(b)}for(let p=0,m=h.length;p<m;p++){let b=h[p];i.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let p=0,m=_.length;p<m;p++){let b=_[p],v=b[0]+f,x=b[1]+f,w=b[2]+f;n.push(v,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fy(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function Fy(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var Hr=class r extends an{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new G,d=new G,h=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let b=[],v=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let T=w/t;f.x=-e*Math.cos(i+T*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+T*s)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(T+x,1-v),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=u[m][b+1],x=u[m][b],w=u[m+1][b],T=u[m+1][b+1];(m!==0||o>0)&&h.push(v,x,T),(m!==n-1||l<Math.PI)&&h.push(x,w,T)}this.setIndex(h),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nl=class r extends an{constructor(e=new Pl(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Se,u=new G,f=[],d=[],h=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(h,2));function _(){for(let v=0;v<t;v++)p(v);p(s===!1?t:0),b(),m()}function p(v){u=e.getPointAt(v/t,u);let x=o.normals[v],w=o.binormals[v];for(let T=0;T<=i;T++){let S=T/i*Math.PI*2,P=Math.sin(S),M=-Math.cos(S);l.x=M*x.x+P*w.x,l.y=M*x.y+P*w.y,l.z=M*x.z+P*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=i;x++){let w=(i+1)*(v-1)+(x-1),T=(i+1)*v+(x-1),S=(i+1)*v+x,P=(i+1)*(v-1)+x;g.push(w,T,P),g.push(T,S,P)}}function b(){for(let v=0;v<=t;v++)for(let x=0;x<=i;x++)c.x=v/t,c.y=x/i,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Vu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ol=class extends ur{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new gt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Bl=class extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dp,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hu=class extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wu=class extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wu(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ny(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var io=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xu=class extends io{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lp,endingEnd:lp}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cp:s=e,a=2*t-n;break;case up:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cp:o=e,l=2*n-t;break;case up:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,b=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-h)*p+(1.5+h)*_+.5*g,x=h*p-h*_;for(let w=0;w!==a;++w)s[w]=m*o[u+w]+b*o[c+w]+v*o[l+w]+x*o[f+w];return s}},qu=class extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Yu=class extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wu(t,this.TimeBufferType),this.values=wu(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wu(e.times,Array),values:wu(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pl:t=this.InterpolantFactoryMethodDiscrete;break;case Pu:t=this.InterpolantFactoryMethodLinear;break;case Eu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return Pu;case this.InterpolantFactoryMethodSmooth:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ny(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Eu,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Pu;var gs=class extends Oi{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=pl;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Oi{};Zu.prototype.ValueTypeName="color";var Ju=class extends Oi{};Ju.prototype.ValueTypeName="number";var $u=class extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zi.slerpFlat(s,0,o,c-a,o,c,l);return s}},zl=class extends Oi{InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}};zl.prototype.ValueTypeName="quaternion";zl.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Oi{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=pl;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ku=class extends Oi{};Ku.prototype.ValueTypeName="vector";var Qu=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},B_=new Qu,ju=class{constructor(e){this.manager=e!==void 0?e:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var kl=class extends Dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vl=class extends kl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ap=new Bt,kg=new G,Vg=new G,mp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kg.setFromMatrixPosition(e.matrixWorld),t.position.copy(kg),Vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vg),t.updateMatrixWorld(),ap.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ap)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ro=class extends bl{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gp=class extends mp{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new gp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var eh=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Bp="\\[\\]\\.:\\/",Oy=new RegExp("["+Bp+"]","g"),zp="[^"+Bp+"]",By="[^"+Bp.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",zp),ky=/(WCOD+)?/.source.replace("WCOD",By),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zp),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zp),Hy=new RegExp("^"+zy+ky+Vy+Gy+"$"),Wy=["material","materials","bones","map"],_p=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Oy,"")}static parseTrackName(e){let t=Hy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=_p;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oE=new Float32Array(1);function kp(r,e,t,n){let i=Xy(n);switch(t){case Ap:return r*e;case Rp:return r*e;case Pp:return r*e*2;case ql:return r*e/i.components*i.byteLength;case mh:return r*e/i.components*i.byteLength;case ma:return r*e*2/i.components*i.byteLength;case gh:return r*e*2/i.components*i.byteLength;case Cp:return r*e*3/i.components*i.byteLength;case Bi:return r*e*4/i.components*i.byteLength;case _h:return r*e*4/i.components*i.byteLength;case Yl:case Zl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Jl:case $l:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vh:case Mh:return Math.max(r,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(r,8)*Math.max(e,8)/2;case bh:case Sh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Th:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Kl:case zh:case kh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ip:case Vh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Gh:case Hh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(r){switch(r){case mr:case Tp:return{byteLength:1,components:1};case da:case wp:case pa:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case vs:case fh:case gr:return{byteLength:4,components:1};case Ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lx(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $y(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],_=f[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let _=f[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qy=`#ifdef USE_ALPHAHASH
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
#endif`,jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iM=`#ifdef USE_AOMAP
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
#endif`,rM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sM=`#ifdef USE_BATCHING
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
#endif`,oM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uM=`#ifdef USE_IRIDESCENCE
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
#endif`,hM=`#ifdef USE_BUMPMAP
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
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yM=`#define PI 3.141592653589793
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
} // validated`,MM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,SM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AM="gl_FragColor = linearToOutputTexel( gl_FragColor );",CM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BM=`#ifdef USE_GRADIENTMAP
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
}`,zM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GM=`uniform bool receiveShadow;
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
#endif`,HM=`#ifdef USE_ENVMAP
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
#endif`,WM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZM=`PhysicalMaterial material;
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
#endif`,JM=`struct PhysicalMaterial {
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
}`,$M=`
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
#endif`,KM=`#if defined( RE_IndirectDiffuse )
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ob=`#if defined( USE_POINTS_UV )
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
#endif`,ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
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
#endif`,db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vb=`#ifdef USE_NORMALMAP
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
#endif`,yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fb=`float getShadowMask() {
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
}`,Nb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$b=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kb=`uniform sampler2D t2D;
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`#include <common>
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
}`,iS=`#if DEPTH_PACKING == 3200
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
}`,rS=`#define DISTANCE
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
}`,sS=`#define DISTANCE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`uniform float scale;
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
}`,cS=`uniform vec3 diffuse;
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
}`,uS=`#include <common>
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
}`,hS=`uniform vec3 diffuse;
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
}`,fS=`#define LAMBERT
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
}`,dS=`#define LAMBERT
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
}`,pS=`#define MATCAP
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
}`,mS=`#define MATCAP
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
}`,gS=`#define NORMAL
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
}`,_S=`#define NORMAL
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
}`,xS=`#define PHONG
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
}`,vS=`#define PHONG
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
}`,yS=`#define STANDARD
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
}`,MS=`#define STANDARD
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
}`,bS=`#define TOON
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
}`,SS=`#define TOON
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
}`,TS=`uniform float size;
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
}`,wS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,AS=`uniform vec3 color;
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
}`,CS=`uniform float rotation;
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
}`,RS=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Ky,alphahash_pars_fragment:Qy,alphamap_fragment:jy,alphamap_pars_fragment:eM,alphatest_fragment:tM,alphatest_pars_fragment:nM,aomap_fragment:iM,aomap_pars_fragment:rM,batching_pars_vertex:sM,batching_vertex:oM,begin_vertex:aM,beginnormal_vertex:lM,bsdfs:cM,iridescence_fragment:uM,bumpmap_pars_fragment:hM,clipping_planes_fragment:fM,clipping_planes_pars_fragment:dM,clipping_planes_pars_vertex:pM,clipping_planes_vertex:mM,color_fragment:gM,color_pars_fragment:_M,color_pars_vertex:xM,color_vertex:vM,common:yM,cube_uv_reflection_fragment:MM,defaultnormal_vertex:bM,displacementmap_pars_vertex:SM,displacementmap_vertex:TM,emissivemap_fragment:wM,emissivemap_pars_fragment:EM,colorspace_fragment:AM,colorspace_pars_fragment:CM,envmap_fragment:RM,envmap_common_pars_fragment:PM,envmap_pars_fragment:IM,envmap_pars_vertex:DM,envmap_physical_pars_fragment:HM,envmap_vertex:LM,fog_vertex:UM,fog_pars_vertex:FM,fog_fragment:NM,fog_pars_fragment:OM,gradientmap_pars_fragment:BM,lightmap_pars_fragment:zM,lights_lambert_fragment:kM,lights_lambert_pars_fragment:VM,lights_pars_begin:GM,lights_toon_fragment:WM,lights_toon_pars_fragment:XM,lights_phong_fragment:qM,lights_phong_pars_fragment:YM,lights_physical_fragment:ZM,lights_physical_pars_fragment:JM,lights_fragment_begin:$M,lights_fragment_maps:KM,lights_fragment_end:QM,logdepthbuf_fragment:jM,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:tb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:rb,map_particle_fragment:sb,map_particle_pars_fragment:ob,metalnessmap_fragment:ab,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:hb,morphtarget_pars_vertex:fb,morphtarget_vertex:db,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:_b,normal_vertex:xb,normalmap_pars_fragment:vb,clearcoat_normal_fragment_begin:yb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:bb,iridescence_pars_fragment:Sb,opaque_fragment:Tb,packing:wb,premultiplied_alpha_fragment:Eb,project_vertex:Ab,dithering_fragment:Cb,dithering_pars_fragment:Rb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Ib,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:Lb,shadowmap_vertex:Ub,shadowmask_pars_fragment:Fb,skinbase_vertex:Nb,skinning_pars_vertex:Ob,skinning_vertex:Bb,skinnormal_vertex:zb,specularmap_fragment:kb,specularmap_pars_fragment:Vb,tonemapping_fragment:Gb,tonemapping_pars_fragment:Hb,transmission_fragment:Wb,transmission_pars_fragment:Xb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:Zb,worldpos_vertex:Jb,background_vert:$b,background_frag:Kb,backgroundCube_vert:Qb,backgroundCube_frag:jb,cube_vert:eS,cube_frag:tS,depth_vert:nS,depth_frag:iS,distanceRGBA_vert:rS,distanceRGBA_frag:sS,equirect_vert:oS,equirect_frag:aS,linedashed_vert:lS,linedashed_frag:cS,meshbasic_vert:uS,meshbasic_frag:hS,meshlambert_vert:fS,meshlambert_frag:dS,meshmatcap_vert:pS,meshmatcap_frag:mS,meshnormal_vert:gS,meshnormal_frag:_S,meshphong_vert:xS,meshphong_frag:vS,meshphysical_vert:yS,meshphysical_frag:MS,meshtoon_vert:bS,meshtoon_frag:SS,points_vert:TS,points_frag:wS,shadow_vert:ES,shadow_frag:AS,sprite_vert:CS,sprite_frag:RS},Fe={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},_r={basic:{uniforms:Gn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Gn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Gn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Gn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Gn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Gn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Gn([Fe.points,Fe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Gn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Gn([Fe.common,Fe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Gn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Gn([Fe.sprite,Fe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Gn([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Gn([Fe.lights,Fe.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};_r.physical={uniforms:Gn([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Xh={r:0,b:0,g:0},co=new Ji,PS=new Bt;function IS(r,e,t,n,i,s,o){let a=new gt(0),l=s===!0?0:1,c,u,f=null,d=0,h=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,w=g(v);w===null?m(a,l):w&&w.isColor&&(m(w,1),x=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(v,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===Hl)?(u===void 0&&(u=new zt(new Ni(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:lo(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),co.copy(x.backgroundRotation),co.x*=-1,co.y*=-1,co.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(PS.makeRotationFromEuler(co)),u.material.toneMapped=bt.getTransfer(w.colorSpace)!==Ct,(f!==w||d!==w.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,f=w,d=w.version,h=r.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new zt(new dr(2,2),new Sn({name:"BackgroundMaterial",uniforms:lo(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=bt.getTransfer(w.colorSpace)!==Ct,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,x){v.getRGB(Xh,Np(r)),n.buffers.color.setClear(Xh.r,Xh.g,Xh.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:_,addToRenderList:p,dispose:b}}function DS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(y,F,N,V,q){let z=!1,Y=f(V,N,F);s!==Y&&(s=Y,c(s.object)),z=h(y,V,N,q),z&&g(y,V,N,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(y,F,N,V),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function f(y,F,N){let V=N.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let z=q[F.id];z===void 0&&(z={},q[F.id]=z);let Y=z[V];return Y===void 0&&(Y=d(l()),z[V]=Y),Y}function d(y){let F=[],N=[],V=[];for(let q=0;q<t;q++)F[q]=0,N[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:V,object:y,attributes:{},index:null}}function h(y,F,N,V){let q=s.attributes,z=F.attributes,Y=0,C=N.getAttributes();for(let R in C)if(C[R].location>=0){let D=q[R],$=z[R];if($===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),D===void 0||D.attribute!==$||$&&D.data!==$.data)return!0;Y++}return s.attributesNum!==Y||s.index!==V}function g(y,F,N,V){let q={},z=F.attributes,Y=0,C=N.getAttributes();for(let R in C)if(C[R].location>=0){let D=z[R];D===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(D=y.instanceColor));let $={};$.attribute=D,D&&D.data&&($.data=D.data),q[R]=$,Y++}s.attributes=q,s.attributesNum=Y,s.index=V}function _(){let y=s.newAttributes;for(let F=0,N=y.length;F<N;F++)y[F]=0}function p(y){m(y,0)}function m(y,F){let N=s.newAttributes,V=s.enabledAttributes,q=s.attributeDivisors;N[y]=1,V[y]===0&&(r.enableVertexAttribArray(y),V[y]=1),q[y]!==F&&(r.vertexAttribDivisor(y,F),q[y]=F)}function b(){let y=s.newAttributes,F=s.enabledAttributes;for(let N=0,V=F.length;N<V;N++)F[N]!==y[N]&&(r.disableVertexAttribArray(N),F[N]=0)}function v(y,F,N,V,q,z,Y){Y===!0?r.vertexAttribIPointer(y,F,N,q,z):r.vertexAttribPointer(y,F,N,V,q,z)}function x(y,F,N,V){_();let q=V.attributes,z=N.getAttributes(),Y=F.defaultAttributeValues;for(let C in z){let R=z[C];if(R.location>=0){let k=q[C];if(k===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let D=k.normalized,$=k.itemSize,ce=e.get(k);if(ce===void 0)continue;let he=ce.buffer,O=ce.type,ee=ce.bytesPerElement,Q=O===r.INT||O===r.UNSIGNED_INT||k.gpuType===fh;if(k.isInterleavedBufferAttribute){let K=k.data,ge=K.stride,ke=k.offset;if(K.isInstancedInterleavedBuffer){for(let De=0;De<R.locationSize;De++)m(R.location+De,K.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let De=0;De<R.locationSize;De++)p(R.location+De);r.bindBuffer(r.ARRAY_BUFFER,he);for(let De=0;De<R.locationSize;De++)v(R.location+De,$/R.locationSize,O,D,ge*ee,(ke+$/R.locationSize*De)*ee,Q)}else{if(k.isInstancedBufferAttribute){for(let K=0;K<R.locationSize;K++)m(R.location+K,k.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let K=0;K<R.locationSize;K++)p(R.location+K);r.bindBuffer(r.ARRAY_BUFFER,he);for(let K=0;K<R.locationSize;K++)v(R.location+K,$/R.locationSize,O,D,$*ee,$/R.locationSize*K*ee,Q)}}else if(Y!==void 0){let D=Y[C];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(R.location,D);break;case 3:r.vertexAttrib3fv(R.location,D);break;case 4:r.vertexAttrib4fv(R.location,D);break;default:r.vertexAttrib1fv(R.location,D)}}}}b()}function w(){P();for(let y in n){let F=n[y];for(let N in F){let V=F[N];for(let q in V)u(V[q].object),delete V[q];delete F[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let F=n[y.id];for(let N in F){let V=F[N];for(let q in V)u(V[q].object),delete V[q];delete F[N]}delete n[y.id]}function S(y){for(let F in n){let N=n[F];if(N[y.id]===void 0)continue;let V=N[y.id];for(let q in V)u(V[q].object),delete V[q];delete N[y.id]}}function P(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function LS(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function l(c,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function US(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Bi&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let P=S===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==mr&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==gr&&!P)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function FS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new or,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=r.get(f);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let b=s?0:n,v=b*4,x=m.clippingState||null;l.value=x,x=u(g,d,v,h);for(let w=0;w!==v;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=h+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=h;v!==_;++v,x+=4)o.copy(f[v]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function NS(r){let e=new WeakMap;function t(o,a){return a===fa?o.mapping=so:a===uh&&(o.mapping=oo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fa||a===uh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ou(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var _a=4,z_=[.125,.215,.35,.446,.526,.582],fo=20,Vp=new ro,k_=new gt,Gp=null,Hp=0,Wp=0,Xp=!1,ho=(1+Math.sqrt(5))/2,ga=1/ho,V_=[new G(-ho,ga,0),new G(ho,ga,0),new G(-ga,0,ho),new G(ga,0,ho),new G(0,ho,-ga),new G(0,ho,ga),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],OS=new G,Zh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=OS}=s;Gp=this._renderer.getRenderTarget(),Hp=this._renderer.getActiveCubeFace(),Wp=this._renderer.getActiveMipmapLevel(),Xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gp,Hp,Wp),this._renderer.xr.enabled=Xp,e.scissorTest=!1,qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===so||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gp=this._renderer.getRenderTarget(),Hp=this._renderer.getActiveCubeFace(),Wp=this._renderer.getActiveMipmapLevel(),Xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:pa,format:Bi,colorSpace:eo,depthBuffer:!1},i=G_(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G_(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=BS(s)),this._blurMaterial=zS(s,e,t)}return i}_compileMaterial(e){let t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,Vp)}_sceneToCubeUV(e,t,n,i,s){let l=new hn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(k_),f.toneMapping=Xr,f.autoClear=!1;let g=new hr({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),_=new zt(new Ni,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(k_),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let x=this._cubeSize;qh(i,v*x,b>2?x:0,x,x),f.setRenderTarget(i),p&&f.render(_,l),f.render(e,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===so||e.mapping===oo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=W_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H_());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;qh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Vp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=V_[(i-s-1)%V_.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new zt(this._lodPlanes[i],c),d=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*fo-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):fo;p>fo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fo}`);let m=[],b=0;for(let S=0;S<fo;++S){let P=S/_,M=Math.exp(-P*P/2);m.push(M),S===0?b+=M:S<p&&(b+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[i],w=3*x*(i>v-_a?i-v+_a:0),T=4*(this._cubeSize-x);qh(t,w,T,3*x,2*x),l.setRenderTarget(t),l.render(f,Vp)}};function BS(r){let e=[],t=[],n=[],i=r,s=r-_a+1+z_.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-_a?l=z_[o-r+_a-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,_=3,p=2,m=1,b=new Float32Array(_*g*h),v=new Float32Array(p*g*h),x=new Float32Array(m*g*h);for(let T=0;T<h;T++){let S=T%3*2/3-1,P=T>2?0:-1,M=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];b.set(M,_*g*T),v.set(d,p*g*T);let y=[T,T,T,T,T,T];x.set(y,m*g*T)}let w=new an;w.setAttribute("position",new fn(b,_)),w.setAttribute("uv",new fn(v,p)),w.setAttribute("faceIndex",new fn(x,m)),e.push(w),i>_a&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function G_(r,e,t){let n=new Fi(r,e,t);return n.texture.mapping=Hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qh(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function zS(r,e,t){let n=new Float32Array(fo),i=new G(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:fo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tm(),fragmentShader:`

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
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function H_(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tm(),fragmentShader:`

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
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function W_(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function tm(){return`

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
	`}function kS(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===fa||l===uh,u=l===so||l===oo;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Zh(r)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(t===null&&(t=new Zh(r)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function VS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function GS(r,e,t,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)e.update(d[h],r.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,g=f.attributes.position,_=0;if(h!==null){let b=h.array;_=h.version;for(let v=0,x=b.length;v<x;v+=3){let w=b[v+0],T=b[v+1],S=b[v+2];d.push(w,T,T,S,S,w)}}else if(g!==void 0){let b=g.array;_=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){let w=v+0,T=v+1,S=v+2;d.push(w,T,T,S,S,w)}}else return;let p=new(Fp(d)?Ml:yl)(d,1);p.version=_;let m=s.get(f);m&&e.remove(m),s.set(f,p)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function HS(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,d*o,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=h[m];t.update(p,n,1)}function f(d,h,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,h[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=h[b]*_[b];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function WS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function XS(r,e,t){let n=new WeakMap,i=new Yt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;h===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*f),S=new xl(T,x,w,f);S.type=gr,S.needsUpdate=!0;let P=v*4;for(let y=0;y<f;y++){let F=p[y],N=m[y],V=b[y],q=x*w*4*y;for(let z=0;z<F.count;z++){let Y=z*P;h===!0&&(i.fromBufferAttribute(F,z),T[q+Y+0]=i.x,T[q+Y+1]=i.y,T[q+Y+2]=i.z,T[q+Y+3]=0),g===!0&&(i.fromBufferAttribute(N,z),T[q+Y+4]=i.x,T[q+Y+5]=i.y,T[q+Y+6]=i.z,T[q+Y+7]=0),_===!0&&(i.fromBufferAttribute(V,z),T[q+Y+8]=i.x,T[q+Y+9]=i.y,T[q+Y+10]=i.z,T[q+Y+11]=V.itemSize===4?i.w:1)}}d={count:f,texture:S,size:new Se(x,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function qS(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var cx=new In,X_=new El(1,1),ux=new xl,hx=new na,fx=new Sl,q_=[],Y_=[],Z_=new Float32Array(16),J_=new Float32Array(9),$_=new Float32Array(4);function va(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=q_[i];if(s===void 0&&(s=new Float32Array(i),q_[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function dn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function pn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function $h(r,e){let t=Y_[e];t===void 0&&(t=new Int32Array(e),Y_[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function YS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ZS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;r.uniform2fv(this.addr,e),pn(t,e)}}function JS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;r.uniform3fv(this.addr,e),pn(t,e)}}function $S(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;r.uniform4fv(this.addr,e),pn(t,e)}}function KS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;$_.set(n),r.uniformMatrix2fv(this.addr,!1,$_),pn(t,n)}}function QS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;J_.set(n),r.uniformMatrix3fv(this.addr,!1,J_),pn(t,n)}}function jS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;Z_.set(n),r.uniformMatrix4fv(this.addr,!1,Z_),pn(t,n)}}function eT(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function tT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;r.uniform2iv(this.addr,e),pn(t,e)}}function nT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;r.uniform3iv(this.addr,e),pn(t,e)}}function iT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;r.uniform4iv(this.addr,e),pn(t,e)}}function rT(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function sT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;r.uniform2uiv(this.addr,e),pn(t,e)}}function oT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;r.uniform3uiv(this.addr,e),pn(t,e)}}function aT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;r.uniform4uiv(this.addr,e),pn(t,e)}}function lT(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(X_.compareFunction=Lp,s=X_):s=cx,t.setTexture2D(e||s,i)}function cT(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||hx,i)}function uT(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fx,i)}function hT(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ux,i)}function fT(r){switch(r){case 5126:return YS;case 35664:return ZS;case 35665:return JS;case 35666:return $S;case 35674:return KS;case 35675:return QS;case 35676:return jS;case 5124:case 35670:return eT;case 35667:case 35671:return tT;case 35668:case 35672:return nT;case 35669:case 35673:return iT;case 5125:return rT;case 36294:return sT;case 36295:return oT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return lT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return uT;case 36289:case 36303:case 36311:case 36292:return hT}}function dT(r,e){r.uniform1fv(this.addr,e)}function pT(r,e){let t=va(e,this.size,2);r.uniform2fv(this.addr,t)}function mT(r,e){let t=va(e,this.size,3);r.uniform3fv(this.addr,t)}function gT(r,e){let t=va(e,this.size,4);r.uniform4fv(this.addr,t)}function _T(r,e){let t=va(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xT(r,e){let t=va(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function vT(r,e){let t=va(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function yT(r,e){r.uniform1iv(this.addr,e)}function MT(r,e){r.uniform2iv(this.addr,e)}function bT(r,e){r.uniform3iv(this.addr,e)}function ST(r,e){r.uniform4iv(this.addr,e)}function TT(r,e){r.uniform1uiv(this.addr,e)}function wT(r,e){r.uniform2uiv(this.addr,e)}function ET(r,e){r.uniform3uiv(this.addr,e)}function AT(r,e){r.uniform4uiv(this.addr,e)}function CT(r,e,t){let n=this.cache,i=e.length,s=$h(t,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||cx,s[o])}function RT(r,e,t){let n=this.cache,i=e.length,s=$h(t,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||hx,s[o])}function PT(r,e,t){let n=this.cache,i=e.length,s=$h(t,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fx,s[o])}function IT(r,e,t){let n=this.cache,i=e.length,s=$h(t,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ux,s[o])}function DT(r){switch(r){case 5126:return dT;case 35664:return pT;case 35665:return mT;case 35666:return gT;case 35674:return _T;case 35675:return xT;case 35676:return vT;case 5124:case 35670:return yT;case 35667:case 35671:return MT;case 35668:case 35672:return bT;case 35669:case 35673:return ST;case 5125:return TT;case 36294:return wT;case 36295:return ET;case 36296:return AT;case 35678:case 36198:case 36298:case 36306:case 35682:return CT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return PT;case 36289:case 36303:case 36311:case 36292:return IT}}var Yp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fT(t.type)}},Zp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DT(t.type)}},Jp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},qp=/(\w+)(\])?(\[|\.)?/g;function K_(r,e){r.seq.push(e),r.map[e.id]=e}function LT(r,e,t){let n=r.name,i=n.length;for(qp.lastIndex=0;;){let s=qp.exec(n),o=qp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){K_(t,c===void 0?new Yp(a,r,e):new Zp(a,r,e));break}else{let f=t.map[a];f===void 0&&(f=new Jp(a),K_(t,f)),t=f}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);LT(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Q_(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var UT=37297,FT=0;function NT(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var j_=new ot;function OT(r){bt._getMatrix(j_,bt.workingColorSpace,r);let e=`mat3( ${j_.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(r)){case ml:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ex(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+NT(r.getShaderSource(e),o)}else return i}function BT(r,e){let t=OT(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zT(r,e){let t;switch(e){case u_:t="Linear";break;case h_:t="Reinhard";break;case f_:t="Cineon";break;case d_:t="ACESFilmic";break;case m_:t="AgX";break;case g_:t="Neutral";break;case p_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yh=new G;function kT(){bt.getLuminanceCoefficients(Yh);let r=Yh.x.toFixed(4),e=Yh.y.toFixed(4),t=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function GT(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function HT(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ql(r){return r!==""}function tx(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nx(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WT=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(r){return r.replace(WT,qT)}var XT=new Map;function qT(r,e){let t=lt[e];if(t===void 0){let n=XT.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $p(t)}var YT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ix(r){return r.replace(YT,ZT)}function ZT(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rx(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function JT(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===vp?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===nh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pr&&(e="SHADOWMAP_TYPE_VSM"),e}function $T(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case so:case oo:e="ENVMAP_TYPE_CUBE";break;case Hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function KT(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case oo:e="ENVMAP_MODE_REFRACTION";break}return e}function QT(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case bp:e="ENVMAP_BLENDING_MULTIPLY";break;case l_:e="ENVMAP_BLENDING_MIX";break;case c_:e="ENVMAP_BLENDING_ADD";break}return e}function jT(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ew(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=JT(t),c=$T(t),u=KT(t),f=QT(t),d=jT(t),h=VT(t),g=GT(s),_=i.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ql).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ql).join(`
`),m.length>0&&(m+=`
`)):(p=[rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),m=[rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?lt.tonemapping_pars_fragment:"",t.toneMapping!==Xr?zT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,BT("linearToOutputTexel",t.outputColorSpace),kT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),o=$p(o),o=tx(o,t),o=nx(o,t),a=$p(a),a=tx(a,t),a=nx(a,t),o=ix(o),a=ix(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=b+p+o,x=b+m+a,w=Q_(i,i.VERTEX_SHADER,v),T=Q_(i,i.FRAGMENT_SHADER,x);i.attachShader(_,w),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(F){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_).trim(),V=i.getShaderInfoLog(w).trim(),q=i.getShaderInfoLog(T).trim(),z=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,T);else{let C=ex(i,w,"vertex"),R=ex(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+N+`
`+C+`
`+R)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(V===""||q==="")&&(Y=!1);Y&&(F.diagnostics={runnable:z,programLog:N,vertexShader:{log:V,prefix:p},fragmentShader:{log:q,prefix:m}})}i.deleteShader(w),i.deleteShader(T),P=new xa(i,_),M=HT(i,_)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,UT)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FT++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var tw=0,Kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qp(e),t.set(e,n)),n}},Qp=class{constructor(e){this.id=tw++,this.code=e,this.usedTimes=0}};function nw(r,e,t,n,i,s,o){let a=new vl,l=new Kp,c=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,y,F,N,V){let q=N.fog,z=V.geometry,Y=M.isMeshStandardMaterial?N.environment:null,C=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),R=C&&C.mapping===Hl?C.image.height:null,k=g[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let D=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,$=D!==void 0?D.length:0,ce=0;z.morphAttributes.position!==void 0&&(ce=1),z.morphAttributes.normal!==void 0&&(ce=2),z.morphAttributes.color!==void 0&&(ce=3);let he,O,ee,Q;if(k){let pe=_r[k];he=pe.vertexShader,O=pe.fragmentShader}else he=M.vertexShader,O=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let K=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),ke=V.isInstancedMesh===!0,De=V.isBatchedMesh===!0,Ke=!!M.map,ae=!!M.matcap,ne=!!C,L=!!M.aoMap,Te=!!M.lightMap,ue=!!M.bumpMap,B=!!M.normalMap,ye=!!M.displacementMap,Ge=!!M.emissiveMap,Ae=!!M.metalnessMap,I=!!M.roughnessMap,E=M.anisotropy>0,J=M.clearcoat>0,oe=M.dispersion>0,le=M.iridescence>0,se=M.sheen>0,we=M.transmission>0,Ee=E&&!!M.anisotropyMap,Pe=J&&!!M.clearcoatMap,tt=J&&!!M.clearcoatNormalMap,Me=J&&!!M.clearcoatRoughnessMap,Ce=le&&!!M.iridescenceMap,Je=le&&!!M.iridescenceThicknessMap,qe=se&&!!M.sheenColorMap,Ue=se&&!!M.sheenRoughnessMap,W=!!M.specularMap,re=!!M.specularColorMap,xe=!!M.specularIntensityMap,U=we&&!!M.transmissionMap,fe=we&&!!M.thicknessMap,Z=!!M.gradientMap,ie=!!M.alphaMap,me=M.alphaTest>0,_e=!!M.alphaHash,ze=!!M.extensions,Re=Xr;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=r.toneMapping);let Ye={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:O,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:De,batchingColor:De&&V._colorsTexture!==null,instancing:ke,instancingColor:ke&&V.instanceColor!==null,instancingMorph:ke&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:eo,alphaToCoverage:!!M.alphaToCoverage,map:Ke,matcap:ae,envMap:ne,envMapMode:ne&&C.mapping,envMapCubeUVHeight:R,aoMap:L,lightMap:Te,bumpMap:ue,normalMap:B,displacementMap:d&&ye,emissiveMap:Ge,normalMapObjectSpace:B&&M.normalMapType===y_,normalMapTangentSpace:B&&M.normalMapType===Dp,metalnessMap:Ae,roughnessMap:I,anisotropy:E,anisotropyMap:Ee,clearcoat:J,clearcoatMap:Pe,clearcoatNormalMap:tt,clearcoatRoughnessMap:Me,dispersion:oe,iridescence:le,iridescenceMap:Ce,iridescenceThicknessMap:Je,sheen:se,sheenColorMap:qe,sheenRoughnessMap:Ue,specularMap:W,specularColorMap:re,specularIntensityMap:xe,transmission:we,transmissionMap:U,thicknessMap:fe,gradientMap:Z,opaque:M.transparent===!1&&M.blending===Ks&&M.alphaToCoverage===!1,alphaMap:ie,alphaTest:me,alphaHash:_e,combine:M.combine,mapUv:Ke&&_(M.map.channel),aoMapUv:L&&_(M.aoMap.channel),lightMapUv:Te&&_(M.lightMap.channel),bumpMapUv:ue&&_(M.bumpMap.channel),normalMapUv:B&&_(M.normalMap.channel),displacementMapUv:ye&&_(M.displacementMap.channel),emissiveMapUv:Ge&&_(M.emissiveMap.channel),metalnessMapUv:Ae&&_(M.metalnessMap.channel),roughnessMapUv:I&&_(M.roughnessMap.channel),anisotropyMapUv:Ee&&_(M.anisotropyMap.channel),clearcoatMapUv:Pe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(M.sheenRoughnessMap.channel),specularMapUv:W&&_(M.specularMap.channel),specularColorMapUv:re&&_(M.specularColorMap.channel),specularIntensityMapUv:xe&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:ie&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(B||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(Ke||ie),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ge,skinning:V.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ke&&M.map.isVideoTexture===!0&&bt.getTransfer(M.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ge&&M.emissiveMap.isVideoTexture===!0&&bt.getTransfer(M.emissiveMap.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===hi,flipSided:M.side===ti,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)y.push(F),y.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let y=g[M.type],F;if(y){let N=_r[y];F=L_.clone(N.uniforms)}else F=M.uniforms;return F}function w(M,y){let F;for(let N=0,V=u.length;N<V;N++){let q=u[N];if(q.cacheKey===y){F=q,++F.usedTimes;break}}return F===void 0&&(F=new ew(r,y,M,s),u.push(F)),F}function T(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function S(M){l.remove(M)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:P}}function iw(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function rw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ox(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f,d,h,g,_,p){let m=r[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},r[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=_,m.group=p),e++,m}function a(f,d,h,g,_,p){let m=o(f,d,h,g,_,p);h.transmission>0?n.push(m):h.transparent===!0?i.push(m):t.push(m)}function l(f,d,h,g,_,p){let m=o(f,d,h,g,_,p);h.transmission>0?n.unshift(m):h.transparent===!0?i.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||rw),n.length>1&&n.sort(d||sx),i.length>1&&i.sort(d||sx)}function u(){for(let f=e,d=r.length;f<d;f++){let h=r[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function sw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new ox,r.set(n,[o])):i>=s.length?(o=new ox,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function ow(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new gt};break;case"SpotLight":t={position:new G,direction:new G,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function aw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var lw=0;function cw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function uw(r){let e=new ow,t=aw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let i=new G,s=new Bt,o=new Bt;function a(c){let u=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,g=0,_=0,p=0,m=0,b=0,v=0,x=0,w=0,T=0,S=0;c.sort(cw);for(let M=0,y=c.length;M<y;M++){let F=c[M],N=F.color,V=F.intensity,q=F.distance,z=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=N.r*V,f+=N.g*V,d+=N.b*V;else if(F.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(F.sh.coefficients[Y],V);S++}else if(F.isDirectionalLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let C=F.shadow,R=t.get(F);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,n.directionalShadow[h]=R,n.directionalShadowMap[h]=z,n.directionalShadowMatrix[h]=F.shadow.matrix,b++}n.directional[h]=Y,h++}else if(F.isSpotLight){let Y=e.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(N).multiplyScalar(V),Y.distance=q,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,n.spot[_]=Y;let C=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,C.updateMatrices(F),F.castShadow&&T++),n.spotLightMatrix[_]=C.matrix,F.castShadow){let R=t.get(F);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,n.spotShadow[_]=R,n.spotShadowMap[_]=z,x++}_++}else if(F.isRectAreaLight){let Y=e.get(F);Y.color.copy(N).multiplyScalar(V),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),n.rectArea[p]=Y,p++}else if(F.isPointLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let C=F.shadow,R=t.get(F);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,R.shadowCameraNear=C.camera.near,R.shadowCameraFar=C.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=F.shadow.matrix,v++}n.point[g]=Y,g++}else if(F.isHemisphereLight){let Y=e.get(F);Y.skyColor.copy(F.color).multiplyScalar(V),Y.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[m]=Y,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==h||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==b||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==S)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,P.directionalLength=h,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=b,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=S,n.version=lw++)}function l(c,u){let f=0,d=0,h=0,g=0,_=0,p=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(v.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function ax(r){let e=new uw(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function hw(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new ax(r),e.set(i,[a])):s>=o.length?(a=new ax(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dw=`uniform sampler2D shadow_pass;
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
}`;function pw(r,e,t){let n=new aa,i=new Se,s=new Se,o=new Yt,a=new Hu({depthPacking:v_}),l=new Wu,c={},u=t.maxTextureSize,f={[zr]:ti,[ti]:zr,[hi]:hi},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:fw,fragmentShader:dw}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vp;let m=this.type;this.render=function(T,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Wr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=m!==pr&&this.type===pr,q=m===pr&&this.type!==pr;for(let z=0,Y=T.length;z<Y;z++){let C=T[z],R=C.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);let k=R.getFrameExtents();if(i.multiply(k),s.copy(R.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/k.x),i.x=s.x*k.x,R.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/k.y),i.y=s.y*k.y,R.mapSize.y=s.y)),R.map===null||V===!0||q===!0){let $=this.type!==pr?{minFilter:ui,magFilter:ui}:{};R.map!==null&&R.map.dispose(),R.map=new Fi(i.x,i.y,$),R.map.texture.name=C.name+".shadowMap",R.camera.updateProjectionMatrix()}r.setRenderTarget(R.map),r.clear();let D=R.getViewportCount();for(let $=0;$<D;$++){let ce=R.getViewport($);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),N.viewport(o),R.updateMatrices(C,$),n=R.getFrustum(),x(S,P,R.camera,C,this.type)}R.isPointLightShadow!==!0&&this.type===pr&&b(R,P),R.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(M,y,F)};function b(T,S){let P=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,P,d,_,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,P,h,_,null)}function v(T,S,P,M){let y=null,F=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)y=F;else if(y=P.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=y.uuid,V=S.uuid,q=c[N];q===void 0&&(q={},c[N]=q);let z=q[V];z===void 0&&(z=y.clone(),q[V]=z,S.addEventListener("dispose",w)),y=z}if(y.visible=S.visible,y.wireframe=S.wireframe,M===pr?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:f[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=r.properties.get(y);N.light=P}return y}function x(T,S,P,M,y){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===pr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let V=e.update(T),q=T.material;if(Array.isArray(q)){let z=V.groups;for(let Y=0,C=z.length;Y<C;Y++){let R=z[Y],k=q[R.materialIndex];if(k&&k.visible){let D=v(T,k,M,y);T.onBeforeShadow(r,T,S,P,V,D,R),r.renderBufferDirect(P,null,V,D,T,R),T.onAfterShadow(r,T,S,P,V,D,R)}}}else if(q.visible){let z=v(T,q,M,y);T.onBeforeShadow(r,T,S,P,V,z,null),r.renderBufferDirect(P,null,V,z,T,null),T.onAfterShadow(r,T,S,P,V,z,null)}}let N=T.children;for(let V=0,q=N.length;V<q;V++)x(N[V],S,P,M,y)}function w(T){T.target.removeEventListener("dispose",w);for(let P in c){let M=c[P],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var mw={[ih]:rh,[sh]:lh,[oh]:ch,[Qs]:ah,[rh]:ih,[lh]:sh,[ch]:oh,[ah]:Qs};function gw(r,e){function t(){let U=!1,fe=new Yt,Z=null,ie=new Yt(0,0,0,0);return{setMask:function(me){Z!==me&&!U&&(r.colorMask(me,me,me,me),Z=me)},setLocked:function(me){U=me},setClear:function(me,_e,ze,Re,Ye){Ye===!0&&(me*=Re,_e*=Re,ze*=Re),fe.set(me,_e,ze,Re),ie.equals(fe)===!1&&(r.clearColor(me,_e,ze,Re),ie.copy(fe))},reset:function(){U=!1,Z=null,ie.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,Z=null,ie=null,me=null;return{setReversed:function(_e){if(fe!==_e){let ze=e.get("EXT_clip_control");fe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let Re=me;me=null,this.setClear(Re)}fe=_e},getReversed:function(){return fe},setTest:function(_e){_e?K(r.DEPTH_TEST):ge(r.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!U&&(r.depthMask(_e),Z=_e)},setFunc:function(_e){if(fe&&(_e=mw[_e]),ie!==_e){switch(_e){case ih:r.depthFunc(r.NEVER);break;case rh:r.depthFunc(r.ALWAYS);break;case sh:r.depthFunc(r.LESS);break;case Qs:r.depthFunc(r.LEQUAL);break;case oh:r.depthFunc(r.EQUAL);break;case ah:r.depthFunc(r.GEQUAL);break;case lh:r.depthFunc(r.GREATER);break;case ch:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ie=_e}},setLocked:function(_e){U=_e},setClear:function(_e){me!==_e&&(fe&&(_e=1-_e),r.clearDepth(_e),me=_e)},reset:function(){U=!1,Z=null,ie=null,me=null,fe=!1}}}function i(){let U=!1,fe=null,Z=null,ie=null,me=null,_e=null,ze=null,Re=null,Ye=null;return{setTest:function(pe){U||(pe?K(r.STENCIL_TEST):ge(r.STENCIL_TEST))},setMask:function(pe){fe!==pe&&!U&&(r.stencilMask(pe),fe=pe)},setFunc:function(pe,be,Ie){(Z!==pe||ie!==be||me!==Ie)&&(r.stencilFunc(pe,be,Ie),Z=pe,ie=be,me=Ie)},setOp:function(pe,be,Ie){(_e!==pe||ze!==be||Re!==Ie)&&(r.stencilOp(pe,be,Ie),_e=pe,ze=be,Re=Ie)},setLocked:function(pe){U=pe},setClear:function(pe){Ye!==pe&&(r.clearStencil(pe),Ye=pe)},reset:function(){U=!1,fe=null,Z=null,ie=null,me=null,_e=null,ze=null,Re=null,Ye=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,_=!1,p=null,m=null,b=null,v=null,x=null,w=null,T=null,S=new gt(0,0,0),P=0,M=!1,y=null,F=null,N=null,V=null,q=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,C=0,R=r.getParameter(r.VERSION);R.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(R)[1]),Y=C>=1):R.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),Y=C>=2);let k=null,D={},$=r.getParameter(r.SCISSOR_BOX),ce=r.getParameter(r.VIEWPORT),he=new Yt().fromArray($),O=new Yt().fromArray(ce);function ee(U,fe,Z,ie){let me=new Uint8Array(4),_e=r.createTexture();r.bindTexture(U,_e),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ze=0;ze<Z;ze++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,ie,0,r.RGBA,r.UNSIGNED_BYTE,me):r.texImage2D(fe+ze,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,me);return _e}let Q={};Q[r.TEXTURE_2D]=ee(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc(Qs),ue(!1),B(xp),K(r.CULL_FACE),L(Wr);function K(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function ge(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function ke(U,fe){return f[U]!==fe?(r.bindFramebuffer(U,fe),f[U]=fe,U===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=fe),U===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=fe),!0):!1}function De(U,fe){let Z=h,ie=!1;if(U){Z=d.get(fe),Z===void 0&&(Z=[],d.set(fe,Z));let me=U.textures;if(Z.length!==me.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,ze=me.length;_e<ze;_e++)Z[_e]=r.COLOR_ATTACHMENT0+_e;Z.length=me.length,ie=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,ie=!0);ie&&r.drawBuffers(Z)}function Ke(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let ae={[ds]:r.FUNC_ADD,[Xg]:r.FUNC_SUBTRACT,[qg]:r.FUNC_REVERSE_SUBTRACT};ae[Yg]=r.MIN,ae[Zg]=r.MAX;let ne={[Jg]:r.ZERO,[$g]:r.ONE,[Kg]:r.SRC_COLOR,[Au]:r.SRC_ALPHA,[i_]:r.SRC_ALPHA_SATURATE,[t_]:r.DST_COLOR,[jg]:r.DST_ALPHA,[Qg]:r.ONE_MINUS_SRC_COLOR,[Cu]:r.ONE_MINUS_SRC_ALPHA,[n_]:r.ONE_MINUS_DST_COLOR,[e_]:r.ONE_MINUS_DST_ALPHA,[r_]:r.CONSTANT_COLOR,[s_]:r.ONE_MINUS_CONSTANT_COLOR,[o_]:r.CONSTANT_ALPHA,[a_]:r.ONE_MINUS_CONSTANT_ALPHA};function L(U,fe,Z,ie,me,_e,ze,Re,Ye,pe){if(U===Wr){_===!0&&(ge(r.BLEND),_=!1);return}if(_===!1&&(K(r.BLEND),_=!0),U!==Wg){if(U!==p||pe!==M){if((m!==ds||x!==ds)&&(r.blendEquation(r.FUNC_ADD),m=ds,x=ds),pe)switch(U){case Ks:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gl:r.blendFunc(r.ONE,r.ONE);break;case yp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mp:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ks:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case yp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mp:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,v=null,w=null,T=null,S.set(0,0,0),P=0,p=U,M=pe}return}me=me||fe,_e=_e||Z,ze=ze||ie,(fe!==m||me!==x)&&(r.blendEquationSeparate(ae[fe],ae[me]),m=fe,x=me),(Z!==b||ie!==v||_e!==w||ze!==T)&&(r.blendFuncSeparate(ne[Z],ne[ie],ne[_e],ne[ze]),b=Z,v=ie,w=_e,T=ze),(Re.equals(S)===!1||Ye!==P)&&(r.blendColor(Re.r,Re.g,Re.b,Ye),S.copy(Re),P=Ye),p=U,M=!1}function Te(U,fe){U.side===hi?ge(r.CULL_FACE):K(r.CULL_FACE);let Z=U.side===ti;fe&&(Z=!Z),ue(Z),U.blending===Ks&&U.transparent===!1?L(Wr):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let ie=U.stencilWrite;a.setTest(ie),ie&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):ge(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function B(U){U!==Gg?(K(r.CULL_FACE),U!==F&&(U===xp?r.cullFace(r.BACK):U===Hg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ge(r.CULL_FACE),F=U}function ye(U){U!==N&&(Y&&r.lineWidth(U),N=U)}function Ge(U,fe,Z){U?(K(r.POLYGON_OFFSET_FILL),(V!==fe||q!==Z)&&(r.polygonOffset(fe,Z),V=fe,q=Z)):ge(r.POLYGON_OFFSET_FILL)}function Ae(U){U?K(r.SCISSOR_TEST):ge(r.SCISSOR_TEST)}function I(U){U===void 0&&(U=r.TEXTURE0+z-1),k!==U&&(r.activeTexture(U),k=U)}function E(U,fe,Z){Z===void 0&&(k===null?Z=r.TEXTURE0+z-1:Z=k);let ie=D[Z];ie===void 0&&(ie={type:void 0,texture:void 0},D[Z]=ie),(ie.type!==U||ie.texture!==fe)&&(k!==Z&&(r.activeTexture(Z),k=Z),r.bindTexture(U,fe||Q[U]),ie.type=U,ie.texture=fe)}function J(){let U=D[k];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(U){he.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function Ue(U){O.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function W(U,fe){let Z=c.get(fe);Z===void 0&&(Z=new WeakMap,c.set(fe,Z));let ie=Z.get(U);ie===void 0&&(ie=r.getUniformBlockIndex(fe,U.name),Z.set(U,ie))}function re(U,fe){let ie=c.get(fe).get(U);l.get(fe)!==ie&&(r.uniformBlockBinding(fe,ie,U.__bindingPointIndex),l.set(fe,ie))}function xe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},k=null,D={},f={},d=new WeakMap,h=[],g=null,_=!1,p=null,m=null,b=null,v=null,x=null,w=null,T=null,S=new gt(0,0,0),P=0,M=!1,y=null,F=null,N=null,V=null,q=null,he.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ge,bindFramebuffer:ke,drawBuffers:De,useProgram:Ke,setBlending:L,setMaterial:Te,setFlipSided:ue,setCullFace:B,setLineWidth:ye,setPolygonOffset:Ge,setScissorTest:Ae,activeTexture:I,bindTexture:E,unbindTexture:J,compressedTexImage2D:oe,compressedTexImage3D:le,texImage2D:Ce,texImage3D:Je,updateUBOMapping:W,uniformBlockBinding:re,texStorage2D:tt,texStorage3D:Me,texSubImage2D:se,texSubImage3D:we,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Pe,scissor:qe,viewport:Ue,reset:xe}}function _w(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return h?new OffscreenCanvas(I,E):_l("canvas")}function _(I,E,J){let oe=1,le=Ae(I);if((le.width>J||le.height>J)&&(oe=J/Math.max(le.width,le.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let se=Math.floor(oe*le.width),we=Math.floor(oe*le.height);f===void 0&&(f=g(se,we));let Ee=E?g(se,we):f;return Ee.width=se,Ee.height=we,Ee.getContext("2d").drawImage(I,0,0,se,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+se+"x"+we+")."),Ee}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){r.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,E,J,oe,le=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let se=E;if(E===r.RED&&(J===r.FLOAT&&(se=r.R32F),J===r.HALF_FLOAT&&(se=r.R16F),J===r.UNSIGNED_BYTE&&(se=r.R8)),E===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(se=r.R8UI),J===r.UNSIGNED_SHORT&&(se=r.R16UI),J===r.UNSIGNED_INT&&(se=r.R32UI),J===r.BYTE&&(se=r.R8I),J===r.SHORT&&(se=r.R16I),J===r.INT&&(se=r.R32I)),E===r.RG&&(J===r.FLOAT&&(se=r.RG32F),J===r.HALF_FLOAT&&(se=r.RG16F),J===r.UNSIGNED_BYTE&&(se=r.RG8)),E===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(se=r.RG8UI),J===r.UNSIGNED_SHORT&&(se=r.RG16UI),J===r.UNSIGNED_INT&&(se=r.RG32UI),J===r.BYTE&&(se=r.RG8I),J===r.SHORT&&(se=r.RG16I),J===r.INT&&(se=r.RG32I)),E===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(se=r.RGB8UI),J===r.UNSIGNED_SHORT&&(se=r.RGB16UI),J===r.UNSIGNED_INT&&(se=r.RGB32UI),J===r.BYTE&&(se=r.RGB8I),J===r.SHORT&&(se=r.RGB16I),J===r.INT&&(se=r.RGB32I)),E===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(se=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(se=r.RGBA16UI),J===r.UNSIGNED_INT&&(se=r.RGBA32UI),J===r.BYTE&&(se=r.RGBA8I),J===r.SHORT&&(se=r.RGBA16I),J===r.INT&&(se=r.RGBA32I)),E===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(se=r.RGB9_E5),E===r.RGBA){let we=le?ml:bt.getTransfer(oe);J===r.FLOAT&&(se=r.RGBA32F),J===r.HALF_FLOAT&&(se=r.RGBA16F),J===r.UNSIGNED_BYTE&&(se=we===Ct?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(se=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(se=r.RGB5_A1)}return(se===r.R16F||se===r.R32F||se===r.RG16F||se===r.RG32F||se===r.RGBA16F||se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(I,E){let J;return I?E===null||E===vs||E===ao?J=r.DEPTH24_STENCIL8:E===gr?J=r.DEPTH32F_STENCIL8:E===da&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===vs||E===ao?J=r.DEPTH_COMPONENT24:E===gr?J=r.DEPTH_COMPONENT32F:E===da&&(J=r.DEPTH_COMPONENT16),J}function w(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==ui&&I.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){let E=I.target;E.removeEventListener("dispose",T),P(E),E.isVideoTexture&&u.delete(E)}function S(I){let E=I.target;E.removeEventListener("dispose",S),y(E)}function P(I){let E=n.get(I);if(E.__webglInit===void 0)return;let J=I.source,oe=d.get(J);if(oe){let le=oe[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&M(I),Object.keys(oe).length===0&&d.delete(J)}n.remove(I)}function M(I){let E=n.get(I);r.deleteTexture(E.__webglTexture);let J=I.source,oe=d.get(J);delete oe[E.__cacheKey],o.memory.textures--}function y(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let le=0;le<E.__webglFramebuffer[oe].length;le++)r.deleteFramebuffer(E.__webglFramebuffer[oe][le]);else r.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)r.deleteFramebuffer(E.__webglFramebuffer[oe]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=I.textures;for(let oe=0,le=J.length;oe<le;oe++){let se=n.get(J[oe]);se.__webglTexture&&(r.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(J[oe])}n.remove(I)}let F=0;function N(){F=0}function V(){let I=F;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),F+=1,I}function q(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function z(I,E){let J=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){let oe=I.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(J,I,E);return}}t.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+E)}function Y(I,E){let J=n.get(I);if(I.version>0&&J.__version!==I.version){O(J,I,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+E)}function C(I,E){let J=n.get(I);if(I.version>0&&J.__version!==I.version){O(J,I,E);return}t.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+E)}function R(I,E){let J=n.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+E)}let k={[cr]:r.REPEAT,[fs]:r.CLAMP_TO_EDGE,[Ru]:r.MIRRORED_REPEAT},D={[ui]:r.NEAREST,[__]:r.NEAREST_MIPMAP_NEAREST,[Wl]:r.NEAREST_MIPMAP_LINEAR,[bn]:r.LINEAR,[hh]:r.LINEAR_MIPMAP_NEAREST,[xs]:r.LINEAR_MIPMAP_LINEAR},$={[M_]:r.NEVER,[A_]:r.ALWAYS,[b_]:r.LESS,[Lp]:r.LEQUAL,[S_]:r.EQUAL,[E_]:r.GEQUAL,[T_]:r.GREATER,[w_]:r.NOTEQUAL};function ce(I,E){if(E.type===gr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===hh||E.magFilter===Wl||E.magFilter===xs||E.minFilter===bn||E.minFilter===hh||E.minFilter===Wl||E.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,k[E.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,k[E.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,k[E.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,D[E.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,D[E.minFilter]),E.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ui||E.minFilter!==Wl&&E.minFilter!==xs||E.type===gr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(I,E){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T));let oe=E.source,le=d.get(oe);le===void 0&&(le={},d.set(oe,le));let se=q(E);if(se!==I.__cacheKey){le[se]===void 0&&(le[se]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),le[se].usedTimes++;let we=le[I.__cacheKey];we!==void 0&&(le[I.__cacheKey].usedTimes--,we.usedTimes===0&&M(E)),I.__cacheKey=se,I.__webglTexture=le[se].texture}return J}function O(I,E,J){let oe=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=r.TEXTURE_3D);let le=he(I,E),se=E.source;t.bindTexture(oe,I.__webglTexture,r.TEXTURE0+J);let we=n.get(se);if(se.version!==we.__version||le===!0){t.activeTexture(r.TEXTURE0+J);let Ee=bt.getPrimaries(bt.workingColorSpace),Pe=E.colorSpace===qr?null:bt.getPrimaries(E.colorSpace),tt=E.colorSpace===qr||Ee===Pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Me=_(E.image,!1,i.maxTextureSize);Me=Ge(E,Me);let Ce=s.convert(E.format,E.colorSpace),Je=s.convert(E.type),qe=v(E.internalFormat,Ce,Je,E.colorSpace,E.isVideoTexture);ce(oe,E);let Ue,W=E.mipmaps,re=E.isVideoTexture!==!0,xe=we.__version===void 0||le===!0,U=se.dataReady,fe=w(E,Me);if(E.isDepthTexture)qe=x(E.format===js,E.type),xe&&(re?t.texStorage2D(r.TEXTURE_2D,1,qe,Me.width,Me.height):t.texImage2D(r.TEXTURE_2D,0,qe,Me.width,Me.height,0,Ce,Je,null));else if(E.isDataTexture)if(W.length>0){re&&xe&&t.texStorage2D(r.TEXTURE_2D,fe,qe,W[0].width,W[0].height);for(let Z=0,ie=W.length;Z<ie;Z++)Ue=W[Z],re?U&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ue.width,Ue.height,Ce,Je,Ue.data):t.texImage2D(r.TEXTURE_2D,Z,qe,Ue.width,Ue.height,0,Ce,Je,Ue.data);E.generateMipmaps=!1}else re?(xe&&t.texStorage2D(r.TEXTURE_2D,fe,qe,Me.width,Me.height),U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me.width,Me.height,Ce,Je,Me.data)):t.texImage2D(r.TEXTURE_2D,0,qe,Me.width,Me.height,0,Ce,Je,Me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,qe,W[0].width,W[0].height,Me.depth);for(let Z=0,ie=W.length;Z<ie;Z++)if(Ue=W[Z],E.format!==Bi)if(Ce!==null)if(re){if(U)if(E.layerUpdates.size>0){let me=kp(Ue.width,Ue.height,E.format,E.type);for(let _e of E.layerUpdates){let ze=Ue.data.subarray(_e*me/Ue.data.BYTES_PER_ELEMENT,(_e+1)*me/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,_e,Ue.width,Ue.height,1,Ce,ze)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Ue.width,Ue.height,Me.depth,Ce,Ue.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,qe,Ue.width,Ue.height,Me.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?U&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Ue.width,Ue.height,Me.depth,Ce,Je,Ue.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Z,qe,Ue.width,Ue.height,Me.depth,0,Ce,Je,Ue.data)}else{re&&xe&&t.texStorage2D(r.TEXTURE_2D,fe,qe,W[0].width,W[0].height);for(let Z=0,ie=W.length;Z<ie;Z++)Ue=W[Z],E.format!==Bi?Ce!==null?re?U&&t.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,Ue.width,Ue.height,Ce,Ue.data):t.compressedTexImage2D(r.TEXTURE_2D,Z,qe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?U&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ue.width,Ue.height,Ce,Je,Ue.data):t.texImage2D(r.TEXTURE_2D,Z,qe,Ue.width,Ue.height,0,Ce,Je,Ue.data)}else if(E.isDataArrayTexture)if(re){if(xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,qe,Me.width,Me.height,Me.depth),U)if(E.layerUpdates.size>0){let Z=kp(Me.width,Me.height,E.format,E.type);for(let ie of E.layerUpdates){let me=Me.data.subarray(ie*Z/Me.data.BYTES_PER_ELEMENT,(ie+1)*Z/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,Me.width,Me.height,1,Ce,Je,me)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Je,Me.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,qe,Me.width,Me.height,Me.depth,0,Ce,Je,Me.data);else if(E.isData3DTexture)re?(xe&&t.texStorage3D(r.TEXTURE_3D,fe,qe,Me.width,Me.height,Me.depth),U&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Je,Me.data)):t.texImage3D(r.TEXTURE_3D,0,qe,Me.width,Me.height,Me.depth,0,Ce,Je,Me.data);else if(E.isFramebufferTexture){if(xe)if(re)t.texStorage2D(r.TEXTURE_2D,fe,qe,Me.width,Me.height);else{let Z=Me.width,ie=Me.height;for(let me=0;me<fe;me++)t.texImage2D(r.TEXTURE_2D,me,qe,Z,ie,0,Ce,Je,null),Z>>=1,ie>>=1}}else if(W.length>0){if(re&&xe){let Z=Ae(W[0]);t.texStorage2D(r.TEXTURE_2D,fe,qe,Z.width,Z.height)}for(let Z=0,ie=W.length;Z<ie;Z++)Ue=W[Z],re?U&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ce,Je,Ue):t.texImage2D(r.TEXTURE_2D,Z,qe,Ce,Je,Ue);E.generateMipmaps=!1}else if(re){if(xe){let Z=Ae(Me);t.texStorage2D(r.TEXTURE_2D,fe,qe,Z.width,Z.height)}U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,Je,Me)}else t.texImage2D(r.TEXTURE_2D,0,qe,Ce,Je,Me);p(E)&&m(oe),we.__version=se.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ee(I,E,J){if(E.image.length!==6)return;let oe=he(I,E),le=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+J);let se=n.get(le);if(le.version!==se.__version||oe===!0){t.activeTexture(r.TEXTURE0+J);let we=bt.getPrimaries(bt.workingColorSpace),Ee=E.colorSpace===qr?null:bt.getPrimaries(E.colorSpace),Pe=E.colorSpace===qr||we===Ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let tt=E.isCompressedTexture||E.image[0].isCompressedTexture,Me=E.image[0]&&E.image[0].isDataTexture,Ce=[];for(let ie=0;ie<6;ie++)!tt&&!Me?Ce[ie]=_(E.image[ie],!0,i.maxCubemapSize):Ce[ie]=Me?E.image[ie].image:E.image[ie],Ce[ie]=Ge(E,Ce[ie]);let Je=Ce[0],qe=s.convert(E.format,E.colorSpace),Ue=s.convert(E.type),W=v(E.internalFormat,qe,Ue,E.colorSpace),re=E.isVideoTexture!==!0,xe=se.__version===void 0||oe===!0,U=le.dataReady,fe=w(E,Je);ce(r.TEXTURE_CUBE_MAP,E);let Z;if(tt){re&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,W,Je.width,Je.height);for(let ie=0;ie<6;ie++){Z=Ce[ie].mipmaps;for(let me=0;me<Z.length;me++){let _e=Z[me];E.format!==Bi?qe!==null?re?U&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,0,0,_e.width,_e.height,qe,_e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,W,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,0,0,_e.width,_e.height,qe,Ue,_e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,W,_e.width,_e.height,0,qe,Ue,_e.data)}}}else{if(Z=E.mipmaps,re&&xe){Z.length>0&&fe++;let ie=Ae(Ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,W,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Me){re?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ce[ie].width,Ce[ie].height,qe,Ue,Ce[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,W,Ce[ie].width,Ce[ie].height,0,qe,Ue,Ce[ie].data);for(let me=0;me<Z.length;me++){let ze=Z[me].image[ie].image;re?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,0,0,ze.width,ze.height,qe,Ue,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,W,ze.width,ze.height,0,qe,Ue,ze.data)}}else{re?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,qe,Ue,Ce[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,W,qe,Ue,Ce[ie]);for(let me=0;me<Z.length;me++){let _e=Z[me];re?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,0,0,qe,Ue,_e.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,W,qe,Ue,_e.image[ie])}}}p(E)&&m(r.TEXTURE_CUBE_MAP),se.__version=le.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,J,oe,le,se){let we=s.convert(J.format,J.colorSpace),Ee=s.convert(J.type),Pe=v(J.internalFormat,we,Ee,J.colorSpace),tt=n.get(E),Me=n.get(J);if(Me.__renderTarget=E,!tt.__hasExternalTextures){let Ce=Math.max(1,E.width>>se),Je=Math.max(1,E.height>>se);le===r.TEXTURE_3D||le===r.TEXTURE_2D_ARRAY?t.texImage3D(le,se,Pe,Ce,Je,E.depth,0,we,Ee,null):t.texImage2D(le,se,Pe,Ce,Je,0,we,Ee,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),B(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,le,Me.__webglTexture,0,ue(E)):(le===r.TEXTURE_2D||le>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,le,Me.__webglTexture,se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(I,E,J){if(r.bindRenderbuffer(r.RENDERBUFFER,I),E.depthBuffer){let oe=E.depthTexture,le=oe&&oe.isDepthTexture?oe.type:null,se=x(E.stencilBuffer,le),we=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=ue(E);B(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ee,se,E.width,E.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ee,se,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,se,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,we,r.RENDERBUFFER,I)}else{let oe=E.textures;for(let le=0;le<oe.length;le++){let se=oe[le],we=s.convert(se.format,se.colorSpace),Ee=s.convert(se.type),Pe=v(se.internalFormat,we,Ee,se.colorSpace),tt=ue(E);J&&B(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,tt,Pe,E.width,E.height):B(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,tt,Pe,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Pe,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(E.depthTexture);oe.__renderTarget=E,(!oe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let le=oe.__webglTexture,se=ue(E);if(E.depthTexture.format===$s)B(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,le,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,le,0);else if(E.depthTexture.format===js)B(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,le,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ke(I){let E=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",le)};oe.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=oe}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ge(E.__webglFramebuffer,I)}else if(J){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=r.createRenderbuffer(),K(E.__webglDepthbuffer[oe],I,!1);else{let le=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,se),r.framebufferRenderbuffer(r.FRAMEBUFFER,le,r.RENDERBUFFER,se)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),K(E.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function De(I,E,J){let oe=n.get(I);E!==void 0&&Q(oe.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&ke(I)}function Ke(I){let E=I.texture,J=n.get(I),oe=n.get(E);I.addEventListener("dispose",S);let le=I.textures,se=I.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=E.version,o.memory.textures++),se){J.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[Ee]=[];for(let Pe=0;Pe<E.mipmaps.length;Pe++)J.__webglFramebuffer[Ee][Pe]=r.createFramebuffer()}else J.__webglFramebuffer[Ee]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)J.__webglFramebuffer[Ee]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(we)for(let Ee=0,Pe=le.length;Ee<Pe;Ee++){let tt=n.get(le[Ee]);tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&B(I)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ee=0;Ee<le.length;Ee++){let Pe=le[Ee];J.__webglColorRenderbuffer[Ee]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Ee]);let tt=s.convert(Pe.format,Pe.colorSpace),Me=s.convert(Pe.type),Ce=v(Pe.internalFormat,tt,Me,Pe.colorSpace,I.isXRRenderTarget===!0),Je=ue(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Je,Ce,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,J.__webglColorRenderbuffer[Ee])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),K(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(se){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),ce(r.TEXTURE_CUBE_MAP,E);for(let Ee=0;Ee<6;Ee++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)Q(J.__webglFramebuffer[Ee][Pe],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe);else Q(J.__webglFramebuffer[Ee],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);p(E)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Ee=0,Pe=le.length;Ee<Pe;Ee++){let tt=le[Ee],Me=n.get(tt);t.bindTexture(r.TEXTURE_2D,Me.__webglTexture),ce(r.TEXTURE_2D,tt),Q(J.__webglFramebuffer,I,tt,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,0),p(tt)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let Ee=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ee=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ee,oe.__webglTexture),ce(Ee,E),E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)Q(J.__webglFramebuffer[Pe],I,E,r.COLOR_ATTACHMENT0,Ee,Pe);else Q(J.__webglFramebuffer,I,E,r.COLOR_ATTACHMENT0,Ee,0);p(E)&&m(Ee),t.unbindTexture()}I.depthBuffer&&ke(I)}function ae(I){let E=I.textures;for(let J=0,oe=E.length;J<oe;J++){let le=E[J];if(p(le)){let se=b(I),we=n.get(le).__webglTexture;t.bindTexture(se,we),m(se),t.unbindTexture()}}}let ne=[],L=[];function Te(I){if(I.samples>0){if(B(I)===!1){let E=I.textures,J=I.width,oe=I.height,le=r.COLOR_BUFFER_BIT,se=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=n.get(I),Ee=E.length>1;if(Ee)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=r.STENCIL_BUFFER_BIT)),Ee){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);let tt=n.get(E[Pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,tt,0)}r.blitFramebuffer(0,0,J,oe,0,0,J,oe,le,r.NEAREST),l===!0&&(ne.length=0,L.length=0,ne.push(r.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(se),L.push(se),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ee)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);let tt=n.get(E[Pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,tt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function ue(I){return Math.min(i.maxSamples,I.samples)}function B(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Ge(I,E){let J=I.colorSpace,oe=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==eo&&J!==qr&&(bt.getTransfer(J)===Ct?(oe!==Bi||le!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=Y,this.setTexture3D=C,this.setTextureCube=R,this.rebindTextures=De,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=B}function xw(r,e){function t(n,i=qr){let s,o=bt.getTransfer(i);if(n===mr)return r.UNSIGNED_BYTE;if(n===dh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ep)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Tp)return r.BYTE;if(n===wp)return r.SHORT;if(n===da)return r.UNSIGNED_SHORT;if(n===fh)return r.INT;if(n===vs)return r.UNSIGNED_INT;if(n===gr)return r.FLOAT;if(n===pa)return r.HALF_FLOAT;if(n===Ap)return r.ALPHA;if(n===Cp)return r.RGB;if(n===Bi)return r.RGBA;if(n===Rp)return r.LUMINANCE;if(n===Pp)return r.LUMINANCE_ALPHA;if(n===$s)return r.DEPTH_COMPONENT;if(n===js)return r.DEPTH_STENCIL;if(n===ql)return r.RED;if(n===mh)return r.RED_INTEGER;if(n===ma)return r.RG;if(n===gh)return r.RG_INTEGER;if(n===_h)return r.RGBA_INTEGER;if(n===Yl||n===Zl||n===Jl||n===$l)if(o===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Yl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Yl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$l)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===yh||n===Mh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Sh||n===Th)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bh||n===Sh)return o===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Th)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wh||n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Uh||n===Fh||n===Nh||n===Oh||n===Bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ih)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===zh||n===kh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kl)return o===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ip||n===Vh||n===Gh||n===Hh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Kl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ao?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yw=`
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

}`,jp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new In,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:vw,fragmentShader:yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},em=class extends kr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null,_=new jp,p=t.getContextAttributes(),m=null,b=null,v=[],x=[],w=new Se,T=null,S=new hn;S.viewport=new Yt;let P=new hn;P.viewport=new Yt;let M=[S,P],y=new eh,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ee=v[O];return ee===void 0&&(ee=new ra,v[O]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(O){let ee=v[O];return ee===void 0&&(ee=new ra,v[O]=ee),ee.getGripSpace()},this.getHand=function(O){let ee=v[O];return ee===void 0&&(ee=new ra,v[O]=ee),ee.getHandSpace()};function V(O){let ee=x.indexOf(O.inputSource);if(ee===-1)return;let Q=v[ee];Q!==void 0&&(Q.update(O.inputSource,O.frame,c||o),Q.dispatchEvent({type:O.type,data:O.inputSource}))}function q(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",z);for(let O=0;O<v.length;O++){let ee=x[O];ee!==null&&(x[O]=null,v[O].disconnect(ee))}F=null,N=null,_.reset(),e.setRenderTarget(m),h=null,d=null,f=null,i=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",q),i.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,K=null,ge=null;p.depth&&(ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?js:$s,K=p.stencil?ao:vs);let ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=new XRWebGLBinding(i,t),d=f.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Fi(d.textureWidth,d.textureHeight,{format:Bi,type:mr,depthTexture:new El(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Fi(h.framebufferWidth,h.framebufferHeight,{format:Bi,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(O){for(let ee=0;ee<O.removed.length;ee++){let Q=O.removed[ee],K=x.indexOf(Q);K>=0&&(x[K]=null,v[K].disconnect(Q))}for(let ee=0;ee<O.added.length;ee++){let Q=O.added[ee],K=x.indexOf(Q);if(K===-1){for(let ke=0;ke<v.length;ke++)if(ke>=x.length){x.push(Q),K=ke;break}else if(x[ke]===null){x[ke]=Q,K=ke;break}if(K===-1)break}let ge=v[K];ge&&ge.connect(Q)}}let Y=new G,C=new G;function R(O,ee,Q){Y.setFromMatrixPosition(ee.matrixWorld),C.setFromMatrixPosition(Q.matrixWorld);let K=Y.distanceTo(C),ge=ee.projectionMatrix.elements,ke=Q.projectionMatrix.elements,De=ge[14]/(ge[10]-1),Ke=ge[14]/(ge[10]+1),ae=(ge[9]+1)/ge[5],ne=(ge[9]-1)/ge[5],L=(ge[8]-1)/ge[0],Te=(ke[8]+1)/ke[0],ue=De*L,B=De*Te,ye=K/(-L+Te),Ge=ye*-L;if(ee.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ge),O.translateZ(ye),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ge[10]===-1)O.projectionMatrix.copy(ee.projectionMatrix),O.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ae=De+ye,I=Ke+ye,E=ue-Ge,J=B+(K-Ge),oe=ae*Ke/I*Ae,le=ne*Ke/I*Ae;O.projectionMatrix.makePerspective(E,J,oe,le,Ae,I),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function k(O,ee){ee===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ee.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let ee=O.near,Q=O.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),y.near=P.near=S.near=ee,y.far=P.far=S.far=Q,(F!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),F=y.near,N=y.far),S.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,y.layers.mask=S.layers.mask|P.layers.mask;let K=O.parent,ge=y.cameras;k(y,K);for(let ke=0;ke<ge.length;ke++)k(ge[ke],K);ge.length===2?R(y,S,P):y.projectionMatrix.copy(S.projectionMatrix),D(O,y,K)};function D(O,ee,Q){Q===null?O.matrix.copy(ee.matrixWorld):(O.matrix.copy(Q.matrixWorld),O.matrix.invert(),O.matrix.multiply(ee.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ee.projectionMatrix),O.projectionMatrixInverse.copy(ee.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Du*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let $=null;function ce(O,ee){if(u=ee.getViewerPose(c||o),g=ee,u!==null){let Q=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let K=!1;Q.length!==y.cameras.length&&(y.cameras.length=0,K=!0);for(let De=0;De<Q.length;De++){let Ke=Q[De],ae=null;if(h!==null)ae=h.getViewport(Ke);else{let L=f.getViewSubImage(d,Ke);ae=L.viewport,De===0&&(e.setRenderTargetTextures(b,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(b))}let ne=M[De];ne===void 0&&(ne=new hn,ne.layers.enable(De),ne.viewport=new Yt,M[De]=ne),ne.matrix.fromArray(Ke.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ke.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ae.x,ae.y,ae.width,ae.height),De===0&&(y.matrix.copy(ne.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),K===!0&&y.cameras.push(ne)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){let De=f.getDepthInformation(Q[0]);De&&De.isValid&&De.texture&&_.init(e,De,i.renderState)}}for(let Q=0;Q<v.length;Q++){let K=x[Q],ge=v[Q];K!==null&&ge!==void 0&&ge.update(K,ee,c||o)}$&&$(O,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let he=new lx;he.setAnimationLoop(ce),this.setAnimationLoop=function(O){$=O},this.dispose=function(){}}},uo=new Ji,Mw=new Bt;function bw(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Np(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),f(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ti&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ti&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),v=b.envMap,x=b.envMapRotation;v&&(p.envMap.value=v,uo.copy(x),uo.x*=-1,uo.y*=-1,uo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),p.envMapRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(uo)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sw(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let x=v.program;n.uniformBlockBinding(b,x)}function c(b,v){let x=i[b.id];x===void 0&&(g(b),x=u(b),i[b.id]=x,b.addEventListener("dispose",p));let w=v.program;n.updateUBOMapping(b,w);let T=e.render.frame;s[b.id]!==T&&(d(b),s[b.id]=T)}function u(b){let v=f();b.__bindingPointIndex=v;let x=r.createBuffer(),w=b.__size,T=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=i[b.id],x=b.uniforms,w=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let T=0,S=x.length;T<S;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,y=P.length;M<y;M++){let F=P[M];if(h(F,T,M,w)===!0){let N=F.__offset,V=Array.isArray(F.value)?F.value:[F.value],q=0;for(let z=0;z<V.length;z++){let Y=V[z],C=_(Y);typeof Y=="number"||typeof Y=="boolean"?(F.__data[0]=Y,r.bufferSubData(r.UNIFORM_BUFFER,N+q,F.__data)):Y.isMatrix3?(F.__data[0]=Y.elements[0],F.__data[1]=Y.elements[1],F.__data[2]=Y.elements[2],F.__data[3]=0,F.__data[4]=Y.elements[3],F.__data[5]=Y.elements[4],F.__data[6]=Y.elements[5],F.__data[7]=0,F.__data[8]=Y.elements[6],F.__data[9]=Y.elements[7],F.__data[10]=Y.elements[8],F.__data[11]=0):(Y.toArray(F.__data,q),q+=C.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(b,v,x,w){let T=b.value,S=v+"_"+x;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let P=w[S];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return w[S]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(b){let v=b.uniforms,x=0,w=16;for(let S=0,P=v.length;S<P;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,F=M.length;y<F;y++){let N=M[y],V=Array.isArray(N.value)?N.value:[N.value];for(let q=0,z=V.length;q<z;q++){let Y=V[q],C=_(Y),R=x%w,k=R%C.boundary,D=R+k;x+=k,D!==0&&w-D<C.storage&&(x+=w-D),N.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=C.storage}}}let T=x%w;return T>0&&(x+=w-T),b.__size=x,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function p(b){let v=b.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Jh=class{constructor(e={}){let{canvas:t=C_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=Xr,this.toneMappingExposure=1;let x=this,w=!1,T=0,S=0,P=null,M=-1,y=null,F=new Yt,N=new Yt,V=null,q=new gt(0),z=0,Y=t.width,C=t.height,R=1,k=null,D=null,$=new Yt(0,0,Y,C),ce=new Yt(0,0,Y,C),he=!1,O=new aa,ee=!1,Q=!1;this.transmissionResolutionScale=1;let K=new Bt,ge=new Bt,ke=new G,De=new Yt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function ne(){return P===null?R:1}let L=n;function Te(A,X){return t.getContext(A,X)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${th}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),L===null){let X="webgl2";if(L=Te(X,A),L===null)throw Te(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ue,B,ye,Ge,Ae,I,E,J,oe,le,se,we,Ee,Pe,tt,Me,Ce,Je,qe,Ue,W,re,xe,U;function fe(){ue=new VS(L),ue.init(),re=new xw(L,ue),B=new US(L,ue,e,re),ye=new gw(L,ue),B.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Ge=new WS(L),Ae=new iw,I=new _w(L,ue,ye,Ae,B,re,Ge),E=new NS(x),J=new kS(x),oe=new $y(L),xe=new DS(L,oe),le=new GS(L,oe,Ge,xe),se=new qS(L,le,oe,Ge),qe=new XS(L,B,I),Me=new FS(Ae),we=new nw(x,E,J,ue,B,xe,Me),Ee=new bw(x,Ae),Pe=new sw,tt=new hw(ue),Je=new IS(x,E,J,ye,se,h,l),Ce=new pw(x,se,B),U=new Sw(L,Ge,B,ye),Ue=new LS(L,ue,Ge),W=new HS(L,ue,Ge),Ge.programs=we.programs,x.capabilities=B,x.extensions=ue,x.properties=Ae,x.renderLists=Pe,x.shadowMap=Ce,x.state=ye,x.info=Ge}fe();let Z=new em(x,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(A){A!==void 0&&(R=A,this.setSize(Y,C,!1))},this.getSize=function(A){return A.set(Y,C)},this.setSize=function(A,X,te=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,C=X,t.width=Math.floor(A*R),t.height=Math.floor(X*R),te===!0&&(t.style.width=A+"px",t.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Y*R,C*R).floor()},this.setDrawingBufferSize=function(A,X,te){Y=A,C=X,R=te,t.width=Math.floor(A*te),t.height=Math.floor(X*te),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy($)},this.setViewport=function(A,X,te,j){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,X,te,j),ye.viewport(F.copy($).multiplyScalar(R).round())},this.getScissor=function(A){return A.copy(ce)},this.setScissor=function(A,X,te,j){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,X,te,j),ye.scissor(N.copy(ce).multiplyScalar(R).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){ye.setScissorTest(he=A)},this.setOpaqueSort=function(A){k=A},this.setTransparentSort=function(A){D=A},this.getClearColor=function(A){return A.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,te=!0){let j=0;if(A){let H=!1;if(P!==null){let de=P.texture.format;H=de===_h||de===gh||de===mh}if(H){let de=P.texture.type,Le=de===mr||de===vs||de===da||de===ao||de===dh||de===ph,Ne=Je.getClearColor(),Be=Je.getClearAlpha(),$e=Ne.r,Qe=Ne.g,Ze=Ne.b;Le?(g[0]=$e,g[1]=Qe,g[2]=Ze,g[3]=Be,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=$e,_[1]=Qe,_[2]=Ze,_[3]=Be,L.clearBufferiv(L.COLOR,0,_))}else j|=L.COLOR_BUFFER_BIT}X&&(j|=L.DEPTH_BUFFER_BIT),te&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Je.dispose(),Pe.dispose(),tt.dispose(),Ae.dispose(),E.dispose(),J.dispose(),se.dispose(),xe.dispose(),U.dispose(),we.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ve),Z.removeEventListener("sessionend",Xe),Oe.stop()};function ie(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=Ge.autoReset,X=Ce.enabled,te=Ce.autoUpdate,j=Ce.needsUpdate,H=Ce.type;fe(),Ge.autoReset=A,Ce.enabled=X,Ce.autoUpdate=te,Ce.needsUpdate=j,Ce.type=H}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ze(A){let X=A.target;X.removeEventListener("dispose",ze),Re(X)}function Re(A){Ye(A),Ae.remove(A)}function Ye(A){let X=Ae.get(A).programs;X!==void 0&&(X.forEach(function(te){we.releaseProgram(te)}),A.isShaderMaterial&&we.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,te,j,H,de){X===null&&(X=Ke);let Le=H.isMesh&&H.matrixWorld.determinant()<0,Ne=ln(A,X,te,j,H);ye.setMaterial(j,Le);let Be=te.index,$e=1;if(j.wireframe===!0){if(Be=le.getWireframeAttribute(te),Be===void 0)return;$e=2}let Qe=te.drawRange,Ze=te.attributes.position,it=Qe.start*$e,Mt=(Qe.start+Qe.count)*$e;de!==null&&(it=Math.max(it,de.start*$e),Mt=Math.min(Mt,(de.start+de.count)*$e)),Be!==null?(it=Math.max(it,0),Mt=Math.min(Mt,Be.count)):Ze!=null&&(it=Math.max(it,0),Mt=Math.min(Mt,Ze.count));let Jt=Mt-it;if(Jt<0||Jt===1/0)return;xe.setup(H,j,Ne,te,Be);let $t,St=Ue;if(Be!==null&&($t=oe.get(Be),St=W,St.setIndex($t)),H.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*ne()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(H.isLine){let je=j.linewidth;je===void 0&&(je=1),ye.setLineWidth(je*ne()),H.isLineSegments?St.setMode(L.LINES):H.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else H.isPoints?St.setMode(L.POINTS):H.isSprite&&St.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))St.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let je=H._multiDrawStarts,wn=H._multiDrawCounts,wt=H._multiDrawCount,Gi=Be?oe.get(Be).bytesPerElement:1,go=Ae.get(j).currentProgram.getUniforms();for(let fi=0;fi<wt;fi++)go.setValue(L,"_gl_DrawID",fi),St.render(je[fi]/Gi,wn[fi])}else if(H.isInstancedMesh)St.renderInstances(it,Jt,H.count);else if(te.isInstancedBufferGeometry){let je=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,wn=Math.min(te.instanceCount,je);St.renderInstances(it,Jt,wn)}else St.render(it,Jt)};function pe(A,X,te){A.transparent===!0&&A.side===hi&&A.forceSinglePass===!1?(A.side=ti,A.needsUpdate=!0,ct(A,X,te),A.side=zr,A.needsUpdate=!0,ct(A,X,te),A.side=hi):ct(A,X,te)}this.compile=function(A,X,te=null){te===null&&(te=A),m=tt.get(te),m.init(X),v.push(m),te.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==te&&A.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let j=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Le=0;Le<de.length;Le++){let Ne=de[Le];pe(Ne,te,H),j.add(Ne)}else pe(de,te,H),j.add(de)}),m=v.pop(),j},this.compileAsync=function(A,X,te=null){let j=this.compile(A,X,te);return new Promise(H=>{function de(){if(j.forEach(function(Le){Ae.get(Le).currentProgram.isReady()&&j.delete(Le)}),j.size===0){H(A);return}setTimeout(de,10)}ue.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let be=null;function Ie(A){be&&be(A)}function ve(){Oe.stop()}function Xe(){Oe.start()}let Oe=new lx;Oe.setAnimationLoop(Ie),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(A){be=A,Z.setAnimationLoop(A),A===null?Oe.stop():Oe.start()},Z.addEventListener("sessionstart",ve),Z.addEventListener("sessionend",Xe),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(X),X=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,X,P),m=tt.get(A,v.length),m.init(X),v.push(m),ge.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O.setFromProjectionMatrix(ge),Q=this.localClippingEnabled,ee=Me.init(this.clippingPlanes,Q),p=Pe.get(A,b.length),p.init(),b.push(p),Z.enabled===!0&&Z.isPresenting===!0){let de=x.xr.getDepthSensingMesh();de!==null&&Ve(de,X,-1/0,x.sortObjects)}Ve(A,X,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(k,D),ae=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ae&&Je.addToRenderList(p,A),this.info.render.frame++,ee===!0&&Me.beginShadows();let te=m.state.shadowsArray;Ce.render(te,A,X),ee===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,H=p.transmissive;if(m.setupLights(),X.isArrayCamera){let de=X.cameras;if(H.length>0)for(let Le=0,Ne=de.length;Le<Ne;Le++){let Be=de[Le];We(j,H,A,Be)}ae&&Je.render(A);for(let Le=0,Ne=de.length;Le<Ne;Le++){let Be=de[Le];et(p,A,Be,Be.viewport)}}else H.length>0&&We(j,H,A,X),ae&&Je.render(A),et(p,A,X);P!==null&&S===0&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(x,A,X),xe.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],ee===!0&&Me.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Ve(A,X,te,j){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||O.intersectsSprite(A)){j&&De.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let Le=se.update(A),Ne=A.material;Ne.visible&&p.push(A,Le,Ne,te,De.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||O.intersectsObject(A))){let Le=se.update(A),Ne=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),De.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),De.copy(Le.boundingSphere.center)),De.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Ne)){let Be=Le.groups;for(let $e=0,Qe=Be.length;$e<Qe;$e++){let Ze=Be[$e],it=Ne[Ze.materialIndex];it&&it.visible&&p.push(A,Le,it,te,De.z,Ze)}}else Ne.visible&&p.push(A,Le,Ne,te,De.z,null)}}let de=A.children;for(let Le=0,Ne=de.length;Le<Ne;Le++)Ve(de[Le],X,te,j)}function et(A,X,te,j){let H=A.opaque,de=A.transmissive,Le=A.transparent;m.setupLightsView(te),ee===!0&&Me.setGlobalState(x.clippingPlanes,te),j&&ye.viewport(F.copy(j)),H.length>0&&at(H,X,te),de.length>0&&at(de,X,te),Le.length>0&&at(Le,X,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function We(A,X,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Fi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?pa:mr,minFilter:xs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let de=m.state.transmissionRenderTarget[j.id],Le=j.viewport||F;de.setSize(Le.z*x.transmissionResolutionScale,Le.w*x.transmissionResolutionScale);let Ne=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(q),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),ae&&Je.render(te);let Be=x.toneMapping;x.toneMapping=Xr;let $e=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),ee===!0&&Me.setGlobalState(x.clippingPlanes,j),at(A,te,j),I.updateMultisampleRenderTarget(de),I.updateRenderTargetMipmap(de),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ze=0,it=X.length;Ze<it;Ze++){let Mt=X[Ze],Jt=Mt.object,$t=Mt.geometry,St=Mt.material,je=Mt.group;if(St.side===hi&&Jt.layers.test(j.layers)){let wn=St.side;St.side=ti,St.needsUpdate=!0,_t(Jt,te,j,$t,St,je),St.side=wn,St.needsUpdate=!0,Qe=!0}}Qe===!0&&(I.updateMultisampleRenderTarget(de),I.updateRenderTargetMipmap(de))}x.setRenderTarget(Ne),x.setClearColor(q,z),$e!==void 0&&(j.viewport=$e),x.toneMapping=Be}function at(A,X,te){let j=X.isScene===!0?X.overrideMaterial:null;for(let H=0,de=A.length;H<de;H++){let Le=A[H],Ne=Le.object,Be=Le.geometry,$e=j===null?Le.material:j,Qe=Le.group;Ne.layers.test(te.layers)&&_t(Ne,X,te,Be,$e,Qe)}}function _t(A,X,te,j,H,de){A.onBeforeRender(x,X,te,j,H,de),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,X,te,j,A,de),H.transparent===!0&&H.side===hi&&H.forceSinglePass===!1?(H.side=ti,H.needsUpdate=!0,x.renderBufferDirect(te,X,j,H,A,de),H.side=zr,H.needsUpdate=!0,x.renderBufferDirect(te,X,j,H,A,de),H.side=hi):x.renderBufferDirect(te,X,j,H,A,de),A.onAfterRender(x,X,te,j,H,de)}function ct(A,X,te){X.isScene!==!0&&(X=Ke);let j=Ae.get(A),H=m.state.lights,de=m.state.shadowsArray,Le=H.state.version,Ne=we.getParameters(A,H.state,de,X,te),Be=we.getProgramCacheKey(Ne),$e=j.programs;j.environment=A.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(A.isMeshStandardMaterial?J:E).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",ze),$e=new Map,j.programs=$e);let Qe=$e.get(Be);if(Qe!==void 0){if(j.currentProgram===Qe&&j.lightsStateVersion===Le)return ut(A,Ne),Qe}else Ne.uniforms=we.getUniforms(A),A.onBeforeCompile(Ne,x),Qe=we.acquireProgram(Ne,Be),$e.set(Be,Qe),j.uniforms=Ne.uniforms;let Ze=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=Me.uniform),ut(A,Ne),j.needsLights=xn(A),j.lightsStateVersion=Le,j.needsLights&&(Ze.ambientLightColor.value=H.state.ambient,Ze.lightProbe.value=H.state.probe,Ze.directionalLights.value=H.state.directional,Ze.directionalLightShadows.value=H.state.directionalShadow,Ze.spotLights.value=H.state.spot,Ze.spotLightShadows.value=H.state.spotShadow,Ze.rectAreaLights.value=H.state.rectArea,Ze.ltc_1.value=H.state.rectAreaLTC1,Ze.ltc_2.value=H.state.rectAreaLTC2,Ze.pointLights.value=H.state.point,Ze.pointLightShadows.value=H.state.pointShadow,Ze.hemisphereLights.value=H.state.hemi,Ze.directionalShadowMap.value=H.state.directionalShadowMap,Ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ze.spotShadowMap.value=H.state.spotShadowMap,Ze.spotLightMatrix.value=H.state.spotLightMatrix,Ze.spotLightMap.value=H.state.spotLightMap,Ze.pointShadowMap.value=H.state.pointShadowMap,Ze.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Qe,j.uniformsList=null,Qe}function xt(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=xa.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ut(A,X){let te=Ae.get(A);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function ln(A,X,te,j,H){X.isScene!==!0&&(X=Ke),I.resetTextureUnits();let de=X.fog,Le=j.isMeshStandardMaterial?X.environment:null,Ne=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:eo,Be=(j.isMeshStandardMaterial?J:E).get(j.envMap||Le),$e=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Qe=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ze=!!te.morphAttributes.position,it=!!te.morphAttributes.normal,Mt=!!te.morphAttributes.color,Jt=Xr;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Jt=x.toneMapping);let $t=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,St=$t!==void 0?$t.length:0,je=Ae.get(j),wn=m.state.lights;if(ee===!0&&(Q===!0||A!==y)){let Xn=A===y&&j.id===M;Me.setState(j,A,Xn)}let wt=!1;j.version===je.__version?(je.needsLights&&je.lightsStateVersion!==wn.state.version||je.outputColorSpace!==Ne||H.isBatchedMesh&&je.batching===!1||!H.isBatchedMesh&&je.batching===!0||H.isBatchedMesh&&je.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&je.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&je.instancing===!1||!H.isInstancedMesh&&je.instancing===!0||H.isSkinnedMesh&&je.skinning===!1||!H.isSkinnedMesh&&je.skinning===!0||H.isInstancedMesh&&je.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&je.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&je.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&je.instancingMorph===!1&&H.morphTexture!==null||je.envMap!==Be||j.fog===!0&&je.fog!==de||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Me.numPlanes||je.numIntersection!==Me.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==Qe||je.morphTargets!==Ze||je.morphNormals!==it||je.morphColors!==Mt||je.toneMapping!==Jt||je.morphTargetsCount!==St)&&(wt=!0):(wt=!0,je.__version=j.version);let Gi=je.currentProgram;wt===!0&&(Gi=ct(j,X,H));let go=!1,fi=!1,Ea=!1,Nt=Gi.getUniforms(),Ti=je.uniforms;if(ye.useProgram(Gi.program)&&(go=!0,fi=!0,Ea=!0),j.id!==M&&(M=j.id,fi=!0),go||y!==A){ye.buffers.depth.getReversed()?(K.copy(A.projectionMatrix),P_(K),I_(K),Nt.setValue(L,"projectionMatrix",K)):Nt.setValue(L,"projectionMatrix",A.projectionMatrix),Nt.setValue(L,"viewMatrix",A.matrixWorldInverse);let ri=Nt.map.cameraPosition;ri!==void 0&&ri.setValue(L,ke.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&Nt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Nt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,fi=!0,Ea=!0)}if(H.isSkinnedMesh){Nt.setOptional(L,H,"bindMatrix"),Nt.setOptional(L,H,"bindMatrixInverse");let Xn=H.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Nt.setValue(L,"boneTexture",Xn.boneTexture,I))}H.isBatchedMesh&&(Nt.setOptional(L,H,"batchingTexture"),Nt.setValue(L,"batchingTexture",H._matricesTexture,I),Nt.setOptional(L,H,"batchingIdTexture"),Nt.setValue(L,"batchingIdTexture",H._indirectTexture,I),Nt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Nt.setValue(L,"batchingColorTexture",H._colorsTexture,I));let wi=te.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&qe.update(H,te,Gi),(fi||je.receiveShadow!==H.receiveShadow)&&(je.receiveShadow=H.receiveShadow,Nt.setValue(L,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ti.envMap.value=Be,Ti.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(Ti.envMapIntensity.value=X.environmentIntensity),fi&&(Nt.setValue(L,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Tt(Ti,Ea),de&&j.fog===!0&&Ee.refreshFogUniforms(Ti,de),Ee.refreshMaterialUniforms(Ti,j,R,C,m.state.transmissionRenderTarget[A.id]),xa.upload(L,xt(je),Ti,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xa.upload(L,xt(je),Ti,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Nt.setValue(L,"center",H.center),Nt.setValue(L,"modelViewMatrix",H.modelViewMatrix),Nt.setValue(L,"normalMatrix",H.normalMatrix),Nt.setValue(L,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Xn=j.uniformsGroups;for(let ri=0,_f=Xn.length;ri<_f;ri++){let Ts=Xn[ri];U.update(Ts,Gi),U.bind(Ts,Gi)}}return Gi}function Tt(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function xn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,X,te){Ae.get(A.texture).__webglTexture=X,Ae.get(A.depthTexture).__webglTexture=te;let j=Ae.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=te===void 0,j.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){let te=Ae.get(A);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let Wn=L.createFramebuffer();this.setRenderTarget=function(A,X=0,te=0){P=A,T=X,S=te;let j=!0,H=null,de=!1,Le=!1;if(A){let Be=Ae.get(A);if(Be.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Be.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Be.__hasExternalTextures)I.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(Be.__boundDepthTexture!==Ze){if(Ze!==null&&Ae.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let $e=A.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Le=!0);let Qe=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[X])?H=Qe[X][te]:H=Qe[X],de=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?H=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?H=Qe[te]:H=Qe,F.copy(A.viewport),N.copy(A.scissor),V=A.scissorTest}else F.copy($).multiplyScalar(R).floor(),N.copy(ce).multiplyScalar(R).floor(),V=he;if(te!==0&&(H=Wn),ye.bindFramebuffer(L.FRAMEBUFFER,H)&&j&&ye.drawBuffers(A,H),ye.viewport(F),ye.scissor(N),ye.setScissorTest(V),de){let Be=Ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,Be.__webglTexture,te)}else if(Le){let Be=Ae.get(A.texture),$e=X;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,te,$e)}else if(A!==null&&te!==0){let Be=Ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(A,X,te,j,H,de,Le){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){ye.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let Be=A.texture,$e=Be.format,Qe=Be.type;if(!B.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-j&&te>=0&&te<=A.height-H&&L.readPixels(X,te,j,H,re.convert($e),re.convert(Qe),de)}finally{let Be=P!==null?Ae.get(P).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,X,te,j,H,de,Le){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){let Be=A.texture,$e=Be.format,Qe=Be.type;if(!B.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-j&&te>=0&&te<=A.height-H){ye.bindFramebuffer(L.FRAMEBUFFER,Ne);let Ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ze),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),L.readPixels(X,te,j,H,re.convert($e),re.convert(Qe),0);let it=P!==null?Ae.get(P).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,it);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await R_(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(Ze),L.deleteSync(Mt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,te=0){A.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);let j=Math.pow(2,-te),H=Math.floor(A.image.width*j),de=Math.floor(A.image.height*j),Le=X!==null?X.x:0,Ne=X!==null?X.y:0;I.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,te,0,0,Le,Ne,H,de),ye.unbindTexture()};let Gt=L.createFramebuffer(),Ht=L.createFramebuffer();this.copyTextureToTexture=function(A,X,te=null,j=null,H=0,de=null){A.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],X=arguments[2],de=arguments[3]||0,te=null),de===null&&(H!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=H,H=0):de=0);let Le,Ne,Be,$e,Qe,Ze,it,Mt,Jt,$t=A.isCompressedTexture?A.mipmaps[de]:A.image;if(te!==null)Le=te.max.x-te.min.x,Ne=te.max.y-te.min.y,Be=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,Qe=te.min.y,Ze=te.isBox3?te.min.z:0;else{let wi=Math.pow(2,-H);Le=Math.floor($t.width*wi),Ne=Math.floor($t.height*wi),A.isDataArrayTexture?Be=$t.depth:A.isData3DTexture?Be=Math.floor($t.depth*wi):Be=1,$e=0,Qe=0,Ze=0}j!==null?(it=j.x,Mt=j.y,Jt=j.z):(it=0,Mt=0,Jt=0);let St=re.convert(X.format),je=re.convert(X.type),wn;X.isData3DTexture?(I.setTexture3D(X,0),wn=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),wn=L.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),wn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let wt=L.getParameter(L.UNPACK_ROW_LENGTH),Gi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),go=L.getParameter(L.UNPACK_SKIP_PIXELS),fi=L.getParameter(L.UNPACK_SKIP_ROWS),Ea=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,$t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ze);let Nt=A.isDataArrayTexture||A.isData3DTexture,Ti=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let wi=Ae.get(A),Xn=Ae.get(X),ri=Ae.get(wi.__renderTarget),_f=Ae.get(Xn.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,ri.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,_f.__webglFramebuffer);for(let Ts=0;Ts<Be;Ts++)Nt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,H,Ze+Ts),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(X).__webglTexture,de,Jt+Ts)),L.blitFramebuffer($e,Qe,Le,Ne,it,Mt,Le,Ne,L.DEPTH_BUFFER_BIT,L.NEAREST);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Ae.has(A)){let wi=Ae.get(A),Xn=Ae.get(X);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Gt),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ht);for(let ri=0;ri<Be;ri++)Nt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wi.__webglTexture,H,Ze+ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wi.__webglTexture,H),Ti?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xn.__webglTexture,de,Jt+ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xn.__webglTexture,de),H!==0?L.blitFramebuffer($e,Qe,Le,Ne,it,Mt,Le,Ne,L.COLOR_BUFFER_BIT,L.NEAREST):Ti?L.copyTexSubImage3D(wn,de,it,Mt,Jt+ri,$e,Qe,Le,Ne):L.copyTexSubImage2D(wn,de,it,Mt,$e,Qe,Le,Ne);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ti?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(wn,de,it,Mt,Jt,Le,Ne,Be,St,je,$t.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(wn,de,it,Mt,Jt,Le,Ne,Be,St,$t.data):L.texSubImage3D(wn,de,it,Mt,Jt,Le,Ne,Be,St,je,$t):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,it,Mt,Le,Ne,St,je,$t.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,it,Mt,$t.width,$t.height,St,$t.data):L.texSubImage2D(L.TEXTURE_2D,de,it,Mt,Le,Ne,St,je,$t);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Gi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,go),L.pixelStorei(L.UNPACK_SKIP_ROWS,fi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ea),de===0&&X.generateMipmaps&&L.generateMipmap(wn),ye.unbindTexture()},this.copyTextureToTexture3D=function(A,X,te=null,j=null,H=0){return A.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,j=arguments[1]||null,A=arguments[2],X=arguments[3],H=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,te,j,H)},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){T=0,S=0,P=null,ye.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function Tw(){let e=new Uint8Array(262144),t=313;for(let i=0;i<e.length;i++)t=Math.imul(1664525,t)+1013904223>>>0,e[i]=t>>>24;let n=new $i(e,256,256);return n.wrapS=n.wrapT=cr,n.generateMipmaps=!0,n.minFilter=Xl,n.magFilter=bn,n.needsUpdate=!0,n}var ww=`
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
 }`;function dx(r,e,t){let n=new Ui;r.add(n);let i={grain:{value:Tw()}};for(let p of["travel","velocity","clearance","noseGap","unfold"])i[p]={value:0};let s=new Sn({uniforms:i,vertexShader:`varying vec3 field;
   void main(){field=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(field,1.);}`,fragmentShader:ww,transparent:!0,depthWrite:!1});i.fade={value:0};let o=new zt(new dr(210,94),s);o.rotation.x=-Math.PI/2,o.position.z=18,o.renderOrder=1,n.add(o),e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,e.shadowMap.type=nh;let a=matchMedia("(max-width:700px)").matches?768:1280;t.castShadow=!0,t.shadow.mapSize.set(a,a),Object.assign(t.shadow.camera,{left:-16,right:16,top:15,bottom:-15,near:.1,far:42}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-24e-5,t.shadow.normalBias=.024;let l=new Ol({color:1450041,transparent:!0,depthWrite:!1}),c=new zt(o.geometry,l);c.rotation.copy(o.rotation),c.position.copy(o.position),c.receiveShadow=!0,c.renderOrder=2,n.add(c);let u=new Sn({uniforms:{grain:i.grain,age:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;uniform float age;uniform sampler2D grain;
     void main(){
       vec2 uv=st-vec2(.55,.46);
       float noise=texture2D(grain,.029*st+age*.01).r*.76+texture2D(grain,.075*st-age*.018).b*.24;
       float m=1.-smoothstep(.03,.455,length(uv+vec2(.068,.214)*(noise-.5)));
       gl_FragColor=vec4(.867,.918,.986,m*(.61+.37*noise)*smoothstep(.0,.104,age)*(1.-smoothstep(.13,.95,age)));
     }`}),f=[-1,1].map(p=>{let m=new zt(new dr(1,1),u);return m.position.z=p*1.91+.35,m.renderOrder=3,n.add(m),m}),d=[],h=new hr({color:16773839,transparent:!0}),g=new hr({color:9920809,transparent:!0});for(let p of[-1,1])for(let m=0;m<5;m++){let b=new Ui;b.position.z=p*15.33;let v=new zt(new Gr(.048,.098,.14,8),g);v.position.y=.07,b.add(v);let x=new zt(new Hr(.069,10,7),h);x.position.y=.174,b.add(x),n.add(b),d.push({group:b,j:m})}let _="";return({shadowOnly:p=!1,landing:m=0,lift:b=0,compression:v=0,fade:x=0,distance:w=0,speed:T=0,alt:S=0,pitch:P=0,smoke:M=0,open:y=0})=>{let F=[P,v,m,b,y].join("/");x>.001&&F!==_&&(e.shadowMap.needsUpdate=!0,_=F),n.visible=x>1e-4,o.visible=!p,h.opacity=g.opacity=x;for(let{group:N,j:V}of d)N.visible=!p,N.position.x=(V-2)*19+(4.5-w)%19,N.scale.x=1+4*T;n.position.y=-2.42-S,i.fade.value=x,i.travel.value=w,i.velocity.value=T,i.clearance.value=S,i.noseGap.value=Math.max(0,10.75*Math.sin(P)),i.unfold.value=y**7,l.opacity=x*.57*Math.exp(-.155*S),u.uniforms.age.value=M;for(let N of f)N.visible=M>0&&M<1,N.position.x=-1.37-12.8*M,N.position.y=.19+.86*M,N.scale.set(1.16+21.4*M,.47+2.24*M,1)}}var jl=new G;function zi(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;jl.copy(e),jl[n]=0,jl.normalize();let c=.5*o/(o+a),u=1-jl.angleTo(r)/l;return Math.sign(jl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ya=class extends Ni{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new G,l=new G,c=new G(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,h=u.length/6,g=new G,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/h)){case 0:g.set(1,0,0),d[m+0]=zi(g,l,"z","y",s,n),d[m+1]=1-zi(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[m+0]=1-zi(g,l,"z","y",s,n),d[m+1]=1-zi(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[m+0]=1-zi(g,l,"x","z",s,e),d[m+1]=zi(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[m+0]=1-zi(g,l,"x","z",s,e),d[m+1]=1-zi(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[m+0]=1-zi(g,l,"x","y",s,e),d[m+1]=1-zi(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[m+0]=zi(g,l,"x","y",s,e),d[m+1]=1-zi(g,l,"y","x",s,t);break}}};function Kh(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new an,c=0;for(let u=0;u<r.length;++u){let f=r[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let d=0;d<r.length;++d){let h=r[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=r[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=px(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][d]);let g=px(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function px(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new fn(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){let _=u.getComponent(d,g);a.setComponent(d+f,g,_)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var en=Math.PI,mn=Math.cos,Tn=Math.sin,ec=(...r)=>new G(...r),Ma=r=>Math.max(0,Math.min(1,r));function mx(r){let e=new Jh({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"}),t=new Vr,n=new hn(30,1,.035,240);function i(W){let re=new Ui;return W.add(re),re}let s=i(t),o=i(s),a=i(s),l=i(s),c=i(s),u=i(s),f=document.createElement("canvas");f.width=1024,f.height=512;let d=f.getContext("2d"),h=d.createLinearGradient(0,0,0,512);["#225598","#4a8fd9","#b3d9ff","#f3f6ff","#fcffff","#66799a","#283a57","#c5c6ce","#656975","#434757"].forEach((W,re)=>h.addColorStop([0,.27,.408,.468,.495,.501,.53,.584,.741,1][re],W)),d.fillStyle=h,d.fillRect(0,0,1024,512);for(let[W,re,xe,U]of[[98,129,54,99],[71,88,80,17],[748,144,183,21],[687,225,7,41],[409,89,218,24],[35,219,493,7]])d.fillStyle="#fff",d.fillRect(W,re,xe,U);let g=new ms(f);g.mapping=fa,g.colorSpace=Pn,t.environment=g,t.environmentIntensity=.68;let _=new Vl(16775405,10990799,.87);t.add(_);let p=new ha(16773340,2.19);p.position.set(5,13,7),t.add(p);let m=new ha(13034495,1.37);m.position.set(2,2,-6),t.add(m);let b=[],v=[],x=[],w=[],T=(W,re=.25,xe=.29)=>new Bl({color:W,metalness:re,roughness:xe,side:hi}),S=T(16776437,.235,.245),P=T(13292507,.79,.155),M=T(593948,.4,.44),y=T(14549023,.32,.215),F=T(8913684),N=T(16119023,.95,.135),V=T(5002076),q=T(464164,.68,.11),z=T(7815717,.12,.24),Y=T(15909242,.83,.22),C=T(15323051,.02,.74),R=T(16772046,.05,.62),k=T(1319735,.06,.92),D=T(1316123,.03,.81),$=new $i(new Uint8Array([18,29,43,255]),1,1);$.needsUpdate=!0;let ce={value:$};q.onBeforeCompile=W=>{W.uniforms.cabinMap=ce,W.vertexShader=`varying vec3 pane;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pane=position;`),W.fragmentShader=`uniform sampler2D cabinMap; varying vec3 pane;
`+W.fragmentShader.replace("#include <opaque_fragment>",`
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
   `)};function he(W,re,xe,U=0,fe=0,Z=0){let ie=new zt(re,xe);return ie.position.set(U,fe,Z),W.add(ie),ie}let O=(W,re,xe,U,fe,Z,ie,me,_e=0)=>he(W,_e?new ya(Z,ie,me,1,_e):new Ni(Z,ie,me),re,xe,U,fe),ee=(W,re,xe,U,fe,Z,ie,me)=>{let _e=he(W,new Hr(1,28,16),re,xe,U,fe);return _e.scale.set(Z,ie,me),_e};function Q(W,re,xe,U,fe,Z=fe,ie=14){let me=ec(...U).sub(ec(...xe)),_e=ec(...xe).addScaledVector(me,.5),ze=he(W,new Gr(Z,fe,me.length(),ie),re,..._e.toArray());return ze.quaternion.setFromUnitVectors(ec(0,1,0),me.normalize()),ze}function K(W,re,xe,U,fe){let Z=[],ie=[];for(let _e=0;_e<=U;_e++)for(let ze=0;ze<=xe;ze++){Z.push(...fe(ze/xe,_e/U));let Re=_e*(xe+1)+ze;_e&&ze&&ie.push(Re-1,Re-xe-2,Re,Re,Re-xe-2,Re-xe-1)}let me=new an;return me.setAttribute("position",new Rt(Z,3)),me.setIndex(ie),me.computeVertexNormals(),he(W,me,re)}let ge=[[-12.45,.05,.56],[-12.33,.17,.54],[-11.9,.29,.49],[-10,.64,.34],[-8,.98,.15],[-6,1.205,.028],[-5,1.25,0],[7.7,1.25,0],[8.16,1.235,-.009],[8.68,1.19,-.033],[9.1,1.116,-.085],[9.55,1.014,-.16],[10,.898,-.249],[10.5,.752,-.315],[11,.611,-.366],[11.45,.458,-.409],[11.84,.279,-.43],[12.04,.162,-.433],[12.143,.069,-.43],[12.17,.001,-.43]];function ke(W){let re=1;for(;re<ge.length-1&&W>ge[re][0];)re++;let[xe,U,fe]=ge[re-1],[Z,ie,me]=ge[re],_e=Ma((W-xe)/(Z-xe));return[U+(ie-U)*_e,fe+(me-fe)*_e]}function De(W,re,xe=0){let[U,fe]=ke(W);return[W,fe+(U+xe)*mn(re),(U+xe)*Tn(re)]}function Ke(W,re,xe,U){let[fe,Z]=ke(W);return[W,re,xe*(Math.sqrt(Math.max(1e-5,fe*fe-(re-Z)**2))+U)]}let ae=S.clone(),ne=(W,re,xe,U)=>K(W,ae,re.length-1,80,(fe,Z)=>De(re[Math.round(fe*(re.length-1))][0],xe+(U-xe)*Z));ne(o,ge.slice(0,7),0,en*2),ne(o,ge.slice(7),0,en*2);let L=ge.slice(6,8);ne(o,L,1.83,en*2-1.83),ne(a,L,-1.83,1.83);let Te=T(6881302,.38,.26),ue=T(3359833,.45,.19),B=T(9475228,.46,.35),ye=W=>1.83+.48*Ma((W+6.7)/18.6)+.18*Tn(en*Ma((W+5.6)/17))+.22*Ma((-W-6)/6);for(let W of[-1,1]){let xe=function(Re,Ye){let pe=(be,Ie,ve,Xe,Oe=1)=>K(be,Ie,Re.length-1,32,(Ve,et)=>{let[We,at,_t,ct,xt,ut]=Re[Math.round(Ve*(Re.length-1))],ln=ve+et*(Xe-ve),Tt=Tn(ln)*xt*Oe*(1+.43*mn(ln));return[We+ct*(mn(ln)-1)*.5,at+Tt*mn(ut||0),W*(_t-Tt*Tn(ut||0))]});pe(o,Ye,0,en*2),pe(o,N,-.51,.51,1.05),pe(o,P,2.26,2.3,1.035)},_e=function(Re,Ye){K(o,Re,Ye.length-1,64,(pe,be)=>{let[Ie,ve]=Ye[Math.round(pe*(Ye.length-1))];return[Ie,ie+ve*mn(2*en*be),Z+ve*Tn(2*en*be)]})};for(let[Re,Ye,pe]of[[y,0,.174],[Te,.174,1],[N,-.017,-.008]])K(o,Re,158,pe===1?24:5,(be,Ie)=>{let ve=-12.35+24.38*be,Xe=ye(ve);return De(ve,W*(Xe+(en-Xe)*(Ye+Ie*(pe-Ye))),.013)});K(o,B,1,60,(Re,Ye)=>De(10.92+.018*Re-.31*mn(Ye*en),Ye*en*W,.012));let re=(Re,Ye,pe,be,Ie,ve,Xe,Oe=.66)=>K(Re,Ye,76,5,(Ve,et)=>{let We=2*en*Ve,at=mn(We),_t=Tn(We);return Ke(pe+et*Ie*Math.sign(at)*Math.abs(at)**Oe,be+et*ve*Math.sign(_t)*Math.abs(_t)**Oe,W,Xe+.005*(1-et*et))});for(let Re=0;Re<9;Re++){let Ye=5.12-Re*1.155;re(a,B,Ye,.155,.293,.31,.009),re(a,N,Ye,.155,.279,.299,.016),re(a,M,Ye,.155,.254,.265,.025),re(a,q,Ye,.155,.237,.246,.033)}W>0&&(re(a,B,6.98,.032,.57,.876,.031,.29),re(a,S,6.98,.032,.55,.853,.037,.29),re(a,P,7.322,.078,.031,.123,.048));for(let Re=0;Re<3;Re++)for(let[Ye,pe]of[[B,.025],[M,.012],[q,0]])K(o,Ye,30,13,(be,Ie)=>{let ve=[.025,.654,1.087][Re],Xe=[.609,1.042,1.55][Re],Oe=Re===2?.085*(2*Ie-1)**6:0,Ve=ve+(Xe-ve)*be+(be*2-1)*pe-(Re===2?be*(Oe+.14*Ie):0),et=.053+.493*Ie+.04*Ve+pe*(2*Ie-1)+.035*Ie*Tn(Ve*2.1)+.06*be*(Re===2?1:0),We=0,at=3.95;for(let _t=0;_t<15;_t++){let ct=(We+at)*.5,[xt,ut]=ke(8.03+ct*mn(Ve));Math.hypot(et-ut,ct*Tn(Ve))<xt+.034-.74*pe?We=ct:at=ct}return[8.03+We*mn(Ve),et,W*We*Tn(Ve)]});Q(o,P,[10.9,-.456,.59*W],[11.14,-.54,.656*W],.028,.017),Q(o,N,[11.14,-.54,.656*W],[11.31,-.54,.656*W],.017),ee(o,N,-5.84,.988,11.839*W,.093,.04,.032),xe([[2,-.57,.68,5.35,.34],[1.45,-.535,1.6,4.65,.265],[-.9,-.425,5.14,3.29,.185],[-4.5,-.172,10.8,1.02,.066],[-4.9,-.092,11.32,.79,.052,.22],[-5.1,.03,11.54,.74,.045,.8]],S),xe([[-5.1,.03,11.54,.74,.045,.8],[-5.25,.21,11.63,.69,.04,1.22],[-5.92,1.14,11.88,.285,.021,1.45],[-5.98,1.18,11.89,.2,.003,1.49]],y),xe([[-9.4,4.2,0,2.8,.15],[-11.94,4.33,4.34,.65,.045],[-12.07,4.33,4.41,.48,.005]],S);let U=i(s),fe=i(s);U.position.set(-2.81,-.52,W*1.65),fe.position.set(-1.77,-.31,W*1.71),x.push(U),w.push(fe);for(let[Re,Ye,pe,be]of[[U,5,.78,-1.75],[fe,4,.88,-1.8]]){K(Re,S,4,16,(Ie,ve)=>[be*Ie-pe*(.92+mn(2*en*ve))*(.5-.24*Ie),.19*Ie+.039*Tn(2*en*ve),Ye*W*Ie]);for(let Ie of[0,.34,.68,.996])Q(Re,V,[be*Ie,.19*Ie,W*Ie*Ye],[be*Ie-pe*(1-.5*Ie),.19*Ie+.028,W*Ie*Ye],.009)}O(o,S,-6.69,.44,1.47*W,2.34,.36,1.29,.169);let Z=2.19*W,ie=.547,me=(Re,Ye,pe,be,Ie)=>Q(o,Ie,[Re,ie,Z],[Ye,ie,Z],pe,be,48);_e(P,[[-8.97,.378],[-8.975,.423],[-8.38,.538],[-8.28,.596]]),_e(Te,[[-8.34,.596],[-7.79,.713],[-7.45,.777]]),_e(y,[[-7.45,.777],[-6.88,.853],[-6.26,.887],[-5.66,.884],[-5.14,.851],[-5.04,.823]]),_e(N,[[-5.04,.823],[-4.96,.808],[-4.889,.781],[-4.855,.732],[-4.894,.684],[-4.95,.665]]),_e(ue,[[-4.95,.665],[-5.22,.655],[-5.4,.652]]),_e(B,[[-6.05,.893],[-6.036,.893]]),me(-8.96,-8.95,.385,.385,M),me(-5.44,-5.42,.65,.65,M);let ze=i(s);ze.position.set(0,ie,Z),b.push(ze);for(let Re=0;Re<30;Re++)K(ze,Re%3?V:P,3,7,(Ye,pe)=>{let be=Re*en/15+.163*Ye+.424*pe*pe,Ie=.161+pe*.479;return[-5.32+.063*Ye-.012*pe,Ie*mn(be),Ie*Tn(be)]});me(-5.34,-5.15,.193,.091,P),ee(o,N,-5.152,ie,Z,.056,.091,.091);for(let[Re,Ye,pe]of[[-1.35,1.91,.404],[9.4,.146,.267]]){let be=i(s),Ie=i(be),ve=i(Ie),Xe=Re<0,Oe=Xe?-.65:-.89,Ve=2.42-pe+Oe;be.position.set(Re,Oe,Ye*W),Ie.position.y=-Ve,v.push({pivot:be,axle:Ie,tyres:ve,main:Xe,k:W,r:pe,len:Ve}),Q(be,P,[0,0,0],[0,-Ve*.72,0],.104,.084),Q(be,N,[-.59,.046,0],[0,-Ve*.619,0],.038),Q(be,P,[.34,0,0],[0,-Ve*.43,0],.028);for(let et of[.33,.57,.68])Q(be,V,[0,-Ve*et,0],[0,-Ve*et-.041,0],.111);Q(Ie,N,[0,.59,0],[0,0,0],.064),Q(Ie,V,[-.143,.285,0],[0,.12,0],.032),Q(Ie,P,[-.143,.285,0],[0,.51,0],.026),Q(Ie,P,[0,0,-.19],[0,0,.19],.09);for(let et of Xe?[-.163,.163]:[0]){let We=Xe?.131:.105,at=[[.51,-1],[.72,-1],[.9,-.954],[.98,-.73],[1,-.45],[1,.45],[.98,.73],[.9,.954],[.72,1],[.51,1]];K(ve,D,at.length-1,36,(_t,ct)=>{let[xt,ut]=at[Math.round(_t*(at.length-1))];return[pe*xt*mn(2*en*ct),pe*xt*Tn(2*en*ct),et+We*ut]}),Q(ve,N,[0,0,et-We],[0,0,et+We],pe*.563,pe*.563,34),Q(ve,V,[0,0,et-We-.008],[0,0,et+We+.008],pe*.43,pe*.43,34),Q(ve,P,[0,0,et-We-.021],[0,0,et+We+.021],pe*.249,pe*.249,26);for(let _t=0;_t<8;_t++)ee(ve,N,.35*pe*mn(_t*en/4),.35*pe*Tn(_t*en/4),et+(We+.01)*W,.018,.018,.015);Q(ve,M,[0,0,et+(We+.022)*W],[0,0,et+(We+.026)*W],.051,.051),Q(ve,P,[0,0,et+(We+.027)*W],[0,0,et+(We+.031)*W],.032,.032),O(ve,R,.82*pe,0,et+.981*We*W,.056,.021,.006)}}}for(let W of[-3.69,1.36,3.7])O(a,S,W,1.375,0,.164,.292,.05,.02).rotation.z=.391,O(a,P,W-.052,1.245,0,.367,.042,.23,.021);function Ge(W,re,xe,U){let fe=new fr(W.map(([ie,me])=>new Se(ie,me))),Z=new Fl(fe,{depth:re,bevelEnabled:!1});he(o,Z,U,0,0,xe-re/2)}Ge([[-11.95,.6],[-12.13,4.09],[-11.94,4.29],[-10.14,4.29],[-7.54,1.36],[-6.28,1.08]],.23,0,y);for(let W of[-1,1])Ge([[-11.98,2.77],[-11.98,2.62],[-9.36,1.12],[-8.97,1.12]],.01,.126*W,S),Ge([[-11.51,2.97],[-10.86,3.85],[-10.63,3.85],[-11.25,2.97]],.01,.12*W,S),Ge([[-11.06,2.97],[-10.61,3.74],[-10.13,2.97],[-10.48,2.97],[-10.65,3.32],[-10.81,2.97]],.01,.12*W,S);O(l,k,1.31,-.714,0,12.64,.09,2.04,.035);for(let W of[-1,1])O(l,Y,1.3,-.658,W*.34,12.55,.01,.012),O(l,z,1.3,-.446,W*.975,12.6,.43,.107,.04),O(l,Y,1.3,-.22,W*.975,12.6,.013,.1);function Ae(W,re,xe){O(l,z,W,-.56,re,.62,.22,.64,.05),O(l,C,W,-.382,re,.74,.17,.64,.071),O(l,C,W-.315*xe,-.122,re,.185,.74,.62,.061).rotation.z=xe*.12,O(l,R,W-.345*xe,.267,re,.185,.21,.52,.062);for(let U of[-1,1])O(l,C,W,-.295,re+.316*U,.68,.374,.101,.046),O(l,z,W,-.103,re+.316*U,.553,.021,.092,.009)}for(let W of[-1,1]){for(let re of[-1.51,4.43]){Ae(re-1.04,W*.617,1),Ae(re+1.04,W*.617,-1),O(l,z,re,-.134,W*.627,.68,.063,.586,.031),O(l,Y,re,-.169,W*.627,.635,.01,.54),Q(l,P,[re,-.68,W*.627],[re,-.16,W*.627],.062);for(let xe of[-1,1])Q(l,R,[re+.166*xe,-.104,W*.642],[re+.166*xe,-.08,W*.642],.1)}O(l,z,6.82,-.204,W*.715,1.32,.926,.521,.04),O(l,R,6.82,.268,W*.715,1.33,.042,.55,.012)}O(l,C,1.45,-.4,-.68,2.76,.34,.655,.075),O(l,C,1.45,-.051,-.95,2.76,.59,.184,.072);for(let W of[.44,1.12,1.8,2.48])O(l,R,W,-.175,-.636,.665,.156,.55,.058);for(let W of[.44,2.46])O(l,k,W,.015,-.761,.38,.34,.143,.056).rotation.x=.27;Ae(.53,.637,1),Ae(2.38,.637,-1),O(l,z,1.45,-.092,.646,.577,.075,.55,.03),O(l,R,-4.03,-.344,-.11,1.83,.55,1.54,.12),O(l,k,-3.499,-.031,-.11,.62,.109,1.53,.038);for(let W of[-1,1])O(l,C,-4.55,.01,-.11+W*.363,.48,.196,.66,.091);O(l,z,-3.054,-.035,0,.071,1.3,2.11,.035),O(l,z,-4.91,-.037,0,.11,1.3,2.05,.035),O(l,z,7.51,-.037,0,.154,1.3,2.05,.035);for(let[W,re,xe,U]of[[P,.566,.859,.04],[M,.522,.827,.056],[z,.458,.767,.064],[M,.42,.751,.073]])K(c,W,48,14,(fe,Z)=>{let ie=mn(fe*en*2),me=Tn(fe*en*2);return Ke(6.98+Z*re*Math.sign(ie)*Math.abs(ie)**.295,.032+Z*xe*Math.sign(me)*Math.abs(me)**.295,1,U)});O(c,z,7.317,.047,1.332,.116,1.313,.025,.01),O(c,Y,7.276,.051,1.353,.012,1.235,.014),O(c,C,6.794,-.19,1.344,.22,.681,.067,.032),O(c,R,6.794,.121,1.352,.21,.196,.083,.036),O(c,z,6.985,-.541,1.391,.734,.226,.043),O(c,N,6.985,-.65,1.37,.964,.024,.192),O(c,Y,6.985,.638,1.198,.681,.028,.034),u.position.set(6.98,-.677,1.29);let I=i(u),E=i(u);E.position.set(0,-.875,1.202);for(let W of[-.525,.525]){Q(u,S,[W,-.065,.02],[W,-.883,1.21],.077),Q(u,P,[W,-.105,0],[W,-.924,1.207],.029),Q(E,S,[W,0,0],[W,-.768,.974],.077),Q(E,P,[W,-.046,0],[W,-.805,.964],.029),Q(u,N,[W-.031,-.875,1.202],[W+.031,-.875,1.202],.099),Q(I,N,[W,.895,.04],[W,-.737,2.143],.029);for(let re of[0,4,8])Q(I,P,[W,-re*.199,.04+re*.263],[W,.895-re*.204,.04+re*.263],.021)}for(let W=0;W<=8;W++){let re=W<=4?u:E,xe=-W*.201+(W<=4?0:.875),U=W*.262-(W<=4?0:1.202);O(re,S,0,xe,.081+U,1.04,.089,.289,.015),O(re,V,0,.046+xe,.108+U,.918,.009,.212),O(re,N,0,.039+xe,.222+U,1,.023,.018)}O(E,M,0,-.827,.973,1.041,.082,.112);let J=i(u);O(J,S,0,-.555,.65,1.11,.13,1.62,.06).rotation.x=.62,O(E,S,0,-.54,.407,1.06,.11,1.23,.049).rotation.x=.67,O(c,R,6.983,.619,1.218,.571,.019,.028);let oe=new hr({color:16775111});for(let W=0;W<8;W++){let re=W<=4?u:E;for(let xe of[-1,1])O(re,oe,xe*.458,.048-.201*W+(W<=4?0:.875),.22+W*.262-(W<=4?0:1.202),.048,.018,.021)}for(let W of[l,o,a,c,u,I,E,J,...x,...w,...b,...v.flatMap(re=>[re.pivot,re.axle,re.tyres])]){let re=new Map;for(let xe of[...W.children]){if(!xe.isMesh)continue;xe.updateMatrix();let U=xe.geometry.index?xe.geometry.toNonIndexed():xe.geometry;U.deleteAttribute("uv"),U.applyMatrix4(xe.matrix),re.has(xe.material)||re.set(xe.material,[]),re.get(xe.material).push(U),W.remove(xe)}for(let[xe,U]of re){let fe=he(W,Kh(U),xe);fe.castShadow=W!==l,fe.receiveShadow=W!==l&&W!==I&&W!==a&&xe!==q&&xe!==ae}}let le=document.createElement("canvas");le.width=le.height=64;let se=le.getContext("2d"),we=se.createRadialGradient(32,32,0,32,32,32);for(let[W,re]of[[0,"#fff"],[.09,"#fffb"],[.27,"#ffffff55"],[1,"#ffffff00"]])we.addColorStop(W,re);se.fillStyle=we,se.fillRect(0,0,64,64);let Ee=new ms(le);function Pe(W,re,xe,U,fe){let Z=new wl(new oa({map:Ee,color:fe,transparent:!0,depthWrite:!1,blending:Gl}));return Z.position.set(W,re,xe),Z.scale.setScalar(U),s.add(Z),Z}let tt=[Pe(1.45,-.51,1.79,1.46,16768927),Pe(1.45,-.51,-1.79,1.46,16768927)],Me=Pe(-5.924,1.15,11.9,1.24,16726307),Ce=dx(t,e,p),Je,qe;function Ue({az:W=0,el:re=0,bank:xe=0,span:U=32,focus:fe=0,fy:Z=0,fz:ie=0,lift:me=0,landing:_e=0,open:ze=0,pitch:Re=0,compression:Ye=0,fade:pe=0,distance:be=0,speed:Ie=0,alt:ve=0,smoke:Xe=0,spin:Oe=0,shadowOnly:Ve=!1,noseGear:et=_e,flap:We=0,spoilers:at=0,clock:_t=0,light:ct=0,tyreRun:xt=0,noseRun:ut=0},ln=1){if(Je=r.clientWidth,qe=r.clientHeight,!Je||!qe)return;let Tt=ln*Math.min(1.75,devicePixelRatio,Math.sqrt(188e4/(Je*qe))),xn=Math.round(Je*Tt),Wn=Math.round(qe*Tt);(r.width!==xn||r.height!==Wn)&&e.setSize(xn,Wn,!1),n.aspect=Je/qe,n.near=Math.max(.015,U*.091),n.far=U*4.5+45,n.fov=2*Math.atan(.24/n.aspect)*180/en;let Gt=U/.48;n.position.set(fe+Tn(W)*mn(re)*Gt,Z+Gt*Tn(re),ie+Gt*mn(W)*mn(re)),n.lookAt(fe,Z,ie),n.rotateZ(xe),n.updateProjectionMatrix();let Ht=-1.35,A=-2.42+.404+Ye;s.rotation.set(0,0,Re),s.position.set(Ht-Ht*mn(Re)+A*Tn(Re),-Ye+A-A*mn(Re)-Ht*Tn(Re),0);for(let{pivot:de,axle:Le,main:Ne,k:Be,r:$e,len:Qe,tyres:Ze}of v){let it=Ne?_e:et;de.visible=it>.001;let Mt=(1-it)*en*.5;de.rotation.x=Ne?Be*Mt:0,de.rotation.z=Ne?0:-Mt;let Jt=Ne?Ye:Ye+Math.max(0,-10.75*Math.tan(Re));Le.position.y=-Qe+Jt,Ze.rotation.z=-(Ne?xt:ut)/$e}for(let de of b)de.rotation.x=Oe;for(let de of x)de.rotation.z=.107*We;for(let de of w)de.rotation.z=-.128*at;for(let de of tt)de.material.opacity=ct*.94;let X=_t%1.46;Me.material.opacity=.16+.83*(Math.exp(-((X-.25)**2)/.0019)+Math.exp(-((X-.44)**2)/.0019)),a.visible=me<.996,l.visible=me>.002,a.scale.y=Math.max(.005,1-me),a.position.y=-.31*me,c.visible=u.visible=ze>.001,u.rotation.x=-2.212*(1-ze),u.scale.y=1-Ye/1.743,J.scale.y=.94+.06*ze;let te=Ma((ze-.24)/.76);E.rotation.x=2.97*(1-te*te*(3-2*te)),I.visible=ze>.24;let j=Ma((ze-.24)/.76);I.scale.y=.01+.99*j,I.rotation.x=.59*(1-j),Ce({shadowOnly:Ve,landing:_e,lift:me,compression:Ye,fade:pe,distance:be,speed:Ie,alt:ve,pitch:Re,smoke:Xe,open:ze}),e.render(t,n);let H=ec(6.98,.03,1.38).applyMatrix4(s.matrixWorld).project(n);Ue.entry=[50*(1+H.x),50*(1-H.y)]}return Ue.glassView=ce,Ue.renderer=e,Ue}function Ew(){let e=new Uint8Array(262144),t=4521;for(let i=0;i<e.length;i++)t=Math.imul(t,1664525)+1013904223>>>0,e[i]=t>>>24;let n=new na(e,64,64,64);return n.format=ql,n.minFilter=n.magFilter=bn,n.wrapS=n.wrapT=n.wrapR=cr,n.needsUpdate=!0,n}var Aw=`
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
 }`;function gx(r,e){let t=document.createElement("canvas"),n=t.getContext("2d");if(!n)return null;let i=new Vr,s=new ro(-1,1,1,-1,0,1),o={typeMask:{value:null},noiseField:{value:Ew()},screen:{value:new Se},letterHeight:{value:1},t:{value:0},portrait:{value:0}},a=new Sn({uniforms:o,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Aw});i.add(new zt(new dr(2,2),a));let l=!0;function c(f,d,h,g){let _=e.parentElement.getBoundingClientRect(),p=getComputedStyle(e),m=parseFloat(p.fontSize);t.width=h,t.height=g,n.scale(h/f,g/d),n.font=p.fontWeight+" "+m+"px "+p.fontFamily,n.textAlign="left",n.fillStyle="white",n.letterSpacing=p.letterSpacing;for(let v of e.children){let x=v.getBoundingClientRect(),w=v.textContent.toUpperCase(),T=n.measureText(w),S=Number.isFinite(T.fontBoundingBoxAscent)?(T.fontBoundingBoxAscent-T.fontBoundingBoxDescent)*.5:m*.36;n.save(),n.translate(x.left-_.left,x.top-_.top+x.height/2+S),n.scale(x.width/T.width,1),n.fillText(w,0,0),n.restore()}let b=new ms(t);o.typeMask.value?.dispose(),o.typeMask.value=b,o.screen.value.set(h,g),o.letterHeight.value=m*.73*g/d,l=!1}function u(f,d,h,g){let _=Math.min(devicePixelRatio,1.6,Math.sqrt(177e4/(d*h)),r.capabilities.maxTextureSize/Math.max(d,h)),p=Math.round(d*_),m=Math.round(h*_);(l||t.width!==p||t.height!==m)&&c(d,h,p,m),(r.domElement.width!==p||r.domElement.height!==m)&&r.setSize(p,m,!1),o.t.value=f,o.portrait.value=g?1:0,r.render(i,s)}return u.invalidate=()=>{l=!0},u.prepare=async()=>{r.extensions.has("KHR_parallel_shader_compile")?await r.compileAsync(i,s):r.compile(i,s)},u}var tc=2048,Cw=72;function _x(){let r=[],e=[],t=[];function n(d,h,g,_=0,p=0,m=0,b=0,v=0,x=0){let w=d.index?d.toNonIndexed():d;w.rotateX(v),w.rotateY(b),w.rotateZ(x),w.translate(_,p,-m);let{normal:T,position:S}=w.attributes,P=S.count,M=T.array,y=S.array,F=new Float32Array(P*4),N=new Float32Array(P*2),V=[(h>>16)/255,(h>>8&255)/255,(h&255)/255,g];for(let q=0;q<P;q++)F.set(V,q*4);if(w.setAttribute("finish",new fn(F,4)),w.setAttribute("uv",new fn(N,2)),g!==4&&g!==2&&g!==9&&g!==12&&g!==13){let q=[];for(let z=0;z<M.length;z+=9){let Y=M[z]+M[z+3]+M[z+6],C=M[z+1]+M[z+4]+M[z+7],R=M[z+2]+M[z+5]+M[z+8],k=Math.round(Math.abs(Y)*1e3),D=Math.round(Math.abs(C)*1e3),$=Math.round(Math.abs(R)*1e3),ce=k>=D&&k>=$?Y>0?0:1:D>=$?C>0?2:3:R>0?4:5,he=ce>>1,O=he===0?2:0,ee=he===1?2:1,Q=q[ce]??={ids:[],u:O,t:ee,l:100,r:-100,b:100,a:-100,v:y,uv:N};Q.ids.push(z);for(let K=z;K<z+9;K+=3)Q.l=Math.min(Q.l,y[K+O]),Q.r=Math.max(Q.r,y[K+O]),Q.b=Math.min(Q.b,y[K+ee]),Q.a=Math.max(Q.a,y[K+ee])}for(let z of q)if(z){let Y=z.r-z.l,C=z.a-z.b;if(Y*C<.0012||Y<.012||C<.012)continue;let R=g===3?51:g===0?56:Cw;z.w=Math.max(3,Math.round(R*Y+1e-4))+5,z.h=Math.max(3,Math.round(R*C+1e-4))+5,z.w<z.h&&([z.w,z.h]=[z.h,z.w],[z.u,z.t]=[z.t,z.u],[z.l,z.b]=[z.b,z.l],[z.r,z.a]=[z.a,z.r]),e.push(z)}}t.push(w)}function i(d,h){r.push({parts:t,from:d,to:h}),t=[]}function s(){e.sort((_,p)=>p.h-_.h||p.w-_.w);let d=[],h=0;for(let _ of e){let p=d.find(w=>w.at+_.w<=tc&&w.h>=_.h);p||(p={at:0,y:h,h:_.h},d.push(p),h+=_.h);let m=p.at+2.5,b=p.y+2.5;p.at+=_.w;let v=(_.w-5)/(_.r-_.l),x=(_.h-5)/(_.a-_.b);for(let w of _.ids)for(let T=w;T<w+9;T+=3)_.uv[T/3*2]=m+(_.v[T+_.u]-_.l)*v,_.uv[T/3*2+1]=b+(_.v[T+_.t]-_.b)*x}return h=Math.ceil(h/4)*4,{groups:r.map(({parts:_,from:p,to:m})=>({from:p,to:m,geo:Kh(_)})),height:h}}let o=(d,h,g,_,p,m,b,v,x=0,w=0,T=0,S=0)=>n(x?new ya(m,b,v,1,x):new Ni(m,b,v),d,h,g,_,p,w,T,S),a=(d,h,g,_,p,m,b,v)=>n(new Hr(1,16,10).scale(m,b,v),d,h,g,_,p),l=([d,h,g])=>new G(d,h,-g);function c(d,h,g,_,p,m=p,b=12){let v=l(g),x=l(_),w=x.clone().sub(v),T=v.addScaledVector(w,.5),S=new Gr(m,p,w.length(),b);S.applyQuaternion(new Zi().setFromUnitVectors(new G(0,1,0),w.normalize())),n(S,d,h,T.x,T.y,-T.z)}function u(d,h,g,_,p=!1,m=1){let b=new ca(g.map(l),p);n(new Nl(b,Math.max(6,Math.round(g.length*m)),_,6,p),d,h)}function f(d,h,g,_,p,m=!1){let b=new an,v=[],x=[];for(let w=0;w<=_;w++)for(let T=0;T<=g;T++){let[S,P,M]=p(T/g,w/_);v.push(S,P,-M);let y=w*(g+1)+T;w&&T&&(m?x.push(y-1,y,y-g-2,y,y-g-1,y-g-2):x.push(y-1,y-g-2,y,y,y-g-2,y-g-1))}b.setAttribute("position",new Rt(v,3)),b.setIndex(x),b.computeVertexNormals(),n(b,d,h)}return{add:n,zone:i,finalize:s,box:o,ball:a,rod:c,line:u,surface:f}}var kt=Math.PI,{sin:pt,cos:gn,sqrt:_C,abs:nc,pow:xx,exp:Qh}=Math,nm=(r,e)=>Math.sign(r)*xx(nc(r),e);function vx(){let{box:r,add:e,ball:t,line:n,rod:i,surface:s,zone:o,finalize:a}=_x(),l=15194821,c=16775923,u=15524821,f=13021073,d=11440241,h=1382690,g=3421754,_=2109766,p=3676948,m=9392432,b=7815465,v=15519385,x=13358043,w=16773051,T=11691832,S=593170;function P(C,R,k){let D=k?.59:.378,$=k?.373:.304,ce=k?.47:.665,he=(K,ge=0)=>[1.273,($+ge)*nm(pt(K),ce)+1.275,R+(D+ge)*nm(gn(K),ce)],O=new fr;O.moveTo(-.7,.785),O.lineTo(.7,.785),O.lineTo(.7,1.763),O.lineTo(-.7,1.763),O.closePath();let ee=new to;for(let K=0;K<=48;K++){let[,ge,ke]=he(K*kt/24,.081);ee[K?"lineTo":"moveTo"](ke-R,ge)}O.holes.push(ee),e(new ua(O),l,0,C*1.273,0,R,-C*kt/2);for(let[K,ge,ke,De,Ke,ae]of[[1.273,.081,1.27,.067,l,0],[1.27,.067,1.268,.054,f,0],[1.268,.054,1.275,.037,l,0],[1.275,.037,1.326,.009,f,0],[1.326,.009,1.342,0,v,2],[1.342,0,1.37,-.014,h,0],[1.37,-.014,1.384,-.024,5134693,0]])s(Ke,ae===0?12:ae,48,1,(ne,L)=>{let[,Te,ue]=he(ne*2*kt,ge+(De-ge)*L);return[C*(K+(ke-K)*L),Te,ue]},C>0);let Q=new fr;for(let K=0;K<=48;K++){let[,ge,ke]=he(K*kt/24,-.023);Q[K?"lineTo":"moveTo"](ke-R,ge)}e(new ua(Q),16777215,13,C*1.384,0,R,-C*kt/2),r(12101778,0,C*1.271,1.283,R+.698,.004,.949,.002),r(h,0,C*1.122,.809,R,.071,.008,.182,.003);for(let K=0;K<4;K++)r(K===0?w:7631988,4,C*1.122,.814,R-.06+K*.04,.019,.002,.007)}r(4671060,3,0,-.048,8.12,2.8,.096,17.5);for(let C of[-1,1]){for(let R=0;R<11;R++)P(C,.55+R*1.4,R<2);r(l,0,C*1.292,1.273,15.959,.038,.976,1.414),r(b,1,C*1.23,.426,8.15,.15,.748,17),r(m,1,C*1.176,.753,8.15,.238,.103,17,.019),r(v,2,C*1.054,.781,8.15,.009,.009,17),r(p,1,C*1.084,.701,8.15,.092,.046,17,.012),r(w,4,C*1.124,.107,8.15,.019,.01,17),r(h,0,C*1.158,.061,8.15,.05,.086,17),s(l,0,24,1,(R,k)=>[C*(.693+.602*gn(R*kt/2)),1.644+.509*pt(R*kt/2),17*k-.35],C<0),r(f,0,C*1.245,1.741,8.15,.125,.078,17,.037),r(v,2,C*1.179,1.743,8.15,.01,.014,17),r(w,4,C*1.204,1.786,8.15,.034,.016,17),r(l,0,C*.703,2.153,8.15,.23,.086,17,.042),r(w,4,C*.587,2.117,8.15,.033,.016,17),r(v,2,C*.562,2.139,8.15,.005,.009,17);for(let R=0;R<12;R++){let k=.55+R*1.4;for(let[$,ce,he,O]of[[.048,v,2,0],[.031,c,4,.006]])i(ce,he,[C*.912,2.126,k],[C*.912,2.108-O,k],$,$,20);let D=[];for(let $=0;$<11;$++)D.push([C*(.693+.599*gn(kt*$/20)),1.644+.506*pt(kt*$/20),k+.7]);n(12759450,12,D,.0012)}}r(l,0,0,2.173,8.15,1.13,.057,17),o(-1,17);function M(C,R){let k=R/2;for(let D of[-1,1]){r(b,1,D*(k+1.37)/2,1.08,C,1.374-k,2.25,.118,.019),r(p,1,D*(k+.036),1.009,C-.064,.086,2.038,.062,.01),r(v,2,D*(k+.071),1,C-.098,.006,1.999,.011),r(v,2,D*(k-.008),1,C+.007,.007,2.03,.146),r(p,1,D*(k+.082),.068,C-.076,.182,.136,.046,.015),r(h,0,D*.947,1.21,C-.062,.003,1.879,.007),r(v,2,D*(k+.123),1.073,C-.067,.017,.244,.027,.007),r(h,0,D*(k+.164),.14,C-.067,.146,.081,.014,.005);for(let $=0;$<5;$++)r(6841702,2,D*(k+.164),.118+$*.011,C-.078,.12,.003,.006)}r(b,1,0,2.084,C,R+.033,.198,.13,.016),r(v,2,0,1.991,C-.084,R+.122,.009,.018),r(w,4,0,1.982,C,.54,.008,.036),r(v,2,0,.003,C,R,.006,.018)}function y(C,R,k,D,$,ce,he,O,ee,Q,K,ge,ke){function De(ae,ne,L){let Te=2*ae-1,ue=2*ne-1,B=nc(Te),ye=nc(ue),Ge=1-B,Ae=1-ye,I=1-.095*(B*ye)**5,E=D*.5*(Te*(.975+.036*ye**2))*I,J=$*.5*(ue*(.988+.021*B**3))*I,oe=xx(Math.max(0,(1-Te*Te)*(1-ue*ue)),.416),le=(.028*pt(29*ue+ge+9*Te)+.05*pt(ue*14+10*Te*Te+ge))*Qh(-6*Ge)+(.051*gn(Te*22+ge+ue*9)+.031*pt(Te*45+ge))*Qh(-7*Ae),se=.082*Qh(-((Te+.21*ge%1)**2)*32)*Qh(-Ae*6),we=L*ce*(.5*oe+(le-se)*Math.min(1,5*oe)),Ee=J*gn(ee)-E*pt(ee);return E=E*gn(ee)+J*pt(ee),J=Ee*gn(O)-we*pt(O),we=we*gn(O)+Ee*pt(O),[C+E*gn(he)+we*pt(he),R+J,k+E*pt(he)-we*gn(he)]}for(let ae of[1,-1])s(Q,K,26,21,(ne,L)=>De(ne,L,ae),ae<0);let Ke=[];for(let[ae,ne,L,Te]of[[0,0,1,0],[1,0,0,1],[1,1,-1,0],[0,1,0,-1]])for(let ue=0;ue<16;ue++)Ke.push(De(ae+L*ue/16,ne+Te*ue/16,0));n(ke||Q,5,Ke,.0045,!0)}function F(C,R,k,D){let $=C*(D?.719:.818),ce=he=>R+he*k;r(S,0,$,.139,R,.483,.246,.537,.052),r(p,1,$,.269,R,.703,.166,.724,.053),r(v,2,$,.286,R,.71,.009,.733,.004),r(f,5,$,.394,R,.678,.15,.688,.066),r(u,5,$,.474,ce(-.032),.658,.168,.685,.075),r(f,5,$,.913,ce(.334),.664,1.107,.204,.096,0,-k*.093),r(14799806,5,$,.929,ce(.267),.667,1.146,.189,.093,0,-k*.092),s(u,6,32,36,(he,O)=>{let ee=2*he-1,Q=.532+O*.757,K=pt(8*kt*he+O*6)*pt(8*kt*he-O*6);return[$+ee*(.232+.021*pt(O*kt)),Q,ce(.066+.076*O+.037*ee*ee-.026*pt(2*kt*O)+.0028*K)]},k<0);for(let he of[-1,1]){s(l,5,18,22,(ee,Q)=>{let K=ee*kt*2;return[$+he*(.259+.013*pt(Q*kt)-.026*Q*Q)+.077*nm(gn(K),.73),.492+.839*Q,ce(.126+Q*.123-.115*pt(K)*(.79+.21*pt(Q*kt)))]},k>0);let O=[0,.15,.35,.52,.72,.87,1].map(ee=>[$+he*(.216+.012*pt(ee*kt)-.017*ee),.536+.684*ee,ce(.058+.127*ee-.027*pt(ee*kt))]);n(d,5,O,.0045,!1,2),r(l,5,$+he*.354,.532,R,.133,.327,.69,.061),r(m,1,$+he*.354,.694,R,.135,.059,.687,.025),r(v,2,$+he*.354,.707,R,.136,.007,.651,.003),r(u,5,$+he*.354,.752,ce(.047),.128,.074,.514,.033),r(h,0,$+he*.354,.728,ce(-.265),.091,.012,.082,.005);for(let ee of[-1,1])r(x,2,$+he*.354+ee*.019,.738,ce(-.265),.022,.012,.041,.006);D&&(s(5524805,10,4,24,(ee,Q)=>[$+he*(.019+.178*Q+.045*(ee-.5)),.593+.704*Q,ce(-.071+.165*Q-.044*pt(kt*Q))],he<0),r(5260856,0,$+he*.062,.764,ce(-.071),.054,.088,.017,.005,0,-.112,-he*.24),r(x,2,$+he*.062,.765,ce(-.08),.039,.051,.011,.004,0,-.112,-he*.24))}r(l,5,$,1.34,ce(.251),.511,.303,.172,.079,0,-k*.1),r(u,5,$,1.359,ce(.175),.493,.25,.132,.059,0,-k*.098);for(let he of[-1,1])n(d,5,[[-.208,he*.091],[-.148,he*.112],[.148,he*.112],[.208,he*.091]].map(([O,ee])=>[$+O,1.355+ee,ce(.119+ee*.11)]),.002,!1,3);k===1&&!D&&(r(f,5,$,.976,ce(.441),.513,.579,.045,.021,0,-.093),r(b,1,$,1.038,ce(.469),.423,.248,.019,.009,0,-.093),r(v,2,$,1.038,ce(.48),.406,.229,.014,.007,0,-.093),r(S,0,$,1.038,ce(.486),.399,.221,.012,.005,0,-.093),r(f,5,$,.753,ce(.449),.469,.094,.03,.014,0,-.093)),D?(i(h,0,[$,.591,ce(-.079)],[$,.591,ce(-.034)],.055),i(x,2,[$,.591,ce(-.082)],[$,.591,ce(-.079)],.043),r(S,0,$,.591,ce(-.089),.061,.019,.015,.007)):y($,.746,ce(-.064),.459,.371,.187,k===1?0:kt,-.24,.052*C,_,7,R,7693901)}for(let C of[-1,1]){F(C,1.879,1,!0),r(h,0,C*1.15,.685,1.398,.251,.374,2.461,.044),r(m,1,C*1.15,.857,1.398,.243,.041,2.347,.019),r(h,0,C*1.119,.888,1.44,.153,.027,.426,.008);for(let R=0;R<6;R++)i(x,2,[C*1.13,.895,1.284+.059*R],[C*1.13,.923,1.284+.059*R],.015,.01);r(h,0,C*.852,1.436,3.079,.281,.429,.045,.019);for(let R=0;R<12;R++)r(5856868,2,C*.853,1.579-R*.027,3.053,.219,.006,.012);i(g,0,[C*.719,.442,1.104],[C*.719,.83,1.185],.027),n(h,0,[[-.133,.956],[-.131,.877],[-.088,.852],[.088,.852],[.131,.877],[.133,.956]].map(([R,k])=>[C*.719+R,k,1.207]),.017,!1,3),r(S,0,C*.719,.855,1.207,.119,.073,.064,.019),r(g,0,C*.719,.856,1.175,.092,.052,.012,.005);for(let R of[-1,1])r(h,0,C*.719+R*.13,.958,1.207,.042,.039,.048,.013),r(R===C?8529188:g,0,C*.719+R*.127,.977,1.207,.019,.008,.016,.004)}M(3.18,.899);let N=3159355;r(h,0,0,.321,1.039,.367,.642,1.368,.036),r(N,0,0,.643,1.039,.386,.043,1.351,.016),r(S,0,0,.664,1.039,.365,.014,1.271,.006),r(f,0,0,2.092,1.011,.613,.142,1.512,.061),r(g,0,0,2.057,1.005,.565,.091,1.423,.034),r(h,0,0,2.015,1.018,.53,.023,1.299,.011);for(let C of[-1,1])r(4738644,2,C*.182,.661,1.04,.005,.006,1.287),r(4738644,2,C*.267,2.016,1.018,.004,.004,1.282);for(let C of[!1,!0]){let R=C?1.999:.675,k=C?-1:1;for(let D=0;D<4;D++)for(let $=-1;$<=1;$++){let ce=C?.171:.118,he=$*ce,O=.562+D*.305;r(2501426,0,he,R,O,ce-.003,.012,.3,.004);for(let ee of[-1,1])for(let Q of[-1,1])t(9739434,2,he+ee*ce*.43,R+k*.006,O+Q*.136,.0026,.002,.0026);if(!C&&$!==0&&D<2){r(S,0,he,.685,O,.106,.012,.276,.004),r(1651520,9,he,.692,O-.05,.093,.004,.134);for(let ee of[-1,1])r(10663869,4,he+ee*.045,.694,O-.05,.001,.001,.126);for(let ee=0;ee<4;ee++)for(let Q=0;Q<6;Q++)r(5593181,0,he+(Q-2.5)*.015,.692,O+.044+.021*ee,.011,.008,.014);continue}if(!(!C&&$===0&&D>=2))for(let ee=0;ee<4;ee++)for(let Q=0;Q<4;Q++){let K=he+(Q-1.5)*ce*.218,ge=O+(ee-1.5)*.064;(Q+D)%3===0?(i(S,0,[K,R,ge],[K,R+k*.012,ge],.008),i(x,2,[K,R+k*.012,ge],[K,R+k*.026,ge+.005],.003,.0025)):D===1&&C?(i(7238778,0,[K,R,ge],[K,R+k*.017,ge],.011),r(c,4,K,R+k*.018,ge,.002,.001,.01)):(r(S,0,K,R+k*.011,ge,.021,.012,.032),r(5857640,0,K,R+k*.017,ge,.015,.008,.022),(D*$+2*Q+ee)%4===1&&r(D%2?15187582:9296616,4,K,R+k*.022,ge-.005,.012,.002,.004)),r(13223868,4,K,R+k*.007,ge-.023,.011,.001,.002)}}}for(let C of[-1,1]){r(g,0,.027*C,.701,1.285,.051,.055,.345,.014),r(S,0,.027*C,.727,1.285,.019,.008,.311,.004);for(let R=0;R<9;R++)r(14078141,4,.046*C,.729,1.151+R*.033,.007,.001,.002);i(x,2,[.027*C,.724,1.299],[.027*C,.813,1.339],.011),r(h,0,.035*C,.822,1.339,.064,.037,.046,.011),r(x,2,.035*C,.841,1.339,.044,.003,.011),i(S,0,[.026*C,.681,1.542],[.026*C,.697,1.542],.016),r(13742208,4,.026*C,.698,1.546,.002,.002,.013)}o(-1,3.34);function V(C,R,k,D,$,ce){r(p,1,C,R*.477,k,D-.019,R*.934,$-.029,.021);let he=C-D*.5;r(f,8,C,R-.029,k,D+.043,.063,$+.03,.016),r(v,2,he-.012,R-.068,k,.018,.009,$-.009),r(w,4,he-.009,R-.078,k,.009,.008,$-.019),r(w,4,he+.024,.098,k,.011,.009,$-.039);for(let O=0;O<ce;O++){let ee=$/ce,Q=k+ee*(O-(ce-1)/2);r(m,1,he,.407,Q,.035,.533,ee-.005,.008),r(m,1,he,R-.151,Q,.035,.125,ee-.005,.007),r(p,1,he-.018,R-.147,Q,.003,.042,.162),r(v,2,he-.024,R-.136,Q,.015,.009,.172,.004),r(v,2,he-.017,.135,Q,.002,.007,ee-.013)}}function q(C,R,k){i(c,0,[C,R,k],[C,R+.009,k],.067,.089,28),i(v,2,[C,R+.009,k],[C,R+.011,k],.089,.089,28),i(c,0,[C,R+.011,k],[C,R+.016,k],.09,.09,28),i(c,0,[C,R+.016,k],[C,R+.096,k],.033,.05,28),i(p,1,[C,R+.096,k],[C,R+.0965,k],.044,.044,28),n(c,0,[[C+.044,R+.086,k],[C+.073,R+.079,k],[C+.065,R+.056,k],[C+.039,R+.049,k]],.005,!1,4)}function z(C,R,k){i(b,2,[C,R+.001,k],[C,R+.143,k],.066,.057,32),i(v,2,[C,R+.142,k],[C,R+.148,k],.058,.058,32);for(let D=0;D<3;D++){let he=function(O){return[C+$*(1-gn(1.91*O)),R+.119+(.37-.054*D)*pt(1.62*O),k+ce*.101*O*O]},$=D===1?-.092:.024+D*.029,ce=D===2?1:-1;n(4543276,0,[0,.25,.5,.75,1].map(he),.0026,!1,3);for(let O=0;O<4;O++){let ee=.554+O*.142,[Q,K,ge]=he(ee);if(O===3){t(10068070,0,Q,K,ge,.009,.011,.009);continue}for(let ke=0;ke<5;ke++){let De=ke*2*kt/5+D+.4*O;s(ke===2?16771022:c,5,5,5,(Ke,ae)=>{let ne=(Ke-.5)*.042*(.1+.9*pt(ae*2.69));return[Q+pt(De)*.032*ae+gn(De)*ne,K+gn(De)*.032*ae-pt(De)*ne,ge+.009*pt(ae*5)-ne*ne*16+.015*ae*(ke%2)]})}t(13144382,0,Q,K,ge-.009,.008,.01,.007)}}for(let D=0;D<7;D++){let $=D*2.4;s(3753523,0,5,12,(ce,he)=>[C+.123*he*gn($)+.04*(ce-.5)*pt($)*pt(kt*he),R+.148+.076*pt(3*he)+.061*(D%2)*he-.019*nc(ce-.5),k+.124*he*pt($)-.04*(ce-.5)*gn($)*pt(kt*he)])}}r(b,1,-.899,.228,5.351,.803,.355,3.79,.042),r(w,4,-.521,.094,5.351,.008,.012,3.719),r(v,2,-.496,.274,5.351,.006,.008,3.77);for(let C=0;C<4;C++){let R=3.958+C*.93;r(l,5,-.879,.459,R,.824,.213,.925,.073),r(u,5,-1.107,.843,R,.249,.681,.924,.096,0,0,.157),n(d,5,[[-.574,R-.451],[-.49,R-.439],[-.467,R-.38],[-.466,R+.38],[-.49,R+.439],[-.574,R+.451]].map(([k,D])=>[k,.486,D]),.003,!1,4)}for(let[C,R]of[4.079,4.494,6.391,6.802].entries())y(-.873,.77,R,.491,.464,.188,kt/2,C%2?-.224:-.105,C%2?.175:-.146,[_,T,11375737,_][C],7,C+3,f);V(1.023,.887,5.305,.568,3.751,6),z(1.041,.891,6.358),r(b,1,.966,.907,4.741,.304,.034,.414,.013),r(v,2,.966,.923,4.741,.305,.006,.406),r(h,0,.966,.928,4.741,.295,.008,.393),q(.966,.932,4.661);for(let C of[-1,1])F(C,7.962,1,!1),F(C,10.332,-1,!1),r(m,1,C*.957,.757,9.151,.701,.058,.837,.023),r(v,2,C*.957,.744,9.151,.705,.008,.842,.004),r(p,1,C*1.112,.409,9.151,.089,.686,.377,.03),q(C*.917,.787,9.07+C*.095);M(11.22,1.069),o(3.27,11.33),r(m,1,0,1.078,15.969,2.8,2.232,.149),r(p,1,-.232,1.144,15.854,1.742,1.55,.126,.059);for(let C of[-1,1]){let R=-.232+C*.897;r(w,4,R,1.244,15.869,.025,1.39,.009),r(v,2,R+C*.028,1.244,15.874,.009,1.399,.018)}r(w,4,-.232,1.94,15.847,1.764,.019,.035);for(let C=0;C<7;C++)r(C%2?14469551:14864567,5,-.232,.668+C*.188,15.774,1.719,.185,.106,.039);for(let C of[-1,1]){let R=-.232+C*.691;i(v,2,[R,1.48,15.754],[R,1.48,15.693],.055,.055,24),i(p,2,[R,1.48,15.698],[R-C*.05,1.443,15.569],.012),i(v,2,[R-C*.05,1.477,15.565],[R-C*.05,1.45,15.561],.04,.04,24),i(16772038,4,[R-C*.05,1.449,15.561],[R-C*.05,1.372,15.549],.041,.057,24),i(v,2,[R-C*.05,1.373,15.549],[R-C*.05,1.368,15.549],.057,.057,24)}r(p,1,-.231,.237,14.62,1.598,.445,2.154,.061),r(w,4,-.231,.093,13.544,1.483,.009,.01),r(f,5,-.231,.41,14.62,1.611,.289,2.139,.089),r(c,5,-.231,.55,14.62,1.622,.241,2.146,.089);function Y(C,R,k){let D=2*C-1,$=nc(D),ce=Math.max(0,($-.77)/.23),he=Math.max(0,(.157-R)/.157),O=.996*(D-.188*ce*ce*Math.sign(D)),ee=k?13.744+R*.591+.023*pt(4*D):13.281+2.36*R+.21*he*he,Q=pt(28*D+pt(4*ee))*.007+gn(41*D-3*ee)*.004+pt(7*D+ee*7)*.01,K=.366*ce**1.6+(k?0:.285)*he**1.7,ge=.727+.029*gn(3.6*D)+.011*pt(3*ee+D*3)+Q*(.51+ce+he);return[-.231+O+.092*Math.sign(D)*ce+Q*ce+(k?.014*Math.sign(D)*ce:0),ge-K+(k?.023+.005*gn(D*18):0),ee]}s(c,11,86,52,(C,R)=>Y(C,R,!1)),s(10385750,7,86,18,(C,R)=>Y(C,R,!0));for(let C of[.032,.067,.937,.97])n(14864301,5,Array.from({length:65},(R,k)=>Y(k/64,C,!0)),.003,!1);for(let C=0;C<98;C++){let[R,k,D]=Y(C/97,0,!0);n(11835765,5,[[R,k,D],[R+.002,k-.008,D-.011],[R+.003*pt(C),k-.011,D-.027]],.0027)}for(let C of[-1,1]){let R=-.232+C*.377;y(R,1.023,15.426,.787,.584,.234,C*.082,-.194,.045*C,_,7,C+4,d),y(R,.972,15.176,.764,.478,.257,C*.043,-.258,-C*.049,c,11,1.23*C,u)}y(-.232,.922,14.943,.661,.309,.171,.014,-.177,.019,10973249,7,4.1,f),V(1.106,.862,13.469,.383,3.919,6),z(1.084,.866,14.519);for(let[C,R,k]of[[0,.889,_],[1,.925,f]])r(k,5,1.074,R,13.292,.237,.033,.322,.005,.063+C*.105),r(u,0,1.078,R,13.292,.229,.027,.323,.002,.063+C*.105);return o(11.3,16.2),a()}function Rw(){let r=5317,e=new Uint8Array(256*256*4);for(let n=0;n<e.length;n++)r=Math.imul(r,1664525)+1013904223>>>0,e[n]=r>>>24;let t=new $i(e,256,256);return t.wrapS=t.wrapT=cr,t.generateMipmaps=!0,t.minFilter=Xl,t.magFilter=bn,t.needsUpdate=!0,t}async function yx(){let r=await fetch("media/cabins.bin?v=7");if(!r.ok)throw Error("Cabin lighting "+r.status);let e=r.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer()),n=0,i=0;for(let o=0;o<t.length;o+=2)n=n+t[o]&63,i=i+t[o+1]&15,t[o]=Math.round(n*255/63),t[o+1]=i*17;let s=new $i(t,tc,t.length/(2*tc),ma);return s.minFilter=s.magFilter=bn,s.needsUpdate=!0,s}function Mx(r,e,t){let n=new $i(new Uint8Array([217,0]),1,1,ma);n.needsUpdate=!0;let i=new Sn({side:hi,uniforms:{panorama:{value:t},viewSize:{value:new Se(1,1)},atlas:{value:n},tex:{value:Rw()},size:{value:new Se(tc,r)}},vertexShader:`
   attribute vec4 finish;
   uniform vec2 size;
   varying vec2 lightUv;
   varying vec3 P,N;
   varying vec4 pigment;
   void main(){
     P=position;N=normal;lightUv=uv/size;pigment=finish;
     gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,fragmentShader:`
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
   }`});return e.then(s=>{s&&s.image.height===r?i.uniforms.atlas.value=s:console.warn("Cabin light map unavailable")}),i}var ic=Math.PI,im=r=>Math.max(0,Math.min(1,r)),jh=r=>im(r)**2*(3-2*im(r));function bx(r,e,t){let n=new Vr,i=new hn(68,1,.018,45);n.background=e;let{height:s,groups:o}=vx(),a=Mx(s,t,e),l=o.map(({geo:_,from:p,to:m})=>{let b=new zt(_,a);return n.add(b),{chunk:b,start:p,end:m}}),c=[[.101,0,1.239,-.214],[.159,0,1.275,.182],[.202,0,1.323,.645],[.26,.018,1.346,2.78],[.321,-.028,1.26,4.655],[.383,.047,1.277,7.18],[.434,0,1.316,10.77],[.477,.111,1.237,12.13],[.514,.097,1.298,12.988],[.55,-.232,1.302,14.003],[.582,-.805,1.275,14.55],[.607,-1.408,1.275,14.55]];function u(_,p){let m=Math.max(0,Math.min(c.length-2,c.findLastIndex(y=>y[0]<=_))),b=c[m],v=c[m+1],x=c[Math.max(0,m-1)],w=c[Math.min(c.length-1,m+2)],T=v[0]-b[0],S=im((_-b[0])/T),P=T*(v[p]-x[p])/(v[0]-x[0]),M=T*(w[p]-b[p])/(w[0]-b[0]);return b[p]+(v[p]-b[p])*jh(S)+S*(1-S)*((1-S)*P-S*M)}let f=new hn(70,1,.053,30),d=new Fi(384,384);function h(_){let p=jh((_-.602)/.078);f.position.set(-1.184,.12*p+1.268,-14.55+.191*p),f.lookAt(.03,.936,-15.401-.15*p);for(let{chunk:m,start:b,end:v}of l)m.visible=v>11.3;return a.uniforms.viewSize.value.set(384,384),r.setRenderTarget(d),r.render(n,f),r.setRenderTarget(null),d.texture}function g(_,p,m,b=1){let v=b*Math.min(1.52,devicePixelRatio,Math.sqrt(162e4/(p*m))),x=Math.round(p*v),w=Math.round(m*v);(r.domElement.width!==x||r.domElement.height!==w)&&r.setSize(x,w,!1),a.uniforms.viewSize.value.set(x,w);let T=jh((_-.493)/.092),S=u(_,3),P=u(_,1),M=u(_,2);for(let{chunk:y,start:F,end:N}of l)y.visible=S<N+.46&&S>F-16.5;return i.aspect=p/m,i.fov=(p/m<.834?96:Math.min(83,2*Math.atan(1.208*m/p)*180/ic))+4*Math.sin(T*ic),i.position.set(P,M,-S),i.rotation.order="YXZ",i.rotation.y=T*ic/2+.032*Math.sin((_-.205)*29)*(1-T),i.rotation.x=-.042-.047*Math.sin(ic*jh((_-.117)/.377))+.042*T,i.rotation.z=.01*Math.sin(31*_)*(1-T)-.035*Math.sin(T*ic),i.updateProjectionMatrix(),r.render(n,i),!0}return{travel:g,reflect:h}}function Sx(r){let e=yx().catch(()=>null),t=r.renderer,n=document.querySelector(".sky"),i=new In(n);i.colorSpace=Pn,n.naturalWidth?i.needsUpdate=!0:n.addEventListener("load",()=>{i.needsUpdate=!0},{once:!0});let s=bx(t,i,e);function o(a,l,c,u){let f=Math.max(0,Math.min(1,(a-.486)/.12)),d=Math.min(.94,.68*l/c/(n.naturalWidth/n.naturalHeight||1.65));return i.repeat.set(d,.68),i.offset.set((1-d)*(.83-.67*f),.025),s.travel(a,l,c,u)}return o.ready=e,o.reflect=a=>{r.glassView.value=s.reflect(a)},o}var Pw=r=>Math.max(0,Math.min(1,r)),rc=(r,e,t)=>Pw((r-e)/(t-e)),Tx=(r,e,t)=>r+(e-r)*t,Zt=(r,e,t)=>{let n=rc(r,e,t);return n*n*(3-2*n)},rm=Math.PI,ni=.856,sm=.895,ef=.943,wx=1370,Iw=wx*(ef-ni);function om(r){let e=rc(r,ni,ef);return wx*Math.min(r-ni,0)+Iw*(e-e**3+.5*e**4-.5)}function am(r,e,t=0){let n=e<.834,i=Zt(r,.611,.752),s=Zt(r,.757,.861),o=.791,a=Zt(r,.76,o),l=Zt(r,o,.821),c=Zt(r,o+.004,.824),u=Zt(r,.827,ni+.004),f=rc(ni-r,0,ni-.766),d=f*(.94+5.9*f+1.65*f*f),h=1-Zt(r,ni,ef),g=om(r),_=Zt(r,ni+.004,sm),p=Math.max(0,r-ni)*27,m=Math.max(0,r-sm)*27,b=.096*Zt(r,ni,.865)+.177*Math.sin(10.7*p)*Math.exp(-5.1*p)*(1-Zt(r,.89,.919)),v=.094*Math.sin(14*m)*Math.exp(-6.5*m)*(1-Zt(r,.913,.932)),x=.017*Zt(r,.73,.79)+.065*u-.082*_-v/10.75,w=Zt(r,.944,.998),T=rc(r,ni,ef),S=Zt(r,.771,.882),P=Zt(r,.86,.977),M=.004*Math.sin(p*9)*Math.exp(-4.8*p),y=Zt(r,.953,1),F=y*(1-Math.cos(t*.43))*.5,N=y*Math.sin(t*.32),V=n?0:Math.max(0,e-1.83)*12.6,z=(n?27.35:26.6)+V+(n?-.97:-1.5)*S+(n?.52:.85)*P-(n?.32:.82)*F,Y=z*Math.exp(Math.log((n?.145:.318)/z)*(1-i)),C=.067+.208*Zt(r,.663,.751)+.285*S-.088*P+.024*N,R=.012+.085*Zt(r,.645,.754)-.071*s+.025*P+(n?.104:0)*s+.009*F,k=Tx(.5,n?-.13:.145,i**2.28)+(n?.7:.885)*S-(n?.41:.43)*P+.16*N,D=Tx(.155,n?-.18:.02,i**2.68)+.26*s-.28*Math.sin(s*rm)-.112*P-.052*Math.sin(p*10.4)*Math.exp(-3.8*p)+(n?1.14:0)*s+.08*F,$=.042*Math.sin(i*rm)-.012*Math.sin(rm*S)+M,ce=112*r+g*.52+t*1.7*y;return{az:C,el:R,span:Y,focus:k,fy:D,fz:1.28*(1-i**2),bank:$,landing:l,noseGear:c,open:w,pitch:x,compression:b,flap:Zt(r,.749,.824)*(1-Zt(r,.922,.971)),spoilers:Zt(r,.86,.874)*(1-Zt(r,.917,.946)),fade:a,alt:d,distance:g,speed:h,smoke:rc(r,ni,.893),spin:ce,tyreRun:Math.max(0,g-om(ni)),noseRun:Math.max(0,g-om(sm)),light:a*(1-Zt(r,.9,.94)),clock:r*27+t*y}}function lm(r,e,t){let{az:n,fy:i,el:s,alt:o,span:a,speed:l,distance:c}=e,u=.5+t*((i+2.42+o)*Math.cos(s)-18*Math.sin(s))/(a+8.64),f=-.075*c+4*(n-.46);r.style.transformOrigin="50% 63.5%",r.style.transform="translate3d("+f+"%,"+(u-.65)*100+"%,0) scale(1.41,"+(t<.834?1.63:1.51)+")",r.style.setProperty("--drift",-.189*c+"%"),r.style.setProperty("--streak",l*2.3+"px")}ka.registerPlugin(rt);rt.config({ignoreMobileResize:!0});var nt=r=>document.querySelector(r),Ss=r=>Array.from(document.querySelectorAll(r)),bs=r=>Math.max(0,Math.min(1,r)),Yr=(r,e,t)=>bs((r-e)/(t-e));function st(r,e,t){let n=Yr(r,e,t);return n*n*(3-2*n)}var Ki=(r,e,t)=>r+(e-r)*t,At=(r,e)=>{r.style.opacity=e,r.style.visibility=e<1e-4?"hidden":"visible"},Ox=nt(".stage"),Hn=nt(".story"),Ln=nt("#craft"),vr=nt("#airspace"),pm=nt("#showroom"),sc=nt(".approach"),Dw=nt(".atmosphere"),Lw=nt(".shade"),Ex=nt(".opening"),Uw=nt(".story-controls"),Fw=Ss(".scenes>div"),Nw=Ss(".interiors img"),af=nt("#runway"),cm=nt(".shadow"),ba=nt("#airspace img"),tf=nt("#showroom img"),Ax=nt(".inspect"),Cx=nt("#pins"),Ow=nt("#a-title"),lf=nt("h1"),Bw=nt(".haze"),Ft,uf,mo,Bx=sc.offsetWidth,_n=matchMedia("(prefers-reduced-motion:reduce)"),Vt=innerWidth,yt=Ox.offsetHeight,ii=Vt/yt<.834;function Rx(){Vt=innerWidth,yt=Ox.offsetHeight,ii=Vt/yt<.834,Bx=sc.offsetWidth,mo?.invalidate()}function zw(){if(!_n.matches&&Ln.getContext("webgl2",{alpha:!0,antialias:!0}))try{Ft=mx(Ln),uf=Sx(Ft),mo=gx(Ft.renderer,lf),mo?.prepare().catch(()=>{mo=null}),uf.ready.then(()=>{!Si&&Vi>.103&&Vi<.686&&Ln.parentElement===vr&&po(Vi,!0)})}catch(r){console.warn("Switching to pre-rendered aircraft",r),Ft=null}}var um=[0,.145,.274,.432,.711,.912],uc=[0,.18,.327,.465,.757,1],Px=["In flight","Flight deck","Lounge","Suite","Cruise","Arrival"];function wa(r,e=0){ji();let t=r.offsetTop+(r.offsetHeight-r.firstElementChild.offsetHeight)*e;window.scrollTo({top:t,behavior:_n.matches?"instant":"smooth"})}var kw=nt(".timeline");uc.forEach((r,e)=>{let t=document.createElement("button");t.setAttribute("aria-label","View "+Px[e]),t.title=Px[e],t.onclick=()=>e===5&&!_n.matches?xm():wa(Hn,r),kw.append(t)});var Vw=Ss(".timeline button"),Zr=nt("#play"),Si,cf,zx=nt("#replay");function ji(){Si&&(cancelAnimationFrame(Si.frame),rt.update(),cf?.getTween()?.progress?.(1),Si=null,mf(),xr<1&&Vi>=.602&&scrollY<Hn.offsetHeight&&po(Vi,!0),Zr.classList.remove("on"),Zr.lastElementChild.textContent="Play tour",Zr.setAttribute("aria-label","Play flight tour"))}Zr.onclick=()=>Si?ji():dc();function xm(){if(ji(),_n.matches){wa(Hn,1);return}dc(.741)}zx.onclick=xm;function dc(r,e=1){let t=Hn.offsetHeight-yt,n={f:r??scrollY/t};n.f>.965&&(n.f=0),Zr.classList.add("on"),Zr.lastElementChild.textContent="Pause",Zr.setAttribute("aria-label","Pause flight tour");let i=()=>{scrollTo({top:t*n.f,behavior:"instant"}),po(n.f)},s=0,o=a=>{if(Si){if(s){let l=st(n.f,.737,.776)*(1-st(n.f,.83,.867)),c=1-st(n.f,.065,.12);n.f=Math.min(e,n.f+Math.min(126,a-s)/(27e3+13e3*l+7200*c))}s=a,i(),n.f>=e?ji():Si.frame=requestAnimationFrame(o)}};Si={frame:requestAnimationFrame(o)},i()}for(let r of["wheel","touchstart","keydown"])window.addEventListener(r,e=>{Zr.contains(e.target)||ji()},{passive:!0});document.addEventListener("click",r=>{Zr.contains(r.target)||ji()},!0);nt("#scroll").onclick=()=>_n.matches?wa(Hn,uc[1]):dc(void 0,uc[1]);nt("#skip").onclick=()=>{ji(),nt("#plan").scrollIntoView()};var Vi=-1,hf=0,hc=0,hm=0,kx=nt("#air-picture"),nf=0,ff=!1;function Vx(r){if(hc=0,!(!Ft||document.hidden||_n.matches||Si||Vi<.953||Ln.parentElement!==vr||scrollY>Hn.offsetHeight-yt*.25)){if(ff){kx.classList.add("drift");return}if(r-hm>=32){hf+=Math.min(.09,(r-hm)/1e3),hm=r;let e=am(Vi,Vt/yt,hf);lm(af,e,Vt/yt),Ft(e,Math.max(.93,xr))}hc=requestAnimationFrame(Vx)}}function mf(){!hc&&!Si&&Vi>=.953&&scrollY<=Hn.offsetHeight-yt*.25&&(hc=requestAnimationFrame(Vx))}document.addEventListener("visibilitychange",mf);var Ix=0,Sa=0,rf=0,xr=1,gf;function vm(r){let e=performance.now(),t=e-Ix;Ix=e,t>80&&t<3e3?nf++:t<45&&(nf=Math.max(0,nf-1)),nf>=3&&(ff=!0),t>1600?Sa=0:t>42?Sa++:Sa=Math.max(0,Sa-1),rf=t<20?rf+1:0,rf>45&&xr<1&&(xr=Math.min(1,xr*1.18),rf=0),Sa>=3&&(xr=Math.max(.55,xr*.78),Sa=0),Ft(r,xr),xr<1&&!Si&&(gf=setTimeout(()=>{!Si&&(!hc||ff)&&Ft(r,1)},220))}function po(r,e=!1){if(r===Vi&&!e)return;clearTimeout(gf),Vi=r,Vi<=.953?(hf=0,kx.classList.remove("drift")):mf();let t=_n.matches?uc[Math.min(5,Math.floor(r*5.7))]:r,n=1-st(t,.008,.052);At(Ex,n),Ex.inert=t>.05,Uw.classList.toggle("start",t<.055);let i=Yr(t,0,.158),s=Math.exp(3.62*i**2.19),o=st(t,.12,.147);At(sc,Ft?1-o:o>=1?0:1);let a=st(t,.002,.052),l=st(t,.053,.111),c=Ki(1,(ii?1.36*Vt:Math.min(.9*Vt,1.58*yt))/Bx,st(t,0,.076)),u=(ii?1.5:-2.8)*a*(1-l);sc.style.transform="translateY(calc((var(--level) - 50svh) * "+(1-a)+" + "+u+"svh + (var(--cruise) - 50svh) * "+l+")) scale("+s*c+")",sc.style.zIndex=t<.101?"1":"auto";let f=st(t,.046,.113);At(Bw,1-f),At(Lw,f);let d=Yr(t,.01,.097),h=d>0&&d<1&&mo&&!_n.matches;if(h&&mo(d,Vt,yt,ii),At(lf,h?0:1-st(d,.08,.72)),!mo){let v=d>0&&d<.73?st(d,.025,.735):0;lf.style.filter=v?"blur("+v*.16+"em)":"none",lf.style.transform=v?"scale("+(1+v*.2)+")":"none"}Dw.style.transform="scale("+(1+.16*i-.11*st(t,.681,.92))+")";let g=[[.115,.163,.225,.288],[.235,.288,.373,.438],[.385,.438,.509,.579],[.533,.579,.605,.651]],_=[];for(let v=0;v<3;v++){let[x,w,T,S]=g[v];t>x&&t<S&&_.push([v,Yr(t,x,S),st(t,x,w)])}let p=t>=.602,m=Ft&&t>.103&&t<.602&&uf(t,Vt,yt,Math.max(.84,xr));if(Nw.forEach((v,x)=>{let[w,T,S,P]=g[x],M=st(t,x===0?.113:w,T)*(1-st(t,x===3?S:g[x+1][1]-.007,P));if(v.style.zIndex=x+2,At(v,Ft?0:M),M>0&&(!m||x===3)){let y=Yr(t,w,P);v.style.transformOrigin=x===2?"78% 36%":x===1?"50% 44%":"50% 50%",v.style.transform="scale("+(1+y*y*(x===3?2.72:.48))+")"}}),(h||m||p)&&Ln.parentElement!==vr&&vr.append(Ln),At(vr,h?1:m?st(t,.108,.128)*(1-st(t,.588,.602)):p?Ft?st(t,.602,.645):1:0),p||At(af,0),At(cm,0),h)At(Ln,1),At(ba,0),vr.style.maskImage="none";else if(m){At(Ln,1),At(ba,0);let v=st(t,.112,.148);vr.style.maskImage=v<1?"radial-gradient(ellipse "+(10+104*v)+"% "+(9+102*v)+"% at 50% "+(ii?38:42)+"%, black 62%, transparent 100%)":"none"}else if(p){vr.style.maskImage="none";let v=am(t,Vt/yt,hf),{fade:x,pitch:w,alt:T}=v;if(At(af,x),x>0&&lm(af,v,Vt/yt),At(Ln,Ft?1:0),Ft)t>.602&&t<.686&&uf.reflect(t),vm(v);else{let P="media/"+(t>.942?"land":v.noseGear>.7?"wheels":"flight")+".webp";ba.getAttribute("src")!==P&&(ba.src=P);let M=Vt/yt;ba.style.transform="translateY("+-Math.min(4,T*1.35)+"%) rotate("+-w+"rad) scale("+(ii?1.034:1)+")",cm.style.top=50+.207*M*590/1050*100+"%",At(cm,.62*st(t,.822,ni))}At(ba,Ft?0:1)}Fw.forEach((v,x)=>{let[w,T,S,P]=x===3?[.695,.74,.766,.815]:x===4?[.881,.937,1.07,1.1]:g[x],M=st(t,w+.01,T)*(1-st(t,S-.005,P-.022));x===4&&(zx.disabled=M<.98),At(v,M),v.style.transform="translateY("+(1-M)*26+"px)"});let b=um.findLastIndex(v=>v<=t);Vw.forEach((v,x)=>{let w=Yr(t,um[x],um[x+1]??1);v.style.setProperty("--progress",(b>=x?x===0||x===5?100:Math.max(20,w*100):0)+"%"),v.setAttribute("aria-current",x===b?"step":"false")}),window.Altura?.sound(t)}var ki=nt("#aircraft"),Gw=nt(".spec-copy"),Hw=nt(".cut-copy"),Gx=Ss("#view-controls button");Gx.forEach((r,e)=>r.onclick=()=>wa(ki,[.195,.538,.759][e]));var Dx=-1;function fm(r,e=!1){if(r===Dx&&!e)return;clearTimeout(gf),Dx=r;let t=_n.matches?[.18,.51,.76,1][Math.min(3,Math.floor(r*3.5))]:r,n=st(t,.038,.19),i=st(t,.273,.492),s=st(t,.556,.752),o=st(t,.823,.991),a=st(t,.35,.483)*(1-st(t,.811,.907)),l=st(t,.881,.976),c=st(t,.954,.998),u=ii?29.6:Math.max(29,33.8*Vt/yt),f=Ki(Ki(u,ii?Math.max(16,31*Vt/yt):19.4,i),ii?26.75:29.8,o),d=ii?Ki(Ki(-.52,-1.18,i),-.12,o):Ki(-.198*s,-.05,o),h=Ki(Ki(ii?0:-4.22*n,1.22,i),0,o),g=Ki(ii?-1.13*i:0,1.1,o),_=Ki(1.564-.57*s,.124,o),p=nt("#apron");At(p,l),Ln.parentElement!==pm&&pm.append(Ln),At(Ln,Ft?1:0);let m={el:_,bank:d,span:f-(ii?1.16:5.4)*l,focus:h-.73*l,fy:g-.6*l,az:.31*o,lift:a,landing:l,compression:.096*l,open:c,spin:74*t,clock:27*t,fade:l,shadowOnly:!0};if(Ft)vm(m);else{let T=t>.96?"media/land.webp":t>.93?"media/flight.webp":a>.22?"media/cut.webp":"media/top.webp";tf.getAttribute("src")!==T&&(tf.src=T),tf.style.transform=a>.22?"translateY("+100*g/f*Math.cos(_)*Vt/yt+"%) rotate("+(d+.22)+"rad) scale("+22/f*Math.max(1,Vt/yt*590/1050)+")":ii&&t<.92?"rotate(-36deg) scale(1.36)":"none"}At(tf,Ft?0:1);let b=nt("#enter");At(b,c),b.inert=c<.8;let[v,x]=Ft?.entry||[74,50];b.style.left=v+"%",b.style.top=x+"%",At(Ow,1-n),At(Gw,n*(1-st(t,.255,.359))),At(Hw,st(t,.315,.441)*(1-st(t,.82,.926)));let w=st(t,.463,.534)*(1-st(t,.819,.877));At(Ax,w),At(Cx,w),Cx.inert=Ax.inert=w<.5,Ss("#pins button").forEach((T,S)=>{let P=([-4,-1.55,1.37,4.36,6.84][S]-h)/f;T.style.left=50+100*P*Math.cos(d)+"%",T.style.top=50+100*(P*Math.sin(d)+g/f*Math.cos(_))*Vt/yt+"%"}),Gx.forEach((T,S)=>T.setAttribute("aria-pressed",S===(t<.37||t>.91?0:t<.609?1:2)))}nt("#enter").onclick=()=>{ji(),nt("figure button").click()};var Ta=nt("#cabin"),mm=nt(".track"),gm=Ss(".album-title button"),ym=()=>Math.max(0,mm.offsetWidth+mm.offsetLeft*2-Vt),Hx=0;function dm(r){Hx=r,mm.style.transform="translate3d("+-r*ym()+"px,0,0)",nt(".album-rule").style.setProperty("--pos",5+95*r+"%"),gm[0].disabled=r<.001,gm[1].disabled=r>.999}gm.forEach((r,e)=>r.onclick=()=>wa(Ta,bs(Hx+(e*2-1)*Vt*.65/Math.max(1,ym()))));Ss("figure button").forEach(r=>r.addEventListener("focus",()=>{r.matches(":focus-visible")&&wa(Ta,bs((r.offsetLeft-Vt*.16)/ym()))}));var df=nt("header"),Lx=Ss("nav a"),Ww=nt("#routes"),Xw=nt("#departures");function Ux(){let r=scrollY,e=[Ww,Xw].some(n=>r>=n.offsetTop-48&&r<n.offsetTop+n.offsetHeight-48);df.classList.toggle("solid",r>Hn.offsetHeight-86),df.classList.toggle("dark",e);let t=Lx.findLastIndex(n=>nt(n.hash).offsetTop<r+yt*.32);Lx.forEach((n,i)=>{i===t?n.setAttribute("aria-current","location"):n.removeAttribute("aria-current")})}var fc=nt(".closing"),sf=nt("#final-air"),of=nt("#final-air img"),Fx=nt(".final-sky"),Qi=0,oc=0,Nx=0,ac=0,lc=-1,cc=0;function qw(r){let e=st(r,.709,.867),t=st(r,.55,1),n=st(r,.527,.689),i=st(r,.552,.705),s=sf.clientHeight,o=innerHeight-nt("footer").offsetHeight-df.offsetHeight,a=ii?.87:Math.min(.536,Math.max(.32,(o-12)*3.23/Vt)),c=24.75/a*(1.09-.09*t),u=Math.max(Vt*a*.145+10,o*.5),f=Math.min(yt*.15,Math.max(0,yt*.27-u)),d=1-(1-r)**2.42,h=st(r,.89,1)*Math.sin(cc*.37),g=(.062+.028*Math.sin(Math.PI*r))*(1-st(r,.71,.888)),_=.099*e+.081*Math.sin(Math.PI*Yr(r,.714,.826)),p=-(1-d)*(.55+.51*a),m=(1-e)*.114*yt,b=Math.max(0,fc.getBoundingClientRect().bottom-df.offsetHeight-u-Vt*a*.162-8),v=s/2-u-Math.min(b,m+f*(1-t));sf.style.transform="translate3d("+p*100+"%,"+v+"px,0)";let x=st(r,.313,.527);if(Fx.style.maskImage="linear-gradient(black "+(80-40*x)+"%,transparent "+(100-43*x)+"%)",Fx.style.backgroundPosition="50% 50%,"+(50+9*r)+"% "+(55+44*r)+"%",Ln.parentElement!==sf&&sf.append(Ln),At(Ln,Ft?1:0),At(of,Ft?0:1),Ft){let w={span:c,el:.046-.027*t+.008*h,az:.309-.211*t+.024*h,fy:.891,landing:n,noseGear:i,pitch:g,compression:_,fade:st(r,.529,.843)*.41,shadowOnly:!0,alt:(1-e)*3,clock:8*r+cc,flap:.5*(1-t),spin:64*r+cc,tyreRun:Math.max(0,d-.95)*150,noseRun:Math.max(0,d-.991)*150};r>=1?Ft(w,1):vm(w)}else{let w=n>.76?"media/wheels.webp":"media/flight.webp";of.getAttribute("src")!==w&&(of.src=w),of.style.transform="scale("+a*1.12*Math.max(1,Vt/s*.562)+") rotate("+-g+"rad)"}}function _m(r){if(oc=0,document.hidden||scrollY+innerHeight<fc.offsetTop){Qi=0,lc=-1;return}let e=fc.offsetTop-yt*.11,t=document.documentElement.scrollHeight-innerHeight,n=_n.matches?1:Yr(scrollY,e,t-1);if(n===0&&Qi===0&&lc===0)return;let i=Math.min(.105,Math.max(.008,(r-Nx)/1e3)),s=n-Qi;if(n===1&&Qi===1&&i<.041){oc=requestAnimationFrame(_m);return}lc=n,Nx=r;let o=Math.sign(s)*Math.min(Math.abs(s)*(1-Math.exp(-i*9)),i*(s<0?.78:.42));Qi=_n.matches||Math.abs(s)<.001?n:Qi+o,Qi===1&&!_n.matches?cc+=i:cc=0,clearTimeout(gf),qw(Qi),!_n.matches&&(n!==Qi||n===1&&!ff)&&(oc=requestAnimationFrame(_m))}function pf(){if(scrollY+innerHeight<fc.offsetTop){Qi=0,lc=-1;return}oc||(oc=requestAnimationFrame(_m))}function Wx(){ji(),cancelAnimationFrame(ac),Qi=0,lc=-1;let r=0,e=t=>{r||(r=t);let n=Yr(t-r,0,4250);scrollTo({top:Ki(fc.offsetTop-70,document.documentElement.scrollHeight-innerHeight,n*n*(3-2*n)),behavior:"instant"}),pf(),ac=n<1?requestAnimationFrame(e):0};ac=requestAnimationFrame(e)}nt("#watch").onclick=()=>dc(0);nt("#flypast").onclick=Wx;for(let r of["wheel","touchstart","keydown","pointerdown"])addEventListener(r,()=>{cancelAnimationFrame(ac),ac=0},{passive:!0});document.addEventListener("visibilitychange",pf);function Yw(){Rx(),zw();for(let[s,o]of[[Hn,po],[ki,fm],[Ta,dm]]){let a={p:0},l=ka.to(a,{p:1,ease:"none",onUpdate:()=>{if(!(s===Hn&&Si)){if(s.offsetTop>scrollY+yt||s.offsetTop+s.offsetHeight<scrollY){s===Ta&&dm(a.p);return}o(a.p)}},scrollTrigger:{trigger:s,start:"top top",end:()=>"+="+(s.offsetHeight-yt),scrub:_n.matches?!0:.49,invalidateOnRefresh:!0}});s===Hn&&(cf=l.scrollTrigger)}let r=!1;function e(){r=!1;let s=scrollY;Ux(),mf(),pf(),s<Hn.offsetHeight&&Ln.parentElement!==vr&&po(bs(s/(Hn.offsetHeight-yt)),!0),s+yt>=ki.offsetTop-10&&s<ki.offsetTop+ki.offsetHeight&&Ln.parentElement!==pm&&fm(bs((s-ki.offsetTop)/(ki.offsetHeight-yt)),!0)}function t(){Rx(),Ux(),pf(),scrollY<Hn.offsetHeight?po(bs(scrollY/(Hn.offsetHeight-yt)),!0):scrollY+yt>=ki.offsetTop-10&&scrollY<ki.offsetTop+ki.offsetHeight&&fm(bs((scrollY-ki.offsetTop)/(ki.offsetHeight-yt)),!0),dm(bs((scrollY-Ta.offsetTop)/(Ta.offsetHeight-yt)))}addEventListener("scroll",()=>{r||(r=!0,requestAnimationFrame(e))},{passive:!0}),rt.addEventListener("refresh",t),_n.addEventListener("change",()=>{ji(),rt.refresh()}),document.fonts.ready.then(()=>rt.refresh());function n(){ji();let s=location.hash==="#cockpit"?uc[1]:_n.matches?.428:.325;scrollTo({top:Math.round(s*(Hn.offsetHeight-yt)),behavior:"instant"}),cf?.update(),cf?.getTween()?.progress?.(1),po(s,!0)}addEventListener("hashchange",()=>{(location.hash==="#interior"||location.hash==="#cockpit")&&n()});let i=()=>{rt.refresh(),location.hash==="#arrival"?xm():location.hash==="#interior"||location.hash==="#cockpit"?n():location.hash==="#tour"&&!_n.matches?dc(0):location.hash==="#finale"&&(_n.matches?scrollTo(0,document.documentElement.scrollHeight):Wx())};document.readyState==="complete"?requestAnimationFrame(i):addEventListener("load",i,{once:!0}),t(),requestAnimationFrame(()=>{Ft&&scrollY===0&&Vi<=.01&&(At(vr,0),Ft({span:30}))}),_n.matches||ka.fromTo(".intro img",{xPercent:-9},{xPercent:9,ease:"none",scrollTrigger:{trigger:".intro",start:"top 90%",end:"bottom 20%",scrub:!0}})}Yw();})();
