#!/usr/bin/env bash
# Regenerate sitemap.xml and robots.txt. publish.sh runs this on every publish.
# Lists the main pages plus the blog archive's posts and pages; tag,
# category and author listing pages are left out as thin duplicates.
set -euo pipefail
cd "$(dirname "$0")"
base="https://deeso.github.io"
today=$(date +%F)

pages=(index.html work.html papers.html books.html opportunities.html blog/index.html archive/index.html)
while IFS= read -r f; do pages+=("$f"); done < <(find blog -name '*.html' ! -name index.html | sort)
while IFS= read -r f; do pages+=("$f"); done < <(
  find archive/pages archive/posts -name '*.html' | grep -vE '^archive/posts/[0-9]{4}/index\.html$' | sort)

{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  for f in "${pages[@]}"; do
    [ -f "$f" ] || continue
    # Pretty URLs: drop index.html
    url="$base/${f%index.html}"
    # Last change: today if edited and uncommitted, else the last commit date
    if [ -n "$(git status --porcelain -- "$f")" ]; then mod=$today
    else mod=$(git log -1 --format=%cs -- "$f"); mod=${mod:-$today}; fi
    case "$f" in
      index.html) pri="1.0" ;;
      blog/*)     pri="0.7" ;;
      archive/*)  pri="0.5" ;;
      *)          pri="0.8" ;;
    esac
    printf '  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>\n' "$url" "$mod" "$pri"
  done
  echo '</urlset>'
} > sitemap.xml

cat > robots.txt <<ROBOTS
User-agent: *
Allow: /

Sitemap: $base/sitemap.xml
ROBOTS
