(function () {
  const p = window.PROFILE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (arr, fn) => (arr || []).map(fn).join("");
  const initials = p.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Icons (expertise icons can be used in data.js -> expertise -> icon)
  const ICONS = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 10v4M10 10v4"/>',
    wind: '<path d="M12 12v10"/><circle cx="12" cy="9" r="1.5"/><path d="M12 7.5V2M13.3 9.8l4.7 2.7M10.7 9.8 6 12.5"/>',
    gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r=".5"/><circle cx="16.5" cy="13" r=".5"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
    flask: '<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4A1.5 1.5 0 0 0 20 19l-6-10V3"/><path d="M7 15h10"/>',
    cap: '<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.bolt}</svg>`;

  // The pages of the site, in order (label, dock icon, dock colour, short description)
  const PAGES = [
    { id: "home", label: "Home", icon: "home", color: "#ff9f0a", text: "" },
    { id: "consult", label: "Consult", icon: "chat", color: "#30d158", text: "Send your electrical issue or idea." },
    { id: "profile", label: "Profile", icon: "user", color: "#0a84ff", text: `Who ${p.name} is and what drives the work.` },
    { id: "expertise", label: "Expertise", icon: "bolt", color: "#5e5ce6", text: "Power electronics, storage, testing and more." },
    { id: "experience", label: "Experience", icon: "case", color: "#bf5af2", text: "KEMA Labs, ENERCON, TU/e, ABB and more." },
    { id: "research", label: "Research", icon: "flask", color: "#ff375f", text: "Battery systems and state estimation." },
    { id: "education", label: "Education", icon: "cap", color: "#40c8e0", text: "Five universities, six languages." },
    { id: "contact", label: "Contact", icon: "mail", color: "#ffb340", text: "Email, LinkedIn and ResearchGate." }
  ];
  const href = (id) => (id === "home" ? "#/" : `#/${id}`);

  // Brand: the Arificom "power wordmark" (letters follow the text colour, sparks use the accent colour)
  const brand = p.brand || p.name;
  const LOGO = `<svg class="logo-svg" viewBox="14 14 326 96" role="img" aria-label="${esc(brand)}"><title>${esc(brand)}</title>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8">
      <g class="ink"><circle cx="42" cy="64" r="20"/><path d="M62 44V84"/><path d="M80 84V44M80 64A20 20 0 0 1 100 44"/><path d="M116 50V84"/>
      <path d="M134 84V40A12 12 0 0 1 146 28H150M124 50H146"/><path d="M162 50V84"/><path d="M208.1 49.9A20 20 0 1 0 208.1 78.1"/>
      <path d="M228 48A20 20 0 1 0 252 48"/><path d="M276 84V58A14 14 0 0 1 304 58V84M304 58A14 14 0 0 1 332 58V84"/></g>
      <g class="spark"><path d="M240 36V62"/><polyline points="119,20 112,32 120,32 113,42" stroke-width="4"/><polyline points="165,20 158,32 166,32 159,42" stroke-width="4"/>
      <path d="M22 102C40 94 52 94 70 102S100 110 118 102S148 94 166 102S196 110 214 102S244 94 262 102S292 110 310 102S330 96 336 100" stroke-width="3"/></g>
    </g></svg>`;
  document.querySelectorAll(".logo").forEach((el) => { el.innerHTML = LOGO; });
  document.querySelectorAll(".bn").forEach((el) => { el.textContent = brand; });
  document.querySelectorAll(".bl").forEach((el) => { el.textContent = p.brandLine || p.title; });

  // Identity
  document.querySelectorAll(".nm").forEach((el) => { el.textContent = p.name; });
  $("glance-sub").textContent = `${p.title} · ${p.location}`;
  $("tagline").textContent = p.tagline || p.name;
  $("headline").textContent = p.headline;
  $("intro").textContent = p.intro;
  $("year").textContent = new Date().getFullYear();
  $("portrait").innerHTML = p.photo
    ? `<img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}">`
    : `<span role="img" aria-label="${esc(p.name)}">${esc(initials)}</span>`;

  // At a glance
  $("glance").innerHTML = list(p.glance, (g) => `<div><dt>${esc(g.label)}</dt><dd>${esc(g.value)}</dd></div>`);

  // Buttons
  const L = p.links || {};
  const btn = (url, label, primary) => {
    const ext = /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="btn press${primary ? " primary" : ""}" href="${esc(url)}"${ext} title="${esc(brand)} · ${esc(label)}">${esc(label)}</a>`;
  };
  const social = [
    L.linkedin && [L.linkedin, "LinkedIn"],
    L.researchgate && [L.researchgate, "ResearchGate"],
    L.github && [L.github, "GitHub"],
    L.cv && [L.cv, "Download CV"]
  ].filter(Boolean).map(([h, l]) => btn(h, l)).join("");
  const mail = L.email ? `mailto:${L.email}` : "";
  $("hero-cta").innerHTML = btn("#/consult", "Request a consultation", true) + btn("#/profile", "Discover more") + social;
  $("contact-cta").innerHTML = btn("#/consult", "Request a consultation", true) + (mail ? btn(mail, `Email ${brand}`) : "") + social;

  // Top menu, dock and "Explore" cards — all built from PAGES
  $("menu").innerHTML = list(PAGES.slice(1), (pg) => `<a href="${href(pg.id)}" data-page="${pg.id}">${esc(pg.label)}</a>`);
  $("dock").innerHTML = list(PAGES, (pg) => `
    <a href="${href(pg.id)}" data-page="${pg.id}" style="--c:${pg.color}" aria-label="${esc(pg.label)}">
      ${icon(pg.icon)}<span class="tip">${esc(pg.label)}</span>
    </a>`);
  $("explore").innerHTML = list(PAGES.slice(1), (pg) => `
    <a class="tile glass press reveal" href="${href(pg.id)}" style="--c:${pg.color}">
      <span class="app-icon">${icon(pg.icon)}</span>
      <strong>${esc(pg.label)}</strong>
      <span>${esc(pg.text)}</span>
    </a>`);

  // Previous / next buttons at the bottom of each page
  PAGES.forEach((pg, i) => {
    if (i === 0) return;
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    const nav = document.createElement("nav");
    nav.className = "pager";
    nav.innerHTML =
      `<a class="btn press" href="${href(prev.id)}">← ${esc(prev.label)}</a>` +
      (next ? `<a class="btn press primary" href="${href(next.id)}">${esc(next.label)} →</a>` : `<a class="btn press primary" href="#/">Back to home</a>`);
    $(pg.id).appendChild(nav);
  });

  // Consultation form — sends the request by email via FormSubmit (no server needed)
  const C = p.consult || {};
  const form = $("consult-form");
  if (C.email) form.action = `https://formsubmit.co/${C.email}`;
  $("consult-heading").textContent = C.heading || "Request a consultation.";
  $("consult-text").textContent = C.text || "";
  $("services").innerHTML = list(C.services, (s) => `<li>${esc(s)}</li>`);
  $("topic").innerHTML = list(C.topics, (t) => `<option>${esc(t)}</option>`);
  // Company name is only needed for companies
  const company = $("company");
  const syncType = () => {
    const isCompany = form.client_type.value === "Company";
    $("company-field").hidden = !isCompany;
    company.required = isCompany;
    if (!isCompany) company.value = "";
  };
  form.querySelectorAll('[name="client_type"]').forEach((r) => r.addEventListener("change", syncType));
  syncType();
  // One request per visitor per 24 hours.
  // After a successful send, FormSubmit returns here with ?sent=1 — remember it in this browser.
  const KEY = "consultSentAt", DAY = 24 * 60 * 60 * 1000;
  const params = new URLSearchParams(location.search);
  if (params.has("sent")) {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (_) {}
    params.delete("sent");
    history.replaceState(null, "", location.pathname + (params.toString() ? "?" + params : "") + location.hash);
  }
  let sentAt = 0;
  try { sentAt = Number(localStorage.getItem(KEY)) || 0; } catch (_) {}
  const lockForm = () => {
    form.classList.add("done");
    form.querySelectorAll("input, select, textarea, button").forEach((el) => { el.disabled = true; });
    $("sent").hidden = false;
  };
  if (sentAt && Date.now() - sentAt < DAY) lockForm();
  // Block double-clicks while the request is being sent
  form.addEventListener("submit", (ev) => {
    if (form.classList.contains("done") || form.dataset.sending) { ev.preventDefault(); return; }
    form.dataset.sending = "1";
    $("send").textContent = "Sending…";
    setTimeout(() => { $("send").disabled = true; }, 0);
  });

  // Stats
  $("stats").innerHTML = list(p.stats, (s) => `<div class="stat glass press"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`);

  // Profile
  $("about").innerHTML = list([].concat(p.about || []), (para) => `<p>${esc(para)}</p>`);

  // Expertise
  $("expertise-list").innerHTML = list(p.expertise, (e) => `
    <article class="exp-card glass press reveal">
      <div class="exp-icon">${icon(e.icon)}</div>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.text)}</p>
    </article>`);

  // Experience
  $("exp").innerHTML = list(p.experience, (e) => `
    <li class="job glass press reveal">
      <div>
        <p class="job-when">${esc(e.period)}</p>
        <p class="job-where">${esc(e.location)}</p>
      </div>
      <div>
        <p class="job-company">${esc(e.company)}</p>
        <h3>${esc(e.role)}</h3>
        ${(e.points || []).length ? `<ul>${list(e.points, (pt) => `<li>${esc(pt)}</li>`)}</ul>` : ""}
      </div>
    </li>`);

  // Projects
  $("proj").innerHTML = list(p.projects, (pr) => `
    <article class="project glass press reveal">
      <p class="job-company">${esc(pr.org)}</p>
      <h3>${pr.link ? `<a href="${esc(pr.link)}" target="_blank" rel="noopener">${esc(pr.title)}</a>` : esc(pr.title)}</h3>
      <p>${esc(pr.description)}</p>
      <ul class="tags">${list(pr.tags, (t) => `<li>${esc(t)}</li>`)}</ul>
    </article>`);

  // Education
  $("edu").innerHTML = list(p.education, (e) => `
    <li>
      <span class="edu-when">${esc(e.period)}</span>
      <div>
        <h3>${esc(e.school)}</h3>
        <p>${esc(e.degree)} · ${esc(e.place)}</p>
      </div>
    </li>`);

  // Languages (level 1–5 shown as a bar)
  $("langs").innerHTML = list(p.languages, (l) => `
    <li>
      <span class="l-name">${esc(l.name)}</span>
      <span class="l-bar" aria-label="${esc(l.note)}"><i style="width:${Math.max(0, Math.min(5, l.level)) * 20}%"></i></span>
      <span class="l-note">${esc(l.note)}</span>
    </li>`);

  // Certifications (hidden when empty)
  if ((p.certifications || []).length) {
    $("certs").innerHTML = list(p.certifications, (c) => `<li><strong>${esc(c.name)}</strong><span>${esc(c.issuer)} · ${esc(c.year)}</span></li>`);
  } else {
    $("certs").hidden = true;
    $("certs-head").hidden = true;
  }

  // iOS-style theme switch (remembered per browser)
  const root = document.documentElement;
  const sw = $("theme");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const sync = () => sw.setAttribute("aria-checked", String(isDark()));
  sync();
  sw.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
    sync();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sync);

  // Fade-in on scroll
  const reveal = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  // ---------- Pages: one section at a time (#/consult, #/experience, ...) ----------
  const baseTitle = document.title;
  const showPage = () => {
    let id = location.hash.replace(/^#\/?/, "") || "home";
    const pg = PAGES.find((x) => x.id === id) || PAGES[0];
    id = pg.id;
    document.querySelectorAll(".page").forEach((s) => {
      const on = s.id === id;
      s.hidden = !on;
      if (on) { s.classList.remove("enter"); void s.offsetWidth; s.classList.add("enter"); }
    });
    document.querySelectorAll("[data-page]").forEach((a) => a.classList.toggle("active", a.dataset.page === id));
    document.title = id === "home" ? baseTitle : `${pg.label} · ${brand}`;
    window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", showPage);
  showPage();

  // ---------- iOS-style dock: icons swell in a wave under the pointer ----------
  const dock = $("dock");
  const items = [...dock.querySelectorAll("a")];
  if (canHover && !calm) {
    dock.addEventListener("mousemove", (e) => {
      items.forEach((it) => {
        const r = it.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const s = d < 160 ? 1 + 0.6 * Math.cos((d / 160) * (Math.PI / 2)) : 1;
        it.style.setProperty("--s", s.toFixed(3));
      });
    });
    dock.addEventListener("mouseleave", () => items.forEach((it) => it.style.setProperty("--s", 1)));
  }
  // Little "app launch" bounce on tap
  items.forEach((it) => it.addEventListener("click", () => {
    it.classList.remove("bounce"); void it.offsetWidth; it.classList.add("bounce");
  }));

  // ---------- Hero: soft light that follows the pointer ----------
  const hero = $("hero");
  if (canHover && !calm) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
      hero.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -3}deg`);
      hero.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 3}deg`);
    });
    hero.addEventListener("pointerleave", () => { hero.style.setProperty("--rx", "0deg"); hero.style.setProperty("--ry", "0deg"); });
  }
})();
