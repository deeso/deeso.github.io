// Shared helpers and page chrome (nav, theme, footer, scroll effects).
// Each page's own script renders its content, then calls SiteUI.init().
(function () {
  const S = window.SITE || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
  };

  const isExternal = (url) => /^https?:/.test(url);
  const linkBtn = (l, cls = "btn") =>
    `<a class="${cls}" href="${esc(l.url)}"${isExternal(l.url) ? ' target="_blank" rel="noopener"' : ""}>${ICONS[l.icon] || ICONS.link}${esc(l.label)}</a>`;

  // Site-wide navigation, shared by every page.
  const PAGES = [
    { href: "./", label: "Home" },
    { href: "work.html", label: "Work history" },
    { href: "papers.html", label: "Papers" },
    { href: "blog/", label: "Writing" },
    { href: "books.html", label: "Books" },
    { href: "opportunities.html", label: "Work with me" },
    { href: "archive/", label: "Archive" }
  ];

  function renderNav() {
    const nav = $("nav-links");
    if (!nav) return;
    // Path from the site root, so pages in subfolders (blog/) match too.
    const path = location.pathname.replace(/^\//, "").replace(/index\.html$/, "");
    const cur = path === "" ? "./" : path.startsWith("blog/") ? "blog/" : path;
    nav.innerHTML = PAGES.map((p) =>
      `<a href="${p.href}"${p.href === cur ? ' aria-current="page"' : ""}>${esc(p.label)}</a>`).join("") +
      '<button class="theme-btn" id="theme-btn" aria-label="Toggle dark mode">◐</button>';
  }

  function init() {
    renderNav();
    if ($("brand")) $("brand").textContent = S.name || "";
    if ($("footer-text")) $("footer-text").textContent = `© ${new Date().getFullYear()} ${S.name || ""}`;

    // Mobile menu
    const menuBtn = $("menu-btn"), nav = $("nav-links");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open);
      });
      nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });
    }

    // Theme toggle
    if ($("theme-btn")) {
      $("theme-btn").addEventListener("click", () => {
        const root = document.documentElement;
        const isDark = root.dataset.theme
          ? root.dataset.theme === "dark"
          : matchMedia("(prefers-color-scheme: dark)").matches;
        root.dataset.theme = isDark ? "light" : "dark";
        try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      });
    }

    // Jump to #section links once content is rendered
    if (location.hash.length > 1) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    }

    // Scroll reveal
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      }), { threshold: 0.1 });
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    }
  }

  window.SiteUI = { S, $, esc, ICONS, linkBtn, init };
})();
