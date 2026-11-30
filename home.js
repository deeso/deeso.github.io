// Minimal home page: name, title, a short intro and links out.
(function () {
  const { S, $, esc, ICONS, linkBtn } = window.SiteUI;

  $("name").textContent = S.name || "";
  $("title").textContent = S.title || "";
  $("intro").textContent = S.intro || "";

  const initials = (S.name || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  $("avatar").textContent = initials;
  if (S.photo) {
    const img = new Image();
    img.alt = S.name || "Profile photo";
    img.onload = () => { $("avatar").innerHTML = ""; $("avatar").appendChild(img); };
    img.src = S.photo;
  }

  let actions = "";
  if (S.cv) actions += `<a class="btn btn-primary" href="${esc(S.cv)}" target="_blank" rel="noopener">${ICONS.file}Download CV</a>`;
  actions += (S.links || []).filter((l) => l.url !== "archive/").map((l) => linkBtn(l)).join("");
  $("hero-actions").innerHTML = actions;

  window.SiteUI.init();
})();
