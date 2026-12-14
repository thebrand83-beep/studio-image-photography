# Studio Image Photography

Bilingual (HE/EN) static website for Studio Image Photography (Ziv Taviv), hosted on GitHub Pages.

- Content: data/site-content.json (edit via /admin.html)
- Nikon Z8 scroll scene: assets/camera/ (100 pre-rendered frames) + assets/js/camera.js
- Photos: assets/portfolio/ (placeholder editorial images, replace with your own)

## v11 maintenance notes

- Content lives in data/site-content.json and is edited in the admin (admin.html). Publishing from the admin updates the live site within 1-2 minutes.
- Service/local pages (/<slug>/), accessibility/ and privacy/ are pre-rendered for Google and also update live from the JSON. After adding a page, renaming a slug or changing seo.siteUrl, run:  node tools/build_pages.js
- After editing assets/js/*.js or assets/css/style.css, run:  sh tools/minify.sh  (the site loads the .min files) and bump ?v= in tools/build_pages.js (V) before running the build.
- Responsive images: assets/portfolio/r/ + data/images.json. Images uploaded from the admin work without variants (served as uploaded).
- Analytics (GA4 / Meta Pixel) stay off until an ID is entered in the admin, and then only run after visitor consent.
- The admin GitHub token is stored only in the browser (localStorage) and is never committed.
