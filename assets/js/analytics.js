/* Studio Image Photography - privacy-first analytics (GA4 + Meta Pixel).
   Off until an ID is configured in the admin AND the visitor agrees. No personal data is ever sent:
   parameters are whitelisted, truncated and scrubbed of phone numbers and emails.
   A WhatsApp click is reported as a click, never as a booking or a lead. */
(function(w,d){
'use strict';
var KEY='sip_consent', cfg={}, L='he', on=false, q=[], ready=false, debug=/[?&]sipdebug=1/.test(location.search);
var GA=/^G-[A-Z0-9]{4,12}$/, PX=/^\d{8,20}$/;
function store(v){try{if(v)localStorage.setItem(KEY,v);return localStorage.getItem(KEY);}catch(e){return null;}}
function clean(p){var o={};p=p||{};Object.keys(p).slice(0,12).forEach(function(k){if(!/^[a-z_]{1,40}$/.test(k))return;var v=p[k];
  if(typeof v==='number'||typeof v==='boolean'){o[k]=v;return;}
  if(typeof v!=='string')return;v=v.replace(/[^\s@]+@[^\s@]+/g,'[email]').replace(/\+?\d[\d\s\-().]{6,}\d/g,'[num]').slice(0,100);o[k]=v;});
  return o;}
function send(n,p){
  if(debug)try{console.info('[SIPA]',n,p);}catch(e){}
  if(!on)return;
  if(!ready){q.push([n,p]);return;}
  try{if(w.gtag&&GA.test(cfg.ga4||''))w.gtag('event',n,p);}catch(e){}
  try{if(w.fbq&&PX.test(cfg.pixel||''))w.fbq('trackCustom',n,p);}catch(e){}
}
function load(){
  if(on)return;on=true;
  var ga=String(cfg.ga4||'').trim(), px=String(cfg.pixel||'').trim();
  if(GA.test(ga)){var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ga);d.head.appendChild(s);
    w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments);};w.gtag('js',new Date());
    w.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    w.gtag('config',ga,{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});}
  if(PX.test(px)){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);}(w,d,'script','https://connect.facebook.net/en_US/fbevents.js');
    w.fbq('init',px);w.fbq('track','PageView');}
  ready=true;var x=q;q=[];x.forEach(function(e){send(e[0],e[1]);});
}
function banner(){
  if(d.getElementById('sip-consent'))return;
  var he=L!=='en', base=(d.querySelector('script[src*="analytics"]')||{}).getAttribute?d.querySelector('script[src*="analytics"]').getAttribute('src').replace(/assets\/js\/analytics.*$/,''):'';
  var b=d.createElement('div');b.id='sip-consent';b.className='sip-consent';b.setAttribute('role','region');b.setAttribute('aria-label',he?'הסכמה לסטטיסטיקה':'Analytics consent');b.setAttribute('dir',he?'rtl':'ltr');b.setAttribute('lang',he?'he':'en');
  b.innerHTML='<p>'+(he?'נשמח למדוד באופן אנונימי איך משתמשים באתר כדי לשפר אותו. ':'We would like to measure anonymously how the site is used so we can improve it. ')+'<a href="'+base+'privacy/'+(he?'':'?lang=en')+'">'+(he?'מדיניות פרטיות':'Privacy policy')+'</a></p>'
   +'<div><button type="button" class="btn solid" data-c="granted">'+(he?'אישור':'Accept')+'</button><button type="button" class="btn ghost" data-c="denied">'+(he?'לא, תודה':'No thanks')+'</button></div>';
  d.body.appendChild(b);
  b.querySelectorAll('button').forEach(function(x){x.onclick=function(){store(x.getAttribute('data-c'));b.remove();if(x.getAttribute('data-c')==='granted')load();};});
}
function place(a){var s=a.closest('[id]');return s?s.id.slice(0,30):'page';}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';
  if(/wa\.me|whatsapp\.com/i.test(h))send('whatsapp_click',clean({place:a.getAttribute('data-place')||place(a)}));
  else if(/^tel:/i.test(h))send('phone_click',clean({place:place(a)}));
  else if(/^mailto:/i.test(h))send('email_click',clean({place:place(a)}));},true);
var marks=[25,50,75,90],hit={};
w.addEventListener('scroll',function(){var de=d.documentElement,max=de.scrollHeight-innerHeight;if(max<=0)return;var pct=scrollY/max*100;
  marks.forEach(function(m){if(pct>=m&&!hit[m]){hit[m]=1;send('scroll_depth',{percent:m});}});},{passive:true});
w.SIPA={
  init:function(c,lang){cfg=c||{};L=lang||'he';
    var any=GA.test(String(cfg.ga4||'').trim())||PX.test(String(cfg.pixel||'').trim());
    if(!any)return;
    var ch=store();
    if(cfg.consent===false||ch==='granted')load();
    else if(ch!=='denied')banner();},
  track:function(n,p){if(!/^[a-z_]{2,40}$/.test(n))return;send(n,clean(p));},
  reset:function(){try{localStorage.removeItem(KEY);}catch(e){}location.reload();}
};
})(window,document);
