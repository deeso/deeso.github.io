(function () {
  const S = window.SITE || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
  };
  const linkBtn = (l, cls = "btn") =>
    `<a class="${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${ICONS[l.icon] || ICONS.link}${esc(l.label)}</a>`;

  // ---- Header / hero ----
  document.title = S.name ? `${S.name} — ${S.title || "Portfolio"}` : "Portfolio";
  $("brand").textContent = S.name || "";
  $("name").textContent = S.name || "";
  $("title").textContent = S.title || "";
  $("location").textContent = S.location || "";

  const initials = (S.name || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  if (S.photo) {
    const img = new Image();
    img.alt = S.name || "Profile photo";
    img.onload = () => { $("avatar").innerHTML = ""; $("avatar").appendChild(img); };
    img.onerror = () => { $("avatar").textContent = initials; };
    $("avatar").textContent = initials;
    img.src = S.photo;
  } else {
    $("avatar").textContent = initials;
  }

  const links = S.links || [];
  let actions = "";
  if (S.cv) actions += `<a class="btn btn-primary" href="${esc(S.cv)}" target="_blank" rel="noopener">${ICONS.file}Download CV</a>`;
  actions += links.map((l) => linkBtn(l)).join("");
  $("hero-actions").innerHTML = actions;

  if (S.cv) $("cv-link-2").href = S.cv; else $("cv-link-2").remove();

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
    document.querySelector('a[href="#patents"]')?.remove();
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
  $("footer-text").textContent = `© ${new Date().getFullYear()} ${S.name || ""}`;

  // ---- Mobile menu ----
  const menuBtn = $("menu-btn"), nav = $("nav-links");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  // ---- Theme toggle ----
  $("theme-btn").addEventListener("click", () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // ---- Jump to #section links once content is rendered ----
  if (location.hash.length > 1) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }

  // ---- Scroll reveal ----
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }
})();
