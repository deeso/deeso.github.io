// Writing page: built from SITE.posts, newest first.
(function () {
  const { S, $, esc } = window.SiteUI;
  if (S.name) document.title = `Writing — ${S.name}`;

  const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  const posts = [...(S.posts || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  $("post-list").innerHTML = posts.length ? posts.map((p) => `
    <li class="paper">
      <span class="paper-year">${esc((p.date || "").slice(0, 4))}</span>
      <div>
        <h3><a href="${esc(p.url)}">${esc(p.title)}</a></h3>
        <p class="paper-meta">${esc(fmt(p.date))}${p.readTime ? ` · ${esc(p.readTime)}` : ""}</p>
        ${p.summary ? `<p class="post-summary">${esc(p.summary)}</p>` : ""}
      </div>
    </li>`).join("") : `<li class="muted">No posts yet.</li>`;

  window.SiteUI.init();
})();
