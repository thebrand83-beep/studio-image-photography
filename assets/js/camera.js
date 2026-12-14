/* Nikon Z8 + NIKKOR Z 24-70mm f/2.8 S scroll scene (original code for Studio Image Photography)
 * 100 photorealistic studio frames scrubbed by scroll on a 2D canvas.
 * Beats: profile + callouts -> zoom 24->70 -> orbit to rear -> flare to black -> dive into the EVF
 * -> Nikon-style HUD, focus lock (beep) + shutter (click) -> captured frame flies into the portfolio. */
(function(){
'use strict';
var S={};
var FR_END=.66, BASE='assets/camera/';
function clamp(x,a,b){return Math.min(b,Math.max(a,x));}
function seg(p,a,b){return clamp((p-a)/(b-a),0,1);}
function sm(x){return x*x*(3-2*x);}
function win(p,a,b,f){f=f||.03;return Math.min(sm(seg(p,a,a+f)),1-sm(seg(p,b-f,b)));}
function lerp(a,b,u){return a+(b-a)*u;}
function hex(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(function(x){return x+x;}).join('');var n=parseInt(c,16);return [n>>16&255,n>>8&255,n&255];}
function mix(a,b,u){return 'rgb('+[0,1,2].map(function(i){return Math.round(lerp(a[i],b[i],u));}).join(',')+')';}

/* ---------- Sound engine (iOS/iPadOS Safari + Home Screen web app safe) ----------
 * Two engines: decoded Web Audio buffers (low latency) and primed HTML5 <audio> elements
 * (keep working when the AudioContext is suspended/interrupted, and respect iOS audio session).
 * Both are unlocked on the first real user gesture; listeners stay attached so an interrupted
 * context (app switch, Home Screen relaunch, phone call) is resumed on the next tap. */
var AUD_BASE='assets/audio/',NAMES=['af-beep','shutter','zoom-tick'];
var IOS=/iP(hone|ad|od)/.test(navigator.platform||'')||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1)||/iPhone|iPad|iPod/.test(navigator.userAgent);
var audio={on:false,ctx:null,buf:{},pool:{},htmlOk:false,ctxOk:false,listeners:[]};
var LOG=window.__sipAudioLog=window.__sipAudioLog||[];
try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
function ext(){var t=document.createElement('audio');return t.canPlayType&&t.canPlayType('audio/mpeg')?'.mp3':'.wav';}
function makePool(){if(audio.pool[NAMES[0]])return;var e=ext();NAMES.forEach(function(n){var arr=[];for(var i=0;i<(n==='zoom-tick'?4:3);i++){var el=new Audio();el.preload='auto';el.src=AUD_BASE+n+e;el.setAttribute('playsinline','');el.volume=n==='zoom-tick'?.55:1;arr.push(el);}audio.pool[n]={els:arr,i:0};});}
function ctxGet(){if(audio.ctx)return audio.ctx;var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{audio.ctx=new A();}catch(e){return null;}
  audio.ctx.onstatechange=function(){audio.ctxOk=audio.ctx.state==='running';notify();};
  NAMES.forEach(function(n){fetch(AUD_BASE+n+'.wav').then(function(r){return r.arrayBuffer();}).then(function(ab){
    var done=function(b){audio.buf[n]=b;};var pr=audio.ctx.decodeAudioData(ab,done,function(){});if(pr&&pr.then)pr.then(done).catch(function(){});}).catch(function(){});});
  return audio.ctx;}
function unlockCtx(){var a=ctxGet();if(!a)return;try{var b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0);}catch(e){}
  if(a.state!=='running'&&a.resume){try{var pr=a.resume();if(pr&&pr.then)pr.then(function(){audio.ctxOk=a.state==='running';notify();}).catch(function(){});}catch(e){}}
  audio.ctxOk=a.state==='running';}
function unlockHtml(){if(audio.htmlOk)return;makePool();var pend=0,ok=0;NAMES.forEach(function(n){audio.pool[n].els.forEach(function(el){pend++;el.muted=true;var pr;try{pr=el.play();}catch(e){pr=null;}
  var fin=function(good){if(good)ok++;try{el.pause();el.currentTime=0;}catch(e){}el.muted=false;if(--pend===0&&ok>0){audio.htmlOk=true;notify();}};
  if(pr&&pr.then)pr.then(function(){fin(true);}).catch(function(){fin(false);});else fin(true);});});}
