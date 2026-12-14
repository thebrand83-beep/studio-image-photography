#!/usr/bin/env node
/* Studio Image Photography - static build (no dependencies).
   Run from the repo root after content changes:  node tools/build_pages.js
   - pre-renders the service / local / legal pages (/<slug>/index.html) in Hebrew
   - refreshes index.html SEO head block + the embedded fallback content
   - writes sitemap.xml and robots.txt
   Works under the GitHub Pages sub-folder and on a custom domain (set seo.siteUrl in the admin). */
'use strict';
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const V='12';
const P=require(path.join(ROOT,'assets/js/page.js'));
const C=JSON.parse(fs.readFileSync(path.join(ROOT,'data/site-content.json'),'utf8'));
const IM=JSON.parse(fs.readFileSync(path.join(ROOT,'data/images.json'),'utf8'));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let SITE=String((C.seo&&C.seo.siteUrl)||'https://thebrand83-beep.github.io/studio-image-photography/').trim();if(!SITE.endsWith('/'))SITE+='/';
const abs=p=>/^https?:/.test(p)?p:SITE+String(p).replace(/^\.?\//,'');
const OG=abs((C.seo&&C.seo.ogImage)||'assets/img/og-image.jpg');
const today=new Date().toISOString().slice(0,10);
const c=C.contact||{};
const FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Frank+Ruhl+Libre:wght@300;400;500;700&family=Heebo:wght@300;400;500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">';
function srcsetOf(src,ext,pre){const i=IM[src];if(!i)return '';const b=pre+src.replace(/^(.*)\/([^\/]+)\.[a-z]+$/i,'$1/r/$2');return i.v.map(w=>b+'-'+w+'.'+ext+' '+w+'w').join(', ');}
function preload(src,pre,sizes){if(!src)return '';const s=srcsetOf(src,'avif',pre);return s?'<link rel="preload" as="image" type="image/avif" imagesrcset="'+s+'" imagesizes="'+(sizes||'100vw')+'" fetchpriority="high">':'<link rel="preload" as="image" href="'+esc(pre+src)+'" fetchpriority="high">';}
const sameAs=['instagram','facebook','tiktok','x'].map(k=>c[k]).filter(Boolean);
const BIZ_ID=SITE+'#business';
function business(){const he=C.he||{};return {'@type':'LocalBusiness','@id':BIZ_ID,name:'Studio Image Photography',alternateName:['סטודיו ימאג׳','Studio Image'],url:SITE,
  logo:abs((C.media&&C.media.logoDark)||'assets/img/logo-dark.png'),image:OG,telephone:'+972-50-788-8160',email:c.email,
  address:{'@type':'PostalAddress',addressLocality:'Kiryat Bialik',addressRegion:'Haifa District',addressCountry:'IL'},
  areaServed:['Haifa','Kiryat Bialik','Krayot','Acre','Nahariya','Northern District, Israel'].map(n=>({'@type':'Place',name:n})),
  openingHours:'Su-Th 09:00-18:00',hasMap:c.placeId?'https://www.google.com/maps/search/?api=1&query=Studio%20Image%20Photography&query_place_id='+c.placeId:undefined,
  founder:{'@type':'Person',name:'Ziv Taviv',alternateName:'זיו טביב',jobTitle:'Photographer'},sameAs:sameAs,knowsLanguage:['he','en']};}
function ld(o){return '<script type="application/ld+json">'+JSON.stringify(o).replace(/</g,'\\u003c')+'<\/script>';}
function headCommon(o){
  return '<title>'+esc(o.title)+'</title>\n<meta name="description" content="'+esc(o.description)+'">\n'
  +'<link rel="canonical" href="'+esc(o.url)+'" data-base="'+esc(o.url)+'">\n'
  +'<link rel="alternate" hreflang="he" href="'+esc(o.url)+'">\n<link rel="alternate" hreflang="en" href="'+esc(o.url)+'?lang=en">\n<link rel="alternate" hreflang="x-default" href="'+esc(o.url)+'">\n'
  +'<meta property="og:type" content="website">\n<meta property="og:site_name" content="Studio Image Photography">\n<meta property="og:locale" content="he_IL">\n<meta property="og:locale:alternate" content="en_US">\n'
  +'<meta property="og:title" content="'+esc(o.ogTitle||o.title)+'">\n<meta property="og:description" content="'+esc(o.description)+'">\n<meta property="og:url" content="'+esc(o.url)+'">\n'
  +'<meta property="og:image" content="'+esc(OG)+'">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Studio Image Photography">\n'
  +'<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="'+esc(o.ogTitle||o.title)+'">\n<meta name="twitter:description" content="'+esc(o.description)+'">\n<meta name="twitter:image" content="'+esc(OG)+'">\n'
  +(c.x?'<meta name="twitter:site" content="@'+esc(String(c.x).replace(/\/+$/,'').split('/').pop())+'">\n':'')
  +(C.seo&&/^[A-Za-z0-9_-]{20,80}$/.test(C.seo.gscVerification||'')?'<meta name="google-site-verification" content="'+esc(C.seo.gscVerification)+'">\n':'');
}
/* ---------- sub pages ---------- */
const slugs=(C.pages||[]).filter(p=>p&&p.slug&&!p.hidden).map(p=>p.slug).concat(Object.keys(C.legal||{}));
const written=[];
for(const slug of slugs){
  if(!/^[a-z0-9-]{2,60}$/.test(slug)){console.warn('skip bad slug',slug);continue;}
  const R=P.make(C,IM,slug,'he','../');if(!R)continue;
  const url=SITE+slug+'/';
  const pg=(C.pages||[]).find(p=>p.slug===slug);
  const g=[business(),{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'דף הבית',item:SITE},{'@type':'ListItem',position:2,name:R.x.h1||R.x.title,item:url}]}];
  if(R.kind==='page')g.push({'@type':'Service','@id':url+'#service',name:R.x.h1,description:R.head.description,provider:{'@id':BIZ_ID},areaServed:{'@type':'Place',name:'Northern District, Israel'},url:url,inLanguage:'he',serviceType:(pg.en&&pg.en.h1)||R.x.h1});
  else g.push({'@type':'WebPage',name:R.head.title,url:url,inLanguage:'he',dateModified:(C.legal[slug]&&C.legal[slug].updated)||today});
  const heroM=R.body.match(/<div class="pg-hero-bg"><picture><source type="image\/avif" srcset="([^"]+)"/);
  const html='<!doctype html>\n<html lang="he" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="theme-color" content="#141210">\n'
   +headCommon({title:R.head.title,description:R.head.description,url:url})
   +'<link rel="icon" type="image/png" sizes="32x32" href="../assets/img/favicon-32.png">\n<link rel="apple-touch-icon" sizes="180x180" href="../assets/img/favicon-180.png">\n'
   +(heroM?'<link rel="preload" as="image" type="image/avif" imagesrcset="'+heroM[1]+'" imagesizes="100vw" fetchpriority="high">\n':'')
   +FONTS+'\n<link rel="stylesheet" href="../assets/css/style.min.css?v='+V+'">\n'+ld({'@context':'https://schema.org','@graph':g})+'\n</head>\n'
   +'<body class="sub-page" data-slug="'+esc(slug)+'">\n<div id="app" data-sig="'+P.sig(R.body)+'">'+R.body+'</div>\n'
   +'<script src="../assets/js/analytics.min.js?v='+V+'" defer><\/script>\n<script src="../assets/js/page.min.js?v='+V+'" defer><\/script>\n</body>\n</html>\n';
  fs.mkdirSync(path.join(ROOT,slug),{recursive:true});fs.writeFileSync(path.join(ROOT,slug,'index.html'),html);written.push(slug);
}
/* ---------- index.html head + fallback ---------- */
const ip=path.join(ROOT,'index.html');let idx=fs.readFileSync(ip,'utf8');
const he=C.he||{},m=C.media||{};
const home={'@context':'https://schema.org','@graph':[business(),{'@type':'WebSite','@id':SITE+'#website',url:SITE,name:'Studio Image Photography',inLanguage:['he','en'],publisher:{'@id':BIZ_ID}}]};
const seo='<!--SEO:BEGIN (generated by tools/build_pages.js)-->\n'+headCommon({title:(he.meta&&he.meta.title)||'Studio Image Photography',description:(he.meta&&he.meta.description)||'',url:SITE})
 +preload(m.hero,'','100vw')+'\n'
 +"<script>window.__sipC=fetch('data/site-content.json?v='+Date.now(),{cache:'no-store'});window.__sipIM=fetch('data/images.json',{cache:'no-cache'});<\/script>\n"
 +ld(home)+'\n<!--SEO:END-->';
