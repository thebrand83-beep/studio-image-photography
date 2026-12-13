/* On-site admin login (Studio Image Photography). The GitHub token is never stored in the repo:
 * it is verified against the GitHub API and kept only in this browser's localStorage (key sip_gh_v1, shared with admin.js). */
(function(){
'use strict';
var KEY='sip_gh_v1',OWNER='thebrand83-beep',REPO='studio-image-photography';
var T={he:{btn:'כניסת מנהל',title:'כניסת מנהל',sub:'ניהול התוכן, התמונות והעיצוב של האתר',tokL:'GitHub Token',tokP:'github_pat_...',login:'התחבר ופתח את פאנל הניהול',checking:'בודק הרשאות…',bad:'הטוקן לא תקין או שאין לו הרשאת כתיבה לריפו studio-image-photography',net:'אין חיבור ל-GitHub כרגע, נסו שוב',ok:'מחובר! פותח את פאנל הניהול…',preview:'כניסה למצב תצוגה מקדימה (ללא טוקן)',open:'פתח את פאנל הניהול',logout:'התנתק',logged:'אתה מחובר בדפדפן הזה',how:'איך יוצרים טוקן? (פעם אחת בלבד)',steps:['נכנסים ל-<a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a> כשמחוברים לחשבון thebrand83-beep.','ב-Repository access בוחרים Only select repositories ← studio-image-photography. ב-Repository permissions מגדירים Contents: Read and write.','לוחצים Generate token, מעתיקים את הקוד (מתחיל ב-github_pat_) ומדביקים כאן.'],note:'הטוקן נשמר רק בדפדפן הזה ואף פעם לא באתר עצמו.',close:'סגור',out:'התנתקת'},
en:{btn:'Admin',title:'Admin login',sub:'Manage the site content, photos and design',tokL:'GitHub Token',tokP:'github_pat_...',login:'Sign in & open the admin panel',checking:'Checking permissions…',bad:'Invalid token, or it has no write access to studio-image-photography',net:'Could not reach GitHub, please try again',ok:'Signed in! Opening the admin panel…',preview:'Enter Preview Mode (no token)',open:'Open the admin panel',logout:'Log out',logged:'You are signed in on this browser',how:'How do I create a token? (one time only)',steps:['Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a> while signed in as thebrand83-beep.','Under Repository access choose Only select repositories → studio-image-photography. Under Repository permissions set Contents: Read and write.','Click Generate token, copy the code (starts with github_pat_) and paste it here.'],note:'The token is stored only in this browser, never on the website.',close:'Close',out:'Logged out'}};
function lang(){var l=(document.documentElement.lang||localStorage.getItem('sip_lang')||'he').slice(0,2);return T[l]?l:'he';}
function gh(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){return {};}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="15.5" r="1.4" fill="currentColor"/></svg>';
window.SIP_LOCK=LOCK;
function close(){var m=document.getElementById('admModal');if(m)m.remove();document.removeEventListener('keydown',onKey);}
function onKey(e){if(e.key==='Escape')close();}
function open(){
  close();var L=lang(),t=T[L],g=gh(),has=!!g.token;
  var m=document.createElement('div');m.id='admModal';m.className='adm-modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.dir=L==='he'?'rtl':'ltr';
  var body=has
    ?'<p class="adm-ok">'+t.logged+'</p><button class="adm-pri" id="admOpen">'+t.open+'</button><button class="adm-sec" id="admOut">'+t.logout+'</button>'
    :'<label class="adm-f"><span>'+t.tokL+'</span><input type="password" id="admTok" dir="ltr" autocomplete="off" spellcheck="false" placeholder="'+t.tokP+'"></label>'
     +'<button class="adm-pri" id="admLogin">'+t.login+'</button><p class="adm-msg" id="admMsg" aria-live="polite"></p>'
     +'<details class="adm-how"><summary>'+t.how+'</summary><ol>'+t.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol><small>'+t.note+'</small></details>'
     +'<button class="adm-sec" id="admPrev">'+t.preview+'</button>';
  m.innerHTML='<div class="adm-back" data-close></div><div class="adm-card"><button class="adm-x" data-close aria-label="'+t.close+'">×</button><div class="adm-ic">'+LOCK+'</div><h3>'+t.title+'</h3><p class="adm-sub">'+t.sub+'</p>'+body+'</div>';
  document.body.appendChild(m);document.addEventListener('keydown',onKey);
  m.addEventListener('click',function(e){if(e.target.hasAttribute('data-close'))close();});
  var q=function(id){return document.getElementById(id);};
  if(has){q('admOpen').onclick=function(){location.href='admin.html';};
    q('admOut').onclick=function(){var x=gh();x.token='';localStorage.setItem(KEY,JSON.stringify(x));close();open();};return;}
  q('admPrev').onclick=function(){location.href='admin.html';};
  var tok=q('admTok'),msg=q('admMsg'),btn=q('admLogin');setTimeout(function(){tok.focus();},50);
  tok.addEventListener('keydown',function(e){if(e.key==='Enter')btn.click();});
  btn.onclick=function(){
    var v=tok.value.trim();if(!v){tok.focus();return;}
    btn.disabled=true;msg.className='adm-msg';msg.textContent=t.checking;
    fetch('https://api.github.com/repos/'+OWNER+'/'+REPO,{headers:{'Authorization':'Bearer '+v,'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(j){
        if(j&&j.permissions&&j.permissions.push===true){
          var x=gh();x.owner=x.owner||OWNER;x.repo=x.repo||REPO;x.branch=x.branch||'main';x.token=v;localStorage.setItem(KEY,JSON.stringify(x));
          msg.className='adm-msg good';msg.textContent=t.ok;setTimeout(function(){location.href='admin.html';},600);
        }else{msg.className='adm-msg err';msg.textContent=t.bad;btn.disabled=false;}
      })
      .catch(function(){msg.className='adm-msg err';msg.textContent=t.net;btn.disabled=false;});
  };
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-admin-login]');if(b){e.preventDefault();if(gh().token){location.href='admin.html';return;}open();}});
window.SIPAdminLogin={open:open,close:close};
})();
