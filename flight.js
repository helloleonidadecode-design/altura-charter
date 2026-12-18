(()=>{function _r(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Tm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ai={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},go={duration:.5,overwrite:!1,delay:0},Df,Tn,Fe,Ei=1e8,Ie=1/Ei,Mf=Math.PI*2,kx=Mf/4,Vx=0,wm=Math.sqrt,Gx=Math.cos,Hx=Math.sin,cn=function(t){return typeof t=="string"},Je=function(t){return typeof t=="function"},vr=function(t){return typeof t=="number"},vc=function(t){return typeof t>"u"},er=function(t){return typeof t=="object"},oi=function(t){return t!==!1},Lf=function(){return typeof window<"u"},uc=function(t){return Je(t)||cn(t)},Em=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},In=Array.isArray,bf=/(?:-?\.?\d|\.)+/gi,Uf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Es=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Nf=/[+-]=-?[.\d]+/,Am=/[^,'"\[\]\s]+/gi,Wx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ge,ji,Sf,Ff,di={},pc={},Cm,Rm=function(t){return(pc=_o(t,di))&&Dn},yc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ra=function(t,e){return!e&&console.warn(t)},Pm=function(t,e){return t&&(di[t]=e)&&pc&&(pc[t]=e)||di},Pa=function(){return 0},Xx={suppressEvents:!0,isStart:!0,kill:!1},hc={suppressEvents:!0,kill:!1},qx={suppressEvents:!0},Of={},qr=[],Tf={},Im,ri={},mf={},_m=30,fc=[],Bf="",zf=function(t){var e=t[0],n,i;if(er(e)||Je(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=fc.length;i--&&!fc[i].targetTest(e););n=fc[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Hf(t[i],n)))||t.splice(i,1);return t},Yr=function(t){return t._gsap||zf(Ai(t))[0]._gsap},kf=function(t,e,n){return(n=t[e])&&Je(n)?t[e]():vc(n)&&t.getAttribute&&t.getAttribute(e)||n},qn=function(t,e){return(t=t.split(",")).forEach(e)||t},$e=function(t){return Math.round(t*1e5)/1e5||0},nn=function(t){return Math.round(t*1e7)/1e7||0},As=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Yx=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},mc=function(){var t=qr.length,e=qr.slice(0),n,i;for(Tf={},qr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Vf=function(t){return!!(t._initted||t._startAt||t.add)},Dm=function(t,e,n,i){qr.length&&!Tn&&mc(),t.render(e,n,i||!!(Tn&&e<0&&Vf(t))),qr.length&&!Tn&&mc()},Lm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Am).length<2?e:cn(t)?t.trim():t},Um=function(t){return t},pi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Zx=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},_o=function(t,e){for(var n in e)t[n]=e[n];return t},xm=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=er(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},gc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ea=function(t){var e=t.parent||Ge,n=t.keyframes?Zx(In(t.keyframes)):pi;if(oi(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Jx=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Nm=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Mc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Zr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ss=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},$x=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},wf=function(t,e,n,i){return t._startAt&&(Tn?t._startAt.revert(hc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Kx=function r(t){return!t||t._ts&&r(t.parent)},vm=function(t){return t._repeat?xo(t._tTime,t=t.duration()+t._rDelay)*t:0},xo=function(t,e){var n=Math.floor(t=nn(t/e));return t&&n===t?n-1:n},_c=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},bc=function(t){return t._end=nn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ie)||0))},Sc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=nn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),bc(t),n._dirty||Ss(n,t)),t},Fm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=_c(t.rawTime(),e),(!e._dur||La(0,e.totalDuration(),n)-e._tTime>Ie)&&e.render(n,!0)),Ss(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ie}},tr=function(t,e,n,i){return e.parent&&Zr(e),e._start=nn((vr(n)?n:n||t!==Ge?wi(t,n,e):t._time)+e._delay),e._end=nn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Nm(t,e,"_first","_last",t._sort?"_start":0),Ef(e)||(t._recent=e),i||Fm(t,e),t._ts<0&&Sc(t,t._tTime),t},Om=function(t,e){return(di.ScrollTrigger||yc("scrollTrigger",e))&&di.ScrollTrigger.create(e,t)},Bm=function(t,e,n,i,s){if(qf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Tn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Im!==si.frame)return qr.push(t),t._lazy=[s,i],1},Qx=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Ef=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},jx=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Qx(t)&&!(!t._initted&&Ef(t))||(t._ts<0||t._dp._ts<0)&&!Ef(t))?0:1,a=t._rDelay,l=0,c,u,h;if(a&&t._repeat&&(l=La(0,t._tDur,e),u=xo(l,a),t._yoyo&&u&1&&(o=1-o),u!==xo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Tn||i||t._zTime===Ie||!e&&t._zTime){if(!t._initted&&Bm(t,e,i,n,l))return;for(h=t._zTime,t._zTime=e||(n?Ie:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&wf(t,e,n,!0),t._onUpdate&&!n&&fi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&fi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Zr(t,1),!n&&!Tn&&(fi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},tv=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},vo=function(t,e,n,i){var s=t._repeat,o=nn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:nn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Sc(t,t._tTime=t._tDur*a),t.parent&&bc(t),n||Ss(t.parent,t),t},ym=function(t){return t instanceof Sn?Ss(t):vo(t,t._dur)},ev={_start:0,endTime:Pa,totalDuration:Pa},wi=function r(t,e,n){var i=t.labels,s=t._recent||ev,o=t.duration()>=Ei?s.endTime(!1):t._dur,a,l,c;return cn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(In(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Aa=function(t,e,n){var i=vr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=oi(l.vars.inherit)&&l.parent;o.immediateRender=oi(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new tn(e[0],o,e[s+1])},Jr=function(t,e){return t||t===0?e(t):e},La=function(t,e,n){return n<t?t:n>e?e:n},wn=function(t,e){return!cn(t)||!(e=Wx.exec(t))?"":e[1]},nv=function(t,e,n){return Jr(n,function(i){return La(t,e,i)})},Af=[].slice,zm=function(t,e){return t&&er(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&er(t[0]))&&!t.nodeType&&t!==ji},iv=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return cn(i)&&!e||zm(i,1)?(s=n).push.apply(s,Ai(i)):n.push(i)})||n},Ai=function(t,e,n){return Fe&&!e&&Fe.selector?Fe.selector(t):cn(t)&&!n&&(Sf||!yo())?Af.call((e||Ff).querySelectorAll(t),0):In(t)?iv(t,n):zm(t)?Af.call(t,0):t?[t]:[]},Cf=function(t){return t=Ai(t)[0]||Ra("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ai(e,n.querySelectorAll?n:n===t?Ra("Invalid scope")||Ff.createElement("div"):t)}},km=function(t){return t.sort(function(){return .5-Math.random()})},Vm=function(t){if(Je(t))return t;var e=er(t)?t:{each:t},n=Ts(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,h=i;return cn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,g){var _=(g||e).length,p=o[_],m,b,v,x,E,T,S,P,M;if(!p){if(M=e.grid==="auto"?0:(e.grid||[1,Ei])[1],!M){for(S=-Ei;S<(S=g[M++].getBoundingClientRect().left)&&M<_;);M<_&&M--}for(p=o[_]=[],m=l?Math.min(M,_)*u-.5:i%M,b=M===Ei?0:l?_*h/M-.5:i/M|0,S=0,P=Ei,T=0;T<_;T++)v=T%M-m,x=b-(T/M|0),p[T]=E=c?Math.abs(c==="y"?x:v):wm(v*v+x*x),E>S&&(S=E),E<P&&(P=E);i==="random"&&km(p),p.max=S-P,p.min=P,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(M>_?_-1:c?c==="y"?_/M:M:Math.max(M,_/M))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=wn(e.amount||e.each)||0,n=n&&_<0?$m(n):n}return _=(p[f]-p.min)/p.max||0,nn(p.b+(n?n(_):_)*p.v)+p.u}},Rf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=nn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(vr(n)?0:wn(n))}},Gm=function(t,e){var n=In(t),i,s;return!n&&er(t)&&(i=n=t.radius||Ei,t.values?(t=Ai(t.values),(s=!vr(t[0]))&&(i*=i)):t=Rf(t.increment)),Jr(e,n?Je(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ei,u=0,h=t.length,f,d;h--;)s?(f=t[h].x-a,d=t[h].y-l,f=f*f+d*d):f=Math.abs(t[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?t[u]:o,s||u===o||vr(o)?u:u+wn(o)}:Rf(t))},Hm=function(t,e,n,i){return Jr(In(t)?!e:n===!0?!!(n=0):!i,function(){return In(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},rv=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},sv=function(t,e){return function(n){return t(parseFloat(n))+(e||wn(n))}},ov=function(t,e,n){return Xm(t,e,0,1,n)},Wm=function(t,e,n){return Jr(n,function(i){return t[~~e(i)]})},av=function r(t,e,n){var i=e-t;return In(t)?Wm(t,r(0,t.length),e):Jr(n,function(s){return(i+(s-t)%i)%i+t})},lv=function r(t,e,n){var i=e-t,s=i*2;return In(t)?Wm(t,r(0,t.length-1),e):Jr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Mo=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?Am:bf),n+=t.substr(e,i-e)+Hm(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Xm=function(t,e,n,i,s){var o=e-t,a=i-n;return Jr(s,function(l){return n+((l-t)/o*a||0)})},cv=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var o=cn(t),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(In(t)&&!In(e)){for(u=[],h=t.length,f=h-2,c=1;c<h;c++)u.push(r(t[c-1],t[c]));h--,s=function(g){g*=h;var _=Math.min(f,~~g);return u[_](g-_)},n=e}else i||(t=_o(In(t)?[]:{},t));if(!u){for(l in e)Wf.call(a,t,l,"get",e[l]);s=function(g){return Jf(g,a)||(o?t.p:t)}}}return Jr(n,s)},Mm=function(t,e,n){var i=t.labels,s=Ei,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},fi=function(t,e,n){var i=t.vars,s=i[e],o=Fe,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&qr.length&&mc(),a&&(Fe=a),u=l?s.apply(c,l):s.call(c),Fe=o,u},Ta=function(t){return Zr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Tn),t.progress()<1&&fi(t,"onInterrupt"),t},mo,qm=[],Ym=function(t){if(t)if(t=!t.name&&t.default||t,Lf()||t.headless){var e=t.name,n=Je(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Pa,render:Jf,add:Wf,kill:wv,modifier:Tv,rawVars:0},o={targetTest:0,get:0,getSetter:Tc,aliases:{},register:0};if(yo(),t!==i){if(ri[e])return;pi(i,pi(gc(t,s),o)),_o(i.prototype,_o(s,gc(t,o))),ri[i.prop=e]=i,t.targetTest&&(fc.push(i),Of[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Pm(e,i),t.register&&t.register(Dn,i,Yn)}else qm.push(t)},Pe=255,wa={aqua:[0,Pe,Pe],lime:[0,Pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pe],navy:[0,0,128],white:[Pe,Pe,Pe],olive:[128,128,0],yellow:[Pe,Pe,0],orange:[Pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pe,0,0],pink:[Pe,192,203],cyan:[0,Pe,Pe],transparent:[Pe,Pe,Pe,0]},gf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Pe+.5|0},Zm=function(t,e,n){var i=t?vr(t)?[t>>16,t>>8&Pe,t&Pe]:0:wa.black,s,o,a,l,c,u,h,f,d,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),wa[t])i=wa[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Pe,i&Pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Pe,t&Pe]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(bf),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=gf(l+1/3,s,o),i[1]=gf(l,s,o),i[2]=gf(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Uf),n&&i.length<4&&(i[3]=1),i}else i=t.match(bf)||wa.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Pe,o=i[1]/Pe,a=i[2]/Pe,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Jm=function(t){var e=[],n=[],i=-1;return t.split(xr).forEach(function(s){var o=s.match(Es)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},bm=function(t,e,n){var i="",s=(t+i).match(xr),o=e?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return t;if(s=s.map(function(f){return(f=Zm(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Jm(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(xr,"1").split(Es),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(xr),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},xr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in wa)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),uv=/hsl[a]?\(/,Gf=function(t){var e=t.join(" "),n;if(xr.lastIndex=0,xr.test(e))return n=uv.test(e),t[1]=bm(t[1],n),t[0]=bm(t[0],n,Jm(t[1])),!0},Ia,si=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,g=function _(p){var m=r()-i,b=p===!0,v,x,E,T;if((m>t||m<0)&&(n+=m-e),i+=m,E=i-n,v=E-o,(v>0||b)&&(T=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=v+(v>=s?4:s-v),x=1),b||(l=c(_)),x)for(d=0;d<a.length;d++)a[d](E,f,T,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Cm&&(!Sf&&Lf()&&(ji=Sf=window,Ff=ji.document||{},di.gsap=Dn,(ji.gsapVersions||(ji.gsapVersions=[])).push(Dn.version),Rm(pc||ji.GreenSockGlobals||!ji.gsap&&ji||{}),qm.forEach(Ym)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Ia=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ia=0,c=Pa},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,b){var v=m?function(x,E,T,S){p(x,E,T,S),h.remove(v)}:p;return h.remove(p),a[b?"unshift":"push"](v),yo(),v},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h}(),yo=function(){return!Ia&&si.wake()},ve={},hv=/^[\d.\-M][\d.\-,\s]/,fv=/["']/g,dv=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(fv,"").trim():+c,i=l.substr(a+1).trim();return e},pv=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},mv=function(t){var e=(t+"").split("("),n=ve[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[dv(e[1])]:pv(t).split(",").map(Lm)):ve._CE&&hv.test(t)?ve._CE("",t):n},$m=function(t){return function(e){return 1-t(1-e)}},Km=function r(t,e){for(var n=t._first,i;n;)n instanceof Sn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Ts=function(t,e){return t&&(Je(t)?t:ve[t]||mv(t))||e},Cs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return qn(t,function(a){ve[a]=di[a]=s,ve[o=a.toLowerCase()]=n;for(var l in s)ve[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ve[a+"."+l]=s[l]}),s},Qm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},_f=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Mf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Hx((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Qm(a);return s=Mf/s,l.config=function(c,u){return r(t,c,u)},l},xf=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Qm(n);return i.config=function(s){return r(t,s)},i};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Cs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ve.Linear.easeNone=ve.none=ve.Linear.easeIn;Cs("Elastic",_f("in"),_f("out"),_f());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Cs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Cs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Cs("Circ",function(r){return-(wm(1-r*r)-1)});Cs("Sine",function(r){return r===1?1:-Gx(r*kx)+1});Cs("Back",xf("in"),xf("out"),xf());ve.SteppedEase=ve.steps=di.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ie;return function(a){return((i*La(0,o,a)|0)+s)*n}}};go.ease=ve["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Bf+=r+","+r+"Params,"});var Hf=function(t,e){this.id=Vx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:kf,this.set=e?e.getSetter:Tc},Da=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,vo(this,+e.duration,1,1),this.data=e.data,Fe&&(this._ctx=Fe,Fe.data.push(this)),Ia||si.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,vo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(yo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Sc(this,n),!s._dp||s.parent||Fm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&tr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ie||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Dm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+vm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+vm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?xo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ie?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?_c(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ie?0:this._rts,this.totalTime(La(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),bc(this),$x(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(yo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ie&&(this._tTime-=Ie)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&tr(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(oi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?_c(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=qx);var i=Tn;return Tn=n,Vf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Tn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ym(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,ym(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(wi(this,n),oi(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,oi(i)),this._dur||(this._zTime=-Ie),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ie:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ie,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ie)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=Je(n)?n:Um,a=function(){var c=i.then;i.then=null,Je(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){Ta(this)},r}();pi(Da.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ie,_prom:0,_ps:!1,_rts:1});var Sn=function(r){Tm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=oi(n.sortChildren),Ge&&tr(n.parent||Ge,_r(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Om(_r(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Aa(0,arguments,this),this},e.from=function(i,s,o){return Aa(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Aa(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Ea(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new tn(i,s,wi(this,o),1),this},e.call=function(i,s,o){return tr(this,tn.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new tn(i,o,wi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Ea(o).immediateRender=oi(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,Ea(a).immediateRender=oi(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:nn(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,_,p,m,b,v,x,E,T,S;if(this!==Ge&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,x=this._start,v=this._ts,m=!v,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=nn(u%p),u===l?(_=this._repeat,f=c):(E=nn(u/p),_=~~E,_&&_===E&&(f=c,_--),f>c&&(f=c)),E=xo(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),T&&_&1&&(f=c-f,S=1),_!==E&&!this._lock){var P=T&&E&1,M=P===(T&&_&1);if(_<E&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(S?0:nn(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&fi(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Km(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=tv(this,nn(a),nn(f)),b&&(u-=f-(f=b._start))),this._tTime=u,this._time=f,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!s&&!E&&(fi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=-Ie);break}}d=g}else{d=this._last;for(var y=i<0?i:f;d;){if(g=d._prev,(d._act||y<=d._end)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(y-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(y-d._start)*d._ts,s,o||Tn&&Vf(d)),f!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=y?-Ie:Ie);break}}d=g}}if(b&&!s&&(this.pause(),b.render(f>=a?0:-Ie)._zTime=f>=a?1:-1,this._ts))return this._start=x,bc(this),this.render(i,s,o);this._onUpdate&&!s&&fi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Zr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(fi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(vr(s)||(s=wi(this,s,i)),!(i instanceof Da)){if(In(i))return i.forEach(function(a){return o.add(a,s)}),this;if(cn(i))return this.addLabel(i,s);if(Je(i))i=tn.delayedCall(0,i);else return this}return this!==i?tr(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof tn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return cn(i)?this.removeLabel(i):Je(i)?this.killTweensOf(i):(i.parent===this&&Mc(this,i),i===this._recent&&(this._recent=this._last),Ss(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nn(si.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=wi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=tn.delayedCall(0,s||Pa,o);return a.data="isPause",this._hasPause=1,tr(this,a,wi(this,i))},e.removePause=function(i){var s=this._first;for(i=wi(this,i);s;)s._start===i&&s.data==="isPause"&&Zr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Xr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Ai(i),l=this._first,c=vr(s),u;l;)l instanceof tn?Yx(l._targets,a)&&(c?(!Xr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=wi(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=tn.to(o,pi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ie,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&vo(g,p,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,h||[])}},s));return f?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,pi({startAt:{time:wi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Mm(this,wi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Mm(this,wi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ie)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Ss(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ss(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ei,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,tr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;vo(o,o===Ge&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ge._ts&&(Dm(Ge,_c(i,Ge)),Im=si.frame),si.frame>=_m){_m+=ai.autoSleep||120;var s=Ge._first;if((!s||!s._ts)&&ai.autoSleep&&si._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||si.sleep()}}},t}(Da);pi(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var gv=function(t,e,n,i,s,o,a){var l=new Yn(this._pt,t,e,0,1,Zf,null,s),c=0,u=0,h,f,d,g,_,p,m,b;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Mo(i)),o&&(b=[n,i],o(b,t,e),n=b[0],i=b[1]),f=n.match(pf)||[];h=pf.exec(i);)g=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?As(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=pf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Nf.test(i)||m)&&(l.e=0),this._pt=l,l},Wf=function(t,e,n,i,s,o,a,l,c,u){Je(i)&&(i=i(s||0,t,o));var h=t[e],f=n!=="get"?n:Je(h)?c?t[e.indexOf("set")||!Je(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,d=Je(h)?c?Mv:e0:Yf,g;if(cn(i)&&(~i.indexOf("random(")&&(i=Mo(i)),i.charAt(1)==="="&&(g=As(f,i)+(wn(f)||0),(g||g===0)&&(i=g))),!u||f!==i||Pf)return!isNaN(f*i)&&i!==""?(g=new Yn(this._pt,t,e,+f||0,i-(f||0),typeof h=="boolean"?Sv:n0,0,d),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!h&&!(e in t)&&yc(e,i),gv.call(this,t,e,f,i,d,l||ai.stringFilter,c))},_v=function(t,e,n,i,s){if(Je(t)&&(t=Ca(t,s,e,n,i)),!er(t)||t.style&&t.nodeType||In(t)||Em(t))return cn(t)?Ca(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Ca(t[a],s,e,n,i);return o},Xf=function(t,e,n,i,s,o){var a,l,c,u;if(ri[t]&&(a=new ri[t]).init(s,a.rawVars?e[t]:_v(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Yn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==mo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Xr,Pf,qf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,b=m&&m.data==="nested"?m.vars.targets:p,v=t._overwrite==="auto"&&!Df,x=t.timeline,E,T,S,P,M,y,N,F,V,q,z,Y,C;if(x&&(!f||!s)&&(s="none"),t._ease=Ts(s,go.ease),t._yEase=h?$m(Ts(h===!0?s:h,go.ease)):0,h&&t._yoyo&&!t._repeat&&(h=t._yEase,t._yEase=t._ease,t._ease=h),t._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(F=p[0]?Yr(p[0]).harness:0,Y=F&&i[F.prop],E=gc(i,Of),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&g?hc:Xx),_._lazy=0),o){if(Zr(t._startAt=tn.set(p,pi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&oi(l),startAt:null,delay:0,onUpdate:c&&function(){return fi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Tn||!a&&!d)&&t._startAt.revert(hc),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),S=pi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&oi(l),immediateRender:a,stagger:0,parent:m},E),Y&&(S[F.prop]=Y),Zr(t._startAt=tn.set(p,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Tn?t._startAt.revert(hc):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ie,Ie);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&oi(l)||l&&!g,T=0;T<p.length;T++){if(M=p[T],N=M._gsap||zf(p)[T]._gsap,t._ptLookup[T]=q={},Tf[N.id]&&qr.length&&mc(),z=b===p?T:b.indexOf(M),F&&(V=new F).init(M,Y||E,t,z,b)!==!1&&(t._pt=P=new Yn(t._pt,M,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(R){q[R]=P}),V.priority&&(y=1)),!F||Y)for(S in E)ri[S]&&(V=Xf(S,E,t,z,M,b))?V.priority&&(y=1):q[S]=P=Wf.call(t,M,S,"get",E[S],z,b,0,i.stringFilter);t._op&&t._op[T]&&t.kill(M,t._op[T]),v&&t._pt&&(Xr=t,Ge.killTweensOf(M,q,t.globalTime(e)),C=!t.parent,Xr=0),t._pt&&l&&(Tf[N.id]=1)}y&&$f(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!C,f&&e<=0&&x.render(Ei,!0,!0)},xv=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,h,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(u=f[d][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Pf=1,t.vars[e]="+=0",qf(t,a),Pf=0,l?Ra(e+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=$e(n)+wn(h.e)),h.b&&(h.b=u.s+wn(h.b))},vv=function(t,e){var n=t[0]?Yr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=_o({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},yv=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(In(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Ca=function(t,e,n,i,s){return Je(t)?t.call(e,n,i,s):cn(t)&&~t.indexOf("random(")?Mo(t):t},jm=Bf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",t0={};qn(jm+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return t0[r]=1});var tn=function(r){Tm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Ea(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,b=i.parent||Ge,v=(In(n)||Em(n)?vr(n[0]):"length"in i)?[n]:Ai(n),x,E,T,S,P,M,y,N;if(a._targets=v.length?zf(v):Ra("GSAP target "+n+" not found. https://gsap.com",!ai.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||uc(c)||uc(u)){if(i=a.vars,x=a.timeline=new Sn({data:"nested",defaults:_||{},targets:b&&b.data==="nested"?b.vars.targets:v}),x.kill(),x.parent=x._dp=_r(a),x._start=0,f||uc(c)||uc(u)){if(S=v.length,y=f&&Vm(f),er(f))for(P in f)~jm.indexOf(P)&&(N||(N={}),N[P]=f[P]);for(E=0;E<S;E++)T=gc(i,t0),T.stagger=0,m&&(T.yoyoEase=m),N&&_o(T,N),M=v[E],T.duration=+Ca(c,_r(a),E,M,v),T.delay=(+Ca(u,_r(a),E,M,v)||0)-a._delay,!f&&S===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),x.to(M,T,y?y(E,M,v):0),x._ease=ve.none;x.duration()?c=u=0:a.timeline=0}else if(g){Ea(pi(x.vars.defaults,{ease:"none"})),x._ease=Ts(g.ease||i.ease||"none");var F=0,V,q,z;if(In(g))g.forEach(function(Y){return x.to(v,Y,">")}),x.duration();else{T={};for(P in g)P==="ease"||P==="easeEach"||yv(P,g[P],T,g.easeEach);for(P in T)for(V=T[P].sort(function(Y,C){return Y.t-C.t}),F=0,E=0;E<V.length;E++)q=V[E],z={ease:q.e,duration:(q.t-(E?V[E-1].t:0))/100*c},z[P]=q.v,x.to(v,z,F),F+=z.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return d===!0&&!Df&&(Xr=_r(a),Ge.killTweensOf(v),Xr=0),tr(b,_r(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!g&&a._start===nn(b._time)&&oi(h)&&Kx(_r(a))&&b.data!=="nested")&&(a._tTime=-Ie,a.render(Math.max(0,-u)||0)),p&&Om(_r(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Ie&&!u?l:i<Ie?0:i,f,d,g,_,p,m,b,v,x;if(!c)jx(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=nn(h%_),h===l?(g=this._repeat,f=c):(p=nn(h/_),g=~~p,g&&g===p?(f=c,g--):f>c&&(f=c)),m=this._yoyo&&g&1,m&&(x=this._yEase,f=c-f),p=xo(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=h,this;g!==p&&(v&&this._yEase&&Km(v,m),this.vars.repeatRefresh&&!m&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(nn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Bm(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=b=(x||this._ease)(f/c),this._from&&(this.ratio=b=1-b),!a&&h&&!s&&!p&&(fi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(b,d.d),d=d._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&wf(this,i,s,o),fi(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&fi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&wf(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Zr(this,1),!s&&!(u&&!a)&&(h||a||m)&&(fi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ia||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||qf(this,c),u=this._ease(c/this._dur),xv(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Sc(this,0),this.parent||Nm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ta(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Tn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Xr&&Xr.vars.overwrite!==!0)._first||Ta(this),this.parent&&o!==this.timeline.totalDuration()&&vo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ai(i):a,c=this._ptLookup,u=this._pt,h,f,d,g,_,p,m;if((!s||s==="all")&&Jx(a,l))return s==="all"&&(this._pt=0),Ta(this);for(h=this._op=this._op||[],s!=="all"&&(cn(s)&&(_={},qn(s,function(b){return _[b]=1}),s=_),s=vv(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,g=f,d={}):(d=h[m]=h[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Mc(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&Ta(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Aa(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Aa(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ge.killTweensOf(i,s,o)},t}(Da);pi(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(r){tn[r]=function(){var t=new Sn,e=Af.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Yf=function(t,e,n){return t[e]=n},e0=function(t,e,n){return t[e](n)},Mv=function(t,e,n,i){return t[e](i.fp,n)},bv=function(t,e,n){return t.setAttribute(e,n)},Tc=function(t,e){return Je(t[e])?e0:vc(t[e])&&t.setAttribute?bv:Yf},n0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Sv=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Zf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Jf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Tv=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},wv=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Mc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Ev=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},$f=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Yn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||n0,this.d=l||this,this.set=c||Yf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Ev,this.m=n,this.mt=s,this.tween=i},r}();qn(Bf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Of[r]=1});di.TweenMax=di.TweenLite=tn;di.TimelineLite=di.TimelineMax=Sn;Ge=new Sn({sortChildren:!1,defaults:go,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ai.stringFilter=Gf;var ws=[],dc={},Av=[],Sm=0,Cv=0,vf=function(t){return(dc[t]||Av).map(function(e){return e()})},If=function(){var t=Date.now(),e=[];t-Sm>2&&(vf("matchMediaInit"),ws.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=ji.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),vf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Sm=t,vf("matchMedia"))},i0=function(){function r(e,n){this.selector=n&&Cf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Cv++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Je(n)&&(s=i,i=n,n=Je);var o=this,a=function(){var c=Fe,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Cf(s)),Fe=o,h=i.apply(o,arguments),Je(h)&&o._r.push(h),Fe=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Je?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Fe;Fe=null,n(this),Fe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Sn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof tn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=ws.length;o--;)ws[o].id===this.id&&ws.splice(o,1)},t.revert=function(n){this.kill(n||{})},r}(),Rv=function(){function r(e){this.contexts=[],this.scope=e,Fe&&Fe.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){er(n)||(n={matches:n});var o=new i0(0,s||this.scope),a=o.conditions={},l,c,u;Fe&&!o.selector&&(o.selector=Fe.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ji.matchMedia(n[c]),l&&(ws.indexOf(o)<0&&ws.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(If):l.addEventListener("change",If)));return u&&i(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),xc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Ym(i)})},timeline:function(t){return new Sn(t)},getTweensOf:function(t,e){return Ge.getTweensOf(t,e)},getProperty:function(t,e,n,i){cn(t)&&(t=Ai(t)[0]);var s=Yr(t||{}).get,o=n?Um:Lm;return n==="native"&&(n=""),t&&(e?o((ri[e]&&ri[e].get||s)(t,e,n,i)):function(a,l,c){return o((ri[a]&&ri[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ai(t),t.length>1){var i=t.map(function(u){return Dn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}t=t[0]||{};var o=ri[e],a=Yr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var h=new o;mo._pt=0,h.init(t,n?u+n:u,mo,0,[t]),h.render(1,h),mo._pt&&Jf(1,mo)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Dn.to(t,pi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Ge.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ts(t.ease,go.ease)),xm(go,t||{})},config:function(t){return xm(ai,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ri[a]&&!di[a]&&Ra(e+" effect requires "+a+" plugin.")}),mf[e]=function(a,l,c){return n(Ai(a),pi(l||{},s),c)},o&&(Sn.prototype[e]=function(a,l,c){return this.add(mf[e](a,er(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ve[t]=Ts(e)},parseEase:function(t,e){return arguments.length?Ts(t,e):ve},getById:function(t){return Ge.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Sn(t),i,s;for(n.smoothChildTiming=oi(t.smoothChildTiming),Ge.remove(n),n._dp=0,n._time=n._tTime=Ge._time,i=Ge._first;i;)s=i._next,(e||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&tr(n,i,i._start-i._delay),i=s;return tr(Ge,n,0),n},context:function(t,e){return t?new i0(t,e):Fe},matchMedia:function(t){return new Rv(t)},matchMediaRefresh:function(){return ws.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||If()},addEventListener:function(t,e){var n=dc[t]||(dc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=dc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:av,wrapYoyo:lv,distribute:Vm,random:Hm,snap:Gm,normalize:ov,getUnit:wn,clamp:nv,splitColor:Zm,toArray:Ai,selector:Cf,mapRange:Xm,pipe:rv,unitize:sv,interpolate:cv,shuffle:km},install:Rm,effects:mf,ticker:si,updateRoot:Sn.updateRoot,plugins:ri,globalTimeline:Ge,core:{PropTween:Yn,globals:Pm,Tween:tn,Timeline:Sn,Animation:Da,getCache:Yr,_removeLinkedListItem:Mc,reverting:function(){return Tn},context:function(t){return t&&Fe&&(Fe.data.push(t),t._ctx=Fe),Fe},suppressOverwrites:function(t){return Df=t}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return xc[r]=tn[r]});si.add(Sn.updateRoot);mo=xc.to({},{duration:0});var Pv=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Iv=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Pv(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},yf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(cn(s)&&(l={},qn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Iv(a,s)}}}},Dn=xc.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Tn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},yf("roundProps",Rf),yf("modifiers"),yf("snap",Gm))||xc;tn.version=Sn.version=Dn.version="3.13.0";Cm=1;Lf()&&yo();var Dv=ve.Power0,Lv=ve.Power1,Uv=ve.Power2,Nv=ve.Power3,Fv=ve.Power4,Ov=ve.Linear,Bv=ve.Quad,zv=ve.Cubic,kv=ve.Quart,Vv=ve.Quint,Gv=ve.Strong,Hv=ve.Elastic,Wv=ve.Back,Xv=ve.SteppedEase,qv=ve.Bounce,Yv=ve.Sine,Zv=ve.Expo,Jv=ve.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var r0,$r,So,nd,Ds,$v,s0,id,Kv=function(){return typeof window<"u"},Mr={},Is=180/Math.PI,To=Math.PI/180,bo=Math.atan2,o0=1e8,rd=/([A-Z])/g,Qv=/(left|right|width|margin|padding|x)/i,jv=/[\s,\(]\S/,nr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Qf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},t1=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},e1=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},n1=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},p0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},m0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},i1=function(t,e,n){return t.style[e]=n},r1=function(t,e,n){return t.style.setProperty(e,n)},s1=function(t,e,n){return t._gsap[e]=n},o1=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},a1=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},l1=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},He="transform",li=He+"Origin",c1=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Mr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=nr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=yr(i,a)}):this.tfm[t]=o.x?o[t]:yr(i,t),t===li&&(this.tfm.zOrigin=o.zOrigin);else return nr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(He)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(li,e,"")),t=He}(s||e)&&this.props.push(t,e,s[t])},g0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},u1=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(rd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=id(),(!s||!s.isStart)&&!n[He]&&(g0(n),i.zOrigin&&n[li]&&(n[li]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},_0=function(t,e){var n={target:t,props:[],revert:u1,save:c1};return t._gsap||Dn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},x0,jf=function(t,e){var n=$r.createElementNS?$r.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):$r.createElement(t);return n&&n.style?n:$r.createElement(t)},Ci=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(rd,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,wo(e)||e,1)||""},a0="O,Moz,ms,Ms,Webkit".split(","),wo=function(t,e,n){var i=e||Ds,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(a0[o]+t in s););return o<0?null:(o===3?"ms":o>=0?a0[o]:"")+t},td=function(){Kv()&&window.document&&(r0=window,$r=r0.document,So=$r.documentElement,Ds=jf("div")||{style:{}},$v=jf("div"),He=wo(He),li=He+"Origin",Ds.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",x0=!!wo("perspective"),id=Dn.core.reverting,nd=1)},l0=function(t){var e=t.ownerSVGElement,n=jf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),So.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),So.removeChild(n),s},c0=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},v0=function(t){var e,n;try{e=t.getBBox()}catch{e=l0(t),n=1}return e&&(e.width||e.height)||n||(e=l0(t)),e&&!e.width&&!e.x&&!e.y?{x:+c0(t,["x","cx","x1"])||0,y:+c0(t,["y","cy","y1"])||0,width:0,height:0}:e},y0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&v0(t))},Ls=function(t,e){if(e){var n=t.style,i;e in Mr&&e!==li&&(e=He),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(rd,"-$1").toLowerCase())):n.removeAttribute(e)}},Kr=function(t,e,n,i,s,o){var a=new Yn(t._pt,e,n,0,1,o?m0:p0);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},u0={deg:1,rad:1,turn:1},h1={grid:1,flex:1},Qr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ds.style,l=Qv.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",g,_,p,m;if(i===o||!s||u0[i]||u0[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),m=t.getCTM&&y0(t),(d||o==="%")&&(Mr[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[u],$e(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===$r||!_.appendChild)&&(_=$r.body),p=_._gsap,p&&d&&p.width&&l&&p.time===si.time&&!p.uncache)return $e(s/p.width*h);if(d&&(e==="height"||e==="width")){var b=t.style[e];t.style[e]=h+i,g=t[u],b?t.style[e]=b:Ls(t,e)}else(d||o==="%")&&!h1[Ci(_,"display")]&&(a.position=Ci(t,"position")),_===t&&(a.position="static"),_.appendChild(Ds),g=Ds[u],_.removeChild(Ds),a.position="absolute";return l&&d&&(p=Yr(_),p.time=si.time,p.width=_[u]),$e(f?g*s/h:g&&s?h/g*s:0)},yr=function(t,e,n,i){var s;return nd||td(),e in nr&&e!=="transform"&&(e=nr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Mr[e]&&e!=="transform"?(s=Fa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ec(Ci(t,li))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=wc[e]&&wc[e](t,e,n)||Ci(t,e)||kf(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Qr(t,e,s,n)+n:s},f1=function(t,e,n,i){if(!n||n==="none"){var s=wo(e,t,1),o=s&&Ci(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Ci(t,"borderTopColor"))}var a=new Yn(this._pt,t.style,e,0,1,Zf),l=0,c=0,u,h,f,d,g,_,p,m,b,v,x,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ci(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=Ci(t,e)||i,_?t.style[e]=_:Ls(t,e)),u=[n,i],Gf(u),n=u[0],i=u[1],f=n.match(Es)||[],E=i.match(Es)||[],E.length){for(;h=Es.exec(i);)p=h[0],b=i.substring(l,h.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,x=_.substr((d+"").length),p.charAt(1)==="="&&(p=As(d,p)+x),m=parseFloat(p),v=p.substr((m+"").length),l=Es.lastIndex-v.length,v||(v=v||ai.units[e]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(d=Qr(t,e,_,v)||0),a._pt={_next:a._pt,p:b||c===1?b:",",s:d,c:m-d,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?m0:p0;return Nf.test(i)&&(a.e=0),this._pt=a,a},h0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},d1=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=h0[n]||n,e[1]=h0[i]||i,e.join(" ")},p1=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Mr[a]&&(l=1,a=a==="transformOrigin"?li:He),Ls(n,a);l&&(Ls(n,He),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Fa(n,1),o.uncache=1,g0(i)))}},wc={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Yn(t._pt,e,n,0,0,p1);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Na=[1,0,0,1,0,0],M0={},b0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},f0=function(t){var e=Ci(t,He);return b0(e)?Na:e.substr(7).match(Uf).map($e)},sd=function(t,e){var n=t._gsap||Yr(t),i=t.style,s=f0(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Na:s):(s===Na&&!t.offsetParent&&t!==So&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,So.appendChild(t)),s=f0(t),l?i.display=l:Ls(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):So.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ed=function(t,e,n,i,s,o){var a=t._gsap,l=s||sd(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],b=l[5],v=e.split(" "),x=parseFloat(v[0])||0,E=parseFloat(v[1])||0,T,S,P,M;n?l!==Na&&(S=d*p-g*_)&&(P=x*(p/S)+E*(-_/S)+(_*b-p*m)/S,M=x*(-g/S)+E*(d/S)-(d*b-g*m)/S,x=P,E=M):(T=v0(t),x=T.x+(~v[0].indexOf("%")?x/100*T.width:x),E=T.y+(~(v[1]||v[0]).indexOf("%")?E/100*T.height:E)),i||i!==!1&&a.smooth?(m=x-c,b=E-u,a.xOffset=h+(m*d+b*_)-m,a.yOffset=f+(m*g+b*p)-b):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[li]="0px 0px",o&&(Kr(o,a,"xOrigin",c,x),Kr(o,a,"yOrigin",u,E),Kr(o,a,"xOffset",h,a.xOffset),Kr(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+E)},Fa=function(t,e){var n=t._gsap||new Hf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Ci(t,li)||"0",u,h,f,d,g,_,p,m,b,v,x,E,T,S,P,M,y,N,F,V,q,z,Y,C,R,k,D,$,ct,ht,O,tt;return u=h=f=_=p=m=b=v=x=0,d=g=1,n.svg=!!(t.getCTM&&y0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[He]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[He]!=="none"?l[He]:"")),i.scale=i.rotate=i.translate="none"),S=sd(t,n.svg),n.svg&&(n.uncache?(R=t.getBBox(),c=n.xOrigin-R.x+"px "+(n.yOrigin-R.y)+"px",C=""):C=!e&&t.getAttribute("data-svg-origin"),ed(t,C||c,!!C||n.originIsAbsolute,n.smooth!==!1,S)),E=n.xOrigin||0,T=n.yOrigin||0,S!==Na&&(N=S[0],F=S[1],V=S[2],q=S[3],u=z=S[4],h=Y=S[5],S.length===6?(d=Math.sqrt(N*N+F*F),g=Math.sqrt(q*q+V*V),_=N||F?bo(F,N)*Is:0,b=V||q?bo(V,q)*Is+_:0,b&&(g*=Math.abs(Math.cos(b*To))),n.svg&&(u-=E-(E*N+T*V),h-=T-(E*F+T*q))):(tt=S[6],ht=S[7],D=S[8],$=S[9],ct=S[10],O=S[11],u=S[12],h=S[13],f=S[14],P=bo(tt,ct),p=P*Is,P&&(M=Math.cos(-P),y=Math.sin(-P),C=z*M+D*y,R=Y*M+$*y,k=tt*M+ct*y,D=z*-y+D*M,$=Y*-y+$*M,ct=tt*-y+ct*M,O=ht*-y+O*M,z=C,Y=R,tt=k),P=bo(-V,ct),m=P*Is,P&&(M=Math.cos(-P),y=Math.sin(-P),C=N*M-D*y,R=F*M-$*y,k=V*M-ct*y,O=q*y+O*M,N=C,F=R,V=k),P=bo(F,N),_=P*Is,P&&(M=Math.cos(P),y=Math.sin(P),C=N*M+F*y,R=z*M+Y*y,F=F*M-N*y,Y=Y*M-z*y,N=C,z=R),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=$e(Math.sqrt(N*N+F*F+V*V)),g=$e(Math.sqrt(Y*Y+tt*tt)),P=bo(z,Y),b=Math.abs(P)>2e-4?P*Is:0,x=O?1/(O<0?-O:O):0),n.svg&&(C=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!b0(Ci(t,He)),C&&t.setAttribute("transform",C))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(d*=-1,b+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=$e(d),n.scaleY=$e(g),n.rotation=$e(_)+a,n.rotationX=$e(p)+a,n.rotationY=$e(m)+a,n.skewX=b+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[li]=Ec(c)),n.xOffset=n.yOffset=0,n.force3D=ai.force3D,n.renderTransform=n.svg?g1:x0?S0:m1,n.uncache=0,n},Ec=function(t){return(t=t.split(" "))[0]+" "+t[1]},Kf=function(t,e,n){var i=wn(e);return $e(parseFloat(e)+parseFloat(Qr(t,"x",n+"px",i)))+i},m1=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,S0(t,e)},Rs="0deg",Ua="0px",Ps=") ",S0=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,b=n.target,v=n.zOrigin,x="",E=m==="auto"&&t&&t!==1||m===!0;if(v&&(h!==Rs||u!==Rs)){var T=parseFloat(u)*To,S=Math.sin(T),P=Math.cos(T),M;T=parseFloat(h)*To,M=Math.cos(T),o=Kf(b,o,S*M*-v),a=Kf(b,a,-Math.sin(T)*-v),l=Kf(b,l,P*M*-v+v)}p!==Ua&&(x+="perspective("+p+Ps),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==Ua||a!==Ua||l!==Ua)&&(x+=l!==Ua||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ps),c!==Rs&&(x+="rotate("+c+Ps),u!==Rs&&(x+="rotateY("+u+Ps),h!==Rs&&(x+="rotateX("+h+Ps),(f!==Rs||d!==Rs)&&(x+="skew("+f+", "+d+Ps),(g!==1||_!==1)&&(x+="scale("+g+", "+_+Ps),b.style[He]=x||"translate(0, 0)"},g1=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,b=n.forceCSS,v=parseFloat(o),x=parseFloat(a),E,T,S,P,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=To,c*=To,E=Math.cos(l)*h,T=Math.sin(l)*h,S=Math.sin(l-c)*-f,P=Math.cos(l-c)*f,c&&(u*=To,M=Math.tan(c-u),M=Math.sqrt(1+M*M),S*=M,P*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),E*=M,T*=M)),E=$e(E),T=$e(T),S=$e(S),P=$e(P)):(E=h,P=f,T=S=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=Qr(d,"x",o,"px"),x=Qr(d,"y",a,"px")),(g||_||p||m)&&(v=$e(v+g-(g*E+_*S)+p),x=$e(x+_-(g*T+_*P)+m)),(i||s)&&(M=d.getBBox(),v=$e(v+i/100*M.width),x=$e(x+s/100*M.height)),M="matrix("+E+","+T+","+S+","+P+","+v+","+x+")",d.setAttribute("transform",M),b&&(d.style[He]=M)},_1=function(t,e,n,i,s){var o=360,a=cn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Is:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*o0)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*o0)%o-~~(c/o)*o)),t._pt=f=new Yn(t._pt,e,n,i,c,t1),f.e=u,f.u="deg",t._props.push(n),f},d0=function(t,e){for(var n in e)t[n]=e[n];return t},x1=function(t,e,n){var i=d0({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[He]=e,a=Fa(n,1),Ls(n,He),n.setAttribute("transform",c)):(c=getComputedStyle(n)[He],o[He]=e,a=Fa(n,1),o[He]=c);for(l in Mr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=wn(c),g=wn(u),h=d!==g?Qr(n,l,c,g):parseFloat(c),f=parseFloat(u),t._pt=new Yn(t._pt,a,l,h,f-h,Qf),t._pt.u=g||0,t._props.push(l));d0(a,i)};qn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});wc[t>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return yr(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,h)}});var od={name:"css",register:td,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,h,f,d,g,_,p,m,b,v,x,E,T,S,P;nd||td(),this.styles=this.styles||_0(t),P=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(ri[_]&&Xf(_,e,n,i,t,s)))){if(d=typeof u,g=wc[_],d==="function"&&(u=u.call(n,i,t,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=Mo(u)),g)g(this,t,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",xr.lastIndex=0,xr.test(c)||(p=wn(c),m=wn(u)),m?p!==m&&(c=Qr(t,_,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),P.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],cn(c)&&~c.indexOf("random(")&&(c=Mo(c)),wn(c+"")||c==="auto"||(c+=ai.units[_]||wn(yr(t,_))||""),(c+"").charAt(1)==="="&&(c=yr(t,_))):c=yr(t,_),f=parseFloat(c),b=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),b&&(u=u.substr(2)),h=parseFloat(u),_ in nr&&(_==="autoAlpha"&&(f===1&&yr(t,"visibility")==="hidden"&&h&&(f=0),P.push("visibility",0,a.visibility),Kr(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=nr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Mr,v){if(this.styles.save(_),d==="string"&&u.substring(0,6)==="var(--"&&(u=Ci(t,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),x||(E=t._gsap,E.renderTransform&&!e.parseTransform||Fa(t,e.parseTransform),T=e.smoothOrigin!==!1&&E.smooth,x=this._pt=new Yn(this._pt,a,He,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Yn(this._pt,E,"scaleY",E.scaleY,(b?As(E.scaleY,b+h):h)-E.scaleY||0,Qf),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){P.push(li,0,a[li]),u=d1(u),E.svg?ed(t,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Kr(this,E,"zOrigin",E.zOrigin,m),Kr(this,a,_,Ec(c),Ec(u)));continue}else if(_==="svgOrigin"){ed(t,u,1,T,0,this);continue}else if(_ in M0){_1(this,E,_,f,b?As(f,b+u):u);continue}else if(_==="smoothOrigin"){Kr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){x1(this,u,t);continue}}else _ in a||(_=wo(_)||_);if(v||(h||h===0)&&(f||f===0)&&!jv.test(u)&&_ in a)p=(c+"").substr((f+"").length),h||(h=0),m=wn(u)||(_ in ai.units?ai.units[_]:p),p!==m&&(f=Qr(t,_,c,m)),this._pt=new Yn(this._pt,v?E:a,_,f,(b?As(f,b+h):h)-f,!v&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?n1:Qf),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=e1);else if(_ in a)f1.call(this,t,_,c,b?b+u:u);else if(_ in t)this.add(t,_,c||t[_],b?b+u:u,i,s);else if(_!=="parseTransform"){yc(_,u);continue}v||(_ in a?P.push(_,0,a[_]):typeof t[_]=="function"?P.push(_,2,t[_]()):P.push(_,1,c||t[_])),o.push(_)}}S&&$f(this)},render:function(t,e){if(e.tween._time||!id())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:yr,aliases:nr,getSetter:function(t,e,n){var i=nr[e];return i&&i.indexOf(",")<0&&(e=i),e in Mr&&e!==li&&(t._gsap.x||yr(t,"x"))?n&&s0===n?e==="scale"?o1:s1:(s0=n||{})&&(e==="scale"?a1:l1):t.style&&!vc(t.style[e])?i1:~e.indexOf("-")?r1:Tc(t,e)},core:{_removeProperty:Ls,_getMatrix:sd}};Dn.utils.checkPrefix=wo;Dn.core.getStyleSaver=_0;(function(r,t,e,n){var i=qn(r+","+t+","+e,function(s){Mr[s]=1});qn(t,function(s){ai.units[s]="deg",M0[s]=1}),nr[i[13]]=r+","+t,qn(n,function(s){var o=s.split(":");nr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ai.units[r]="px"});Dn.registerPlugin(od);var Oa=Dn.registerPlugin(od)||Dn,Yw=Oa.core.Tween;function T0(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function v1(r,t,e){return t&&T0(r.prototype,t),e&&T0(r,e),r}/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var En,Rc,y1,mi,jr,ts,Ao,E0,Us,za,A0,br,Gi,C0,R0=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},P0=1,Eo=[],ue=[],Hi=[],ka=Date.now,ad=function(t,e){return e},M1=function(){var t=za.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ue),i.push.apply(i,Hi),ue=n,Hi=i,ad=function(o,a){return e[o](a)}},Tr=function(t,e){return~Hi.indexOf(t)&&Hi[Hi.indexOf(t)+1][e]},Va=function(t){return!!~A0.indexOf(t)},Jn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Zn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ac="scrollLeft",Cc="scrollTop",ld=function(){return br&&br.isPressed||ue.cache++},Pc=function(t,e){var n=function i(s){if(s||s===0){P0&&(mi.history.scrollRestoration="manual");var o=br&&br.isPressed;s=i.v=Math.round(s)||(br&&br.iOS?1:0),t(s),i.cacheID=ue.cache,o&&ad("ss",s)}else(e||ue.cache!==i.cacheID||ad("ref"))&&(i.cacheID=ue.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Ln={s:Ac,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Pc(function(r){return arguments.length?mi.scrollTo(r,rn.sc()):mi.pageXOffset||jr[Ac]||ts[Ac]||Ao[Ac]||0})},rn={s:Cc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ln,sc:Pc(function(r){return arguments.length?mi.scrollTo(Ln.sc(),r):mi.pageYOffset||jr[Cc]||ts[Cc]||Ao[Cc]||0})},$n=function(t,e){return(e&&e._ctx&&e._ctx.selector||En.utils.toArray)(t)[0]||(typeof t=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},b1=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Sr=function(t,e){var n=e.s,i=e.sc;Va(t)&&(t=jr.scrollingElement||ts);var s=ue.indexOf(t),o=i===rn.sc?1:2;!~s&&(s=ue.push(t)-1),ue[s+o]||Jn(t,"scroll",ld);var a=ue[s+o],l=a||(ue[s+o]=Pc(Tr(t,n),!0)||(Va(t)?i:Pc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=En.getProperty(t,"scrollBehavior")==="smooth"),l},Ic=function(t,e,n){var i=t,s=t,o=ka(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var p=ka();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=ka();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:h,getVelocity:f}},Ba=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},w0=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},I0=function(){za=En.core.globals().ScrollTrigger,za&&za.core&&M1()},D0=function(t){return En=t||R0(),!Rc&&En&&typeof document<"u"&&document.body&&(mi=window,jr=document,ts=jr.documentElement,Ao=jr.body,A0=[mi,jr,ts,Ao],y1=En.utils.clamp,C0=En.core.context||function(){},Us="onpointerenter"in Ao?"pointer":"mouse",E0=Ke.isTouch=mi.matchMedia&&mi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in mi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gi=Ke.eventTypes=("ontouchstart"in ts?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ts?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return P0=0},500),I0(),Rc=1),Rc};Ln.op=rn;ue.cache=0;var Ke=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Rc||D0(En)||console.warn("Please gsap.registerPlugin(Observer)"),za||I0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,b=n.onDrag,v=n.onPress,x=n.onRelease,E=n.onRight,T=n.onLeft,S=n.onUp,P=n.onDown,M=n.onChangeX,y=n.onChangeY,N=n.onChange,F=n.onToggleX,V=n.onToggleY,q=n.onHover,z=n.onHoverEnd,Y=n.onMove,C=n.ignoreCheck,R=n.isNormalizer,k=n.onGestureStart,D=n.onGestureEnd,$=n.onWheel,ct=n.onEnable,ht=n.onDisable,O=n.onClick,tt=n.scrollSpeed,Q=n.capture,K=n.allowClicks,gt=n.lockAxis,kt=n.onLockAxis;this.target=a=$n(a)||ts,this.vars=n,d&&(d=En.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,tt=tt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(mi.getComputedStyle(Ao).lineHeight)||22);var Dt,Kt,at,nt,L,St,ut,B=this,yt=0,Gt=0,At=n.passive||!u&&n.passive!==!1,I=Sr(a,Ln),w=Sr(a,rn),J=I(),ot=w(),lt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gi[0]==="pointerdown",st=Va(a),Tt=a.ownerDocument||jr,wt=[0,0,0],Pt=[0,0,0],ee=0,Mt=function(){return ee=ka()},Ct=function(bt,It){return(B.event=bt)&&d&&b1(bt.target,d)||It&&lt&&bt.pointerType!=="touch"||C&&C(bt,It)},Jt=function(){B._vx.reset(),B._vy.reset(),Kt.pause(),h&&h(B)},qt=function(){var bt=B.deltaX=w0(wt),It=B.deltaY=w0(Pt),vt=Math.abs(bt)>=i,Xt=Math.abs(It)>=i;N&&(vt||Xt)&&N(B,bt,It,wt,Pt),vt&&(E&&B.deltaX>0&&E(B),T&&B.deltaX<0&&T(B),M&&M(B),F&&B.deltaX<0!=yt<0&&F(B),yt=B.deltaX,wt[0]=wt[1]=wt[2]=0),Xt&&(P&&B.deltaY>0&&P(B),S&&B.deltaY<0&&S(B),y&&y(B),V&&B.deltaY<0!=Gt<0&&V(B),Gt=B.deltaY,Pt[0]=Pt[1]=Pt[2]=0),(nt||at)&&(Y&&Y(B),at&&(p&&at===1&&p(B),b&&b(B),at=0),nt=!1),St&&!(St=!1)&&kt&&kt(B),L&&($(B),L=!1),Dt=0},Ut=function(bt,It,vt){wt[vt]+=bt,Pt[vt]+=It,B._vx.update(bt),B._vy.update(It),c?Dt||(Dt=requestAnimationFrame(qt)):qt()},W=function(bt,It){gt&&!ut&&(B.axis=ut=Math.abs(bt)>Math.abs(It)?"x":"y",St=!0),ut!=="y"&&(wt[2]+=bt,B._vx.update(bt,!0)),ut!=="x"&&(Pt[2]+=It,B._vy.update(It,!0)),c?Dt||(Dt=requestAnimationFrame(qt)):qt()},rt=function(bt){if(!Ct(bt,1)){bt=Ba(bt,u);var It=bt.clientX,vt=bt.clientY,Xt=It-B.x,Ot=vt-B.y,Vt=B.isDragging;B.x=It,B.y=vt,(Vt||(Xt||Ot)&&(Math.abs(B.startX-It)>=s||Math.abs(B.startY-vt)>=s))&&(at=Vt?2:1,Vt||(B.isDragging=!0),W(Xt,Ot))}},xt=B.onPress=function(pt){Ct(pt,1)||pt&&pt.button||(B.axis=ut=null,Kt.pause(),B.isPressed=!0,pt=Ba(pt),yt=Gt=0,B.startX=B.x=pt.clientX,B.startY=B.y=pt.clientY,B._vx.reset(),B._vy.reset(),Jn(R?a:Tt,Gi[1],rt,At,!0),B.deltaX=B.deltaY=0,v&&v(B))},U=B.onRelease=function(pt){if(!Ct(pt,1)){Zn(R?a:Tt,Gi[1],rt,!0);var bt=!isNaN(B.y-B.startY),It=B.isDragging,vt=It&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),Xt=Ba(pt);!vt&&bt&&(B._vx.reset(),B._vy.reset(),u&&K&&En.delayedCall(.08,function(){if(ka()-ee>300&&!pt.defaultPrevented){if(pt.target.click)pt.target.click();else if(Tt.createEvent){var Ot=Tt.createEvent("MouseEvents");Ot.initMouseEvent("click",!0,!0,mi,1,Xt.screenX,Xt.screenY,Xt.clientX,Xt.clientY,!1,!1,!1,!1,0,null),pt.target.dispatchEvent(Ot)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,h&&It&&!R&&Kt.restart(!0),at&&qt(),m&&It&&m(B),x&&x(B,vt)}},ft=function(bt){return bt.touches&&bt.touches.length>1&&(B.isGesturing=!0)&&k(bt,B.isDragging)},Z=function(){return(B.isGesturing=!1)||D(B)},it=function(bt){if(!Ct(bt)){var It=I(),vt=w();Ut((It-J)*tt,(vt-ot)*tt,1),J=It,ot=vt,h&&Kt.restart(!0)}},mt=function(bt){if(!Ct(bt)){bt=Ba(bt,u),$&&(L=!0);var It=(bt.deltaMode===1?l:bt.deltaMode===2?mi.innerHeight:1)*g;Ut(bt.deltaX*It,bt.deltaY*It,0),h&&!R&&Kt.restart(!0)}},_t=function(bt){if(!Ct(bt)){var It=bt.clientX,vt=bt.clientY,Xt=It-B.x,Ot=vt-B.y;B.x=It,B.y=vt,nt=!0,h&&Kt.restart(!0),(Xt||Ot)&&W(Xt,Ot)}},zt=function(bt){B.event=bt,q(B)},Rt=function(bt){B.event=bt,z(B)},Yt=function(bt){return Ct(bt)||Ba(bt,u)&&O(B)};Kt=B._dc=En.delayedCall(f||.25,Jt).pause(),B.deltaX=B.deltaY=0,B._vx=Ic(0,50,!0),B._vy=Ic(0,50,!0),B.scrollX=I,B.scrollY=w,B.isDragging=B.isGesturing=B.isPressed=!1,C0(this),B.enable=function(pt){return B.isEnabled||(Jn(st?Tt:a,"scroll",ld),o.indexOf("scroll")>=0&&Jn(st?Tt:a,"scroll",it,At,Q),o.indexOf("wheel")>=0&&Jn(a,"wheel",mt,At,Q),(o.indexOf("touch")>=0&&E0||o.indexOf("pointer")>=0)&&(Jn(a,Gi[0],xt,At,Q),Jn(Tt,Gi[2],U),Jn(Tt,Gi[3],U),K&&Jn(a,"click",Mt,!0,!0),O&&Jn(a,"click",Yt),k&&Jn(Tt,"gesturestart",ft),D&&Jn(Tt,"gestureend",Z),q&&Jn(a,Us+"enter",zt),z&&Jn(a,Us+"leave",Rt),Y&&Jn(a,Us+"move",_t)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=nt=at=!1,B._vx.reset(),B._vy.reset(),J=I(),ot=w(),pt&&pt.type&&xt(pt),ct&&ct(B)),B},B.disable=function(){B.isEnabled&&(Eo.filter(function(pt){return pt!==B&&Va(pt.target)}).length||Zn(st?Tt:a,"scroll",ld),B.isPressed&&(B._vx.reset(),B._vy.reset(),Zn(R?a:Tt,Gi[1],rt,!0)),Zn(st?Tt:a,"scroll",it,Q),Zn(a,"wheel",mt,Q),Zn(a,Gi[0],xt,Q),Zn(Tt,Gi[2],U),Zn(Tt,Gi[3],U),Zn(a,"click",Mt,!0),Zn(a,"click",Yt),Zn(Tt,"gesturestart",ft),Zn(Tt,"gestureend",Z),Zn(a,Us+"enter",zt),Zn(a,Us+"leave",Rt),Zn(a,Us+"move",_t),B.isEnabled=B.isPressed=B.isDragging=!1,ht&&ht(B))},B.kill=B.revert=function(){B.disable();var pt=Eo.indexOf(B);pt>=0&&Eo.splice(pt,1),br===B&&(br=0)},Eo.push(B),R&&Va(a)&&(br=B),B.enable(_)},v1(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Ke.version="3.13.0";Ke.create=function(r){return new Ke(r)};Ke.register=D0;Ke.getAll=function(){return Eo.slice()};Ke.getById=function(r){return Eo.filter(function(t){return t.vars.id===r})[0]};R0()&&En.registerPlugin(Ke);/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ht,Po,fe,De,xi,Ee,Sd,Yc,tl,Za,Ha,Dc,Un,Kc,gd,Qn,L0,U0,Io,$0,cd,K0,Kn,_d,Q0,j0,es,xd,Td,Do,wd,Zc,vd,ud,Lc=1,Nn=Date.now,hd=Nn(),Ii=0,Wa=0,N0=function(t,e,n){var i=_i(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},F0=function(t,e){return e&&(!_i(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},S1=function r(){return Wa&&requestAnimationFrame(r)},O0=function(){return Kc=1},B0=function(){return Kc=0},ir=function(t){return t},Xa=function(t){return Math.round(t*1e5)/1e5||0},tg=function(){return typeof window<"u"},eg=function(){return Ht||tg()&&(Ht=window.gsap)&&Ht.registerPlugin&&Ht},ks=function(t){return!!~Sd.indexOf(t)},ng=function(t){return(t==="Height"?wd:fe["inner"+t])||xi["client"+t]||Ee["client"+t]},ig=function(t){return Tr(t,"getBoundingClientRect")||(ks(t)?function(){return qc.width=fe.innerWidth,qc.height=wd,qc}:function(){return wr(t)})},T1=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Tr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?ng(s):t["client"+s])||0}},w1=function(t,e){return!e||~Hi.indexOf(t)?ig(t):function(){return qc}},rr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Tr(t,n))?o()-ig(t)()[s]:ks(t)?(xi[n]||Ee[n])-ng(i):t[n]-t["offset"+i])},Uc=function(t,e){for(var n=0;n<Io.length;n+=3)(!e||~e.indexOf(Io[n+1]))&&t(Io[n],Io[n+1],Io[n+2])},_i=function(t){return typeof t=="string"},Fn=function(t){return typeof t=="function"},qa=function(t){return typeof t=="number"},Ns=function(t){return typeof t=="object"},Ga=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},fd=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Co=Math.abs,rg="left",sg="top",Ed="right",Ad="bottom",Os="width",Bs="height",Ja="Right",$a="Left",Ka="Top",Qa="Bottom",sn="padding",Ri="margin",Uo="Width",Cd="Height",un="px",Pi=function(t){return fe.getComputedStyle(t)},E1=function(t){var e=Pi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},z0=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},wr=function(t,e){var n=e&&Pi(t)[gd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ht.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Jc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},og=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},A1=function(t){return function(e){return Ht.utils.snap(og(t),e)}},Rd=function(t){var e=Ht.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},C1=function(t){return function(e,n){return Rd(og(t))(e,n.direction)}},Nc=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},vn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},xn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Fc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},k0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Oc={toggleActions:"play",anticipatePin:0},$c={top:0,left:0,center:.5,bottom:1,right:1},Gc=function(t,e){if(_i(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in $c?$c[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Bc=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=De.createElement("div"),_=ks(n)||Tr(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=_?Ee:n,b=t.indexOf("start")!==-1,v=b?c:u,x="border-color:"+v+";font-size:"+h+";color:"+v+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===rn?Ed:Ad)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=b,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=x,g.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Hc(g,0,i,b),g},Hc=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Uo]=1,s["border"+a+Uo]=0,s[n.p]=e+"px",Ht.set(t,s)},he=[],yd={},el,V0=function(){return Nn()-Ii>34&&(el||(el=requestAnimationFrame(Er)))},Ro=function(){(!Kn||!Kn.isPressed||Kn.startX>Ee.clientWidth)&&(ue.cache++,Kn?el||(el=requestAnimationFrame(Er)):Er(),Ii||Gs("scrollStart"),Ii=Nn())},dd=function(){j0=fe.innerWidth,Q0=fe.innerHeight},Ya=function(t){ue.cache++,(t===!0||!Un&&!K0&&!De.fullscreenElement&&!De.webkitFullscreenElement&&(!_d||j0!==fe.innerWidth||Math.abs(fe.innerHeight-Q0)>fe.innerHeight*.25))&&Yc.restart(!0)},Vs={},R1=[],ag=function r(){return xn(re,"scrollEnd",r)||Fs(!0)},Gs=function(t){return Vs[t]&&Vs[t].map(function(e){return e()})||R1},gi=[],lg=function(t){for(var e=0;e<gi.length;e+=5)(!t||gi[e+4]&&gi[e+4].query===t)&&(gi[e].style.cssText=gi[e+1],gi[e].getBBox&&gi[e].setAttribute("transform",gi[e+2]||""),gi[e+3].uncache=1)},Pd=function(t,e){var n;for(Qn=0;Qn<he.length;Qn++)n=he[Qn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Zc=!0,e&&lg(e),e||Gs("revert")},cg=function(t,e){ue.cache++,(e||!jn)&&ue.forEach(function(n){return Fn(n)&&n.cacheID++&&(n.rec=0)}),_i(t)&&(fe.history.scrollRestoration=Td=t)},jn,zs=0,G0,P1=function(){if(G0!==zs){var t=G0=zs;requestAnimationFrame(function(){return t===zs&&Fs(!0)})}},ug=function(){Ee.appendChild(Do),wd=!Kn&&Do.offsetHeight||fe.innerHeight,Ee.removeChild(Do)},H0=function(t){return tl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Fs=function(t,e){if(xi=De.documentElement,Ee=De.body,Sd=[fe,De,xi,Ee],Ii&&!t&&!Zc){vn(re,"scrollEnd",ag);return}ug(),jn=re.isRefreshing=!0,ue.forEach(function(i){return Fn(i)&&++i.cacheID&&(i.rec=i())});var n=Gs("refreshInit");$0&&re.sort(),e||Pd(),ue.forEach(function(i){Fn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),he.slice(0).forEach(function(i){return i.refresh()}),Zc=!1,he.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),vd=1,H0(!0),he.forEach(function(i){var s=rr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),H0(!1),vd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ue.forEach(function(i){Fn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),cg(Td,1),Yc.pause(),zs++,jn=2,Er(2),he.forEach(function(i){return Fn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),jn=re.isRefreshing=!1,Gs("refresh")},Md=0,Wc=1,ja,Er=function(t){if(t===2||!jn&&!Zc){re.isUpdating=!0,ja&&ja.update(0);var e=he.length,n=Nn(),i=n-hd>=50,s=e&&he[0].scroll();if(Wc=Md>s?-1:1,jn||(Md=s),i&&(Ii&&!Kc&&n-Ii>200&&(Ii=0,Gs("scrollEnd")),Ha=hd,hd=n),Wc<0){for(Qn=e;Qn-- >0;)he[Qn]&&he[Qn].update(0,i);Wc=1}else for(Qn=0;Qn<e;Qn++)he[Qn]&&he[Qn].update(0,i);re.isUpdating=!1}el=0},bd=[rg,sg,Ad,Ed,Ri+Qa,Ri+Ja,Ri+Ka,Ri+$a,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Xc=bd.concat([Os,Bs,"boxSizing","max"+Uo,"max"+Cd,"position",Ri,sn,sn+Ka,sn+Ja,sn+Qa,sn+$a]),I1=function(t,e,n){Lo(n);var i=t._gsap;if(i.spacerIsNative)Lo(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},pd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=bd.length,o=e.style,a=t.style,l;s--;)l=bd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Ad]=a[Ed]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Os]=Jc(t,Ln)+un,o[Bs]=Jc(t,rn)+un,o[sn]=a[Ri]=a[sg]=a[rg]="0",Lo(i),a[Os]=a["max"+Uo]=n[Os],a[Bs]=a["max"+Cd]=n[Bs],a[sn]=n[sn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},D1=/([A-Z])/g,Lo=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ht.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(D1,"-$1").toLowerCase())}},zc=function(t){for(var e=Xc.length,n=t.style,i=[],s=0;s<e;s++)i.push(Xc[s],n[Xc[s]]);return i.t=t,i},L1=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},qc={left:0,top:0},W0=function(t,e,n,i,s,o,a,l,c,u,h,f,d,g){Fn(t)&&(t=t(l)),_i(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Gc("0"+t.substr(3),n):0));var _=d?d.time():0,p,m,b;if(d&&d.seek(0),isNaN(t)||(t=+t),qa(t))d&&(t=Ht.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,t)),a&&Hc(a,n,i,!0);else{Fn(e)&&(e=e(l));var v=(t||"0").split(" "),x,E,T,S;b=$n(e,l)||Ee,x=wr(b)||{},(!x||!x.left&&!x.top)&&Pi(b).display==="none"&&(S=b.style.display,b.style.display="block",x=wr(b),S?b.style.display=S:b.style.removeProperty("display")),E=Gc(v[0],x[i.d]),T=Gc(v[1]||"0",n),t=x[i.p]-c[i.p]-u+E+s-T,a&&Hc(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var P=t+n,M=o._isStart;p="scroll"+i.d2,Hc(o,P,i,M&&P>20||!M&&(h?Math.max(Ee[p],xi[p]):o.parentNode[p])<=P+1),h&&(c=wr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+un))}return d&&b&&(p=wr(b),d.seek(f),m=wr(b),d._caScrollDist=p[i.p]-m[i.p],t=t/d._caScrollDist*f),d&&d.seek(_),d?t:Math.round(t)},U1=/(webkit|moz|length|cssText|inset)/i,X0=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Ee){t._stOrig=s.cssText,a=Pi(t);for(o in a)!+o&&!U1.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ht.core.getCache(t).uncache=1,e.appendChild(t)}},hg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},kc=function(t,e,n){var i={};i[e.p]="+="+n,Ht.set(t,i)},q0=function(t,e){var n=Sr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,g={};c=c||n();var _=hg(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){ue.cache++,o.tween&&Er()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Ht.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},vn(t,"wheel",n.wheelHandler),re.isTouch&&vn(t,"touchmove",n.wheelHandler),s},re=function(){function r(e,n){Po||r.register(Ht)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),xd(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Wa){this.update=this.refresh=this.kill=ir;return}n=z0(_i(n)||qa(n)||n.nodeType?{trigger:n}:n,Oc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,b=s.onSnapComplete,v=s.once,x=s.snap,E=s.pinReparent,T=s.pinSpacer,S=s.containerAnimation,P=s.fastScrollEnd,M=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ln:rn,N=!h&&h!==0,F=$n(n.scroller||fe),V=Ht.core.getCache(F),q=ks(F),z=("pinType"in n?n.pinType:Tr(F,"pinType")||q&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],C=N&&n.toggleActions.split(" "),R="markers"in n?n.markers:Oc.markers,k=q?0:parseFloat(Pi(F)["border"+y.p2+Uo])||0,D=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(D)},ct=T1(F,q,y),ht=w1(F,q),O=0,tt=0,Q=0,K=Sr(F,y),gt,kt,Dt,Kt,at,nt,L,St,ut,B,yt,Gt,At,I,w,J,ot,lt,st,Tt,wt,Pt,ee,Mt,Ct,Jt,qt,Ut,W,rt,xt,U,ft,Z,it,mt,_t,zt,Rt;if(D._startClamp=D._endClamp=!1,D._dir=y,p*=45,D.scroller=F,D.scroll=S?S.time.bind(S):K,Kt=K(),D.vars=n,i=i||n.animation,"refreshPriority"in n&&($0=1,n.refreshPriority===-9999&&(ja=D)),V.tweenScroll=V.tweenScroll||{top:q0(F,rn),left:q0(F,Ln)},D.tweenTo=gt=V.tweenScroll[y.p],D.scrubDuration=function(vt){ft=qa(vt)&&vt,ft?U?U.duration(vt):U=Ht.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ft,paused:!0,onComplete:function(){return m&&m(D)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(h),rt=0,l||(l=i.vars.id)),x&&((!Ns(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Ee.style&&Ht.set(q?[Ee,xi]:F,{scrollBehavior:"auto"}),ue.forEach(function(vt){return Fn(vt)&&vt.target===(q?De.scrollingElement||xi:F)&&(vt.smooth=!1)}),Dt=Fn(x.snapTo)?x.snapTo:x.snapTo==="labels"?A1(i):x.snapTo==="labelsDirectional"?C1(i):x.directional!==!1?function(vt,Xt){return Rd(x.snapTo)(vt,Nn()-tt<500?0:Xt.direction)}:Ht.utils.snap(x.snapTo),Z=x.duration||{min:.1,max:2},Z=Ns(Z)?Za(Z.min,Z.max):Za(Z,Z),it=Ht.delayedCall(x.delay||ft/2||.1,function(){var vt=K(),Xt=Nn()-tt<500,Ot=gt.tween;if((Xt||Math.abs(D.getVelocity())<10)&&!Ot&&!Kc&&O!==vt){var Vt=(vt-nt)/I,te=i&&!N?i.totalProgress():Vt,Wt=Xt?0:(te-xt)/(Nn()-Ha)*1e3||0,oe=Ht.utils.clamp(-Vt,1-Vt,Co(Wt/2)*Wt/.185),ge=Vt+(x.inertia===!1?0:oe),le,_e,ce=x,ln=ce.onStart,Te=ce.onInterrupt,_n=ce.onComplete;if(le=Dt(ge,D),qa(le)||(le=ge),_e=Math.max(0,Math.round(nt+le*I)),vt<=L&&vt>=nt&&_e!==vt){if(Ot&&!Ot._initted&&Ot.data<=Co(_e-vt))return;x.inertia===!1&&(oe=le-Vt),gt(_e,{duration:Z(Co(Math.max(Co(ge-te),Co(le-te))*.185/Wt/.05||0)),ease:x.ease||"power3",data:Co(_e-vt),onInterrupt:function(){return it.restart(!0)&&Te&&Te(D)},onComplete:function(){D.update(),O=K(),i&&!N&&(U?U.resetTo("totalProgress",le,i._tTime/i._tDur):i.progress(le)),rt=xt=i&&!N?i.totalProgress():D.progress,b&&b(D),_n&&_n(D)}},vt,oe*I,_e-vt-oe*I),ln&&ln(D,gt.tween)}}else D.isActive&&O!==vt&&it.restart(!0)}).pause()),l&&(yd[l]=D),f=D.trigger=$n(f||d!==!0&&d),Rt=f&&f._gsap&&f._gsap.stRevert,Rt&&(Rt=Rt(D)),d=d===!0?f:$n(d),_i(a)&&(a={targets:f,className:a}),d&&(g===!1||g===Ri||(g=!g&&d.parentNode&&d.parentNode.style&&Pi(d.parentNode).display==="flex"?!1:sn),D.pin=d,kt=Ht.core.getCache(d),kt.spacer?w=kt.pinState:(T&&(T=$n(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),kt.spacerIsNative=!!T,T&&(kt.spacerState=zc(T))),kt.spacer=lt=T||De.createElement("div"),lt.classList.add("pin-spacer"),l&&lt.classList.add("pin-spacer-"+l),kt.pinState=w=zc(d)),n.force3D!==!1&&Ht.set(d,{force3D:!0}),D.spacer=lt=kt.spacer,W=Pi(d),Mt=W[g+y.os2],Tt=Ht.getProperty(d),wt=Ht.quickSetter(d,y.a,un),pd(d,lt,W),ot=zc(d)),R){Gt=Ns(R)?z0(R,k0):k0,B=Bc("scroller-start",l,F,y,Gt,0),yt=Bc("scroller-end",l,F,y,Gt,0,B),st=B["offset"+y.op.d2];var Yt=$n(Tr(F,"content")||F);St=this.markerStart=Bc("start",l,Yt,y,Gt,st,0,S),ut=this.markerEnd=Bc("end",l,Yt,y,Gt,st,0,S),S&&(zt=Ht.quickSetter([St,ut],y.a,un)),!z&&!(Hi.length&&Tr(F,"fixedMarkers")===!0)&&(E1(q?Ee:F),Ht.set([B,yt],{force3D:!0}),Jt=Ht.quickSetter(B,y.a,un),Ut=Ht.quickSetter(yt,y.a,un))}if(S){var pt=S.vars.onUpdate,bt=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){D.update(0,0,1),pt&&pt.apply(S,bt||[])})}if(D.previous=function(){return he[he.indexOf(D)-1]},D.next=function(){return he[he.indexOf(D)+1]},D.revert=function(vt,Xt){if(!Xt)return D.kill(!0);var Ot=vt!==!1||!D.enabled,Vt=Un;Ot!==D.isReverted&&(Ot&&(mt=Math.max(K(),D.scroll.rec||0),Q=D.progress,_t=i&&i.progress()),St&&[St,ut,B,yt].forEach(function(te){return te.style.display=Ot?"none":"block"}),Ot&&(Un=D,D.update(Ot)),d&&(!E||!D.isActive)&&(Ot?I1(d,lt,w):pd(d,lt,Pi(d),Ct)),Ot||D.update(Ot),Un=Vt,D.isReverted=Ot)},D.refresh=function(vt,Xt,Ot,Vt){if(!((Un||!D.enabled)&&!Xt)){if(d&&vt&&Ii){vn(r,"scrollEnd",ag);return}!jn&&$&&$(D),Un=D,gt.tween&&!Ot&&(gt.tween.kill(),gt.tween=0),U&&U.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren&&i.getChildren(!0,!0,!1).forEach(function(ne){return ne.vars.immediateRender&&ne.render(0,!0,!0)})),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var te=ct(),Wt=ht(),oe=S?S.duration():rr(F,y),ge=I<=.01||!I,le=0,_e=Vt||0,ce=Ns(Ot)?Ot.end:n.end,ln=n.endTrigger||f,Te=Ns(Ot)?Ot.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),_n=D.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,D),Wn=f&&Math.max(0,he.indexOf(D))||0,ke=Wn,Ve,A,X,et,j,H,dt,Lt,Ft,Bt,$t,Qt,Zt;for(R&&Ns(Ot)&&(Qt=Ht.getProperty(B,y.p),Zt=Ht.getProperty(yt,y.p));ke-- >0;)H=he[ke],H.end||H.refresh(0,1)||(Un=D),dt=H.pin,dt&&(dt===f||dt===d||dt===_n)&&!H.isReverted&&(Bt||(Bt=[]),Bt.unshift(H),H.revert(!0,!0)),H!==he[ke]&&(Wn--,ke--);for(Fn(Te)&&(Te=Te(D)),Te=N0(Te,"start",D),nt=W0(Te,f,te,y,K(),St,B,D,Wt,k,z,oe,S,D._startClamp&&"_startClamp")||(d?-.001:0),Fn(ce)&&(ce=ce(D)),_i(ce)&&!ce.indexOf("+=")&&(~ce.indexOf(" ")?ce=(_i(Te)?Te.split(" ")[0]:"")+ce:(le=Gc(ce.substr(2),te),ce=_i(Te)?Te:(S?Ht.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,nt):nt)+le,ln=f)),ce=N0(ce,"end",D),L=Math.max(nt,W0(ce||(ln?"100% 0":oe),ln,te,y,K()+le,ut,yt,D,Wt,k,z,oe,S,D._endClamp&&"_endClamp"))||-.001,le=0,ke=Wn;ke--;)H=he[ke],dt=H.pin,dt&&H.start-H._pinPush<=nt&&!S&&H.end>0&&(Ve=H.end-(D._startClamp?Math.max(0,H.start):H.start),(dt===f&&H.start-H._pinPush<nt||dt===_n)&&isNaN(Te)&&(le+=Ve*(1-H.progress)),dt===d&&(_e+=Ve));if(nt+=le,L+=le,D._startClamp&&(D._startClamp+=le),D._endClamp&&!jn&&(D._endClamp=L||-.001,L=Math.min(L,rr(F,y))),I=L-nt||(nt-=.01)&&.001,ge&&(Q=Ht.utils.clamp(0,1,Ht.utils.normalize(nt,L,mt))),D._pinPush=_e,St&&le&&(Ve={},Ve[y.a]="+="+le,_n&&(Ve[y.p]="-="+K()),Ht.set([St,ut],Ve)),d&&!(vd&&D.end>=rr(F,y)))Ve=Pi(d),et=y===rn,X=K(),Pt=parseFloat(Tt(y.a))+_e,!oe&&L>1&&($t=(q?De.scrollingElement||xi:F).style,$t={style:$t,value:$t["overflow"+y.a.toUpperCase()]},q&&Pi(Ee)["overflow"+y.a.toUpperCase()]!=="scroll"&&($t.style["overflow"+y.a.toUpperCase()]="scroll")),pd(d,lt,Ve),ot=zc(d),A=wr(d,!0),Lt=z&&Sr(F,et?Ln:rn)(),g?(Ct=[g+y.os2,I+_e+un],Ct.t=lt,ke=g===sn?Jc(d,y)+I+_e:0,ke&&(Ct.push(y.d,ke+un),lt.style.flexBasis!=="auto"&&(lt.style.flexBasis=ke+un)),Lo(Ct),_n&&he.forEach(function(ne){ne.pin===_n&&ne.vars.pinSpacing!==!1&&(ne._subPinOffset=!0)}),z&&K(mt)):(ke=Jc(d,y),ke&&lt.style.flexBasis!=="auto"&&(lt.style.flexBasis=ke+un)),z&&(j={top:A.top+(et?X-nt:Lt)+un,left:A.left+(et?Lt:X-nt)+un,boxSizing:"border-box",position:"fixed"},j[Os]=j["max"+Uo]=Math.ceil(A.width)+un,j[Bs]=j["max"+Cd]=Math.ceil(A.height)+un,j[Ri]=j[Ri+Ka]=j[Ri+Ja]=j[Ri+Qa]=j[Ri+$a]="0",j[sn]=Ve[sn],j[sn+Ka]=Ve[sn+Ka],j[sn+Ja]=Ve[sn+Ja],j[sn+Qa]=Ve[sn+Qa],j[sn+$a]=Ve[sn+$a],J=L1(w,j,E),jn&&K(0)),i?(Ft=i._initted,cd(1),i.render(i.duration(),!0,!0),ee=Tt(y.a)-Pt+I+_e,qt=Math.abs(I-ee)>1,z&&qt&&J.splice(J.length-2,2),i.render(0,!0,!0),Ft||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),cd(0)):ee=I,$t&&($t.value?$t.style["overflow"+y.a.toUpperCase()]=$t.value:$t.style.removeProperty("overflow-"+y.a));else if(f&&K()&&!S)for(A=f.parentNode;A&&A!==Ee;)A._pinOffset&&(nt-=A._pinOffset,L-=A._pinOffset),A=A.parentNode;Bt&&Bt.forEach(function(ne){return ne.revert(!1,!0)}),D.start=nt,D.end=L,Kt=at=jn?mt:K(),!S&&!jn&&(Kt<mt&&K(mt),D.scroll.rec=0),D.revert(!1,!0),tt=Nn(),it&&(O=-1,it.restart(!0)),Un=0,i&&N&&(i._initted||_t)&&i.progress()!==_t&&i.progress(_t||0,!0).render(i.time(),!0,!0),(ge||Q!==D.progress||S||_||i&&!i._initted)&&(i&&!N&&(i._initted||Q||i.vars.immediateRender!==!1)&&i.totalProgress(S&&nt<-.001&&!Q?Ht.utils.normalize(nt,L,0):Q,!0),D.progress=ge||(Kt-nt)/I===Q?0:Q),d&&g&&(lt._pinOffset=Math.round(D.progress*ee)),U&&U.invalidate(),isNaN(Qt)||(Qt-=Ht.getProperty(B,y.p),Zt-=Ht.getProperty(yt,y.p),kc(B,y,Qt),kc(St,y,Qt-(Vt||0)),kc(yt,y,Zt),kc(ut,y,Zt-(Vt||0))),ge&&!jn&&D.update(),u&&!jn&&!At&&(At=!0,u(D),At=!1)}},D.getVelocity=function(){return(K()-at)/(Nn()-Ha)*1e3||0},D.endAnimation=function(){Ga(D.callbackAnimation),i&&(U?U.progress(1):i.paused()?N||Ga(i,D.direction<0,1):Ga(i,i.reversed()))},D.labelToScroll=function(vt){return i&&i.labels&&(nt||D.refresh()||nt)+i.labels[vt]/i.duration()*I||0},D.getTrailing=function(vt){var Xt=he.indexOf(D),Ot=D.direction>0?he.slice(0,Xt).reverse():he.slice(Xt+1);return(_i(vt)?Ot.filter(function(Vt){return Vt.vars.preventOverlaps===vt}):Ot).filter(function(Vt){return D.direction>0?Vt.end<=nt:Vt.start>=L})},D.update=function(vt,Xt,Ot){if(!(S&&!Ot&&!vt)){var Vt=jn===!0?mt:D.scroll(),te=vt?0:(Vt-nt)/I,Wt=te<0?0:te>1?1:te||0,oe=D.progress,ge,le,_e,ce,ln,Te,_n,Wn;if(Xt&&(at=Kt,Kt=S?K():Vt,x&&(xt=rt,rt=i&&!N?i.totalProgress():Wt)),p&&d&&!Un&&!Lc&&Ii&&(!Wt&&nt<Vt+(Vt-at)/(Nn()-Ha)*p?Wt=1e-4:Wt===1&&L>Vt+(Vt-at)/(Nn()-Ha)*p&&(Wt=.9999)),Wt!==oe&&D.enabled){if(ge=D.isActive=!!Wt&&Wt<1,le=!!oe&&oe<1,Te=ge!==le,ln=Te||!!Wt!=!!oe,D.direction=Wt>oe?1:-1,D.progress=Wt,ln&&!Un&&(_e=Wt&&!oe?0:Wt===1?1:oe===1?2:3,N&&(ce=!Te&&C[_e+1]!=="none"&&C[_e+1]||C[_e],Wn=i&&(ce==="complete"||ce==="reset"||ce in i))),M&&(Te||Wn)&&(Wn||h||!i)&&(Fn(M)?M(D):D.getTrailing(M).forEach(function(X){return X.endAnimation()})),N||(U&&!Un&&!Lc?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",Wt,i._tTime/i._tDur):(U.vars.totalProgress=Wt,U.invalidate().restart())):i&&i.totalProgress(Wt,!!(Un&&(tt||vt)))),d){if(vt&&g&&(lt.style[g+y.os2]=Mt),!z)wt(Xa(Pt+ee*Wt));else if(ln){if(_n=!vt&&Wt>oe&&L+1>Vt&&Vt+1>=rr(F,y),E)if(!vt&&(ge||_n)){var ke=wr(d,!0),Ve=Vt-nt;X0(d,Ee,ke.top+(y===rn?Ve:0)+un,ke.left+(y===rn?0:Ve)+un)}else X0(d,lt);Lo(ge||_n?J:ot),qt&&Wt<1&&ge||wt(Pt+(Wt===1&&!_n?ee:0))}}x&&!gt.tween&&!Un&&!Lc&&it.restart(!0),a&&(Te||v&&Wt&&(Wt<1||!ud))&&tl(a.targets).forEach(function(X){return X.classList[ge||v?"add":"remove"](a.className)}),o&&!N&&!vt&&o(D),ln&&!Un?(N&&(Wn&&(ce==="complete"?i.pause().totalProgress(1):ce==="reset"?i.restart(!0).pause():ce==="restart"?i.restart(!0):i[ce]()),o&&o(D)),(Te||!ud)&&(c&&Te&&fd(D,c),Y[_e]&&fd(D,Y[_e]),v&&(Wt===1?D.kill(!1,1):Y[_e]=0),Te||(_e=Wt===1?1:3,Y[_e]&&fd(D,Y[_e]))),P&&!ge&&Math.abs(D.getVelocity())>(qa(P)?P:2500)&&(Ga(D.callbackAnimation),U?U.progress(1):Ga(i,ce==="reverse"?1:!Wt,1))):N&&o&&!Un&&o(D)}if(Ut){var A=S?Vt/S.duration()*(S._caScrollDist||0):Vt;Jt(A+(B._isFlipped?1:0)),Ut(A)}zt&&zt(-Vt/S.duration()*(S._caScrollDist||0))}},D.enable=function(vt,Xt){D.enabled||(D.enabled=!0,vn(F,"resize",Ya),q||vn(F,"scroll",Ro),$&&vn(r,"refreshInit",$),vt!==!1&&(D.progress=Q=0,Kt=at=O=K()),Xt!==!1&&D.refresh())},D.getTween=function(vt){return vt&&gt?gt.tween:U},D.setPositions=function(vt,Xt,Ot,Vt){if(S){var te=S.scrollTrigger,Wt=S.duration(),oe=te.end-te.start;vt=te.start+oe*vt/Wt,Xt=te.start+oe*Xt/Wt}D.refresh(!1,!1,{start:F0(vt,Ot&&!!D._startClamp),end:F0(Xt,Ot&&!!D._endClamp)},Vt),D.update()},D.adjustPinSpacing=function(vt){if(Ct&&vt){var Xt=Ct.indexOf(y.d)+1;Ct[Xt]=parseFloat(Ct[Xt])+vt+un,Ct[1]=parseFloat(Ct[1])+vt+un,Lo(Ct)}},D.disable=function(vt,Xt){if(D.enabled&&(vt!==!1&&D.revert(!0,!0),D.enabled=D.isActive=!1,Xt||U&&U.pause(),mt=0,kt&&(kt.uncache=1),$&&xn(r,"refreshInit",$),it&&(it.pause(),gt.tween&&gt.tween.kill()&&(gt.tween=0)),!q)){for(var Ot=he.length;Ot--;)if(he[Ot].scroller===F&&he[Ot]!==D)return;xn(F,"resize",Ya),q||xn(F,"scroll",Ro)}},D.kill=function(vt,Xt){D.disable(vt,Xt),U&&!Xt&&U.kill(),l&&delete yd[l];var Ot=he.indexOf(D);Ot>=0&&he.splice(Ot,1),Ot===Qn&&Wc>0&&Qn--,Ot=0,he.forEach(function(Vt){return Vt.scroller===D.scroller&&(Ot=1)}),Ot||jn||(D.scroll.rec=0),i&&(i.scrollTrigger=null,vt&&i.revert({kill:!1}),Xt||i.kill()),St&&[St,ut,B,yt].forEach(function(Vt){return Vt.parentNode&&Vt.parentNode.removeChild(Vt)}),ja===D&&(ja=0),d&&(kt&&(kt.uncache=1),Ot=0,he.forEach(function(Vt){return Vt.pin===d&&Ot++}),Ot||(kt.spacer=0)),n.onKill&&n.onKill(D)},he.push(D),D.enable(!1,!1),Rt&&Rt(D),i&&i.add&&!I){var It=D.update;D.update=function(){D.update=It,ue.cache++,nt||L||D.refresh()},Ht.delayedCall(.01,D.update),I=.01,nt=L=0}else D.refresh();d&&P1()},r.register=function(n){return Po||(Ht=n||eg(),tg()&&window.document&&r.enable(),Po=Wa),Po},r.defaults=function(n){if(n)for(var i in n)Oc[i]=n[i];return Oc},r.disable=function(n,i){Wa=0,he.forEach(function(o){return o[i?"kill":"disable"](n)}),xn(fe,"wheel",Ro),xn(De,"scroll",Ro),clearInterval(Dc),xn(De,"touchcancel",ir),xn(Ee,"touchstart",ir),Nc(xn,De,"pointerdown,touchstart,mousedown",O0),Nc(xn,De,"pointerup,touchend,mouseup",B0),Yc.kill(),Uc(xn);for(var s=0;s<ue.length;s+=3)Fc(xn,ue[s],ue[s+1]),Fc(xn,ue[s],ue[s+2])},r.enable=function(){if(fe=window,De=document,xi=De.documentElement,Ee=De.body,Ht&&(tl=Ht.utils.toArray,Za=Ht.utils.clamp,xd=Ht.core.context||ir,cd=Ht.core.suppressOverwrites||ir,Td=fe.history.scrollRestoration||"auto",Md=fe.pageYOffset||0,Ht.core.globals("ScrollTrigger",r),Ee)){Wa=1,Do=document.createElement("div"),Do.style.height="100vh",Do.style.position="absolute",ug(),S1(),Ke.register(Ht),r.isTouch=Ke.isTouch,es=Ke.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),_d=Ke.isTouch===1,vn(fe,"wheel",Ro),Sd=[fe,De,xi,Ee],Ht.matchMedia?(r.matchMedia=function(c){var u=Ht.matchMedia(),h;for(h in c)u.add(h,c[h]);return u},Ht.addEventListener("matchMediaInit",function(){return Pd()}),Ht.addEventListener("matchMediaRevert",function(){return lg()}),Ht.addEventListener("matchMedia",function(){Fs(0,1),Gs("matchMedia")}),Ht.matchMedia().add("(orientation: portrait)",function(){return dd(),dd})):console.warn("Requires GSAP 3.11.0 or later"),dd(),vn(De,"scroll",Ro);var n=Ee.hasAttribute("style"),i=Ee.style,s=i.borderTopStyle,o=Ht.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=wr(Ee),rn.m=Math.round(a.top+rn.sc())||0,Ln.m=Math.round(a.left+Ln.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Ee.setAttribute("style",""),Ee.removeAttribute("style")),Dc=setInterval(V0,250),Ht.delayedCall(.5,function(){return Lc=0}),vn(De,"touchcancel",ir),vn(Ee,"touchstart",ir),Nc(vn,De,"pointerdown,touchstart,mousedown",O0),Nc(vn,De,"pointerup,touchend,mouseup",B0),gd=Ht.utils.checkPrefix("transform"),Xc.push(gd),Po=Nn(),Yc=Ht.delayedCall(.2,Fs).pause(),Io=[De,"visibilitychange",function(){var c=fe.innerWidth,u=fe.innerHeight;De.hidden?(L0=c,U0=u):(L0!==c||U0!==u)&&Ya()},De,"DOMContentLoaded",Fs,fe,"load",Fs,fe,"resize",Ya],Uc(vn),he.forEach(function(c){return c.enable(0,1)}),l=0;l<ue.length;l+=3)Fc(xn,ue[l],ue[l+1]),Fc(xn,ue[l],ue[l+2])}},r.config=function(n){"limitCallbacks"in n&&(ud=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Dc)||(Dc=i)&&setInterval(V0,i),"ignoreMobileResize"in n&&(_d=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Uc(xn)||Uc(vn,n.autoRefreshEvents||"none"),K0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=$n(n),o=ue.indexOf(s),a=ks(s);~o&&ue.splice(o,a?6:2),i&&(a?Hi.unshift(fe,i,Ee,i,xi,i):Hi.unshift(s,i))},r.clearMatchMedia=function(n){he.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(_i(n)?$n(n):n).getBoundingClientRect(),a=o[s?Os:Bs]*i||0;return s?o.right-a>0&&o.left+a<fe.innerWidth:o.bottom-a>0&&o.top+a<fe.innerHeight},r.positionInViewport=function(n,i,s){_i(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[s?Os:Bs],l=i==null?a/2:i in $c?$c[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/fe.innerWidth:(o.top+l)/fe.innerHeight},r.killAll=function(n){if(he.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Vs.killAll||[];Vs={},i.forEach(function(s){return s()})}},r}();re.version="3.13.0";re.saveStyles=function(r){return r?tl(r).forEach(function(t){if(t&&t.style){var e=gi.indexOf(t);e>=0&&gi.splice(e,5),gi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ht.core.getCache(t),xd())}}):gi};re.revert=function(r,t){return Pd(!r,t)};re.create=function(r,t){return new re(r,t)};re.refresh=function(r){return r?Ya(!0):(Po||re.register())&&Fs(!0)};re.update=function(r){return++ue.cache&&Er(r===!0?2:0)};re.clearScrollMemory=cg;re.maxScroll=function(r,t){return rr(r,t?Ln:rn)};re.getScrollFunc=function(r,t){return Sr($n(r),t?Ln:rn)};re.getById=function(r){return yd[r]};re.getAll=function(){return he.filter(function(r){return r.vars.id!=="ScrollSmoother"})};re.isScrolling=function(){return!!Ii};re.snapDirectional=Rd;re.addEventListener=function(r,t){var e=Vs[r]||(Vs[r]=[]);~e.indexOf(t)||e.push(t)};re.removeEventListener=function(r,t){var e=Vs[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};re.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var h=[],f=[],d=Ht.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Fn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Fn(s)&&(s=s(),vn(re,"refresh",function(){return s=t.batchMax()})),tl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(re.create(c))}),e};var Y0=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},md=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ke.isTouch?" pinch-zoom":""):"none",t===xi&&r(Ee,e)},Vc={auto:1,scroll:1},N1=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ht.core.getCache(s),a=Nn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ee&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Vc[(l=Pi(s)).overflowY]||Vc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ks(s)&&(Vc[(l=Pi(s)).overflowY]||Vc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},fg=function(t,e,n,i){return Ke.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&N1,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&vn(De,Ke.eventTypes[0],J0,!1,!0)},onDisable:function(){return xn(De,Ke.eventTypes[0],J0,!0)}})},F1=/(input|label|select|textarea)/i,Z0,J0=function(t){var e=F1.test(t.target.tagName);(e||Z0)&&(t._gsapAllow=!0,Z0=e)},O1=function(t){Ns(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=$n(t.target)||xi,u=Ht.core.globals().ScrollSmoother,h=u&&u.get(),f=es&&(t.content&&$n(t.content)||h&&t.content!==!1&&!h.smooth()&&h.content()),d=Sr(c,rn),g=Sr(c,Ln),_=1,p=(Ke.isTouch&&fe.visualViewport?fe.visualViewport.scale*fe.visualViewport.width:fe.outerWidth)/fe.innerWidth,m=0,b=Fn(i)?function(){return i(a)}:function(){return i||2.8},v,x,E=fg(c,t.type,!0,s),T=function(){return x=!1},S=ir,P=ir,M=function(){l=rr(c,rn),P=Za(es?1:0,l),n&&(S=Za(0,rr(c,Ln))),v=zs},y=function(){f._gsap.y=Xa(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},N=function(){if(x){requestAnimationFrame(T);var R=Xa(a.deltaY/2),k=P(d.v-R);if(f&&k!==d.v+d.offset){d.offset=k-d.v;var D=Xa((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",f._gsap.y=D+"px",d.cacheID=ue.cache,Er()}return!0}d.offset&&y(),x=!0},F,V,q,z,Y=function(){M(),F.isActive()&&F.vars.scrollY>l&&(d()>l?F.progress(1)&&d(l):F.resetTo("scrollY",l))};return f&&Ht.set(f,{y:"+=0"}),t.ignoreCheck=function(C){return es&&C.type==="touchmove"&&N(C)||_>1.05&&C.type!=="touchstart"||a.isGesturing||C.touches&&C.touches.length>1},t.onPress=function(){x=!1;var C=_;_=Xa((fe.visualViewport&&fe.visualViewport.scale||1)/p),F.pause(),C!==_&&md(c,_>1.01?!0:n?!1:"x"),V=g(),q=d(),M(),v=zs},t.onRelease=t.onGestureStart=function(C,R){if(d.offset&&y(),!R)z.restart(!0);else{ue.cache++;var k=b(),D,$;n&&(D=g(),$=D+k*.05*-C.velocityX/.227,k*=Y0(g,D,$,rr(c,Ln)),F.vars.scrollX=S($)),D=d(),$=D+k*.05*-C.velocityY/.227,k*=Y0(d,D,$,rr(c,rn)),F.vars.scrollY=P($),F.invalidate().duration(k).play(.01),(es&&F.vars.scrollY>=l||D>=l-1)&&Ht.to({},{onUpdate:Y,duration:k})}o&&o(C)},t.onWheel=function(){F._ts&&F.pause(),Nn()-m>1e3&&(v=0,m=Nn())},t.onChange=function(C,R,k,D,$){if(zs!==v&&M(),R&&n&&g(S(D[2]===R?V+(C.startX-C.x):g()+R-D[1])),k){d.offset&&y();var ct=$[2]===k,ht=ct?q+C.startY-C.y:d()+k-$[1],O=P(ht);ct&&ht!==O&&(q+=O-ht),d(O)}(k||R)&&Er()},t.onEnable=function(){md(c,n?!1:"x"),re.addEventListener("refresh",Y),vn(fe,"resize",Y),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),E.enable()},t.onDisable=function(){md(c,!0),xn(fe,"resize",Y),re.removeEventListener("refresh",Y),E.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ke(t),a.iOS=es,es&&!d()&&d(1),es&&Ht.ticker.add(ir),z=a._dc,F=Ht.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:hg(d,d(),function(){return F.pause()})},onUpdate:Er,onComplete:z.vars.onComplete}),a};re.sort=function(r){if(Fn(r))return he.sort(r);var t=fe.pageYOffset||0;return re.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+fe.innerHeight}),he.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};re.observe=function(r){return new Ke(r)};re.normalizeScroll=function(r){if(typeof r>"u")return Kn;if(r===!0&&Kn)return Kn.enable();if(r===!1){Kn&&Kn.kill(),Kn=r;return}var t=r instanceof Ke?r:O1(r);return Kn&&Kn.target===t.target&&Kn.kill(),ks(t.target)&&(Kn=t),t};re.core={_getVelocityProp:Ic,_inputObserver:fg,_scrollers:ue,_proxies:Hi,bridge:{ss:function(){Ii||Gs("scrollStart"),Ii=Nn()},ref:function(){return Un}}};eg()&&Ht.registerPlugin(re);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qu="174";var Bg=0,pp=1,zg=2;var mp=1,ju=2,hr=3,Fr=0,ei=1,ui=2,kr=0,Js=1,kl=2,gp=3,_p=4,kg=5,cs=100,Vg=101,Gg=102,Hg=103,Wg=104,Xg=200,qg=201,Yg=202,Zg=203,Su=204,Tu=205,Jg=206,$g=207,Kg=208,Qg=209,jg=210,t_=211,e_=212,n_=213,i_=214,th=0,eh=1,nh=2,$s=3,ih=4,rh=5,sh=6,oh=7,xp=0,r_=1,s_=2,Vr=0,o_=1,a_=2,l_=3,c_=4,u_=5,h_=6,f_=7;var vp=300,io=301,ro=302,ua=303,ah=304,Vl=306,us=1e3,ls=1001,wu=1002,ci=1003,d_=1004;var Gl=1005;var zn=1006,lh=1007;var ms=1008,Hl=1008,fr=1009,yp=1010,Mp=1011,ha=1012,ch=1013,gs=1014,dr=1015,fa=1016,uh=1017,hh=1018,so=1020,bp=35902,Sp=1021,Tp=1022,Oi=1023,wp=1024,Ep=1025,Zs=1026,Ks=1027,Ap=1028,fh=1029,da=1030,dh=1031;var ph=1033,Wl=33776,Xl=33777,ql=33778,Yl=33779,mh=35840,gh=35841,_h=35842,xh=35843,vh=36196,yh=37492,Mh=37496,bh=37808,Sh=37809,Th=37810,wh=37811,Eh=37812,Ah=37813,Ch=37814,Rh=37815,Ph=37816,Ih=37817,Dh=37818,Lh=37819,Uh=37820,Nh=37821,Zl=36492,Fh=36494,Oh=36495,Cp=36283,Bh=36284,zh=36285,kh=36286;var hl=2300,Eu=2301,bu=2302,rp=2400,sp=2401,op=2402;var p_=3200,m_=3201;var Rp=0,g_=1,Gr="",An="srgb",Qs="srgb-linear",fl="linear",Ae="srgb";var Ys=7680;var ap=519,__=512,x_=513,v_=514,Pp=515,y_=516,M_=517,b_=518,S_=519,Au=35044;var Ip="300 es",ar=2e3,dl=2001;var Or=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Id=Math.PI/180,Cu=180/Math.PI;function Lr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function pe(r,t,e){return Math.max(t,Math.min(e,r))}function B1(r,t){return(r%t+t)%t}function Dd(r,t,e){return(1-e)*r+e*t}function or(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Et=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],b=i[1],v=i[4],x=i[7],E=i[2],T=i[5],S=i[8];return s[0]=o*_+a*b+l*E,s[3]=o*p+a*v+l*T,s[6]=o*m+a*x+l*S,s[1]=c*_+u*b+h*E,s[4]=c*p+u*v+h*T,s[7]=c*m+u*x+h*S,s[2]=f*_+d*b+g*E,s[5]=f*p+d*v+g*T,s[8]=f*m+d*x+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=e*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ld.makeScale(t,e)),this}rotate(t){return this.premultiply(Ld.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ld.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ld=new se;function Dp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function pl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function T_(){let r=pl("canvas");return r.style.display="block",r}var dg={};function _s(r){r in dg||(dg[r]=!0,console.warn(r))}function w_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function E_(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function A_(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pg=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mg=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){let r={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ae&&(i.r=Ur(i.r),i.g=Ur(i.g),i.b=Ur(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(i.r=Qo(i.r),i.g=Qo(i.g),i.b=Qo(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gr?fl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Qs]:{primaries:t,whitePoint:n,transfer:fl,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),r}var Me=z1();function Ur(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var No,Ru=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{No===void 0&&(No=pl("canvas")),No.width=t.width,No.height=t.height;let n=No.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=No}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ur(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ur(e[n]/255)*255):e[n]=Ur(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k1=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ud(i[o].image)):s.push(Ud(i[o]))}else s=Ud(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ud(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ru.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var V1=0,Cn=class r extends Or{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ls,i=ls,s=zn,o=ms,a=Oi,l=fr,c=r.DEFAULT_ANISOTROPY,u=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Lr(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case wu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case wu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=vp;Cn.DEFAULT_ANISOTROPY=1;var Xe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(d+1)/2,E=(m+1)/2,T=(u+f)/4,S=(h+_)/4,P=(g+p)/4;return v>x&&v>E?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=S/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=P/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=S/s,i=P/s),this.set(n,i,s,e),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pu=class extends Or{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new jo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ml=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ci,this.minFilter=ci,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Iu=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ci,this.minFilter=ci,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*_,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),T=Math.atan2(E,m*b);p=Math.sin(p*T)/E,a=Math.sin(a*T)/E}let x=a*b;if(l=l*p+f*x,c=c*p+d*x,u=u*p+g*x,h=h*p+_*x,p===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nd.copy(this).projectOnVector(t),this.sub(Nd)}reflect(t){return this.sub(Nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nd=new G,gg=new Yi,hs=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(s,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qc.copy(n.boundingBox)),Qc.applyMatrix4(t.matrixWorld),this.union(Qc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nl),jc.subVectors(this.max,nl),Fo.subVectors(t.a,nl),Oo.subVectors(t.b,nl),Bo.subVectors(t.c,nl),ns.subVectors(Oo,Fo),is.subVectors(Bo,Oo),Hs.subVectors(Fo,Bo);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Hs.z,Hs.y,ns.z,0,-ns.x,is.z,0,-is.x,Hs.z,0,-Hs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Hs.y,Hs.x,0];return!Fd(e,Fo,Oo,Bo,jc)||(e=[1,0,0,0,1,0,0,0,1],!Fd(e,Fo,Oo,Bo,jc))?!1:(tu.crossVectors(ns,is),e=[tu.x,tu.y,tu.z],Fd(e,Fo,Oo,Bo,jc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ar=[new G,new G,new G,new G,new G,new G,new G,new G],Wi=new G,Qc=new hs,Fo=new G,Oo=new G,Bo=new G,ns=new G,is=new G,Hs=new G,nl=new G,jc=new G,tu=new G,Ws=new G;function Fd(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ws.fromArray(r,s);let a=i.x*Math.abs(Ws.x)+i.y*Math.abs(Ws.y)+i.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var G1=new hs,il=new G,Od=new G,ta=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):G1.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;il.subVectors(t,this.center);let e=il.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(il,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Od.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(il.copy(t.center).add(Od)),this.expandByPoint(il.copy(t.center).sub(Od))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cr=new G,Bd=new G,eu=new G,rs=new G,zd=new G,nu=new G,kd=new G,Du=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cr.copy(this.origin).addScaledVector(this.direction,e),Cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bd.copy(t).add(e).multiplyScalar(.5),eu.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Bd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(eu),a=rs.dot(this.direction),l=-rs.dot(eu),c=rs.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Bd).addScaledVector(eu,f),d}intersectSphere(t,e){Cr.subVectors(t.center,this.origin);let n=Cr.dot(this.direction),i=Cr.dot(Cr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cr)!==null}intersectTriangle(t,e,n,i,s){zd.subVectors(e,t),nu.subVectors(n,t),kd.crossVectors(zd,nu);let o=this.direction.dot(kd),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);let l=a*this.direction.dot(nu.crossVectors(rs,nu));if(l<0)return null;let c=a*this.direction.dot(zd.cross(rs));if(c<0||l+c>o)return null;let u=-a*rs.dot(kd);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class r{constructor(t,e,n,i,s,o,a,l,c,u,h,f,d,g,_,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,f,d,g,_,p)}set(t,e,n,i,s,o,a,l,c,u,h,f,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/zo.setFromMatrixColumn(t,0).length(),s=1/zo.setFromMatrixColumn(t,1).length(),o=1/zo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H1,t,W1)}lookAt(t,e,n){let i=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ss.crossVectors(n,vi),ss.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ss.crossVectors(n,vi)),ss.normalize(),iu.crossVectors(vi,ss),i[0]=ss.x,i[4]=iu.x,i[8]=vi.x,i[1]=ss.y,i[5]=iu.y,i[9]=vi.y,i[2]=ss.z,i[6]=iu.z,i[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],b=n[3],v=n[7],x=n[11],E=n[15],T=i[0],S=i[4],P=i[8],M=i[12],y=i[1],N=i[5],F=i[9],V=i[13],q=i[2],z=i[6],Y=i[10],C=i[14],R=i[3],k=i[7],D=i[11],$=i[15];return s[0]=o*T+a*y+l*q+c*R,s[4]=o*S+a*N+l*z+c*k,s[8]=o*P+a*F+l*Y+c*D,s[12]=o*M+a*V+l*C+c*$,s[1]=u*T+h*y+f*q+d*R,s[5]=u*S+h*N+f*z+d*k,s[9]=u*P+h*F+f*Y+d*D,s[13]=u*M+h*V+f*C+d*$,s[2]=g*T+_*y+p*q+m*R,s[6]=g*S+_*N+p*z+m*k,s[10]=g*P+_*F+p*Y+m*D,s[14]=g*M+_*V+p*C+m*$,s[3]=b*T+v*y+x*q+E*R,s[7]=b*S+v*N+x*z+E*k,s[11]=b*P+v*F+x*Y+E*D,s[15]=b*M+v*V+x*C+E*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*l*h-i*c*h-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*u-s*l*u)+p*(+e*c*h-e*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-i*a*u-e*l*h+e*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],b=h*p*c-_*f*c+_*l*d-a*p*d-h*l*m+a*f*m,v=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,x=u*_*c-g*h*c+g*a*d-o*_*d-u*a*m+o*h*m,E=g*h*l-u*_*l-g*a*f+o*_*f+u*a*p-o*h*p,T=e*b+n*v+i*x+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=b*S,t[1]=(_*f*s-h*p*s-_*i*d+n*p*d+h*i*m-n*f*m)*S,t[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*S,t[3]=(h*l*s-a*f*s-h*i*c+n*f*c+a*i*d-n*l*d)*S,t[4]=v*S,t[5]=(u*p*s-g*f*s+g*i*d-e*p*d-u*i*m+e*f*m)*S,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*S,t[7]=(o*f*s-u*l*s+u*i*c-e*f*c-o*i*d+e*l*d)*S,t[8]=x*S,t[9]=(g*h*s-u*_*s-g*n*d+e*_*d+u*n*m-e*h*m)*S,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*m+e*a*m)*S,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*d-e*a*d)*S,t[12]=E*S,t[13]=(u*_*i-g*h*i+g*n*f-e*_*f-u*n*p+e*h*p)*S,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*S,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,_=o*u,p=o*h,m=a*h,b=l*c,v=l*u,x=l*h,E=n.x,T=n.y,S=n.z;return i[0]=(1-(_+m))*E,i[1]=(d+x)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(d-x)*T,i[5]=(1-(f+m))*T,i[6]=(p+b)*T,i[7]=0,i[8]=(g+v)*S,i[9]=(p-b)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=zo.set(i[0],i[1],i[2]).length(),o=zo.set(i[4],i[5],i[6]).length(),a=zo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Xi.copy(this);let c=1/s,u=1/o,h=1/a;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,e.setFromRotationMatrix(Xi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ar){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===ar)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===dl)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ar){let l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-s),f=(e+t)*c,d=(n+i)*u,g,_;if(a===ar)g=(o+s)*h,_=-2*h;else if(a===dl)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zo=new G,Xi=new Oe,H1=new G(0,0,0),W1=new G(1,1,1),ss=new G,iu=new G,vi=new G,_g=new Oe,xg=new Yi,Zi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _g.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_g,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xg.setFromEuler(this),this.setFromQuaternion(xg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X1=0,vg=new G,ko=new Yi,Rr=new Oe,ru=new G,rl=new G,q1=new G,Y1=new Yi,yg=new G(1,0,0),Mg=new G(0,1,0),bg=new G(0,0,1),Sg={type:"added"},Z1={type:"removed"},Vo={type:"childadded",child:null},Vd={type:"childremoved",child:null},Rn=class r extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new G,e=new Zi,n=new Yi,i=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new se}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.multiply(ko),this}rotateOnWorldAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.premultiply(ko),this}rotateX(t){return this.rotateOnAxis(yg,t)}rotateY(t){return this.rotateOnAxis(Mg,t)}rotateZ(t){return this.rotateOnAxis(bg,t)}translateOnAxis(t,e){return vg.copy(t).applyQuaternion(this.quaternion),this.position.add(vg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yg,t)}translateY(t){return this.translateOnAxis(Mg,t)}translateZ(t){return this.translateOnAxis(bg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ru.copy(t):ru.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(rl,ru,this.up):Rr.lookAt(ru,rl,this.up),this.quaternion.setFromRotationMatrix(Rr),i&&(Rr.extractRotation(i.matrixWorld),ko.setFromRotationMatrix(Rr),this.quaternion.premultiply(ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sg),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z1),Vd.child=t,this.dispatchEvent(Vd),Vd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sg),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,t,q1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,Y1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Rn.DEFAULT_UP=new G(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new G,Pr=new G,Gd=new G,Ir=new G,Go=new G,Ho=new G,Tg=new G,Hd=new G,Wd=new G,Xd=new G,qd=new Xe,Yd=new Xe,Zd=new Xe,Dr=class r{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qi.subVectors(t,e),i.cross(qi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){qi.subVectors(i,e),Pr.subVectors(n,e),Gd.subVectors(t,e);let o=qi.dot(qi),a=qi.dot(Pr),l=qi.dot(Gd),c=Pr.dot(Pr),u=Pr.dot(Gd),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ir.x),l.addScaledVector(o,Ir.y),l.addScaledVector(a,Ir.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return qd.setScalar(0),Yd.setScalar(0),Zd.setScalar(0),qd.fromBufferAttribute(t,e),Yd.fromBufferAttribute(t,n),Zd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(qd,s.x),o.addScaledVector(Yd,s.y),o.addScaledVector(Zd,s.z),o}static isFrontFacing(t,e,n,i){return qi.subVectors(n,e),Pr.subVectors(t,e),qi.cross(Pr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),qi.cross(Pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Go.subVectors(i,n),Ho.subVectors(s,n),Hd.subVectors(t,n);let l=Go.dot(Hd),c=Ho.dot(Hd);if(l<=0&&c<=0)return e.copy(n);Wd.subVectors(t,i);let u=Go.dot(Wd),h=Ho.dot(Wd);if(u>=0&&h<=u)return e.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Go,o);Xd.subVectors(t,s);let d=Go.dot(Xd),g=Ho.dot(Xd);if(g>=0&&d<=g)return e.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ho,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Tg.subVectors(s,i),a=(h-u)/(h-u+(d-g)),e.copy(i).addScaledVector(Tg,a);let m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Go,o).addScaledVector(Ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},C_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},su={h:0,s:0,l:0};function Jd(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=B1(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Jd(o,s,t+1/3),this.g=Jd(o,s,t),this.b=Jd(o,s,t-1/3)}return Me.toWorkingColorSpace(this,i),this}setStyle(t,e=An){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=C_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Me.fromWorkingColorSpace(Bn.copy(this),t),Math.round(pe(Bn.r*255,0,255))*65536+Math.round(pe(Bn.g*255,0,255))*256+Math.round(pe(Bn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(Bn.copy(this),e);let n=Bn.r,i=Bn.g,s=Bn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=An){Me.fromWorkingColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,i=Bn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(su);let n=Dd(os.h,su.h,e),i=Dd(os.s,su.s,e),s=Dd(os.l,su.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new me;me.NAMES=C_;var J1=0,lr=class extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Js,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=Tu,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Fr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Su&&(n.blendSrc=this.blendSrc),this.blendDst!==Tu&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ap&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cr=class extends lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new G,ou=new Et,$1=0,fn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=dr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ou.fromBufferAttribute(this,e),ou.applyMatrix3(t),this.setXY(e,ou.x,ou.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Au&&(t.usage=this.usage),t}};var _l=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xl=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},K1=0,Di=new Oe,$d=new Rn,Wo=new G,yi=new hs,sl=new hs,yn=new G,an=class r extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?xl:_l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new se().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return $d.lookAt(t),$d.updateMatrix(),this.applyMatrix4($d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];sl.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(yi.min,sl.min),yi.expandByPoint(yn),yn.addVectors(yi.max,sl.max),yi.expandByPoint(yn)):(yi.expandByPoint(sl.min),yi.expandByPoint(sl.max))}yi.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)yn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(yn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(Wo.fromBufferAttribute(t,c),yn.add(Wo)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new G,l[P]=new G;let c=new G,u=new G,h=new G,f=new Et,d=new Et,g=new Et,_=new G,p=new G;function m(P,M,y){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(N),a[P].add(_),a[M].add(_),a[y].add(_),l[P].add(p),l[M].add(p),l[y].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,M=b.length;P<M;++P){let y=b[P],N=y.start,F=y.count;for(let V=N,q=N+F;V<q;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new G,x=new G,E=new G,T=new G;function S(P){E.fromBufferAttribute(i,P),T.copy(E);let M=a[P];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(T,M);let N=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,N)}for(let P=0,M=b.length;P<M;++P){let y=b[P],N=y.start,F=y.count;for(let V=N,q=N+F;V<q;V+=3)S(t.getX(V+0)),S(t.getX(V+1)),S(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new fn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wg=new Oe,Xs=new Du,au=new ta,Eg=new G,lu=new G,cu=new G,uu=new G,Kd=new G,hu=new G,Ag=new G,fu=new G,Qe=class extends Rn{constructor(t=new an,e=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){hu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Kd.fromBufferAttribute(h,t),o?hu.addScaledVector(Kd,u):hu.addScaledVector(Kd.sub(e),u))}e.add(hu)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(s),Xs.copy(t.ray).recast(t.near),!(au.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(au,Eg)===null||Xs.origin.distanceToSquared(Eg)>(t.far-t.near)**2))&&(wg.copy(s).invert(),Xs.copy(t.ray).applyMatrix4(wg),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=b,E=v;x<E;x+=3){let T=a.getX(x),S=a.getX(x+1),P=a.getX(x+2);i=du(this,m,t,n,c,u,h,T,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let b=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=du(this,o,t,n,c,u,h,b,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=b,E=v;x<E;x+=3){let T=x,S=x+1,P=x+2;i=du(this,m,t,n,c,u,h,T,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let b=p,v=p+1,x=p+2;i=du(this,o,t,n,c,u,h,b,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Q1(r,t,e,n,i,s,o,a){let l;if(t.side===ei?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Fr,a),l===null)return null;fu.copy(a),fu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(fu);return c<e.near||c>e.far?null:{distance:c,point:fu.clone(),object:r}}function du(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,lu),r.getVertexPosition(l,cu),r.getVertexPosition(c,uu);let u=Q1(r,t,e,n,lu,cu,uu,Ag);if(u){let h=new G;Dr.getBarycoord(Ag,lu,cu,uu,h),i&&(u.uv=Dr.getInterpolatedAttribute(i,a,l,c,h,new Et)),s&&(u.uv1=Dr.getInterpolatedAttribute(s,a,l,c,h,new Et)),o&&(u.normal=Dr.getInterpolatedAttribute(o,a,l,c,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};Dr.getNormal(lu,cu,uu,f.normal),u.face=f,u.barycoord=h}return u}var Ni=class r extends an{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(h,2));function g(_,p,m,b,v,x,E,T,S,P,M){let y=x/S,N=E/P,F=x/2,V=E/2,q=T/2,z=S+1,Y=P+1,C=0,R=0,k=new G;for(let D=0;D<Y;D++){let $=D*N-V;for(let ct=0;ct<z;ct++){let ht=ct*y-F;k[_]=ht*b,k[p]=$*v,k[m]=q,c.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[m]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(ct/S),h.push(1-D/P),C+=1}}for(let D=0;D<P;D++)for(let $=0;$<S;$++){let ct=f+$+z*D,ht=f+$+z*(D+1),O=f+($+1)+z*(D+1),tt=f+($+1)+z*D;l.push(ct,ht,tt),l.push(ht,O,tt),R+=6}a.addGroup(d,R,M),d+=R,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function oo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Vn(r){let t={};for(let e=0;e<r.length;e++){let n=oo(r[e]);for(let i in n)t[i]=n[i]}return t}function j1(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Lp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var R_={clone:oo,merge:Vn},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ar}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new G,Cg=new Et,Rg=new Et,hn=class extends vl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Id*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cu*2*Math.atan(Math.tan(Id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Cg,Rg),e.subVectors(Rg,Cg)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Id*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xo=-90,qo=1,Lu=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Xo,qo,t,e);i.layers=this.layers,this.add(i);let s=new hn(Xo,qo,t,e);s.layers=this.layers,this.add(s);let o=new hn(Xo,qo,t,e);o.layers=this.layers,this.add(o);let a=new hn(Xo,qo,t,e);a.layers=this.layers,this.add(a);let l=new hn(Xo,qo,t,e);l.layers=this.layers,this.add(l);let c=new hn(Xo,qo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ar)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yl=class extends Cn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:io,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uu=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new yl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ni(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:kr});s.uniforms.tEquirect.value=e;let o=new Qe(i,s),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=zn),new Lu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Li=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var js=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new G,na=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=or(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=or(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=or(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=or(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ia=class extends lr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yo,ol=new G,Zo=new G,Jo=new G,$o=new Et,al=new Et,P_=new Oe,pu=new G,ll=new G,mu=new G,Pg=new Et,Qd=new Et,Ig=new Et,bl=class extends Rn{constructor(t=new ia){if(super(),this.isSprite=!0,this.type="Sprite",Yo===void 0){Yo=new an;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ml(e,5);Yo.setIndex([0,1,2,0,2,3]),Yo.setAttribute("position",new na(n,3,0,!1)),Yo.setAttribute("uv",new na(n,2,3,!1))}this.geometry=Yo,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zo.setFromMatrixScale(this.matrixWorld),P_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zo.multiplyScalar(-Jo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;gu(pu.set(-.5,-.5,0),Jo,o,Zo,i,s),gu(ll.set(.5,-.5,0),Jo,o,Zo,i,s),gu(mu.set(.5,.5,0),Jo,o,Zo,i,s),Pg.set(0,0),Qd.set(1,0),Ig.set(1,1);let a=t.ray.intersectTriangle(pu,ll,mu,!1,ol);if(a===null&&(gu(ll.set(-.5,.5,0),Jo,o,Zo,i,s),Qd.set(0,1),a=t.ray.intersectTriangle(pu,mu,ll,!1,ol),a===null))return;let l=t.ray.origin.distanceTo(ol);l<t.near||l>t.far||e.push({distance:l,point:ol.clone(),uv:Dr.getInterpolation(ol,pu,ll,mu,Pg,Qd,Ig,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function gu(r,t,e,n,i,s){$o.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(al.x=s*$o.x-i*$o.y,al.y=i*$o.x+s*$o.y):al.copy($o),r.copy(t),r.x+=al.x,r.y+=al.y,r.applyMatrix4(P_)}var Ji=class extends Cn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ci,u=ci,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jd=new G,iy=new G,ry=new se,sr=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=jd.subVectors(n,e).cross(iy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ry.getNormalMatrix(t),i=this.coplanarPoint(jd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new ta,_u=new G,ra=class{constructor(t=new sr,e=new sr,n=new sr,i=new sr,s=new sr,o=new sr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ar){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],d=i[8],g=i[9],_=i[10],p=i[11],m=i[12],b=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,p-d,x-m).normalize(),n[1].setComponents(l+s,f+c,p+d,x+m).normalize(),n[2].setComponents(l+o,f+u,p+g,x+b).normalize(),n[3].setComponents(l-o,f-u,p-g,x-b).normalize(),n[4].setComponents(l-a,f-h,p-_,x-v).normalize(),e===ar)n[5].setComponents(l+a,f+h,p+_,x+v).normalize();else if(e===dl)n[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_u.x=i.normal.x>0?t.max.x:t.min.x,_u.y=i.normal.y>0?t.max.y:t.min.y,_u.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_u)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sa=class extends Cn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sl=class extends Cn{constructor(t,e,n,i,s,o,a,l,c,u=Zs){if(u!==Zs&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zs&&(n=gs),n===void 0&&u===Ks&&(n=so),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new Et:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],s=[],o=[],a=new G,l=new Oe;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pe(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(pe(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oa=class extends Mi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nu=class extends oa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Up(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var xu=new G,tp=new Up,ep=new Up,np=new Up,aa=class extends Mi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(xu.subVectors(i[0],i[1]).add(i[0]),c=xu);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(xu.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),tp.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),ep.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),np.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(tp.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ep.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),np.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(tp.calc(l),ep.calc(l),np.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dg(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function sy(r,t){let e=1-r;return e*e*t}function oy(r,t){return 2*(1-r)*r*t}function ay(r,t){return r*r*t}function cl(r,t,e,n){return sy(r,t)+oy(r,e)+ay(r,n)}function ly(r,t){let e=1-r;return e*e*e*t}function cy(r,t){let e=1-r;return 3*e*e*r*t}function uy(r,t){return 3*(1-r)*r*r*t}function hy(r,t){return r*r*r*t}function ul(r,t,e,n,i){return ly(r,t)+cy(r,e)+uy(r,n)+hy(r,i)}var Tl=class extends Mi{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ul(t,i.x,s.x,o.x,a.x),ul(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fu=class extends Mi{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ul(t,i.x,s.x,o.x,a.x),ul(t,i.y,s.y,o.y,a.y),ul(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Mi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ou=class extends Mi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Mi{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(cl(t,i.x,s.x,o.x),cl(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Mi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(cl(t,i.x,s.x,o.x),cl(t,i.y,s.y,o.y),cl(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Dg(a,l.x,c.x,u.x,h.x),Dg(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},Bu=Object.freeze({__proto__:null,ArcCurve:Nu,CatmullRomCurve3:aa,CubicBezierCurve:Tl,CubicBezierCurve3:Fu,EllipseCurve:oa,LineCurve:wl,LineCurve3:Ou,QuadraticBezierCurve:El,QuadraticBezierCurve3:Al,SplineCurve:Cl}),zu=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Bu[i.type]().fromJSON(i))}return this}},to=class extends zu{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wl(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new El(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Tl(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new oa(t,e,n,i,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Br=class r extends an{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,_=[],p=n/2,m=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function b(){let x=new G,E=new G,T=0,S=(e-t)/n;for(let P=0;P<=s;P++){let M=[],y=P/s,N=y*(e-t)+t;for(let F=0;F<=i;F++){let V=F/i,q=V*l+a,z=Math.sin(q),Y=Math.cos(q);E.x=N*z,E.y=-y*n+p,E.z=N*Y,h.push(E.x,E.y,E.z),x.set(z,S,Y).normalize(),f.push(x.x,x.y,x.z),d.push(V,1-y),M.push(g++)}_.push(M)}for(let P=0;P<i;P++)for(let M=0;M<s;M++){let y=_[M][P],N=_[M+1][P],F=_[M+1][P+1],V=_[M][P+1];(t>0||M!==0)&&(u.push(y,N,V),T+=3),(e>0||M!==s-1)&&(u.push(N,F,V),T+=3)}c.addGroup(m,T,0),m+=T}function v(x){let E=g,T=new Et,S=new G,P=0,M=x===!0?t:e,y=x===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;let N=g;for(let F=0;F<=i;F++){let q=F/i*l+a,z=Math.cos(q),Y=Math.sin(q);S.x=M*Y,S.y=p*y,S.z=M*z,h.push(S.x,S.y,S.z),f.push(0,y,0),T.x=z*.5+.5,T.y=Y*.5*y+.5,d.push(T.x,T.y),g++}for(let F=0;F<i;F++){let V=E+F,q=N+F;x===!0?u.push(q,q+1,V):u.push(q+1,q,V),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ur=class extends to{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new to().fromJSON(i))}return this}},lp=class{static triangulate(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,o=I_(t,0,s,n,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,u,h,f,d,g;if(i&&(o=gy(t,e,o,n)),t.length>80*n){l=u=t[0],c=h=t[1];for(let _=n;_<s;_+=n)f=t[_],d=t[_+1],f<l&&(l=f),d<c&&(c=d),f>u&&(u=f),d>h&&(h=d);g=Math.max(u-l,h-c),g=g!==0?32767/g:0}return Rl(o,a,n,l,c,g,0),a}};function I_(r,t,e,n,i){let s,o;if(i===Ay(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Lg(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Lg(s,r[s],r[s+1],o);return o&&Vh(o,o.next)&&(Il(o),o=o.next),o}function eo(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Vh(e,e.next)||We(e.prev,e,e.next)===0)){if(Il(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rl(r,t,e,n,i,s,o){if(!r)return;!o&&s&&My(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?dy(r,n,i,s):fy(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Il(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=py(eo(r),t,e),Rl(r,t,e,n,i,s,2)):o===2&&my(r,t,e,n,i,s):Rl(eo(r),t,e,n,i,s,1);break}}}function fy(r){let t=r.prev,e=r,n=r.next;if(We(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ko(i,a,s,l,o,c,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dy(r,t,e,n){let i=r.prev,s=r,o=r.next;if(We(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,_=a>l?a>c?a:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,m=cp(d,g,t,e,n),b=cp(_,p,t,e,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ko(a,u,l,h,c,f,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ko(a,u,l,h,c,f,x.x,x.y)&&We(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ko(a,u,l,h,c,f,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ko(a,u,l,h,c,f,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function py(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Vh(i,s)&&D_(i,n,n.next,s)&&Pl(i,s)&&Pl(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Il(n),Il(n.next),n=r=s),n=n.next}while(n!==r);return eo(n)}function my(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ty(o,a)){let l=L_(o,a);o=eo(o,o.next),l=eo(l,l.next),Rl(o,t,e,n,i,s,0),Rl(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function gy(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=I_(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Sy(c));for(i.sort(_y),s=0;s<i.length;s++)e=xy(i[s],e);return e}function _y(r,t){return r.x-t.x}function xy(r,t){let e=vy(r,t);if(!e)return t;let n=L_(e,r);return eo(n,n.next),eo(e,e.next)}function vy(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Ko(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),Pl(e,r)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&yy(i,e)))&&(i=e,u=h)),e=e.next;while(e!==a);return i}function yy(r,t){return We(r.prev,r,t.prev)<0&&We(t.next,r,r.next)<0}function My(r,t,e,n){let i=r;do i.z===0&&(i.z=cp(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,by(i)}function by(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function cp(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Sy(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ko(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ty(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!wy(r,t)&&(Pl(r,t)&&Pl(t,r)&&Ey(r,t)&&(We(r.prev,r,t.prev)||We(r,t.prev,t))||Vh(r,t)&&We(r.prev,r,r.next)>0&&We(t.prev,t,t.next)>0)}function We(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Vh(r,t){return r.x===t.x&&r.y===t.y}function D_(r,t,e,n){let i=yu(We(r,t,e)),s=yu(We(r,t,n)),o=yu(We(e,n,r)),a=yu(We(e,n,t));return!!(i!==s&&o!==a||i===0&&vu(r,e,t)||s===0&&vu(r,n,t)||o===0&&vu(e,r,n)||a===0&&vu(e,t,n))}function vu(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function yu(r){return r>0?1:r<0?-1:0}function wy(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&D_(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Pl(r,t){return We(r.prev,r,r.next)<0?We(r,t,r.next)>=0&&We(r,r.prev,t)>=0:We(r,t,r.prev)<0||We(r,r.next,t)<0}function Ey(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function L_(r,t){let e=new up(r.i,r.x,r.y),n=new up(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Lg(r,t,e,n){let i=new up(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Il(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function up(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ay(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Nr=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Ug(t),Ng(n,t);let o=t.length;e.forEach(Ug);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ng(n,e[l]);let a=lp.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Ug(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ng(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Dl=class r extends an{constructor(t=new ur([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Cy,v,x=!1,E,T,S,P;m&&(v=m.getSpacedPoints(u),x=!0,f=!1,E=m.computeFrenetFrames(u,!1),T=new G,S=new G,P=new G),f||(p=0,d=0,g=0,_=0);let M=a.extractPoints(c),y=M.shape,N=M.holes;if(!Nr.isClockWise(y)){y=y.reverse();for(let at=0,nt=N.length;at<nt;at++){let L=N[at];Nr.isClockWise(L)&&(N[at]=L.reverse())}}let V=Nr.triangulateShape(y,N),q=y;for(let at=0,nt=N.length;at<nt;at++){let L=N[at];y=y.concat(L)}function z(at,nt,L){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(nt,L)}let Y=y.length,C=V.length;function R(at,nt,L){let St,ut,B,yt=at.x-nt.x,Gt=at.y-nt.y,At=L.x-at.x,I=L.y-at.y,w=yt*yt+Gt*Gt,J=yt*I-Gt*At;if(Math.abs(J)>Number.EPSILON){let ot=Math.sqrt(w),lt=Math.sqrt(At*At+I*I),st=nt.x-Gt/ot,Tt=nt.y+yt/ot,wt=L.x-I/lt,Pt=L.y+At/lt,ee=((wt-st)*I-(Pt-Tt)*At)/(yt*I-Gt*At);St=st+yt*ee-at.x,ut=Tt+Gt*ee-at.y;let Mt=St*St+ut*ut;if(Mt<=2)return new Et(St,ut);B=Math.sqrt(Mt/2)}else{let ot=!1;yt>Number.EPSILON?At>Number.EPSILON&&(ot=!0):yt<-Number.EPSILON?At<-Number.EPSILON&&(ot=!0):Math.sign(Gt)===Math.sign(I)&&(ot=!0),ot?(St=-Gt,ut=yt,B=Math.sqrt(w)):(St=yt,ut=Gt,B=Math.sqrt(w/2))}return new Et(St/B,ut/B)}let k=[];for(let at=0,nt=q.length,L=nt-1,St=at+1;at<nt;at++,L++,St++)L===nt&&(L=0),St===nt&&(St=0),k[at]=R(q[at],q[L],q[St]);let D=[],$,ct=k.concat();for(let at=0,nt=N.length;at<nt;at++){let L=N[at];$=[];for(let St=0,ut=L.length,B=ut-1,yt=St+1;St<ut;St++,B++,yt++)B===ut&&(B=0),yt===ut&&(yt=0),$[St]=R(L[St],L[B],L[yt]);D.push($),ct=ct.concat($)}for(let at=0;at<p;at++){let nt=at/p,L=d*Math.cos(nt*Math.PI/2),St=g*Math.sin(nt*Math.PI/2)+_;for(let ut=0,B=q.length;ut<B;ut++){let yt=z(q[ut],k[ut],St);K(yt.x,yt.y,-L)}for(let ut=0,B=N.length;ut<B;ut++){let yt=N[ut];$=D[ut];for(let Gt=0,At=yt.length;Gt<At;Gt++){let I=z(yt[Gt],$[Gt],St);K(I.x,I.y,-L)}}}let ht=g+_;for(let at=0;at<Y;at++){let nt=f?z(y[at],ct[at],ht):y[at];x?(S.copy(E.normals[0]).multiplyScalar(nt.x),T.copy(E.binormals[0]).multiplyScalar(nt.y),P.copy(v[0]).add(S).add(T),K(P.x,P.y,P.z)):K(nt.x,nt.y,0)}for(let at=1;at<=u;at++)for(let nt=0;nt<Y;nt++){let L=f?z(y[nt],ct[nt],ht):y[nt];x?(S.copy(E.normals[at]).multiplyScalar(L.x),T.copy(E.binormals[at]).multiplyScalar(L.y),P.copy(v[at]).add(S).add(T),K(P.x,P.y,P.z)):K(L.x,L.y,h/u*at)}for(let at=p-1;at>=0;at--){let nt=at/p,L=d*Math.cos(nt*Math.PI/2),St=g*Math.sin(nt*Math.PI/2)+_;for(let ut=0,B=q.length;ut<B;ut++){let yt=z(q[ut],k[ut],St);K(yt.x,yt.y,h+L)}for(let ut=0,B=N.length;ut<B;ut++){let yt=N[ut];$=D[ut];for(let Gt=0,At=yt.length;Gt<At;Gt++){let I=z(yt[Gt],$[Gt],St);x?K(I.x,I.y+v[u-1].y,v[u-1].x+L):K(I.x,I.y,h+L)}}}O(),tt();function O(){let at=i.length/3;if(f){let nt=0,L=Y*nt;for(let St=0;St<C;St++){let ut=V[St];gt(ut[2]+L,ut[1]+L,ut[0]+L)}nt=u+p*2,L=Y*nt;for(let St=0;St<C;St++){let ut=V[St];gt(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let nt=0;nt<C;nt++){let L=V[nt];gt(L[2],L[1],L[0])}for(let nt=0;nt<C;nt++){let L=V[nt];gt(L[0]+Y*u,L[1]+Y*u,L[2]+Y*u)}}n.addGroup(at,i.length/3-at,0)}function tt(){let at=i.length/3,nt=0;Q(q,nt),nt+=q.length;for(let L=0,St=N.length;L<St;L++){let ut=N[L];Q(ut,nt),nt+=ut.length}n.addGroup(at,i.length/3-at,1)}function Q(at,nt){let L=at.length;for(;--L>=0;){let St=L,ut=L-1;ut<0&&(ut=at.length-1);for(let B=0,yt=u+p*2;B<yt;B++){let Gt=Y*B,At=Y*(B+1),I=nt+St+Gt,w=nt+ut+Gt,J=nt+ut+At,ot=nt+St+At;kt(I,w,J,ot)}}}function K(at,nt,L){l.push(at),l.push(nt),l.push(L)}function gt(at,nt,L){Dt(at),Dt(nt),Dt(L);let St=i.length/3,ut=b.generateTopUV(n,i,St-3,St-2,St-1);Kt(ut[0]),Kt(ut[1]),Kt(ut[2])}function kt(at,nt,L,St){Dt(at),Dt(nt),Dt(St),Dt(nt),Dt(L),Dt(St);let ut=i.length/3,B=b.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);Kt(B[0]),Kt(B[1]),Kt(B[3]),Kt(B[1]),Kt(B[2]),Kt(B[3])}function Dt(at){i.push(l[at*3+0]),i.push(l[at*3+1]),i.push(l[at*3+2])}function Kt(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ry(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Bu[i.type]().fromJSON(i)),new r(n,t.options)}},Cy={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Et(s,o),new Et(a,l),new Et(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-h),new Et(f,1-g),new Et(_,1-m)]:[new Et(a,1-l),new Et(u,1-h),new Et(d,1-g),new Et(p,1-m)]}};function Ry(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class r extends an{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let b=m*f-o;for(let v=0;v<c;v++){let x=v*h-s;g.push(x,-b,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let v=b+c*m,x=b+c*(m+1),E=b+1+c*(m+1),T=b+1+c*m;d.push(v,x,T),d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var la=class r extends an{constructor(t=new ur([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(o,2));function c(u){let h=i.length/3,f=u.extractPoints(e),d=f.shape,g=f.holes;Nr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let b=g[p];Nr.isClockWise(b)===!0&&(g[p]=b.reverse())}let _=Nr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let b=g[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];i.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let p=0,m=_.length;p<m;p++){let b=_[p],v=b[0]+h,x=b[1]+h,E=b[2]+h;n.push(v,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Py(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function Py(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var zr=class r extends an{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,f=new G,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let b=[],v=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let T=E/e;h.x=-t*Math.cos(i+T*s)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(i+T*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(T+x,1-v),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let v=u[m][b+1],x=u[m][b],E=u[m+1][b],T=u[m+1][b+1];(m!==0||o>0)&&d.push(v,x,T),(m!==n-1||l<Math.PI)&&d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ll=class r extends an{constructor(t=new Al(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Et,u=new G,h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function _(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),b(),m()}function p(v){u=t.getPointAt(v/e,u);let x=o.normals[v],E=o.binormals[v];for(let T=0;T<=i;T++){let S=T/i*Math.PI*2,P=Math.sin(S),M=-Math.cos(S);l.x=M*x.x+P*E.x,l.y=M*x.y+P*E.y,l.z=M*x.z+P*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){let E=(i+1)*(v-1)+(x-1),T=(i+1)*v+(x-1),S=(i+1)*v+x,P=(i+1)*(v-1)+x;g.push(E,T,P),g.push(T,S,P)}}function b(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Bu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ul=class extends lr{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Nl=class extends lr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rp,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ku=class extends lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vu=class extends lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mu(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Iy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var no=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends no{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rp,endingEnd:rp}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case sp:s=t,a=2*e-n;break;case op:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sp:o=t,l=2*n-e;break;case op:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,b=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*_+.5*g,x=d*p-d*_;for(let E=0;E!==a;++E)s[E]=m*o[u+E]+b*o[c+E]+v*o[l+E]+x*o[h+E];return s}},Hu=class extends no{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Wu=class extends no{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mu(e,this.TimeBufferType),this.values=Mu(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mu(t.times,Array),values:Mu(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hl:e=this.InterpolantFactoryMethodDiscrete;break;case Eu:e=this.InterpolantFactoryMethodLinear;break;case bu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hl;case this.InterpolantFactoryMethodLinear:return Eu;case this.InterpolantFactoryMethodSmooth:return bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Iy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bu,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=e[h+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Eu;var ds=class extends Fi{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=hl;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends Fi{};Xu.prototype.ValueTypeName="color";var qu=class extends Fi{};qu.prototype.ValueTypeName="number";var Yu=class extends no{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Yi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fl=class extends Fi{InterpolantFactoryMethodLinear(t){return new Yu(this.times,this.values,this.getValueSize(),t)}};Fl.prototype.ValueTypeName="quaternion";Fl.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Fi{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=hl;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Fi{};Zu.prototype.ValueTypeName="vector";var Ju=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},U_=new Ju,$u=class{constructor(t){this.manager=t!==void 0?t:U_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$u.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ol=class extends Rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bl=class extends Ol{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ip=new Oe,Fg=new G,Og=new G,hp=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fg),Og.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Og),e.updateMatrixWorld(),ip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ip)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zl=class extends vl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fp=class extends hp{constructor(){super(new zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends Ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ku=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Np="\\[\\]\\.:\\/",Dy=new RegExp("["+Np+"]","g"),Fp="[^"+Np+"]",Ly="[^"+Np.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",Fp),Ny=/(WCOD+)?/.source.replace("WCOD",Ly),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fp),Oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fp),By=new RegExp("^"+Uy+Ny+Fy+Oy+"$"),zy=["material","materials","bones","map"],dp=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(t){let e=By.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);zy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=dp;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qw=new Float32Array(1);function Op(r,t,e,n){let i=ky(n);switch(e){case Sp:return r*t;case wp:return r*t;case Ep:return r*t*2;case Ap:return r*t/i.components*i.byteLength;case fh:return r*t/i.components*i.byteLength;case da:return r*t*2/i.components*i.byteLength;case dh:return r*t*2/i.components*i.byteLength;case Tp:return r*t*3/i.components*i.byteLength;case Oi:return r*t*4/i.components*i.byteLength;case ph:return r*t*4/i.components*i.byteLength;case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ql:case Yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gh:case xh:return Math.max(r,16)*Math.max(t,8)/4;case mh:case _h:return Math.max(r,8)*Math.max(t,8)/2;case vh:case yh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Mh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Fh:case Oh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Cp:case Bh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case zh:case kh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ky(r){switch(r){case fr:case yp:return{byteLength:1,components:1};case ha:case Mp:case fa:return{byteLength:2,components:1};case uh:case hh:return{byteLength:2,components:4};case gs:case ch:case dr:return{byteLength:4,components:1};case bp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rx(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Xy(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var qy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yy=`#ifdef USE_ALPHAHASH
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
#endif`,Zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qy=`#ifdef USE_AOMAP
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
#endif`,jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tM=`#ifdef USE_BATCHING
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
#endif`,eM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sM=`#ifdef USE_IRIDESCENCE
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
#endif`,oM=`#ifdef USE_BUMPMAP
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
#endif`,aM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mM=`#define PI 3.141592653589793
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
} // validated`,gM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_M=`vec3 transformedNormal = objectNormal;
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
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bM="gl_FragColor = linearToOutputTexel( gl_FragColor );",SM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,EM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CM=`#ifdef USE_ENVMAP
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
#endif`,RM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LM=`#ifdef USE_GRADIENTMAP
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
}`,UM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#endif`,BM=`#ifdef USE_ENVMAP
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
#endif`,zM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HM=`PhysicalMaterial material;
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
#endif`,WM=`struct PhysicalMaterial {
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
}`,XM=`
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
#endif`,qM=`#if defined( RE_IndirectDiffuse )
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
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eb=`#if defined( USE_POINTS_UV )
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
#endif`,nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`#ifdef USE_MORPHTARGETS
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
#endif`,lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,db=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pb=`#ifdef USE_NORMALMAP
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
#endif`,mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_b=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pb=`float getShadowMask() {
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
}`,Ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Db=`#ifdef USE_SKINNING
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
#endif`,Lb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ub=`#ifdef USE_SKINNING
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
#endif`,Nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zb=`#ifdef USE_TRANSMISSION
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
#endif`,kb=`#ifdef USE_TRANSMISSION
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
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qb=`uniform sampler2D t2D;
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
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`#include <common>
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
}`,Qb=`#if DEPTH_PACKING == 3200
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
}`,jb=`#define DISTANCE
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
}`,tS=`#define DISTANCE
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`uniform float scale;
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
}`,rS=`uniform vec3 diffuse;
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
}`,sS=`#include <common>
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
}`,oS=`uniform vec3 diffuse;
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
}`,aS=`#define LAMBERT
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
}`,lS=`#define LAMBERT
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
}`,cS=`#define MATCAP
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
}`,uS=`#define MATCAP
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
}`,hS=`#define NORMAL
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
}`,fS=`#define NORMAL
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
}`,dS=`#define PHONG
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
}`,pS=`#define PHONG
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
}`,mS=`#define STANDARD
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
}`,gS=`#define STANDARD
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
}`,_S=`#define TOON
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
}`,xS=`#define TOON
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
}`,vS=`uniform float size;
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
}`,yS=`uniform vec3 diffuse;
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
}`,MS=`#include <common>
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
}`,bS=`uniform vec3 color;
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
}`,SS=`uniform float rotation;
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
}`,TS=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:qy,alphahash_pars_fragment:Yy,alphamap_fragment:Zy,alphamap_pars_fragment:Jy,alphatest_fragment:$y,alphatest_pars_fragment:Ky,aomap_fragment:Qy,aomap_pars_fragment:jy,batching_pars_vertex:tM,batching_vertex:eM,begin_vertex:nM,beginnormal_vertex:iM,bsdfs:rM,iridescence_fragment:sM,bumpmap_pars_fragment:oM,clipping_planes_fragment:aM,clipping_planes_pars_fragment:lM,clipping_planes_pars_vertex:cM,clipping_planes_vertex:uM,color_fragment:hM,color_pars_fragment:fM,color_pars_vertex:dM,color_vertex:pM,common:mM,cube_uv_reflection_fragment:gM,defaultnormal_vertex:_M,displacementmap_pars_vertex:xM,displacementmap_vertex:vM,emissivemap_fragment:yM,emissivemap_pars_fragment:MM,colorspace_fragment:bM,colorspace_pars_fragment:SM,envmap_fragment:TM,envmap_common_pars_fragment:wM,envmap_pars_fragment:EM,envmap_pars_vertex:AM,envmap_physical_pars_fragment:BM,envmap_vertex:CM,fog_vertex:RM,fog_pars_vertex:PM,fog_fragment:IM,fog_pars_fragment:DM,gradientmap_pars_fragment:LM,lightmap_pars_fragment:UM,lights_lambert_fragment:NM,lights_lambert_pars_fragment:FM,lights_pars_begin:OM,lights_toon_fragment:zM,lights_toon_pars_fragment:kM,lights_phong_fragment:VM,lights_phong_pars_fragment:GM,lights_physical_fragment:HM,lights_physical_pars_fragment:WM,lights_fragment_begin:XM,lights_fragment_maps:qM,lights_fragment_end:YM,logdepthbuf_fragment:ZM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:$M,logdepthbuf_vertex:KM,map_fragment:QM,map_pars_fragment:jM,map_particle_fragment:tb,map_particle_pars_fragment:eb,metalnessmap_fragment:nb,metalnessmap_pars_fragment:ib,morphinstance_vertex:rb,morphcolor_vertex:sb,morphnormal_vertex:ob,morphtarget_pars_vertex:ab,morphtarget_vertex:lb,normal_fragment_begin:cb,normal_fragment_maps:ub,normal_pars_fragment:hb,normal_pars_vertex:fb,normal_vertex:db,normalmap_pars_fragment:pb,clearcoat_normal_fragment_begin:mb,clearcoat_normal_fragment_maps:gb,clearcoat_pars_fragment:_b,iridescence_pars_fragment:xb,opaque_fragment:vb,packing:yb,premultiplied_alpha_fragment:Mb,project_vertex:bb,dithering_fragment:Sb,dithering_pars_fragment:Tb,roughnessmap_fragment:wb,roughnessmap_pars_fragment:Eb,shadowmap_pars_fragment:Ab,shadowmap_pars_vertex:Cb,shadowmap_vertex:Rb,shadowmask_pars_fragment:Pb,skinbase_vertex:Ib,skinning_pars_vertex:Db,skinning_vertex:Lb,skinnormal_vertex:Ub,specularmap_fragment:Nb,specularmap_pars_fragment:Fb,tonemapping_fragment:Ob,tonemapping_pars_fragment:Bb,transmission_fragment:zb,transmission_pars_fragment:kb,uv_pars_fragment:Vb,uv_pars_vertex:Gb,uv_vertex:Hb,worldpos_vertex:Wb,background_vert:Xb,background_frag:qb,backgroundCube_vert:Yb,backgroundCube_frag:Zb,cube_vert:Jb,cube_frag:$b,depth_vert:Kb,depth_frag:Qb,distanceRGBA_vert:jb,distanceRGBA_frag:tS,equirect_vert:eS,equirect_frag:nS,linedashed_vert:iS,linedashed_frag:rS,meshbasic_vert:sS,meshbasic_frag:oS,meshlambert_vert:aS,meshlambert_frag:lS,meshmatcap_vert:cS,meshmatcap_frag:uS,meshnormal_vert:hS,meshnormal_frag:fS,meshphong_vert:dS,meshphong_frag:pS,meshphysical_vert:mS,meshphysical_frag:gS,meshtoon_vert:_S,meshtoon_frag:xS,points_vert:vS,points_frag:yS,shadow_vert:MS,shadow_frag:bS,sprite_vert:SS,sprite_frag:TS},Nt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},pr={basic:{uniforms:Vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new me(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Vn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Vn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new me(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Vn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Vn([Nt.points,Nt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Vn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Vn([Nt.common,Nt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Vn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Vn([Nt.sprite,Nt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Vn([Nt.common,Nt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Vn([Nt.lights,Nt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};pr.physical={uniforms:Vn([pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Gh={r:0,b:0,g:0},ao=new Zi,wS=new Oe;function ES(r,t,e,n,i,s,o){let a=new me(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,E=g(v);E===null?m(a,l):E&&E.isColor&&(m(E,1),x=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(v,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===Vl)?(u===void 0&&(u=new Qe(new Ni(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:oo(pr.backgroundCube.uniforms),vertexShader:pr.backgroundCube.vertexShader,fragmentShader:pr.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ao.copy(x.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(ao)),u.material.toneMapped=Me.getTransfer(E.colorSpace)!==Ae,(h!==E||f!==E.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=r.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Qe(new fs(2,2),new kn({name:"BackgroundMaterial",uniforms:oo(pr.background.uniforms),vertexShader:pr.background.vertexShader,fragmentShader:pr.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Me.getTransfer(E.colorSpace)!==Ae,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,x){v.getRGB(Gh,Lp(r)),n.buffers.color.setClear(Gh.r,Gh.g,Gh.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:_,addToRenderList:p,dispose:b}}function AS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(y,N,F,V,q){let z=!1,Y=h(V,F,N);s!==Y&&(s=Y,c(s.object)),z=d(y,V,F,q),z&&g(y,V,F,q),q!==null&&t.update(q,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(y,N,F,V),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function h(y,N,F){let V=F.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let z=q[N.id];z===void 0&&(z={},q[N.id]=z);let Y=z[V];return Y===void 0&&(Y=f(l()),z[V]=Y),Y}function f(y){let N=[],F=[],V=[];for(let q=0;q<e;q++)N[q]=0,F[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:V,object:y,attributes:{},index:null}}function d(y,N,F,V){let q=s.attributes,z=N.attributes,Y=0,C=F.getAttributes();for(let R in C)if(C[R].location>=0){let D=q[R],$=z[R];if($===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),D===void 0||D.attribute!==$||$&&D.data!==$.data)return!0;Y++}return s.attributesNum!==Y||s.index!==V}function g(y,N,F,V){let q={},z=N.attributes,Y=0,C=F.getAttributes();for(let R in C)if(C[R].location>=0){let D=z[R];D===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(D=y.instanceColor));let $={};$.attribute=D,D&&D.data&&($.data=D.data),q[R]=$,Y++}s.attributes=q,s.attributesNum=Y,s.index=V}function _(){let y=s.newAttributes;for(let N=0,F=y.length;N<F;N++)y[N]=0}function p(y){m(y,0)}function m(y,N){let F=s.newAttributes,V=s.enabledAttributes,q=s.attributeDivisors;F[y]=1,V[y]===0&&(r.enableVertexAttribArray(y),V[y]=1),q[y]!==N&&(r.vertexAttribDivisor(y,N),q[y]=N)}function b(){let y=s.newAttributes,N=s.enabledAttributes;for(let F=0,V=N.length;F<V;F++)N[F]!==y[F]&&(r.disableVertexAttribArray(F),N[F]=0)}function v(y,N,F,V,q,z,Y){Y===!0?r.vertexAttribIPointer(y,N,F,q,z):r.vertexAttribPointer(y,N,F,V,q,z)}function x(y,N,F,V){_();let q=V.attributes,z=F.getAttributes(),Y=N.defaultAttributeValues;for(let C in z){let R=z[C];if(R.location>=0){let k=q[C];if(k===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let D=k.normalized,$=k.itemSize,ct=t.get(k);if(ct===void 0)continue;let ht=ct.buffer,O=ct.type,tt=ct.bytesPerElement,Q=O===r.INT||O===r.UNSIGNED_INT||k.gpuType===ch;if(k.isInterleavedBufferAttribute){let K=k.data,gt=K.stride,kt=k.offset;if(K.isInstancedInterleavedBuffer){for(let Dt=0;Dt<R.locationSize;Dt++)m(R.location+Dt,K.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Dt=0;Dt<R.locationSize;Dt++)p(R.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let Dt=0;Dt<R.locationSize;Dt++)v(R.location+Dt,$/R.locationSize,O,D,gt*tt,(kt+$/R.locationSize*Dt)*tt,Q)}else{if(k.isInstancedBufferAttribute){for(let K=0;K<R.locationSize;K++)m(R.location+K,k.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let K=0;K<R.locationSize;K++)p(R.location+K);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let K=0;K<R.locationSize;K++)v(R.location+K,$/R.locationSize,O,D,$*tt,$/R.locationSize*K*tt,Q)}}else if(Y!==void 0){let D=Y[C];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(R.location,D);break;case 3:r.vertexAttrib3fv(R.location,D);break;case 4:r.vertexAttrib4fv(R.location,D);break;default:r.vertexAttrib1fv(R.location,D)}}}}b()}function E(){P();for(let y in n){let N=n[y];for(let F in N){let V=N[F];for(let q in V)u(V[q].object),delete V[q];delete N[F]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let N=n[y.id];for(let F in N){let V=N[F];for(let q in V)u(V[q].object),delete V[q];delete N[F]}delete n[y.id]}function S(y){for(let N in n){let F=n[N];if(F[y.id]===void 0)continue;let V=F[y.id];for(let q in V)u(V[q].object),delete V[q];delete F[y.id]}}function P(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function CS(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function RS(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Oi&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let P=S===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==fr&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==dr&&!P)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function PS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new sr,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let b=s?0:n,v=b*4,x=m.clippingState||null;l.value=x,x=u(g,f,v,d);for(let E=0;E!==v;++E)x[E]=e[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=d;v!==_;++v,x+=4)o.copy(h[v]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function IS(r){let t=new WeakMap;function e(o,a){return a===ua?o.mapping=io:a===ah&&(o.mapping=ro),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ua||a===ah)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Uu(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ma=4,N_=[.125,.215,.35,.446,.526,.582],uo=20,Bp=new zl,F_=new me,zp=null,kp=0,Vp=0,Gp=!1,co=(1+Math.sqrt(5))/2,pa=1/co,O_=[new G(-co,pa,0),new G(co,pa,0),new G(-pa,0,co),new G(pa,0,co),new G(0,co,-pa),new G(0,co,pa),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],DS=new G,Xh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=DS}=s;zp=this._renderer.getRenderTarget(),kp=this._renderer.getActiveCubeFace(),Vp=this._renderer.getActiveMipmapLevel(),Gp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zp,kp,Vp),this._renderer.xr.enabled=Gp,t.scissorTest=!1,Hh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===io||t.mapping===ro?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zp=this._renderer.getRenderTarget(),kp=this._renderer.getActiveCubeFace(),Vp=this._renderer.getActiveMipmapLevel(),Gp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:fa,format:Oi,colorSpace:Qs,depthBuffer:!1},i=B_(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=B_(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LS(s)),this._blurMaterial=US(s,t,e)}return i}_compileMaterial(t){let e=new Qe(this._lodPlanes[0],t);this._renderer.compile(e,Bp)}_sceneToCubeUV(t,e,n,i,s){let l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(F_),h.toneMapping=Vr,h.autoClear=!1;let g=new cr({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),_=new Qe(new Ni,g),p=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(F_),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let x=this._cubeSize;Hh(i,v*x,b>2?x:0,x,x),h.setRenderTarget(i),p&&h.render(_,l),h.render(t,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===io||t.mapping===ro;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=k_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z_());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Hh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Bp)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=O_[(i-s-1)%O_.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Qe(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*uo-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):uo;p>uo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${uo}`);let m=[],b=0;for(let S=0;S<uo;++S){let P=S/_,M=Math.exp(-P*P/2);m.push(M),S===0?b+=M:S<p&&(b+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/b;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[i],E=3*x*(i>v-ma?i-v+ma:0),T=4*(this._cubeSize-x);Hh(e,E,T,3*x,2*x),l.setRenderTarget(e),l.render(h,Bp)}};function LS(r){let t=[],e=[],n=[],i=r,s=r-ma+1+N_.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ma?l=N_[o-r+ma-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,m=1,b=new Float32Array(_*g*d),v=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,P=T>2?0:-1,M=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];b.set(M,_*g*T),v.set(f,p*g*T);let y=[T,T,T,T,T,T];x.set(y,m*g*T)}let E=new an;E.setAttribute("position",new fn(b,_)),E.setAttribute("uv",new fn(v,p)),E.setAttribute("faceIndex",new fn(x,m)),t.push(E),i>ma&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function B_(r,t,e){let n=new Ui(r,t,e);return n.texture.mapping=Vl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hh(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function US(r,t,e){let n=new Float32Array(uo),i=new G(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:uo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qp(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function z_(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qp(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function k_(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function Qp(){return`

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
	`}function NS(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ua||l===ah,u=l===io||l===ro;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xh(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new Xh(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function FS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function OS(r,t,e,n){let i={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let v=0,x=b.length;v<x;v+=3){let E=b[v+0],T=b[v+1],S=b[v+2];f.push(E,T,T,S,S,E)}}else if(g!==void 0){let b=g.array;_=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){let E=v+0,T=v+1,S=v+2;f.push(E,T,T,S,S,E)}}else return;let p=new(Dp(f)?xl:_l)(f,1);p.version=_;let m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function BS(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=d[b]*_[b];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function zS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kS(r,t,e){let n=new WeakMap,i=new Xe;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*E*4*h),S=new ml(T,x,E,h);S.type=dr,S.needsUpdate=!0;let P=v*4;for(let y=0;y<h;y++){let N=p[y],F=m[y],V=b[y],q=x*E*4*y;for(let z=0;z<N.count;z++){let Y=z*P;d===!0&&(i.fromBufferAttribute(N,z),T[q+Y+0]=i.x,T[q+Y+1]=i.y,T[q+Y+2]=i.z,T[q+Y+3]=0),g===!0&&(i.fromBufferAttribute(F,z),T[q+Y+4]=i.x,T[q+Y+5]=i.y,T[q+Y+6]=i.z,T[q+Y+7]=0),_===!0&&(i.fromBufferAttribute(V,z),T[q+Y+8]=i.x,T[q+Y+9]=i.y,T[q+Y+10]=i.z,T[q+Y+11]=V.itemSize===4?i.w:1)}}f={count:h,texture:S,size:new Et(x,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function VS(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var sx=new Cn,V_=new Sl(1,1),ox=new ml,ax=new Iu,lx=new yl,G_=[],H_=[],W_=new Float32Array(16),X_=new Float32Array(9),q_=new Float32Array(4);function _a(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=G_[i];if(s===void 0&&(s=new Float32Array(i),G_[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function dn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Yh(r,t){let e=H_[t];e===void 0&&(e=new Int32Array(t),H_[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function GS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function HS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2fv(this.addr,t),pn(e,t)}}function WS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;r.uniform3fv(this.addr,t),pn(e,t)}}function XS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4fv(this.addr,t),pn(e,t)}}function qS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;q_.set(n),r.uniformMatrix2fv(this.addr,!1,q_),pn(e,n)}}function YS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;X_.set(n),r.uniformMatrix3fv(this.addr,!1,X_),pn(e,n)}}function ZS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;W_.set(n),r.uniformMatrix4fv(this.addr,!1,W_),pn(e,n)}}function JS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $S(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2iv(this.addr,t),pn(e,t)}}function KS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3iv(this.addr,t),pn(e,t)}}function QS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4iv(this.addr,t),pn(e,t)}}function jS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function tT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2uiv(this.addr,t),pn(e,t)}}function eT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3uiv(this.addr,t),pn(e,t)}}function nT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4uiv(this.addr,t),pn(e,t)}}function iT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(V_.compareFunction=Pp,s=V_):s=sx,e.setTexture2D(t||s,i)}function rT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ax,i)}function sT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lx,i)}function oT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ox,i)}function aT(r){switch(r){case 5126:return GS;case 35664:return HS;case 35665:return WS;case 35666:return XS;case 35674:return qS;case 35675:return YS;case 35676:return ZS;case 5124:case 35670:return JS;case 35667:case 35671:return $S;case 35668:case 35672:return KS;case 35669:case 35673:return QS;case 5125:return jS;case 36294:return tT;case 36295:return eT;case 36296:return nT;case 35678:case 36198:case 36298:case 36306:case 35682:return iT;case 35679:case 36299:case 36307:return rT;case 35680:case 36300:case 36308:case 36293:return sT;case 36289:case 36303:case 36311:case 36292:return oT}}function lT(r,t){r.uniform1fv(this.addr,t)}function cT(r,t){let e=_a(t,this.size,2);r.uniform2fv(this.addr,e)}function uT(r,t){let e=_a(t,this.size,3);r.uniform3fv(this.addr,e)}function hT(r,t){let e=_a(t,this.size,4);r.uniform4fv(this.addr,e)}function fT(r,t){let e=_a(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function dT(r,t){let e=_a(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function pT(r,t){let e=_a(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function mT(r,t){r.uniform1iv(this.addr,t)}function gT(r,t){r.uniform2iv(this.addr,t)}function _T(r,t){r.uniform3iv(this.addr,t)}function xT(r,t){r.uniform4iv(this.addr,t)}function vT(r,t){r.uniform1uiv(this.addr,t)}function yT(r,t){r.uniform2uiv(this.addr,t)}function MT(r,t){r.uniform3uiv(this.addr,t)}function bT(r,t){r.uniform4uiv(this.addr,t)}function ST(r,t,e){let n=this.cache,i=t.length,s=Yh(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sx,s[o])}function TT(r,t,e){let n=this.cache,i=t.length,s=Yh(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ax,s[o])}function wT(r,t,e){let n=this.cache,i=t.length,s=Yh(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||lx,s[o])}function ET(r,t,e){let n=this.cache,i=t.length,s=Yh(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ox,s[o])}function AT(r){switch(r){case 5126:return lT;case 35664:return cT;case 35665:return uT;case 35666:return hT;case 35674:return fT;case 35675:return dT;case 35676:return pT;case 5124:case 35670:return mT;case 35667:case 35671:return gT;case 35668:case 35672:return _T;case 35669:case 35673:return xT;case 5125:return vT;case 36294:return yT;case 36295:return MT;case 36296:return bT;case 35678:case 36198:case 36298:case 36306:case 35682:return ST;case 35679:case 36299:case 36307:return TT;case 35680:case 36300:case 36308:case 36293:return wT;case 36289:case 36303:case 36311:case 36292:return ET}}var Wp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=aT(e.type)}},Xp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AT(e.type)}},qp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Hp=/(\w+)(\])?(\[|\.)?/g;function Y_(r,t){r.seq.push(t),r.map[t.id]=t}function CT(r,t,e){let n=r.name,i=n.length;for(Hp.lastIndex=0;;){let s=Hp.exec(n),o=Hp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Y_(e,c===void 0?new Wp(a,r,t):new Xp(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new qp(a),Y_(e,h)),e=h}}}var ga=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);CT(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Z_(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var RT=37297,PT=0;function IT(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var J_=new se;function DT(r){Me._getMatrix(J_,Me.workingColorSpace,r);let t=`mat3( ${J_.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(r)){case fl:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function $_(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+IT(r.getShaderSource(t),o)}else return i}function LT(r,t){let e=DT(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function UT(r,t){let e;switch(t){case o_:e="Linear";break;case a_:e="Reinhard";break;case l_:e="Cineon";break;case c_:e="ACESFilmic";break;case h_:e="AgX";break;case f_:e="Neutral";break;case u_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new G;function NT(){Me.getLuminanceCoefficients(Wh);let r=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jl).join(`
`)}function OT(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function BT(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Jl(r){return r!==""}function K_(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Q_(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(r){return r.replace(zT,VT)}var kT=new Map;function VT(r,t){let e=ae[t];if(e===void 0){let n=kT.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yp(e)}var GT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j_(r){return r.replace(GT,HT)}function HT(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tx(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function WT(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===mp?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===hr&&(t="SHADOWMAP_TYPE_VSM"),t}function XT(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case io:case ro:t="ENVMAP_TYPE_CUBE";break;case Vl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qT(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ro:t="ENVMAP_MODE_REFRACTION";break}return t}function YT(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case xp:t="ENVMAP_BLENDING_MULTIPLY";break;case r_:t="ENVMAP_BLENDING_MIX";break;case s_:t="ENVMAP_BLENDING_ADD";break}return t}function ZT(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function JT(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=WT(e),c=XT(e),u=qT(e),h=YT(e),f=ZT(e),d=FT(e),g=OT(s),_=i.createProgram(),p,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jl).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jl).join(`
`),m.length>0&&(m+=`
`)):(p=[tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jl).join(`
`),m=[tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vr?"#define TONE_MAPPING":"",e.toneMapping!==Vr?ae.tonemapping_pars_fragment:"",e.toneMapping!==Vr?UT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,LT("linearToOutputTexel",e.outputColorSpace),NT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jl).join(`
`)),o=Yp(o),o=K_(o,e),o=Q_(o,e),a=Yp(a),a=K_(a,e),a=Q_(a,e),o=j_(o),a=j_(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=b+p+o,x=b+m+a,E=Z_(i,i.VERTEX_SHADER,v),T=Z_(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(N){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(_).trim(),V=i.getShaderInfoLog(E).trim(),q=i.getShaderInfoLog(T).trim(),z=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,T);else{let C=$_(i,E,"vertex"),R=$_(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+C+`
`+R)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(V===""||q==="")&&(Y=!1);Y&&(N.diagnostics={runnable:z,programLog:F,vertexShader:{log:V,prefix:p},fragmentShader:{log:q,prefix:m}})}i.deleteShader(E),i.deleteShader(T),P=new ga(i,_),M=BT(i,_)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,RT)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=PT++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var $T=0,Zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jp(t),e.set(t,n)),n}},Jp=class{constructor(t){this.id=$T++,this.code=t,this.usedTimes=0}};function KT(r,t,e,n,i,s,o){let a=new gl,l=new Zp,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,y,N,F,V){let q=F.fog,z=V.geometry,Y=M.isMeshStandardMaterial?F.environment:null,C=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),R=C&&C.mapping===Vl?C.image.height:null,k=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let D=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,$=D!==void 0?D.length:0,ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let ht,O,tt,Q;if(k){let pt=pr[k];ht=pt.vertexShader,O=pt.fragmentShader}else ht=M.vertexShader,O=M.fragmentShader,l.update(M),tt=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let K=r.getRenderTarget(),gt=r.state.buffers.depth.getReversed(),kt=V.isInstancedMesh===!0,Dt=V.isBatchedMesh===!0,Kt=!!M.map,at=!!M.matcap,nt=!!C,L=!!M.aoMap,St=!!M.lightMap,ut=!!M.bumpMap,B=!!M.normalMap,yt=!!M.displacementMap,Gt=!!M.emissiveMap,At=!!M.metalnessMap,I=!!M.roughnessMap,w=M.anisotropy>0,J=M.clearcoat>0,ot=M.dispersion>0,lt=M.iridescence>0,st=M.sheen>0,Tt=M.transmission>0,wt=w&&!!M.anisotropyMap,Pt=J&&!!M.clearcoatMap,ee=J&&!!M.clearcoatNormalMap,Mt=J&&!!M.clearcoatRoughnessMap,Ct=lt&&!!M.iridescenceMap,Jt=lt&&!!M.iridescenceThicknessMap,qt=st&&!!M.sheenColorMap,Ut=st&&!!M.sheenRoughnessMap,W=!!M.specularMap,rt=!!M.specularColorMap,xt=!!M.specularIntensityMap,U=Tt&&!!M.transmissionMap,ft=Tt&&!!M.thicknessMap,Z=!!M.gradientMap,it=!!M.alphaMap,mt=M.alphaTest>0,_t=!!M.alphaHash,zt=!!M.extensions,Rt=Vr;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Rt=r.toneMapping);let Yt={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:ht,fragmentShader:O,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&V._colorsTexture!==null,instancing:kt,instancingColor:kt&&V.instanceColor!==null,instancingMorph:kt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qs,alphaToCoverage:!!M.alphaToCoverage,map:Kt,matcap:at,envMap:nt,envMapMode:nt&&C.mapping,envMapCubeUVHeight:R,aoMap:L,lightMap:St,bumpMap:ut,normalMap:B,displacementMap:f&&yt,emissiveMap:Gt,normalMapObjectSpace:B&&M.normalMapType===g_,normalMapTangentSpace:B&&M.normalMapType===Rp,metalnessMap:At,roughnessMap:I,anisotropy:w,anisotropyMap:wt,clearcoat:J,clearcoatMap:Pt,clearcoatNormalMap:ee,clearcoatRoughnessMap:Mt,dispersion:ot,iridescence:lt,iridescenceMap:Ct,iridescenceThicknessMap:Jt,sheen:st,sheenColorMap:qt,sheenRoughnessMap:Ut,specularMap:W,specularColorMap:rt,specularIntensityMap:xt,transmission:Tt,transmissionMap:U,thicknessMap:ft,gradientMap:Z,opaque:M.transparent===!1&&M.blending===Js&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:mt,alphaHash:_t,combine:M.combine,mapUv:Kt&&_(M.map.channel),aoMapUv:L&&_(M.aoMap.channel),lightMapUv:St&&_(M.lightMap.channel),bumpMapUv:ut&&_(M.bumpMap.channel),normalMapUv:B&&_(M.normalMap.channel),displacementMapUv:yt&&_(M.displacementMap.channel),emissiveMapUv:Gt&&_(M.emissiveMap.channel),metalnessMapUv:At&&_(M.metalnessMap.channel),roughnessMapUv:I&&_(M.roughnessMap.channel),anisotropyMapUv:wt&&_(M.anisotropyMap.channel),clearcoatMapUv:Pt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(M.sheenRoughnessMap.channel),specularMapUv:W&&_(M.specularMap.channel),specularColorMapUv:rt&&_(M.specularColorMap.channel),specularIntensityMapUv:xt&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ft&&_(M.thicknessMap.channel),alphaMapUv:it&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(B||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(Kt||it),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:gt,skinning:V.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&N.length>0,shadowMapType:r.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Kt&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===Ae,decodeVideoTextureEmissive:Gt&&M.emissiveMap.isVideoTexture===!0&&Me.getTransfer(M.emissiveMap.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ui,flipSided:M.side===ei,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)y.push(N),y.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let y=g[M.type],N;if(y){let F=pr[y];N=R_.clone(F.uniforms)}else N=M.uniforms;return N}function E(M,y){let N;for(let F=0,V=u.length;F<V;F++){let q=u[F];if(q.cacheKey===y){N=q,++N.usedTimes;break}}return N===void 0&&(N=new JT(r,y,M,s),u.push(N)),N}function T(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function S(M){l.remove(M)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:P}}function QT(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function jT(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ex(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function nx(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,p){let m=r[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},r[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function a(h,f,d,g,_,p){let m=o(h,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(h,f,d,g,_,p){let m=o(h,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||jT),n.length>1&&n.sort(f||ex),i.length>1&&i.sort(f||ex)}function u(){for(let h=t,f=r.length;h<f;h++){let d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function tw(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new nx,r.set(n,[o])):i>=s.length?(o=new nx,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function ew(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new me};break;case"SpotLight":e={position:new G,direction:new G,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function nw(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var iw=0;function rw(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function sw(r){let t=new ew,e=nw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let i=new G,s=new Oe,o=new Oe;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,b=0,v=0,x=0,E=0,T=0,S=0;c.sort(rw);for(let M=0,y=c.length;M<y;M++){let N=c[M],F=N.color,V=N.intensity,q=N.distance,z=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=F.r*V,h+=F.g*V,f+=F.b*V;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],V);S++}else if(N.isDirectionalLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let C=N.shadow,R=e.get(N);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=N.shadow.matrix,b++}n.directional[d]=Y,d++}else if(N.isSpotLight){let Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(F).multiplyScalar(V),Y.distance=q,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[_]=Y;let C=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,C.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[_]=C.matrix,N.castShadow){let R=e.get(N);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,n.spotShadow[_]=R,n.spotShadowMap[_]=z,x++}_++}else if(N.isRectAreaLight){let Y=t.get(N);Y.color.copy(F).multiplyScalar(V),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[p]=Y,p++}else if(N.isPointLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let C=N.shadow,R=e.get(N);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,R.shadowCameraNear=C.camera.near,R.shadowCameraFar=C.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=Y,g++}else if(N.isHemisphereLight){let Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(V),Y.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[m]=Y,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==b||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==E||P.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,P.directionalLength=d,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=b,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=E,P.numLightProbes=S,n.version=iw++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,p=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function ix(r){let t=new sw(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ow(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new ix(r),t.set(i,[a])):s>=o.length?(a=new ix(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lw=`uniform sampler2D shadow_pass;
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
}`;function cw(r,t,e){let n=new ra,i=new Et,s=new Et,o=new Xe,a=new ku({depthPacking:m_}),l=new Vu,c={},u=e.maxTextureSize,h={[Fr]:ei,[ei]:Fr,[ui]:ui},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:aw,fragmentShader:lw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mp;let m=this.type;this.render=function(T,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),F=r.state;F.setBlending(kr),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=m!==hr&&this.type===hr,q=m===hr&&this.type!==hr;for(let z=0,Y=T.length;z<Y;z++){let C=T[z],R=C.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);let k=R.getFrameExtents();if(i.multiply(k),s.copy(R.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/k.x),i.x=s.x*k.x,R.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/k.y),i.y=s.y*k.y,R.mapSize.y=s.y)),R.map===null||V===!0||q===!0){let $=this.type!==hr?{minFilter:ci,magFilter:ci}:{};R.map!==null&&R.map.dispose(),R.map=new Ui(i.x,i.y,$),R.map.texture.name=C.name+".shadowMap",R.camera.updateProjectionMatrix()}r.setRenderTarget(R.map),r.clear();let D=R.getViewportCount();for(let $=0;$<D;$++){let ct=R.getViewport($);o.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),F.viewport(o),R.updateMatrices(C,$),n=R.getFrustum(),x(S,P,R.camera,C,this.type)}R.isPointLightShadow!==!0&&this.type===hr&&b(R,P),R.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(M,y,N)};function b(T,S){let P=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ui(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,P,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,P,d,_,null)}function v(T,S,P,M){let y=null,N=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)y=N;else if(y=P.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let F=y.uuid,V=S.uuid,q=c[F];q===void 0&&(q={},c[F]=q);let z=q[V];z===void 0&&(z=y.clone(),q[V]=z,S.addEventListener("dispose",E)),y=z}if(y.visible=S.visible,y.wireframe=S.wireframe,M===hr?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:h[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=r.properties.get(y);F.light=P}return y}function x(T,S,P,M,y){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===hr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let V=t.update(T),q=T.material;if(Array.isArray(q)){let z=V.groups;for(let Y=0,C=z.length;Y<C;Y++){let R=z[Y],k=q[R.materialIndex];if(k&&k.visible){let D=v(T,k,M,y);T.onBeforeShadow(r,T,S,P,V,D,R),r.renderBufferDirect(P,null,V,D,T,R),T.onAfterShadow(r,T,S,P,V,D,R)}}}else if(q.visible){let z=v(T,q,M,y);T.onBeforeShadow(r,T,S,P,V,z,null),r.renderBufferDirect(P,null,V,z,T,null),T.onAfterShadow(r,T,S,P,V,z,null)}}let F=T.children;for(let V=0,q=F.length;V<q;V++)x(F[V],S,P,M,y)}function E(T){T.target.removeEventListener("dispose",E);for(let P in c){let M=c[P],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var uw={[th]:eh,[nh]:sh,[ih]:oh,[$s]:rh,[eh]:th,[sh]:nh,[oh]:ih,[rh]:$s};function hw(r,t){function e(){let U=!1,ft=new Xe,Z=null,it=new Xe(0,0,0,0);return{setMask:function(mt){Z!==mt&&!U&&(r.colorMask(mt,mt,mt,mt),Z=mt)},setLocked:function(mt){U=mt},setClear:function(mt,_t,zt,Rt,Yt){Yt===!0&&(mt*=Rt,_t*=Rt,zt*=Rt),ft.set(mt,_t,zt,Rt),it.equals(ft)===!1&&(r.clearColor(mt,_t,zt,Rt),it.copy(ft))},reset:function(){U=!1,Z=null,it.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,Z=null,it=null,mt=null;return{setReversed:function(_t){if(ft!==_t){let zt=t.get("EXT_clip_control");ft?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Rt=mt;mt=null,this.setClear(Rt)}ft=_t},getReversed:function(){return ft},setTest:function(_t){_t?K(r.DEPTH_TEST):gt(r.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!U&&(r.depthMask(_t),Z=_t)},setFunc:function(_t){if(ft&&(_t=uw[_t]),it!==_t){switch(_t){case th:r.depthFunc(r.NEVER);break;case eh:r.depthFunc(r.ALWAYS);break;case nh:r.depthFunc(r.LESS);break;case $s:r.depthFunc(r.LEQUAL);break;case ih:r.depthFunc(r.EQUAL);break;case rh:r.depthFunc(r.GEQUAL);break;case sh:r.depthFunc(r.GREATER);break;case oh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=_t}},setLocked:function(_t){U=_t},setClear:function(_t){mt!==_t&&(ft&&(_t=1-_t),r.clearDepth(_t),mt=_t)},reset:function(){U=!1,Z=null,it=null,mt=null,ft=!1}}}function i(){let U=!1,ft=null,Z=null,it=null,mt=null,_t=null,zt=null,Rt=null,Yt=null;return{setTest:function(pt){U||(pt?K(r.STENCIL_TEST):gt(r.STENCIL_TEST))},setMask:function(pt){ft!==pt&&!U&&(r.stencilMask(pt),ft=pt)},setFunc:function(pt,bt,It){(Z!==pt||it!==bt||mt!==It)&&(r.stencilFunc(pt,bt,It),Z=pt,it=bt,mt=It)},setOp:function(pt,bt,It){(_t!==pt||zt!==bt||Rt!==It)&&(r.stencilOp(pt,bt,It),_t=pt,zt=bt,Rt=It)},setLocked:function(pt){U=pt},setClear:function(pt){Yt!==pt&&(r.clearStencil(pt),Yt=pt)},reset:function(){U=!1,ft=null,Z=null,it=null,mt=null,_t=null,zt=null,Rt=null,Yt=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,b=null,v=null,x=null,E=null,T=null,S=new me(0,0,0),P=0,M=!1,y=null,N=null,F=null,V=null,q=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,C=0,R=r.getParameter(r.VERSION);R.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(R)[1]),Y=C>=1):R.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),Y=C>=2);let k=null,D={},$=r.getParameter(r.SCISSOR_BOX),ct=r.getParameter(r.VIEWPORT),ht=new Xe().fromArray($),O=new Xe().fromArray(ct);function tt(U,ft,Z,it){let mt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(U,_t),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let zt=0;zt<Z;zt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ft,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ft+zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return _t}let Q={};Q[r.TEXTURE_2D]=tt(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc($s),ut(!1),B(pp),K(r.CULL_FACE),L(kr);function K(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function gt(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function kt(U,ft){return h[U]!==ft?(r.bindFramebuffer(U,ft),h[U]=ft,U===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ft),U===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ft),!0):!1}function Dt(U,ft){let Z=d,it=!1;if(U){Z=f.get(ft),Z===void 0&&(Z=[],f.set(ft,Z));let mt=U.textures;if(Z.length!==mt.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,zt=mt.length;_t<zt;_t++)Z[_t]=r.COLOR_ATTACHMENT0+_t;Z.length=mt.length,it=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,it=!0);it&&r.drawBuffers(Z)}function Kt(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let at={[cs]:r.FUNC_ADD,[Vg]:r.FUNC_SUBTRACT,[Gg]:r.FUNC_REVERSE_SUBTRACT};at[Hg]=r.MIN,at[Wg]=r.MAX;let nt={[Xg]:r.ZERO,[qg]:r.ONE,[Yg]:r.SRC_COLOR,[Su]:r.SRC_ALPHA,[jg]:r.SRC_ALPHA_SATURATE,[Kg]:r.DST_COLOR,[Jg]:r.DST_ALPHA,[Zg]:r.ONE_MINUS_SRC_COLOR,[Tu]:r.ONE_MINUS_SRC_ALPHA,[Qg]:r.ONE_MINUS_DST_COLOR,[$g]:r.ONE_MINUS_DST_ALPHA,[t_]:r.CONSTANT_COLOR,[e_]:r.ONE_MINUS_CONSTANT_COLOR,[n_]:r.CONSTANT_ALPHA,[i_]:r.ONE_MINUS_CONSTANT_ALPHA};function L(U,ft,Z,it,mt,_t,zt,Rt,Yt,pt){if(U===kr){_===!0&&(gt(r.BLEND),_=!1);return}if(_===!1&&(K(r.BLEND),_=!0),U!==kg){if(U!==p||pt!==M){if((m!==cs||x!==cs)&&(r.blendEquation(r.FUNC_ADD),m=cs,x=cs),pt)switch(U){case Js:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case kl:r.blendFunc(r.ONE,r.ONE);break;case gp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _p:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Js:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case kl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _p:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,v=null,E=null,T=null,S.set(0,0,0),P=0,p=U,M=pt}return}mt=mt||ft,_t=_t||Z,zt=zt||it,(ft!==m||mt!==x)&&(r.blendEquationSeparate(at[ft],at[mt]),m=ft,x=mt),(Z!==b||it!==v||_t!==E||zt!==T)&&(r.blendFuncSeparate(nt[Z],nt[it],nt[_t],nt[zt]),b=Z,v=it,E=_t,T=zt),(Rt.equals(S)===!1||Yt!==P)&&(r.blendColor(Rt.r,Rt.g,Rt.b,Yt),S.copy(Rt),P=Yt),p=U,M=!1}function St(U,ft){U.side===ui?gt(r.CULL_FACE):K(r.CULL_FACE);let Z=U.side===ei;ft&&(Z=!Z),ut(Z),U.blending===Js&&U.transparent===!1?L(kr):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let it=U.stencilWrite;a.setTest(it),it&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Gt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ut(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function B(U){U!==Bg?(K(r.CULL_FACE),U!==N&&(U===pp?r.cullFace(r.BACK):U===zg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):gt(r.CULL_FACE),N=U}function yt(U){U!==F&&(Y&&r.lineWidth(U),F=U)}function Gt(U,ft,Z){U?(K(r.POLYGON_OFFSET_FILL),(V!==ft||q!==Z)&&(r.polygonOffset(ft,Z),V=ft,q=Z)):gt(r.POLYGON_OFFSET_FILL)}function At(U){U?K(r.SCISSOR_TEST):gt(r.SCISSOR_TEST)}function I(U){U===void 0&&(U=r.TEXTURE0+z-1),k!==U&&(r.activeTexture(U),k=U)}function w(U,ft,Z){Z===void 0&&(k===null?Z=r.TEXTURE0+z-1:Z=k);let it=D[Z];it===void 0&&(it={type:void 0,texture:void 0},D[Z]=it),(it.type!==U||it.texture!==ft)&&(k!==Z&&(r.activeTexture(Z),k=Z),r.bindTexture(U,ft||Q[U]),it.type=U,it.texture=ft)}function J(){let U=D[k];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ot(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(U){ht.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function Ut(U){O.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function W(U,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let it=Z.get(U);it===void 0&&(it=r.getUniformBlockIndex(ft,U.name),Z.set(U,it))}function rt(U,ft){let it=c.get(ft).get(U);l.get(ft)!==it&&(r.uniformBlockBinding(ft,it,U.__bindingPointIndex),l.set(ft,it))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},k=null,D={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,b=null,v=null,x=null,E=null,T=null,S=new me(0,0,0),P=0,M=!1,y=null,N=null,F=null,V=null,q=null,ht.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:gt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:Kt,setBlending:L,setMaterial:St,setFlipSided:ut,setCullFace:B,setLineWidth:yt,setPolygonOffset:Gt,setScissorTest:At,activeTexture:I,bindTexture:w,unbindTexture:J,compressedTexImage2D:ot,compressedTexImage3D:lt,texImage2D:Ct,texImage3D:Jt,updateUBOMapping:W,uniformBlockBinding:rt,texStorage2D:ee,texStorage3D:Mt,texSubImage2D:st,texSubImage3D:Tt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Pt,scissor:qt,viewport:Ut,reset:xt}}function fw(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return d?new OffscreenCanvas(I,w):pl("canvas")}function _(I,w,J){let ot=1,lt=At(I);if((lt.width>J||lt.height>J)&&(ot=J/Math.max(lt.width,lt.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let st=Math.floor(ot*lt.width),Tt=Math.floor(ot*lt.height);h===void 0&&(h=g(st,Tt));let wt=w?g(st,Tt):h;return wt.width=st,wt.height=Tt,wt.getContext("2d").drawImage(I,0,0,st,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+st+"x"+Tt+")."),wt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){r.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,w,J,ot,lt=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st=w;if(w===r.RED&&(J===r.FLOAT&&(st=r.R32F),J===r.HALF_FLOAT&&(st=r.R16F),J===r.UNSIGNED_BYTE&&(st=r.R8)),w===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(st=r.R8UI),J===r.UNSIGNED_SHORT&&(st=r.R16UI),J===r.UNSIGNED_INT&&(st=r.R32UI),J===r.BYTE&&(st=r.R8I),J===r.SHORT&&(st=r.R16I),J===r.INT&&(st=r.R32I)),w===r.RG&&(J===r.FLOAT&&(st=r.RG32F),J===r.HALF_FLOAT&&(st=r.RG16F),J===r.UNSIGNED_BYTE&&(st=r.RG8)),w===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(st=r.RG8UI),J===r.UNSIGNED_SHORT&&(st=r.RG16UI),J===r.UNSIGNED_INT&&(st=r.RG32UI),J===r.BYTE&&(st=r.RG8I),J===r.SHORT&&(st=r.RG16I),J===r.INT&&(st=r.RG32I)),w===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(st=r.RGB8UI),J===r.UNSIGNED_SHORT&&(st=r.RGB16UI),J===r.UNSIGNED_INT&&(st=r.RGB32UI),J===r.BYTE&&(st=r.RGB8I),J===r.SHORT&&(st=r.RGB16I),J===r.INT&&(st=r.RGB32I)),w===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(st=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(st=r.RGBA16UI),J===r.UNSIGNED_INT&&(st=r.RGBA32UI),J===r.BYTE&&(st=r.RGBA8I),J===r.SHORT&&(st=r.RGBA16I),J===r.INT&&(st=r.RGBA32I)),w===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(st=r.RGB9_E5),w===r.RGBA){let Tt=lt?fl:Me.getTransfer(ot);J===r.FLOAT&&(st=r.RGBA32F),J===r.HALF_FLOAT&&(st=r.RGBA16F),J===r.UNSIGNED_BYTE&&(st=Tt===Ae?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(st=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(st=r.RGB5_A1)}return(st===r.R16F||st===r.R32F||st===r.RG16F||st===r.RG32F||st===r.RGBA16F||st===r.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(I,w){let J;return I?w===null||w===gs||w===so?J=r.DEPTH24_STENCIL8:w===dr?J=r.DEPTH32F_STENCIL8:w===ha&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gs||w===so?J=r.DEPTH_COMPONENT24:w===dr?J=r.DEPTH_COMPONENT32F:w===ha&&(J=r.DEPTH_COMPONENT16),J}function E(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==ci&&I.minFilter!==zn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){let w=I.target;w.removeEventListener("dispose",T),P(w),w.isVideoTexture&&u.delete(w)}function S(I){let w=I.target;w.removeEventListener("dispose",S),y(w)}function P(I){let w=n.get(I);if(w.__webglInit===void 0)return;let J=I.source,ot=f.get(J);if(ot){let lt=ot[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(I),Object.keys(ot).length===0&&f.delete(J)}n.remove(I)}function M(I){let w=n.get(I);r.deleteTexture(w.__webglTexture);let J=I.source,ot=f.get(J);delete ot[w.__cacheKey],o.memory.textures--}function y(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let lt=0;lt<w.__webglFramebuffer[ot].length;lt++)r.deleteFramebuffer(w.__webglFramebuffer[ot][lt]);else r.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)r.deleteFramebuffer(w.__webglFramebuffer[ot]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=I.textures;for(let ot=0,lt=J.length;ot<lt;ot++){let st=n.get(J[ot]);st.__webglTexture&&(r.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(J[ot])}n.remove(I)}let N=0;function F(){N=0}function V(){let I=N;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),N+=1,I}function q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function z(I,w){let J=n.get(I);if(I.isVideoTexture&&yt(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){let ot=I.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(J,I,w);return}}e.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+w)}function Y(I,w){let J=n.get(I);if(I.version>0&&J.__version!==I.version){O(J,I,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+w)}function C(I,w){let J=n.get(I);if(I.version>0&&J.__version!==I.version){O(J,I,w);return}e.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+w)}function R(I,w){let J=n.get(I);if(I.version>0&&J.__version!==I.version){tt(J,I,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+w)}let k={[us]:r.REPEAT,[ls]:r.CLAMP_TO_EDGE,[wu]:r.MIRRORED_REPEAT},D={[ci]:r.NEAREST,[d_]:r.NEAREST_MIPMAP_NEAREST,[Gl]:r.NEAREST_MIPMAP_LINEAR,[zn]:r.LINEAR,[lh]:r.LINEAR_MIPMAP_NEAREST,[ms]:r.LINEAR_MIPMAP_LINEAR},$={[__]:r.NEVER,[S_]:r.ALWAYS,[x_]:r.LESS,[Pp]:r.LEQUAL,[v_]:r.EQUAL,[b_]:r.GEQUAL,[y_]:r.GREATER,[M_]:r.NOTEQUAL};function ct(I,w){if(w.type===dr&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===zn||w.magFilter===lh||w.magFilter===Gl||w.magFilter===ms||w.minFilter===zn||w.minFilter===lh||w.minFilter===Gl||w.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,k[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,k[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,k[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,D[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,D[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,$[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ci||w.minFilter!==Gl&&w.minFilter!==ms||w.type===dr&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(I,w){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",T));let ot=w.source,lt=f.get(ot);lt===void 0&&(lt={},f.set(ot,lt));let st=q(w);if(st!==I.__cacheKey){lt[st]===void 0&&(lt[st]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),lt[st].usedTimes++;let Tt=lt[I.__cacheKey];Tt!==void 0&&(lt[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(w)),I.__cacheKey=st,I.__webglTexture=lt[st].texture}return J}function O(I,w,J){let ot=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=r.TEXTURE_3D);let lt=ht(I,w),st=w.source;e.bindTexture(ot,I.__webglTexture,r.TEXTURE0+J);let Tt=n.get(st);if(st.version!==Tt.__version||lt===!0){e.activeTexture(r.TEXTURE0+J);let wt=Me.getPrimaries(Me.workingColorSpace),Pt=w.colorSpace===Gr?null:Me.getPrimaries(w.colorSpace),ee=w.colorSpace===Gr||wt===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=_(w.image,!1,i.maxTextureSize);Mt=Gt(w,Mt);let Ct=s.convert(w.format,w.colorSpace),Jt=s.convert(w.type),qt=v(w.internalFormat,Ct,Jt,w.colorSpace,w.isVideoTexture);ct(ot,w);let Ut,W=w.mipmaps,rt=w.isVideoTexture!==!0,xt=Tt.__version===void 0||lt===!0,U=st.dataReady,ft=E(w,Mt);if(w.isDepthTexture)qt=x(w.format===Ks,w.type),xt&&(rt?e.texStorage2D(r.TEXTURE_2D,1,qt,Mt.width,Mt.height):e.texImage2D(r.TEXTURE_2D,0,qt,Mt.width,Mt.height,0,Ct,Jt,null));else if(w.isDataTexture)if(W.length>0){rt&&xt&&e.texStorage2D(r.TEXTURE_2D,ft,qt,W[0].width,W[0].height);for(let Z=0,it=W.length;Z<it;Z++)Ut=W[Z],rt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ut.width,Ut.height,Ct,Jt,Ut.data):e.texImage2D(r.TEXTURE_2D,Z,qt,Ut.width,Ut.height,0,Ct,Jt,Ut.data);w.generateMipmaps=!1}else rt?(xt&&e.texStorage2D(r.TEXTURE_2D,ft,qt,Mt.width,Mt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Ct,Jt,Mt.data)):e.texImage2D(r.TEXTURE_2D,0,qt,Mt.width,Mt.height,0,Ct,Jt,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,qt,W[0].width,W[0].height,Mt.depth);for(let Z=0,it=W.length;Z<it;Z++)if(Ut=W[Z],w.format!==Oi)if(Ct!==null)if(rt){if(U)if(w.layerUpdates.size>0){let mt=Op(Ut.width,Ut.height,w.format,w.type);for(let _t of w.layerUpdates){let zt=Ut.data.subarray(_t*mt/Ut.data.BYTES_PER_ELEMENT,(_t+1)*mt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,_t,Ut.width,Ut.height,1,Ct,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Ut.width,Ut.height,Mt.depth,Ct,Ut.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,qt,Ut.width,Ut.height,Mt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Ut.width,Ut.height,Mt.depth,Ct,Jt,Ut.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,qt,Ut.width,Ut.height,Mt.depth,0,Ct,Jt,Ut.data)}else{rt&&xt&&e.texStorage2D(r.TEXTURE_2D,ft,qt,W[0].width,W[0].height);for(let Z=0,it=W.length;Z<it;Z++)Ut=W[Z],w.format!==Oi?Ct!==null?rt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,Ut.width,Ut.height,Ct,Ut.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,qt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ut.width,Ut.height,Ct,Jt,Ut.data):e.texImage2D(r.TEXTURE_2D,Z,qt,Ut.width,Ut.height,0,Ct,Jt,Ut.data)}else if(w.isDataArrayTexture)if(rt){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,qt,Mt.width,Mt.height,Mt.depth),U)if(w.layerUpdates.size>0){let Z=Op(Mt.width,Mt.height,w.format,w.type);for(let it of w.layerUpdates){let mt=Mt.data.subarray(it*Z/Mt.data.BYTES_PER_ELEMENT,(it+1)*Z/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,it,Mt.width,Mt.height,1,Ct,Jt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ct,Jt,Mt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,qt,Mt.width,Mt.height,Mt.depth,0,Ct,Jt,Mt.data);else if(w.isData3DTexture)rt?(xt&&e.texStorage3D(r.TEXTURE_3D,ft,qt,Mt.width,Mt.height,Mt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ct,Jt,Mt.data)):e.texImage3D(r.TEXTURE_3D,0,qt,Mt.width,Mt.height,Mt.depth,0,Ct,Jt,Mt.data);else if(w.isFramebufferTexture){if(xt)if(rt)e.texStorage2D(r.TEXTURE_2D,ft,qt,Mt.width,Mt.height);else{let Z=Mt.width,it=Mt.height;for(let mt=0;mt<ft;mt++)e.texImage2D(r.TEXTURE_2D,mt,qt,Z,it,0,Ct,Jt,null),Z>>=1,it>>=1}}else if(W.length>0){if(rt&&xt){let Z=At(W[0]);e.texStorage2D(r.TEXTURE_2D,ft,qt,Z.width,Z.height)}for(let Z=0,it=W.length;Z<it;Z++)Ut=W[Z],rt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ct,Jt,Ut):e.texImage2D(r.TEXTURE_2D,Z,qt,Ct,Jt,Ut);w.generateMipmaps=!1}else if(rt){if(xt){let Z=At(Mt);e.texStorage2D(r.TEXTURE_2D,ft,qt,Z.width,Z.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ct,Jt,Mt)}else e.texImage2D(r.TEXTURE_2D,0,qt,Ct,Jt,Mt);p(w)&&m(ot),Tt.__version=st.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function tt(I,w,J){if(w.image.length!==6)return;let ot=ht(I,w),lt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+J);let st=n.get(lt);if(lt.version!==st.__version||ot===!0){e.activeTexture(r.TEXTURE0+J);let Tt=Me.getPrimaries(Me.workingColorSpace),wt=w.colorSpace===Gr?null:Me.getPrimaries(w.colorSpace),Pt=w.colorSpace===Gr||Tt===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ee=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let it=0;it<6;it++)!ee&&!Mt?Ct[it]=_(w.image[it],!0,i.maxCubemapSize):Ct[it]=Mt?w.image[it].image:w.image[it],Ct[it]=Gt(w,Ct[it]);let Jt=Ct[0],qt=s.convert(w.format,w.colorSpace),Ut=s.convert(w.type),W=v(w.internalFormat,qt,Ut,w.colorSpace),rt=w.isVideoTexture!==!0,xt=st.__version===void 0||ot===!0,U=lt.dataReady,ft=E(w,Jt);ct(r.TEXTURE_CUBE_MAP,w);let Z;if(ee){rt&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,W,Jt.width,Jt.height);for(let it=0;it<6;it++){Z=Ct[it].mipmaps;for(let mt=0;mt<Z.length;mt++){let _t=Z[mt];w.format!==Oi?qt!==null?rt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,0,0,_t.width,_t.height,qt,_t.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,W,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,0,0,_t.width,_t.height,qt,Ut,_t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,W,_t.width,_t.height,0,qt,Ut,_t.data)}}}else{if(Z=w.mipmaps,rt&&xt){Z.length>0&&ft++;let it=At(Ct[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,W,it.width,it.height)}for(let it=0;it<6;it++)if(Mt){rt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ct[it].width,Ct[it].height,qt,Ut,Ct[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,W,Ct[it].width,Ct[it].height,0,qt,Ut,Ct[it].data);for(let mt=0;mt<Z.length;mt++){let zt=Z[mt].image[it].image;rt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,0,0,zt.width,zt.height,qt,Ut,zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,W,zt.width,zt.height,0,qt,Ut,zt.data)}}else{rt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,qt,Ut,Ct[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,W,qt,Ut,Ct[it]);for(let mt=0;mt<Z.length;mt++){let _t=Z[mt];rt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,0,0,qt,Ut,_t.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,W,qt,Ut,_t.image[it])}}}p(w)&&m(r.TEXTURE_CUBE_MAP),st.__version=lt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Q(I,w,J,ot,lt,st){let Tt=s.convert(J.format,J.colorSpace),wt=s.convert(J.type),Pt=v(J.internalFormat,Tt,wt,J.colorSpace),ee=n.get(w),Mt=n.get(J);if(Mt.__renderTarget=w,!ee.__hasExternalTextures){let Ct=Math.max(1,w.width>>st),Jt=Math.max(1,w.height>>st);lt===r.TEXTURE_3D||lt===r.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,Pt,Ct,Jt,w.depth,0,Tt,wt,null):e.texImage2D(lt,st,Pt,Ct,Jt,0,Tt,wt,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),B(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,lt,Mt.__webglTexture,0,ut(w)):(lt===r.TEXTURE_2D||lt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,lt,Mt.__webglTexture,st),e.bindFramebuffer(r.FRAMEBUFFER,null)}function K(I,w,J){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){let ot=w.depthTexture,lt=ot&&ot.isDepthTexture?ot.type:null,st=x(w.stencilBuffer,lt),Tt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=ut(w);B(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt,st,w.width,w.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,st,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,st,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,I)}else{let ot=w.textures;for(let lt=0;lt<ot.length;lt++){let st=ot[lt],Tt=s.convert(st.format,st.colorSpace),wt=s.convert(st.type),Pt=v(st.internalFormat,Tt,wt,st.colorSpace),ee=ut(w);J&&B(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,Pt,w.width,w.height):B(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,Pt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Pt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function gt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(w.depthTexture);ot.__renderTarget=w,(!ot.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let lt=ot.__webglTexture,st=ut(w);if(w.depthTexture.format===Zs)B(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0,st):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0);else if(w.depthTexture.format===Ks)B(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0,st):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function kt(I){let w=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",lt)};ot.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=ot}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");gt(w.__webglFramebuffer,I)}else if(J){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=r.createRenderbuffer(),K(w.__webglDepthbuffer[ot],I,!1);else{let lt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,st)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),K(w.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Dt(I,w,J){let ot=n.get(I);w!==void 0&&Q(ot.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&kt(I)}function Kt(I){let w=I.texture,J=n.get(I),ot=n.get(w);I.addEventListener("dispose",S);let lt=I.textures,st=I.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=w.version,o.memory.textures++),st){J.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[wt]=[];for(let Pt=0;Pt<w.mipmaps.length;Pt++)J.__webglFramebuffer[wt][Pt]=r.createFramebuffer()}else J.__webglFramebuffer[wt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let wt=0;wt<w.mipmaps.length;wt++)J.__webglFramebuffer[wt]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let wt=0,Pt=lt.length;wt<Pt;wt++){let ee=n.get(lt[wt]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&B(I)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let wt=0;wt<lt.length;wt++){let Pt=lt[wt];J.__webglColorRenderbuffer[wt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[wt]);let ee=s.convert(Pt.format,Pt.colorSpace),Mt=s.convert(Pt.type),Ct=v(Pt.internalFormat,ee,Mt,Pt.colorSpace,I.isXRRenderTarget===!0),Jt=ut(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,Ct,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,J.__webglColorRenderbuffer[wt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),K(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(st){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),ct(r.TEXTURE_CUBE_MAP,w);for(let wt=0;wt<6;wt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)Q(J.__webglFramebuffer[wt][Pt],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Pt);else Q(J.__webglFramebuffer[wt],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);p(w)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let wt=0,Pt=lt.length;wt<Pt;wt++){let ee=lt[wt],Mt=n.get(ee);e.bindTexture(r.TEXTURE_2D,Mt.__webglTexture),ct(r.TEXTURE_2D,ee),Q(J.__webglFramebuffer,I,ee,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,0),p(ee)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let wt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(wt,ot.__webglTexture),ct(wt,w),w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)Q(J.__webglFramebuffer[Pt],I,w,r.COLOR_ATTACHMENT0,wt,Pt);else Q(J.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,wt,0);p(w)&&m(wt),e.unbindTexture()}I.depthBuffer&&kt(I)}function at(I){let w=I.textures;for(let J=0,ot=w.length;J<ot;J++){let lt=w[J];if(p(lt)){let st=b(I),Tt=n.get(lt).__webglTexture;e.bindTexture(st,Tt),m(st),e.unbindTexture()}}}let nt=[],L=[];function St(I){if(I.samples>0){if(B(I)===!1){let w=I.textures,J=I.width,ot=I.height,lt=r.COLOR_BUFFER_BIT,st=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(I),wt=w.length>1;if(wt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=r.STENCIL_BUFFER_BIT)),wt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let ee=n.get(w[Pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,J,ot,0,0,J,ot,lt,r.NEAREST),l===!0&&(nt.length=0,L.length=0,nt.push(r.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(nt.push(st),L.push(st),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),wt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let ee=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,ee,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function ut(I){return Math.min(i.maxSamples,I.samples)}function B(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Gt(I,w){let J=I.colorSpace,ot=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Qs&&J!==Gr&&(Me.getTransfer(J)===Ae?(ot!==Oi||lt!==fr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function At(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=Y,this.setTexture3D=C,this.setTextureCube=R,this.rebindTextures=Dt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=B}function dw(r,t){function e(n,i=Gr){let s,o=Me.getTransfer(i);if(n===fr)return r.UNSIGNED_BYTE;if(n===uh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===yp)return r.BYTE;if(n===Mp)return r.SHORT;if(n===ha)return r.UNSIGNED_SHORT;if(n===ch)return r.INT;if(n===gs)return r.UNSIGNED_INT;if(n===dr)return r.FLOAT;if(n===fa)return r.HALF_FLOAT;if(n===Sp)return r.ALPHA;if(n===Tp)return r.RGB;if(n===Oi)return r.RGBA;if(n===wp)return r.LUMINANCE;if(n===Ep)return r.LUMINANCE_ALPHA;if(n===Zs)return r.DEPTH_COMPONENT;if(n===Ks)return r.DEPTH_STENCIL;if(n===Ap)return r.RED;if(n===fh)return r.RED_INTEGER;if(n===da)return r.RG;if(n===dh)return r.RG_INTEGER;if(n===ph)return r.RGBA_INTEGER;if(n===Wl||n===Xl||n===ql||n===Yl)if(o===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ql)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mh||n===gh||n===_h||n===xh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===mh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===yh||n===Mh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vh||n===yh)return o===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bh||n===Sh||n===Th||n===wh||n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Uh||n===Nh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ch)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Fh||n===Oh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zl)return o===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cp||n===Bh||n===zh||n===kh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var pw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mw=`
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

}`,$p=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Cn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:pw,fragmentShader:mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kp=class extends Or{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=new $p,p=e.getContextAttributes(),m=null,b=null,v=[],x=[],E=new Et,T=null,S=new hn;S.viewport=new Xe;let P=new hn;P.viewport=new Xe;let M=[S,P],y=new Ku,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let tt=v[O];return tt===void 0&&(tt=new ea,v[O]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(O){let tt=v[O];return tt===void 0&&(tt=new ea,v[O]=tt),tt.getGripSpace()},this.getHand=function(O){let tt=v[O];return tt===void 0&&(tt=new ea,v[O]=tt),tt.getHandSpace()};function V(O){let tt=x.indexOf(O.inputSource);if(tt===-1)return;let Q=v[tt];Q!==void 0&&(Q.update(O.inputSource,O.frame,c||o),Q.dispatchEvent({type:O.type,data:O.inputSource}))}function q(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",z);for(let O=0;O<v.length;O++){let tt=x[O];tt!==null&&(x[O]=null,v[O].disconnect(tt))}N=null,F=null,_.reset(),t.setRenderTarget(m),d=null,f=null,h=null,i=null,b=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",q),i.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,K=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?Ks:Zs,K=p.stencil?so:gs);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer(kt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ui(f.textureWidth,f.textureHeight,{format:Oi,type:fr,depthTexture:new Sl(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ui(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:fr,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(O){for(let tt=0;tt<O.removed.length;tt++){let Q=O.removed[tt],K=x.indexOf(Q);K>=0&&(x[K]=null,v[K].disconnect(Q))}for(let tt=0;tt<O.added.length;tt++){let Q=O.added[tt],K=x.indexOf(Q);if(K===-1){for(let kt=0;kt<v.length;kt++)if(kt>=x.length){x.push(Q),K=kt;break}else if(x[kt]===null){x[kt]=Q,K=kt;break}if(K===-1)break}let gt=v[K];gt&&gt.connect(Q)}}let Y=new G,C=new G;function R(O,tt,Q){Y.setFromMatrixPosition(tt.matrixWorld),C.setFromMatrixPosition(Q.matrixWorld);let K=Y.distanceTo(C),gt=tt.projectionMatrix.elements,kt=Q.projectionMatrix.elements,Dt=gt[14]/(gt[10]-1),Kt=gt[14]/(gt[10]+1),at=(gt[9]+1)/gt[5],nt=(gt[9]-1)/gt[5],L=(gt[8]-1)/gt[0],St=(kt[8]+1)/kt[0],ut=Dt*L,B=Dt*St,yt=K/(-L+St),Gt=yt*-L;if(tt.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Gt),O.translateZ(yt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),gt[10]===-1)O.projectionMatrix.copy(tt.projectionMatrix),O.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let At=Dt+yt,I=Kt+yt,w=ut-Gt,J=B+(K-Gt),ot=at*Kt/I*At,lt=nt*Kt/I*At;O.projectionMatrix.makePerspective(w,J,ot,lt,At,I),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function k(O,tt){tt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(tt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let tt=O.near,Q=O.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),y.near=P.near=S.near=tt,y.far=P.far=S.far=Q,(N!==y.near||F!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),N=y.near,F=y.far),S.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,y.layers.mask=S.layers.mask|P.layers.mask;let K=O.parent,gt=y.cameras;k(y,K);for(let kt=0;kt<gt.length;kt++)k(gt[kt],K);gt.length===2?R(y,S,P):y.projectionMatrix.copy(S.projectionMatrix),D(O,y,K)};function D(O,tt,Q){Q===null?O.matrix.copy(tt.matrixWorld):(O.matrix.copy(Q.matrixWorld),O.matrix.invert(),O.matrix.multiply(tt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(tt.projectionMatrix),O.projectionMatrixInverse.copy(tt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Cu*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let $=null;function ct(O,tt){if(u=tt.getViewerPose(c||o),g=tt,u!==null){let Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let K=!1;Q.length!==y.cameras.length&&(y.cameras.length=0,K=!0);for(let Dt=0;Dt<Q.length;Dt++){let Kt=Q[Dt],at=null;if(d!==null)at=d.getViewport(Kt);else{let L=h.getViewSubImage(f,Kt);at=L.viewport,Dt===0&&(t.setRenderTargetTextures(b,L.colorTexture,f.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(b))}let nt=M[Dt];nt===void 0&&(nt=new hn,nt.layers.enable(Dt),nt.viewport=new Xe,M[Dt]=nt),nt.matrix.fromArray(Kt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Kt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(at.x,at.y,at.width,at.height),Dt===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),K===!0&&y.cameras.push(nt)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Dt=h.getDepthInformation(Q[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let Q=0;Q<v.length;Q++){let K=x[Q],gt=v[Q];K!==null&&gt!==void 0&&gt.update(K,tt,c||o)}$&&$(O,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let ht=new rx;ht.setAnimationLoop(ct),this.setAnimationLoop=function(O){$=O},this.dispose=function(){}}},lo=new Zi,gw=new Oe;function _w(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Lp(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),v=b.envMap,x=b.envMapRotation;v&&(p.envMap.value=v,lo.copy(x),lo.x*=-1,lo.y*=-1,lo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),p.envMapRotation.value.setFromMatrix4(gw.makeRotationFromEuler(lo)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xw(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let x=v.program;n.uniformBlockBinding(b,x)}function c(b,v){let x=i[b.id];x===void 0&&(g(b),x=u(b),i[b.id]=x,b.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(b,E);let T=t.render.frame;s[b.id]!==T&&(f(b),s[b.id]=T)}function u(b){let v=h();b.__bindingPointIndex=v;let x=r.createBuffer(),E=b.__size,T=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=i[b.id],x=b.uniforms,E=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let T=0,S=x.length;T<S;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,y=P.length;M<y;M++){let N=P[M];if(d(N,T,M,E)===!0){let F=N.__offset,V=Array.isArray(N.value)?N.value:[N.value],q=0;for(let z=0;z<V.length;z++){let Y=V[z],C=_(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,r.bufferSubData(r.UNIFORM_BUFFER,F+q,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,q),q+=C.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,v,x,E){let T=b.value,S=v+"_"+x;if(E[S]===void 0)return typeof T=="number"||typeof T=="boolean"?E[S]=T:E[S]=T.clone(),!0;{let P=E[S];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[S]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(b){let v=b.uniforms,x=0,E=16;for(let S=0,P=v.length;S<P;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,N=M.length;y<N;y++){let F=M[y],V=Array.isArray(F.value)?F.value:[F.value];for(let q=0,z=V.length;q<z;q++){let Y=V[q],C=_(Y),R=x%E,k=R%C.boundary,D=R+k;x+=k,D!==0&&E-D<C.storage&&(x+=E-D),F.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=C.storage}}}let T=x%E;return T>0&&(x+=E-T),b.__size=x,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function p(b){let v=b.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var qh=class{constructor(t={}){let{canvas:e=T_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=Vr,this.toneMappingExposure=1;let x=this,E=!1,T=0,S=0,P=null,M=-1,y=null,N=new Xe,F=new Xe,V=null,q=new me(0),z=0,Y=e.width,C=e.height,R=1,k=null,D=null,$=new Xe(0,0,Y,C),ct=new Xe(0,0,Y,C),ht=!1,O=new ra,tt=!1,Q=!1;this.transmissionResolutionScale=1;let K=new Oe,gt=new Oe,kt=new G,Dt=new Xe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function nt(){return P===null?R:1}let L=n;function St(A,X){return e.getContext(A,X)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qu}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let X="webgl2";if(L=St(X,A),L===null)throw St(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ut,B,yt,Gt,At,I,w,J,ot,lt,st,Tt,wt,Pt,ee,Mt,Ct,Jt,qt,Ut,W,rt,xt,U;function ft(){ut=new FS(L),ut.init(),rt=new dw(L,ut),B=new RS(L,ut,t,rt),yt=new hw(L,ut),B.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Gt=new zS(L),At=new QT,I=new fw(L,ut,yt,At,B,rt,Gt),w=new IS(x),J=new NS(x),ot=new Xy(L),xt=new AS(L,ot),lt=new OS(L,ot,Gt,xt),st=new VS(L,lt,ot,Gt),qt=new kS(L,B,I),Mt=new PS(At),Tt=new KT(x,w,J,ut,B,xt,Mt),wt=new _w(x,At),Pt=new tw,ee=new ow(ut),Jt=new ES(x,w,J,yt,st,d,l),Ct=new cw(x,st,B),U=new xw(L,Gt,B,yt),Ut=new CS(L,ut,Gt),W=new BS(L,ut,Gt),Gt.programs=Tt.programs,x.capabilities=B,x.extensions=ut,x.properties=At,x.renderLists=Pt,x.shadowMap=Ct,x.state=yt,x.info=Gt}ft();let Z=new Kp(x,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(A){A!==void 0&&(R=A,this.setSize(Y,C,!1))},this.getSize=function(A){return A.set(Y,C)},this.setSize=function(A,X,et=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,C=X,e.width=Math.floor(A*R),e.height=Math.floor(X*R),et===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Y*R,C*R).floor()},this.setDrawingBufferSize=function(A,X,et){Y=A,C=X,R=et,e.width=Math.floor(A*et),e.height=Math.floor(X*et),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy($)},this.setViewport=function(A,X,et,j){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,X,et,j),yt.viewport(N.copy($).multiplyScalar(R).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,X,et,j){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,X,et,j),yt.scissor(F.copy(ct).multiplyScalar(R).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){yt.setScissorTest(ht=A)},this.setOpaqueSort=function(A){k=A},this.setTransparentSort=function(A){D=A},this.getClearColor=function(A){return A.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,et=!0){let j=0;if(A){let H=!1;if(P!==null){let dt=P.texture.format;H=dt===ph||dt===dh||dt===fh}if(H){let dt=P.texture.type,Lt=dt===fr||dt===gs||dt===ha||dt===so||dt===uh||dt===hh,Ft=Jt.getClearColor(),Bt=Jt.getClearAlpha(),$t=Ft.r,Qt=Ft.g,Zt=Ft.b;Lt?(g[0]=$t,g[1]=Qt,g[2]=Zt,g[3]=Bt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=$t,_[1]=Qt,_[2]=Zt,_[3]=Bt,L.clearBufferiv(L.COLOR,0,_))}else j|=L.COLOR_BUFFER_BIT}X&&(j|=L.DEPTH_BUFFER_BIT),et&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Jt.dispose(),Pt.dispose(),ee.dispose(),At.dispose(),w.dispose(),J.dispose(),st.dispose(),xt.dispose(),U.dispose(),Tt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",vt),Z.removeEventListener("sessionend",Xt),Ot.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Gt.autoReset,X=Ct.enabled,et=Ct.autoUpdate,j=Ct.needsUpdate,H=Ct.type;ft(),Gt.autoReset=A,Ct.enabled=X,Ct.autoUpdate=et,Ct.needsUpdate=j,Ct.type=H}function _t(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function zt(A){let X=A.target;X.removeEventListener("dispose",zt),Rt(X)}function Rt(A){Yt(A),At.remove(A)}function Yt(A){let X=At.get(A).programs;X!==void 0&&(X.forEach(function(et){Tt.releaseProgram(et)}),A.isShaderMaterial&&Tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,et,j,H,dt){X===null&&(X=Kt);let Lt=H.isMesh&&H.matrixWorld.determinant()<0,Ft=ln(A,X,et,j,H);yt.setMaterial(j,Lt);let Bt=et.index,$t=1;if(j.wireframe===!0){if(Bt=lt.getWireframeAttribute(et),Bt===void 0)return;$t=2}let Qt=et.drawRange,Zt=et.attributes.position,ne=Qt.start*$t,ye=(Qt.start+Qt.count)*$t;dt!==null&&(ne=Math.max(ne,dt.start*$t),ye=Math.min(ye,(dt.start+dt.count)*$t)),Bt!==null?(ne=Math.max(ne,0),ye=Math.min(ye,Bt.count)):Zt!=null&&(ne=Math.max(ne,0),ye=Math.min(ye,Zt.count));let Ye=ye-ne;if(Ye<0||Ye===1/0)return;xt.setup(H,j,Ft,et,Bt);let Ze,be=Ut;if(Bt!==null&&(Ze=ot.get(Bt),be=W,be.setIndex(Ze)),H.isMesh)j.wireframe===!0?(yt.setLineWidth(j.wireframeLinewidth*nt()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(H.isLine){let jt=j.linewidth;jt===void 0&&(jt=1),yt.setLineWidth(jt*nt()),H.isLineSegments?be.setMode(L.LINES):H.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else H.isPoints?be.setMode(L.POINTS):H.isSprite&&be.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let jt=H._multiDrawStarts,bn=H._multiDrawCounts,we=H._multiDrawCount,Vi=Bt?ot.get(Bt).bytesPerElement:1,po=At.get(j).currentProgram.getUniforms();for(let hi=0;hi<we;hi++)po.setValue(L,"_gl_DrawID",hi),be.render(jt[hi]/Vi,bn[hi])}else if(H.isInstancedMesh)be.renderInstances(ne,Ye,H.count);else if(et.isInstancedBufferGeometry){let jt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,bn=Math.min(et.instanceCount,jt);be.renderInstances(ne,Ye,bn)}else be.render(ne,Ye)};function pt(A,X,et){A.transparent===!0&&A.side===ui&&A.forceSinglePass===!1?(A.side=ei,A.needsUpdate=!0,le(A,X,et),A.side=Fr,A.needsUpdate=!0,le(A,X,et),A.side=ui):le(A,X,et)}this.compile=function(A,X,et=null){et===null&&(et=A),m=ee.get(et),m.init(X),v.push(m),et.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==et&&A.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let j=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Lt=0;Lt<dt.length;Lt++){let Ft=dt[Lt];pt(Ft,et,H),j.add(Ft)}else pt(dt,et,H),j.add(dt)}),m=v.pop(),j},this.compileAsync=function(A,X,et=null){let j=this.compile(A,X,et);return new Promise(H=>{function dt(){if(j.forEach(function(Lt){At.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){H(A);return}setTimeout(dt,10)}ut.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let bt=null;function It(A){bt&&bt(A)}function vt(){Ot.stop()}function Xt(){Ot.start()}let Ot=new rx;Ot.setAnimationLoop(It),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(A){bt=A,Z.setAnimationLoop(A),A===null?Ot.stop():Ot.start()},Z.addEventListener("sessionstart",vt),Z.addEventListener("sessionend",Xt),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(X),X=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,X,P),m=ee.get(A,v.length),m.init(X),v.push(m),gt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O.setFromProjectionMatrix(gt),Q=this.localClippingEnabled,tt=Mt.init(this.clippingPlanes,Q),p=Pt.get(A,b.length),p.init(),b.push(p),Z.enabled===!0&&Z.isPresenting===!0){let dt=x.xr.getDepthSensingMesh();dt!==null&&Vt(dt,X,-1/0,x.sortObjects)}Vt(A,X,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(k,D),at=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,at&&Jt.addToRenderList(p,A),this.info.render.frame++,tt===!0&&Mt.beginShadows();let et=m.state.shadowsArray;Ct.render(et,A,X),tt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,H=p.transmissive;if(m.setupLights(),X.isArrayCamera){let dt=X.cameras;if(H.length>0)for(let Lt=0,Ft=dt.length;Lt<Ft;Lt++){let Bt=dt[Lt];Wt(j,H,A,Bt)}at&&Jt.render(A);for(let Lt=0,Ft=dt.length;Lt<Ft;Lt++){let Bt=dt[Lt];te(p,A,Bt,Bt.viewport)}}else H.length>0&&Wt(j,H,A,X),at&&Jt.render(A),te(p,A,X);P!==null&&S===0&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(x,A,X),xt.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],tt===!0&&Mt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Vt(A,X,et,j){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)et=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||O.intersectsSprite(A)){j&&Dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let Lt=st.update(A),Ft=A.material;Ft.visible&&p.push(A,Lt,Ft,et,Dt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||O.intersectsObject(A))){let Lt=st.update(A),Ft=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Dt.copy(A.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Dt.copy(Lt.boundingSphere.center)),Dt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Ft)){let Bt=Lt.groups;for(let $t=0,Qt=Bt.length;$t<Qt;$t++){let Zt=Bt[$t],ne=Ft[Zt.materialIndex];ne&&ne.visible&&p.push(A,Lt,ne,et,Dt.z,Zt)}}else Ft.visible&&p.push(A,Lt,Ft,et,Dt.z,null)}}let dt=A.children;for(let Lt=0,Ft=dt.length;Lt<Ft;Lt++)Vt(dt[Lt],X,et,j)}function te(A,X,et,j){let H=A.opaque,dt=A.transmissive,Lt=A.transparent;m.setupLightsView(et),tt===!0&&Mt.setGlobalState(x.clippingPlanes,et),j&&yt.viewport(N.copy(j)),H.length>0&&oe(H,X,et),dt.length>0&&oe(dt,X,et),Lt.length>0&&oe(Lt,X,et),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Wt(A,X,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Ui(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?fa:fr,minFilter:ms,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let dt=m.state.transmissionRenderTarget[j.id],Lt=j.viewport||N;dt.setSize(Lt.z*x.transmissionResolutionScale,Lt.w*x.transmissionResolutionScale);let Ft=x.getRenderTarget();x.setRenderTarget(dt),x.getClearColor(q),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),at&&Jt.render(et);let Bt=x.toneMapping;x.toneMapping=Vr;let $t=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),tt===!0&&Mt.setGlobalState(x.clippingPlanes,j),oe(A,et,j),I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Zt=0,ne=X.length;Zt<ne;Zt++){let ye=X[Zt],Ye=ye.object,Ze=ye.geometry,be=ye.material,jt=ye.group;if(be.side===ui&&Ye.layers.test(j.layers)){let bn=be.side;be.side=ei,be.needsUpdate=!0,ge(Ye,et,j,Ze,be,jt),be.side=bn,be.needsUpdate=!0,Qt=!0}}Qt===!0&&(I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt))}x.setRenderTarget(Ft),x.setClearColor(q,z),$t!==void 0&&(j.viewport=$t),x.toneMapping=Bt}function oe(A,X,et){let j=X.isScene===!0?X.overrideMaterial:null;for(let H=0,dt=A.length;H<dt;H++){let Lt=A[H],Ft=Lt.object,Bt=Lt.geometry,$t=j===null?Lt.material:j,Qt=Lt.group;Ft.layers.test(et.layers)&&ge(Ft,X,et,Bt,$t,Qt)}}function ge(A,X,et,j,H,dt){A.onBeforeRender(x,X,et,j,H,dt),A.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,X,et,j,A,dt),H.transparent===!0&&H.side===ui&&H.forceSinglePass===!1?(H.side=ei,H.needsUpdate=!0,x.renderBufferDirect(et,X,j,H,A,dt),H.side=Fr,H.needsUpdate=!0,x.renderBufferDirect(et,X,j,H,A,dt),H.side=ui):x.renderBufferDirect(et,X,j,H,A,dt),A.onAfterRender(x,X,et,j,H,dt)}function le(A,X,et){X.isScene!==!0&&(X=Kt);let j=At.get(A),H=m.state.lights,dt=m.state.shadowsArray,Lt=H.state.version,Ft=Tt.getParameters(A,H.state,dt,X,et),Bt=Tt.getProgramCacheKey(Ft),$t=j.programs;j.environment=A.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(A.isMeshStandardMaterial?J:w).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",zt),$t=new Map,j.programs=$t);let Qt=$t.get(Bt);if(Qt!==void 0){if(j.currentProgram===Qt&&j.lightsStateVersion===Lt)return ce(A,Ft),Qt}else Ft.uniforms=Tt.getUniforms(A),A.onBeforeCompile(Ft,x),Qt=Tt.acquireProgram(Ft,Bt),$t.set(Bt,Qt),j.uniforms=Ft.uniforms;let Zt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),ce(A,Ft),j.needsLights=_n(A),j.lightsStateVersion=Lt,j.needsLights&&(Zt.ambientLightColor.value=H.state.ambient,Zt.lightProbe.value=H.state.probe,Zt.directionalLights.value=H.state.directional,Zt.directionalLightShadows.value=H.state.directionalShadow,Zt.spotLights.value=H.state.spot,Zt.spotLightShadows.value=H.state.spotShadow,Zt.rectAreaLights.value=H.state.rectArea,Zt.ltc_1.value=H.state.rectAreaLTC1,Zt.ltc_2.value=H.state.rectAreaLTC2,Zt.pointLights.value=H.state.point,Zt.pointLightShadows.value=H.state.pointShadow,Zt.hemisphereLights.value=H.state.hemi,Zt.directionalShadowMap.value=H.state.directionalShadowMap,Zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Zt.spotShadowMap.value=H.state.spotShadowMap,Zt.spotLightMatrix.value=H.state.spotLightMatrix,Zt.spotLightMap.value=H.state.spotLightMap,Zt.pointShadowMap.value=H.state.pointShadowMap,Zt.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Qt,j.uniformsList=null,Qt}function _e(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=ga.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ce(A,X){let et=At.get(A);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function ln(A,X,et,j,H){X.isScene!==!0&&(X=Kt),I.resetTextureUnits();let dt=X.fog,Lt=j.isMeshStandardMaterial?X.environment:null,Ft=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qs,Bt=(j.isMeshStandardMaterial?J:w).get(j.envMap||Lt),$t=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Qt=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Zt=!!et.morphAttributes.position,ne=!!et.morphAttributes.normal,ye=!!et.morphAttributes.color,Ye=Vr;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ye=x.toneMapping);let Ze=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,be=Ze!==void 0?Ze.length:0,jt=At.get(j),bn=m.state.lights;if(tt===!0&&(Q===!0||A!==y)){let Xn=A===y&&j.id===M;Mt.setState(j,A,Xn)}let we=!1;j.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==bn.state.version||jt.outputColorSpace!==Ft||H.isBatchedMesh&&jt.batching===!1||!H.isBatchedMesh&&jt.batching===!0||H.isBatchedMesh&&jt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&jt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&jt.instancing===!1||!H.isInstancedMesh&&jt.instancing===!0||H.isSkinnedMesh&&jt.skinning===!1||!H.isSkinnedMesh&&jt.skinning===!0||H.isInstancedMesh&&jt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&jt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&jt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&jt.instancingMorph===!1&&H.morphTexture!==null||jt.envMap!==Bt||j.fog===!0&&jt.fog!==dt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Mt.numPlanes||jt.numIntersection!==Mt.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==Qt||jt.morphTargets!==Zt||jt.morphNormals!==ne||jt.morphColors!==ye||jt.toneMapping!==Ye||jt.morphTargetsCount!==be)&&(we=!0):(we=!0,jt.__version=j.version);let Vi=jt.currentProgram;we===!0&&(Vi=le(j,X,H));let po=!1,hi=!1,Sa=!1,Ne=Vi.getUniforms(),Si=jt.uniforms;if(yt.useProgram(Vi.program)&&(po=!0,hi=!0,Sa=!0),j.id!==M&&(M=j.id,hi=!0),po||y!==A){yt.buffers.depth.getReversed()?(K.copy(A.projectionMatrix),E_(K),A_(K),Ne.setValue(L,"projectionMatrix",K)):Ne.setValue(L,"projectionMatrix",A.projectionMatrix),Ne.setValue(L,"viewMatrix",A.matrixWorldInverse);let ii=Ne.map.cameraPosition;ii!==void 0&&ii.setValue(L,kt.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&Ne.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ne.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,hi=!0,Sa=!0)}if(H.isSkinnedMesh){Ne.setOptional(L,H,"bindMatrix"),Ne.setOptional(L,H,"bindMatrixInverse");let Xn=H.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Ne.setValue(L,"boneTexture",Xn.boneTexture,I))}H.isBatchedMesh&&(Ne.setOptional(L,H,"batchingTexture"),Ne.setValue(L,"batchingTexture",H._matricesTexture,I),Ne.setOptional(L,H,"batchingIdTexture"),Ne.setValue(L,"batchingIdTexture",H._indirectTexture,I),Ne.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Ne.setValue(L,"batchingColorTexture",H._colorsTexture,I));let Ti=et.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&qt.update(H,et,Vi),(hi||jt.receiveShadow!==H.receiveShadow)&&(jt.receiveShadow=H.receiveShadow,Ne.setValue(L,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Si.envMap.value=Bt,Si.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(Si.envMapIntensity.value=X.environmentIntensity),hi&&(Ne.setValue(L,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&Te(Si,Sa),dt&&j.fog===!0&&wt.refreshFogUniforms(Si,dt),wt.refreshMaterialUniforms(Si,j,R,C,m.state.transmissionRenderTarget[A.id]),ga.upload(L,_e(jt),Si,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ga.upload(L,_e(jt),Si,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ne.setValue(L,"center",H.center),Ne.setValue(L,"modelViewMatrix",H.modelViewMatrix),Ne.setValue(L,"normalMatrix",H.normalMatrix),Ne.setValue(L,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Xn=j.uniformsGroups;for(let ii=0,df=Xn.length;ii<df;ii++){let bs=Xn[ii];U.update(bs,Vi),U.bind(bs,Vi)}}return Vi}function Te(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function _n(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,X,et){At.get(A.texture).__webglTexture=X,At.get(A.depthTexture).__webglTexture=et;let j=At.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=et===void 0,j.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){let et=At.get(A);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0};let Wn=L.createFramebuffer();this.setRenderTarget=function(A,X=0,et=0){P=A,T=X,S=et;let j=!0,H=null,dt=!1,Lt=!1;if(A){let Bt=At.get(A);if(Bt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Bt.__hasExternalTextures)I.rebindTextures(A,At.get(A.texture).__webglTexture,At.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(Bt.__boundDepthTexture!==Zt){if(Zt!==null&&At.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Lt=!0);let Qt=At.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?H=Qt[X][et]:H=Qt[X],dt=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?H=At.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?H=Qt[et]:H=Qt,N.copy(A.viewport),F.copy(A.scissor),V=A.scissorTest}else N.copy($).multiplyScalar(R).floor(),F.copy(ct).multiplyScalar(R).floor(),V=ht;if(et!==0&&(H=Wn),yt.bindFramebuffer(L.FRAMEBUFFER,H)&&j&&yt.drawBuffers(A,H),yt.viewport(N),yt.scissor(F),yt.setScissorTest(V),dt){let Bt=At.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,Bt.__webglTexture,et)}else if(Lt){let Bt=At.get(A.texture),$t=X;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.__webglTexture,et,$t)}else if(A!==null&&et!==0){let Bt=At.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bt.__webglTexture,et)}M=-1},this.readRenderTargetPixels=function(A,X,et,j,H,dt,Lt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){yt.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let Bt=A.texture,$t=Bt.format,Qt=Bt.type;if(!B.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-j&&et>=0&&et<=A.height-H&&L.readPixels(X,et,j,H,rt.convert($t),rt.convert(Qt),dt)}finally{let Bt=P!==null?At.get(P).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,X,et,j,H,dt,Lt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){let Bt=A.texture,$t=Bt.format,Qt=Bt.type;if(!B.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-j&&et>=0&&et<=A.height-H){yt.bindFramebuffer(L.FRAMEBUFFER,Ft);let Zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(X,et,j,H,rt.convert($t),rt.convert(Qt),0);let ne=P!==null?At.get(P).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ne);let ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await w_(L,ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(Zt),L.deleteSync(ye),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,et=0){A.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);let j=Math.pow(2,-et),H=Math.floor(A.image.width*j),dt=Math.floor(A.image.height*j),Lt=X!==null?X.x:0,Ft=X!==null?X.y:0;I.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,et,0,0,Lt,Ft,H,dt),yt.unbindTexture()};let ke=L.createFramebuffer(),Ve=L.createFramebuffer();this.copyTextureToTexture=function(A,X,et=null,j=null,H=0,dt=null){A.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],X=arguments[2],dt=arguments[3]||0,et=null),dt===null&&(H!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=H,H=0):dt=0);let Lt,Ft,Bt,$t,Qt,Zt,ne,ye,Ye,Ze=A.isCompressedTexture?A.mipmaps[dt]:A.image;if(et!==null)Lt=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Bt=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,Qt=et.min.y,Zt=et.isBox3?et.min.z:0;else{let Ti=Math.pow(2,-H);Lt=Math.floor(Ze.width*Ti),Ft=Math.floor(Ze.height*Ti),A.isDataArrayTexture?Bt=Ze.depth:A.isData3DTexture?Bt=Math.floor(Ze.depth*Ti):Bt=1,$t=0,Qt=0,Zt=0}j!==null?(ne=j.x,ye=j.y,Ye=j.z):(ne=0,ye=0,Ye=0);let be=rt.convert(X.format),jt=rt.convert(X.type),bn;X.isData3DTexture?(I.setTexture3D(X,0),bn=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),bn=L.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),bn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let we=L.getParameter(L.UNPACK_ROW_LENGTH),Vi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),po=L.getParameter(L.UNPACK_SKIP_PIXELS),hi=L.getParameter(L.UNPACK_SKIP_ROWS),Sa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ze.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ze.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let Ne=A.isDataArrayTexture||A.isData3DTexture,Si=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Ti=At.get(A),Xn=At.get(X),ii=At.get(Ti.__renderTarget),df=At.get(Xn.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,ii.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,df.__webglFramebuffer);for(let bs=0;bs<Bt;bs++)Ne&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.get(A).__webglTexture,H,Zt+bs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.get(X).__webglTexture,dt,Ye+bs)),L.blitFramebuffer($t,Qt,Lt,Ft,ne,ye,Lt,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||At.has(A)){let Ti=At.get(A),Xn=At.get(X);yt.bindFramebuffer(L.READ_FRAMEBUFFER,ke),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ve);for(let ii=0;ii<Bt;ii++)Ne?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ti.__webglTexture,H,Zt+ii):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ti.__webglTexture,H),Si?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xn.__webglTexture,dt,Ye+ii):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xn.__webglTexture,dt),H!==0?L.blitFramebuffer($t,Qt,Lt,Ft,ne,ye,Lt,Ft,L.COLOR_BUFFER_BIT,L.NEAREST):Si?L.copyTexSubImage3D(bn,dt,ne,ye,Ye+ii,$t,Qt,Lt,Ft):L.copyTexSubImage2D(bn,dt,ne,ye,$t,Qt,Lt,Ft);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Si?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(bn,dt,ne,ye,Ye,Lt,Ft,Bt,be,jt,Ze.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(bn,dt,ne,ye,Ye,Lt,Ft,Bt,be,Ze.data):L.texSubImage3D(bn,dt,ne,ye,Ye,Lt,Ft,Bt,be,jt,Ze):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,ne,ye,Lt,Ft,be,jt,Ze.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,ne,ye,Ze.width,Ze.height,be,Ze.data):L.texSubImage2D(L.TEXTURE_2D,dt,ne,ye,Lt,Ft,be,jt,Ze);L.pixelStorei(L.UNPACK_ROW_LENGTH,we),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,po),L.pixelStorei(L.UNPACK_SKIP_ROWS,hi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sa),dt===0&&X.generateMipmaps&&L.generateMipmap(bn),yt.unbindTexture()},this.copyTextureToTexture3D=function(A,X,et=null,j=null,H=0){return A.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,j=arguments[1]||null,A=arguments[2],X=arguments[3],H=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,et,j,H)},this.initRenderTarget=function(A){At.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){T=0,S=0,P=null,yt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function vw(){let t=new Uint8Array(262144),e=313;for(let i=0;i<t.length;i++)e=Math.imul(1664525,e)+1013904223>>>0,t[i]=e>>>24;let n=new Ji(t,256,256);return n.wrapS=n.wrapT=us,n.generateMipmaps=!0,n.minFilter=Hl,n.magFilter=zn,n.needsUpdate=!0,n}var yw=`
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
 }`;function cx(r,t,e){let n=new Li;r.add(n);let i={grain:{value:vw()}};for(let p of["travel","velocity","clearance","noseGap","unfold"])i[p]={value:0};let s=new kn({uniforms:i,vertexShader:`varying vec3 field;
   void main(){field=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(field,1.);}`,fragmentShader:yw,transparent:!0,depthWrite:!1});i.fade={value:0};let o=new Qe(new fs(210,94),s);o.rotation.x=-Math.PI/2,o.position.z=18,o.renderOrder=1,n.add(o),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,t.shadowMap.type=ju;let a=matchMedia("(max-width:700px)").matches?768:1280;e.castShadow=!0,e.shadow.mapSize.set(a,a),Object.assign(e.shadow.camera,{left:-16,right:16,top:15,bottom:-15,near:.1,far:42}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-24e-5,e.shadow.normalBias=.024;let l=new Ul({color:1450041,transparent:!0,depthWrite:!1}),c=new Qe(o.geometry,l);c.rotation.copy(o.rotation),c.position.copy(o.position),c.receiveShadow=!0,c.renderOrder=2,n.add(c);let u=new kn({uniforms:{grain:i.grain,age:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;uniform float age;uniform sampler2D grain;
     void main(){
       vec2 uv=st-vec2(.55,.46);
       float noise=texture2D(grain,.029*st+age*.01).r*.76+texture2D(grain,.075*st-age*.018).b*.24;
       float m=1.-smoothstep(.03,.455,length(uv+vec2(.068,.214)*(noise-.5)));
       gl_FragColor=vec4(.867,.918,.986,m*(.61+.37*noise)*smoothstep(.0,.104,age)*(1.-smoothstep(.13,.95,age)));
     }`}),h=[-1,1].map(p=>{let m=new Qe(new fs(1,1),u);return m.position.z=p*1.91+.35,m.renderOrder=3,n.add(m),m}),f=[],d=new cr({color:16773839,transparent:!0}),g=new cr({color:9920809,transparent:!0});for(let p of[-1,1])for(let m=0;m<5;m++){let b=new Li;b.position.z=p*15.33;let v=new Qe(new Br(.048,.098,.14,8),g);v.position.y=.07,b.add(v);let x=new Qe(new zr(.069,10,7),d);x.position.y=.174,b.add(x),n.add(b),f.push({group:b,j:m})}let _="";return({shadowOnly:p=!1,landing:m=0,lift:b=0,compression:v=0,fade:x=0,distance:E=0,speed:T=0,alt:S=0,pitch:P=0,smoke:M=0,open:y=0})=>{let N=[P,v,m,b,y].join("/");x>.001&&N!==_&&(t.shadowMap.needsUpdate=!0,_=N),n.visible=x>1e-4,o.visible=!p,d.opacity=g.opacity=x;for(let{group:F,j:V}of f)F.visible=!p,F.position.x=(V-2)*19+(4.5-E)%19,F.scale.x=1+4*T;n.position.y=-2.42-S,i.fade.value=x,i.travel.value=E,i.velocity.value=T,i.clearance.value=S,i.noseGap.value=Math.max(0,10.75*Math.sin(P)),i.unfold.value=y**7,l.opacity=x*.57*Math.exp(-.155*S),u.uniforms.age.value=M;for(let F of h)F.visible=M>0&&M<1,F.position.x=-1.37-12.8*M,F.position.y=.19+.86*M,F.scale.set(1.16+21.4*M,.47+2.24*M,1)}}var $l=new G;function Bi(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;$l.copy(t),$l[n]=0,$l.normalize();let c=.5*o/(o+a),u=1-$l.angleTo(r)/l;return Math.sign($l[e])===1?u*c:a/(o+a)+c+c*(1-u)}var xa=class extends Ni{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new G,l=new G,c=new G(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new G,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=Bi(g,l,"z","y",s,n),f[m+1]=1-Bi(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[m+0]=1-Bi(g,l,"z","y",s,n),f[m+1]=1-Bi(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[m+0]=1-Bi(g,l,"x","z",s,t),f[m+1]=Bi(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Bi(g,l,"x","z",s,t),f[m+1]=1-Bi(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Bi(g,l,"x","y",s,t),f[m+1]=1-Bi(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[m+0]=Bi(g,l,"x","y",s,t),f[m+1]=1-Bi(g,l,"y","x",s,e);break}}};function Zh(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new an,c=0;for(let u=0;u<r.length;++u){let h=r[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=r[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=ux(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=ux(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ux(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new fn(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var je=Math.PI,mn=Math.cos,Mn=Math.sin,Kl=(...r)=>new G(...r),va=r=>Math.max(0,Math.min(1,r));function hx(r){let t=new qh({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=new js,n=new hn(30,1,.035,240);function i(W){let rt=new Li;return W.add(rt),rt}let s=i(e),o=i(s),a=i(s),l=i(s),c=i(s),u=i(s),h=document.createElement("canvas");h.width=1024,h.height=512;let f=h.getContext("2d"),d=f.createLinearGradient(0,0,0,512);["#225598","#4a8fd9","#b3d9ff","#f3f6ff","#fcffff","#66799a","#283a57","#c5c6ce","#656975","#434757"].forEach((W,rt)=>d.addColorStop([0,.27,.408,.468,.495,.501,.53,.584,.741,1][rt],W)),f.fillStyle=d,f.fillRect(0,0,1024,512);for(let[W,rt,xt,U]of[[98,129,54,99],[71,88,80,17],[748,144,183,21],[687,225,7,41],[409,89,218,24],[35,219,493,7]])f.fillStyle="#fff",f.fillRect(W,rt,xt,U);let g=new sa(h);g.mapping=ua,g.colorSpace=An,e.environment=g,e.environmentIntensity=.68;let _=new Bl(16775405,10990799,.87);e.add(_);let p=new ca(16773340,2.19);p.position.set(5,13,7),e.add(p);let m=new ca(13034495,1.37);m.position.set(2,2,-6),e.add(m);let b=[],v=[],x=[],E=[],T=(W,rt=.25,xt=.29)=>new Nl({color:W,metalness:rt,roughness:xt,side:ui}),S=T(16776437,.235,.245),P=T(13292507,.79,.155),M=T(593948,.4,.44),y=T(14549023,.32,.215),N=T(8913684),F=T(16119023,.95,.135),V=T(5002076),q=T(464164,.68,.11),z=T(7815717,.12,.24),Y=T(15909242,.83,.22),C=T(15323051,.02,.74),R=T(16772046,.05,.62),k=T(1319735,.06,.92),D=T(1316123,.03,.81),$=new Ji(new Uint8Array([18,29,43,255]),1,1);$.needsUpdate=!0;let ct={value:$};q.onBeforeCompile=W=>{W.uniforms.cabinMap=ct,W.vertexShader=`varying vec3 pane;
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
   `)};function ht(W,rt,xt,U=0,ft=0,Z=0){let it=new Qe(rt,xt);return it.position.set(U,ft,Z),W.add(it),it}let O=(W,rt,xt,U,ft,Z,it,mt,_t=0)=>ht(W,_t?new xa(Z,it,mt,1,_t):new Ni(Z,it,mt),rt,xt,U,ft),tt=(W,rt,xt,U,ft,Z,it,mt)=>{let _t=ht(W,new zr(1,28,16),rt,xt,U,ft);return _t.scale.set(Z,it,mt),_t};function Q(W,rt,xt,U,ft,Z=ft,it=14){let mt=Kl(...U).sub(Kl(...xt)),_t=Kl(...xt).addScaledVector(mt,.5),zt=ht(W,new Br(Z,ft,mt.length(),it),rt,..._t.toArray());return zt.quaternion.setFromUnitVectors(Kl(0,1,0),mt.normalize()),zt}function K(W,rt,xt,U,ft){let Z=[],it=[];for(let _t=0;_t<=U;_t++)for(let zt=0;zt<=xt;zt++){Z.push(...ft(zt/xt,_t/U));let Rt=_t*(xt+1)+zt;_t&&zt&&it.push(Rt-1,Rt-xt-2,Rt,Rt,Rt-xt-2,Rt-xt-1)}let mt=new an;return mt.setAttribute("position",new Ce(Z,3)),mt.setIndex(it),mt.computeVertexNormals(),ht(W,mt,rt)}let gt=[[-12.45,.05,.56],[-12.33,.17,.54],[-11.9,.29,.49],[-10,.64,.34],[-8,.98,.15],[-6,1.205,.028],[-5,1.25,0],[7.7,1.25,0],[8.16,1.235,-.009],[8.68,1.19,-.033],[9.1,1.116,-.085],[9.55,1.014,-.16],[10,.898,-.249],[10.5,.752,-.315],[11,.611,-.366],[11.45,.458,-.409],[11.84,.279,-.43],[12.04,.162,-.433],[12.143,.069,-.43],[12.17,.001,-.43]];function kt(W){let rt=1;for(;rt<gt.length-1&&W>gt[rt][0];)rt++;let[xt,U,ft]=gt[rt-1],[Z,it,mt]=gt[rt],_t=va((W-xt)/(Z-xt));return[U+(it-U)*_t,ft+(mt-ft)*_t]}function Dt(W,rt,xt=0){let[U,ft]=kt(W);return[W,ft+(U+xt)*mn(rt),(U+xt)*Mn(rt)]}function Kt(W,rt,xt,U){let[ft,Z]=kt(W);return[W,rt,xt*(Math.sqrt(Math.max(1e-5,ft*ft-(rt-Z)**2))+U)]}let at=S.clone(),nt=(W,rt,xt,U)=>K(W,at,rt.length-1,80,(ft,Z)=>Dt(rt[Math.round(ft*(rt.length-1))][0],xt+(U-xt)*Z));nt(o,gt.slice(0,7),0,je*2),nt(o,gt.slice(7),0,je*2);let L=gt.slice(6,8);nt(o,L,1.83,je*2-1.83),nt(a,L,-1.83,1.83);let St=T(6881302,.38,.26),ut=T(3359833,.45,.19),B=T(9475228,.46,.35),yt=W=>1.83+.48*va((W+6.7)/18.6)+.18*Mn(je*va((W+5.6)/17))+.22*va((-W-6)/6);for(let W of[-1,1]){let xt=function(Rt,Yt){let pt=(bt,It,vt,Xt,Ot=1)=>K(bt,It,Rt.length-1,32,(Vt,te)=>{let[Wt,oe,ge,le,_e,ce]=Rt[Math.round(Vt*(Rt.length-1))],ln=vt+te*(Xt-vt),Te=Mn(ln)*_e*Ot*(1+.43*mn(ln));return[Wt+le*(mn(ln)-1)*.5,oe+Te*mn(ce||0),W*(ge-Te*Mn(ce||0))]});pt(o,Yt,0,je*2),pt(o,F,-.51,.51,1.05),pt(o,P,2.26,2.3,1.035)},_t=function(Rt,Yt){K(o,Rt,Yt.length-1,64,(pt,bt)=>{let[It,vt]=Yt[Math.round(pt*(Yt.length-1))];return[It,it+vt*mn(2*je*bt),Z+vt*Mn(2*je*bt)]})};for(let[Rt,Yt,pt]of[[y,0,.174],[St,.174,1],[F,-.017,-.008]])K(o,Rt,158,pt===1?24:5,(bt,It)=>{let vt=-12.35+24.38*bt,Xt=yt(vt);return Dt(vt,W*(Xt+(je-Xt)*(Yt+It*(pt-Yt))),.013)});K(o,B,1,60,(Rt,Yt)=>Dt(10.92+.018*Rt-.31*mn(Yt*je),Yt*je*W,.012));let rt=(Rt,Yt,pt,bt,It,vt,Xt,Ot=.66)=>K(Rt,Yt,76,5,(Vt,te)=>{let Wt=2*je*Vt,oe=mn(Wt),ge=Mn(Wt);return Kt(pt+te*It*Math.sign(oe)*Math.abs(oe)**Ot,bt+te*vt*Math.sign(ge)*Math.abs(ge)**Ot,W,Xt+.005*(1-te*te))});for(let Rt=0;Rt<9;Rt++){let Yt=5.12-Rt*1.155;rt(a,B,Yt,.155,.293,.31,.009),rt(a,F,Yt,.155,.279,.299,.016),rt(a,M,Yt,.155,.254,.265,.025),rt(a,q,Yt,.155,.237,.246,.033)}W>0&&(rt(a,B,6.98,.032,.57,.876,.031,.29),rt(a,S,6.98,.032,.55,.853,.037,.29),rt(a,P,7.322,.078,.031,.123,.048));for(let Rt=0;Rt<3;Rt++)for(let[Yt,pt]of[[B,.025],[M,.012],[q,0]])K(o,Yt,30,13,(bt,It)=>{let vt=[.025,.654,1.087][Rt],Xt=[.609,1.042,1.55][Rt],Ot=Rt===2?.085*(2*It-1)**6:0,Vt=vt+(Xt-vt)*bt+(bt*2-1)*pt-(Rt===2?bt*(Ot+.14*It):0),te=.053+.493*It+.04*Vt+pt*(2*It-1)+.035*It*Mn(Vt*2.1)+.06*bt*(Rt===2?1:0),Wt=0,oe=3.95;for(let ge=0;ge<15;ge++){let le=(Wt+oe)*.5,[_e,ce]=kt(8.03+le*mn(Vt));Math.hypot(te-ce,le*Mn(Vt))<_e+.034-.74*pt?Wt=le:oe=le}return[8.03+Wt*mn(Vt),te,W*Wt*Mn(Vt)]});Q(o,P,[10.9,-.456,.59*W],[11.14,-.54,.656*W],.028,.017),Q(o,F,[11.14,-.54,.656*W],[11.31,-.54,.656*W],.017),tt(o,F,-5.84,.988,11.839*W,.093,.04,.032),xt([[2,-.57,.68,5.35,.34],[1.45,-.535,1.6,4.65,.265],[-.9,-.425,5.14,3.29,.185],[-4.5,-.172,10.8,1.02,.066],[-4.9,-.092,11.32,.79,.052,.22],[-5.1,.03,11.54,.74,.045,.8]],S),xt([[-5.1,.03,11.54,.74,.045,.8],[-5.25,.21,11.63,.69,.04,1.22],[-5.92,1.14,11.88,.285,.021,1.45],[-5.98,1.18,11.89,.2,.003,1.49]],y),xt([[-9.4,4.2,0,2.8,.15],[-11.94,4.33,4.34,.65,.045],[-12.07,4.33,4.41,.48,.005]],S);let U=i(s),ft=i(s);U.position.set(-2.81,-.52,W*1.65),ft.position.set(-1.77,-.31,W*1.71),x.push(U),E.push(ft);for(let[Rt,Yt,pt,bt]of[[U,5,.78,-1.75],[ft,4,.88,-1.8]]){K(Rt,S,4,16,(It,vt)=>[bt*It-pt*(.92+mn(2*je*vt))*(.5-.24*It),.19*It+.039*Mn(2*je*vt),Yt*W*It]);for(let It of[0,.34,.68,.996])Q(Rt,V,[bt*It,.19*It,W*It*Yt],[bt*It-pt*(1-.5*It),.19*It+.028,W*It*Yt],.009)}O(o,S,-6.69,.44,1.47*W,2.34,.36,1.29,.169);let Z=2.19*W,it=.547,mt=(Rt,Yt,pt,bt,It)=>Q(o,It,[Rt,it,Z],[Yt,it,Z],pt,bt,48);_t(P,[[-8.97,.378],[-8.975,.423],[-8.38,.538],[-8.28,.596]]),_t(St,[[-8.34,.596],[-7.79,.713],[-7.45,.777]]),_t(y,[[-7.45,.777],[-6.88,.853],[-6.26,.887],[-5.66,.884],[-5.14,.851],[-5.04,.823]]),_t(F,[[-5.04,.823],[-4.96,.808],[-4.889,.781],[-4.855,.732],[-4.894,.684],[-4.95,.665]]),_t(ut,[[-4.95,.665],[-5.22,.655],[-5.4,.652]]),_t(B,[[-6.05,.893],[-6.036,.893]]),mt(-8.96,-8.95,.385,.385,M),mt(-5.44,-5.42,.65,.65,M);let zt=i(s);zt.position.set(0,it,Z),b.push(zt);for(let Rt=0;Rt<30;Rt++)K(zt,Rt%3?V:P,3,7,(Yt,pt)=>{let bt=Rt*je/15+.163*Yt+.424*pt*pt,It=.161+pt*.479;return[-5.32+.063*Yt-.012*pt,It*mn(bt),It*Mn(bt)]});mt(-5.34,-5.15,.193,.091,P),tt(o,F,-5.152,it,Z,.056,.091,.091);for(let[Rt,Yt,pt]of[[-1.35,1.91,.404],[9.4,.146,.267]]){let bt=i(s),It=i(bt),vt=i(It),Xt=Rt<0,Ot=Xt?-.65:-.89,Vt=2.42-pt+Ot;bt.position.set(Rt,Ot,Yt*W),It.position.y=-Vt,v.push({pivot:bt,axle:It,tyres:vt,main:Xt,k:W,r:pt,len:Vt}),Q(bt,P,[0,0,0],[0,-Vt*.72,0],.104,.084),Q(bt,F,[-.59,.046,0],[0,-Vt*.619,0],.038),Q(bt,P,[.34,0,0],[0,-Vt*.43,0],.028);for(let te of[.33,.57,.68])Q(bt,V,[0,-Vt*te,0],[0,-Vt*te-.041,0],.111);Q(It,F,[0,.59,0],[0,0,0],.064),Q(It,V,[-.143,.285,0],[0,.12,0],.032),Q(It,P,[-.143,.285,0],[0,.51,0],.026),Q(It,P,[0,0,-.19],[0,0,.19],.09);for(let te of Xt?[-.163,.163]:[0]){let Wt=Xt?.131:.105,oe=[[.51,-1],[.72,-1],[.9,-.954],[.98,-.73],[1,-.45],[1,.45],[.98,.73],[.9,.954],[.72,1],[.51,1]];K(vt,D,oe.length-1,36,(ge,le)=>{let[_e,ce]=oe[Math.round(ge*(oe.length-1))];return[pt*_e*mn(2*je*le),pt*_e*Mn(2*je*le),te+Wt*ce]}),Q(vt,F,[0,0,te-Wt],[0,0,te+Wt],pt*.563,pt*.563,34),Q(vt,V,[0,0,te-Wt-.008],[0,0,te+Wt+.008],pt*.43,pt*.43,34),Q(vt,P,[0,0,te-Wt-.021],[0,0,te+Wt+.021],pt*.249,pt*.249,26);for(let ge=0;ge<8;ge++)tt(vt,F,.35*pt*mn(ge*je/4),.35*pt*Mn(ge*je/4),te+(Wt+.01)*W,.018,.018,.015);Q(vt,M,[0,0,te+(Wt+.022)*W],[0,0,te+(Wt+.026)*W],.051,.051),Q(vt,P,[0,0,te+(Wt+.027)*W],[0,0,te+(Wt+.031)*W],.032,.032),O(vt,R,.82*pt,0,te+.981*Wt*W,.056,.021,.006)}}}for(let W of[-3.69,1.36,3.7])O(a,S,W,1.375,0,.164,.292,.05,.02).rotation.z=.391,O(a,P,W-.052,1.245,0,.367,.042,.23,.021);function Gt(W,rt,xt,U){let ft=new ur(W.map(([it,mt])=>new Et(it,mt))),Z=new Dl(ft,{depth:rt,bevelEnabled:!1});ht(o,Z,U,0,0,xt-rt/2)}Gt([[-11.95,.6],[-12.13,4.09],[-11.94,4.29],[-10.14,4.29],[-7.54,1.36],[-6.28,1.08]],.23,0,y);for(let W of[-1,1])Gt([[-11.98,2.77],[-11.98,2.62],[-9.36,1.12],[-8.97,1.12]],.01,.126*W,S),Gt([[-11.51,2.97],[-10.86,3.85],[-10.63,3.85],[-11.25,2.97]],.01,.12*W,S),Gt([[-11.06,2.97],[-10.61,3.74],[-10.13,2.97],[-10.48,2.97],[-10.65,3.32],[-10.81,2.97]],.01,.12*W,S);O(l,k,1.31,-.714,0,12.64,.09,2.04,.035);for(let W of[-1,1])O(l,Y,1.3,-.658,W*.34,12.55,.01,.012),O(l,z,1.3,-.446,W*.975,12.6,.43,.107,.04),O(l,Y,1.3,-.22,W*.975,12.6,.013,.1);function At(W,rt,xt){O(l,z,W,-.56,rt,.62,.22,.64,.05),O(l,C,W,-.382,rt,.74,.17,.64,.071),O(l,C,W-.315*xt,-.122,rt,.185,.74,.62,.061).rotation.z=xt*.12,O(l,R,W-.345*xt,.267,rt,.185,.21,.52,.062);for(let U of[-1,1])O(l,C,W,-.295,rt+.316*U,.68,.374,.101,.046),O(l,z,W,-.103,rt+.316*U,.553,.021,.092,.009)}for(let W of[-1,1]){for(let rt of[-1.51,4.43]){At(rt-1.04,W*.617,1),At(rt+1.04,W*.617,-1),O(l,z,rt,-.134,W*.627,.68,.063,.586,.031),O(l,Y,rt,-.169,W*.627,.635,.01,.54),Q(l,P,[rt,-.68,W*.627],[rt,-.16,W*.627],.062);for(let xt of[-1,1])Q(l,R,[rt+.166*xt,-.104,W*.642],[rt+.166*xt,-.08,W*.642],.1)}O(l,z,6.82,-.204,W*.715,1.32,.926,.521,.04),O(l,R,6.82,.268,W*.715,1.33,.042,.55,.012)}O(l,C,1.45,-.4,-.68,2.76,.34,.655,.075),O(l,C,1.45,-.051,-.95,2.76,.59,.184,.072);for(let W of[.44,1.12,1.8,2.48])O(l,R,W,-.175,-.636,.665,.156,.55,.058);for(let W of[.44,2.46])O(l,k,W,.015,-.761,.38,.34,.143,.056).rotation.x=.27;At(.53,.637,1),At(2.38,.637,-1),O(l,z,1.45,-.092,.646,.577,.075,.55,.03),O(l,R,-4.03,-.344,-.11,1.83,.55,1.54,.12),O(l,k,-3.499,-.031,-.11,.62,.109,1.53,.038);for(let W of[-1,1])O(l,C,-4.55,.01,-.11+W*.363,.48,.196,.66,.091);O(l,z,-3.054,-.035,0,.071,1.3,2.11,.035),O(l,z,-4.91,-.037,0,.11,1.3,2.05,.035),O(l,z,7.51,-.037,0,.154,1.3,2.05,.035);for(let[W,rt,xt,U]of[[P,.566,.859,.04],[M,.522,.827,.056],[z,.458,.767,.064],[M,.42,.751,.073]])K(c,W,48,14,(ft,Z)=>{let it=mn(ft*je*2),mt=Mn(ft*je*2);return Kt(6.98+Z*rt*Math.sign(it)*Math.abs(it)**.295,.032+Z*xt*Math.sign(mt)*Math.abs(mt)**.295,1,U)});O(c,z,7.317,.047,1.332,.116,1.313,.025,.01),O(c,Y,7.276,.051,1.353,.012,1.235,.014),O(c,C,6.794,-.19,1.344,.22,.681,.067,.032),O(c,R,6.794,.121,1.352,.21,.196,.083,.036),O(c,z,6.985,-.541,1.391,.734,.226,.043),O(c,F,6.985,-.65,1.37,.964,.024,.192),O(c,Y,6.985,.638,1.198,.681,.028,.034),u.position.set(6.98,-.677,1.29);let I=i(u),w=i(u);w.position.set(0,-.875,1.202);for(let W of[-.525,.525]){Q(u,S,[W,-.065,.02],[W,-.883,1.21],.077),Q(u,P,[W,-.105,0],[W,-.924,1.207],.029),Q(w,S,[W,0,0],[W,-.768,.974],.077),Q(w,P,[W,-.046,0],[W,-.805,.964],.029),Q(u,F,[W-.031,-.875,1.202],[W+.031,-.875,1.202],.099),Q(I,F,[W,.895,.04],[W,-.737,2.143],.029);for(let rt of[0,4,8])Q(I,P,[W,-rt*.199,.04+rt*.263],[W,.895-rt*.204,.04+rt*.263],.021)}for(let W=0;W<=8;W++){let rt=W<=4?u:w,xt=-W*.201+(W<=4?0:.875),U=W*.262-(W<=4?0:1.202);O(rt,S,0,xt,.081+U,1.04,.089,.289,.015),O(rt,V,0,.046+xt,.108+U,.918,.009,.212),O(rt,F,0,.039+xt,.222+U,1,.023,.018)}O(w,M,0,-.827,.973,1.041,.082,.112);let J=i(u);O(J,S,0,-.555,.65,1.11,.13,1.62,.06).rotation.x=.62,O(w,S,0,-.54,.407,1.06,.11,1.23,.049).rotation.x=.67,O(c,R,6.983,.619,1.218,.571,.019,.028);let ot=new cr({color:16775111});for(let W=0;W<8;W++){let rt=W<=4?u:w;for(let xt of[-1,1])O(rt,ot,xt*.458,.048-.201*W+(W<=4?0:.875),.22+W*.262-(W<=4?0:1.202),.048,.018,.021)}for(let W of[l,o,a,c,u,I,w,J,...x,...E,...b,...v.flatMap(rt=>[rt.pivot,rt.axle,rt.tyres])]){let rt=new Map;for(let xt of[...W.children]){if(!xt.isMesh)continue;xt.updateMatrix();let U=xt.geometry.index?xt.geometry.toNonIndexed():xt.geometry;U.deleteAttribute("uv"),U.applyMatrix4(xt.matrix),rt.has(xt.material)||rt.set(xt.material,[]),rt.get(xt.material).push(U),W.remove(xt)}for(let[xt,U]of rt){let ft=ht(W,Zh(U),xt);ft.castShadow=W!==l,ft.receiveShadow=W!==l&&W!==I&&W!==a&&xt!==q&&xt!==at}}let lt=document.createElement("canvas");lt.width=lt.height=64;let st=lt.getContext("2d"),Tt=st.createRadialGradient(32,32,0,32,32,32);for(let[W,rt]of[[0,"#fff"],[.09,"#fffb"],[.27,"#ffffff55"],[1,"#ffffff00"]])Tt.addColorStop(W,rt);st.fillStyle=Tt,st.fillRect(0,0,64,64);let wt=new sa(lt);function Pt(W,rt,xt,U,ft){let Z=new bl(new ia({map:wt,color:ft,transparent:!0,depthWrite:!1,blending:kl}));return Z.position.set(W,rt,xt),Z.scale.setScalar(U),s.add(Z),Z}let ee=[Pt(1.45,-.51,1.79,1.46,16768927),Pt(1.45,-.51,-1.79,1.46,16768927)],Mt=Pt(-5.924,1.15,11.9,1.24,16726307),Ct=cx(e,t,p),Jt,qt;function Ut({az:W=0,el:rt=0,bank:xt=0,span:U=32,focus:ft=0,fy:Z=0,fz:it=0,lift:mt=0,landing:_t=0,open:zt=0,pitch:Rt=0,compression:Yt=0,fade:pt=0,distance:bt=0,speed:It=0,alt:vt=0,smoke:Xt=0,spin:Ot=0,shadowOnly:Vt=!1,noseGear:te=_t,flap:Wt=0,spoilers:oe=0,clock:ge=0,light:le=0,tyreRun:_e=0,noseRun:ce=0},ln=1){if(Jt=r.clientWidth,qt=r.clientHeight,!Jt||!qt)return;let Te=ln*Math.min(1.75,devicePixelRatio,Math.sqrt(188e4/(Jt*qt))),_n=Math.round(Jt*Te),Wn=Math.round(qt*Te);(r.width!==_n||r.height!==Wn)&&t.setSize(_n,Wn,!1),n.aspect=Jt/qt,n.near=Math.max(.015,U*.091),n.far=U*4.5+45,n.fov=2*Math.atan(.24/n.aspect)*180/je;let ke=U/.48;n.position.set(ft+Mn(W)*mn(rt)*ke,Z+ke*Mn(rt),it+ke*mn(W)*mn(rt)),n.lookAt(ft,Z,it),n.rotateZ(xt),n.updateProjectionMatrix();let Ve=-1.35,A=-2.42+.404+Yt;s.rotation.set(0,0,Rt),s.position.set(Ve-Ve*mn(Rt)+A*Mn(Rt),-Yt+A-A*mn(Rt)-Ve*Mn(Rt),0);for(let{pivot:dt,axle:Lt,main:Ft,k:Bt,r:$t,len:Qt,tyres:Zt}of v){let ne=Ft?_t:te;dt.visible=ne>.001;let ye=(1-ne)*je*.5;dt.rotation.x=Ft?Bt*ye:0,dt.rotation.z=Ft?0:-ye;let Ye=Ft?Yt:Yt+Math.max(0,-10.75*Math.tan(Rt));Lt.position.y=-Qt+Ye,Zt.rotation.z=-(Ft?_e:ce)/$t}for(let dt of b)dt.rotation.x=Ot;for(let dt of x)dt.rotation.z=.107*Wt;for(let dt of E)dt.rotation.z=-.128*oe;for(let dt of ee)dt.material.opacity=le*.94;let X=ge%1.46;Mt.material.opacity=.16+.83*(Math.exp(-((X-.25)**2)/.0019)+Math.exp(-((X-.44)**2)/.0019)),a.visible=mt<.996,l.visible=mt>.002,a.scale.y=Math.max(.005,1-mt),a.position.y=-.31*mt,c.visible=u.visible=zt>.001,u.rotation.x=-2.212*(1-zt),u.scale.y=1-Yt/1.743,J.scale.y=.94+.06*zt;let et=va((zt-.24)/.76);w.rotation.x=2.97*(1-et*et*(3-2*et)),I.visible=zt>.24;let j=va((zt-.24)/.76);I.scale.y=.01+.99*j,I.rotation.x=.59*(1-j),Ct({shadowOnly:Vt,landing:_t,lift:mt,compression:Yt,fade:pt,distance:bt,speed:It,alt:vt,pitch:Rt,smoke:Xt,open:zt}),t.render(e,n);let H=Kl(6.98,.03,1.38).applyMatrix4(s.matrixWorld).project(n);Ut.entry=[50*(1+H.x),50*(1-H.y)]}return Ut.glassView=ct,Ut.renderer=t,Ut}var Ql=2048,Mw=72;function fx(){let r=[],t=[],e=[];function n(f,d,g,_=0,p=0,m=0,b=0,v=0,x=0){let E=f.index?f.toNonIndexed():f;E.rotateX(v),E.rotateY(b),E.rotateZ(x),E.translate(_,p,-m);let{normal:T,position:S}=E.attributes,P=S.count,M=T.array,y=S.array,N=new Float32Array(P*4),F=new Float32Array(P*2),V=[(d>>16)/255,(d>>8&255)/255,(d&255)/255,g];for(let q=0;q<P;q++)N.set(V,q*4);if(E.setAttribute("finish",new fn(N,4)),E.setAttribute("uv",new fn(F,2)),g!==4&&g!==2&&g!==9&&g!==12&&g!==13){let q=[];for(let z=0;z<M.length;z+=9){let Y=M[z]+M[z+3]+M[z+6],C=M[z+1]+M[z+4]+M[z+7],R=M[z+2]+M[z+5]+M[z+8],k=Math.round(Math.abs(Y)*1e3),D=Math.round(Math.abs(C)*1e3),$=Math.round(Math.abs(R)*1e3),ct=k>=D&&k>=$?Y>0?0:1:D>=$?C>0?2:3:R>0?4:5,ht=ct>>1,O=ht===0?2:0,tt=ht===1?2:1,Q=q[ct]??={ids:[],u:O,t:tt,l:100,r:-100,b:100,a:-100,v:y,uv:F};Q.ids.push(z);for(let K=z;K<z+9;K+=3)Q.l=Math.min(Q.l,y[K+O]),Q.r=Math.max(Q.r,y[K+O]),Q.b=Math.min(Q.b,y[K+tt]),Q.a=Math.max(Q.a,y[K+tt])}for(let z of q)if(z){let Y=z.r-z.l,C=z.a-z.b;if(Y*C<.0012||Y<.012||C<.012)continue;let R=g===3?51:g===0?56:Mw;z.w=Math.max(3,Math.round(R*Y+1e-4))+5,z.h=Math.max(3,Math.round(R*C+1e-4))+5,z.w<z.h&&([z.w,z.h]=[z.h,z.w],[z.u,z.t]=[z.t,z.u],[z.l,z.b]=[z.b,z.l],[z.r,z.a]=[z.a,z.r]),t.push(z)}}e.push(E)}function i(f,d){r.push({parts:e,from:f,to:d}),e=[]}function s(){t.sort((_,p)=>p.h-_.h||p.w-_.w);let f=[],d=0;for(let _ of t){let p=f.find(E=>E.at+_.w<=Ql&&E.h>=_.h);p||(p={at:0,y:d,h:_.h},f.push(p),d+=_.h);let m=p.at+2.5,b=p.y+2.5;p.at+=_.w;let v=(_.w-5)/(_.r-_.l),x=(_.h-5)/(_.a-_.b);for(let E of _.ids)for(let T=E;T<E+9;T+=3)_.uv[T/3*2]=m+(_.v[T+_.u]-_.l)*v,_.uv[T/3*2+1]=b+(_.v[T+_.t]-_.b)*x}return d=Math.ceil(d/4)*4,{groups:r.map(({parts:_,from:p,to:m})=>({from:p,to:m,geo:Zh(_)})),height:d}}let o=(f,d,g,_,p,m,b,v,x=0,E=0,T=0,S=0)=>n(x?new xa(m,b,v,1,x):new Ni(m,b,v),f,d,g,_,p,E,T,S),a=(f,d,g,_,p,m,b,v)=>n(new zr(1,16,10).scale(m,b,v),f,d,g,_,p),l=([f,d,g])=>new G(f,d,-g);function c(f,d,g,_,p,m=p,b=12){let v=l(g),x=l(_),E=x.clone().sub(v),T=v.addScaledVector(E,.5),S=new Br(m,p,E.length(),b);S.applyQuaternion(new Yi().setFromUnitVectors(new G(0,1,0),E.normalize())),n(S,f,d,T.x,T.y,-T.z)}function u(f,d,g,_,p=!1,m=1){let b=new aa(g.map(l),p);n(new Ll(b,Math.max(6,Math.round(g.length*m)),_,6,p),f,d)}function h(f,d,g,_,p,m=!1){let b=new an,v=[],x=[];for(let E=0;E<=_;E++)for(let T=0;T<=g;T++){let[S,P,M]=p(T/g,E/_);v.push(S,P,-M);let y=E*(g+1)+T;E&&T&&(m?x.push(y-1,y,y-g-2,y,y-g-1,y-g-2):x.push(y-1,y-g-2,y,y,y-g-2,y-g-1))}b.setAttribute("position",new Ce(v,3)),b.setIndex(x),b.computeVertexNormals(),n(b,f,d)}return{add:n,zone:i,finalize:s,box:o,ball:a,rod:c,line:u,surface:h}}var Be=Math.PI,{sin:de,cos:gn,sqrt:lC,abs:jl,pow:dx,exp:Jh}=Math,jp=(r,t)=>Math.sign(r)*dx(jl(r),t);function px(){let{box:r,add:t,ball:e,line:n,rod:i,surface:s,zone:o,finalize:a}=fx(),l=15194821,c=16775923,u=15524821,h=13021073,f=11440241,d=1382690,g=3421754,_=2109766,p=3676948,m=9392432,b=7815465,v=15519385,x=13358043,E=16773051,T=11691832,S=593170;function P(C,R,k){let D=k?.59:.378,$=k?.373:.304,ct=k?.47:.665,ht=(K,gt=0)=>[1.273,($+gt)*jp(de(K),ct)+1.275,R+(D+gt)*jp(gn(K),ct)],O=new ur;O.moveTo(-.7,.785),O.lineTo(.7,.785),O.lineTo(.7,1.763),O.lineTo(-.7,1.763),O.closePath();let tt=new to;for(let K=0;K<=48;K++){let[,gt,kt]=ht(K*Be/24,.081);tt[K?"lineTo":"moveTo"](kt-R,gt)}O.holes.push(tt),t(new la(O),l,0,C*1.273,0,R,-C*Be/2);for(let[K,gt,kt,Dt,Kt,at]of[[1.273,.081,1.27,.067,l,0],[1.27,.067,1.268,.054,h,0],[1.268,.054,1.275,.037,l,0],[1.275,.037,1.326,.009,h,0],[1.326,.009,1.342,0,v,2],[1.342,0,1.37,-.014,d,0],[1.37,-.014,1.384,-.024,5134693,0]])s(Kt,at===0?12:at,48,1,(nt,L)=>{let[,St,ut]=ht(nt*2*Be,gt+(Dt-gt)*L);return[C*(K+(kt-K)*L),St,ut]},C>0);let Q=new ur;for(let K=0;K<=48;K++){let[,gt,kt]=ht(K*Be/24,-.023);Q[K?"lineTo":"moveTo"](kt-R,gt)}t(new la(Q),16777215,13,C*1.384,0,R,-C*Be/2),r(12101778,0,C*1.271,1.283,R+.698,.004,.949,.002),r(d,0,C*1.122,.809,R,.071,.008,.182,.003);for(let K=0;K<4;K++)r(K===0?E:7631988,4,C*1.122,.814,R-.06+K*.04,.019,.002,.007)}r(4671060,3,0,-.048,8.12,2.8,.096,17.5);for(let C of[-1,1]){for(let R=0;R<11;R++)P(C,.55+R*1.4,R<2);r(l,0,C*1.292,1.273,15.959,.038,.976,1.414),r(b,1,C*1.23,.426,8.15,.15,.748,17),r(m,1,C*1.176,.753,8.15,.238,.103,17,.019),r(v,2,C*1.054,.781,8.15,.009,.009,17),r(p,1,C*1.084,.701,8.15,.092,.046,17,.012),r(E,4,C*1.124,.107,8.15,.019,.01,17),r(d,0,C*1.158,.061,8.15,.05,.086,17),s(l,0,24,1,(R,k)=>[C*(.693+.602*gn(R*Be/2)),1.644+.509*de(R*Be/2),17*k-.35],C<0),r(h,0,C*1.245,1.741,8.15,.125,.078,17,.037),r(v,2,C*1.179,1.743,8.15,.01,.014,17),r(E,4,C*1.204,1.786,8.15,.034,.016,17),r(l,0,C*.703,2.153,8.15,.23,.086,17,.042),r(E,4,C*.587,2.117,8.15,.033,.016,17),r(v,2,C*.562,2.139,8.15,.005,.009,17);for(let R=0;R<12;R++){let k=.55+R*1.4;for(let[$,ct,ht,O]of[[.048,v,2,0],[.031,c,4,.006]])i(ct,ht,[C*.912,2.126,k],[C*.912,2.108-O,k],$,$,20);let D=[];for(let $=0;$<11;$++)D.push([C*(.693+.599*gn(Be*$/20)),1.644+.506*de(Be*$/20),k+.7]);n(12759450,12,D,.0012)}}r(l,0,0,2.173,8.15,1.13,.057,17),o(-1,17);function M(C,R){let k=R/2;for(let D of[-1,1]){r(b,1,D*(k+1.37)/2,1.08,C,1.374-k,2.25,.118,.019),r(p,1,D*(k+.036),1.009,C-.064,.086,2.038,.062,.01),r(v,2,D*(k+.071),1,C-.098,.006,1.999,.011),r(v,2,D*(k-.008),1,C+.007,.007,2.03,.146),r(p,1,D*(k+.082),.068,C-.076,.182,.136,.046,.015),r(d,0,D*.947,1.21,C-.062,.003,1.879,.007),r(v,2,D*(k+.123),1.073,C-.067,.017,.244,.027,.007),r(d,0,D*(k+.164),.14,C-.067,.146,.081,.014,.005);for(let $=0;$<5;$++)r(6841702,2,D*(k+.164),.118+$*.011,C-.078,.12,.003,.006)}r(b,1,0,2.084,C,R+.033,.198,.13,.016),r(v,2,0,1.991,C-.084,R+.122,.009,.018),r(E,4,0,1.982,C,.54,.008,.036),r(v,2,0,.003,C,R,.006,.018)}function y(C,R,k,D,$,ct,ht,O,tt,Q,K,gt,kt){function Dt(at,nt,L){let St=2*at-1,ut=2*nt-1,B=jl(St),yt=jl(ut),Gt=1-B,At=1-yt,I=1-.095*(B*yt)**5,w=D*.5*(St*(.975+.036*yt**2))*I,J=$*.5*(ut*(.988+.021*B**3))*I,ot=dx(Math.max(0,(1-St*St)*(1-ut*ut)),.416),lt=(.028*de(29*ut+gt+9*St)+.05*de(ut*14+10*St*St+gt))*Jh(-6*Gt)+(.051*gn(St*22+gt+ut*9)+.031*de(St*45+gt))*Jh(-7*At),st=.082*Jh(-((St+.21*gt%1)**2)*32)*Jh(-At*6),Tt=L*ct*(.5*ot+(lt-st)*Math.min(1,5*ot)),wt=J*gn(tt)-w*de(tt);return w=w*gn(tt)+J*de(tt),J=wt*gn(O)-Tt*de(O),Tt=Tt*gn(O)+wt*de(O),[C+w*gn(ht)+Tt*de(ht),R+J,k+w*de(ht)-Tt*gn(ht)]}for(let at of[1,-1])s(Q,K,26,21,(nt,L)=>Dt(nt,L,at),at<0);let Kt=[];for(let[at,nt,L,St]of[[0,0,1,0],[1,0,0,1],[1,1,-1,0],[0,1,0,-1]])for(let ut=0;ut<16;ut++)Kt.push(Dt(at+L*ut/16,nt+St*ut/16,0));n(kt||Q,5,Kt,.0045,!0)}function N(C,R,k,D){let $=C*(D?.719:.818),ct=ht=>R+ht*k;r(S,0,$,.139,R,.483,.246,.537,.052),r(p,1,$,.269,R,.703,.166,.724,.053),r(v,2,$,.286,R,.71,.009,.733,.004),r(h,5,$,.394,R,.678,.15,.688,.066),r(u,5,$,.474,ct(-.032),.658,.168,.685,.075),r(h,5,$,.913,ct(.334),.664,1.107,.204,.096,0,-k*.093),r(14799806,5,$,.929,ct(.267),.667,1.146,.189,.093,0,-k*.092),s(u,6,32,36,(ht,O)=>{let tt=2*ht-1,Q=.532+O*.757,K=de(8*Be*ht+O*6)*de(8*Be*ht-O*6);return[$+tt*(.232+.021*de(O*Be)),Q,ct(.066+.076*O+.037*tt*tt-.026*de(2*Be*O)+.0028*K)]},k<0);for(let ht of[-1,1]){s(l,5,18,22,(tt,Q)=>{let K=tt*Be*2;return[$+ht*(.259+.013*de(Q*Be)-.026*Q*Q)+.077*jp(gn(K),.73),.492+.839*Q,ct(.126+Q*.123-.115*de(K)*(.79+.21*de(Q*Be)))]},k>0);let O=[0,.15,.35,.52,.72,.87,1].map(tt=>[$+ht*(.216+.012*de(tt*Be)-.017*tt),.536+.684*tt,ct(.058+.127*tt-.027*de(tt*Be))]);n(f,5,O,.0045,!1,2),r(l,5,$+ht*.354,.532,R,.133,.327,.69,.061),r(m,1,$+ht*.354,.694,R,.135,.059,.687,.025),r(v,2,$+ht*.354,.707,R,.136,.007,.651,.003),r(u,5,$+ht*.354,.752,ct(.047),.128,.074,.514,.033),r(d,0,$+ht*.354,.728,ct(-.265),.091,.012,.082,.005);for(let tt of[-1,1])r(x,2,$+ht*.354+tt*.019,.738,ct(-.265),.022,.012,.041,.006);D&&(s(5524805,10,4,24,(tt,Q)=>[$+ht*(.019+.178*Q+.045*(tt-.5)),.593+.704*Q,ct(-.071+.165*Q-.044*de(Be*Q))],ht<0),r(5260856,0,$+ht*.062,.764,ct(-.071),.054,.088,.017,.005,0,-.112,-ht*.24),r(x,2,$+ht*.062,.765,ct(-.08),.039,.051,.011,.004,0,-.112,-ht*.24))}r(l,5,$,1.34,ct(.251),.511,.303,.172,.079,0,-k*.1),r(u,5,$,1.359,ct(.175),.493,.25,.132,.059,0,-k*.098);for(let ht of[-1,1])n(f,5,[[-.208,ht*.091],[-.148,ht*.112],[.148,ht*.112],[.208,ht*.091]].map(([O,tt])=>[$+O,1.355+tt,ct(.119+tt*.11)]),.002,!1,3);k===1&&!D&&(r(h,5,$,.976,ct(.441),.513,.579,.045,.021,0,-.093),r(b,1,$,1.038,ct(.469),.423,.248,.019,.009,0,-.093),r(v,2,$,1.038,ct(.48),.406,.229,.014,.007,0,-.093),r(S,0,$,1.038,ct(.486),.399,.221,.012,.005,0,-.093),r(h,5,$,.753,ct(.449),.469,.094,.03,.014,0,-.093)),D?(i(d,0,[$,.591,ct(-.079)],[$,.591,ct(-.034)],.055),i(x,2,[$,.591,ct(-.082)],[$,.591,ct(-.079)],.043),r(S,0,$,.591,ct(-.089),.061,.019,.015,.007)):y($,.746,ct(-.064),.459,.371,.187,k===1?0:Be,-.24,.052*C,_,7,R,7693901)}for(let C of[-1,1]){N(C,1.879,1,!0),r(d,0,C*1.15,.685,1.398,.251,.374,2.461,.044),r(m,1,C*1.15,.857,1.398,.243,.041,2.347,.019),r(d,0,C*1.119,.888,1.44,.153,.027,.426,.008);for(let R=0;R<6;R++)i(x,2,[C*1.13,.895,1.284+.059*R],[C*1.13,.923,1.284+.059*R],.015,.01);r(d,0,C*.852,1.436,3.079,.281,.429,.045,.019);for(let R=0;R<12;R++)r(5856868,2,C*.853,1.579-R*.027,3.053,.219,.006,.012);i(g,0,[C*.719,.442,1.104],[C*.719,.83,1.185],.027),n(d,0,[[-.133,.956],[-.131,.877],[-.088,.852],[.088,.852],[.131,.877],[.133,.956]].map(([R,k])=>[C*.719+R,k,1.207]),.017,!1,3),r(S,0,C*.719,.855,1.207,.119,.073,.064,.019),r(g,0,C*.719,.856,1.175,.092,.052,.012,.005);for(let R of[-1,1])r(d,0,C*.719+R*.13,.958,1.207,.042,.039,.048,.013),r(R===C?8529188:g,0,C*.719+R*.127,.977,1.207,.019,.008,.016,.004)}M(3.18,.899);let F=3159355;r(d,0,0,.321,1.039,.367,.642,1.368,.036),r(F,0,0,.643,1.039,.386,.043,1.351,.016),r(S,0,0,.664,1.039,.365,.014,1.271,.006),r(h,0,0,2.092,1.011,.613,.142,1.512,.061),r(g,0,0,2.057,1.005,.565,.091,1.423,.034),r(d,0,0,2.015,1.018,.53,.023,1.299,.011);for(let C of[-1,1])r(4738644,2,C*.182,.661,1.04,.005,.006,1.287),r(4738644,2,C*.267,2.016,1.018,.004,.004,1.282);for(let C of[!1,!0]){let R=C?1.999:.675,k=C?-1:1;for(let D=0;D<4;D++)for(let $=-1;$<=1;$++){let ct=C?.171:.118,ht=$*ct,O=.562+D*.305;r(2501426,0,ht,R,O,ct-.003,.012,.3,.004);for(let tt of[-1,1])for(let Q of[-1,1])e(9739434,2,ht+tt*ct*.43,R+k*.006,O+Q*.136,.0026,.002,.0026);if(!C&&$!==0&&D<2){r(S,0,ht,.685,O,.106,.012,.276,.004),r(1651520,9,ht,.692,O-.05,.093,.004,.134);for(let tt of[-1,1])r(10663869,4,ht+tt*.045,.694,O-.05,.001,.001,.126);for(let tt=0;tt<4;tt++)for(let Q=0;Q<6;Q++)r(5593181,0,ht+(Q-2.5)*.015,.692,O+.044+.021*tt,.011,.008,.014);continue}if(!(!C&&$===0&&D>=2))for(let tt=0;tt<4;tt++)for(let Q=0;Q<4;Q++){let K=ht+(Q-1.5)*ct*.218,gt=O+(tt-1.5)*.064;(Q+D)%3===0?(i(S,0,[K,R,gt],[K,R+k*.012,gt],.008),i(x,2,[K,R+k*.012,gt],[K,R+k*.026,gt+.005],.003,.0025)):D===1&&C?(i(7238778,0,[K,R,gt],[K,R+k*.017,gt],.011),r(c,4,K,R+k*.018,gt,.002,.001,.01)):(r(S,0,K,R+k*.011,gt,.021,.012,.032),r(5857640,0,K,R+k*.017,gt,.015,.008,.022),(D*$+2*Q+tt)%4===1&&r(D%2?15187582:9296616,4,K,R+k*.022,gt-.005,.012,.002,.004)),r(13223868,4,K,R+k*.007,gt-.023,.011,.001,.002)}}}for(let C of[-1,1]){r(g,0,.027*C,.701,1.285,.051,.055,.345,.014),r(S,0,.027*C,.727,1.285,.019,.008,.311,.004);for(let R=0;R<9;R++)r(14078141,4,.046*C,.729,1.151+R*.033,.007,.001,.002);i(x,2,[.027*C,.724,1.299],[.027*C,.813,1.339],.011),r(d,0,.035*C,.822,1.339,.064,.037,.046,.011),r(x,2,.035*C,.841,1.339,.044,.003,.011),i(S,0,[.026*C,.681,1.542],[.026*C,.697,1.542],.016),r(13742208,4,.026*C,.698,1.546,.002,.002,.013)}o(-1,3.34);function V(C,R,k,D,$,ct){r(p,1,C,R*.477,k,D-.019,R*.934,$-.029,.021);let ht=C-D*.5;r(h,8,C,R-.029,k,D+.043,.063,$+.03,.016),r(v,2,ht-.012,R-.068,k,.018,.009,$-.009),r(E,4,ht-.009,R-.078,k,.009,.008,$-.019),r(E,4,ht+.024,.098,k,.011,.009,$-.039);for(let O=0;O<ct;O++){let tt=$/ct,Q=k+tt*(O-(ct-1)/2);r(m,1,ht,.407,Q,.035,.533,tt-.005,.008),r(m,1,ht,R-.151,Q,.035,.125,tt-.005,.007),r(p,1,ht-.018,R-.147,Q,.003,.042,.162),r(v,2,ht-.024,R-.136,Q,.015,.009,.172,.004),r(v,2,ht-.017,.135,Q,.002,.007,tt-.013)}}function q(C,R,k){i(c,0,[C,R,k],[C,R+.009,k],.067,.089,28),i(v,2,[C,R+.009,k],[C,R+.011,k],.089,.089,28),i(c,0,[C,R+.011,k],[C,R+.016,k],.09,.09,28),i(c,0,[C,R+.016,k],[C,R+.096,k],.033,.05,28),i(p,1,[C,R+.096,k],[C,R+.0965,k],.044,.044,28),n(c,0,[[C+.044,R+.086,k],[C+.073,R+.079,k],[C+.065,R+.056,k],[C+.039,R+.049,k]],.005,!1,4)}function z(C,R,k){i(b,2,[C,R+.001,k],[C,R+.143,k],.066,.057,32),i(v,2,[C,R+.142,k],[C,R+.148,k],.058,.058,32);for(let D=0;D<3;D++){let ht=function(O){return[C+$*(1-gn(1.91*O)),R+.119+(.37-.054*D)*de(1.62*O),k+ct*.101*O*O]},$=D===1?-.092:.024+D*.029,ct=D===2?1:-1;n(4543276,0,[0,.25,.5,.75,1].map(ht),.0026,!1,3);for(let O=0;O<4;O++){let tt=.554+O*.142,[Q,K,gt]=ht(tt);if(O===3){e(10068070,0,Q,K,gt,.009,.011,.009);continue}for(let kt=0;kt<5;kt++){let Dt=kt*2*Be/5+D+.4*O;s(kt===2?16771022:c,5,5,5,(Kt,at)=>{let nt=(Kt-.5)*.042*(.1+.9*de(at*2.69));return[Q+de(Dt)*.032*at+gn(Dt)*nt,K+gn(Dt)*.032*at-de(Dt)*nt,gt+.009*de(at*5)-nt*nt*16+.015*at*(kt%2)]})}e(13144382,0,Q,K,gt-.009,.008,.01,.007)}}for(let D=0;D<7;D++){let $=D*2.4;s(3753523,0,5,12,(ct,ht)=>[C+.123*ht*gn($)+.04*(ct-.5)*de($)*de(Be*ht),R+.148+.076*de(3*ht)+.061*(D%2)*ht-.019*jl(ct-.5),k+.124*ht*de($)-.04*(ct-.5)*gn($)*de(Be*ht)])}}r(b,1,-.899,.228,5.351,.803,.355,3.79,.042),r(E,4,-.521,.094,5.351,.008,.012,3.719),r(v,2,-.496,.274,5.351,.006,.008,3.77);for(let C=0;C<4;C++){let R=3.958+C*.93;r(l,5,-.879,.459,R,.824,.213,.925,.073),r(u,5,-1.107,.843,R,.249,.681,.924,.096,0,0,.157),n(f,5,[[-.574,R-.451],[-.49,R-.439],[-.467,R-.38],[-.466,R+.38],[-.49,R+.439],[-.574,R+.451]].map(([k,D])=>[k,.486,D]),.003,!1,4)}for(let[C,R]of[4.079,4.494,6.391,6.802].entries())y(-.873,.77,R,.491,.464,.188,Be/2,C%2?-.224:-.105,C%2?.175:-.146,[_,T,11375737,_][C],7,C+3,h);V(1.023,.887,5.305,.568,3.751,6),z(1.041,.891,6.358),r(b,1,.966,.907,4.741,.304,.034,.414,.013),r(v,2,.966,.923,4.741,.305,.006,.406),r(d,0,.966,.928,4.741,.295,.008,.393),q(.966,.932,4.661);for(let C of[-1,1])N(C,7.962,1,!1),N(C,10.332,-1,!1),r(m,1,C*.957,.757,9.151,.701,.058,.837,.023),r(v,2,C*.957,.744,9.151,.705,.008,.842,.004),r(p,1,C*1.112,.409,9.151,.089,.686,.377,.03),q(C*.917,.787,9.07+C*.095);M(11.22,1.069),o(3.27,11.33),r(m,1,0,1.078,15.969,2.8,2.232,.149),r(p,1,-.232,1.144,15.854,1.742,1.55,.126,.059);for(let C of[-1,1]){let R=-.232+C*.897;r(E,4,R,1.244,15.869,.025,1.39,.009),r(v,2,R+C*.028,1.244,15.874,.009,1.399,.018)}r(E,4,-.232,1.94,15.847,1.764,.019,.035);for(let C=0;C<7;C++)r(C%2?14469551:14864567,5,-.232,.668+C*.188,15.774,1.719,.185,.106,.039);for(let C of[-1,1]){let R=-.232+C*.691;i(v,2,[R,1.48,15.754],[R,1.48,15.693],.055,.055,24),i(p,2,[R,1.48,15.698],[R-C*.05,1.443,15.569],.012),i(v,2,[R-C*.05,1.477,15.565],[R-C*.05,1.45,15.561],.04,.04,24),i(16772038,4,[R-C*.05,1.449,15.561],[R-C*.05,1.372,15.549],.041,.057,24),i(v,2,[R-C*.05,1.373,15.549],[R-C*.05,1.368,15.549],.057,.057,24)}r(p,1,-.231,.237,14.62,1.598,.445,2.154,.061),r(E,4,-.231,.093,13.544,1.483,.009,.01),r(h,5,-.231,.41,14.62,1.611,.289,2.139,.089),r(c,5,-.231,.55,14.62,1.622,.241,2.146,.089);function Y(C,R,k){let D=2*C-1,$=jl(D),ct=Math.max(0,($-.77)/.23),ht=Math.max(0,(.157-R)/.157),O=.996*(D-.188*ct*ct*Math.sign(D)),tt=k?13.744+R*.591+.023*de(4*D):13.281+2.36*R+.21*ht*ht,Q=de(28*D+de(4*tt))*.007+gn(41*D-3*tt)*.004+de(7*D+tt*7)*.01,K=.366*ct**1.6+(k?0:.285)*ht**1.7,gt=.727+.029*gn(3.6*D)+.011*de(3*tt+D*3)+Q*(.51+ct+ht);return[-.231+O+.092*Math.sign(D)*ct+Q*ct+(k?.014*Math.sign(D)*ct:0),gt-K+(k?.023+.005*gn(D*18):0),tt]}s(c,11,86,52,(C,R)=>Y(C,R,!1)),s(10385750,7,86,18,(C,R)=>Y(C,R,!0));for(let C of[.032,.067,.937,.97])n(14864301,5,Array.from({length:65},(R,k)=>Y(k/64,C,!0)),.003,!1);for(let C=0;C<98;C++){let[R,k,D]=Y(C/97,0,!0);n(11835765,5,[[R,k,D],[R+.002,k-.008,D-.011],[R+.003*de(C),k-.011,D-.027]],.0027)}for(let C of[-1,1]){let R=-.232+C*.377;y(R,1.023,15.426,.787,.584,.234,C*.082,-.194,.045*C,_,7,C+4,f),y(R,.972,15.176,.764,.478,.257,C*.043,-.258,-C*.049,c,11,1.23*C,u)}y(-.232,.922,14.943,.661,.309,.171,.014,-.177,.019,10973249,7,4.1,h),V(1.106,.862,13.469,.383,3.919,6),z(1.084,.866,14.519);for(let[C,R,k]of[[0,.889,_],[1,.925,h]])r(k,5,1.074,R,13.292,.237,.033,.322,.005,.063+C*.105),r(u,0,1.078,R,13.292,.229,.027,.323,.002,.063+C*.105);return o(11.3,16.2),a()}function bw(){let r=5317,t=new Uint8Array(256*256*4);for(let n=0;n<t.length;n++)r=Math.imul(r,1664525)+1013904223>>>0,t[n]=r>>>24;let e=new Ji(t,256,256);return e.wrapS=e.wrapT=us,e.generateMipmaps=!0,e.minFilter=Hl,e.magFilter=zn,e.needsUpdate=!0,e}async function mx(){let r=await fetch("media/cabins.bin?v=7");if(!r.ok)throw Error("Cabin lighting "+r.status);let t=r.body.pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer()),n=0,i=0;for(let o=0;o<e.length;o+=2)n=n+e[o]&63,i=i+e[o+1]&15,e[o]=Math.round(n*255/63),e[o+1]=i*17;let s=new Ji(e,Ql,e.length/(2*Ql),da);return s.minFilter=s.magFilter=zn,s.needsUpdate=!0,s}function gx(r,t,e){let n=new Ji(new Uint8Array([217,0]),1,1,da);n.needsUpdate=!0;let i=new kn({side:ui,uniforms:{panorama:{value:e},viewSize:{value:new Et(1,1)},atlas:{value:n},tex:{value:bw()},size:{value:new Et(Ql,r)}},vertexShader:`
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
   }`});return t.then(s=>{s&&s.image.height===r?i.uniforms.atlas.value=s:console.warn("Cabin light map unavailable")}),i}var tc=Math.PI,tm=r=>Math.max(0,Math.min(1,r)),$h=r=>tm(r)**2*(3-2*tm(r));function _x(r,t,e){let n=new js,i=new hn(68,1,.018,45);n.background=t;let{height:s,groups:o}=px(),a=gx(s,e,t),l=o.map(({geo:_,from:p,to:m})=>{let b=new Qe(_,a);return n.add(b),{chunk:b,start:p,end:m}}),c=[[.101,0,1.239,-.214],[.159,0,1.275,.182],[.202,0,1.323,.645],[.26,.018,1.346,2.78],[.321,-.028,1.26,4.655],[.383,.047,1.277,7.18],[.434,0,1.316,10.77],[.477,.111,1.237,12.13],[.514,.097,1.298,12.988],[.55,-.232,1.302,14.003],[.582,-.805,1.275,14.55],[.607,-1.408,1.275,14.55]];function u(_,p){let m=Math.max(0,Math.min(c.length-2,c.findLastIndex(y=>y[0]<=_))),b=c[m],v=c[m+1],x=c[Math.max(0,m-1)],E=c[Math.min(c.length-1,m+2)],T=v[0]-b[0],S=tm((_-b[0])/T),P=T*(v[p]-x[p])/(v[0]-x[0]),M=T*(E[p]-b[p])/(E[0]-b[0]);return b[p]+(v[p]-b[p])*$h(S)+S*(1-S)*((1-S)*P-S*M)}let h=new hn(70,1,.053,30),f=new Ui(384,384);function d(_){let p=$h((_-.602)/.078);h.position.set(-1.184,.12*p+1.268,-14.55+.191*p),h.lookAt(.03,.936,-15.401-.15*p);for(let{chunk:m,start:b,end:v}of l)m.visible=v>11.3;return a.uniforms.viewSize.value.set(384,384),r.setRenderTarget(f),r.render(n,h),r.setRenderTarget(null),f.texture}function g(_,p,m,b=1){let v=b*Math.min(1.52,devicePixelRatio,Math.sqrt(162e4/(p*m))),x=Math.round(p*v),E=Math.round(m*v);(r.domElement.width!==x||r.domElement.height!==E)&&r.setSize(x,E,!1),a.uniforms.viewSize.value.set(x,E);let T=$h((_-.493)/.092),S=u(_,3),P=u(_,1),M=u(_,2);for(let{chunk:y,start:N,end:F}of l)y.visible=S<F+.46&&S>N-16.5;return i.aspect=p/m,i.fov=(p/m<.834?96:Math.min(83,2*Math.atan(1.208*m/p)*180/tc))+4*Math.sin(T*tc),i.position.set(P,M,-S),i.rotation.order="YXZ",i.rotation.y=T*tc/2+.032*Math.sin((_-.205)*29)*(1-T),i.rotation.x=-.042-.047*Math.sin(tc*$h((_-.117)/.377))+.042*T,i.rotation.z=.01*Math.sin(31*_)*(1-T)-.035*Math.sin(T*tc),i.updateProjectionMatrix(),r.render(n,i),!0}return{travel:g,reflect:d}}function xx(r){let t=mx().catch(()=>null),e=r.renderer,n=document.querySelector(".sky"),i=new Cn(n);i.colorSpace=An,n.naturalWidth?i.needsUpdate=!0:n.addEventListener("load",()=>{i.needsUpdate=!0},{once:!0});let s=_x(e,i,t);function o(a,l,c,u){let h=Math.max(0,Math.min(1,(a-.486)/.12)),f=Math.min(.94,.68*l/c/(n.naturalWidth/n.naturalHeight||1.65));return i.repeat.set(f,.68),i.offset.set((1-f)*(.83-.67*h),.025),s.travel(a,l,c,u)}return o.ready=t,o.reflect=a=>{r.glassView.value=s.reflect(a)},o}var Sw=r=>Math.max(0,Math.min(1,r)),ec=(r,t,e)=>Sw((r-t)/(e-t)),vx=(r,t,e)=>r+(t-r)*e,qe=(r,t,e)=>{let n=ec(r,t,e);return n*n*(3-2*n)},em=Math.PI,ni=.856,nm=.895,Kh=.943,yx=1370,Tw=yx*(Kh-ni);function im(r){let t=ec(r,ni,Kh);return yx*Math.min(r-ni,0)+Tw*(t-t**3+.5*t**4-.5)}function rm(r,t,e=0){let n=t<.834,i=qe(r,.611,.752),s=qe(r,.757,.861),o=.791,a=qe(r,.76,o),l=qe(r,o,.821),c=qe(r,o+.004,.824),u=qe(r,.827,ni+.004),h=ec(ni-r,0,ni-.766),f=h*(.94+5.9*h+1.65*h*h),d=1-qe(r,ni,Kh),g=im(r),_=qe(r,ni+.004,nm),p=Math.max(0,r-ni)*27,m=Math.max(0,r-nm)*27,b=.096*qe(r,ni,.865)+.177*Math.sin(10.7*p)*Math.exp(-5.1*p)*(1-qe(r,.89,.919)),v=.094*Math.sin(14*m)*Math.exp(-6.5*m)*(1-qe(r,.913,.932)),x=.017*qe(r,.73,.79)+.065*u-.082*_-v/10.75,E=qe(r,.944,.998),T=ec(r,ni,Kh),S=qe(r,.771,.882),P=qe(r,.86,.977),M=.004*Math.sin(p*9)*Math.exp(-4.8*p),y=qe(r,.953,1),N=y*(1-Math.cos(e*.43))*.5,F=y*Math.sin(e*.32),V=n?0:Math.max(0,t-1.83)*12.6,z=(n?27.35:26.6)+V+(n?-.97:-1.5)*S+(n?.52:.85)*P-(n?.32:.82)*N,Y=z*Math.exp(Math.log((n?.145:.318)/z)*(1-i)),C=.067+.208*qe(r,.663,.751)+.285*S-.088*P+.024*F,R=.012+.085*qe(r,.645,.754)-.071*s+.025*P+(n?.104:0)*s+.009*N,k=vx(.5,n?-.13:.145,i**2.28)+(n?.7:.885)*S-(n?.41:.43)*P+.16*F,D=vx(.155,n?-.18:.02,i**2.68)+.26*s-.28*Math.sin(s*em)-.112*P-.052*Math.sin(p*10.4)*Math.exp(-3.8*p)+(n?1.14:0)*s+.08*N,$=.042*Math.sin(i*em)-.012*Math.sin(em*S)+M,ct=112*r+g*.52+e*1.7*y;return{az:C,el:R,span:Y,focus:k,fy:D,fz:1.28*(1-i**2),bank:$,landing:l,noseGear:c,open:E,pitch:x,compression:b,flap:qe(r,.749,.824)*(1-qe(r,.922,.971)),spoilers:qe(r,.86,.874)*(1-qe(r,.917,.946)),fade:a,alt:f,distance:g,speed:d,smoke:ec(r,ni,.893),spin:ct,tyreRun:Math.max(0,g-im(ni)),noseRun:Math.max(0,g-im(nm)),light:a*(1-qe(r,.9,.94)),clock:r*27+e*y}}function sm(r,t,e){let{az:n,fy:i,el:s,alt:o,span:a,speed:l,distance:c}=t,u=.5+e*((i+2.42+o)*Math.cos(s)-18*Math.sin(s))/(a+8.64),h=-.075*c+4*(n-.46);r.style.transformOrigin="50% 63.5%",r.style.transform="translate3d("+h+"%,"+(u-.65)*100+"%,0) scale(1.41,"+(e<.834?1.63:1.51)+")",r.style.setProperty("--drift",-.189*c+"%"),r.style.setProperty("--streak",l*2.3+"px")}Oa.registerPlugin(re);re.config({ignoreMobileResize:!0});var ie=r=>document.querySelector(r),Ms=r=>Array.from(document.querySelectorAll(r)),xs=r=>Math.max(0,Math.min(1,r)),ys=(r,t,e)=>xs((r-t)/(e-t));function xe(r,t,e){let n=ys(r,t,e);return n*n*(3-2*n)}var mr=(r,t,e)=>r+(t-r)*e,Ue=(r,t)=>{r.style.opacity=t,r.style.visibility=t<1e-4?"hidden":"visible"},Lx=ie(".stage"),Gn=ie(".story"),Hn=ie("#craft"),Hr=ie("#airspace"),um=ie("#showroom"),Mx=ie(".approach"),ww=ie(".atmosphere"),Ew=ie(".shade"),bx=ie(".opening"),Aw=ie(".story-controls"),Cw=Ms(".scenes>div"),Rw=Ms(".interiors img"),rf=ie("#runway"),om=ie(".shadow"),nc=ie("#airspace img"),Qh=ie("#showroom img"),Sx=ie(".inspect"),Tx=ie("#pins"),Pw=ie("#a-title"),ze,sf,Pn=matchMedia("(prefers-reduced-motion:reduce)"),en=innerWidth,Se=Lx.offsetHeight,ki=en/Se<.834;function wx(){en=innerWidth,Se=Lx.offsetHeight,ki=en/Se<.834}function Iw(){if(!Pn.matches&&Hn.getContext("webgl2",{alpha:!0,antialias:!0}))try{ze=hx(Hn),sf=xx(ze),sf.ready.then(()=>{!bi&&Ki>.103&&Ki<.686&&Hn.parentElement===Hr&&fo(Ki,!0)})}catch(r){console.warn("Switching to pre-rendered aircraft",r),ze=null}}var vs=[0,.18,.327,.465,.757,1],Ex=["In flight","Flight deck","Lounge","Suite","Cruise","Arrival"];function ba(r,t=0){Qi();let e=r.offsetTop+(r.offsetHeight-r.firstElementChild.offsetHeight)*t;window.scrollTo({top:e,behavior:Pn.matches?"instant":"smooth"})}var Dw=ie(".timeline");vs.forEach((r,t)=>{let e=document.createElement("button");e.setAttribute("aria-label","View "+Ex[t]),e.title=Ex[t],e.onclick=()=>t===5&&!Pn.matches?pm():ba(Gn,r),Dw.append(e)});var Lw=Ms(".timeline button"),Wr=ie("#play"),bi,ic,Ux=ie("#replay");function Qi(){bi&&(cancelAnimationFrame(bi.frame),ic?.update(),ic?.getTween()?.progress?.(1),bi=null,hf(),gr<1&&Ki>=.602&&scrollY<Gn.offsetHeight&&fo(Ki,!0),Wr.classList.remove("on"),Wr.lastElementChild.textContent="Play tour",Wr.setAttribute("aria-label","Play flight tour"))}Wr.onclick=()=>bi?Qi():uf();function pm(){if(Qi(),Pn.matches){ba(Gn,1);return}uf(.741)}Ux.onclick=pm;function uf(r){let t=Gn.offsetHeight-Se,e={f:r??scrollY/t};e.f>.965&&(e.f=0),Wr.classList.add("on"),Wr.lastElementChild.textContent="Pause",Wr.setAttribute("aria-label","Pause flight tour");let n=()=>{scrollTo({top:t*e.f,behavior:"instant"}),fo(e.f)},i=0,s=o=>{if(bi){if(i){let a=xe(e.f,.737,.776)*(1-xe(e.f,.83,.867));e.f=Math.min(1,e.f+Math.min(126,o-i)/(27e3+13e3*a))}i=o,n(),e.f>=1?Qi():bi.frame=requestAnimationFrame(s)}};bi={frame:requestAnimationFrame(s)},n()}for(let r of["wheel","touchstart","keydown"])window.addEventListener(r,t=>{Wr.contains(t.target)||Qi()},{passive:!0});document.addEventListener("click",r=>{Wr.contains(r.target)||Qi()},!0);ie("#scroll").onclick=()=>ba(Gn,vs[1]);ie("#skip").onclick=()=>{Qi(),ie("#plan").scrollIntoView()};var Ki=-1,of=0,lc=0,am=0,Nx=ie("#air-picture"),jh=0,af=!1;function Fx(r){if(lc=0,!(!ze||document.hidden||Pn.matches||bi||Ki<.953||Hn.parentElement!==Hr||scrollY>Gn.offsetHeight-Se*.25)){if(af){Nx.classList.add("drift");return}if(r-am>=32){of+=Math.min(.09,(r-am)/1e3),am=r;let t=rm(Ki,en/Se,of);sm(rf,t,en/Se),ze(t,Math.max(.93,gr))}lc=requestAnimationFrame(Fx)}}function hf(){!lc&&!bi&&Ki>=.953&&scrollY<=Gn.offsetHeight-Se*.25&&(lc=requestAnimationFrame(Fx))}document.addEventListener("visibilitychange",hf);var Ax=0,ya=0,tf=0,gr=1,ff;function mm(r){let t=performance.now(),e=t-Ax;Ax=t,e>80&&e<3e3?jh++:e<45&&(jh=Math.max(0,jh-1)),jh>=3&&(af=!0),e>1600?ya=0:e>42?ya++:ya=Math.max(0,ya-1),tf=e<20?tf+1:0,tf>45&&gr<1&&(gr=Math.min(1,gr*1.18),tf=0),ya>=3&&(gr=Math.max(.55,gr*.78),ya=0),ze(r,gr),gr<1&&!bi&&(ff=setTimeout(()=>{!bi&&(!lc||af)&&ze(r,1)},220))}function fo(r,t=!1){if(r===Ki&&!t)return;clearTimeout(ff),Ki=r,Ki<=.953?(of=0,Nx.classList.remove("drift")):hf();let e=Pn.matches?vs[Math.min(5,Math.floor(r*5.7))]:r,n=1-xe(e,.012,.085);Ue(bx,n),bx.inert=e>.075,Aw.classList.toggle("start",e<.055);let i=ys(e,0,.158),s=Math.exp(3.62*i**2.19),o=xe(e,.12,.147);Ue(Mx,ze?1-o:o>=1?0:1),Mx.style.transform="scale("+s+")",ww.style.transform="scale("+(1+.16*i-.11*xe(e,.681,.92))+")";let a=[[.115,.163,.225,.288],[.235,.288,.373,.438],[.385,.438,.509,.579],[.533,.579,.605,.651]],l=[];for(let h=0;h<3;h++){let[f,d,g,_]=a[h];e>f&&e<_&&l.push([h,ys(e,f,_),xe(e,f,d)])}let c=e>=.602,u=ze&&e>.103&&e<.602&&sf(e,en,Se,Math.max(.84,gr));if(Rw.forEach((h,f)=>{let[d,g,_,p]=a[f],m=xe(e,f===0?.113:d,g)*(1-xe(e,f===3?_:a[f+1][1]-.007,p));if(h.style.zIndex=f+2,Ue(h,ze?0:m),m>0&&(!u||f===3)){let b=ys(e,d,p);h.style.transformOrigin=f===2?"78% 36%":f===1?"50% 44%":"50% 50%",h.style.transform="scale("+(1+b*b*(f===3?2.72:.48))+")"}}),(u||c)&&Hn.parentElement!==Hr&&Hr.append(Hn),Ue(Hr,u?xe(e,.108,.128)*(1-xe(e,.588,.602)):c?ze?xe(e,.602,.645):1:0),c||Ue(rf,0),Ue(om,0),u){Ue(Hn,1),Ue(nc,0);let h=xe(e,.112,.148);Hr.style.maskImage=h<1?"radial-gradient(ellipse "+(10+104*h)+"% "+(9+102*h)+"% at 50% "+(ki?38:42)+"%, black 62%, transparent 100%)":"none"}else if(c){Hr.style.maskImage="none";let h=rm(e,en/Se,of),{fade:f,pitch:d,alt:g}=h;if(Ue(rf,f),f>0&&sm(rf,h,en/Se),Ue(Hn,ze?1:0),ze)e>.602&&e<.686&&sf.reflect(e),mm(h);else{let p="media/"+(e>.942?"land":h.noseGear>.7?"wheels":"flight")+".webp";nc.getAttribute("src")!==p&&(nc.src=p);let m=en/Se;nc.style.transform="translateY("+-Math.min(4,g*1.35)+"%) rotate("+-d+"rad) scale("+(ki?1.034:1)+")",om.style.top=50+.207*m*590/1050*100+"%",Ue(om,.62*xe(e,.822,ni))}Ue(nc,ze?0:1)}Ew.style.opacity=1,Cw.forEach((h,f)=>{let[d,g,_,p]=f===3?[.695,.74,.766,.815]:f===4?[.881,.937,1.07,1.1]:a[f],m=xe(e,d+.01,g)*(1-xe(e,_-.005,p-.022));f===4&&(Ux.disabled=m<.98),Ue(h,m),h.style.transform="translateY("+(1-m)*26+"px)"}),Lw.forEach((h,f)=>{let d=ys(e,vs[f],vs[f+1]??1.01);h.style.setProperty("--progress",(e>=vs[f]?f===0||f===5?100:Math.max(20,d*100):0)+"%"),h.setAttribute("aria-current",f===vs.findLastIndex(g=>g<=e)?"step":"false")}),window.Altura?.sound(e)}var zi=ie("#aircraft"),Uw=ie(".spec-copy"),Nw=ie(".cut-copy"),Ox=Ms("#view-controls button");Ox.forEach((r,t)=>r.onclick=()=>ba(zi,[.195,.538,.759][t]));var Cx=-1;function lm(r,t=!1){if(r===Cx&&!t)return;clearTimeout(ff),Cx=r;let e=Pn.matches?[.18,.51,.76,1][Math.min(3,Math.floor(r*3.5))]:r,n=xe(e,.038,.19),i=xe(e,.273,.492),s=xe(e,.556,.752),o=xe(e,.823,.991),a=xe(e,.35,.483)*(1-xe(e,.811,.907)),l=xe(e,.881,.976),c=xe(e,.954,.998),u=ki?29.6:Math.max(29,33.8*en/Se),h=mr(mr(u,ki?Math.max(16,31*en/Se):19.4,i),ki?26.75:29.8,o),f=ki?mr(mr(-.52,-1.18,i),-.12,o):mr(-.198*s,-.05,o),d=mr(mr(ki?0:-4.22*n,1.22,i),0,o),g=mr(ki?-1.13*i:0,1.1,o),_=mr(1.564-.57*s,.124,o),p=ie("#apron");Ue(p,l),Hn.parentElement!==um&&um.append(Hn),Ue(Hn,ze?1:0);let m={el:_,bank:f,span:h-(ki?1.16:5.4)*l,focus:d-.73*l,fy:g-.6*l,az:.31*o,lift:a,landing:l,compression:.096*l,open:c,spin:74*e,clock:27*e,fade:l,shadowOnly:!0};if(ze)mm(m);else{let T=e>.96?"media/land.webp":e>.93?"media/flight.webp":a>.22?"media/cut.webp":"media/top.webp";Qh.getAttribute("src")!==T&&(Qh.src=T),Qh.style.transform=a>.22?"translateY("+100*g/h*Math.cos(_)*en/Se+"%) rotate("+(f+.22)+"rad) scale("+22/h*Math.max(1,en/Se*590/1050)+")":ki&&e<.92?"rotate(-36deg) scale(1.36)":"none"}Ue(Qh,ze?0:1);let b=ie("#enter");Ue(b,c),b.inert=c<.8;let[v,x]=ze?.entry||[74,50];b.style.left=v+"%",b.style.top=x+"%",Ue(Pw,1-n),Ue(Uw,n*(1-xe(e,.255,.359))),Ue(Nw,xe(e,.315,.441)*(1-xe(e,.82,.926)));let E=xe(e,.463,.534)*(1-xe(e,.819,.877));Ue(Sx,E),Ue(Tx,E),Tx.inert=Sx.inert=E<.5,Ms("#pins button").forEach((T,S)=>{let P=([-4,-1.55,1.37,4.36,6.84][S]-d)/h;T.style.left=50+100*P*Math.cos(f)+"%",T.style.top=50+100*(P*Math.sin(f)+g/h*Math.cos(_))*en/Se+"%"}),Ox.forEach((T,S)=>T.setAttribute("aria-pressed",S===(e<.37||e>.91?0:e<.609?1:2)))}ie("#enter").onclick=()=>{Qi(),ie("figure button").click()};var Ma=ie("#cabin"),hm=ie(".track"),fm=Ms(".album-title button"),gm=()=>Math.max(0,hm.offsetWidth+hm.offsetLeft*2-en),Bx=0;function cm(r){Bx=r,hm.style.transform="translate3d("+-r*gm()+"px,0,0)",ie(".album-rule").style.setProperty("--pos",5+95*r+"%"),fm[0].disabled=r<.001,fm[1].disabled=r>.999}fm.forEach((r,t)=>r.onclick=()=>ba(Ma,xs(Bx+(t*2-1)*en*.65/Math.max(1,gm()))));Ms("figure button").forEach(r=>r.addEventListener("focus",()=>{r.matches(":focus-visible")&&ba(Ma,xs((r.offsetLeft-en*.16)/gm()))}));var lf=ie("header"),Rx=Ms("nav a"),Fw=ie("#routes"),Ow=ie("#departures");function Px(){let r=scrollY,t=[Fw,Ow].some(n=>r>=n.offsetTop-48&&r<n.offsetTop+n.offsetHeight-48);lf.classList.toggle("solid",r>Gn.offsetHeight-86),lf.classList.toggle("dark",t);let e=Rx.findLastIndex(n=>ie(n.hash).offsetTop<r+Se*.32);Rx.forEach((n,i)=>{i===e?n.setAttribute("aria-current","location"):n.removeAttribute("aria-current")})}var cc=ie(".closing"),ef=ie("#final-air"),nf=ie("#final-air img"),Ix=ie(".final-sky"),$i=0,rc=0,Dx=0,sc=0,oc=-1,ac=0;function Bw(r){let t=xe(r,.709,.867),e=xe(r,.55,1),n=xe(r,.527,.689),i=xe(r,.552,.705),s=ef.clientHeight,o=innerHeight-ie("footer").offsetHeight-lf.offsetHeight,a=ki?.87:Math.min(.536,Math.max(.32,(o-12)*3.23/en)),c=24.75/a*(1.09-.09*e),u=Math.max(en*a*.145+10,o*.5),h=Math.min(Se*.15,Math.max(0,Se*.27-u)),f=1-(1-r)**2.42,d=xe(r,.89,1)*Math.sin(ac*.37),g=(.062+.028*Math.sin(Math.PI*r))*(1-xe(r,.71,.888)),_=.099*t+.081*Math.sin(Math.PI*ys(r,.714,.826)),p=-(1-f)*(.55+.51*a),m=(1-t)*.114*Se,b=Math.max(0,cc.getBoundingClientRect().bottom-lf.offsetHeight-u-en*a*.162-8),v=s/2-u-Math.min(b,m+h*(1-e));ef.style.transform="translate3d("+p*100+"%,"+v+"px,0)";let x=xe(r,.313,.527);if(Ix.style.maskImage="linear-gradient(black "+(80-40*x)+"%,transparent "+(100-43*x)+"%)",Ix.style.backgroundPosition="50% 50%,"+(50+9*r)+"% "+(55+44*r)+"%",Hn.parentElement!==ef&&ef.append(Hn),Ue(Hn,ze?1:0),Ue(nf,ze?0:1),ze){let E={span:c,el:.046-.027*e+.008*d,az:.309-.211*e+.024*d,fy:.891,landing:n,noseGear:i,pitch:g,compression:_,fade:xe(r,.529,.843)*.41,shadowOnly:!0,alt:(1-t)*3,clock:8*r+ac,flap:.5*(1-e),spin:64*r+ac,tyreRun:Math.max(0,f-.95)*150,noseRun:Math.max(0,f-.991)*150};r>=1?ze(E,1):mm(E)}else{let E=n>.76?"media/wheels.webp":"media/flight.webp";nf.getAttribute("src")!==E&&(nf.src=E),nf.style.transform="scale("+a*1.12*Math.max(1,en/s*.562)+") rotate("+-g+"rad)"}}function dm(r){if(rc=0,document.hidden||scrollY+innerHeight<cc.offsetTop){$i=0,oc=-1;return}let t=cc.offsetTop-Se*.11,e=document.documentElement.scrollHeight-innerHeight,n=Pn.matches?1:ys(scrollY,t,e-1);if(n===0&&$i===0&&oc===0)return;let i=Math.min(.105,Math.max(.008,(r-Dx)/1e3)),s=n-$i;if(n===1&&$i===1&&i<.041){rc=requestAnimationFrame(dm);return}oc=n,Dx=r;let o=Math.sign(s)*Math.min(Math.abs(s)*(1-Math.exp(-i*9)),i*(s<0?.78:.42));$i=Pn.matches||Math.abs(s)<.001?n:$i+o,$i===1&&!Pn.matches?ac+=i:ac=0,clearTimeout(ff),Bw($i),!Pn.matches&&(n!==$i||n===1&&!af)&&(rc=requestAnimationFrame(dm))}function cf(){if(scrollY+innerHeight<cc.offsetTop){$i=0,oc=-1;return}rc||(rc=requestAnimationFrame(dm))}function zx(){Qi(),cancelAnimationFrame(sc),$i=0,oc=-1;let r=0,t=e=>{r||(r=e);let n=ys(e-r,0,4250);scrollTo({top:mr(cc.offsetTop-70,document.documentElement.scrollHeight-innerHeight,n*n*(3-2*n)),behavior:"instant"}),cf(),sc=n<1?requestAnimationFrame(t):0};sc=requestAnimationFrame(t)}ie("#watch").onclick=()=>uf(0);ie("#flypast").onclick=zx;for(let r of["wheel","touchstart","keydown","pointerdown"])addEventListener(r,()=>{cancelAnimationFrame(sc),sc=0},{passive:!0});document.addEventListener("visibilitychange",cf);function zw(){wx(),Iw();for(let[s,o]of[[Gn,fo],[zi,lm],[Ma,cm]]){let a={p:0},l=Oa.to(a,{p:1,ease:"none",onUpdate:()=>{if(!(s===Gn&&bi)){if(s.offsetTop>scrollY+Se||s.offsetTop+s.offsetHeight<scrollY){s===Ma&&cm(a.p);return}o(a.p)}},scrollTrigger:{trigger:s,start:"top top",end:()=>"+="+(s.offsetHeight-Se),scrub:Pn.matches?!0:.49,invalidateOnRefresh:!0}});s===Gn&&(ic=l.scrollTrigger)}let r=!1;function t(){r=!1;let s=scrollY;Px(),hf(),cf(),s<Gn.offsetHeight&&Hn.parentElement!==Hr&&fo(xs(s/(Gn.offsetHeight-Se)),!0),s+Se>=zi.offsetTop-10&&s<zi.offsetTop+zi.offsetHeight&&Hn.parentElement!==um&&lm(xs((s-zi.offsetTop)/(zi.offsetHeight-Se)),!0)}function e(){wx(),Px(),cf(),scrollY<Gn.offsetHeight?fo(xs(scrollY/(Gn.offsetHeight-Se)),!0):scrollY+Se>=zi.offsetTop-10&&scrollY<zi.offsetTop+zi.offsetHeight&&lm(xs((scrollY-zi.offsetTop)/(zi.offsetHeight-Se)),!0),cm(xs((scrollY-Ma.offsetTop)/(Ma.offsetHeight-Se)))}addEventListener("scroll",()=>{r||(r=!0,requestAnimationFrame(t))},{passive:!0}),re.addEventListener("refresh",e),Pn.addEventListener("change",()=>{Qi(),re.refresh()}),document.fonts.ready.then(()=>re.refresh());function n(){Qi();let s=location.hash==="#cockpit"?vs[1]:Pn.matches?.428:.325;scrollTo({top:Math.round(s*(Gn.offsetHeight-Se)),behavior:"instant"}),ic?.update(),ic?.getTween()?.progress?.(1),fo(s,!0)}addEventListener("hashchange",()=>{(location.hash==="#interior"||location.hash==="#cockpit")&&n()});let i=()=>{re.refresh(),location.hash==="#arrival"?pm():location.hash==="#interior"||location.hash==="#cockpit"?n():location.hash==="#tour"&&!Pn.matches?uf(0):location.hash==="#finale"&&(Pn.matches?scrollTo(0,document.documentElement.scrollHeight):zx())};document.readyState==="complete"?requestAnimationFrame(i):addEventListener("load",i,{once:!0}),e(),requestAnimationFrame(()=>{ze&&scrollY===0&&(Ue(Hr,0),ze({span:30}))}),Pn.matches||Oa.fromTo(".intro img",{xPercent:-9},{xPercent:9,ease:"none",scrollTrigger:{trigger:".intro",start:"top 90%",end:"bottom 20%",scrub:!0}})}zw();})();
