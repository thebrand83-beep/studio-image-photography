#!/bin/sh
# Minify the site assets (sources stay editable). Run from the repo root: sh tools/minify.sh
set -e
for f in app camera page analytics; do npx -y esbuild@0.24.0 assets/js/$f.js --minify --target=es2017 --log-level=warning --outfile=assets/js/$f.min.js; done
npx -y esbuild@0.24.0 assets/css/style.css --minify --log-level=warning --outfile=assets/css/style.min.css
