#!/bin/sh
# Copies the website into ./public and turns the counter on.
set -e
cd "$(dirname "$0")"
mkdir -p public/fonts public/privacy/fonts public/numbers
cp numbers/* public/numbers/
cp ../site/index.html ../site/core.js ../site/panel.js ../site/proof.js _headers public/
cp pages/_worker.js pages/_routes.json ../site/404.html ../site/share.png public/
cp ../site/fonts/* public/fonts/
cp ../privacy/fonts/* public/privacy/fonts/
cp ../privacy/index.html public/privacy/index.html
sed "s|const STATS_URL='';|const STATS_URL='/api/stats';|" ../site/app.js > public/app.js
grep -q "const STATS_URL='/api/stats'" public/app.js
# This line only matters for the preview on claude.ai.
for f in public/index.html public/privacy/index.html; do grep -v 'name="claude:search"' "$f" > public/tmp && mv public/tmp "$f"; done
echo "Ready in deploy/public"
