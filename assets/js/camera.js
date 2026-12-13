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

var audio={on:true,ctx:null,unlocked:false};
function ac(){if(!audio.ctx){var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;audio.ctx=new A();}if(audio.ctx.state==='suspended'&&audio.ctx.resume){try{audio.ctx.resume();}catch(e){}}return audio.ctx;}
function primeAudio(){var a=ac();if(!a)return null;if(!audio.unlocked){try{var b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0);audio.unlocked=true;}catch(e){}}return a;}
function beep(){var a=ac();if(!a)return;var run=function(){var t=a.currentTime;[0,.095].forEach(function(d){var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=2850;g.gain.setValueAtTime(0.0001,t+d);g.gain.linearRampToValueAtTime(.22,t+d+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d+.075);o.connect(g).connect(a.destination);o.start(t+d);o.stop(t+d+.085);});};if(a.state==='running')run();else if(a.resume)a.resume().then(run).catch(function(){});}
function noiseBurst(a,t,dur,freq,vol){var n=Math.round(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6);var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=freq;f.Q.value=1.0;g.gain.value=vol;s.connect(f).connect(g).connect(a.destination);s.start(t);}
function thump(a,t,vol){var o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(55,t+.055);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.065);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.075);}
function click(){var a=ac();if(!a)return;var run=function(){var t=a.currentTime+.008;noiseBurst(a,t,.028,3600,.85);thump(a,t,.45);noiseBurst(a,t+.048,.034,2400,.65);thump(a,t+.048,.32);noiseBurst(a,t+.115,.055,1600,.24);};if(a.state==='running')run();else if(a.resume)a.resume().then(run).catch(function(){});}
function tick(){var a=ac();if(!a||a.state!=='running')return;var t=a.currentTime;noiseBurst(a,t,.012,4200,.14);}
var gestures=['touchstart','touchend','pointerdown','mousedown','click','keydown'];
function unlock(){if(!audio.on)return;var a=primeAudio();if(a&&a.state==='running')gestures.forEach(function(e){document.removeEventListener(e,unlock,true);});}
gestures.forEach(function(e){document.addEventListener(e,unlock,true);});

function init(root,opts){
  destroy();
  S={root:root,alive:true};
  var stage=root.querySelector('.cam-stage'),cv=root.querySelector('canvas'),ctx=cv.getContext('2d');
  var q=function(s){return root.querySelector(s);};
  var co={body:q('.co-body'),lens:q('.co-lens'),zoom:q('.co-zoom')},intro=q('.cam-intro'),p1=q('.p1'),p2=q('.p2'),evf=q('.evf'),scr=q('.evf-screen'),af=q('.af'),sh=q('.shutter'),cnt=q('.cnt'),mmEl=q('.co-zoom .mm'),zc=q('.co-zoom .zc'),fly=q('.fly'),snd=q('.snd');
  var zoomTxt=(window.SIP_ZOOM||null);
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var meta=null,imgs=[],ok=[],R=1,W=0,H=0,top=0,len=1,started=false,prevP=null,count=1248;
  var cream=hex(getComputedStyle(document.documentElement).getPropertyValue('--cream').trim()||'#f7f3ec');
  snd.setAttribute('aria-pressed',audio.on?'true':'false');
  snd.onclick=function(){audio.on=!audio.on;snd.setAttribute('aria-pressed',audio.on?'true':'false');if(audio.on){primeAudio();click();}};
  fly.src=opts.evf;
  function portrait(){return innerWidth/innerHeight<.9;}
  function size(){
    if(reduced){root.classList.add('static');}
    else root.style.height=((portrait()?3.6:4.4)*innerHeight+innerHeight)+'px';
    R=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;cv.width=Math.round(W*R);cv.height=Math.round(H*R);
    var r=root.getBoundingClientRect();top=r.top+scrollY;len=Math.max(1,root.offsetHeight-H);
  }
  function load(){
    if(started||!meta)return;started=true;
    var n=meta.n,order=[],seen={};[12,6,3,1].forEach(function(st){for(var i=0;i<n;i+=st)if(!seen[i]){seen[i]=1;order.push(i);}});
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
    var vh=innerHeight,raw=(scrollY-top)/len,p=clamp(raw,0,1);
    if(!force&&(raw<-1.5||raw>1.8)){fly.style.display='none';scr.style.visibility='';var cc=document.querySelector('#pf a:not(.hide) .ph');if(cc)cc.style.visibility='';return;}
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
    if(audio.on&&prevP!==null&&p>prevP&&p-prevP<.3){if(prevP<.755&&p>=.755)beep();if(prevP<.785&&p>=.785)click();if(f[0]&&S.lastMm&&f[0]!==S.lastMm&&t>.27&&t<.53&&Math.abs(f[0]-S.lastMm)>=4){tick();S.lastMm=f[0];}else if(!S.lastMm&&f[0])S.lastMm=f[0];}
    prevP=p;
    // fly into portfolio
    var card=document.querySelector('#pf a:not(.hide) .ph');
    if(card&&raw>=.9){var rc=card.getBoundingClientRect(),u=clamp((vh-rc.top)/(vh*.7),0,1);
      if(u>0&&u<1&&p>=.8){var rs=scr.getBoundingClientRect();var e=sm(u);fly.style.display='block';
        var x=lerp(rs.left,rc.left,e),y=lerp(rs.top,rc.top,e),w=lerp(rs.width,rc.width,e),h=lerp(rs.height,rc.height,e);
        fly.style.width=w+'px';fly.style.height=h+'px';fly.style.transform='translate('+x+'px,'+y+'px)';fly.style.borderRadius=lerp(12,0,e)+'px';card.style.visibility='hidden';scr.style.visibility='hidden';}
      else{fly.style.display='none';card.style.visibility='';scr.style.visibility='';}}
    else{fly.style.display='none';scr.style.visibility='';if(card)card.style.visibility='';}
  }
  var req=false;function onScroll(){if(!req){req=true;requestAnimationFrame(function(){req=false;draw(false);});}var r=(scrollY-top)/len;if(r>-2)load();}
  function onResize(){size();draw(true);}
  S.cleanup=function(){removeEventListener('scroll',onScroll);removeEventListener('resize',onResize);};
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onResize);
  fetch(BASE+'meta.json').then(function(r){return r.json();}).then(function(m){if(!S.alive)return;meta=m;size();if(reduced||(scrollY-top)/len>-2)load();draw(true);});
  size();
}
function destroy(){if(S&&S.cleanup)S.cleanup();S={alive:false};}
window.CamScene={init:init,destroy:destroy};
})();