if(!/<!--SEO:BEGIN[\s\S]*?<!--SEO:END-->/.test(idx))throw new Error('index.html has no SEO markers');
idx=idx.replace(/<!--SEO:BEGIN[\s\S]*?<!--SEO:END-->/,()=>seo);
const fb=JSON.stringify(C,null,1).replace(/<\//g,'<\\/');
idx=idx.replace(/(<script type="application\/json" id="fallback-content">)[\s\S]*?(<\/script>)/,(a,b,e)=>b+'\n'+fb+'\n'+e);
idx=idx.replace(/\?v=\d+/g,'?v='+V);
fs.writeFileSync(ip,idx);
/* ---------- sitemap + robots ---------- */
const urls=[{u:SITE,p:'1.0'}].concat(written.map(s=>({u:SITE+s+'/',p:(C.legal||{})[s]?'0.3':'0.8'})));
const sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
 +urls.map(x=>'  <url><loc>'+esc(x.u)+'</loc><lastmod>'+today+'</lastmod><priority>'+x.p+'</priority>'
   +'<xhtml:link rel="alternate" hreflang="he" href="'+esc(x.u)+'"/><xhtml:link rel="alternate" hreflang="en" href="'+esc(x.u)+'?lang=en"/><xhtml:link rel="alternate" hreflang="x-default" href="'+esc(x.u)+'"/></url>').join('\n')+'\n</urlset>\n';
fs.writeFileSync(path.join(ROOT,'sitemap.xml'),sm);
fs.writeFileSync(path.join(ROOT,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /tools/\n\nSitemap: '+SITE+'sitemap.xml\n');
console.log('pages:',written.length,written.join(' '),'| site:',SITE);
