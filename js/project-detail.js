(() => {
  const projects = window.projectsData;
  const projectIds = Object.keys(projects);
  const requestedId = new URLSearchParams(window.location.search).get("id") || "student-management";
  const projectIndex = projectIds.indexOf(requestedId);
  const root = document.querySelector("#project-detail-root");
  const updateMeta = (selector, content) => {
    const element = document.querySelector(selector);
    if (element) element.content = content;
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  if (projectIndex === -1) {
    document.title = "Project not found | Niranjanraj S";
    const description = "The requested project could not be found in Niranjanraj S's portfolio.";
    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', document.title);
    updateMeta('meta[property="og:description"]', description);
    root.innerHTML = `
      <section class="project-not-found" aria-labelledby="project-not-found-heading">
        <h1 id="project-not-found-heading">Project not found</h1>
        <p>That project could not be found.</p>
        <a href="projects.html">Back to Projects</a>
      </section>`;
    return;
  }

  const project = projects[requestedId];
  const previousId = projectIds[(projectIndex - 1 + projectIds.length) % projectIds.length];
  const nextId = projectIds[(projectIndex + 1) % projectIds.length];
  const previousProject = projects[previousId];
  const nextProject = projects[nextId];
  const chips = project.chips.map((chip) => `<span class="detail-chip">${escapeHtml(chip)}</span>`).join("");
  const bullets = project.bullets.map((bullet) => `
    <li class="detail-bullet">
      <span class="detail-bullet-dot" aria-hidden="true"></span>
      <p>${escapeHtml(bullet)}</p>
    </li>`).join("");
  const techRows = project.techStack.map(({ name, type }) => `
    <li class="tech-stack-row">
      <span>${escapeHtml(name)}</span>
      <span>${escapeHtml(type)}</span>
    </li>`).join("");
  const screenshot = project.image
    ? `<img class="detail-screenshot" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} project illustration">`
    : `<div class="detail-screenshot-placeholder">
        <span class="material-symbols-outlined" aria-hidden="true">image</span>
        <span>Project screenshot will go here</span>
      </div>`;

  document.title = `${project.title} | Niranjanraj S`;
  const fullDescription = `${project.title}: ${project.summary}`;
  const description = fullDescription.length > 155
    ? `${fullDescription.slice(0, 152).trimEnd()}...`
    : fullDescription;
  updateMeta('meta[name="description"]', description);
  updateMeta('meta[property="og:title"]', document.title);
  updateMeta('meta[property="og:description"]', description);
  root.innerHTML = `
    <div class="detail-page-content" data-entrance>
      <section class="detail-hero" aria-labelledby="project-title">
        <a class="detail-back-link" href="projects.html">
          <span aria-hidden="true">←</span>
          <span>Back to Projects</span>
        </a>
        <div class="detail-heading">
          <h1 id="project-title">${escapeHtml(project.title)}</h1>
          <p>${escapeHtml(project.summary)}</p>
          <div class="detail-chips" aria-label="Project technologies">${chips}</div>
          <div class="detail-github-wrap">
            <a class="detail-github-button magnetic-element" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" data-magnetic>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
              </svg>
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      <section class="detail-screenshot-panel" aria-label="Project preview">
        ${screenshot}
      </section>

      <section class="detail-information">
        <div class="detail-built">
          <h2>What I built</h2>
          <ul class="detail-bullets">${bullets}</ul>
        </div>
        <aside class="tech-stack-card" aria-labelledby="tech-stack-heading">
          <header>
            <h2 id="tech-stack-heading">Tech Stack</h2>
          </header>
          <ul class="tech-stack-list">${techRows}</ul>
        </aside>
      </section>

      <nav class="project-pagination" aria-label="Project navigation">
        <a class="project-pagination-card" href="project-detail.html?id=${encodeURIComponent(previousId)}">
          <span class="project-pagination-label">
            <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            <span>Previous project</span>
          </span>
          <span class="project-pagination-title">${escapeHtml(previousProject.title)}</span>
        </a>
        <a class="project-pagination-card project-pagination-next" href="project-detail.html?id=${encodeURIComponent(nextId)}">
          <span class="project-pagination-label">
            <span>Next project</span>
            <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </span>
          <span class="project-pagination-title">${escapeHtml(nextProject.title)}</span>
        </a>
      </nav>
    </div>`;
})();
