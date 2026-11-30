// Books page: reads each gist in SITE.booklists live, so editing the gist
// updates this page without a commit (GitHub caches raw gists ~5 minutes).
(function () {
  const { S, $, esc } = window.SiteUI;
  const lists = S.booklists || [];
  if (S.name) document.title = `Books — ${S.name}`;

  const ITEM = /^\s*([a-z0-9]{1,2}|-)[.)]\s*(.+?)\s*$/i;
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 24);

  // Small edit distance, so near-duplicates ("Extreme Onership") collapse.
  function close(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 2) return false;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length] <= 2;
  }

  function parse(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const cats = [];
    for (const line of lines) {
      const m = line.match(ITEM);
      if (!m) { cats.push({ name: line, books: [] }); continue; }
      if (!cats.length) cats.push({ name: "Books", books: [] });
      let name = m[2], note = "";
      const draft = m[1] === "-"; // "-." items are quick notes; prefer a lettered copy
      const pm = name.match(/^\(([^)]*)\)\s*(.+)$/);
      if (pm) { note = pm[1]; name = pm[2]; }
      const cat = cats[cats.length - 1];
      const key = norm(name);
      const dup = cat.books.find((b) => close(b.key, key));
      if (dup) { if (dup.draft && !draft) Object.assign(dup, { name, note, key, draft }); continue; }
      cat.books.push({ name, note, key, draft });
    }
    return { cats: cats.filter((c) => c.books.length) };
  }

  const search = (name) => `https://openlibrary.org/search?q=${encodeURIComponent(name)}`;

  function render(list, src) {
    return `
      <div class="book-cats">
        ${list.cats.map((c) => `
          <article class="book-cat">
            <h3>${esc(c.name)}</h3>
            <ol>${c.books.map((b) => `
              <li><a href="${search(b.name)}" target="_blank" rel="noopener">${esc(b.name)}</a>${b.note ? `<span class="book-note">${esc(b.note)}</span>` : ""}</li>`).join("")}
            </ol>
          </article>`).join("")}
      </div>
      <p class="muted source-note">Kept as a <a href="${esc(src)}" target="_blank" rel="noopener">GitHub gist</a>; this page reads it live.</p>`;
  }

  Promise.all(lists.map((l) => {
    const raw = `https://gist.githubusercontent.com/${l.user}/${l.gist}/raw/${l.file || ""}`;
    const page = `https://gist.github.com/${l.user}/${l.gist}`;
    return fetch(raw, { cache: "no-cache" })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((t) => ({ list: { title: l.title || "", ...parse(t) }, page }))
      .catch(() => ({ error: true, page }));
  })).then((results) => {
    const ok = results.filter((r) => !r.error);
    if (ok.length === 1 && ok[0].list.title) $("books-title").textContent = ok[0].list.title;
    $("book-lists").innerHTML = results.map((r, i) => r.error
      ? `<p class="muted">Couldn't load this list. <a href="${esc(r.page)}" target="_blank" rel="noopener">Read it on GitHub →</a></p>`
      : `${ok.length > 1 ? `<h2>${esc(r.list.title)}</h2>` : ""}${render(r.list, r.page)}`).join("");
    $("books-status").remove();
  });

  window.SiteUI.init();
})();
