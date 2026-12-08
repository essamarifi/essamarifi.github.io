(function () {
  const p = window.PROFILE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (arr, fn) => (arr || []).map(fn).join("");
  const initials = p.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // Icons you can use in data.js -> expertise -> icon
  const ICONS = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 10v4M10 10v4"/>',
    wind: '<path d="M12 12v10"/><circle cx="12" cy="9" r="1.5"/><path d="M12 7.5V2M13.3 9.8l4.7 2.7M10.7 9.8 6 12.5"/>',
    gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r=".5"/><circle cx="16.5" cy="13" r=".5"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.bolt}</svg>`;

  // Identity
  document.querySelectorAll(".nm").forEach((el) => { el.textContent = p.name; });
  $("glance-sub").textContent = `${p.title} · ${p.location}`;
  $("tagline").textContent = p.tagline || p.name;
  $("title").textContent = p.title;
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
  const btn = (href, label, primary) => {
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="btn press${primary ? " primary" : ""}" href="${esc(href)}"${ext} title="${esc(p.name)} · ${esc(label)}">${esc(label)}</a>`;
  };
  const social = [
    L.linkedin && [L.linkedin, "LinkedIn"],
    L.researchgate && [L.researchgate, "ResearchGate"],
    L.github && [L.github, "GitHub"],
    L.cv && [L.cv, "Download CV"]
  ].filter(Boolean).map(([h, l]) => btn(h, l)).join("");
  const mail = L.email ? `mailto:${L.email}` : "";
  $("hero-cta").innerHTML = btn("#consult", "Request a consultation", true) + social;
  $("contact-cta").innerHTML = btn("#consult", "Request a consultation", true) + (mail ? btn(mail, `Email ${p.name}`) : "") + social;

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

  // Highlight current section in the menu
  const navLinks = [...document.querySelectorAll(".menu a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // Fade-in on scroll
  const reveal = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
})();