var unlockAt=0;function unlocked(){var u=audio.ctxOk||audio.htmlOk;if(u&&!unlockAt)unlockAt=Date.now();return u;}
function gesture(){unlockCtx();unlockHtml();notify();}
/* sound is off by default: only touch audio APIs after the visitor turns sound on (the sound button itself is a gesture) */
['touchend','pointerup','click','keydown','touchstart','pointerdown'].forEach(function(e){document.addEventListener(e,function(){if(audio.on)gesture();},{capture:true,passive:true});});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&audio.ctx&&audio.ctx.state!=='running'){audio.ctxOk=false;notify();}});
function play(n){
  if(!audio.on)return false;
  var a=audio.ctx,useHtml=IOS&&audio.htmlOk;
  if(!useHtml&&a&&a.state==='running'&&audio.buf[n]){try{var s=a.createBufferSource(),g=a.createGain();s.buffer=audio.buf[n];g.gain.value=n==='zoom-tick'?.5:1;s.connect(g).connect(a.destination);s.start(0);LOG.push({n:n,e:'webaudio',t:Date.now()});return true;}catch(e){}}
  if(audio.htmlOk){var p=audio.pool[n];if(p){var el=p.els[p.i++%p.els.length];try{el.currentTime=0;var pr=el.play();if(pr&&pr.catch)pr.catch(function(){});LOG.push({n:n,e:'html',t:Date.now()});return true;}catch(e){}}}
  if(a&&a.state==='running'&&audio.buf[n]){try{var s2=a.createBufferSource();s2.buffer=audio.buf[n];s2.connect(a.destination);s2.start(0);LOG.push({n:n,e:'webaudio',t:Date.now()});return true;}catch(e){}}
  LOG.push({n:n,e:'blocked',t:Date.now()});return false;}
function beep(){play('af-beep');}
function click(){play('shutter');}
function tick(){play('zoom-tick');}
function notify(){audio.listeners.forEach(function(f){try{f();}catch(e){}});}
window.SIPAudio={play:play,state:function(){return {on:audio.on,ctx:audio.ctx?audio.ctx.state:'none',html:audio.htmlOk,unlocked:unlocked(),ios:IOS};}};

