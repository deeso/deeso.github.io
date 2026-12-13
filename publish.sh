#!/usr/bin/env bash
# Publish the site: bump the asset version (so browsers fetch fresh CSS/JS
# instead of cached copies), then commit and push to GitHub Pages.
# Usage: ./publish.sh "What changed"
set -euo pipefail
cd "$(dirname "$0")"

msg="${1:-Update site}"
v=$(date +%Y%m%d%H%M)
perl -pi -e 's#(href|src)="([a-z-]+\.(?:css|js))(\?v=[^"]*)?"#$1="$2?v='"$v"'"#g' *.html blog/*.html

./make-sitemap.sh

git add -A
git commit -m "$msg"
git push
echo "Pushed. GitHub Pages usually updates within a minute: https://deeso.github.io"
