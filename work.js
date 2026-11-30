(function () {
  const { S, $, esc, linkBtn } = window.SiteUI;

  if (S.name) document.title = `Work history — ${S.name}`;
  const links = S.links || [];
  if (S.cv) $("cv-link").href = S.cv; else $("cv-link").remove();

  // ---- About ----
  $("about-text").innerHTML = (S.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("skills").innerHTML = (S.skills || []).map((s) => `<li>${esc(s)}</li>`).join("");

  // ---- Experience ----
  $("timeline").innerHTML = (S.experience || []).map((j) => `
    <li>
      <div class="job-head">
        <h3>${esc(j.role)}</h3>
        ${j.start || j.end ? `<span class="job-dates">${esc(j.start)}${j.start && j.end ? " – " : ""}${esc(j.end)}</span>` : ""}
      </div>
      <div class="job-company">${j.url ? `<a href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.company)}</a>` : esc(j.company)}</div>
      ${j.summary ? `<p class="muted" style="margin:.35rem 0 0">${esc(j.summary)}</p>` : ""}
      ${(j.highlights || []).length ? `<ul>${j.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
    </li>`).join("");

  const edu = S.education || [];
  if (edu.length) {
    $("education").innerHTML = edu.map((e) =>
      `<li><span><strong>${esc(e.degree)}</strong> · ${esc(e.school)}</span><span class="muted">${esc(e.year)}</span></li>`).join("");
  } else {
    $("education").previousElementSibling.remove();
    $("education").remove();
  }

  // ---- Projects with tag filter ----
  const projects = S.projects || [];
  const tags = [...new Set(projects.flatMap((p) => p.tags || []))].sort();
  let active = "All";

  function renderProjects() {
    const list = active === "All" ? projects : projects.filter((p) => (p.tags || []).includes(active));
    $("project-grid").innerHTML = list.map((p) => `
      <article class="card">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="card-links">
          ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Code →</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(p.demoLabel || (p.demo.startsWith("archive/") ? "Read post →" : "Live demo →"))}</a>` : ""}
        </div>
      </article>`).join("");
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b.dataset.tag === active));
  }
  if (tags.length > 1) {
    $("filters").innerHTML = ["All", ...tags].map((t) => `<button class="filter" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
    $("filters").addEventListener("click", (e) => {
      const b = e.target.closest(".filter");
      if (b) { active = b.dataset.tag; renderProjects(); }
    });
  }
  renderProjects();

  // ---- Patents ----
  const patents = S.patents || [];
  if (patents.length) {
    $("patent-grid").innerHTML = patents.map((p) => `
      <article class="card">
        <h3>${esc(p.title)}</h3>
        <div class="card-meta">${esc(p.number)}${p.granted ? " · granted " + esc(p.granted) : ""}${p.assignee ? " · " + esc(p.assignee) : ""}</div>
        <p>${esc(p.summary)}</p>
        ${p.url ? `<div class="card-links"><a href="${esc(p.url)}" target="_blank" rel="noopener">View patent →</a></div>` : ""}
      </article>`).join("");
  } else {
    $("patents").remove();
    document.querySelector('.jump-links a[href="#patents"]')?.remove();
  }

  // ---- Live GitHub repos (optional) ----
  if (S.githubUser) {
    fetch(`https://api.github.com/users/${encodeURIComponent(S.githubUser)}/repos?sort=updated&per_page=30`)
      .then((r) => (r.ok ? r.json() : []))
      .then((repos) => {
        const shown = repos.filter((r) => !r.fork).slice(0, S.githubRepoCount || 6);
        if (!shown.length) return;
        $("gh-grid").innerHTML = shown.map((r) => `
          <article class="card">
            <h3><a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a></h3>
            <p>${esc(r.description || "No description yet.")}</p>
            <div class="card-meta">${r.language ? esc(r.language) + " · " : ""}★ ${r.stargazers_count} · updated ${new Date(r.pushed_at).toLocaleDateString()}</div>
          </article>`).join("");
        $("gh-section").hidden = false;
      })
      .catch(() => {});
  }

  // ---- Contact / footer ----
  $("contact-links").innerHTML = links.map((l) => linkBtn(l)).join("");

  window.SiteUI.init();
})();
