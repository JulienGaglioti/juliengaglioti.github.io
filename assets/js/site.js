// Shared header, footer and game cards.
// Each page sets <body data-page="..." data-root="..."> :
//   data-page: which nav link is highlighted (home, about, professional, personal, jams, cv)
//   data-root: path back to the site's root ("" for top-level pages, "../" for pages inside /games)

(function () {
  const body = document.body;
  const root = body.dataset.root || "";
  const current = body.dataset.page || "";

  // Contact links shown as icons next to the name.
  // Leave a value empty ("") to hide that icon.
  const CONTACT = {
    email: "gaglioti.julien@gmail.com",
    linkedin: "https://www.linkedin.com/in/julien-gaglioti/",
    itch: "https://juliengaglioti.itch.io/",
    discord: "juliensol" // Discord username: the icon copies it
  };

  const ICONS = {
    // Tabler Icons (MIT)
    email: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z"/><path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 2a5 5 0 0 1 5 5v10a5 5 0 0 1 -5 5h-10a5 5 0 0 1 -5 -5v-10a5 5 0 0 1 5 -5zm-9 8a1 1 0 0 0 -1 1v5a1 1 0 0 0 2 0v-5a1 1 0 0 0 -1 -1m6 0a3 3 0 0 0 -1.168 .236l-.125 .057a1 1 0 0 0 -1.707 .707v5a1 1 0 0 0 2 0v-3a1 1 0 0 1 2 0v3a1 1 0 0 0 2 0v-3a3 3 0 0 0 -3 -3m-6 -3a1 1 0 0 0 -.993 .883l-.007 .127a1 1 0 0 0 1.993 .117l.007 -.127a1 1 0 0 0 -1 -1"/></svg>',
    // Simple Icons (CC0)
    itch: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612-3.253-.114-5.508-.134-8.87-.133-3.362 0-7.945.053-8.87.133zm6.376 6.477a2.74 2.74 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.786 2.786 0 0 1-1.95-.795c-.182-.178-.32-.37-.446-.59-.127.222-.303.412-.486.59a2.788 2.788 0 0 1-1.95.795c-.092 0-.187-.025-.264-.052-.107 1.113-.152 2.176-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85 1.952.454 5.545.662 9.15.663 3.605 0 7.198-.21 9.15-.664 1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004c-.016-.775-.06-1.838-.168-2.95-.077.026-.172.052-.263.052a2.788 2.788 0 0 1-1.95-.795c-.184-.178-.36-.368-.486-.59-.127.22-.265.412-.447.59a2.786 2.786 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.74 2.74 0 0 1-.468-.602 2.738 2.738 0 0 1-.463.602 2.787 2.787 0 0 1-1.95.794h-.16a2.787 2.787 0 0 1-1.95-.793 2.738 2.738 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953.687-.072 1.406-.108 2.125-.107.72 0 1.438.035 2.125.107.873-.953 1.578-.95 2.372-.953.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07-2.03-.075-3.156-1.55-3.156-3.025-1.124.184-2.436.276-3.748.277-1.312 0-2.624-.093-3.748-.277 0 1.475-1.125 2.95-3.156 3.026-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714c-.002.002-2.14 1.964-2.523 2.662l1.4-.056v1.22c0 .056.56.033 1.123.007.562.026 1.124.05 1.124-.008v-1.22l1.4.055C14.138 14.677 12 12.713 12 12.713z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
  };

  const visibleGames = GAMES.filter(g => !g.hidden);

  const navLinks = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About me", href: "about.html" },
    { id: "professional", label: "Professional", href: "professional.html", menu: "professional" },
    { id: "personal", label: "Personal", href: "personal.html", menu: "personal" },
    { id: "jams", label: "Jams", href: "jams.html", menu: "jams" },
    { id: "cv", label: "CV", href: "cv.html" }
  ];

  // Header
  const header = document.querySelector("[data-header]");
  if (header) {
    const icons = [];
    if (CONTACT.email) icons.push(`<button type="button" class="icon-link" data-copy="${CONTACT.email}" data-copied="Email copied" title="Copy email: ${CONTACT.email}" aria-label="Copy email address">${ICONS.email}</button>`);
    if (CONTACT.linkedin) icons.push(`<a class="icon-link" href="${CONTACT.linkedin}" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn">${ICONS.linkedin}</a>`);
    if (CONTACT.itch) icons.push(`<a class="icon-link" href="${CONTACT.itch}" target="_blank" rel="noopener" title="itch.io" aria-label="itch.io">${ICONS.itch}</a>`);
    if (CONTACT.discord) icons.push(`<button type="button" class="icon-link" data-copy="${CONTACT.discord}" data-copied="Discord username copied" title="Discord: ${CONTACT.discord} (click to copy)" aria-label="Copy Discord username">${ICONS.discord}</button>`);

    const links = navLinks.filter(l => !l.menu || visibleGames.some(g => g.section === l.menu)).map(l => {
      const cls = l.id === current ? ' class="active"' : "";
      if (!l.menu) return `<a href="${root}${l.href}"${cls}>${l.label}</a>`;
      const games = visibleGames.filter(g => g.section === l.menu)
        .map(g => `<a href="${root}${g.page}">${g.title}</a>`).join("");
      return `
        <div class="nav-item">
          <a href="${root}${l.href}"${cls}>${l.label}</a>
          <button type="button" class="menu-toggle" aria-expanded="false" aria-label="Show ${l.label} games">${ICONS.chevron}</button>
          <div class="menu">${games}</div>
        </div>`;
    }).join("");

    header.innerHTML = `
      <div class="wrap">
        <div class="brand">
          <a class="site-name" href="${root}index.html">Julien Gaglioti</a>
          <div class="icon-links">${icons.join("")}</div>
        </div>
        <nav class="site-nav">${links}</nav>
      </div>`;

    // Dropdown arrows: click to open (needed on phones, where there is no hover)
    header.querySelectorAll(".menu-toggle").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const item = btn.closest(".nav-item");
        const open = !item.classList.contains("open");
        header.querySelectorAll(".nav-item.open").forEach(i => {
          i.classList.remove("open");
          i.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
        });
        if (open) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
    document.addEventListener("click", () => {
      header.querySelectorAll(".nav-item.open").forEach(i => i.classList.remove("open"));
    });
  }

  // Copy email to the clipboard instead of opening a mail app
  document.querySelectorAll("[data-copy]").forEach(el => {
    el.addEventListener("click", () => {
      const text = el.dataset.copy;
      const done = () => {
        el.classList.add("copied");
        setTimeout(() => el.classList.remove("copied"), 1500);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => {});
    });
  });

  // Footer
  const footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="wrap">
        <span>© ${new Date().getFullYear()} Julien Gaglioti</span>
        <span class="footer-links">
          <span class="email">${CONTACT.email}</span>
          <a href="${CONTACT.linkedin}">LinkedIn</a>
          <a href="${CONTACT.itch}">itch.io</a>
        </span>
      </div>`;
  }


  // Image viewer: pictures with class "zoom" open on top of the page
  const zooms = document.querySelectorAll("a.zoom");
  if (zooms.length) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
    document.body.appendChild(box);
    const big = box.querySelector("img");
    const close = () => { box.classList.remove("open"); big.src = ""; document.body.style.overflow = ""; };
    zooms.forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      big.src = a.getAttribute("href");
      big.alt = (a.querySelector("img") || {}).alt || "";
      box.classList.add("open");
      document.body.style.overflow = "hidden";
    }));
    box.addEventListener("click", e => { if (e.target !== big) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  // Game cards: any element with data-cards="professional" (or personal / jams)
  document.querySelectorAll("[data-cards]").forEach(el => {
    const section = el.dataset.cards;
    const list = visibleGames.filter(g => g.section === section);
    const box = el.closest(".section");
    if (!list.length && box) { box.hidden = true; return; }
    el.innerHTML = list
      .map(g => {
        const img = g.image
          ? `<img class="card-img" src="${root}${g.image}" alt="${g.title}">`
          : `<div class="placeholder">${g.title} — image</div>`;
        return `
          <a class="card" href="${root}${g.page}">
            ${img}
            <div class="card-body">
              <h3>${g.title}</h3>
              <div class="card-meta">${g.meta}</div>
              <p>${g.summary}</p>
            </div>
          </a>`;
      })
      .join("");
  });
})();
