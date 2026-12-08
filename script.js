(function () {
  const p = window.PROFILE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (arr, fn) => (arr || []).map(fn).join("");
  const initials = p.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // Identity
  $("monogram").textContent = initials;
  $("mark-name").textContent = p.name;
  $("name").textContent = p.name;
  $("title").textContent = p.title;
  $("headline").textContent = p.headline;
  $("location").textContent = p.location;
  $("intro").textContent = p.intro;
  $("year").textContent = new Date().getFullYear();
  $("foot-name").textContent = p.name;
  $("portrait").innerHTML = p.photo
    ? `<img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}">`
    : `<span>${esc(initials)}</span>`;

  // At a glance
  $("glance").innerHTML = list(p.glance, (g) => `<div><dt>${esc(g.label)}</dt><dd>${esc(g.value)}</dd></div>`);

  // Calls to action
  const L = p.links || {};
  const links = [
    L.email && [`mailto:${L.email}`, "Get in touch", "primary"],
    L.linkedin && [L.linkedin, "LinkedIn"],
    L.researchgate && [L.researchgate, "ResearchGate"],
    L.github && [L.github, "GitHub"],
    L.cv && [L.cv, "Download CV"]
  ].filter(Boolean);
  const cta = links.map(([href, label, kind]) => {
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="btn ${kind || ""}" href="${esc(href)}"${ext}>${esc(label)}</a>`;
  }).join("");
  $("hero-cta").innerHTML = cta;
  $("contact-cta").innerHTML = cta;

  // Stats
  $("stats").innerHTML = list(p.stats, (s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`);

  // Profile
  $("about").innerHTML = list([].concat(p.about || []), (para) => `<p>${esc(para)}</p>`);

  // Expertise
  $("expertise-list").innerHTML = list(p.expertise, (e, i) => `
    <article class="exp-card">
      <span class="exp-num">${String(i + 1).padStart(2, "0")}</span>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.text)}</p>
    </article>`);

  // Experience
  $("exp").innerHTML = list(p.experience, (e) => `
    <li>
      <div class="t-meta">
        <span class="t-period">${esc(e.period)}</span>
        <span class="t-loc">${esc(e.location)}</span>
      </div>
      <div class="t-body">
        <p class="t-company">${esc(e.company)}</p>
        <h3>${esc(e.role)}</h3>
        ${(e.points || []).length ? `<ul>${list(e.points, (pt) => `<li>${esc(pt)}</li>`)}</ul>` : ""}
      </div>
    </li>`);

  // Projects
  $("proj").innerHTML = list(p.projects, (pr) => `
    <article class="project">
      <p class="t-company">${esc(pr.org)}</p>
      <h3>${pr.link ? `<a href="${esc(pr.link)}" target="_blank" rel="noopener">${esc(pr.title)}</a>` : esc(pr.title)}</h3>
      <p>${esc(pr.description)}</p>
      <ul class="tags">${list(pr.tags, (t) => `<li>${esc(t)}</li>`)}</ul>
    </article>`);

  // Education
  $("edu").innerHTML = list(p.education, (e) => `
    <li>
      <span class="e-period">${esc(e.period)}</span>
      <div>
        <h3>${esc(e.school)}</h3>
        <p>${esc(e.degree)}</p>
        <p class="e-place">${esc(e.place)}</p>
      </div>
    </li>`);

  // Languages
  $("langs").innerHTML = list(p.languages, (l) => `
    <li>
      <span class="l-name">${esc(l.name)}</span>
      <span class="l-dots" aria-label="${esc(l.note)}">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= l.level ? "on" : ""}"></i>`).join("")}</span>
      <span class="l-note">${esc(l.note)}</span>
    </li>`);

  // Certifications (hidden when empty)
  if ((p.certifications || []).length) {
    $("certs").innerHTML = list(p.certifications, (c) => `<li><strong>${esc(c.name)}</strong><span>${esc(c.issuer)} · ${esc(c.year)}</span></li>`);
  } else {
    $("certs").hidden = true;
    $("certs-head").hidden = true;
  }

  // Theme toggle (remembered per browser)
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (_) {}
  $("theme").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
  });

  // Active nav link + reveal on scroll
  const navLinks = [...document.querySelectorAll(".menu a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  const reveal = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("in")), { threshold: 0.08 });
  document.querySelectorAll(".section, .stats").forEach((el) => reveal.observe(el));
})();
