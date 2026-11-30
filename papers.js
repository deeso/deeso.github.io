// Papers page: built from SITE.papers, grouped by "kind" in listed order.
(function () {
  const { S, $, esc } = window.SiteUI;
  if (S.name) document.title = `Papers — ${S.name}`;

  const papers = S.papers || [];
  const kinds = [...new Set(papers.map((p) => p.kind || "Papers"))];

  $("paper-groups").innerHTML = kinds.map((k) => `
    <section class="container section reveal">
      <h2>${esc(k)}</h2>
      <ol class="papers">
        ${papers.filter((p) => (p.kind || "Papers") === k).map((p) => `
          <li class="paper">
            <span class="paper-year">${esc(p.year)}</span>
            <div>
              <h3>${esc(p.title)}</h3>
              ${p.authors ? `<p class="paper-meta">${esc(p.authors)}</p>` : ""}
              <p class="paper-meta"><em>${esc(p.venue)}</em></p>
              ${p.award ? `<span class="tag award">${esc(p.award)}</span>` : ""}
              ${(p.links || []).length ? `<div class="card-links">${p.links.map((l) =>
                `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} →</a>`).join("")}</div>` : ""}
            </div>
          </li>`).join("")}
      </ol>
    </section>`).join("");

  window.SiteUI.init();
})();
