/* Studio Image Photography - service / local / legal page renderer v11.
   Runs in the browser (hydrates from data/site-content.json so admin edits show up)
   and in Node (tools/build_pages.js pre-renders the Hebrew HTML for SEO). */
(function(root){
'use strict';
var ICON={
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.1-1.2l-.4-.2z"/></svg>',
 ph:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
 ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.2 16 1.1C14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4 0-8zm-2 9.9a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.3 3.3 0 0 1 6.7 3.7C8 3.2 11 3.3 12.4 3.3s4.4-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/></svg>',
 fb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-3.6 0-5 2.6-5 5.5V8H6v4h3v11h5V12h3.6l.4-4h-4z"/></svg>',
 tt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.1-2.8V9.1a6.4 6.4 0 1 0 5.5 6.3V8.7a8 8 0 0 0 4.4 1.4V6.7a4.6 4.6 0 0 1-4.4-4.7z"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.8 2h3.4l-7.4 8.5L22.5 22h-6.8l-5.3-7-6.1 7H.9l7.9-9.1L.5 2h7l4.8 6.4L17.8 2zm-1.2 18h1.9L6.5 3.9H4.5L16.6 20z"/></svg>',
 g:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.8 10.2H12v3.9h5.6c-.5 2.5-2.7 3.9-5.6 3.9a6 6 0 1 1 3.9-10.6l2.9-2.9A10 10 0 1 0 12 22c5 0 9.6-3.6 9.6-10 0-.6-.1-1.2-.2-1.8z"/></svg>',
 gc:'<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>',
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
 arr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
};
var UI={
 he:{home:'דף הבית',portfolio:'תיק עבודות',services:'שירותים',faq:'שאלות נפוצות',contact:'צור קשר',menu:'פתיחת התפריט',close:'סגירת התפריט',skip:'דלג לתוכן הראשי',lang:'שפה',mainNav:'ניווט ראשי',crumbs:'נתיב ניווט',
  gal:'מהעבודות שלנו',galMore:'לתיק העבודות המלא',formK:'יצירת קשר',formT:'ספרו לנו מה תרצו לצלם',formText:'השאירו כמה פרטים, ואנחנו נכין עבורכם הודעה מסודרת בוואטסאפ. ההודעה תישלח רק אחרי שתלחצו על שליחה באפליקציה.',
  name:'שם מלא',namePh:'השם שלכם',phone:'טלפון',phonePh:'050-000-0000',datePrivate:'תאריך האירוע',dateBiz:'תאריך מועדף',biz:'שם העסק',bizPh:'שם העסק או המותג',notes:'ספרו לנו עוד',notesPh:'מה חשוב לכם, איפה, ומה הסגנון שאתם אוהבים...',optional:'לא חובה',required:'(שדה חובה)',
  send:'המשך לוואטסאפ',note:'בלחיצה ייפתח וואטסאפ עם ההודעה מוכנה. נשאר רק ללחוץ שליחה.',errName:'נא להזין שם',errPhone:'נא להזין מספר טלפון',errPhoneBad:'נא להזין מספר טלפון תקין, לדוגמה 050-1234567',errBiz:'נא להזין את שם העסק',errPast:'התאריך כבר עבר, נא לבחור תאריך עתידי',fix:'נא להשלים את השדות המסומנים',
  doneT:'ההודעה מוכנה בוואטסאפ',doneP:'ההודעה עוד לא נשלחה: היא תישלח רק אחרי שתלחצו שליחה בוואטסאפ. אם וואטסאפ לא נפתח, אפשר לפתוח אותו כאן:',openWa:'פתיחה בוואטסאפ',
  mName:'שם',mPhone:'טלפון',mDate:'תאריך',mBiz:'עסק',mPage:'הגעתי מהעמוד',rel:'שירותים ואזורים נוספים',updated:'עודכן לאחרונה',newTab:'(נפתח בחלון חדש)',waFloat:'כתבו לנו בוואטסאפ',
  fNav:'ניווט',fServices:'שירותים ואזורים',fContact:'יצירת קשר',rights:'כל הזכויות שמורות',access:'הצהרת נגישות',privacy:'מדיניות פרטיות',call:'התקשרו'},
 en:{home:'Home',portfolio:'Portfolio',services:'Services',faq:'FAQ',contact:'Contact',menu:'Open menu',close:'Close menu',skip:'Skip to main content',lang:'Language',mainNav:'Main navigation',crumbs:'Breadcrumb',
  gal:'From our work',galMore:'View the full portfolio',formK:'Contact',formT:'Tell us what you would like to photograph',formText:'Leave a few details and we will prepare a tidy WhatsApp message for you. It is only sent after you press send in the app.',
  name:'Full name',namePh:'Your name',phone:'Phone',phonePh:'050-000-0000',datePrivate:'Event date',dateBiz:'Preferred date',biz:'Business name',bizPh:'Business or brand name',notes:'Tell us more',notesPh:'What matters to you, where, and the style you love...',optional:'optional',required:'(required)',
  send:'Continue to WhatsApp',note:'WhatsApp will open with your message ready. Just press send.',errName:'Please enter your name',errPhone:'Please enter your phone number',errPhoneBad:'Please enter a valid phone number, e.g. 050-1234567',errBiz:'Please enter the business name',errPast:'This date has passed, please choose a future date',fix:'Please complete the highlighted fields',
  doneT:'Your WhatsApp message is ready',doneP:'It has not been sent yet: it is only sent after you press send in WhatsApp. If WhatsApp did not open, you can open it here:',openWa:'Open in WhatsApp',
  mName:'Name',mPhone:'Phone',mDate:'Date',mBiz:'Business',mPage:'I came from the page',rel:'More services and areas',updated:'Last updated',newTab:'(opens in a new tab)',waFloat:'Message us on WhatsApp',
  fNav:'Explore',fServices:'Services & Areas',fContact:'Contact',rights:'All rights reserved',access:'Accessibility Statement',privacy:'Privacy Policy',call:'Call'}};

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function sig(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36);}
function phoneOk(v){var s=String(v||'').trim();if(!/^[+\d\s\-().]+$/.test(s))return false;var d=s.replace(/\D/g,'');
  if(/^\+/.test(s)||/^00/.test(s)){d=d.replace(/^00/,'');if(/^972/.test(d)){d='0'+d.slice(3);}else return d.length>=8&&d.length<=15;}
  return /^05\d{8}$/.test(d)||/^0[2-489]\d{7}$/.test(d)||/^07\d{8}$/.test(d);}

function make(C,IM,slug,L,P){
  P=P==null?'../':P;IM=IM||{};
  var u=UI[L]||UI.he, c=C.contact||{}, m=C.media||{};
  var q=L==='en'?'?lang=en':'';
  function loc(o){return (o&&(o[L]||o.he))||{};}
  function wa(t){return 'https://wa.me/'+String(c.whatsapp||'972507888160').replace(/\D/g,'')+(t?'?text='+encodeURIComponent(t):'');}
  function href(p){return /^(https?:|data:|\/)/.test(p)?p:P+p;}
  function info(src){return IM[String(src||'').replace(/^\.\//,'')]||null;}
  function sset(src,ext,maxW){var i=info(src);if(!i)return '';var b=href(src.replace(/^(.*)\/([^\/]+)\.[a-z]+$/i,'$1/r/$2'));return i.v.filter(function(w){return !maxW||w<=maxW;}).map(function(w){return b+'-'+w+'.'+ext+' '+w+'w';}).join(', ');}
  function pic(src,o){o=o||{};var i=info(src);var pos=o.pos||(i&&i.fp)||'';var st=/^[0-9a-z%. -]+$/i.test(pos)&&pos?' style="object-position:'+pos+'"':'';
    var img='<img src="'+esc(href(src))+'" alt="'+esc(o.alt||'')+'"'+(i?' width="'+i.w+'" height="'+i.h+'"':'')+(o.eager?' fetchpriority="high"':' loading="lazy"')+' decoding="async"'+st+'>';
    if(!i)return img;var sz=o.sizes||'(max-width:700px) 50vw, 33vw';
    return '<picture><source type="image/avif" srcset="'+sset(src,'avif',o.maxW)+'" sizes="'+sz+'"><source type="image/webp" srcset="'+sset(src,'webp',o.maxW)+'" sizes="'+sz+'">'+img+'</picture>';}
  var pages=(C.pages||[]).filter(function(p){return p&&p.slug&&!p.hidden;});
  var legal=C.legal||{};
  var pg=null,kind='page';
  pages.forEach(function(p){if(p.slug===slug)pg=p;});
  if(!pg&&legal[slug]){pg=legal[slug];kind='legal';}
  if(!pg)return null;
  var x=loc(pg), t=C[L]||C.he||{}, ft=t.footer||{}, ct=t.contact||{};
  var j=pg.j||'private';
  var head={title:kind==='legal'?(x.title||'')+' | Studio Image Photography':(x.title||x.h1||''),description:x.description||''};
  var h='<a class="skip" href="#main">'+esc(u.skip)+'</a>';
  var nav=[[P+q+'#portfolio',u.portfolio],[P+q+'#services',u.services],[P+q+'#faq',u.faq],[P+q+'#booking',u.contact]];
  h+='<header class="hdr solid" id="hdr"><div class="wrap"><a class="logo" href="'+P+q+'" aria-label="Studio Image Photography – '+esc(u.home)+'"><img src="'+esc(href(m.logoLight||'assets/img/logo-light.png'))+'" alt="Studio Image Photography" width="1200" height="332"></a>'
   +'<nav id="nav" aria-label="'+esc(u.mainNav)+'"><ul><li><a href="'+P+q+'">'+esc(u.home)+'</a></li>'+nav.map(function(n){return '<li><a href="'+n[0]+'">'+esc(n[1])+'</a></li>';}).join('')+'</ul></nav>'
   +'<div class="lang" role="group" aria-label="'+esc(u.lang)+'"><button type="button" data-lang="he" lang="he" aria-pressed="'+(L==='he')+'" class="'+(L==='he'?'on':'')+'">HE</button><span aria-hidden="true">|</span><button type="button" data-lang="en" lang="en" aria-pressed="'+(L==='en')+'" class="'+(L==='en'?'on':'')+'">EN</button></div>'
   +'<a class="btn hdr-cta" href="'+wa(x.wa||'')+'" target="_blank" rel="noopener">'+ICON.wa+esc((t.nav&&t.nav.cta)||'WhatsApp')+'</a>'
   +'<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="'+esc(u.menu)+'"><i></i><i></i><i></i></button></div></header>';
  h+='<main id="main" tabindex="-1">';
  var crumbs='<nav class="crumbs" aria-label="'+esc(u.crumbs)+'"><ol><li><a href="'+P+q+'">'+esc(u.home)+'</a></li><li aria-current="page">'+esc(x.h1||x.title)+'</li></ol></nav>';
  if(kind==='legal'){
    h+='<section class="pg-hero pg-hero-s"><div class="wrap">'+crumbs+'<h1>'+esc(x.title)+'</h1>'+(pg.updated?'<p class="pg-upd">'+esc(u.updated)+': <time datetime="'+esc(pg.updated)+'">'+esc(pg.updated.split('-').reverse().join('/'))+'</time></p>':'')+'</div></section>'
     +'<section class="pg-body"><div class="wrap narrow pg-legal">'+(x.sections||[]).map(function(s){return '<h2>'+esc(s.h)+'</h2>'+String(s.p||'').split(/\n+/).map(function(p){return '<p>'+esc(p)+'</p>';}).join('');}).join('')
     +'<p class="pg-legal-c"><a href="tel:'+esc(c.phoneIntl)+'" dir="ltr">'+esc(c.phone)+'</a> · <a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a></p></div></section>';
  }else{
    var cats=pg.cats||[];
    var imgs=(C.portfolio||[]).filter(function(p){return p&&p.img&&!p.hidden&&cats.indexOf(p.cat)>=0;});
    imgs.sort(function(a,b){return cats.indexOf(a.cat)-cats.indexOf(b.cat);});
    var seen={},pick=[];cats.forEach(function(k){imgs.forEach(function(p){if(p.cat===k&&!seen[p.img]&&pick.filter(function(z){return z.cat===k;}).length<Math.ceil(9/cats.length)+1){seen[p.img]=1;pick.push(p);}});});
    imgs.forEach(function(p){if(pick.length<9&&!seen[p.img]){seen[p.img]=1;pick.push(p);}});pick=pick.slice(0,9);
    var heroImg=pg.img||(pick[0]&&pick[0].img)||m.hero;var heroPos=pg.img?pg.pos:(pick[0]&&pick[0].pos);
    h+='<section class="pg-hero"><div class="pg-hero-bg">'+pic(heroImg,{alt:'',eager:true,sizes:'100vw',pos:heroPos})+'</div><div class="wrap">'+crumbs
     +(x.kicker?'<span class="label">'+esc(x.kicker)+'</span>':'')+'<h1>'+esc(x.h1||x.title)+'</h1>'+(x.intro?'<p class="pg-intro">'+esc(x.intro)+'</p>':'')
     +'<div class="pg-cta"><a class="btn solid" href="#pg-form">'+esc(x.cta||u.formT)+'</a><a class="btn ghost" href="'+wa(x.wa||'')+'" target="_blank" rel="noopener" data-place="page-hero">'+ICON.wa+'WhatsApp<span class="sr"> '+esc(u.newTab)+'</span></a></div></div></section>';
    if((x.sections||[]).length)h+='<section class="pg-body"><div class="wrap pg-cols">'+x.sections.map(function(s,i){return '<article class="pg-sec"><span class="pg-n" aria-hidden="true">0'+(i+1)+'</span><h2>'+esc(s.h)+'</h2>'+String(s.p||'').split(/\n+/).map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</article>';}).join('')+'</div></section>';
    if(pick.length){var cat0=cats[0]||'';
      h+='<section class="pg-gal" aria-labelledby="pg-gal-h"><div class="wrap"><div class="head"><h2 id="pg-gal-h">'+esc(u.gal)+'</h2></div><ul class="pg-grid">'
       +pick.map(function(p){var px=loc(p);return '<li><a href="'+P+q+'#portfolio/'+esc(p.cat)+'">'+pic(p.img,{alt:px.title||'',pos:p.pos,maxW:800})+'<span class="sr">'+esc(px.title||'')+'</span></a></li>';}).join('')
       +'</ul><p class="pg-more"><a class="btn dark" href="'+P+q+'#portfolio'+(cat0?'/'+esc(cat0):'')+'">'+esc(u.galMore)+'</a></p></div></section>';}
    var isB=j==='business';
    var req=' <i class="rq" aria-hidden="true">*</i><span class="sr">'+esc(u.required)+'</span>',opt=' <small class="opt">('+esc(u.optional)+')</small>';
    var f=function(k,label,input,isReq,cls){return '<div class="bk-f'+(cls?' '+cls:'')+'" data-k="'+k+'"><label for="pf-'+k+'">'+esc(label)+(isReq?req:opt)+'</label>'+input+'<span class="bk-err" id="pf-e-'+k+'" role="alert" hidden></span></div>';};
    h+='<section class="contact booking pg-form" id="pg-form" aria-labelledby="pg-form-h"><div class="wrap narrow"><div class="head"><span class="label">'+esc(u.formK)+'</span><h2 id="pg-form-h">'+esc(u.formT)+'</h2><p>'+esc(u.formText)+'</p></div>'
     +'<form class="bk pgf" id="pgf" novalidate data-j="'+esc(j)+'"><div class="bk-grid">'
     +f('name',u.name,'<input id="pf-name" name="name" autocomplete="name" placeholder="'+esc(u.namePh)+'" required>',true)
     +f('phone',u.phone,'<input id="pf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="'+esc(u.phonePh)+'" required>',true)
     +(isB?f('biz',u.biz,'<input id="pf-biz" name="biz" autocomplete="organization" placeholder="'+esc(u.bizPh)+'" required>',true):'')
     +f('date',isB?u.dateBiz:u.datePrivate,'<input id="pf-date" name="date" type="date">',false)
     +f('notes',u.notes,'<textarea id="pf-notes" name="notes" rows="4" placeholder="'+esc(u.notesPh)+'"></textarea>',false,'full')
     +'</div><div class="bk-submit"><button class="btn solid bk-send" type="submit">'+ICON.wa+'<span>'+esc(u.send)+'</span></button><p class="bk-note">'+esc(u.note)+'</p><p class="bk-fix" id="pf-fix" role="alert" hidden></p></div>'
     +'<div class="bk-done" id="pf-done" hidden tabindex="-1" role="status" aria-live="polite"></div></form></div></section>';
    var rel=pages.filter(function(p){return p.slug!==slug;});
    if(rel.length)h+='<section class="pg-rel" aria-labelledby="pg-rel-h"><div class="wrap"><h2 id="pg-rel-h">'+esc(u.rel)+'</h2><ul>'+rel.map(function(p){var y=loc(p);return '<li><a href="'+P+esc(p.slug)+'/'+q+'">'+esc(y.nav||y.h1||p.slug)+'</a></li>';}).join('')+'</ul></div></section>';
  }
  h+='</main>';
  var soc=[['instagram','ig','Instagram'],['facebook','fb','Facebook'],['tiktok','tt','TikTok'],['x','x','X']].filter(function(s){return c[s[0]];}).map(function(s){return '<a href="'+esc(c[s[0]])+'" target="_blank" rel="noopener" aria-label="'+s[2]+' '+esc(u.newTab)+'">'+ICON[s[1]]+'</a>';}).join('')
    +'<a href="'+esc(c.reviewsUrl||c.google||'')+'" target="_blank" rel="noopener" aria-label="Google '+esc(u.newTab)+'">'+ICON.g+'</a>';
  h+='<footer class="ftr"><div class="wrap"><div class="ftr-top"><div class="ftr-brand"><img src="'+esc(href(m.logoLight||'assets/img/logo-light.png'))+'" alt="Studio Image Photography" width="1200" height="332" loading="lazy" decoding="async"><p>'+esc(ft.tag||'')+'</p><div class="soc">'+soc+'</div></div>'
   +'<nav class="ftr-col" aria-label="'+esc(u.fNav)+'"><h2>'+esc(u.fNav)+'</h2><ul><li><a href="'+P+q+'">'+esc(u.home)+'</a></li>'+nav.map(function(n){return '<li><a href="'+n[0]+'">'+esc(n[1])+'</a></li>';}).join('')+'</ul></nav>'
   +(pages.length?'<nav class="ftr-col" aria-label="'+esc(u.fServices)+'"><h2>'+esc(u.fServices)+'</h2><ul>'+pages.filter(function(p){return p.footer!==false;}).map(function(p){var y=loc(p);return '<li><a href="'+P+esc(p.slug)+'/'+q+'"'+(p.slug===slug?' aria-current="page"':'')+'>'+esc(y.nav||y.h1||p.slug)+'</a></li>';}).join('')+'</ul></nav>':'')
   +'<div class="ftr-col"><h2>'+esc(u.fContact)+'</h2><ul><li><a href="tel:'+esc(c.phoneIntl)+'" dir="ltr">'+esc(c.phone)+'</a></li><li><a href="'+wa('')+'" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a></li>'+(ct.area?'<li>'+esc(ct.area)+'</li>':'')+(ct.hours?'<li>'+esc(ct.hours)+'</li>':'')+'</ul></div></div>'
   +'<div class="ftr-bot"><span>© <span data-y>2026</span> Studio Image Photography · '+esc(u.rights)+'</span><span class="ftr-legal"><a href="'+P+'accessibility/'+q+'"'+(slug==='accessibility'?' aria-current="page"':'')+'>'+esc(u.access)+'</a><a href="'+P+'privacy/'+q+'"'+(slug==='privacy'?' aria-current="page"':'')+'>'+esc(u.privacy)+'</a></span></div></div></footer>';
  h+='<a class="wa-float on" href="'+wa(x.wa||'')+'" target="_blank" rel="noopener" aria-label="'+esc(u.waFloat)+' '+esc(u.newTab)+'">'+ICON.wa+'</a>';
  return {head:head,body:h,kind:kind,j:j,wa:x.wa||'',u:u,x:x};
}

if(typeof module!=='undefined'&&module.exports){module.exports={make:make,UI:UI,sig:sig};return;}

/* ---------- browser ---------- */
var doc=root.document;if(!doc)return;
var app=doc.getElementById('app');if(!app)return;
var SLUG=doc.body.getAttribute('data-slug');
var KEY_LANG='sip_lang',params=new URLSearchParams(location.search),L='he';
try{L=localStorage.getItem(KEY_LANG)||'he';}catch(e){}
if(params.get('lang')==='en'||params.get('lang')==='he')L=params.get('lang');
var C=null,IM={},R=null;
function track(n,p){try{if(root.SIPA)root.SIPA.track(n,p||{});}catch(e){}}
function render(force){
  R=make(C,IM,SLUG,L,'../');if(!R)return;
  doc.documentElement.lang=L;doc.documentElement.dir=L==='he'?'rtl':'ltr';
  if(R.head.title)doc.title=R.head.title;
  var md=doc.querySelector('meta[name=description]');if(md&&R.head.description)md.content=R.head.description;
  var cl=doc.querySelector('link[rel=canonical]');if(cl){var base=cl.getAttribute('data-base')||cl.href;cl.setAttribute('data-base',base);cl.href=L==='en'?base+'?lang=en':base;}
  var sg=sig(R.body);if(force||app.getAttribute('data-sig')!==sg){app.innerHTML=R.body;app.setAttribute('data-sig',sg);}
  wire();
}
function wire(){
  var y=doc.querySelector('[data-y]');if(y)y.textContent=new Date().getFullYear();
  var nav=doc.getElementById('nav'),bg=doc.getElementById('burger');
  if(nav&&bg){var setMenu=function(open){nav.classList.toggle('open',open);bg.setAttribute('aria-expanded',open);bg.setAttribute('aria-label',open?R.u.close:R.u.menu);doc.documentElement.classList.toggle('menu-open',open);if(open){var a=nav.querySelector('a');if(a)a.focus();}};
    bg.onclick=function(){setMenu(!nav.classList.contains('open'));};
    doc.onkeydown=function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);bg.focus();}};}
  doc.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){if(b.dataset.lang===L)return;L=b.dataset.lang;try{localStorage.setItem(KEY_LANG,L);}catch(e){}
    var u=new URL(location.href);if(L==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');try{history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(e){}
    render(true);var nb=doc.querySelector('[data-lang="'+L+'"]');if(nb)nb.focus({preventScroll:true});};});
  var f=doc.getElementById('pgf');if(f)wireForm(f);
}
function wireForm(f){
  var u=R.u,started=false;
  var start=function(){if(!started){started=true;track('booking_start',{journey:R.j,place:'page',page:SLUG});}};
  f.addEventListener('focusin',start);
  var setErr=function(k,msg){var box=f.querySelector('[data-k="'+k+'"]'),s=doc.getElementById('pf-e-'+k),i=doc.getElementById('pf-'+k);if(!box)return;box.classList.toggle('bad',!!msg);if(s){s.textContent=msg||'';s.hidden=!msg;}if(i){if(msg){i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby','pf-e-'+k);}else{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');}}};
  f.querySelectorAll('input,textarea').forEach(function(i){i.addEventListener('input',function(){setErr(i.name,'');});});
  var today=new Date();today=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  var di=doc.getElementById('pf-date');if(di)di.min=today;
  f.onsubmit=function(e){e.preventDefault();start();
    var v=function(k){var i=doc.getElementById('pf-'+k);return i?String(i.value||'').trim():'';};
    var E={};
    if(!v('name'))E.name=u.errName;
    if(!v('phone'))E.phone=u.errPhone;else if(!phoneOk(v('phone')))E.phone=u.errPhoneBad;
    if(R.j==='business'&&!v('biz'))E.biz=u.errBiz;
    if(v('date')&&v('date')<today)E.date=u.errPast;
    ['name','phone','biz','date'].forEach(function(k){setErr(k,E[k]);});
    var fix=doc.getElementById('pf-fix'),ks=Object.keys(E);
    if(ks.length){fix.textContent=u.fix;fix.hidden=false;track('booking_validation_error',{fields:ks.length,journey:R.j,place:'page'});var first=doc.getElementById('pf-'+ks[0]);if(first)first.focus();return;}
    fix.hidden=true;
    var lines=[R.wa||'',''];lines.push(u.mName+': '+v('name'));lines.push(u.mPhone+': '+v('phone'));if(v('biz'))lines.push(u.mBiz+': '+v('biz'));
    if(v('date'))lines.push(u.mDate+': '+v('date').split('-').reverse().join('/'));
    lines.push(u.mPage+': '+(R.x.h1||R.x.title||SLUG));
    if(v('notes')){lines.push('');lines.push(v('notes'));}
    var url='https://wa.me/'+String((C.contact&&C.contact.whatsapp)||'972507888160').replace(/\D/g,'')+'?text='+encodeURIComponent(lines.join('\n'));
    var d=doc.getElementById('pf-done');
    d.innerHTML='<div class="bk-done-h"><span class="bk-check" aria-hidden="true">'+ICON.wa+'</span><div><strong>'+u.doneT.replace(/</g,'&lt;')+'</strong><p>'+u.doneP.replace(/</g,'&lt;')+'</p></div></div><div class="bk-done-a"><a class="btn solid" href="'+url.replace(/"/g,'&quot;')+'" target="_blank" rel="noopener">'+ICON.wa+'<span>'+u.openWa.replace(/</g,'&lt;')+'</span></a></div>';
    d.hidden=false;
    track('booking_whatsapp_handoff',{journey:R.j,place:'page'});
    var w=null;try{w=root.open(url,'_blank','noopener');}catch(e){}
    d.focus();
  };
}
function boot(data,im){C=data;IM=im||{};render(false);try{if(root.SIPA)root.SIPA.init(C.analytics||{},L);}catch(e){}}
var imP=fetch('../data/images.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():{};}).catch(function(){return {};});
fetch('../data/site-content.json?v='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();})
 .then(function(d){imP.then(function(im){boot(d,im);});})
 .catch(function(){/* keep the pre-rendered page */});
})(typeof window!=='undefined'?window:this);
