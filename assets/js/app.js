/* Studio Image Photography - site renderer v11 (content from data/site-content.json) */
(function(){
'use strict';
var KEY_DRAFT='sip_draft_v1', KEY_LANG='sip_lang';
var params=new URLSearchParams(location.search);
var PREVIEW=params.get('preview')==='1';
var C=null, IM={}, L='he';
try{L=localStorage.getItem(KEY_LANG)||'he';}catch(e){}
if(params.get('lang')==='en'||params.get('lang')==='he') L=params.get('lang');
var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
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
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function nl2br(s){return esc(s).replace(/\n/g,'<br>');}
function deepMerge(a,b){if(Array.isArray(b))return b;if(b&&typeof b==='object'){var o=Object.assign({},a&&typeof a==='object'&&!Array.isArray(a)?a:{});for(var k in b)o[k]=deepMerge(a?a[k]:undefined,b[k]);return o;}return b===undefined||b===null||b===''?a:b;}
function loc(o){return (o&&(o[L]||o.he))||{};}
function wa(text){return 'https://wa.me/'+String((C.contact&&C.contact.whatsapp)||'972507888160').replace(/\D/g,'')+(text?'?text='+encodeURIComponent(text):'');}
function show(k){return !C.theme||!C.theme.sections||C.theme.sections[k]!==false;}
function track(n,p){try{if(window.SIPA)window.SIPA.track(n,p||{});}catch(e){}}
function reviewsUrl(){var c=C.contact||{};return c.reviewsUrl||c.google;}

/* ---------- default texts (content JSON overrides; keeps old drafts working) ---------- */
var DEF={he:{
 nav:{portfolio:'עבודות',services:'שירותים',films:'סרטים',stories:'סיפורים',reviews:'המלצות',about:'אודות',faq:'שאלות',booking:'בדיקת זמינות',cta:'הצעת מחיר בוואטסאפ',menu:'תפריט',close:'סגירת התפריט'},
 a11y:{skip:'דלג לתוכן הראשי',top:'חזרה למעלה',lang:'שפה',newTab:'(נפתח בחלון חדש)'},
 hero:{kicker:'צילום חתונות, אירועים ותוכן לעסקים · חיפה והצפון',title:'רגע אחד. סיפור לכל החיים.',text:'צילום חתונות ואירועים בסגנון טבעי וקולנועי.\nזיו טביב, דור שני לצילום עם מעל 15 שנות ניסיון בחיפה, בקריות ובצפון.',cta1:'בדיקת זמינות לתאריך שלכם',cta2:'לצפייה בתיק העבודות',stats:[]},
 portfolio:{kicker:'עבודות נבחרות',title:'רגעים אמיתיים, בעין קולנועית',all:'הכל',more:'הצגת עבודות נוספות',open:'הגדלת התמונה',filter:'סינון לפי סוג צילום'},
 services:{more:'לכל הפרטים',waMsg:'היי זיו, הגעתי מהאתר ואשמח לשמוע על '},
 video:{kicker:'סרטים',title:'יש רגעים שצריך לראות בתנועה.',text:'הסיפורים שלנו דרך עדשת הקולנוע.',play:'הפעלת הסרטון'},
 stories:{kicker:'סיפורי חתונה',title:'סיפורים של אהבה',text:'כל חתונה היא סיפור שלם, מההתארגנות ועד הריקוד האחרון.',open:'לסיפור המלא',photos:'תמונות',film:'סרט החתונה',cta:'רוצים סיפור כזה משלכם? דברו איתנו בוואטסאפ',waMsg:'היי זיו, ראיתי באתר את הסיפור של ',close:'סגירה'},
 testimonials:{kicker:'המלצות',title:'מה הלקוחות מספרים',readAll:'לקריאת כל הביקורות בגוגל',write:'לכתיבת ביקורת בגוגל',prev:'הביקורת הקודמת',next:'הביקורת הבאה',stars:'דירוג 5 מתוך 5',src:'ביקורת בגוגל',pause:'עצירת ההחלפה האוטומטית',play:'הפעלת ההחלפה האוטומטית'},
 camera:{skip:'דלג להמשך'},
 packages:{kicker:'חבילות צילום',title:'חבילות שנבנות סביבכם',text:'כל חבילה ניתנת להתאמה אישית לאירוע שלכם.',cta:'לקבלת הצעה אישית',featured:'מומלצת',duration:'משך צילום',photographers:'צלמים',video:'וידאו',album:'אלבום',extras:'תוספות',from:'החל מ־',waMsg:'היי זיו, אשמח לקבל הצעה אישית לחבילת '},
 faq:{kicker:'שאלות נפוצות',title:'כל מה שרציתם לדעת',more:'לא מצאתם תשובה? כתבו לנו בוואטסאפ',waMsg:'היי זיו, יש לי שאלה:'},
 footer:{rights:'כל הזכויות שמורות',tag:'צילומי חתונות, אירועים וסושיאל לעסקים · קריית ביאליק',nav:'ניווט',services:'שירותים ואזורים',contact:'יצירת קשר',accessibility:'הצהרת נגישות',privacy:'מדיניות פרטיות',admin:'כניסת מנהל'},
 lb:{close:'סגירת התצוגה המוגדלת',prev:'התמונה הקודמת',next:'התמונה הבאה',dialog:'תצוגת תמונה מוגדלת',of:'מתוך'},
 waFloat:'שליחת הודעה בוואטסאפ'
},en:{
 nav:{portfolio:'Portfolio',services:'Services',films:'Films',stories:'Stories',reviews:'Reviews',about:'About',faq:'FAQ',booking:'Check Availability',cta:'Get a quote on WhatsApp',menu:'Menu',close:'Close menu'},
 a11y:{skip:'Skip to main content',top:'Back to top',lang:'Language',newTab:'(opens in a new tab)'},
 hero:{kicker:'Wedding, Event & Business Photography · Haifa & the North',title:'One moment. A story for a lifetime.',text:'Natural, cinematic wedding and event photography.\nZiv Taviv, a second-generation photographer with over 15 years of experience in Haifa, the Krayot and Northern Israel.',cta1:'Check availability for your date',cta2:'View the portfolio',stats:[]},
 portfolio:{kicker:'Selected Work',title:'Real moments, seen through a cinematic eye',all:'All',more:'Show more work',open:'Enlarge photo',filter:'Filter by photography type'},
 services:{more:'Learn more',waMsg:'Hi Ziv, I found you on the website and would like to hear about '},
 video:{kicker:'Films',title:'Some moments need to be seen in motion.',text:'Our stories through a cinematic lens.',play:'Play video'},
 stories:{kicker:'Wedding Stories',title:'Love Stories',text:'Every wedding is a complete story, from getting ready to the last dance.',open:'View the full story',photos:'photos',film:'Wedding film',cta:'Want a story like this of your own? Message us on WhatsApp',waMsg:'Hi Ziv, I saw the wedding story of ',close:'Close'},
 testimonials:{kicker:'Reviews',title:'What our clients say',readAll:'Read all reviews on Google',write:'Write a review on Google',prev:'Previous review',next:'Next review',stars:'Rated 5 out of 5',src:'Google review',pause:'Pause auto-rotation',play:'Resume auto-rotation'},
 camera:{skip:'Skip ahead'},
 packages:{kicker:'Photography Packages',title:'Packages built around you',text:'Every package can be tailored to your event.',cta:'Get a personal quote',featured:'Recommended',duration:'Coverage',photographers:'Photographers',video:'Video',album:'Album',extras:'Extras',from:'From ',waMsg:'Hi Ziv, I would like a personal quote for the package: '},
 faq:{kicker:'FAQ',title:'Everything you wanted to know',more:"Didn't find your answer? Message us on WhatsApp",waMsg:'Hi Ziv, I have a question:'},
 footer:{rights:'All rights reserved',tag:'Wedding, event & business social photography · Kiryat Bialik',nav:'Explore',services:'Services & Areas',contact:'Contact',accessibility:'Accessibility Statement',privacy:'Privacy Policy',admin:'Admin'},
 lb:{close:'Close enlarged view',prev:'Previous photo',next:'Next photo',dialog:'Enlarged photo view',of:'of'},
 waFloat:'Message us on WhatsApp'
}};
function T(){return deepMerge(DEF[L],C[L]||C.he);}
var CATS_DEF=[
 {key:'weddings',he:'חתונות',en:'Weddings'},{key:'couples',he:'צילומי זוגיות',en:'Couples'},{key:'mitzvah',he:'בר ובת מצווה',en:'Bar & Bat Mitzvah'},
 {key:'brit',he:'ברית ובריתה',en:'Brit & Naming Ceremonies'},{key:'corporate',he:'אירועים עסקיים',en:'Corporate Events'},{key:'portrait',he:'צילומי תדמית',en:'Portraits & Branding'},
 {key:'product',he:'צילום מוצרים',en:'Product Photography'},{key:'food',he:'מסעדות ואוכל',en:'Restaurants & Food'},{key:'social',he:'סושיאל לעסקים',en:'Social Media for Business'}];
function cats(){var a=Array.isArray(C.categories)&&C.categories.length?C.categories:CATS_DEF;return a.filter(function(c){return c&&c.key;});}
function catKey(k){return k==='business'?'social':(k||'weddings');}
function catLabel(k){k=catKey(k);var c=cats().filter(function(x){return x.key===k;})[0];return c?(c[L]||c.he):'';}
function pfItems(){return (C.portfolio||[]).filter(function(p){return p&&p.img&&!p.hidden;});}

/* ---------- responsive images ---------- */
function imInfo(src){return IM[String(src||'').replace(/^\.\//,'')]||null;}
function srcset(src,ext,maxW){var i=imInfo(src);if(!i)return '';var b=src.replace(/^\.\//,'').replace(/^(.*)\/([^\/]+)\.[a-z]+$/i,'$1/r/$2');return i.v.filter(function(w){return !maxW||w<=maxW;}).map(function(w){return b+'-'+w+'.'+ext+' '+w+'w';}).join(', ');}
function fp(src,pos){return pos||(imInfo(src)&&imInfo(src).fp)||'';}
function posStyle(v){v=String(v||'').trim();return v&&/^[0-9a-z%. -]+$/i.test(v)?'object-position:'+v+';':'';}
/* pic(src,{alt,sizes,cls,eager,high,pos,maxW,ratio}) -> <picture> with AVIF/WebP + reserved dimensions */
function pic(src,o){o=o||{};var i=imInfo(src);var st=posStyle(fp(src,o.pos));
  var dim=i?' width="'+i.w+'" height="'+i.h+'"':'';
  var img='<img src="'+esc(src)+'" alt="'+esc(o.alt||'')+'"'+dim+(o.cls?' class="'+o.cls+'"':'')+(o.eager?'':' loading="lazy"')+' decoding="async"'+(o.high?' fetchpriority="high"':'')+(st?' style="'+st+'"':'')+'>';
  if(!i||/^data:|^https?:/.test(src))return img;
  var sz=o.sizes||'(max-width:700px) 100vw, 50vw';
  return '<picture><source type="image/avif" srcset="'+srcset(src,'avif',o.maxW)+'" sizes="'+sz+'"><source type="image/webp" srcset="'+srcset(src,'webp',o.maxW)+'" sizes="'+sz+'">'+img+'</picture>';}
function ratio(src){var i=imInfo(src);return i?(i.w/i.h):1.5;}
function bigSrc(src){var i=imInfo(src);if(!i)return src;var w=i.v.filter(function(x){return x>=1600;});var pick=w.length?w[w.length-1]:i.v[i.v.length-1];var b=src.replace(/^\.\//,'').replace(/^(.*)\/([^\/]+)\.[a-z]+$/i,'$1/r/$2');return b+'-'+pick+'.webp';}

function load(){
  var fb=null; try{fb=JSON.parse(document.getElementById('fallback-content').textContent);}catch(e){}
  var imP=(window.__sipIM||fetch('data/images.json',{cache:'no-cache'})).then(function(r){return r.ok?r.json():{};}).catch(function(){return {};});
  var done=function(data){
    C=data||fb;
    if(PREVIEW){try{var d=JSON.parse(localStorage.getItem(KEY_DRAFT)||'null');if(d)C=d;}catch(e){}}
    imP.then(function(m){IM=m||{};render();boot();});
  };
  if(PREVIEW&&localStorage.getItem(KEY_DRAFT)){done(null);return;}
  var early=window.__sipC||fetch('data/site-content.json?v='+Date.now(),{cache:'no-store'});
  early.then(function(r){if(!r.ok)throw 0;return r.json();}).then(done).catch(function(){done(null);});
}
var booted=false;
function boot(){if(booted)return;booted=true;
  try{if(window.SIPA)window.SIPA.init(C.analytics||{},L);}catch(e){}
  if(location.hash){var h=location.hash;setTimeout(function(){routeHash(h,true);},60);}
}
function applyTheme(){
  var t=C.theme||{}, r=document.documentElement.style;
  [['cream','--cream'],['cream2','--cream-2'],['ink','--ink'],['grey','--grey'],['gold','--gold'],['goldSoft','--gold-soft'],['black','--black']].forEach(function(p){if(t[p[0]])r.setProperty(p[1],t[p[0]]);});
  r.setProperty('--fs',t.fontScale||1);
}

/* ---------- booking (v11: journeys + conditional fields) ---------- */
var BK_DEF={
 slots:['10:00','11:00','12:00','14:00','16:00','18:00','19:30','20:30'],
 types:[{he:'חתונה',en:'Wedding',j:'private'},{he:'בר/בת מצווה',en:'Bar / Bat Mitzvah',j:'private'},{he:'ברית/בריתה',en:'Brit / Naming Ceremony',j:'private'},{he:'חינה',en:'Henna',j:'private'},{he:'צילומי זוגיות',en:'Couple Session',j:'private'},{he:'יום הולדת או אירוע משפחתי',en:'Birthday / Family Event',j:'private'},{he:'אחר',en:'Other',j:'private'}],
 biz:[{he:'צילומי תדמית',en:'Portrait & Branding Photos'},{he:'תוכן לרשתות (רילס וטיקטוק)',en:'Social Media Content (Reels & TikTok)'},{he:'צילום מוצרים',en:'Product Photography'},{he:'צילום מסעדה ואוכל',en:'Restaurant & Food Photography'},{he:'צילום אירוע עסקי',en:'Corporate Event Coverage'},{he:'ריטיינר תוכן חודשי',en:'Monthly Content Retainer'},{he:'אחר',en:'Other'}],
 levels:[{he:'מתחילים',en:'Beginner'},{he:'בינוניים',en:'Intermediate'},{he:'מתקדמים',en:'Advanced'}]
};
var BK_HE={kicker:'בדיקת זמינות',title:'ספרו לנו מה תרצו לצלם',text:'בוחרים סוג צילום, ממלאים כמה פרטים, וההודעה נפתחת בוואטסאפ מוכנה לשליחה. נחזור אליכם עם זמינות והצעה אישית, בלי התחייבות.',heroCta:'בדיקת זמינות לתאריך שלכם',
 step0:'מה תרצו לצלם?',jPrivate:'חתונה או אירוע פרטי',jBusiness:'צילום וסושיאל לעסק',jLesson:'שיעור או קורס צילום',
 step1:'פרטים ליצירת קשר',step2:'פרטי הצילום',
 name:'שם מלא',namePh:'השם המלא שלכם',phone:'טלפון נייד',phonePh:'050-1234567',email:'אימייל',emailPh:'your@email.com',optional:'לא חובה',
 eventType:'סוג האירוע',eventDate:'תאריך האירוע',noDate:'עדיין אין תאריך סופי',location:'מיקום האירוע',locationPh:'עיר או שם האולם',guests:'מספר אורחים משוער',guestsPh:'לדוגמה 250',
 bizName:'שם העסק',bizNamePh:'שם העסק או המותג',bizService:'השירות המבוקש',prefDate:'תאריך מועדף',project:'תיאור הפרויקט',projectPh:'מה העסק, מה המטרה ואיפה התוכן יפורסם...',
 level:'רמת ניסיון',interest:'תחום עניין',interestPh:'פורטרט, אירועים, עריכה, צילום בטלפון...',
 notes:'הערות נוספות',notesPh:'כל מה שחשוב לכם שנדע...',
 consult:'רוצים לקבוע שיחת היכרות? (לא חובה)',consultDate:'תאריך מועדף לשיחה',consultTime:'שעה מועדפת',timeHint:'לחיצה נוספת מבטלת את הבחירה',
 summary:'סיכום הבקשה',summaryEmpty:'הפרטים שתבחרו יופיעו כאן',sumConsult:'שיחת היכרות',
 send:'פתיחת ההודעה בוואטסאפ',note:'ההודעה תיפתח בוואטסאפ מוכנה. היא תגיע אלינו רק אחרי שתלחצו על "שליחה" בוואטסאפ.',
 doneTitle:'כמעט סיימנו: נשאר ללחוץ "שליחה" בוואטסאפ',doneText:'פתחנו את וואטסאפ עם ההודעה המוכנה. הבקשה תגיע אלינו רק אחרי שתלחצו שם על "שליחה". אם וואטסאפ לא נפתח, אפשר לפתוח אותו מכאן, לשלוח במייל או להעתיק את הפרטים.',
 openWa:'פתיחה בוואטסאפ',mail:'שליחה במייל',copy:'העתקת פרטי הבקשה',copied:'✓ הפרטים הועתקו',copyFail:'לא הצלחנו להעתיק, אפשר לסמן ולהעתיק ידנית',
 fixErrors:'כמעט מוכן: נא להשלים את השדות המסומנים',errJourney:'נא לבחור מה תרצו לצלם',errName:'נא להזין שם מלא',errPhone:'נא להזין מספר טלפון',errPhoneBad:'נא להזין מספר טלפון תקין, למשל 050-1234567',errEmail:'כתובת האימייל לא תקינה',
 errType:'נא לבחור את סוג האירוע',errDate:'נא לבחור תאריך, או לסמן "עדיין אין תאריך סופי"',errPast:'התאריך כבר עבר, נא לבחור תאריך עתידי',errBiz:'נא להזין את שם העסק',errBizService:'נא לבחור את השירות המבוקש',errLevel:'נא לבחור רמת ניסיון',
 msgPrivate:'שלום זיו, הגעתי מהאתר ואשמח לבדוק זמינות לצילום:',msgBusiness:'שלום זיו, הגעתי מהאתר ואשמח לשמוע על צילום ותוכן לעסק שלי:',msgLesson:'שלום זיו, הגעתי מהאתר ואשמח לשמוע על שיעורי צילום:',msgPkg:'חבילה שמעניינת אותי',msgThanks:'תודה!',
 mailSubject:'פנייה מהאתר'};
var BK_EN={kicker:'Check Availability',title:'Tell us what you would like to photograph',text:"Choose a type of shoot, add a few details, and a ready-to-send WhatsApp message opens. We'll get back to you with availability and a personal quote. No obligation.",heroCta:'Check availability for your date',
 step0:'What would you like to photograph?',jPrivate:'Wedding or private event',jBusiness:'Business photography & social media',jLesson:'Photography lesson or course',
 step1:'Your contact details',step2:'About the shoot',
 name:'Full name',namePh:'Your full name',phone:'Mobile phone',phonePh:'050-1234567',email:'Email',emailPh:'your@email.com',optional:'optional',
 eventType:'Event type',eventDate:'Event date',noDate:"We don't have a final date yet",location:'Event location',locationPh:'City or venue',guests:'Estimated guests',guestsPh:'e.g. 250',
 bizName:'Business name',bizNamePh:'Business or brand name',bizService:'Requested service',prefDate:'Preferred date',project:'Project description',projectPh:'What the business does, the goal, and where the content will be published...',
 level:'Experience level',interest:'Area of interest',interestPh:'Portraits, events, editing, phone photography...',
 notes:'Additional notes',notesPh:'Anything else you would like us to know...',
 consult:'Would you like to schedule an intro call? (optional)',consultDate:'Preferred call date',consultTime:'Preferred time',timeHint:'Tap again to clear your choice',
 summary:'Request summary',summaryEmpty:'Your selections will appear here',sumConsult:'Intro call',
 send:'Open the message in WhatsApp',note:'A ready message opens in WhatsApp. It reaches us only after you tap "Send" in WhatsApp.',
 doneTitle:'Almost done: just tap "Send" in WhatsApp',doneText:"We opened WhatsApp with your message ready. Your request reaches us only after you tap \"Send\" there. If WhatsApp didn't open, you can open it from here, send by email or copy the details.",
 openWa:'Open in WhatsApp',mail:'Send by email',copy:'Copy request details',copied:'✓ Details copied',copyFail:"Couldn't copy, please select and copy manually",
 fixErrors:'Almost there: please complete the highlighted fields',errJourney:'Please choose what you would like to photograph',errName:'Please enter your full name',errPhone:'Please enter your phone number',errPhoneBad:'Please enter a valid phone number, e.g. 050-1234567',errEmail:"This email address isn't valid",
 errType:'Please choose the event type',errDate:'Please choose a date, or tick "We don\'t have a final date yet"',errPast:'This date has passed, please choose a future date',errBiz:'Please enter the business name',errBizService:'Please choose the requested service',errLevel:'Please choose your experience level',
 msgPrivate:'Hello Ziv, I found you on the website and would like to check availability for:',msgBusiness:'Hello Ziv, I found you on the website and would like to hear about photography and content for my business:',msgLesson:'Hello Ziv, I found you on the website and would like to hear about photography lessons:',msgPkg:'Package I am interested in',msgThanks:'Thank you!',
 mailSubject:'Inquiry from the website'};
function bkT(){var o=Object.assign({},L==='en'?BK_EN:BK_HE),u=(C[L]&&C[L].booking)||{};for(var k in u){if(u[k]!==''&&u[k]!=null)o[k]=u[k];}return o;}
function inferJ(x){if(x.j)return x.j;var s=(x.he||'')+' '+(x.en||'');if(/עסק|סושיאל|תדמית|Business|Corporate/i.test(s))return 'business';if(/שיעור|קורס|Lesson|Course/i.test(s))return 'lesson';return 'private';}
function bkTypes(){var a=C.booking&&Array.isArray(C.booking.types)?C.booking.types.filter(function(x){return x&&(x.he||x.en)&&inferJ(x)==='private';}):[];return a.length?a:BK_DEF.types;}
function bkBiz(){var a=C.booking&&Array.isArray(C.booking.biz)?C.booking.biz.filter(function(x){return x&&(x.he||x.en);}):[];return a.length?a:BK_DEF.biz;}
function bkLevels(){return BK_DEF.levels;}
function lab(x){return x?(x[L]||x.he||x.en||''):'';}
function bkSlots(){var a=C.booking&&Array.isArray(C.booking.slots)?C.booking.slots.map(function(s){return String(s).trim();}).filter(Boolean):[];return a.length?a:BK_DEF.slots;}
function showBooking(){return show('contact')&&show('booking');}
var BKS={j:'',name:'',phone:'',email:'',type:-1,eventDate:'',noDate:false,location:'',guests:'',bizName:'',biz:-1,prefDate:'',project:'',level:-1,interest:'',notes:'',consultDate:'',time:'',pkg:'',done:null,errs:{},started:false};
function todayISO(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function fmtDate(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');if(!m)return v||'';var d=new Date(+m[1],+m[2]-1,+m[3]);var wd='';try{wd=d.toLocaleDateString(L==='he'?'he-IL':'en-GB',{weekday:'long'})+', ';}catch(e){}return wd+m[3]+'/'+m[2]+'/'+m[1];}
/* Israeli phone validation: mobile 05X-XXXXXXX, landline 0[2-4,8-9]-XXXXXXX, 07X-XXXXXXX, +972 forms; other countries: +<8-15 digits> */
function phoneOk(v){var s=String(v||'').trim();if(!/^[+\d\s\-().]+$/.test(s))return false;var d=s.replace(/\D/g,'');
  if(/^\+/.test(s)||/^00/.test(s)){d=d.replace(/^00/,'');if(/^972/.test(d)){d='0'+d.slice(3);}else return d.length>=8&&d.length<=15;}
  return /^05\d{8}$/.test(d)||/^0[2-489]\d{7}$/.test(d)||/^07\d{8}$/.test(d);}
function pills(name,items,cur,group){return '<div class="bk-pills" role="radiogroup" aria-labelledby="bk-'+name+'-l"'+(BKS.errs[name]?' aria-invalid="true"':'')+'>'+items.map(function(x,i){var on=cur===i;return '<button type="button" class="bk-pill'+(on?' on':'')+'" role="radio" aria-checked="'+on+'" tabindex="'+(on||(cur<0&&i===0)?0:-1)+'" data-g="'+name+'" data-v="'+i+'"><i aria-hidden="true"></i>'+esc(lab(x))+'</button>';}).join('')+'</div>';}
function bookingHTML(){
  var b=bkT(),c=C.contact,t=T(),td=todayISO(),E=BKS.errs,S=BKS.done,j=BKS.j;
  var req=' <i class="rq" aria-hidden="true">*</i><span class="sr">'+(L==='he'?'(שדה חובה)':'(required)')+'</span>', opt=' <small class="opt">('+esc(b.optional)+')</small>';
  var err=function(k){return '<span class="bk-err" id="bk-e-'+k+'" role="alert"'+(E[k]?'':' hidden')+'>'+esc(E[k]||'')+'</span>';};
  var inv=function(k){return E[k]?' aria-invalid="true" aria-describedby="bk-e-'+k+'"':'';};
  var fld=function(k,label,input,cls,isReq){return '<div class="bk-f'+(cls?' '+cls:'')+(E[k]?' bad':'')+'" data-k="'+k+'"><label for="bk-'+k+'">'+esc(label)+(isReq?req:opt)+'</label>'+input+err(k)+'</div>';};
  var inp=function(k,attrs){return '<input id="bk-'+k+'" name="'+k+'" '+attrs+' value="'+esc(BKS[k])+'"'+inv(k)+'>';};
  var journeys=[['private',b.jPrivate],['business',b.jBusiness],['lesson',b.jLesson]];
  var h='<section class="contact booking" id="booking" aria-labelledby="bk-h"><span id="contact" class="bk-anchor" aria-hidden="true"></span><div class="wrap">'
   +'<div class="head rv"><span class="label">'+esc(b.kicker)+'</span><h2 id="bk-h">'+esc(b.title)+'</h2><p>'+esc(b.text)+'</p></div>'
   +'<div class="cbtns rv"><a class="btn" href="'+wa(L==='he'?'היי זיו, הגעתי מהאתר ואשמח לקבל הצעת מחיר':'Hi Ziv, I found you on the website and would love to get a quote')+'" target="_blank" rel="noopener">'+ICON.wa+esc(t.contact.wa)+'</a><a class="btn" href="tel:'+esc(c.phoneIntl)+'">'+ICON.ph+esc(t.contact.call)+' <span dir="ltr">'+esc(c.phone)+'</span></a></div>'
   +'<div class="cinfo rv"><span><a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a></span><span><b>'+esc(t.contact.hoursLabel)+'</b>'+esc(t.contact.hours)+'</span><span><b>'+esc(t.contact.areaLabel)+'</b>'+esc(t.contact.area)+'</span><span>'+esc(t.contact.reply)+'</span></div>'
   +'<form class="bk rv" id="bk" novalidate autocomplete="on">'
   +'<fieldset class="bk-fs"><legend><span class="bk-n" aria-hidden="true">01</span>'+esc(b.step0)+req+'</legend><div class="bk-f bk-j'+(E.j?' bad':'')+'" data-k="j"><div class="bk-jour" role="radiogroup" aria-label="'+esc(b.step0)+'"'+(E.j?' aria-invalid="true" aria-describedby="bk-e-j"':'')+'>'
   +journeys.map(function(x,i){var on=j===x[0];return '<button type="button" class="bk-jb'+(on?' on':'')+'" role="radio" aria-checked="'+on+'" tabindex="'+(on||(!j&&i===0)?0:-1)+'" data-j="'+x[0]+'"><span>'+esc(x[1])+'</span></button>';}).join('')
   +'</div>'+err('j')+'</div></fieldset>'
   +'<fieldset class="bk-fs"><legend><span class="bk-n" aria-hidden="true">02</span>'+esc(b.step1)+'</legend><div class="bk-grid">'
   +fld('name',b.name,inp('name','autocomplete="name" enterkeyhint="next" placeholder="'+esc(b.namePh)+'"'),'',true)
   +fld('phone',b.phone,inp('phone','type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next" dir="ltr" placeholder="'+esc(b.phonePh)+'"'),'',true)
   +fld('email',b.email,inp('email','type="email" inputmode="email" autocomplete="email" enterkeyhint="next" dir="ltr" placeholder="'+esc(b.emailPh)+'"'),'full',false)
   +'</div></fieldset>'
   +'<fieldset class="bk-fs bk-dyn"'+(j?'':' hidden')+'><legend><span class="bk-n" aria-hidden="true">03</span>'+esc(b.step2)+'</legend>';
  if(j==='private'){
   h+='<div class="bk-f'+(E.type?' bad':'')+'" data-k="type"><span class="bk-l" id="bk-type-l">'+esc(b.eventType)+req+'</span>'+pills('type',bkTypes(),BKS.type)+err('type')+'</div>'
    +'<div class="bk-grid">'
    +'<div class="bk-f'+(E.eventDate?' bad':'')+'" data-k="eventDate"><label for="bk-eventDate">'+esc(b.eventDate)+req+'</label><input id="bk-eventDate" name="eventDate" type="date" min="'+td+'" value="'+esc(BKS.eventDate)+'"'+(BKS.noDate?' disabled':'')+inv('eventDate')+'>'
    +'<label class="bk-chk"><input type="checkbox" name="noDate" id="bk-noDate"'+(BKS.noDate?' checked':'')+'><span>'+esc(b.noDate)+'</span></label>'+err('eventDate')+'</div>'
    +fld('location',b.location,inp('location','autocomplete="address-level2" placeholder="'+esc(b.locationPh)+'"'),'',false)
    +fld('guests',b.guests,inp('guests','type="number" inputmode="numeric" min="1" step="1" dir="ltr" placeholder="'+esc(b.guestsPh)+'"'),'',false)
    +'</div>'
    +'<div class="bk-f bk-notes"><label for="bk-notes">'+esc(b.notes)+opt+'</label><textarea id="bk-notes" name="notes" placeholder="'+esc(b.notesPh)+'">'+esc(BKS.notes)+'</textarea></div>';
  }else if(j==='business'){
   h+='<div class="bk-grid">'+fld('bizName',b.bizName,inp('bizName','autocomplete="organization" placeholder="'+esc(b.bizNamePh)+'"'),'full',true)+'</div>'
    +'<div class="bk-f'+(E.biz?' bad':'')+'" data-k="biz"><span class="bk-l" id="bk-biz-l">'+esc(b.bizService)+req+'</span>'+pills('biz',bkBiz(),BKS.biz)+err('biz')+'</div>'
    +'<div class="bk-grid">'+fld('prefDate',b.prefDate,'<input id="bk-prefDate" name="prefDate" type="date" min="'+td+'" value="'+esc(BKS.prefDate)+'"'+inv('prefDate')+'>','',false)+'</div>'
    +'<div class="bk-f bk-notes"><label for="bk-project">'+esc(b.project)+opt+'</label><textarea id="bk-project" name="project" placeholder="'+esc(b.projectPh)+'">'+esc(BKS.project)+'</textarea></div>';
  }else if(j==='lesson'){
   h+='<div class="bk-f'+(E.level?' bad':'')+'" data-k="level"><span class="bk-l" id="bk-level-l">'+esc(b.level)+req+'</span>'+pills('level',bkLevels(),BKS.level)+err('level')+'</div>'
    +'<div class="bk-grid">'+fld('interest',b.interest,inp('interest','placeholder="'+esc(b.interestPh)+'"'),'',false)
    +fld('prefDate',b.prefDate,'<input id="bk-prefDate" name="prefDate" type="date" min="'+td+'" value="'+esc(BKS.prefDate)+'"'+inv('prefDate')+'>','',false)+'</div>'
    +'<div class="bk-f bk-notes"><label for="bk-notes">'+esc(b.notes)+opt+'</label><textarea id="bk-notes" name="notes" placeholder="'+esc(b.notesPh)+'">'+esc(BKS.notes)+'</textarea></div>';
  }
  h+='<details class="bk-consult"'+(BKS.consultDate||BKS.time?' open':'')+'><summary>'+esc(b.consult)+ICON.down+'</summary><div class="bk-grid">'
   +'<div class="bk-f'+(E.consultDate?' bad':'')+'" data-k="consultDate"><label for="bk-consultDate">'+esc(b.consultDate)+opt+'</label><input id="bk-consultDate" name="consultDate" type="date" min="'+td+'" value="'+esc(BKS.consultDate)+'"'+inv('consultDate')+'>'+err('consultDate')+'</div>'
   +'<div class="bk-f"><span class="bk-l" id="bk-time-l">'+esc(b.consultTime)+opt+'</span><div class="bk-slots" role="group" aria-labelledby="bk-time-l">'
   +bkSlots().map(function(s){var on=BKS.time===s;return '<button type="button" class="bk-slot'+(on?' on':'')+'" aria-pressed="'+on+'" data-slot="'+esc(s)+'" dir="ltr">'+esc(s)+'</button>';}).join('')
   +'</div><small class="bk-hint">'+esc(b.timeHint)+'</small></div></div></details>'
   +'</fieldset>'
   +'<div class="bk-sum" id="bk-sum" aria-live="polite"></div>'
   +'<div class="bk-submit"><button class="btn solid bk-send" type="submit">'+ICON.wa+'<span>'+esc(b.send)+'</span></button><p class="bk-note" id="bk-note">'+esc(b.note)+'</p><p class="bk-fix" id="bk-fix" role="alert" hidden></p></div>'
   +'<div class="bk-done" id="bk-done"'+(S?'':' hidden')+' tabindex="-1" role="status" aria-live="polite">'+(S?doneHTML():'')+'</div>'
   +'</form></div></section>';
  return h;
}
function doneHTML(){var b=bkT(),S=BKS.done;return '<div class="bk-done-h"><span class="bk-check" aria-hidden="true">'+ICON.wa+'</span><div><strong>'+esc(b.doneTitle)+'</strong><p>'+esc(b.doneText)+'</p></div></div>'
  +'<div class="bk-done-a"><a class="btn solid" id="bk-open" href="'+esc(S.wa)+'" target="_blank" rel="noopener">'+ICON.wa+esc(b.openWa)+'</a><a class="btn" id="bk-mail" href="'+esc(S.mail)+'">'+esc(b.mail)+'</a><button class="btn" type="button" id="bk-copy">'+esc(b.copy)+'</button></div>'
  +'<pre class="bk-prev" dir="auto">'+esc(S.text)+'</pre>';}
function jLabel(){var b=bkT();return BKS.j==='private'?b.jPrivate:BKS.j==='business'?b.jBusiness:BKS.j==='lesson'?b.jLesson:'';}
function bkPairs(){var b=bkT(),out=[],add=function(k,v){v=String(v==null?'':v).trim();if(v)out.push([k,v]);};
  if(BKS.j==='private'){add(b.eventType,BKS.type>=0?lab(bkTypes()[BKS.type]):'');add(b.eventDate,BKS.noDate?b.noDate:fmtDate(BKS.eventDate));add(b.location,BKS.location);add(b.guests,BKS.guests);}
  else if(BKS.j==='business'){add(b.bizName,BKS.bizName);add(b.bizService,BKS.biz>=0?lab(bkBiz()[BKS.biz]):'');add(b.prefDate,fmtDate(BKS.prefDate));}
  else if(BKS.j==='lesson'){add(b.level,BKS.level>=0?lab(bkLevels()[BKS.level]):'');add(b.interest,BKS.interest);add(b.prefDate,fmtDate(BKS.prefDate));}
  if(BKS.pkg)add(b.msgPkg,BKS.pkg);
  if(BKS.consultDate||BKS.time)add(b.sumConsult,[BKS.consultDate?fmtDate(BKS.consultDate):'',BKS.time].filter(Boolean).join(' · '));
  return out;}
function bkSummary(){
  var el=document.getElementById('bk-sum');if(!el)return;var b=bkT();var parts=[];
  if(BKS.j)parts.push('<span><b>'+esc(b.step0.replace(/\?$/,''))+'</b>'+esc(jLabel())+'</span>');
  bkPairs().forEach(function(p){parts.push('<span><b>'+esc(p[0])+'</b><span dir="auto">'+esc(p[1])+'</span></span>');});
  el.innerHTML='<span class="bk-sum-t">'+esc(b.summary)+'</span><div class="bk-sum-v">'+(parts.length?parts.join('<i aria-hidden="true"></i>'):'<em>'+esc(b.summaryEmpty)+'</em>')+'</div>';
}
var BK_FIELDS=['name','phone','email','eventDate','location','guests','bizName','prefDate','project','interest','notes','consultDate'];
function bkRead(f){BK_FIELDS.forEach(function(k){var el=f.elements[k];if(el)BKS[k]=String(el.value||'');});var nd=f.elements.noDate;if(nd)BKS.noDate=!!nd.checked;}
function bkValidate(){
  var b=bkT(),E={},td=todayISO();
  if(!BKS.j)E.j=b.errJourney;
  if(!BKS.name.trim()||BKS.name.trim().length<2)E.name=b.errName;
  var ph=BKS.phone.trim();if(!ph)E.phone=b.errPhone;else if(!phoneOk(ph))E.phone=b.errPhoneBad;
  var em=BKS.email.trim();if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em))E.email=b.errEmail;
  if(BKS.j==='private'){if(BKS.type<0||BKS.type>=bkTypes().length)E.type=b.errType;if(!BKS.noDate){if(!BKS.eventDate)E.eventDate=b.errDate;else if(BKS.eventDate<td)E.eventDate=b.errPast;}}
  if(BKS.j==='business'){if(!BKS.bizName.trim())E.bizName=b.errBiz;if(BKS.biz<0)E.biz=b.errBizService;if(BKS.prefDate&&BKS.prefDate<td)E.prefDate=b.errPast;}
  if(BKS.j==='lesson'){if(BKS.level<0)E.level=b.errLevel;if(BKS.prefDate&&BKS.prefDate<td)E.prefDate=b.errPast;}
  if(BKS.consultDate&&BKS.consultDate<td)E.consultDate=b.errPast;
  return E;
}
function bkMessage(){
  var b=bkT();var head=BKS.j==='business'?b.msgBusiness:BKS.j==='lesson'?b.msgLesson:b.msgPrivate;
  var lines=[head,''];
  lines.push('• '+b.name+': '+BKS.name.trim());lines.push('• '+b.phone+': '+BKS.phone.trim());if(BKS.email.trim())lines.push('• '+b.email+': '+BKS.email.trim());
  bkPairs().forEach(function(p){lines.push('• '+p[0]+': '+p[1]);});
  var free=BKS.j==='business'?BKS.project:BKS.notes;free=String(free||'').trim();if(free){lines.push('');lines.push(free);}
  lines.push('');lines.push(b.msgThanks);
  return lines.join('\n');
}
var ORDER=['j','name','phone','email','type','eventDate','bizName','biz','level','prefDate','consultDate'];
function bkShowErrs(f){
  var E=BKS.errs;
  ORDER.forEach(function(k){
    var s=document.getElementById('bk-e-'+k);if(s){s.textContent=E[k]||'';s.hidden=!E[k];}
    var box=f.querySelector('.bk-f[data-k="'+k+'"]');if(box)box.classList.toggle('bad',!!E[k]);
    var inp=k==='j'?f.querySelector('.bk-jour'):(k==='type'||k==='biz'||k==='level')?(box&&box.querySelector('.bk-pills')):f.elements[k];
    if(inp&&inp.setAttribute){if(E[k]){inp.setAttribute('aria-invalid','true');inp.setAttribute('aria-describedby','bk-e-'+k);}else{inp.removeAttribute('aria-invalid');inp.removeAttribute('aria-describedby');}}
  });
}
function bkClearErr(f,k){if(!BKS.errs[k])return;delete BKS.errs[k];bkShowErrs(f);if(!Object.keys(BKS.errs).length){var fx=document.getElementById('bk-fix');if(fx)fx.hidden=true;}}
function bkRefreshDone(){
  if(!BKS.done)return;var b=bkT(),text=bkMessage();
  BKS.done={text:text,wa:wa(text),mail:'mailto:'+C.contact.email+'?subject='+encodeURIComponent(b.mailSubject+(BKS.name.trim()?' – '+BKS.name.trim():''))+'&body='+encodeURIComponent(text)};
  var o=document.getElementById('bk-open'),m=document.getElementById('bk-mail'),p=document.querySelector('#bk-done .bk-prev');
  if(o)o.href=BKS.done.wa;if(m)m.href=BKS.done.mail;if(p)p.textContent=text;
}
function rerenderBooking(focusSel){
  var f=document.getElementById('bk');if(!f)return;bkRead(f);
  var sec=document.getElementById('booking');var tmp=document.createElement('div');tmp.innerHTML=bookingHTML();var ns=tmp.firstChild;
  ns.querySelectorAll('.rv').forEach(function(x){x.classList.add('in');});sec.parentNode.replaceChild(ns,sec);initBooking();
  if(focusSel){var el=document.querySelector(focusSel);if(el)try{el.focus({preventScroll:true});}catch(e){}}
}
function radioKeys(group,sel,onPick){group.addEventListener('keydown',function(e){var keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'];if(keys.indexOf(e.key)<0)return;
  var bs=[].slice.call(group.querySelectorAll(sel));var i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();
  var rtl=document.documentElement.dir==='rtl';var n=i;if(e.key==='Home')n=0;else if(e.key==='End')n=bs.length-1;else if(e.key==='ArrowDown'||(e.key==='ArrowRight'&&!rtl)||(e.key==='ArrowLeft'&&rtl))n=(i+1)%bs.length;else n=(i-1+bs.length)%bs.length;
  onPick(bs[n]);});}
function initBooking(){
  var f=document.getElementById('bk');if(!f)return;
  bkSummary();
  var start=function(){if(!BKS.started){BKS.started=true;track('booking_start',{journey:BKS.j||'none'});}};
  var sync=function(){bkRead(f);bkSummary();bkRefreshDone();};
  f.addEventListener('input',function(e){start();sync();var n=e.target.name;if(n)bkClearErr(f,n);});
  f.addEventListener('change',function(e){sync();if(e.target.name==='noDate'){var d=f.elements.eventDate;if(d){d.disabled=BKS.noDate;if(BKS.noDate){d.value='';BKS.eventDate='';}}bkClearErr(f,'eventDate');bkSummary();}});
  var jour=f.querySelector('.bk-jour');
  var pickJ=function(btn){start();var nj=btn.dataset.j;if(BKS.j===nj){btn.focus();return;}BKS.j=nj;delete BKS.errs.j;track('service_select',{service:nj,place:'booking'});rerenderBooking('.bk-jb[data-j="'+nj+'"]');};
  f.querySelectorAll('.bk-jb').forEach(function(btn){btn.onclick=function(){pickJ(btn);};});
  if(jour)radioKeys(jour,'.bk-jb',pickJ);
  f.querySelectorAll('.bk-pills').forEach(function(g){
    var pick=function(p){start();var k=p.dataset.g,v=+p.dataset.v;BKS[k]=v;g.querySelectorAll('.bk-pill').forEach(function(x){var on=x===p;x.classList.toggle('on',on);x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1;});p.focus();bkClearErr(f,k);bkSummary();bkRefreshDone();};
    g.querySelectorAll('.bk-pill').forEach(function(p){p.onclick=function(){pick(p);};});radioKeys(g,'.bk-pill',pick);});
  f.querySelectorAll('.bk-slot').forEach(function(p){p.onclick=function(){var s=p.dataset.slot;BKS.time=BKS.time===s?'':s;f.querySelectorAll('.bk-slot').forEach(function(x){var on=x.dataset.slot===BKS.time;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});bkSummary();bkRefreshDone();};});
  f.onsubmit=function(e){
    e.preventDefault();bkRead(f);
    var E=bkValidate();BKS.errs=E;bkShowErrs(f);
    var keys=Object.keys(E),fix=document.getElementById('bk-fix');
    if(keys.length){
      track('booking_validation_error',{fields:keys.length,journey:BKS.j||'none'});
      if(fix){fix.textContent=bkT().fixErrors;fix.hidden=false;}
      var k=ORDER.filter(function(x){return E[x];})[0];
      var box=f.querySelector('.bk-f[data-k="'+k+'"]');
      var tEl=k==='j'?f.querySelector('.bk-jb'):(k==='type'||k==='biz'||k==='level')?(box&&box.querySelector('.bk-pill')):f.elements[k];
      if(tEl){try{tEl.focus({preventScroll:true});}catch(_){}var bx=(tEl.closest&&tEl.closest('.bk-f'))||tEl;bx.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'center'});}
      return;
    }
    if(fix)fix.hidden=true;
    BKS.done={};bkRefreshDone();
    var d=document.getElementById('bk-done');d.innerHTML=doneHTML();d.hidden=false;wireCopy();
    track('booking_whatsapp_handoff',{journey:BKS.j});
    var w=null;try{w=window.open(BKS.done.wa,'_blank');}catch(_){w=null;}
    if(w){try{w.opener=null;}catch(_){}}
    setTimeout(function(){d.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'center'});try{d.focus({preventScroll:true});}catch(_){}},60);
  };
  wireCopy();
}
function wireCopy(){
  var cp=document.getElementById('bk-copy');if(!cp)return;
  cp.onclick=function(){var b=bkT(),txt=(BKS.done&&BKS.done.text)||bkMessage();
    var ok=function(){cp.textContent=b.copied;cp.classList.add('ok');setTimeout(function(){cp.textContent=b.copy;cp.classList.remove('ok');},2600);};
    var fallback=function(){try{var ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,txt.length);var r=document.execCommand('copy');document.body.removeChild(ta);if(r)ok();else cp.textContent=b.copyFail;}catch(e){cp.textContent=b.copyFail;}};
    if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,fallback);}else fallback();
  };
}

/* ---------- render ---------- */
var PF_STEP=12, pfShown=PF_STEP, pfFilter='all';
function sectionHead(k,title,text,id){return '<div class="head rv"><span class="label">'+esc(k)+'</span><h2'+(id?' id="'+id+'"':'')+'>'+esc(title)+'</h2>'+(text?'<p>'+nl2br(text)+'</p>':'')+'</div>';}
function heroHTML(t,c,m){
  var stats=(t.hero.stats||[]).filter(function(s){return s&&(s.n||s.l);});
  var st=show('heroStats')&&stats.length?'<ul class="hero-trust">'+stats.map(function(s){var isR=/^\d(\.\d)?$/.test(String(s.n).trim());var inner='<strong>'+(isR?'<span class="st" aria-hidden="true">★</span>':'')+esc(s.n)+'</strong><span>'+esc(s.l)+'</span>';
    return '<li>'+(isR?'<a href="'+esc(reviewsUrl())+'" target="_blank" rel="noopener" aria-label="'+esc(s.n+' '+s.l+' – '+T().testimonials.readAll)+'">'+inner+'</a>':inner)+'</li>';}).join('')+'</ul>':'';
  return '<section class="hero" id="top" aria-labelledby="hero-h"><div class="hero-bg">'+pic(m.hero,{alt:'',eager:true,high:true,sizes:'100vw',pos:(C.media.pos||{}).hero})+'</div>'
   +'<div class="hero-c wrap"><img class="hero-logo" src="'+esc(m.logoLight)+'" alt="Studio Image Photography" width="1200" height="332" decoding="async">'
   +'<span class="label">'+esc(t.hero.kicker)+'</span><h1 id="hero-h">'+esc(t.hero.title)+'</h1><p class="hero-tag">'+nl2br(t.hero.text)+'</p>'
   +'<div class="hero-cta">'+(showBooking()?'<a class="btn solid" href="#booking" data-ev="hero_cta_booking">'+esc(t.hero.cta1)+'</a>':'')+(show('portfolio')?'<a class="btn ghost" href="#portfolio">'+esc(t.hero.cta2)+'</a>':'')+'</div>'
   +st+'</div><a class="scroll-cue" href="#portfolio" aria-label="'+esc(t.hero.cta2)+'"></a></section>';
}
function pfHTML(t){
  var pt=t.portfolio,items=pfItems();if(!items.length)return '';
  var used={};items.forEach(function(p){used[catKey(p.cat)]=1;});
  var cs=cats().filter(function(x){return used[x.key];});
  return '<section class="portfolio" id="portfolio" aria-labelledby="pf-h"><div class="wrap">'+sectionHead(pt.kicker,pt.title,'','pf-h')
   +(cs.length>1?'<div class="filters rv" role="group" aria-label="'+esc(pt.filter)+'"><button type="button" aria-pressed="true" class="on" data-f="all">'+esc(pt.all)+'</button>'+cs.map(function(x){return '<button type="button" aria-pressed="false" data-f="'+esc(x.key)+'">'+esc(x[L]||x.he)+'</button>';}).join('')+'</div>':'')
   +'<div class="pf" id="pf" aria-live="polite"></div>'
   +'<div class="pf-more"><button type="button" class="btn dark" id="pf-more" hidden>'+esc(pt.more)+'</button></div></div></section>';
}
function pfCard(p,i){var x=loc(p);var r=ratio(p.img);var alt=x.alt||[x.title,x.place].filter(Boolean).join(' · ')||catLabel(p.cat);
  return '<a class="pf-it" href="'+esc(bigSrc(p.img))+'" data-i="'+i+'" data-cat="'+esc(catKey(p.cat))+'" aria-label="'+esc((x.title||catLabel(p.cat))+' – '+T().portfolio.open)+'"><div class="ph" style="aspect-ratio:'+r.toFixed(4)+'">'
   +pic(p.img,{alt:alt,sizes:'(max-width:560px) 50vw, (max-width:1000px) 50vw, 400px',pos:p.pos})+'</div>'
   +'<div class="cap"><h3>'+esc(x.title||catLabel(p.cat))+'</h3><span>'+esc(x.place||catLabel(p.cat))+'</span></div></a>';}
function servicesHTML(t){var s=t.services;
  return '<section class="services" id="services" aria-labelledby="svc-h"><div class="wrap">'+sectionHead(s.kicker,s.title,s.text,'svc-h')+'<div class="svc-grid">'
   +(C.services||[]).map(function(sv,i){var x=loc(sv);var j=i===0?'private':'business';
     return '<article class="svc rv svc-'+j+'"><a class="svc-img" href="'+esc(sv.page||'#booking')+'" tabindex="-1" aria-hidden="true">'+pic(sv.img,{alt:'',sizes:'(max-width:900px) 100vw, 560px',pos:sv.pos})+'</a><div class="svc-b"><span class="label">'+esc(x.kicker)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p><ul>'+(x.items||[]).map(function(it){return '<li>'+esc(it)+'</li>';}).join('')+'</ul>'
      +'<div class="svc-a">'+(sv.page?'<a class="btn solid" href="'+esc(sv.page)+'" data-svc="'+j+'">'+esc(x.more||s.more)+'</a>':'')+'<a class="btn" target="_blank" rel="noopener" data-svc="'+j+'" href="'+wa(s.waMsg+x.kicker)+'">'+ICON.wa+esc(x.cta)+'</a></div></div></article>';}).join('')
   +'</div></div></section>';}
function vidId(v){var u=String(v.url||'');var m;
  if(v.type==='youtube'||/youtu\.?be/.test(u)){m=u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?{t:'yt',id:m[1]}:null;}
  if(v.type==='vimeo'||/vimeo\.com/.test(u)){m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/);return m?{t:'vm',id:m[1]}:null;}
  if(/\.(mp4|webm|mov)(\?|$)/i.test(u)||v.type==='mp4')return {t:'mp4',id:u};return null;}
function videos(){return (C.videos||[]).filter(function(v){return v&&!v.hidden&&vidId(v);});}
function videoHTML(t){var vs=videos();if(!vs.length||!show('video'))return '';var vt=t.video;
  return '<section class="films" id="films" aria-labelledby="vid-h"><div class="wrap">'+sectionHead(vt.kicker,vt.title,vt.text,'vid-h')+'<div class="vid-grid">'
   +vs.map(function(v,i){var x=loc(v),id=vidId(v),vert=v.ratio==='9:16';var poster=v.poster||(id.t==='yt'?'https://i.ytimg.com/vi/'+id.id+'/hqdefault.jpg':'');
     return '<figure class="vid rv'+(vert?' vert':'')+'" data-i="'+i+'"><div class="vid-box" style="aspect-ratio:'+(vert?'9/16':'16/9')+'">'
      +(id.t==='mp4'&&v.preview?'<video class="vid-prev" muted loop playsinline preload="none"'+(poster?' poster="'+esc(poster)+'"':'')+' data-src="'+esc(id.id)+'" aria-hidden="true"></video>':(poster?'<img src="'+esc(poster)+'" alt="" loading="lazy" decoding="async">':''))
      +'<button type="button" class="vid-play" aria-label="'+esc(vt.play+': '+(x.title||''))+'">'+ICON.play+'</button></div>'
      +(x.title||x.cat?'<figcaption><strong>'+esc(x.title||'')+'</strong>'+(x.cat?'<span>'+esc(x.cat)+'</span>':'')+'</figcaption>':'')+'</figure>';}).join('')
   +'</div></div></section>';}
function stories(){return (C.stories||[]).filter(function(s){return s&&s.published&&s.cover&&Array.isArray(s.gallery)&&s.gallery.filter(Boolean).length;});}
function storiesHTML(t){var ss=stories();if(!ss.length||!show('stories'))return '';var st=t.stories;
  return '<section class="stories" id="stories" aria-labelledby="st-h"><div class="wrap">'+sectionHead(st.kicker,st.title,st.text,'st-h')+'<div class="st-grid'+(ss.length===1?' one':'')+'">'
   +ss.map(function(s,i){var x=loc(s);return '<a class="st-card rv" href="#story-'+esc(s.id||i)+'" data-story="'+i+'"><div class="st-img">'+pic(s.cover,{alt:x.names||'',sizes:'(max-width:900px) 100vw, 50vw',pos:s.pos})+'</div><div class="st-b"><span class="label">'+esc([x.location,s.date].filter(Boolean).join(' · '))+'</span><h3>'+esc(x.names||'')+'</h3><span class="st-more">'+esc(st.open)+' · '+s.gallery.filter(Boolean).length+' '+esc(st.photos)+'</span></div></a>';}).join('')
   +'</div></div></section>';}
function tstHTML(t){var ts=t.testimonials,c=C.contact;var list=(C.testimonials||[]).filter(function(q){var x=loc(q);return x&&x.text;});if(!list.length)return '';
  var write=ts.write||ts.read;
  return '<section class="tst" id="testimonials" aria-labelledby="ts-h"><div class="wrap"><div class="head rv"><span class="label">'+esc(ts.kicker)+'</span><h2 id="ts-h">'+esc(ts.title)+'</h2>'
   +(ts.rating?'<a class="rating" href="'+esc(reviewsUrl())+'" target="_blank" rel="noopener">'+ICON.gc+'<b aria-hidden="true">★★★★★</b><span>'+esc(ts.rating)+'</span></a>':'')+'</div>'
   +'<div class="tst-car rv" role="region" aria-roledescription="carousel" aria-label="'+esc(ts.title)+'"><div class="tst-track" id="tst-track" tabindex="0">'
   +list.map(function(q,i){var x=loc(q);return '<article class="tst-card" role="group" aria-roledescription="slide" aria-label="'+(i+1)+' / '+list.length+'"><div class="tst-top">'+ICON.gc+'<span class="stars" role="img" aria-label="'+esc(ts.stars)+'">★★★★★</span></div><blockquote><p>'+esc(x.text)+'</p></blockquote><footer><span class="n">'+esc(x.name)+'</span><small>'+esc([x.event,q.date].filter(Boolean).join(' · '))+'</small><small class="src">'+esc(ts.src)+'</small></footer></article>';}).join('')
   +'</div><div class="tst-ctl"><button type="button" class="tst-nav prev" aria-label="'+esc(ts.prev)+'">'+ICON.arr+'</button><div class="dots" role="group">'+list.map(function(q,i){return '<button type="button" aria-label="'+(i+1)+'" data-i="'+i+'"'+(i===0?' aria-current="true" class="on"':'')+'></button>';}).join('')+'</div><button type="button" class="tst-nav next" aria-label="'+esc(ts.next)+'">'+ICON.arr+'</button><button type="button" class="tst-pp" aria-pressed="false" aria-label="'+esc(ts.pause)+'"><i></i></button></div></div>'
   +'<div class="tst-btns rv"><a class="btn dark" href="'+esc(reviewsUrl())+'" target="_blank" rel="noopener">'+ICON.gc+esc(ts.readAll)+'</a><a class="btn dark ghost-d" href="'+esc(c.google)+'" target="_blank" rel="noopener">'+esc(write)+'</a></div></div></section>';}
function aboutHTML(t,m){var a=t.about;
  return '<section class="about" id="about" aria-labelledby="ab-h"><div class="wrap"><div class="about-img rv">'+pic(m.about,{alt:L==='he'?'זיו טביב, צלם, Studio Image Photography':'Ziv Taviv, photographer, Studio Image Photography',sizes:'(max-width:900px) 92vw, 480px',pos:(C.media.pos||{}).about})+'</div><div class="rv"><span class="label">'+esc(a.kicker)+'</span><h2 id="ab-h">'+esc(a.title)+'</h2>'
   +(a.paras||[]).map(function(p){return '<p>'+esc(p)+'</p>';}).join('')
   +(show('quote')&&t.quote&&t.quote.text?'<blockquote class="ab-q"><p>'+esc(t.quote.text)+'</p><cite>'+esc(t.quote.author)+'</cite></blockquote>':'')
   +'<ul class="cred">'+(a.stats||[]).map(function(s){return '<li'+(String(s.n).length>4?' class="w"':'')+'><strong>'+esc(s.n)+'</strong><span>'+esc(s.l)+'</span></li>';}).join('')+'</ul></div></div></section>';}
function camHTML(t,m){var k=t.camera;
  return '<section class="cam" id="cam" aria-label="Nikon Z8 + NIKKOR Z 24-70mm f/2.8 S"><div class="cam-stage"><canvas aria-hidden="true"></canvas>'
   +'<div class="cam-intro"><span class="label">'+esc(k.kicker)+'</span><p class="t">'+esc(k.title)+'</p><p>'+esc(k.text)+'</p></div>'
   +'<div class="co co-body" aria-hidden="true"><i class="ln v"></i><i class="ln h"></i><i class="dot"></i><div class="tx"><span class="label">'+esc(k.bodyLabel)+'</span><strong>'+esc(k.bodyTitle)+'</strong><small>'+esc(k.bodySpec)+'</small></div></div>'
   +'<div class="co co-lens" aria-hidden="true"><i class="ln v"></i><i class="ln h"></i><i class="dot"></i><div class="tx"><span class="label">'+esc(k.lensLabel)+'</span><strong>'+esc(k.lensTitle)+'</strong><small>'+esc(k.lensSpec)+'</small></div></div>'
   +'<div class="co co-zoom" aria-hidden="true"><i class="ln v"></i><i class="ln h"></i><i class="dot"></i><div class="tx"><span class="mm">24</span><span class="label">mm</span><strong class="zc" data-list="'+esc(JSON.stringify(k.zoom||[]))+'">'+esc((k.zoom||[''])[0])+'</strong><small>'+esc(k.lensSpec)+'</small></div></div>'
   +'<p class="cam-phrase dark p1" aria-hidden="true">'+esc(k.phrase1)+'</p><p class="cam-phrase light p2" aria-hidden="true">'+esc(k.phrase2)+'</p>'
   +'<div class="evf" aria-hidden="true"><div class="evf-screen"><img src="'+esc(m.evf)+'" alt="" decoding="async" loading="lazy" style="'+posStyle((C.media.pos||{}).evf)+'"><div class="hud"><div class="grid"></div><div class="top"><div class="g"><span>AF-C</span><span>[ Eye ]</span><span>RAW</span><span>FX</span></div><div class="g"><span class="cnt">[1248]</span><i class="bat"></i></div></div><div class="af"></div>'
   +'<div class="bot"><div class="g"><span>M</span><span>1/250</span><span>F2.8</span><span class="y">ISO 1600</span><span>70mm</span></div><div class="scale"><span>-</span><i></i><i></i><i></i><i class="z"></i><i></i><i></i><i></i><span>+</span></div></div></div><div class="shutter"></div></div></div>'
   +'<div class="cam-ui"><button class="snd" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.2h3.8L12 5.4v13.2l-4.7-3.8H3.5z"/><path class="w" d="M15.4 9a4.2 4.2 0 0 1 0 6M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/><path class="m" d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8"/></svg><span class="snd-l">'+esc(k.sound)+'</span></button>'
   +'<a class="cam-skip" href="#cam-land">'+esc(k.skip)+ICON.down+'</a></div>'
   +'</div><img class="fly" alt="" aria-hidden="true"></section>';}
function mfHTML(t,m,camOn){var mf=t.manifesto;var img=camOn?m.evf:m.manifesto;var pos=(C.media.pos||{})[camOn?'evf':'manifesto'];
  return '<section class="mf" id="cam-land" aria-label="'+esc(mf.line1+' '+mf.line2)+'"><div class="wrap"><div class="rv"><span class="label">'+esc(mf.kicker)+'</span><p class="big"><span class="o">'+esc(mf.line1)+'</span><span class="f">'+esc(mf.line2)+'</span></p><p class="sub">'+esc(mf.sub)+'</p><p class="side">'+esc(mf.side)+'</p></div>'
   +'<div class="mf-img'+(camOn?' cam-target':' rv')+'"><svg class="mf-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 20 C 30 -5, 70 10, 96 4 S 110 60, 90 98"/></svg><div class="mf-shot">'+pic(img,{alt:camOn?(L==='he'?'כלה מול המראה, צולם במצלמת Nikon Z8':'Bride at the mirror, shot on a Nikon Z8'):'',sizes:'(max-width:900px) 92vw, 560px',pos:pos})+'</div></div></div></section>';}
function packages(){return (C.packages||[]).filter(function(p){var x=loc(p);return p&&p.published&&(x.name||'').trim()&&((x.items||[]).length||x.duration||x.photographers||x.video||x.album||x.extras||x.tagline);});}
function pkgHTML(t){var ps=packages();if(!ps.length||!show('packages'))return '';var pk=t.packages;
  return '<section class="pkgs" id="packages" aria-labelledby="pk-h"><div class="wrap">'+sectionHead(pk.kicker,pk.title,pk.text,'pk-h')+'<div class="pk-grid n'+ps.length+'">'
   +ps.map(function(p){var x=loc(p);var rows=[[pk.duration,x.duration],[pk.photographers,x.photographers],[pk.video,x.video],[pk.album,x.album],[pk.extras,x.extras]].filter(function(r){return r[1];});
     return '<article class="pk rv'+(p.featured?' feat':'')+'">'+(p.featured?'<span class="pk-badge">'+esc(pk.featured)+'</span>':'')+'<h3>'+esc(x.name)+'</h3>'+(x.tagline?'<p class="pk-tag">'+esc(x.tagline)+'</p>':'')
      +(p.showPrice&&String(p.price||'').trim()?'<p class="pk-price"><small>'+esc(pk.from)+'</small>'+esc(p.price)+'</p>':'')
      +'<ul>'+(x.items||[]).map(function(i){return '<li>'+esc(i)+'</li>';}).join('')+rows.map(function(r){return '<li><b>'+esc(r[0])+'</b> '+esc(r[1])+'</li>';}).join('')+'</ul>'
      +'<a class="btn '+(p.featured?'solid':'dark')+'" href="#booking" data-pkg="'+esc(x.name)+'">'+esc(pk.cta)+'</a></article>';}).join('')
   +'</div></div></section>';}
function processHTML(t,m,waMsg){var pr=t.process;
  return '<section class="process" id="process" aria-labelledby="pr-h"><div class="wrap">'+sectionHead(pr.kicker,pr.title,'','pr-h')+'<ol class="steps">'
   +(C.process||[]).map(function(s,i){var x=loc(s);var media=(s.chat&&i===0)?'<div class="phone" aria-hidden="true"><div class="phone-in"><div class="phone-top"><i style="background-image:url('+esc(m.icon)+')"></i><div><b>'+esc(pr.chatName)+'</b><small>'+esc(pr.chatStatus)+'</small></div></div><div class="msgs">'+(pr.chat||[]).map(function(q){return '<div class="msg'+(q.me?' me':'')+'">'+esc(q.t)+'</div>';}).join('')+'</div></div></div>':pic(s.img,{alt:x.title||'',sizes:'(max-width:900px) 92vw, 540px',pos:s.pos});
     return '<li class="step"><div class="step-media rv">'+media+'</div><div class="step-card rv"><span class="label">'+(L==='he'?'שלב ':'Step ')+(i+1)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></div></li>';}).join('')
   +'</ol><div class="pr-cta rv"><a class="btn dark" href="'+wa(waMsg)+'" target="_blank" rel="noopener">'+ICON.wa+esc(t.nav.cta)+'</a></div></div></section>';}
function faqs(){return (C.faq||[]).filter(function(f){var x=loc(f);return f&&!f.hidden&&x.q&&x.a;});}
function faqHTML(t){var fs=faqs();if(!fs.length||!show('faq'))return '';var fq=t.faq;
  return '<section class="faq" id="faq" aria-labelledby="fq-h"><div class="wrap narrow">'+sectionHead(fq.kicker,fq.title,'','fq-h')+'<div class="acc">'
   +fs.map(function(f,i){var x=loc(f);return '<div class="acc-i rv"><h3><button type="button" class="acc-b" aria-expanded="false" aria-controls="fq-'+i+'" id="fqb-'+i+'"><span>'+esc(x.q)+'</span><i aria-hidden="true"></i></button></h3><div class="acc-p" id="fq-'+i+'" role="region" aria-labelledby="fqb-'+i+'" hidden><div>'+x.a.split(/\n+/).map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</div></div></div>';}).join('')
   +'</div><p class="faq-more rv"><a href="'+wa(fq.waMsg)+'" target="_blank" rel="noopener">'+ICON.wa+esc(fq.more)+'</a></p></div></section>';}
function footerHTML(t,c,m){var f=t.footer;var nav=navItems(t);
  var pages=(C.pages||[]).filter(function(p){return p&&p.slug&&p.footer!==false&&!p.hidden;});
  return '<footer class="ftr"><div class="wrap"><div class="ftr-top"><div class="ftr-brand"><img src="'+esc(m.logoLight)+'" alt="Studio Image Photography" width="1200" height="332" loading="lazy" decoding="async"><p>'+esc(f.tag)+'</p>'
   +'<div class="soc"><a href="'+esc(c.instagram)+'" target="_blank" rel="noopener" aria-label="Instagram">'+ICON.ig+'</a><a href="'+esc(c.facebook)+'" target="_blank" rel="noopener" aria-label="Facebook">'+ICON.fb+'</a><a href="'+esc(c.tiktok)+'" target="_blank" rel="noopener" aria-label="TikTok">'+ICON.tt+'</a><a href="'+esc(c.x)+'" target="_blank" rel="noopener" aria-label="X">'+ICON.x+'</a><a href="'+esc(reviewsUrl())+'" target="_blank" rel="noopener" aria-label="Google">'+ICON.g+'</a></div></div>'
   +'<nav class="ftr-col" aria-label="'+esc(f.nav)+'"><h2>'+esc(f.nav)+'</h2><ul>'+nav.map(function(n){return '<li><a href="#'+n[0]+'">'+esc(n[1])+'</a></li>';}).join('')+'</ul></nav>'
   +(pages.length?'<nav class="ftr-col" aria-label="'+esc(f.services)+'"><h2>'+esc(f.services)+'</h2><ul>'+pages.map(function(p){var x=loc(p);return '<li><a href="'+esc(p.slug)+'/">'+esc(x.nav||x.h1||p.slug)+'</a></li>';}).join('')+'</ul></nav>':'')
   +'<div class="ftr-col"><h2>'+esc(f.contact)+'</h2><ul><li><a href="tel:'+esc(c.phoneIntl)+'" dir="ltr">'+esc(c.phone)+'</a></li><li><a href="'+wa(t.nav.cta)+'" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a></li><li>'+esc(t.contact.area)+'</li><li>'+esc(t.contact.hours)+'</li></ul></div></div>'
   +'<div class="ftr-bot"><span>© '+new Date().getFullYear()+' Studio Image Photography · '+esc(f.rights)+'</span><span class="ftr-legal"><a href="accessibility/">'+esc(f.accessibility)+'</a><a href="privacy/">'+esc(f.privacy)+'</a></span><button type="button" class="adm-btn" data-admin-login>'+(window.SIP_LOCK||'')+'<span>'+esc(f.admin)+'</span></button></div></div></footer>';}
function navItems(t){var n=t.nav,a=[];
  if(show('portfolio')&&pfItems().length)a.push(['portfolio',n.portfolio]);
  if(show('services'))a.push(['services',n.services]);
  if(show('video')&&videos().length)a.push(['films',n.films]);
  if(show('stories')&&stories().length)a.push(['stories',n.stories]);
  if(show('testimonials'))a.push(['testimonials',n.reviews]);
  if(show('about'))a.push(['about',n.about]);
  if(show('faq')&&faqs().length)a.push(['faq',n.faq]);
  if(showBooking())a.push(['booking',n.booking||bkT().kicker]);
  return a;}
function render(){
  var t=T(), c=C.contact, m=C.media;
  document.documentElement.lang=L; document.documentElement.dir=L==='he'?'rtl':'ltr';
  document.documentElement.classList.toggle('sip-preview',PREVIEW);
  document.title=t.meta.title;
  var md=document.querySelector('meta[name=description]'); if(md)md.content=t.meta.description;
  var cl=document.querySelector('link[rel=canonical]');if(cl){var base=cl.getAttribute('data-base')||cl.href;cl.setAttribute('data-base',base);cl.href=L==='en'?base+'?lang=en':base;}
  applyTheme();
  var waMsg=L==='he'?'היי זיו, הגעתי מהאתר ואשמח לקבל הצעת מחיר':'Hi Ziv, I found you on the website and would love to get a quote';
  var camOn=show('camera');
  var h='';
  if(PREVIEW){var he=L!=='en';
    h+='<div class="preview-bar" role="region" aria-label="'+(he?'מצב תצוגה מקדימה':'Preview Mode')+'"><span class="pb-t"><i aria-hidden="true">👁</i><b>'+(he?'מצב תצוגה מקדימה':'Preview Mode')+'</b><small>'+(he?'השינויים עדיין לא פורסמו':'changes not published yet')+'</small></span>'
     +'<span class="pb-a"><a class="pb-back" href="admin.html">'+(he?'← חזרה לעריכה':'← Back to Editing')+'</a><a class="pb-exit" href="./">'+(he?'יציאה מתצוגה מקדימה':'Exit Preview')+'</a></span></div>';}
  h+='<a class="skip" href="#main">'+esc(t.a11y.skip)+'</a>';
  h+='<header class="hdr" id="hdr"><div class="wrap"><a class="logo" href="#top" aria-label="Studio Image Photography – '+esc(t.a11y.top)+'"><img src="'+esc(m.logoLight)+'" alt="Studio Image Photography" width="1200" height="332"></a>'
   +'<nav id="nav" aria-label="'+(L==='he'?'ניווט ראשי':'Main navigation')+'"><ul>'+navItems(t).map(function(n){return '<li><a href="#'+n[0]+'">'+esc(n[1])+'</a></li>';}).join('')+'</ul></nav>'
   +'<div class="lang" role="group" aria-label="'+esc(t.a11y.lang)+'"><button type="button" data-lang="he" lang="he" aria-pressed="'+(L==='he')+'" class="'+(L==='he'?'on':'')+'">HE</button><span aria-hidden="true">|</span><button type="button" data-lang="en" lang="en" aria-pressed="'+(L==='en')+'" class="'+(L==='en'?'on':'')+'">EN</button></div>'
   +'<a class="btn hdr-cta" href="'+wa(waMsg)+'" target="_blank" rel="noopener">'+ICON.wa+esc(t.nav.cta)+'</a>'
   +'<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="'+esc(t.nav.menu)+'"><i></i><i></i><i></i></button></div></header>';
  h+='<main id="main" tabindex="-1">';
  h+=heroHTML(t,c,m);
  if(show('portfolio'))h+=pfHTML(t);
  if(show('services'))h+=servicesHTML(t);
  h+=videoHTML(t);
  h+=storiesHTML(t);
  if(show('testimonials'))h+=tstHTML(t);
  if(show('about'))h+=aboutHTML(t,m);
  if(camOn)h+=camHTML(t,m);
  if(camOn||show('manifesto'))h+=mfHTML(t,m,camOn);
  h+=pkgHTML(t);
  if(show('process'))h+=processHTML(t,m,waMsg);
  h+=faqHTML(t);
  if(showBooking())h+=bookingHTML();
  h+='</main>';
  h+=footerHTML(t,c,m);
  h+='<a class="wa-float" href="'+wa(waMsg)+'" target="_blank" rel="noopener" aria-label="'+esc(t.waFloat)+'">'+ICON.wa+'</a>';
  h+='<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="'+esc(t.lb.dialog)+'" hidden><div class="lb-stage"><img alt="" draggable="false"></div><button type="button" class="lb-x" aria-label="'+esc(t.lb.close)+'">×</button><button type="button" class="lb-p" aria-label="'+esc(t.lb.prev)+'">'+ICON.arr+'</button><button type="button" class="lb-n" aria-label="'+esc(t.lb.next)+'">'+ICON.arr+'</button><div class="lb-c" aria-live="polite"></div></div>';
  h+='<div class="stm" id="stm" role="dialog" aria-modal="true" hidden></div>';
  if(window.CamScene) window.CamScene.destroy();
  document.getElementById('app').innerHTML=h;
  if(PREVIEW){var pb=document.querySelector('.preview-bar');if(pb){var fit=function(){document.documentElement.style.setProperty('--pbb',Math.ceil(pb.getBoundingClientRect().bottom)+'px');};fit();if(window.__sipPB)window.removeEventListener('resize',window.__sipPB);window.__sipPB=fit;window.addEventListener('resize',fit);if(window.ResizeObserver){if(window.__sipPBO)window.__sipPBO.disconnect();window.__sipPBO=new ResizeObserver(fit);window.__sipPBO.observe(pb);}}}
  init();
  ld();
}

/* ---------- interactions ---------- */
var LISTENERS=[];function on(t,ev,fn,o){t.addEventListener(ev,fn,o);LISTENERS.push([t,ev,fn,o]);}
function offAll(){LISTENERS.forEach(function(l){l[0].removeEventListener(l[1],l[2],l[3]);});LISTENERS=[];}
var LB=null;
function init(){
  offAll();
  var t=T();
  var hdr=document.getElementById('hdr');
  var onS=function(){hdr.classList.toggle('solid',scrollY>40);};onS();on(window,'scroll',onS,{passive:true});
  document.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){if(b.dataset.lang===L)return;var y=scrollY;var bkf=document.getElementById('bk');if(bkf)bkRead(bkf);L=b.dataset.lang;try{localStorage.setItem(KEY_LANG,L);}catch(e){}
    var u=new URL(location.href);if(L==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');try{history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(e){}
    render();scrollTo(0,y);var nb=document.querySelector('[data-lang="'+L+'"]');if(nb)nb.focus({preventScroll:true});};});
  // accessible mobile menu
  var nav=document.getElementById('nav'),bg=document.getElementById('burger');
  var setMenu=function(open){nav.classList.toggle('open',open);bg.setAttribute('aria-expanded',open);bg.setAttribute('aria-label',open?t.nav.close:t.nav.menu);document.documentElement.classList.toggle('menu-open',open);if(open){var a=nav.querySelector('a');if(a)a.focus();}};
  bg.onclick=function(){setMenu(!nav.classList.contains('open'));};
  nav.querySelectorAll('a').forEach(function(a){a.onclick=function(){if(nav.classList.contains('open'))setMenu(false);};});
  on(document,'keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);bg.focus();}});
  // reveal
  if('IntersectionObserver' in window&&!REDUCED){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});}else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});
  // chat bubbles
  var msgs=document.querySelectorAll('.msg');
  if(msgs.length&&'IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){msgs.forEach(function(m,i){setTimeout(function(){m.classList.add('on');},REDUCED?0:400+i*900);});io2.disconnect();}},{threshold:.4});io2.observe(msgs[0].closest('.phone'));}
  // manifesto line
  var path=document.querySelector('.mf-line path');
  if(path&&!REDUCED){path.style.strokeDasharray=1;path.style.strokeDashoffset=1;var mfS=function(){var r=path.closest('.mf').getBoundingClientRect();var u=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height*.4)));path.style.strokeDashoffset=1-u;};on(window,'scroll',mfS,{passive:true});mfS();}
  LB=lightbox();
  initPortfolio();
  initVideos();
  initStories();
  initTestimonials();
  initFaq();
  // packages -> booking
  document.querySelectorAll('[data-pkg]').forEach(function(a){a.onclick=function(){BKS.pkg=a.dataset.pkg;if(!BKS.j)BKS.j='private';track('package_select',{package:a.dataset.pkg});rerenderBooking();};});
  document.querySelectorAll('[data-svc]').forEach(function(a){a.addEventListener('click',function(){track('service_select',{service:a.dataset.svc,place:'services'});});});
  initBooking();
  // floating WhatsApp: hidden over the hero and the booking form
  var wf=document.querySelector('.wa-float'),bk=document.getElementById('booking'),hero=document.querySelector('.hero');
  var wfS=function(){var hb=hero?hero.getBoundingClientRect().bottom:0;var inBk=false;if(bk){var r=bk.getBoundingClientRect();inBk=r.top<innerHeight*.6&&r.bottom>innerHeight*.3;}wf.classList.toggle('on',hb<innerHeight*.35&&!inBk);};
  on(window,'scroll',wfS,{passive:true});wfS();
  // scroll depth (analytics only; no personal data)
  on(window,'hashchange',function(){routeHash(location.hash,false);});
  if(window.CamScene&&document.getElementById('cam')) window.CamScene.init(document.getElementById('cam'),{evf:C.media.evf,evfPos:(C.media.pos||{}).evf,target:'#cam-land .mf-shot'});
}
function routeHash(h,first){
  var m=/^#portfolio\/([\w-]+)$/.exec(h||'');if(m){var b=document.querySelector('.filters [data-f="'+m[1]+'"]');if(b){b.click();var s=document.getElementById('portfolio');if(s)s.scrollIntoView();}return;}
  m=/^#story-([\w-]+)$/.exec(h||'');if(m){var ss=stories();for(var i=0;i<ss.length;i++)if(String(ss[i].id||i)===m[1]){openStory(i,null);return;}}
  if(first&&h&&h.length>1){var el=document.getElementById(h.slice(1));if(el)el.scrollIntoView();}
}
/* ---- portfolio: masonry by aspect ratio (no layout shift), filter, load more ---- */
function cols(){var w=innerWidth;return w<360?1:w<1000?2:3;}
function initPortfolio(){
  var pf=document.getElementById('pf');if(!pf)return;
  var items=pfItems(),more=document.getElementById('pf-more'),nc=0;
  var layout=function(anim){
    if(LB)LB.close(true);
    var list=items.map(function(p,i){return {p:p,i:i};}).filter(function(o){return pfFilter==='all'||catKey(o.p.cat)===pfFilter;});
    var vis=list.slice(0,pfShown);nc=cols();
    var colsH=[],colsHTML=[];for(var c=0;c<nc;c++){colsH.push(0);colsHTML.push('');}
    vis.forEach(function(o){var k=colsH.indexOf(Math.min.apply(null,colsH));colsHTML[k]+=pfCard(o.p,o.i);colsH[k]+=1/ratio(o.p.img)+.12;});
    pf.className='pf c'+nc+(anim?' swap':'');
    pf.innerHTML=colsHTML.map(function(h){return '<div class="pf-col">'+h+'</div>';}).join('');
    more.hidden=list.length<=pfShown;
    pf.querySelectorAll('.pf-it').forEach(function(a){a.onclick=function(e){e.preventDefault();var seq=[].slice.call(pf.querySelectorAll('.pf-it')).sort(function(x,y){return x.dataset.i-y.dataset.i;});
      var arr=seq.map(function(el){var p=items[+el.dataset.i];var x=loc(p);return {src:bigSrc(p.img),full:p.img,cap:[x.title,x.place||catLabel(p.cat)].filter(Boolean).join(' · '),alt:x.alt||x.title||''};});
      track('gallery_open',{category:pfFilter});LB.open(arr,seq.indexOf(a),a);};});
    if(anim)requestAnimationFrame(function(){pf.classList.remove('swap');});
  };
  layout(false);
  document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){if(pfFilter===b.dataset.f)return;
    document.querySelectorAll('.filters button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});
    pfFilter=b.dataset.f;pfShown=PF_STEP;layout(!REDUCED);track('portfolio_filter',{category:pfFilter});try{history.replaceState(null,'',location.pathname+location.search+(pfFilter==='all'?'#portfolio':'#portfolio/'+pfFilter));}catch(e){}};});
  more.onclick=function(){var first=pf.querySelectorAll('.pf-it').length;pfShown+=PF_STEP;layout(false);var all=[].slice.call(pf.querySelectorAll('.pf-it')).sort(function(x,y){return x.dataset.i-y.dataset.i;});var n=all[first];if(n)n.focus({preventScroll:true});};
  var rt;on(window,'resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(cols()!==nc)layout(false);},150);});
}
/* ---- accessible lightbox: focus trap, ESC, arrows, swipe, pinch/double-tap zoom, counter ---- */
function lightbox(){
  var lb=document.getElementById('lb'),stage=lb.querySelector('.lb-stage'),img=lb.querySelector('img'),cap=lb.querySelector('.lb-c'),t=T();
  var arr=[],cur=0,opener=null,z={s:1,x:0,y:0},pts={},sw=null,pinch=null,lastTap=0;
  var bgEls=function(){return [document.getElementById('main'),document.getElementById('hdr'),document.querySelector('.ftr'),document.querySelector('.wa-float')].filter(Boolean);};
  var apply=function(){img.style.transform='translate('+z.x+'px,'+z.y+'px) scale('+z.s+')';lb.classList.toggle('zoomed',z.s>1.01);};
  var reset=function(){z={s:1,x:0,y:0};apply();};
  var showI=function(i){cur=(i+arr.length)%arr.length;var o=arr[cur];reset();img.classList.add('ld');img.onload=function(){img.classList.remove('ld');};img.onerror=function(){if(img.src.indexOf(o.full)<0)img.src=o.full;};img.src=o.src;img.alt=o.alt||o.cap||'';
    cap.textContent=(arr.length>1?(cur+1)+' '+t.lb.of+' '+arr.length+(o.cap?'  ·  ':''):'')+(o.cap||'');
    lb.querySelector('.lb-p').hidden=lb.querySelector('.lb-n').hidden=arr.length<2;
    [cur+1,cur-1].forEach(function(k){var n=arr[(k+arr.length)%arr.length];if(n){var pre=new Image();pre.src=n.src;}});};
  var focusables=function(){return [].slice.call(lb.querySelectorAll('button:not([hidden])'));};
  var key=function(e){if(lb.hidden)return;var rtl=document.documentElement.dir==='rtl';
    if(e.key==='Escape'){e.preventDefault();close();}
    else if(e.key==='ArrowRight'){e.preventDefault();showI(cur+(rtl?-1:1));}
    else if(e.key==='ArrowLeft'){e.preventDefault();showI(cur+(rtl?1:-1));}
    else if(e.key==='Tab'){var f=focusables();if(!f.length)return;var i=f.indexOf(document.activeElement);if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&(i===f.length-1||i<0)){e.preventDefault();f[0].focus();}}};
  var open=function(a,i,from){arr=a;opener=from||document.activeElement;lb.hidden=false;document.documentElement.classList.add('lb-open');bgEls().forEach(function(el){el.setAttribute('inert','');el.setAttribute('aria-hidden','true');});
    showI(i);requestAnimationFrame(function(){lb.classList.add('on');lb.querySelector('.lb-x').focus();});document.addEventListener('keydown',key,true);};
  var close=function(silent){if(lb.hidden)return;lb.classList.remove('on');lb.hidden=true;document.documentElement.classList.remove('lb-open');reset();
    if(!document.getElementById('stm')||document.getElementById('stm').hidden)bgEls().forEach(function(el){el.removeAttribute('inert');el.removeAttribute('aria-hidden');});
    document.removeEventListener('keydown',key,true);img.removeAttribute('src');if(!silent&&opener&&opener.focus)try{opener.focus({preventScroll:true});}catch(e){}};
  lb.querySelector('.lb-x').onclick=function(){close();};
  lb.querySelector('.lb-p').onclick=function(){showI(cur-1);};lb.querySelector('.lb-n').onclick=function(){showI(cur+1);};
  stage.addEventListener('click',function(e){if(e.target===stage&&z.s<=1.01)close();});
  // pointer gestures
  stage.addEventListener('pointerdown',function(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};try{stage.setPointerCapture(e.pointerId);}catch(_){}
    var ids=Object.keys(pts);
    if(ids.length===2){var a=pts[ids[0]],b=pts[ids[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:z.s};sw=null;}
    else if(ids.length===1){sw={x:e.clientX,y:e.clientY,zx:z.x,zy:z.y,t:Date.now()};
      var now=Date.now();if(now-lastTap<300&&e.pointerType!=='mouse'){z.s>1.01?reset():(z.s=2.2,apply());lastTap=0;}else lastTap=now;}});
  stage.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;pts[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(pts);
    if(pinch&&ids.length===2){var a=pts[ids[0]],b=pts[ids[1]];z.s=Math.min(4,Math.max(1,pinch.s*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d));if(z.s<=1.01){z.x=z.y=0;}apply();}
    else if(sw&&z.s>1.01){z.x=sw.zx+(e.clientX-sw.x);z.y=sw.zy+(e.clientY-sw.y);apply();}});
  var up=function(e){var p=pts[e.pointerId];delete pts[e.pointerId];if(Object.keys(pts).length<2)pinch=null;
    if(sw&&p&&z.s<=1.01){var dx=p.x-sw.x,dy=p.y-sw.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){var rtl=document.documentElement.dir==='rtl';showI(cur+((dx<0)!==rtl?1:-1));}else if(dy>110&&Math.abs(dy)>Math.abs(dx)*1.5)close();}
    if(!Object.keys(pts).length)sw=null;};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  img.addEventListener('dblclick',function(){z.s>1.01?reset():(z.s=2.2,apply());});
  stage.addEventListener('wheel',function(e){if(!e.ctrlKey&&z.s<=1.01)return;e.preventDefault();z.s=Math.min(4,Math.max(1,z.s*(e.deltaY<0?1.12:.89)));if(z.s<=1.01)z.x=z.y=0;apply();},{passive:false});
  return {open:open,close:close};
}
/* ---- videos: lazy embeds, muted previews only in view, pause when leaving the viewport ---- */
function initVideos(){
  var figs=document.querySelectorAll('.vid');if(!figs.length)return;var vs=videos();
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){var f=e.target;var pv=f.querySelector('video.vid-prev');var live=f.querySelector('video.vid-live');var ifr=f.querySelector('iframe');
    if(e.isIntersecting){if(pv&&!REDUCED){if(!pv.src)pv.src=pv.dataset.src;var pr=pv.play();if(pr&&pr.catch)pr.catch(function(){});}}
    else{if(pv)pv.pause();if(live)live.pause();if(ifr){try{ifr.contentWindow.postMessage(ifr.dataset.t==='yt'?'{"event":"command","func":"pauseVideo","args":""}':'{"method":"pause"}','*');}catch(_){}}}});},{threshold:.25}):null;
  figs.forEach(function(f){var v=vs[+f.dataset.i],id=vidId(v),box=f.querySelector('.vid-box');if(io)io.observe(f);
    f.querySelector('.vid-play').onclick=function(){var x=loc(v);track('video_play',{provider:id.t});
      if(id.t==='mp4'){box.innerHTML='<video class="vid-live" controls playsinline autoplay preload="metadata"'+(v.poster?' poster="'+esc(v.poster)+'"':'')+'><source src="'+esc(id.id)+'"></video>';var vl=box.querySelector('video');vl.focus();}
      else{var src=id.t==='yt'?'https://www.youtube-nocookie.com/embed/'+id.id+'?autoplay=1&rel=0&playsinline=1&enablejsapi=1':'https://player.vimeo.com/video/'+id.id+'?autoplay=1&dnt=1';
        box.innerHTML='<iframe src="'+src+'" data-t="'+id.t+'" title="'+esc(x.title||'Video')+'" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen loading="lazy"></iframe>';box.querySelector('iframe').focus();}};});
}
/* ---- wedding stories modal ---- */
var stOpener=null;
function openStory(i,from){var ss=stories(),s=ss[i];if(!s)return;var x=loc(s),st=T().stories,m=document.getElementById('stm');stOpener=from||document.activeElement;
  var gal=s.gallery.filter(Boolean);var film=s.video?vidId({url:s.video}):null;
  m.setAttribute('aria-label',x.names||st.title);
  m.innerHTML='<div class="stm-in"><button type="button" class="stm-x" aria-label="'+esc(st.close)+'">×</button><header class="stm-h"><div class="stm-cover">'+pic(s.cover,{alt:x.names||'',sizes:'100vw',eager:true,pos:s.pos})+'</div><div class="stm-t"><span class="label">'+esc([x.location,s.date].filter(Boolean).join(' · '))+'</span><h2>'+esc(x.names||'')+'</h2>'+(x.text?'<p>'+nl2br(x.text)+'</p>':'')+'</div></header>'
   +(film?'<div class="stm-film"><h3>'+esc(st.film)+'</h3><div class="vid-box" style="aspect-ratio:16/9">'+(film.t==='mp4'?'<video controls playsinline preload="none" src="'+esc(film.id)+'"></video>':'<iframe loading="lazy" src="'+(film.t==='yt'?'https://www.youtube-nocookie.com/embed/'+film.id+'?rel=0':'https://player.vimeo.com/video/'+film.id+'?dnt=1')+'" title="'+esc(st.film)+'" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>')+'</div></div>':'')
   +'<div class="stm-gal">'+gal.map(function(g,k){return '<a href="'+esc(bigSrc(g))+'" data-k="'+k+'" style="aspect-ratio:'+ratio(g).toFixed(4)+'">'+pic(g,{alt:(x.names||'')+' – '+(k+1),sizes:'(max-width:700px) 50vw, 33vw'})+'</a>';}).join('')+'</div>'
   +'<div class="stm-cta"><a class="btn solid" href="'+wa(st.waMsg+(x.names||''))+'" target="_blank" rel="noopener">'+ICON.wa+esc(st.cta)+'</a></div></div>';
  m.hidden=false;document.documentElement.classList.add('lb-open');
  [document.getElementById('main'),document.getElementById('hdr'),document.querySelector('.ftr'),document.querySelector('.wa-float')].forEach(function(el){if(el){el.setAttribute('inert','');el.setAttribute('aria-hidden','true');}});
  var close=function(){m.hidden=true;m.innerHTML='';document.documentElement.classList.remove('lb-open');[document.getElementById('main'),document.getElementById('hdr'),document.querySelector('.ftr'),document.querySelector('.wa-float')].forEach(function(el){if(el){el.removeAttribute('inert');el.removeAttribute('aria-hidden');}});
    document.removeEventListener('keydown',k,true);if(/^#story-/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search+'#stories');}catch(_){}if(stOpener&&stOpener.focus)try{stOpener.focus({preventScroll:true});}catch(_){}};
  var k=function(e){if(!document.getElementById('lb').hidden)return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){var f=[].slice.call(m.querySelectorAll('a,button,iframe,video'));if(!f.length)return;var j=f.indexOf(document.activeElement);if(e.shiftKey&&j<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&j===f.length-1){e.preventDefault();f[0].focus();}}};
  document.addEventListener('keydown',k,true);
  m.querySelector('.stm-x').onclick=close;m.querySelector('.stm-x').focus();m.scrollTop=0;
  m.querySelectorAll('.stm-gal a').forEach(function(a){a.onclick=function(e){e.preventDefault();LB.open(gal.map(function(g,n){return {src:bigSrc(g),full:g,cap:(x.names||''),alt:(x.names||'')+' – '+(n+1)};}),+a.dataset.k,a);track('gallery_open',{category:'story'});};});
}
function initStories(){document.querySelectorAll('.st-card').forEach(function(a){a.onclick=function(e){e.preventDefault();try{history.replaceState(null,'',a.getAttribute('href'));}catch(_){}openStory(+a.dataset.story,a);};});}
/* ---- reviews carousel: native swipe (scroll-snap), auto-rotate, pause on hover/focus ---- */
function initTestimonials(){
  var tr=document.getElementById('tst-track');if(!tr)return;var cards=[].slice.call(tr.children),dots=[].slice.call(document.querySelectorAll('.tst .dots button'));
  var ts=T().testimonials,pp=document.querySelector('.tst-pp');var rtl=function(){return document.documentElement.dir==='rtl';};
  var idx=function(){var r=tr.getBoundingClientRect(),best=0,bd=1e9;cards.forEach(function(c,i){var cr=c.getBoundingClientRect();var d=Math.abs((rtl()?r.right-cr.right:cr.left-r.left));if(d<bd){bd=d;best=i;}});return best;};
  var go=function(i){i=(i+cards.length)%cards.length;var c=cards[i];var r=tr.getBoundingClientRect(),cr=c.getBoundingClientRect();var delta=rtl()?(cr.right-r.right):(cr.left-r.left);tr.scrollBy({left:delta,behavior:REDUCED?'auto':'smooth'});};
  var sync=function(){var i=idx();dots.forEach(function(d,j){d.classList.toggle('on',j===i);if(j===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});};
  var st;tr.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(sync,80);},{passive:true});
  dots.forEach(function(d){d.onclick=function(){go(+d.dataset.i);hold=true;};});
  document.querySelector('.tst-nav.prev').onclick=function(){go(idx()-1);hold=true;};document.querySelector('.tst-nav.next').onclick=function(){go(idx()+1);hold=true;};
  var hover=false,focus=false,hold=false,user=REDUCED;var car=tr.closest('.tst-car');
  car.addEventListener('mouseenter',function(){hover=true;});car.addEventListener('mouseleave',function(){hover=false;});
  car.addEventListener('focusin',function(){focus=true;});car.addEventListener('focusout',function(){focus=false;});
  tr.addEventListener('pointerdown',function(){hold=true;},{passive:true});
  var setPP=function(){pp.setAttribute('aria-pressed',user);pp.setAttribute('aria-label',user?ts.play:ts.pause);pp.classList.toggle('paused',user);};setPP();
  pp.onclick=function(){user=!user;setPP();};
  clearInterval(window.__sipT);window.__sipT=setInterval(function(){if(hover||focus||user||document.hidden)return;if(hold){hold=false;return;}var r=tr.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;go(idx()+1);},6500);
}
/* ---- FAQ accordion ---- */
function initFaq(){document.querySelectorAll('.acc-b').forEach(function(b){b.onclick=function(){var p=document.getElementById(b.getAttribute('aria-controls'));var open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!open);p.hidden=open;b.closest('.acc-i').classList.toggle('open',!open);};});}
/* ---- structured data: ImageObject / VideoObject / FAQPage from published content ---- */
function abs(u){try{return new URL(u,location.href.split('#')[0].split('?')[0]).href;}catch(e){return u;}}
function ld(){var old=document.getElementById('ld-dyn');if(old)old.remove();var g=[];
  pfItems().filter(function(p){return !p.temp;}).slice(0,30).forEach(function(p){var x=loc(p);g.push({'@type':'ImageObject',contentUrl:abs(p.img),name:x.title||catLabel(p.cat),caption:[x.title,x.place].filter(Boolean).join(' · '),creator:{'@type':'Person',name:'Ziv Taviv'},creditText:'Studio Image Photography',copyrightNotice:'© Studio Image Photography'});});
  videos().forEach(function(v){var x=loc(v),id=vidId(v);if(!v.date)return;g.push({'@type':'VideoObject',name:x.title||'Studio Image Photography',description:x.desc||x.title||'',thumbnailUrl:abs(v.poster||(id.t==='yt'?'https://i.ytimg.com/vi/'+id.id+'/hqdefault.jpg':'')),uploadDate:v.date,contentUrl:id.t==='mp4'?abs(id.id):undefined,embedUrl:id.t==='yt'?'https://www.youtube.com/embed/'+id.id:id.t==='vm'?'https://player.vimeo.com/video/'+id.id:undefined});});
  var fq=faqs();if(fq.length&&show('faq'))g.push({'@type':'FAQPage',mainEntity:fq.map(function(f){var x=loc(f);return {'@type':'Question',name:x.q,acceptedAnswer:{'@type':'Answer',text:x.a}};})});
  if(!g.length)return;var s=document.createElement('script');s.type='application/ld+json';s.id='ld-dyn';s.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g});document.head.appendChild(s);}
window.SIP={reload:load,defaults:{DEF:DEF,BK_HE:BK_HE,BK_EN:BK_EN,BK_DEF:BK_DEF,CATS:CATS_DEF}};
if(document.getElementById('app'))load();
})();
