(function(){
'use strict';
var KEY_DRAFT='sip_draft_v1',KEY_GH='sip_gh_v1',KEY_BASE='sip_draft_base_v1',KEY_ARCHIVE='sip_draft_archive_v1';
var BKD={"slots": ["10:00", "11:00", "12:00", "14:00", "16:00", "18:00", "19:30", "20:30"], "types": [{"he": "חתונה", "en": "Wedding"}, {"he": "בר/בת מצווה", "en": "Bar / Bat Mitzvah"}, {"he": "צילום סושיאל ותדמית לעסקים", "en": "Business & Social Media"}, {"he": "ברית/בריתה", "en": "Brit / Naming"}, {"he": "אירוע עסקי", "en": "Corporate Event"}, {"he": "יום הולדת", "en": "Birthday"}, {"he": "שיעור / קורס צילום", "en": "Photography Lesson / Course"}, {"he": "אחר", "en": "Other"}], "he": {"kicker": "קביעת פגישה", "title": "ספרו לנו על האירוע שלכם", "text": "מלאו את הפרטים, והבקשה תישלח אלינו ישירות בוואטסאפ. נחזור אליכם בהקדם עם זמינות והצעה מותאמת אישית. בלי התחייבות.", "heroCta": "קביעת פגישה", "step1": "פרטים אישיים", "step2": "פרטי האירוע", "step3": "פגישת ייעוץ", "step3hint": "לא חובה – אפשר לבחור מועד נוח לשיחת היכרות", "name": "שם מלא", "namePh": "הכניסו את השם המלא", "phone": "טלפון", "phonePh": "050-000-0000", "email": "אימייל", "emailPh": "your@email.com", "optional": "לא חובה", "eventType": "סוג אירוע", "eventDate": "תאריך האירוע", "consultDate": "תאריך פגישת ייעוץ", "consultTime": "שעת פגישת ייעוץ", "timeHint": "בחרו שעה נוחה · לחיצה נוספת מבטלת", "location": "מיקום האירוע", "locationPh": "חיפה / קריות / אולם...", "guests": "מספר אורחים משוער", "guestsPh": "לדוגמה 250", "notes": "הערות נוספות", "notesPh": "ספרו לנו על האירוע שלכם...", "summary": "סיכום הבקשה", "summaryEmpty": "הפרטים שתבחרו יופיעו כאן", "sumEvent": "אירוע", "sumConsult": "פגישת ייעוץ", "send": "שלחו בקשה בוואטסאפ", "note": "בלחיצה ייפתח וואטסאפ עם הבקשה מסודרת – נשאר רק ללחוץ שליחה.", "doneTitle": "הבקשה שלכם מוכנה!", "doneText": "אם וואטסאפ לא נפתח אוטומטית, לחצו על \"פתיחה בוואטסאפ\". אפשר גם לשלוח את הבקשה במייל או להעתיק את הפרטים.", "openWa": "פתיחה בוואטסאפ", "mail": "שליחה במייל", "copy": "העתקת פרטי הבקשה", "copied": "✓ הפרטים הועתקו", "copyFail": "לא הצלחנו להעתיק – אפשר לסמן ולהעתיק ידנית", "fixErrors": "נא להשלים את השדות המסומנים", "errName": "נא להזין שם מלא", "errPhone": "נא להזין מספר טלפון", "errPhoneBad": "מספר הטלפון לא נראה תקין", "errEmail": "כתובת האימייל לא תקינה", "errType": "נא לבחור סוג אירוע", "errDate": "נא לבחור את תאריך האירוע", "errPast": "התאריך כבר עבר – נא לבחור תאריך עתידי", "msgHeader": "שלום זיו, אשמח לקבוע פגישת ייעוץ / צילום דרך האתר:", "mailSubject": "בקשת פגישה מהאתר"}, "en": {"kicker": "Book a Meeting", "title": "Tell us about your event", "text": "Fill in the details and your request will be sent straight to us on WhatsApp. We'll get back to you soon with availability and a tailored offer. No obligation.", "heroCta": "Book a Meeting", "step1": "Your details", "step2": "Event details", "step3": "Consultation", "step3hint": "Optional – pick a convenient time for a first conversation", "name": "Full Name", "namePh": "Enter your full name", "phone": "Phone", "phonePh": "050-000-0000", "email": "Email", "emailPh": "your@email.com", "optional": "optional", "eventType": "Event Type", "eventDate": "Event Date", "consultDate": "Consultation Date", "consultTime": "Consultation Time", "timeHint": "Choose a convenient time · tap again to clear", "location": "Event Location", "locationPh": "Haifa / Krayot / venue...", "guests": "Estimated Guests", "guestsPh": "e.g. 250", "notes": "Additional Notes", "notesPh": "Tell us about your event...", "summary": "Booking Summary", "summaryEmpty": "Your selections will appear here", "sumEvent": "Event", "sumConsult": "Consultation", "send": "Send Booking Request via WhatsApp", "note": "WhatsApp will open with your request neatly filled in – just press send.", "doneTitle": "Your request is ready!", "doneText": "If WhatsApp didn't open automatically, tap \"Open in WhatsApp\". You can also send the request by email or copy the details.", "openWa": "Open in WhatsApp", "mail": "Send by Email", "copy": "Copy Request Details", "copied": "✓ Details copied", "copyFail": "Couldn't copy – please select and copy manually", "fixErrors": "Please complete the highlighted fields", "errName": "Please enter your full name", "errPhone": "Please enter your phone number", "errPhoneBad": "This phone number doesn't look valid", "errEmail": "This email address isn't valid", "errType": "Please choose an event type", "errDate": "Please choose the event date", "errPast": "This date has passed – please choose a future date", "msgHeader": "Hello Ziv, I would like to book a consultation / photography meeting via the website:", "mailSubject": "Booking request from the website"}};
var data=null,orig=null,tab=localStorage.getItem('sip_admin_tab')||'design';
var gh=Object.assign({owner:'thebrand83-beep',repo:'studio-image-photography',branch:'main',token:''},JSON.parse(localStorage.getItem(KEY_GH)||'{}'));
var $=function(s,r){return (r||document).querySelector(s);};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function toast(m,ms){var t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(function(){t.style.display='none';},ms||3200);}
function get(p){return p.split('.').reduce(function(o,k){return o==null?o:o[k];},data);}
function set(p,v){var ks=p.split('.'),o=data;for(var i=0;i<ks.length-1;i++){if(o[ks[i]]==null)o[ks[i]]={};o=o[ks[i]];}o[ks[ks.length-1]]=v;save();}
var saveT;function saveNow(){clearTimeout(saveT);if(!data)return;try{if(orig&&JSON.stringify(data)===JSON.stringify(orig)){clearDraft();return;}localStorage.setItem(KEY_DRAFT,JSON.stringify(data));if(orig)localStorage.setItem(KEY_BASE,JSON.stringify(orig));}catch(e){toast('⚠️ הזיכרון של הדפדפן מלא – כדאי לפרסם עכשיו או להקטין תמונות',6000);}}
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,250);}
function clearDraft(){localStorage.removeItem(KEY_DRAFT);localStorage.removeItem(KEY_BASE);}
function imagePaths(o,out){out=out||[];if(typeof o==='string'){if(/^(assets\/|\.\/|\/)/.test(o)||/\.(jpe?g|png|webp|gif|avif|svg)$/i.test(o)){if(o.indexOf('data:')!==0&&out.indexOf(o)<0)out.push(o);}}else if(o&&typeof o==='object'){for(var k in o)imagePaths(o[k],out);}return out;}
function missingImages(o){var paths=imagePaths(o);return Promise.all(paths.map(function(pth){return new Promise(function(res){if(/^(https?:)?\/\//.test(pth)){res(null);return;}var im=new Image();im.onload=function(){res(null);};im.onerror=function(){res(pth);};im.src=pth;});})).then(function(r){return r.filter(Boolean);});}
function showNote(html,mode){var n=$('#draftNote');if(!n)return;n.innerHTML=html;n.hidden=false;n.dataset.mode=mode||'';wireNote();}
function noteRestored(){showNote('<span>📝 טיוטה שטרם פורסמה שוחזרה – השינויים שלכם נשמרו.</span><button class="sm" id="draftDiscard" type="button">ביטול הטיוטה (חזרה לגרסה שבאתר)</button><button class="sm x" id="draftHide" type="button" aria-label="סגירת ההודעה">×</button>','restored');}
function noteStale(why){showNote('<span>⚠️ נמצאה טיוטה ישנה שנשמרה בדפדפן לפני עדכון של האתר ('+esc(why)+'). כדי לא להחזיר בטעות תוכן ישן, מוצג כאן התוכן שמפורסם כרגע באתר. הטיוטה הישנה נשמרה בצד ולא נמחקה.</span><button class="sm" id="draftOldShow" type="button">הצגת הטיוטה הישנה</button><button class="sm dng" id="draftOldDelete" type="button">מחיקת הטיוטה הישנה</button><button class="sm x" id="draftHide" type="button" aria-label="סגירת ההודעה">×</button>','stale');}
function noteArchive(){var a=localStorage.getItem(KEY_ARCHIVE);if(!a)return;showNote('<span>📦 שמורה בצד טיוטה ישנה מהדפדפן הזה.</span><button class="sm" id="draftOldShow" type="button">הצגת הטיוטה הישנה</button><button class="sm dng" id="draftOldDelete" type="button">מחיקת הטיוטה הישנה</button><button class="sm x" id="draftHide" type="button" aria-label="סגירת ההודעה">×</button>','archive');}
function discardDraft(){if(!confirm('לבטל את כל השינויים שלא פורסמו ולחזור לגרסה שבאתר?'))return;clearDraft();data=JSON.parse(JSON.stringify(orig));hideNote();render();toast('הטיוטה בוטלה');noteArchive();}
function wireNote(){
  var h=$('#draftHide');if(h)h.onclick=hideNote;
  var d=$('#draftDiscard');if(d)d.onclick=discardDraft;
  var s=$('#draftOldShow');if(s)s.onclick=function(){var a=localStorage.getItem(KEY_ARCHIVE);if(!a)return;if(!confirm('להציג את הטיוטה הישנה? היא עלולה להכיל תמונות ותוכן שכבר הוחלפו באתר. שום דבר לא יפורסם עד שתלחצו "שמור ופרסם".'))return;try{data=JSON.parse(a);}catch(e){toast('הטיוטה הישנה פגומה');return;}localStorage.removeItem(KEY_ARCHIVE);localStorage.setItem(KEY_DRAFT,JSON.stringify(data));localStorage.setItem(KEY_BASE,JSON.stringify(orig));render();noteRestored();toast('הטיוטה הישנה נטענה לעריכה (לא פורסמה)');};
  var x=$('#draftOldDelete');if(x)x.onclick=function(){if(!confirm('למחוק את הטיוטה הישנה שנשמרה בצד?'))return;localStorage.removeItem(KEY_ARCHIVE);hideNote();toast('הטיוטה הישנה נמחקה');};
}
function load(){
  fetch('data/site-content.json?v='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){orig=j;
    var d=localStorage.getItem(KEY_DRAFT),draft=null;try{draft=d?JSON.parse(d):null;}catch(e){draft=null;}
    if(!draft||JSON.stringify(draft)===JSON.stringify(j)){if(d)clearDraft();data=JSON.parse(JSON.stringify(j));render();noteArchive();return;}
    var base=localStorage.getItem(KEY_BASE),baseObj=null;try{baseObj=base?JSON.parse(base):null;}catch(e){}
    function keep(){data=draft;render();noteRestored();}
    function stale(why){try{localStorage.setItem(KEY_ARCHIVE,JSON.stringify(draft));}catch(e){}clearDraft();data=JSON.parse(JSON.stringify(j));render();noteStale(why);}
    if(baseObj){if(JSON.stringify(baseObj)===JSON.stringify(j))keep();else stale('האתר עודכן מאז שהטיוטה נשמרה');return;}
    /* legacy draft without a recorded base: stale if it points at images that no longer exist on the site */
    missingImages(draft).then(function(miss){if(miss.length)stale(miss.length+' תמונות מהטיוטה כבר לא קיימות באתר');else{localStorage.setItem(KEY_BASE,JSON.stringify(j));keep();}});
  })
  .catch(function(){toast('שגיאה בטעינת התוכן');});
}
/* ---------- field builders ---------- */
function text(p,label,opt){opt=opt||{};var id='f'+Math.random().toString(36).slice(2);var v=get(p);var tag=opt.area?'textarea':'input';
  setTimeout(function(){var el=document.getElementById(id);if(el)el.addEventListener('input',function(){set(p,opt.lines?el.value.split('\n').map(function(s){return s.trim();}).filter(Boolean):el.value);});});
  var val=opt.lines?(v||[]).join('\n'):(v==null?'':v);
  return '<label class="f'+(opt.cls?' '+opt.cls:'')+'"><span>'+esc(label)+'</span><'+tag+' id="'+id+'"'+(tag==='input'?' value="'+esc(val)+'"':'')+(opt.ltr?' dir="ltr"':'')+'>'+(tag==='textarea'?esc(val)+'</textarea>':'')+'</label>';}
function bi(base,key,label,opt){opt=opt||{};return '<div class="bi"><div class="he">'+text(('he.'+base+'.'+key).replace(/\.\./g,'.').replace(/^he\.\./,'he.'),label+' · עברית',opt)+'</div><div class="en">'+text('en.'+base+'.'+key,label+' · English',Object.assign({},opt,{ltr:true}))+'</div></div>';}
function biItem(arrP,i,key,label,opt){opt=opt||{};return '<div class="bi"><div class="he">'+text(arrP+'.'+i+'.he.'+key,label+' · עברית',opt)+'</div><div class="en">'+text(arrP+'.'+i+'.en.'+key,label+' · English',Object.assign({},opt,{ltr:true}))+'</div></div>';}
function color(p,label){var id='c'+Math.random().toString(36).slice(2);setTimeout(function(){var el=document.getElementById(id),tx=document.getElementById(id+'t');el.oninput=function(){tx.value=el.value;set(p,el.value);};tx.oninput=function(){if(/^#[0-9a-f]{6}$/i.test(tx.value)){el.value=tx.value;set(p,tx.value);}};});
  return '<label class="f"><span>'+esc(label)+'</span><div class="col"><input type="color" id="'+id+'" value="'+esc(get(p))+'"><input id="'+id+'t" value="'+esc(get(p))+'" dir="ltr"></div></label>';}
function toggle(p,label){var id='t'+Math.random().toString(36).slice(2);setTimeout(function(){document.getElementById(id).onchange=function(e){set(p,e.target.checked);};});return '<label class="tog"><input type="checkbox" id="'+id+'"'+(get(p)!==false?' checked':'')+'> '+esc(label)+'</label>';}
function image(p,label){var id='i'+Math.random().toString(36).slice(2);
  setTimeout(function(){var f=document.getElementById(id+'f'),u=document.getElementById(id+'u'),pv=document.getElementById(id+'p');
    f.onchange=function(){var file=f.files[0];if(!file)return;var local=null;try{local=URL.createObjectURL(file);pv.src=local;pv.classList.remove('bad');}catch(e){}
      compress(file,function(dd){set(p,dd);pv.src=dd;u.value='(תמונה חדשה – תועלה בפרסום)';toast('✓ התמונה נוספה ודוחסה');if(local)setTimeout(function(){URL.revokeObjectURL(local);},5000);},
      function(){toast('⚠️ לא הצלחנו לקרוא את הקובץ הזה. נסו לשמור אותו כ-JPG או PNG ולנסות שוב',6000);});};
    u.onchange=function(){var val=u.value.trim();if(val&&val.indexOf('(')!==0){set(p,val);pv.src=val;}};});
  var v=get(p)||'';return '<div class="f"><span>'+esc(label)+'</span><div class="img"><img id="'+id+'p" src="'+esc(v)+'" alt="" decoding="async"><div class="c"><input type="file" accept="image/*,.heic,.heif" id="'+id+'f"><input id="'+id+'u" dir="ltr" value="'+esc(v.indexOf('data:')===0?'(תמונה חדשה – תועלה בפרסום)':v)+'" placeholder="assets/portfolio/..."></div></div>'+focal(p)+'</div>';}
function posPath(p){if(/\.img$/.test(p))return p.replace(/\.img$/,'.pos');var m=p.match(/^media\.(hero|about|evf|manifesto)$/);return m?'media.pos.'+m[1]:null;}
var FOCAL=[['','אוטומטי (מרכז)'],['50% 0%','למעלה'],['50% 15%','מרכז-עליון'],['50% 30%','שליש עליון'],['50% 50%','מרכז'],['50% 80%','למטה'],['20% 30%','שמאל-עליון'],['80% 30%','ימין-עליון']];
function focal(p){var pp=posPath(p);if(!pp)return '';var id='fp'+Math.random().toString(36).slice(2),v=get(pp)||'';
  setTimeout(function(){var el=document.getElementById(id);if(!el)return;el.onchange=function(){set(pp,el.value);var im=el.closest('.f').querySelector('.img img');if(im)im.style.objectPosition=el.value||'';toast('✓ מיקוד התמונה עודכן');};var im=el.closest('.f').querySelector('.img img');if(im&&v)im.style.objectPosition=v;});
  var opts=FOCAL.slice();if(v&&!FOCAL.some(function(o){return o[0]===v;}))opts.push([v,'מותאם: '+v]);
  return '<label class="f focal"><span>מיקוד תמונה (כדי שראשים ופנים לא ייחתכו)</span><select id="'+id+'">'+opts.map(function(o){return '<option value="'+esc(o[0])+'"'+(o[0]===v?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select></label>';}
function compress(file,cb,fail){var r=new FileReader();r.onerror=function(){fail&&fail();};r.onload=function(){var im=new Image();im.onerror=function(){fail&&fail();};im.onload=function(){try{var max=2000,w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,sc=Math.min(1,max/Math.max(w,h));var c=document.createElement('canvas');c.width=Math.round(w*sc);c.height=Math.round(h*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  var d=c.toDataURL('image/webp',.82);if(d.indexOf('data:image/webp')!==0)d=c.toDataURL('image/jpeg',.84);if(d.length<100)throw new Error('empty');cb(d);}catch(e){fail&&fail();}};im.src=r.result;};r.readAsDataURL(file);}
/* thumbnail fallback: a missing image gets a clear label instead of a blank black box */
document.addEventListener('error',function(e){var im=e.target;if(!im||im.tagName!=='IMG'||!im.closest||!im.closest('.img'))return;im.classList.add('bad');var box=im.parentNode;if(box&&!box.querySelector('.img-miss')){var m=document.createElement('span');m.className='img-miss';m.textContent='הקובץ לא נמצא';box.appendChild(m);}},true);
document.addEventListener('load',function(e){var im=e.target;if(!im||im.tagName!=='IMG'||!im.closest||!im.closest('.img'))return;im.classList.remove('bad');var m=im.parentNode&&im.parentNode.querySelector('.img-miss');if(m)m.remove();},true);
function list(arrP,title,itemFn,tpl){var arr=get(arrP)||[];
  var h=arr.map(function(it,i){return '<div class="item"><div class="item-h"><b>'+esc(title)+' '+(i+1)+'</b><button class="sm" data-mv="'+arrP+'|'+i+'|-1">▲</button><button class="sm" data-mv="'+arrP+'|'+i+'|1">▼</button><button class="sm dng" data-del="'+arrP+'|'+i+'">מחיקה</button></div>'+itemFn(i,it)+'</div>';}).join('');
  return h+'<button data-add="'+arrP+'" data-tpl="'+esc(JSON.stringify(tpl))+'">+ הוספת '+esc(title)+'</button>';}
function card(t,body){return '<div class="card"><h2>'+esc(t)+'</h2>'+body+'</div>';}
/* ---------- tabs ---------- */
var TABS=[['design','עיצוב ונראות'],['main','ראשי ואודות'],['gallery','גלריה'],['services','שירותים ותהליך'],['reviews','המלצות'],['contact','פרטי קשר ורשתות'],['booking','קביעת פגישה'],['publish','הגדרות פרסום']];
var SECTIONS=[['heroStats','מספרים בפתיחה'],['quote','ציטוט'],['services','שירותים'],['about','אודות'],['camera','סצנת מצלמת Nikon Z8'],['portfolio','גלריה'],['manifesto','מניפסט'],['process','תהליך העבודה'],['testimonials','המלצות'],['contact','צור קשר'],['booking','טופס קביעת פגישה']];
function stats(base,label){return ['he','en'].map(function(l){return '<h3>'+label+' · '+(l==='he'?'עברית':'English')+'</h3>'+list(l+'.'+base,'נתון',function(i){return '<div class="bi"><div>'+text(l+'.'+base+'.'+i+'.n','מספר',{ltr:true})+'</div><div>'+text(l+'.'+base+'.'+i+'.l','תיאור',l==='en'?{ltr:true}:{})+'</div></div>';},{n:'',l:''});}).join('');}
var R={
design:function(){return card('צבעים',['cream:רקע שמנת','cream2:שמנת חם','ink:צבע טקסט','grey:טקסט משני','gold:זהב','goldSoft:זהב רך','black:רקע כהה'].map(function(x){x=x.split(':');return color('theme.'+x[0],x[1]);}).join('').replace(/^/,'<div class="grid2">')+'</div>')
  +card('גודל טקסט','<label class="f"><span>קנה מידה לגופנים: <b id="fsv">'+(get('theme.fontScale')||1)+'</b></span><input type="range" min="0.85" max="1.25" step="0.01" value="'+(get('theme.fontScale')||1)+'" id="fs"></label>')
  +card('הצגה / הסתרה של חלקים באתר','<div class="grid2">'+SECTIONS.map(function(s){return toggle('theme.sections.'+s[0],s[1]);}).join('')+'</div>')
  +card('לוגו','<div class="grid2">'+image('media.logoLight','לוגו לרקע כהה')+image('media.logoDark','לוגו לרקע בהיר')+image('media.icon','אייקון')+'</div>');},
main:function(){return card('תמונות ראשיות','<div class="grid2">'+image('media.hero','תמונת פתיחה (Hero)')+image('media.about','תמונת אודות')+image('media.evf','התמונה בעינית המצלמה')+image('media.manifesto','תמונת המניפסט')+'</div>')
  +card('פתיחה (Hero)',bi('hero','kicker','כותרת קטנה')+bi('hero','tagline','משפט פתיחה',{area:true})+bi('hero','badge','תג גוגל')+stats('hero.stats','מספרים'))
  +card('ציטוט',bi('quote','text','ציטוט',{area:true})+bi('quote','author','חתימה'))
  +card('אודות',bi('about','kicker','כותרת קטנה')+bi('about','title','כותרת')+'<div class="bi"><div>'+text('he.about.paras','פסקאות · עברית (שורה = פסקה)',{area:true,lines:true})+'</div><div class="en">'+text('en.about.paras','Paragraphs · English (one per line)',{area:true,lines:true,ltr:true})+'</div></div>'+stats('about.stats','נתוני אודות'))
  +card('סצנת המצלמה (Nikon Z8)',['kicker:כותרת קטנה','title:כותרת','text:טקסט','bodyLabel:תווית גוף','bodyTitle:כותרת גוף','bodySpec:מפרט גוף','lensLabel:תווית עדשה','lensTitle:כותרת עדשה','lensSpec:מפרט עדשה','phrase1:משפט 1','phrase2:משפט 2 (בעינית)'].map(function(x){x=x.split(':');return bi('camera',x[0],x[1]);}).join('')+'<div class="bi"><div>'+text('he.camera.zoom','כיתובי זום (3 שורות) · עברית',{area:true,lines:true})+'</div><div class="en">'+text('en.camera.zoom','Zoom captions (3 lines) · English',{area:true,lines:true,ltr:true})+'</div></div>')
  +card('מניפסט',['kicker:כותרת קטנה','line1:שורה 1 (קו מתאר)','line2:שורה 2','sub:תת-כותרת','side:טקסט צד'].map(function(x){x=x.split(':');return bi('manifesto',x[0],x[1]);}).join(''));},
gallery:function(){return card('כותרות הגלריה',bi('portfolio','kicker','כותרת קטנה')+bi('portfolio','title','כותרת')+bi('portfolio','weddings','שם קטגוריה: חתונות')+bi('portfolio','business','שם קטגוריה: עסקים'))
  +card('תמונות בגלריה',list('portfolio','תמונה',function(i){var cid='cat'+i;setTimeout(function(){var s=document.getElementById(cid);s.onchange=function(){set('portfolio.'+i+'.cat',s.value);};});
    return image('portfolio.'+i+'.img','תמונה')+'<label class="f"><span>קטגוריה</span><select id="'+cid+'"><option value="weddings"'+(get('portfolio.'+i+'.cat')==='weddings'?' selected':'')+'>חתונות ואירועים</option><option value="business"'+(get('portfolio.'+i+'.cat')==='business'?' selected':'')+'>סושיאל לעסקים</option></select></label>'+biItem('portfolio',i,'title','כותרת')+biItem('portfolio',i,'place','מקום');},{img:'',cat:'weddings',he:{title:'',place:''},en:{title:'',place:''}}));},
services:function(){return card('כותרות השירותים',bi('services','kicker','כותרת קטנה')+bi('services','title','כותרת')+bi('services','text','טקסט'))
  +card('שירותים',list('services','שירות',function(i){return image('services.'+i+'.img','תמונה')+biItem('services',i,'kicker','כותרת קטנה')+biItem('services',i,'title','כותרת')+biItem('services',i,'text','תיאור',{area:true})+biItem('services',i,'items','רשימה (שורה = פריט)',{area:true,lines:true})+biItem('services',i,'cta','טקסט כפתור');},{img:'',he:{kicker:'',title:'',text:'',items:[],cta:'לפרטים בוואטסאפ'},en:{kicker:'',title:'',text:'',items:[],cta:'Ask on WhatsApp'}}))
  +card('תהליך העבודה',bi('process','kicker','כותרת קטנה')+bi('process','title','כותרת')+list('process','שלב',function(i){return image('process.'+i+'.img','תמונה')+toggle('process.'+i+'.chat','להציג הדמיית וואטסאפ (רק בשלב הראשון)')+biItem('process',i,'title','כותרת')+biItem('process',i,'text','תיאור',{area:true});},{img:'',he:{title:'',text:''},en:{title:'',text:''}}))
  +card('הדמיית הוואטסאפ',['he','en'].map(function(l){return '<h3>'+(l==='he'?'עברית':'English')+'</h3>'+list(l+'.process.chat','הודעה',function(i){return toggle(l+'.process.chat.'+i+'.me','הודעה שלי (ירוקה)')+text(l+'.process.chat.'+i+'.t','טקסט',l==='en'?{ltr:true}:{});},{me:false,t:''});}).join(''));},
reviews:function(){return card('כותרות',bi('testimonials','kicker','כותרת קטנה')+bi('testimonials','title','כותרת')+bi('testimonials','rating','שורת דירוג')+bi('testimonials','read','כפתור גוגל'))
  +card('המלצות',list('testimonials','המלצה',function(i){return biItem('testimonials',i,'name','שם')+biItem('testimonials',i,'event','סוג אירוע')+biItem('testimonials',i,'text','המלצה',{area:true});},{he:{name:'',event:'',text:''},en:{name:'',event:'',text:''}}));},
contact:function(){return card('פרטי קשר','<div class="grid2">'+[['phone','טלפון לתצוגה'],['phoneIntl','טלפון בינלאומי (+972...)'],['whatsapp','וואטסאפ (972...)'],['email','אימייל'],['rating','דירוג גוגל'],['reviews','מספר ביקורות']].map(function(x){return text('contact.'+x[0],x[1],{ltr:true});}).join('')+'</div>')
  +card('רשתות חברתיות','<div class="grid2">'+[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['x','X'],['google','קישור ביקורות גוגל']].map(function(x){return text('contact.'+x[0],x[1],{ltr:true});}).join('')+'</div>')
  +card('טקסטים בצור קשר',['kicker:כותרת קטנה','title1:כותרת שורה 1','title2:כותרת שורה 2','text:טקסט','wa:כפתור וואטסאפ','call:כפתור טלפון','hoursLabel:תווית שעות','hours:שעות פעילות','areaLabel:תווית אזור','area:אזור שירות','reply:זמן מענה'].map(function(x){x=x.split(':');return bi('contact',x[0],x[1]);}).join(''))
  +card('תפריט ו-SEO',['about:אודות','services:שירותים','portfolio:עבודות','process:תהליך','reviews:המלצות','contact:צור קשר','cta:כפתור עליון'].map(function(x){x=x.split(':');return bi('nav',x[0],'תפריט: '+x[1]);}).join('')+bi('meta','title','כותרת הדף (גוגל)')+bi('meta','description','תיאור (גוגל)',{area:true})+bi('footer','tag','שורת פוטר'));},
booking:function(){
  if(!data.booking||typeof data.booking!=='object')data.booking={};
  if(!Array.isArray(data.booking.types))data.booking.types=BKD.types.map(function(x){return {he:x.he,en:x.en};});
  if(!Array.isArray(data.booking.slots))data.booking.slots=BKD.slots.slice();
  ['he','en'].forEach(function(l){if(!data[l].booking||typeof data[l].booking!=='object')data[l].booking={};var D=l==='he'?BKD.he:BKD.en;for(var k in D){if(data[l].booking[k]==null)data[l].booking[k]=D[k];}});
  if(data.he.nav&&data.he.nav.booking==null)data.he.nav.booking=BKD.he.kicker;if(data.en.nav&&data.en.nav.booking==null)data.en.nav.booking=BKD.en.kicker;
  var txt=[['kicker','כותרת קטנה'],['title','כותרת ראשית'],['text','טקסט פתיחה'],['heroCta','כפתור קביעת פגישה בפתיחה (Hero)'],
   ['step1','שלב 1 – כותרת'],['step2','שלב 2 – כותרת'],['step3','שלב 3 – כותרת'],['step3hint','שלב 3 – הסבר'],
   ['name','שדה: שם מלא'],['phone','שדה: טלפון'],['email','שדה: אימייל'],['eventType','שדה: סוג אירוע'],['eventDate','שדה: תאריך האירוע'],
   ['consultDate','שדה: תאריך פגישת ייעוץ'],['consultTime','שדה: שעת פגישת ייעוץ'],['timeHint','הסבר מתחת לשעות'],['location','שדה: מיקום האירוע'],['locationPh','מיקום – טקסט דוגמה בתוך השדה'],
   ['guests','שדה: מספר אורחים משוער'],['notes','שדה: הערות נוספות'],['notesPh','הערות – טקסט דוגמה בתוך השדה'],
   ['summary','כותרת סיכום הבקשה'],['summaryEmpty','סיכום – טקסט כשעוד לא נבחר דבר'],['sumConsult','תווית: פגישת ייעוץ'],
   ['send','כפתור שליחה בוואטסאפ'],['note','הערה מתחת לכפתור'],['doneTitle','אישור – כותרת'],['doneText','אישור – טקסט',1],
   ['openWa','אישור – פתיחה בוואטסאפ'],['mail','אישור – שליחה במייל'],['copy','אישור – העתקת פרטי הבקשה'],
   ['msgHeader','פתיחת הודעת הוואטסאפ'],['mailSubject','נושא המייל']];
  return card('טופס קביעת פגישה','<div class="help">הטופס שולח את הבקשה ישירות לוואטסאפ שלכם ('+esc((data.contact&&data.contact.phone)||'')+') – בלי מסד נתונים. כאן אפשר לשנות טקסטים, סוגי אירועים ושעות פגישה. מספר הוואטסאפ והמייל נלקחים מלשונית "פרטי קשר ורשתות".</div>')
   +card('טקסטים בטופס',txt.map(function(x){return bi('booking',x[0],x[1],x[2]?{area:true}:{});}).join('')+'<h3>תפריט עליון</h3>'+bi('nav','booking','תפריט: קביעת פגישה'))
   +card('סוגי אירוע (כפתורי בחירה)',list('booking.types','סוג אירוע',function(i){return '<div class="bi"><div>'+text('booking.types.'+i+'.he','שם בעברית')+'</div><div class="en">'+text('booking.types.'+i+'.en','Name in English',{ltr:true})+'</div></div>';},{he:'',en:''}))
   +card('שעות פגישת ייעוץ','<p style="color:var(--mut);margin:0 0 10px">שעה אחת בכל שורה, בפורמט 24 שעות, למשל <code>10:00</code> או <code>19:30</code>.</p>'+text('booking.slots','שעות (שורה = שעה)',{area:true,lines:true,ltr:true}));},
publish:function(){return card('חיבור ל-GitHub','<div class="help"><b>הגדרה חד-פעמית (3 שלבים):</b><br>1. נכנסים ל-<a style="color:var(--gold)" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a> (מחוברים לחשבון <code>thebrand83-beep</code>).<br>2. נותנים שם (למשל "ניהול אתר"), תוקף לבחירתכם, ובחלק <b>Repository access</b> בוחרים <b>Only select repositories</b> ← <code>studio-image-photography</code>. בחלק <b>Permissions → Repository permissions</b> מגדירים <b>Contents: Read and write</b>.<br>3. לוחצים <b>Generate token</b>, מעתיקים את הקוד (מתחיל ב-<code>github_pat_</code>) ומדביקים כאן למטה. הקוד נשמר רק בדפדפן הזה ולא נשמר באתר.</div><br>'
   +'<div class="grid2"><label class="f"><span>Token</span><input type="password" id="ghTok" dir="ltr" value="'+esc(gh.token)+'" placeholder="github_pat_..."></label><label class="f"><span>בעלים</span><input id="ghOwner" dir="ltr" value="'+esc(gh.owner)+'"></label><label class="f"><span>ריפו</span><input id="ghRepo" dir="ltr" value="'+esc(gh.repo)+'"></label><label class="f"><span>ענף</span><input id="ghBranch" dir="ltr" value="'+esc(gh.branch)+'"></label></div>'
   +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button id="ghSave">שמירת החיבור</button><button id="ghTest">בדיקת חיבור</button><button class="dng" id="ghForget">מחיקת הטוקן מהדפדפן</button></div>')
  +card('פרסום','<p style="color:var(--mut)">"שמור ופרסם לאתר" מעלה תמונות חדשות לתיקייה <code>assets/portfolio/</code> ושומר את <code>data/site-content.json</code>. האתר מתעדכן אחרי כדקה–שתיים.</p><button class="pri" id="publish2">🚀 שמור ופרסם לאתר</button> <a class="b" target="_blank" rel="noopener" href="https://'+esc(gh.owner)+'.github.io/'+esc(gh.repo)+'/">פתיחת האתר החי</a><div class="log" id="log"></div>')
  +card('גיבוי ושחזור','<div style="display:flex;gap:10px;flex-wrap:wrap"><button id="exp">⬇ ייצוא JSON</button><label class="b">⬆ ייבוא JSON<input type="file" accept="application/json" id="imp" hidden></label><button id="revert">ביטול טיוטה (חזרה לגרסה שבאתר)</button><button class="dng" id="reset">איפוס לברירת המחדל</button></div>');}
};
function hideNote(){var n=$('#draftNote');if(n)n.hidden=true;}
function render(){
  $('#tabs').innerHTML=TABS.map(function(t){return '<button data-tab="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'</button>';}).join('');
  $('#main').innerHTML=R[tab]();
  wire();
}
function wire(){
  document.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){tab=b.dataset.tab;localStorage.setItem('sip_admin_tab',tab);render();scrollTo(0,0);};});
  document.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){var x=b.dataset.del.split('|');if(!confirm('למחוק?'))return;var a=get(x[0]);a.splice(+x[1],1);save();render();};});
  document.querySelectorAll('[data-mv]').forEach(function(b){b.onclick=function(){var x=b.dataset.mv.split('|'),a=get(x[0]),i=+x[1],j=i+(+x[2]);if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t;save();render();};});
  document.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){var a=get(b.dataset.add);if(!a){set(b.dataset.add,[]);a=get(b.dataset.add);}a.push(JSON.parse(b.dataset.tpl));save();render();};});
  var fs=$('#fs');if(fs)fs.oninput=function(){$('#fsv').textContent=fs.value;set('theme.fontScale',+fs.value);};
  var s=$('#ghSave');if(s){var read=function(){gh={token:$('#ghTok').value.trim(),owner:$('#ghOwner').value.trim(),repo:$('#ghRepo').value.trim(),branch:$('#ghBranch').value.trim()||'main'};localStorage.setItem(KEY_GH,JSON.stringify(gh));};
    s.onclick=function(){read();toast('✓ החיבור נשמר בדפדפן');};
    $('#ghTest').onclick=function(){read();api('GET','').then(function(r){toast(r.permissions&&r.permissions.push?'✓ החיבור תקין – יש הרשאת כתיבה':'⚠️ מחובר, אבל אין הרשאת כתיבה');}).catch(function(e){toast('✗ '+e.message,6000);});};
    $('#ghForget').onclick=function(){gh.token='';localStorage.setItem(KEY_GH,JSON.stringify(gh));render();toast('הטוקן נמחק');};
    $('#publish2').onclick=publish;
    $('#exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='site-content-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();};
    $('#imp').onchange=function(e){var f=e.target.files[0];if(!f)return;f.text().then(function(t){data=JSON.parse(t);save();render();toast('✓ יובא');}).catch(function(){toast('קובץ לא תקין');});};
    $('#revert').onclick=function(){if(!confirm('לבטל את כל השינויים שלא פורסמו?'))return;clearDraft();data=JSON.parse(JSON.stringify(orig));hideNote();render();toast('הטיוטה בוטלה');};
    $('#reset').onclick=function(){if(!confirm('לאפס לתוכן ברירת המחדל המקורי?'))return;fetch('data/default-content.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){data=j;save();render();toast('אופס לברירת המחדל (עדיין צריך לפרסם)');});};}
}
/* ---------- GitHub ---------- */
function api(method,path,body){if(!gh.token)return Promise.reject(new Error('חסר טוקן – הגדירו בלשונית הגדרות פרסום'));
  return fetch('https://api.github.com/repos/'+gh.owner+'/'+gh.repo+(path?'/contents/'+path:''),{method:method,headers:{'Authorization':'Bearer '+gh.token,'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},body:body?JSON.stringify(body):undefined})
  .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error((j&&j.message)||('HTTP '+r.status));return j;});});}
function b64utf8(s){var bytes=new TextEncoder().encode(s),bin='';for(var i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));return btoa(bin);}
function publish(){
  if(!gh.token){tab='publish';render();toast('קודם מדביקים טוקן GitHub בלשונית "הגדרות פרסום"',6000);return;}
  if(!confirm('לפרסם את כל השינויים לאתר החי?'))return;
  var log=$('#log');var L=function(m){if(log){log.style.display='block';log.textContent+=m+'\n';}toast(m);};
  var copy=JSON.parse(JSON.stringify(data)),ups=[],n=0,stamp=Date.now();
  (function walk(o){for(var k in o){var v=o[k];if(typeof v==='string'&&v.indexOf('data:image/')===0){(function(obj,key,val){var ext=val.slice(11,val.indexOf(';')).replace('jpeg','jpg');var path='assets/portfolio/upload-'+stamp+'-'+(++n)+'.'+ext;ups.push({path:path,b64:val.split(',')[1]});obj[key]=path;})(o,k,v);}else if(v&&typeof v==='object')walk(v);}})(copy);
  var chain=Promise.resolve();
  ups.forEach(function(u,i){chain=chain.then(function(){L('מעלה תמונה '+(i+1)+'/'+ups.length+'…');return api('PUT',u.path,{message:'Admin: upload '+u.path,content:u.b64,branch:gh.branch});});});
  chain.then(function(){L('שומר תוכן…');return api('GET','data/site-content.json?ref='+gh.branch).catch(function(){return {};});})
  .then(function(cur){return api('PUT','data/site-content.json',{message:'Admin: update site content',content:b64utf8(JSON.stringify(copy,null,2)),branch:gh.branch,sha:cur.sha});})
  .then(function(){data=copy;orig=JSON.parse(JSON.stringify(copy));clearTimeout(saveT);clearDraft();hideNote();L('✓ פורסם! האתר יתעדכן תוך 1–2 דקות.');render();})
  .catch(function(e){L('✗ שגיאה: '+e.message);});
}
$('#publish').onclick=publish;
$('#preview').onclick=function(){saveNow();location.href='index.html?preview=1';};
var _bs=$('#backSite');if(_bs)_bs.addEventListener('click',function(){saveNow();});
window.addEventListener('pagehide',function(){if(data)saveNow();});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&data)saveNow();});
load();
})();
/* log out: clear the saved token from this browser and return to the site */
(function(){var b=document.querySelector('#logout');if(!b)return;b.onclick=function(){if(!confirm('להתנתק ולמחוק את הטוקן מהדפדפן?\n\nאם רק רוצים לחזור לאתר ולהישאר מחוברים – לחצו "ביטול" ואז על "← חזרה לאתר".'))return;try{var x=JSON.parse(localStorage.getItem('sip_gh_v1')||'{}');x.token='';localStorage.setItem('sip_gh_v1',JSON.stringify(x));}catch(e){localStorage.removeItem('sip_gh_v1');}location.href='index.html';};})();
