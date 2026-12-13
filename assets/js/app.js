/* Studio Image Photography - site renderer (content from data/site-content.json) */
(function(){
'use strict';
var KEY_DRAFT='sip_draft_v1', KEY_LANG='sip_lang';
var params=new URLSearchParams(location.search);
var PREVIEW=params.get('preview')==='1';
var C=null, L=localStorage.getItem(KEY_LANG)||'he';
if(params.get('lang')==='en'||params.get('lang')==='he') L=params.get('lang');
var ICON={
 wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.1-1.2l-.4-.2z"/></svg>',
 ph:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
 ig:'<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.2 16 1.1C14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4 0-8zm-2 9.9a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.3 3.3 0 0 1 6.7 3.7C8 3.2 11 3.3 12.4 3.3s4.4-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/></svg>',
 fb:'<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-3.6 0-5 2.6-5 5.5V8H6v4h3v11h5V12h3.6l.4-4h-4z"/></svg>',
 tt:'<svg viewBox="0 0 24 24"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.1-2.8V9.1a6.4 6.4 0 1 0 5.5 6.3V8.7a8 8 0 0 0 4.4 1.4V6.7a4.6 4.6 0 0 1-4.4-4.7z"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M17.8 2h3.4l-7.4 8.5L22.5 22h-6.8l-5.3-7-6.1 7H.9l7.9-9.1L.5 2h7l4.8 6.4L17.8 2zm-1.2 18h1.9L6.5 3.9H4.5L16.6 20z"/></svg>',
 g:'<svg viewBox="0 0 24 24"><path d="M21.8 10.2H12v3.9h5.6c-.5 2.5-2.7 3.9-5.6 3.9a6 6 0 1 1 3.9-10.6l2.9-2.9A10 10 0 1 0 12 22c5 0 9.6-3.6 9.6-10 0-.6-.1-1.2-.2-1.8z"/></svg>'
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function T(){return C[L]||C.he;}
function loc(o){return (o&&(o[L]||o.he))||{};}
function wa(text){return 'https://wa.me/'+C.contact.whatsapp+(text?'?text='+encodeURIComponent(text):'');}
function deepMerge(a,b){if(Array.isArray(b))return b;if(b&&typeof b==='object'){var o=Object.assign({},a);for(var k in b)o[k]=deepMerge(a?a[k]:undefined,b[k]);return o;}return b===undefined?a:b;}

function load(){
  var fb=null; try{fb=JSON.parse(document.getElementById('fallback-content').textContent);}catch(e){}
  var done=function(data){
    C=data||fb;
    if(PREVIEW){try{var d=JSON.parse(localStorage.getItem(KEY_DRAFT)||'null');if(d)C=d;}catch(e){}}
    render();
  };
  if(PREVIEW&&localStorage.getItem(KEY_DRAFT)){done(null);return;}
  fetch('data/site-content.json?v='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(done).catch(function(){done(null);});
}

function applyTheme(){
  var t=C.theme||{}, r=document.documentElement.style;
  [['cream','--cream'],['cream2','--cream-2'],['ink','--ink'],['grey','--grey'],['gold','--gold'],['goldSoft','--gold-soft'],['black','--black']].forEach(function(p){if(t[p[0]])r.setProperty(p[1],t[p[0]]);});
  r.setProperty('--fs',t.fontScale||1);
}
function show(k){return !C.theme||!C.theme.sections||C.theme.sections[k]!==false;}

function op(v){v=String(v||'').trim();return v&&/^[0-9a-z%. -]+$/i.test(v)?' style="object-position:'+v+'"':'';}
function mp(k){return (C.media&&C.media.pos&&C.media.pos[k])||'';}
function render(){
  var t=T(), c=C.contact, m=C.media;
  document.documentElement.lang=L; document.documentElement.dir=L==='he'?'rtl':'ltr';
  document.documentElement.classList.toggle('sip-preview',PREVIEW);
  document.title=t.meta.title;
  var md=document.querySelector('meta[name=description]'); if(md)md.content=t.meta.description;
  applyTheme();
  var waMsg=L==='he'?'היי זיו, אשמח לקבל הצעת מחיר':'Hi Ziv, I would love to get a quote';
  var h='';
  if(PREVIEW){var he=L!=='en';
    h+='<div class="preview-bar" role="region" aria-label="'+(he?'מצב תצוגה מקדימה':'Preview Mode')+'"><span class="pb-t"><i aria-hidden="true">👁</i><b>'+(he?'מצב תצוגה מקדימה':'Preview Mode')+'</b><small>'+(he?'השינויים עדיין לא פורסמו':'changes not published yet')+'</small></span>'
     +'<span class="pb-a"><a class="pb-back" href="admin.html">'+(he?'← חזרה לעריכה':'← Back to Editing')+'</a><a class="pb-exit" href="./">'+(he?'יציאה מתצוגה מקדימה':'Exit Preview')+'</a></span></div>';}
  h+='<header class="hdr" id="hdr"><div class="wrap"><a class="logo" href="#top" aria-label="Studio Image Photography"><img src="'+esc(m.logoLight)+'" alt="Studio Image Photography"></a>'
   +'<nav id="nav">'+[['about','about'],['services','services'],['portfolio','portfolio'],['process','process'],['reviews','testimonials'],['contact','contact']].filter(function(n){return show(n[1]);}).map(function(n){return '<a href="#'+n[1]+'">'+esc(t.nav[n[0]])+'</a>';}).join('')+'</nav>'
   +'<div class="lang"><button data-lang="he" class="'+(L==='he'?'on':'')+'">HE</button><span>|</span><button data-lang="en" class="'+(L==='en'?'on':'')+'">EN</button></div>'
   +'<a class="btn" href="'+wa(waMsg)+'" target="_blank" rel="noopener">'+ICON.wa+esc(t.nav.cta)+'</a>'
   +'<button class="burger" id="burger" aria-label="menu"><i></i><i></i><i></i></button></div></header>';
  // hero
  h+='<section class="hero" id="top"><div class="hero-bg"><img src="'+esc(m.hero)+'" alt="" fetchpriority="high" decoding="async"'+op(mp('hero'))+'></div>'
   +'<a class="gbadge" href="'+esc(c.google)+'" target="_blank" rel="noopener">'+ICON.g.replace('<svg','<svg width="16" height="16" fill="#c9a866"')+'<b>★ '+esc(c.rating)+'</b>'+esc(t.hero.badge)+'</a>'
   +'<div class="hero-c wrap"><span class="label">'+esc(t.hero.kicker)+'</span><h1 style="margin:0"><img class="hero-logo" src="'+esc(m.logoLight)+'" alt="Studio Image Photography – סטודיו ימאג׳"></h1>'
   +'<p class="hero-tag">'+esc(t.hero.tagline)+'</p>'
   +(show('heroStats')?'<div class="stats">'+t.hero.stats.map(function(s){return '<div><strong>'+esc(s.n)+'</strong><span>'+esc(s.l)+'</span></div>';}).join('')+'</div>':'')
   +'</div><i class="scroll-cue"></i></section>';
  if(show('quote')) h+='<section class="quote"><div class="wrap rv"><blockquote>'+esc(t.quote.text)+'</blockquote><cite>— '+esc(t.quote.author)+'</cite></div></section>';
  if(show('services')) h+='<section class="services" id="services"><div class="wrap"><div class="head rv"><span class="label">'+esc(t.services.kicker)+'</span><h2>'+esc(t.services.title)+'</h2><p>'+esc(t.services.text)+'</p></div><div class="svc-grid">'
   +C.services.map(function(s){var x=loc(s);return '<article class="svc rv"><div class="svc-img"><img src="'+esc(s.img)+'" alt="'+esc(x.title)+'" loading="lazy" decoding="async"'+op(s.pos)+'></div><div class="svc-b"><span class="label">'+esc(x.kicker)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p><ul>'+(x.items||[]).map(function(i){return '<li>'+esc(i)+'</li>';}).join('')+'</ul><a class="btn solid" target="_blank" rel="noopener" href="'+wa((L==='he'?'היי זיו, אשמח לשמוע על ':'Hi Ziv, I would like to hear about ')+x.kicker)+'">'+ICON.wa+esc(x.cta)+'</a></div></article>';}).join('')+'</div></div></section>';
  if(show('about')) h+='<section class="about" id="about"><div class="wrap"><div class="about-img rv"><img src="'+esc(m.about)+'" alt="Ziv Taviv" loading="lazy" decoding="async"'+op(mp('about'))+'></div><div class="rv"><span class="label">'+esc(t.about.kicker)+'</span><h2>'+esc(t.about.title)+'</h2>'
   +t.about.paras.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'<div class="cred">'+t.about.stats.map(function(s){return '<div><strong>'+esc(s.n)+'</strong><span>'+esc(s.l)+'</span></div>';}).join('')+'</div></div></div></section>';
  if(show('camera')){var k=t.camera;
   h+='<section class="cam" id="cam" aria-label="Nikon Z8 + NIKKOR Z 24-70mm f/2.8 S"><div class="cam-stage"><canvas></canvas>'
   +'<div class="cam-intro"><span class="label">'+esc(k.kicker)+'</span><p class="t">'+esc(k.title)+'</p><p>'+esc(k.text)+'</p></div>'
   +'<div class="co co-body"><i class="ln v"></i><i class="ln h"></i><i class="dot"></i><div class="tx"><span class="label">'+esc(k.bodyLabel)+'</span><strong>'+esc(k.bodyTitle)+'</strong><small>'+esc(k.bodySpec)+'</small></div></div>'
   +'<div class="co co-lens"><i class="ln v"></i><i class="ln h"></i><i class="dot"></i><div class="tx"><span class="label">'+esc(k.lensLabel)+'</span><strong>'+esc(k.lensTitle)+'</strong><small>'+esc(k.lensSpec)+'</small></div></div>'
   +'<div class="co co-zoom"><i class="ln v"></i><i class="ln h"></i><i class="dot"></i><div class="tx"><span class="mm">24</span><span class="label">mm</span><strong class="zc" data-list="'+esc(JSON.stringify(k.zoom))+'">'+esc(k.zoom[0])+'</strong><small>'+esc(k.lensSpec)+'</small></div></div>'
   +'<p class="cam-phrase dark p1">'+esc(k.phrase1)+'</p><p class="cam-phrase light p2">'+esc(k.phrase2)+'</p>'
   +'<div class="evf"><div class="evf-screen"><img src="'+esc(m.evf)+'" alt="" decoding="async"'+op(mp('evf'))+'><div class="hud"><div class="grid"></div><div class="top"><div class="g"><span>AF-C</span><span>[ Eye ]</span><span>RAW</span><span>FX</span></div><div class="g"><span class="cnt">[1248]</span><i class="bat"></i></div></div><div class="af"></div>'
   +'<div class="bot"><div class="g"><span>M</span><span>1/250</span><span>F2.8</span><span class="y">ISO 1600</span><span>70mm</span></div><div class="scale"><span>-</span><i></i><i></i><i></i><i class="z"></i><i></i><i></i><i></i><span>+</span></div></div></div><div class="shutter"></div></div></div>'
   +'<button class="snd" type="button" aria-pressed="true"><svg viewBox="0 0 24 24"><path d="M3.5 9.2h3.8L12 5.4v13.2l-4.7-3.8H3.5z"/><path class="w" d="M15.4 9a4.2 4.2 0 0 1 0 6M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/><path class="m" d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8"/></svg><span class="snd-l">'+esc(k.sound)+'</span></button>'
   +'</div><img class="fly" alt=""></section>';}
  if(show('portfolio')){var pt=t.portfolio;
   h+='<section class="portfolio" id="portfolio"><div class="wrap"><div class="head rv"><span class="label">'+esc(pt.kicker)+'</span><h2>'+esc(pt.title)+'</h2></div>'
   +'<div class="filters"><button class="on" data-f="all">'+esc(pt.all)+'</button><button data-f="weddings">'+esc(pt.weddings)+'</button><button data-f="business">'+esc(pt.business)+'</button></div>'
   +'<div class="pf-wrap"><button class="arrow prev" aria-label="prev">‹</button><div class="pf" id="pf">'
   +C.portfolio.map(function(p,i){var x=loc(p);return '<a href="'+esc(p.img)+'" data-cat="'+esc(p.cat)+'" data-i="'+i+'"><div class="ph"><img src="'+esc(p.img)+'" alt="'+esc(x.title)+'" loading="lazy" decoding="async"'+op(p.pos)+'></div><div class="cap"><h3>'+esc(x.title)+'</h3><span>'+esc(x.place)+'</span></div></a>';}).join('')
   +'</div><button class="arrow next" aria-label="next">›</button></div></div></section>';}
  if(show('manifesto')){var mf=t.manifesto;
   h+='<section class="mf"><div class="wrap"><div class="rv"><span class="label">'+esc(mf.kicker)+'</span><p class="big"><span class="o">'+esc(mf.line1)+'</span><span class="f">'+esc(mf.line2)+'</span></p><p class="sub">'+esc(mf.sub)+'</p><p class="side">'+esc(mf.side)+'</p></div>'
   +'<div class="mf-img rv"><svg class="mf-line" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M2 20 C 30 -5, 70 10, 96 4 S 110 60, 90 98"/></svg><img src="'+esc(m.manifesto)+'" alt="" loading="lazy" decoding="async"'+op(mp('manifesto'))+'></div></div></section>';}
  if(show('process')){var pr=t.process;
   h+='<section class="process" id="process"><div class="wrap"><div class="head rv"><span class="label">'+esc(pr.kicker)+'</span><h2>'+esc(pr.title)+'</h2></div><div class="steps">'
   +C.process.map(function(s,i){var x=loc(s);var media=(s.chat&&i===0)?'<div class="phone"><div class="phone-in"><div class="phone-top"><i style="background-image:url('+esc(m.icon)+')"></i><div><b>'+esc(pr.chatName)+'</b><small>'+esc(pr.chatStatus)+'</small></div></div><div class="msgs">'+(pr.chat||[]).map(function(q){return '<div class="msg'+(q.me?' me':'')+'">'+esc(q.t)+'</div>';}).join('')+'</div></div></div>':'<img src="'+esc(s.img)+'" alt="'+esc(x.title)+'" loading="lazy" decoding="async"'+op(s.pos)+'>';
     return '<div class="step"><div class="step-media rv">'+media+'</div><div class="step-card rv"><span class="label">'+(L==='he'?'שלב ':'Step ')+(i+1)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></div></div>';}).join('')
   +'</div><div style="text-align:center;margin-top:70px" class="rv"><a class="btn dark" href="'+wa(waMsg)+'" target="_blank" rel="noopener">'+ICON.wa+esc(t.nav.cta)+'</a></div></div></section>';}
  if(show('testimonials')){var ts=t.testimonials;
   h+='<section class="tst" id="testimonials"><div class="wrap"><div class="rv"><span class="label">'+esc(ts.kicker)+'</span><h2>'+esc(ts.title)+'</h2><p class="rating"><b>★★★★★</b> '+esc(ts.rating)+'</p></div>'
   +'<div class="tst-box">'+C.testimonials.map(function(q,i){var x=loc(q);return '<div class="tst-item'+(i===0?' on':'')+'"><span class="stars">★★★★★</span><q>'+esc(x.text)+'</q><span class="n">'+esc(x.name)+'</span><small>'+esc(x.event)+'</small></div>';}).join('')+'</div>'
   +'<div class="dots">'+C.testimonials.map(function(q,i){return '<button aria-label="'+(i+1)+'" class="'+(i===0?'on':'')+'" data-i="'+i+'"></button>';}).join('')+'</div>'
   +'<a class="btn dark" href="'+esc(c.google)+'" target="_blank" rel="noopener">'+ICON.g+esc(ts.read)+'</a></div></section>';}
  if(show('contact')){var ct=t.contact, f=ct.form;
   h+='<section class="contact" id="contact"><div class="wrap"><div class="head rv"><span class="label">'+esc(ct.kicker)+'</span><h2>'+esc(ct.title1)+'<br>'+esc(ct.title2)+'</h2><p>'+esc(ct.text)+'</p></div>'
   +'<div class="cbtns rv"><a class="btn solid" href="'+wa(waMsg)+'" target="_blank" rel="noopener">'+ICON.wa+esc(ct.wa)+'</a><a class="btn" href="tel:'+esc(c.phoneIntl)+'">'+ICON.ph+esc(ct.call)+' '+esc(c.phone)+'</a></div>'
   +'<div class="cinfo rv"><span><a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a></span><span><b>'+esc(ct.hoursLabel)+'</b>'+esc(ct.hours)+'</span><span><b>'+esc(ct.areaLabel)+'</b>'+esc(ct.area)+'</span><span>'+esc(ct.reply)+'</span></div>'
   +'<form class="cf rv" id="cf" novalidate><label>'+esc(f.name)+'<input name="name" required autocomplete="name"></label><label>'+esc(f.phone)+'<input name="phone" type="tel" autocomplete="tel" dir="ltr"></label>'
   +'<label>'+esc(f.type)+'<select name="type"><option value="">'+esc(f.select)+'</option>'+f.types.map(function(o){return '<option>'+esc(o)+'</option>';}).join('')+'</select></label><label>'+esc(f.date)+'<input name="date" type="date"></label>'
   +'<label class="full">'+esc(f.place)+'<input name="place"></label><label class="full">'+esc(f.message)+'<textarea name="message"></textarea></label>'
   +'<div class="row"><button class="btn solid" type="submit">'+ICON.wa+esc(f.send)+'</button><a class="mail" id="cf-mail" href="mailto:'+esc(c.email)+'">'+esc(f.mail)+' · '+esc(c.email)+'</a><span class="ok">'+esc(f.sent)+'</span></div></form></div></section>';}
  h+='<footer class="ftr"><div class="wrap"><img src="'+esc(m.logoLight)+'" alt="Studio Image Photography"><div>© '+new Date().getFullYear()+' Studio Image Photography · '+esc(t.footer.rights)+'<br><small>'+esc(t.footer.tag)+'</small></div>'
   +'<div class="soc"><a href="'+esc(c.instagram)+'" target="_blank" rel="noopener" aria-label="Instagram">'+ICON.ig+'</a><a href="'+esc(c.facebook)+'" target="_blank" rel="noopener" aria-label="Facebook">'+ICON.fb+'</a><a href="'+esc(c.tiktok)+'" target="_blank" rel="noopener" aria-label="TikTok">'+ICON.tt+'</a><a href="'+esc(c.x)+'" target="_blank" rel="noopener" aria-label="X">'+ICON.x+'</a><a href="'+esc(c.google)+'" target="_blank" rel="noopener" aria-label="Google">'+ICON.g+'</a></div><button type="button" class="adm-btn" data-admin-login>'+(window.SIP_LOCK||'')+'<span>'+(L==='en'?'Admin':'כניסת מנהל')+'</span></button></div></footer>'
   +'<a class="wa-float" href="'+wa(waMsg)+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+ICON.wa+'</a>'
   +'<div class="lb" id="lb"><button class="x" aria-label="close">×</button><button class="p" aria-label="prev">‹</button><img alt=""><button class="n" aria-label="next">›</button><div class="c"></div></div>';
  if(window.CamScene) window.CamScene.destroy();
  document.getElementById('app').innerHTML=h;
  if(PREVIEW){var pb=document.querySelector('.preview-bar');if(pb){var fit=function(){document.documentElement.style.setProperty('--pbb',Math.ceil(pb.getBoundingClientRect().bottom)+'px');};fit();if(window.__sipPB)window.removeEventListener('resize',window.__sipPB);window.__sipPB=fit;window.addEventListener('resize',fit);if(window.ResizeObserver){if(window.__sipPBO)window.__sipPBO.disconnect();window.__sipPBO=new ResizeObserver(fit);window.__sipPBO.observe(pb);}}}
  init();
}

function init(){
  var hdr=document.getElementById('hdr');
  var onS=function(){hdr.classList.toggle('solid',scrollY>40);};onS();
  window.removeEventListener('scroll',window.__sipS||function(){});window.__sipS=onS;window.addEventListener('scroll',onS,{passive:true});
  document.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){if(b.dataset.lang===L)return;var y=scrollY;L=b.dataset.lang;localStorage.setItem(KEY_LANG,L);render();scrollTo(0,y);};});
  var nav=document.getElementById('nav');document.getElementById('burger').onclick=function(){nav.classList.toggle('open');};
  nav.querySelectorAll('a').forEach(function(a){a.onclick=function(){nav.classList.remove('open');};});
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  // whatsapp chat messages
  var msgs=document.querySelectorAll('.msg');
  if(msgs.length){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){msgs.forEach(function(m,i){setTimeout(function(){m.classList.add('on');},400+i*900);});io2.disconnect();}},{threshold:.4});io2.observe(msgs[0].closest('.phone'));}
  // manifesto line draw
  var path=document.querySelector('.mf-line path');
  if(path){path.style.strokeDasharray=1;path.style.strokeDashoffset=1;var mfS=function(){var r=path.closest('.mf').getBoundingClientRect();var u=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height*.4)));path.style.strokeDashoffset=1-u;};window.addEventListener('scroll',mfS,{passive:true});mfS();}
  // portfolio
  var pf=document.getElementById('pf');
  if(pf){
    document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('on',x===b);});pf.querySelectorAll('a').forEach(function(a){a.classList.toggle('hide',b.dataset.f!=='all'&&a.dataset.cat!==b.dataset.f);});pf.scrollTo({left:0});};});
    var step=function(d){var a=pf.querySelector('a:not(.hide)');var w=a?a.offsetWidth+30:300;var rtl=document.documentElement.dir==='rtl';pf.scrollBy({left:(rtl?-d:d)*w,behavior:'smooth'});};
    document.querySelector('.arrow.prev').onclick=function(){step(-1);};document.querySelector('.arrow.next').onclick=function(){step(1);};
    var lb=document.getElementById('lb'),li=lb.querySelector('img'),lc=lb.querySelector('.c'),cur=0;
    var vis=function(){return Array.prototype.slice.call(pf.querySelectorAll('a:not(.hide)'));};
    var open=function(i){var v=vis();cur=(i+v.length)%v.length;var a=v[cur];li.src=a.getAttribute('href');lc.textContent=a.querySelector('h3').textContent+' · '+a.querySelector('span').textContent;lb.classList.add('on');};
    pf.querySelectorAll('a').forEach(function(a){a.onclick=function(e){e.preventDefault();open(vis().indexOf(a));};});
    lb.querySelector('.x').onclick=function(){lb.classList.remove('on');};lb.onclick=function(e){if(e.target===lb)lb.classList.remove('on');};
    lb.querySelector('.p').onclick=function(){open(cur-1);};lb.querySelector('.n').onclick=function(){open(cur+1);};
    document.onkeydown=function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')open(cur+(document.documentElement.dir==='rtl'?-1:1));if(e.key==='ArrowLeft')open(cur+(document.documentElement.dir==='rtl'?1:-1));};
  }
  // testimonials
  var items=document.querySelectorAll('.tst-item'),dots=document.querySelectorAll('.dots button'),ti=0;
  if(items.length){var go=function(i){ti=(i+items.length)%items.length;items.forEach(function(x,j){x.classList.toggle('on',j===ti);});dots.forEach(function(x,j){x.classList.toggle('on',j===ti);});};
    dots.forEach(function(d){d.onclick=function(){go(+d.dataset.i);restart();};});
    var timer;var restart=function(){clearInterval(timer);timer=setInterval(function(){go(ti+1);},7000);};restart();clearInterval(window.__sipT);window.__sipT=timer;}
  // contact form -> WhatsApp
  var cf=document.getElementById('cf');
  if(cf){var build=function(){var fd=new FormData(cf),t=T().contact.form,lines=[];
      lines.push(L==='he'?'היי זיו, פנייה מהאתר:':'Hi Ziv, an inquiry from the website:');
      [['name',t.name],['phone',t.phone],['type',t.type],['date',t.date],['place',t.place],['message',t.message]].forEach(function(p){var v=(fd.get(p[0])||'').toString().trim();if(v)lines.push(p[1]+': '+v);});return lines.join('\n');};
    cf.addEventListener('input',function(){document.getElementById('cf-mail').href='mailto:'+C.contact.email+'?subject='+encodeURIComponent('Studio Image – '+(L==='he'?'פנייה מהאתר':'Website inquiry'))+'&body='+encodeURIComponent(build());});
    cf.onsubmit=function(e){e.preventDefault();window.open(wa(build()),'_blank','noopener');cf.querySelector('.ok').style.display='inline';};}
  if(window.CamScene&&document.getElementById('cam')) window.CamScene.init(document.getElementById('cam'),{evf:C.media.evf,evfPos:mp('evf')});
}
window.SIP={reload:load};
load();
})();