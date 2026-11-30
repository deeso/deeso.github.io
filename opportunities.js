(function () {
  const { S, $, esc, linkBtn } = window.SiteUI;
  const C = S.connect || {};

  if (S.name) document.title = `Opportunities, Outreach & Mentorship — ${S.name}`;
  $("intro").textContent = C.intro || "";
  $("cta").textContent = C.cta || "";

  $("connect-sections").innerHTML = (C.sections || []).map((sec) => `
    <section id="${esc(sec.id)}" class="container section reveal">
      <h2>${esc(sec.title)}</h2>
      ${sec.lead ? `<p class="muted">${esc(sec.lead)}</p>` : ""}
      <div class="grid">
        ${(sec.items || []).map((it) => `
          <article class="card">
            <h3>${esc(it.title)}</h3>
            <p>${esc(it.text)}</p>
            ${it.link ? `<div class="card-links"><a href="${esc(it.link.url)}">${esc(it.link.label)}</a></div>` : ""}
          </article>`).join("")}
      </div>
    </section>`).join("");

  // Contact: LinkedIn first, plus a way back to the main site
  const links = (S.links || []).filter((l) => l.icon === "linkedin");
  links.push({ label: "Back to home", url: "./", icon: "link" });
  $("contact-links").innerHTML = links.map((l) => linkBtn(l)).join("");

  window.SiteUI.init();
})();
