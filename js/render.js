/* =========================================================================
   RENDER LOGIC
   You shouldn't need to edit this file for normal content updates —
   see js/data.js instead. This file just turns that data into HTML.
   ========================================================================= */

function renderHeader(activePage) {
  const mount = document.getElementById("site-header-mount");
  if (!mount) return;
  const nav = [
    { href: "index.html", icon: "", label: "Home", key: "home" },
    { href: "index.html#portfolio", icon: "", label: "Project Portfolio", key: "portfolio" },
    // Resume link hidden for now — uncomment to restore.
    // { href: "resume.html", icon: "", label: "Resume", key: "resume" },
    { href: SITE.meta.linkedin, icon: "", label: "LinkedIn", key: "linkedin", plain: true },
    { href: "mailto:" + SITE.meta.email, icon: "", label: "Email Me", key: "email", plain: true },
  ];

  mount.innerHTML = `
    <header class="site-header">
      <h1 class="site-title">⚙ ${SITE.meta.name} <span class="wip">| ${SITE.meta.role}${SITE.meta.wip ? " " + SITE.meta.wip : ""}</span></h1>
      <nav class="site-nav" aria-label="Primary">
        ${nav.map(item => `
          <a href="${item.href}"
             class="${item.key === activePage ? "active" : ""} ${item.plain ? "plain-link" : ""}"
             ${item.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
            ${item.icon ? item.icon + " " : ""}${item.label}
          </a>
        `).join("")}
      </nav>
      <div class="header-meta">
        <button type="button" class="theme-toggle" id="theme-toggle"></button>
        <span class="last-updated">Last updated: ${SITE.meta.lastUpdated}</span>
      </div>
    </header>
  `;

  const toggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const ICON_MOON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;
  const ICON_SUN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>`;
  const sync = () => {
    const light = root.dataset.theme === "light";
    // label shows the mode you'd switch to: moon = dark, sun = light
    toggle.innerHTML = light ? `${ICON_MOON}<span>Dark mode</span>` : `${ICON_SUN}<span>Light mode</span>`;
    toggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  };
  sync();
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    sync();
  });
}

function renderFooter() {
  const mount = document.getElementById("site-footer-mount");
  if (!mount) return;
  mount.innerHTML = `
    <footer class="site-footer">
      Made by ${SITE.meta.name}, ${new Date().getFullYear()}
    </footer>
  `;
}

/* ----------------------------- HOME PAGE ----------------------------- */

function renderHome() {
  const a = SITE.about;

  const photoEl = document.getElementById("profile-photo");
  photoEl.src = a.photo;
  photoEl.alt = a.photoCaption;
  photoEl.addEventListener("error", () => {
    photoEl.outerHTML = `<div class="thumb" style="height:220px;border:1px solid var(--panel-border);border-radius:var(--radius);">
      <span class="thumb-tag">photo not found</span>
    </div>`;
  });
  document.getElementById("photo-caption").textContent = a.photoCaption;
  document.getElementById("note-box").textContent = a.note;

  document.getElementById("about-bullets").innerHTML = a.bullets.map(b => `
    <li class="${b.icon ? "has-icon" : ""}">
      ${b.icon ? `<span class="item-icon">${b.icon}</span>` : ""}${b.html}
    </li>
  `).join("");

  document.getElementById("fun-bullets").innerHTML = a.funFacts.map(b => `
    <li class="${b.icon ? "has-icon" : ""}">
      ${b.icon ? `<span class="item-icon">${b.icon}</span>` : ""}${b.html}
    </li>
  `).join("");

  document.getElementById("skills-mount").innerHTML = SITE.skills.map(group => `
    <div class="skill-group">
      <div class="skill-group-title">${group.title}</div>
      <ul class="bullet-list">
        ${group.lines.map(line => `
          <li>${line.label ? `<span class="inline-label">${line.label}:</span> ` : ""}${line.value}</li>
          ${line.sub ? `<li class="sub-bullet"><span class="inline-label">${line.sub.label}:</span> ${line.sub.value}</li>` : ""}
        `).join("")}
      </ul>
    </div>
  `).join("");
}

/* --------------------------- BLUEPRINT THUMB --------------------------- */

function thumbHtml(project) {
  if (project.image) {
    return `<img src="${project.image}" alt="${project.title}">`;
  }
  return `<span class="thumb-icon" aria-hidden="true">${project.icon}</span>
          <span class="thumb-tag">render pending</span>`;
}

function tagPillsHtml(tags) {
  return `<div class="tag-row">${tags.map(t => {
    const c = colorForTag(t);
    return `<span class="tag-pill" style="background:${c.bg};color:${c.fg}">${t}</span>`;
  }).join("")}</div>`;
}

/* ------------------------------ PORTFOLIO ------------------------------ */

function renderPortfolio() {
  const grid = document.getElementById("gallery-grid");

  function cardEl(p) {
    const card = document.createElement("button");
    card.className = "project-card";
    card.innerHTML = `
      <div class="thumb">${thumbHtml(p)}</div>
      <div class="card-body">
        <div class="card-title">${p.icon ? p.icon + " " : ""}${p.title}</div>
        ${tagPillsHtml(p.tags)}
      </div>
    `;
    card.addEventListener("click", () => openProject(p));
    return card;
  }

  function openProject(p) {
    window.location.href = `project-detail.html?id=${p.id}`;
  }

  grid.innerHTML = "";
  SITE.projects.forEach(p => grid.appendChild(cardEl(p)));
}
