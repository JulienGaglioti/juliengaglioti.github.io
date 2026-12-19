// Shared header, footer and game cards.
// Each page sets <body data-page="..." data-root="..."> :
//   data-page: which nav link is highlighted (home, about, professional, personal, jams, cv)
//   data-root: path back to the site's root ("" for top-level pages, "../" for pages inside /games)

(function () {
  const body = document.body;
  const root = body.dataset.root || "";
  const current = body.dataset.page || "";

  const navLinks = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About me", href: "about.html" },
    { id: "professional", label: "Professional", href: "professional.html" },
    { id: "personal", label: "Personal", href: "personal.html" },
    { id: "jams", label: "Jams", href: "jams.html" },
    { id: "cv", label: "CV", href: "cv.html" }
  ];

  // Header
  const header = document.querySelector("[data-header]");
  if (header) {
    const links = navLinks
      .map(l => `<a href="${root}${l.href}"${l.id === current ? ' class="active"' : ""}>${l.label}</a>`)
      .join("");
    header.innerHTML = `
      <div class="wrap">
        <a class="site-name" href="${root}index.html">Julien Gaglioti</a>
        <nav class="site-nav">${links}</nav>
      </div>`;
  }

  // Footer
  const footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="wrap">
        <span>© ${new Date().getFullYear()} Julien Gaglioti</span>
        <span class="footer-links">
          <span class="email">gaglioti.julien@gmail.com</span>
          <a href="https://www.linkedin.com/in/julien-gaglioti/">LinkedIn</a>
          <a href="https://github.com/JulienGaglioti">GitHub</a>
          <a href="https://juliengaglioti.itch.io/">itch.io</a>
        </span>
      </div>`;
  }

  // Game cards: any element with data-cards="professional" (or personal / jams)
  document.querySelectorAll("[data-cards]").forEach(el => {
    const section = el.dataset.cards;
    el.innerHTML = GAMES.filter(g => g.section === section)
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
