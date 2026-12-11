const navigationItems = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "About", href: "about.html", page: "about" },
  { label: "Projects", href: "projects.html", page: "projects" },
  { label: "Education", href: "education.html", page: "education" },
  { label: "Contact", href: "contact.html", page: "contact" }
];

const githubIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
  </svg>`;

const navMarkup = navigationItems.map(({ label, href, page }) => {
  const activePage = document.body.dataset.page;
  const isActive = page === activePage || (activePage === "project-detail" && page === "projects");

  return `<a class="nav-link" href="${href}"${isActive ? ' aria-current="page"' : ""}>${label}</a>`;
}).join("");

document.querySelector("[data-site-header]").innerHTML = `
  <header class="site-header">
    <div class="navbar">
      <a class="logo" href="index.html" aria-label="Niranjanraj S home">NS</a>
      <nav class="primary-nav" id="primary-navigation" aria-label="Primary navigation">
        ${navMarkup}
      </nav>
      <div class="navbar-actions">
        <a class="button" href="assets/resume.pdf" target="_blank" rel="noopener">Resume</a>
        <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="primary-navigation" aria-expanded="false">
          <span aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </header>`;

document.querySelector("[data-site-footer]").innerHTML = `
  <footer class="site-footer">
    <div class="footer-inner">
      <p class="footer-copy">&copy; 2026 Niranjanraj S</p>
      <div class="footer-actions">
        <div class="footer-socials">
          <a class="footer-link" href="https://github.com/niranjanraj1211" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            ${githubIcon}
          </a>
          <a class="footer-link" href="mailto:niranjanrajs1211@gmail.com" aria-label="Email">✉</a>
        </div>
        <a class="footer-link back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>`;