function init(root,opts){
  destroy();
  S={root:root,alive:true};
  var stage=root.querySelector('.cam-stage'),cv=root.querySelector('canvas'),ctx=cv.getContext('2d');
  var q=function(s){return root.querySelector(s);};
  var skip=q('.cam-skip'),target=opts.target||'#cam-land .mf-shot';var co={body:q('.co-body'),lens:q('.co-lens'),zoom:q('.co-zoom')},intro=q('.cam-intro'),p1=q('.p1'),p2=q('.p2'),evf=q('.evf'),scr=q('.evf-screen'),af=q('.af'),sh=q('.shutter'),cnt=q('.cnt'),mmEl=q('.co-zoom .mm'),zc=q('.co-zoom .zc'),fly=q('.fly'),snd=q('.snd');
  var zoomTxt=(window.SIP_ZOOM||null);
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var meta=null,imgs=[],ok=[],R=1,W=0,H=0,top=0,len=1,started=false,prevP=null,count=1248;
  var cream=hex(getComputedStyle(document.documentElement).getPropertyValue('--cream').trim()||'#f7f3ec');
  var SL={he:['הפעל סאונד','סאונד פעיל','סאונד כבוי'],en:['Tap for Sound','Sound On','Sound Off']};
  var sndL=snd.querySelector('.snd-l');
  function sndUI(){var L=(document.documentElement.lang||'he').slice(0,2)==='en'?'en':'he',st=!audio.on?0:(unlocked()?1:0);
    if(sndL)sndL.textContent=SL[L][st];snd.setAttribute('aria-pressed',audio.on?'true':'false');snd.dataset.state=audio.on?(st===1?'on':'locked'):'off';}
  audio.listeners=[sndUI];sndUI();
  snd.onclick=function(){gesture();audio.on=!audio.on;sndUI();if(audio.on)setTimeout(click,60);};
  if(skip)skip.onclick=function(e){e.preventDefault();var t=document.getElementById('cam-land')||root.nextElementSibling;if(t){var y=t.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr'))||70);scrollTo({top:y,behavior:reduced?'auto':'smooth'});setTimeout(function(){try{t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}catch(_){}} ,reduced?0:700);}};
  fly.src=opts.evf;if(opts.evfPos)fly.style.objectPosition=opts.evfPos;
  function portrait(){return innerWidth/innerHeight<.9;}
  function size(){
    if(reduced){root.classList.add('static');}
    else root.style.height=((portrait()?1.6:2.0)*innerHeight+innerHeight)+'px'; /* v11: scroll distance cut ~55% (was 3.6/4.4) */
    R=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;cv.width=Math.round(W*R);cv.height=Math.round(H*R);
    var r=root.getBoundingClientRect();top=r.top+scrollY;len=Math.max(1,root.offsetHeight-H);
  }
  function load(){
    if(started||!meta)return;started=true;
    var n=meta.n,order=[],seen={};var lite=innerWidth<820||(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||'')));[12,6,3,lite?2:1].forEach(function(st){for(var i=0;i<n;i+=st)if(!seen[i]){seen[i]=1;order.push(i);}}); /* v11: light mobile version loads every 2nd frame */
    var act=0,pos=0;
    function next(){while(act<6&&pos<order.length){(function(i){var im=new Image();act++;im.decoding='async';im.onload=function(){ok[i]=true;act--;if(S.alive){draw(true);next();}};im.onerror=function(){act--;next();};im.src=BASE+'d/'+String(i).padStart(3,'0')+'.webp';imgs[i]=im;})(order[pos++]);}}
    next();
  }
  function nearest(i){for(var d=0;d<meta.n;d++){if(ok[i-d])return i-d;if(ok[i+d])return i+d;}return -1;}
  function place(el,ax,ay,side,lift,vis){
    el.style.opacity=vis;if(vis<=0.001)return;
    var dot=el.querySelector('.dot'),v=el.querySelector('.ln.v'),hz=el.querySelector('.ln.h'),tx=el.querySelector('.tx');
    var tw=Math.min(300,W*0.42),y2=ay-lift;
    dot.style.cssText='left:'+(ax-3.5)+'px;top:'+(ay-3.5)+'px';
    v.style.cssText='left:'+ax+'px;top:'+y2+'px;width:1px;height:'+(lift*sm(clamp(vis*1.4,0,1)))+'px';
    var x0=side<0?ax-tw:ax;
    x0=clamp(x0,12,W-tw-12);
    hz.style.cssText='left:'+Math.min(ax,x0+(side<0?0:0))+'px;top:'+y2+'px;height:1px;width:0';
    tx.style.cssText='left:'+x0+'px;top:'+(y2-tx.offsetHeight)+'px;width:'+tw+'px;text-align:'+(side<0?'right':'left');
  }
  function draw(force){
    if(!meta||!S.alive)return;
    var vh=innerHeight,rr=root.getBoundingClientRect();top=rr.top+scrollY;len=Math.max(1,rr.height-H);var raw=-rr.top/len,p=clamp(raw,0,1);
    if(!force&&(raw<-1.5||raw>1.8)){fly.style.display='none';scr.style.visibility='';var cc=document.querySelector(target);if(cc)cc.style.visibility='';return;}
    var t=reduced?0:clamp(p/FR_END,0,1);
    var fi=Math.round(t*(meta.n-1)),f=meta.f[fi]||meta.f[0];
    // background: cream -> black through a flare
    var L=(f[5]!=null)?f[5]:255;var dark=sm(seg(t,.9,.99));
    var bg=mix([L,L,L],[0,0,0],dark);
    root.style.setProperty('--cam-bg',bg);
    ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,cv.height);
    var fw=meta.w,fh=meta.h,base=Math.min(W/fw,H/fh)*(portrait()?1:.8);if(portrait())base=Math.max(base,W*1.12/fw);
    var cover=Math.max(W/fw,H/fh),dive=sm(seg(t,.8,1));
    var k=lerp(base,Math.max(cover,base),dive),dw=fw*k,dh=fh*k,ox=(W-dw)/2,oy=H*lerp(portrait()?.55:.6,.5,dive)-dh/2;
    var j=nearest(fi);
    if(j>=0&&p<FR_END+.06){ctx.setTransform(R,0,0,R,0,0);ctx.globalAlpha=1-sm(seg(p,FR_END,FR_END+.04));ctx.drawImage(imgs[j],ox,oy,dw,dh);ctx.globalAlpha=1;}
    // lens flare
    var fl=win(t,.74,.9,.07);
    if(fl>0){ctx.setTransform(R,0,0,R,0,0);var cx=W*.5,cy=H*.45,rad=Math.max(W,H)*lerp(.2,.9,fl);
      var g=ctx.createRadialGradient(cx,cy,0,cx,cy,rad);g.addColorStop(0,'rgba(255,250,235,'+(.95*fl)+')');g.addColorStop(.25,'rgba(255,224,170,'+(.55*fl)+')');g.addColorStop(1,'rgba(255,220,160,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
      ctx.globalCompositeOperation='lighter';[[.35,.06],[-.25,.035],[-.6,.05]].forEach(function(s){var gx=cx+(cx-W*.2)*s[0],gy=cy+(cy-H*.2)*s[0],gr=Math.max(W,H)*s[1];var g2=ctx.createRadialGradient(gx,gy,0,gx,gy,gr);g2.addColorStop(0,'rgba(201,168,102,'+(.35*fl)+')');g2.addColorStop(1,'rgba(201,168,102,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(gx,gy,gr,0,7);ctx.fill();});ctx.globalCompositeOperation='source-over';}
    // overlays
    var sx=function(a){return ox+a*dw;},sy=function(a){return oy+a*dh;};
    intro.style.opacity=reduced?1:1-sm(seg(t,.2,.26));
    var vb=reduced?1:win(t,-.2,.27,.04);
    place(co.body,sx(f[1]),sy(f[2]),1,Math.min(90,H*.1),vb);
    place(co.lens,sx(f[3]),sy(f[4]),-1,Math.min(120,H*.13),vb);
    var vz=reduced?0:win(t,.27,.53,.03);
    if(vz>0){mmEl.textContent=f[0];var z=root.dataset.zoom?JSON.parse(root.dataset.zoom):null;}
    place(co.zoom,sx(f[3]),sy(f[4]),-1,Math.min(120,H*.13),vz);
    if(vz>0){var zs=zc.dataset.list?JSON.parse(zc.dataset.list):null;if(zs)zc.textContent=f[0]<38?zs[0]:f[0]<56?zs[1]:zs[2];}
    p1.style.opacity=reduced?0:win(t,.56,.74,.04);
    if(reduced){evf.style.opacity=0;return;}
    var ev=sm(seg(p,FR_END-.03,FR_END+.02));evf.style.opacity=ev;
    p2.style.opacity=win(p,.68,.82,.03);
    var lock=p>=.755;
    af.classList.toggle('lock',lock);
    if(!lock){var hunt=seg(p,.68,.755);var s=1+Math.sin(hunt*40)*.12*(1-hunt);af.style.transform='translate(-50%,-50%) scale('+s+')';}else af.style.transform='translate(-50%,-50%) scale(.92)';
    var shot=seg(p,.785,.81);sh.style.opacity=shot>0&&shot<1?(1-Math.abs(shot*2-1)):0;
    var c=p>=.785?count-1:count;cnt.textContent='['+c+']';
    // sounds
    if(p<.68){S.didBeep=false;S.didClick=false;}
    if(prevP!==null&&p>prevP&&raw<1.25){
      var fb=false;if(!S.didBeep&&p>=.755){S.didBeep=true;fb=true;beep();}
      if(!S.didClick&&p>=.785){S.didClick=true;if(fb)setTimeout(click,170);else click();}
      if(t>.27&&t<.53&&f[0]){if(S.lastMm&&Math.abs(f[0]-S.lastMm)>=4){tick();S.lastMm=f[0];}else if(!S.lastMm)S.lastMm=f[0];}
    }else if(prevP===null&&p>=.785){S.didBeep=true;S.didClick=true;}
    prevP=p;
    // fly into portfolio
    var card=document.querySelector(target);
    if(card&&raw>=.9){var rc=card.getBoundingClientRect(),u=clamp((vh-rc.top)/(vh*.7),0,1);
      if(u>0&&u<1&&p>=.8){var rs=scr.getBoundingClientRect();var e=sm(u);fly.style.display='block';
        var x=lerp(rs.left,rc.left,e),y=lerp(rs.top,rc.top,e),w=lerp(rs.width,rc.width,e),h=lerp(rs.height,rc.height,e);
        fly.style.width=w+'px';fly.style.height=h+'px';fly.style.transform='translate('+x+'px,'+y+'px)';fly.style.borderRadius=lerp(12,0,e)+'px';card.style.visibility='hidden';scr.style.visibility='hidden';}
      else{fly.style.display='none';card.style.visibility='';scr.style.visibility='';}}
    else{fly.style.display='none';scr.style.visibility='';if(card)card.style.visibility='';}
  }
  var req=false;function onScroll(){if(!req){req=true;requestAnimationFrame(function(){req=false;draw(false);});}var r=(scrollY-top)/len;if(r>-2)load();}
  var lastW=innerWidth,lastH=innerHeight;function onResize(){var w=innerWidth,h=innerHeight;if(w===lastW&&Math.abs(h-lastH)<160&&!reduced){R=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;cv.width=Math.round(W*R);cv.height=Math.round(H*R);var r=root.getBoundingClientRect();top=r.top+scrollY;len=Math.max(1,root.offsetHeight-H);}else{lastW=w;lastH=h;size();}draw(true);}
  S.cleanup=function(){removeEventListener('scroll',onScroll);removeEventListener('resize',onResize);};
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onResize);addEventListener('orientationchange',function(){setTimeout(function(){lastW=-1;onResize();},250);});
  fetch(BASE+'meta.json').then(function(r){return r.json();}).then(function(m){if(!S.alive)return;meta=m;size();if(reduced||(scrollY-top)/len>-2)load();draw(true);});
  size();
}
function destroy(){if(S&&S.cleanup)S.cleanup();S={alive:false};}
window.CamScene={init:init,destroy:destroy};
})();