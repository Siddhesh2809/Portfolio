/**
 * ============================================================================
 * Portfolio Dynamic Renderer & Interactive Features
 * ============================================================================
 * Reads everything from `portfolioData` (assets/js/data.js).
 * No content is hardcoded here — adding items to data.js automatically
 * updates sections, counters, filters, and modal previews.
 * ============================================================================
 */

(function () {
  "use strict";

  const THEME_KEY = "portfolio-theme";
  const PROJECT_CATEGORIES = ["All", "Web Apps", "UI/Banners", "Coming Soon"];

  let previewModalInstance = null;
  let toastInstance = null;
  let activeProjectFilter = "All";

  /* --------------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

  function getInitials(text) {
    if (!text) return "SK";
    const words = text
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function createFallbackHtml(label, subtitle, customInitials) {
    const initials = escapeHtml(customInitials || getInitials(label));
    return `
      <div class="img-fallback">
        <div class="img-fallback-initials">${initials}</div>
        <div class="img-fallback-title">${escapeHtml(label)}</div>
        ${subtitle ? `<div class="img-fallback-sub">${escapeHtml(subtitle)}</div>` : ""}
      </div>
    `;
  }

  /**
   * Image error fallback handler invoked by `onerror` attributes on rendered images.
   * Reads fallback metadata safely from `data-*` attributes so apostrophes or
   * quotes in titles (e.g., "Siddhesh's BiteBox") never break inline JS strings.
   */
  window.handleImageFallback = function (imgEl) {
    if (!imgEl || !imgEl.parentNode) return;
    const title = imgEl.getAttribute("data-fallback-title") || "Preview";
    const subtitle = imgEl.getAttribute("data-fallback-sub") || "";
    const initials = imgEl.getAttribute("data-fallback-initials") || "";
    const wrapper = document.createElement("div");
    wrapper.className = "w-100 h-100";
    wrapper.innerHTML = createFallbackHtml(title, subtitle, initials);
    imgEl.replaceWith(wrapper);
  };

  function showToast(message, iconClass = "bi-check-circle-fill") {
    const toastEl = document.getElementById("actionToast");
    const msgEl = document.getElementById("toastMessage");
    const iconEl = document.getElementById("toastIcon");
    if (!toastEl || !msgEl || !iconEl) return;

    msgEl.textContent = message;
    iconEl.className = `bi ${iconClass} text-accent fs-5 me-2`;

    if (!toastInstance) {
      toastInstance = new bootstrap.Toast(toastEl, { delay: 3200 });
    }
    toastInstance.show();
  }

  async function copyToClipboard(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(`${label} copied: ${text}`);
      return true;
    } catch (err) {
      showToast(`Unable to copy ${label}. Please copy manually.`, "bi-exclamation-circle-fill");
      return false;
    }
  }

  /* --------------------------------------------------------------------------
   * Theme Management (Dark / Light saved in localStorage)
   * ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);
    document.documentElement.setAttribute("data-bs-theme", normalized);
    localStorage.setItem(THEME_KEY, normalized);

    const icon = document.getElementById("themeToggleIcon");
    const btn = document.getElementById("themeToggleBtn");
    if (icon) {
      icon.className = normalized === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
    if (btn) {
      btn.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        normalized === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function initThemeToggle() {
    const initialTheme = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(initialTheme);

    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* --------------------------------------------------------------------------
   * Preview Modal (Projects, Experience, Degree & Certifications)
   * ------------------------------------------------------------------------ */
  function openImagePreview({ title, subtitle, image, fallbackInitials, linkUrl, linkLabel }) {
    const modalEl = document.getElementById("imagePreviewModal");
    const titleEl = document.getElementById("previewModalTitle");
    const subtitleEl = document.getElementById("previewModalSubtitle");
    const imgEl = document.getElementById("previewModalImg");
    const fallbackEl = document.getElementById("previewModalFallback");
    const extBtn = document.getElementById("previewModalExternalBtn");
    const extLabel = document.getElementById("previewModalExternalLabel");

    if (!modalEl || !titleEl || !imgEl || !fallbackEl) return;

    titleEl.textContent = title || "Preview";
    subtitleEl.textContent = subtitle || "";

    imgEl.classList.remove("d-none");
    fallbackEl.classList.add("d-none");
    fallbackEl.innerHTML = "";

    imgEl.onerror = function () {
      imgEl.classList.add("d-none");
      fallbackEl.classList.remove("d-none");
      fallbackEl.innerHTML = createFallbackHtml(
        title || "Image Not Uploaded Yet",
        "Upload the asset to the path configured in assets/js/data.js",
        fallbackInitials
      );
    };

    imgEl.alt = title || "Preview image";
    imgEl.src = image || "";

    if (!image) {
      imgEl.onerror();
    }

    if (extBtn && extLabel) {
      if (linkUrl && linkUrl !== "#top") {
        extBtn.href = linkUrl;
        extLabel.textContent = linkLabel || "Open Link";
        extBtn.classList.remove("d-none");
      } else {
        extBtn.classList.add("d-none");
      }
    }

    if (!previewModalInstance) {
      previewModalInstance = new bootstrap.Modal(modalEl);
    }
    previewModalInstance.show();
  }

  function bindPreviewTriggers() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-preview-image]");
      if (!trigger) return;

      openImagePreview({
        title: trigger.getAttribute("data-preview-title") || "",
        subtitle: trigger.getAttribute("data-preview-subtitle") || "",
        image: trigger.getAttribute("data-preview-image") || "",
        fallbackInitials: trigger.getAttribute("data-preview-initials") || "",
        linkUrl: trigger.getAttribute("data-preview-link") || "",
        linkLabel: trigger.getAttribute("data-preview-link-label") || ""
      });
    });
  }

  /* --------------------------------------------------------------------------
   * Renderers
   * ------------------------------------------------------------------------ */
  function renderHero() {
    const container = document.getElementById("heroContainer");
    const brandEl = document.getElementById("navbarBrand");
    if (!container) return;

    const { profile, projects, experiences, certifications } = portfolioData;
    if (brandEl && profile.brandMark) {
      brandEl.innerHTML = `${escapeHtml(profile.brandMark)}<span class="navbar-brand-dot">.</span>`;
    }

    container.innerHTML = `
      <div class="col-lg-8">
        <div class="surface-card hero-main-card">
          <div>
            <span class="badge-accent-soft">
              <i class="bi bi-circle-fill" style="font-size: 0.45rem;"></i>
              ${escapeHtml(profile.availability)}
            </span>
          </div>

          <h1 class="hero-name">${escapeHtml(profile.name)}</h1>
          <div class="hero-role">${escapeHtml(profile.role)}</div>
          <p class="hero-bio">${escapeHtml(profile.bio)}</p>

          <div class="hero-meta-row">
            <span><i class="bi bi-geo-alt text-accent me-1"></i>${escapeHtml(profile.location)}</span>
            <span><i class="bi bi-envelope text-accent me-1"></i>${escapeHtml(profile.email)}</span>
          </div>

          <div class="d-flex flex-wrap align-items-center gap-2">
            <a
              href="${escapeAttr(profile.resumeUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-accent"
            >
              <i class="bi bi-file-earmark-text"></i>
              <span>View Resume</span>
            </a>

            <a
              href="${escapeAttr(profile.resumeUrl)}"
              download="${escapeAttr(profile.resumeFileName)}"
              class="btn btn-surface"
              title="Download Resume PDF"
            >
              <i class="bi bi-download"></i>
              <span>Download</span>
            </a>

            <div class="d-flex align-items-center gap-2 ms-sm-1">
              <a
                href="${escapeAttr(profile.github)}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-icon-btn"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <i class="bi bi-github"></i>
              </a>
              <a
                href="${escapeAttr(profile.linkedin)}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-icon-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <i class="bi bi-linkedin"></i>
              </a>
              <a
                href="mailto:${escapeAttr(profile.email)}"
                class="social-icon-btn"
                aria-label="Send email"
                title="Email: ${escapeAttr(profile.email)}"
              >
                <i class="bi bi-envelope-fill"></i>
              </a>
              <a
                href="tel:${escapeAttr(profile.phoneHref)}"
                class="social-icon-btn"
                aria-label="Call phone number"
                title="Phone: ${escapeAttr(profile.phone)}"
              >
                <i class="bi bi-telephone-fill"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="surface-card hero-photo-card">
          <div class="hero-photo-frame">
            <img
              src="${escapeAttr(profile.photo)}"
              alt="${escapeAttr(profile.name)} portrait"
              data-fallback-title="${escapeAttr(profile.name)}"
              data-fallback-sub="${escapeAttr(profile.role)}"
              data-fallback-initials="${escapeAttr(profile.initials)}"
              onerror="handleImageFallback(this)"
            />
          </div>

          <div class="hero-stats-grid" aria-label="Portfolio highlights">
            <div class="hero-stat-box">
              <div class="hero-stat-value">${projects.length}</div>
              <div class="hero-stat-label">Projects</div>
            </div>
            <div class="hero-stat-box">
              <div class="hero-stat-value">${experiences.length}</div>
              <div class="hero-stat-label">Experience</div>
            </div>
            <div class="hero-stat-box">
              <div class="hero-stat-value">${certifications.length}</div>
              <div class="hero-stat-label">Certificates</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSkills() {
    const container = document.getElementById("skillsContainer");
    if (!container) return;

    container.innerHTML = portfolioData.skills
      .map(
        (group, index) => `
        <div class="col-md-6 ${index < 3 ? "col-lg-4" : "col-lg-6"}">
          <div class="surface-card surface-card-hover skill-card">
            <div class="d-flex align-items-center gap-3 mb-3">
              <div class="skill-icon-wrap">
                <i class="bi ${escapeAttr(group.icon || "bi-stars")}"></i>
              </div>
              <div>
                <h3 class="h6 mb-0">${escapeHtml(group.category)}</h3>
                <span class="small text-muted-custom">${group.items.length} skills</span>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-2">
              ${group.items.map((item) => `<span class="chip-item">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderProjectFilters() {
    const filtersEl = document.getElementById("projectFilters");
    if (!filtersEl) return;

    filtersEl.innerHTML = PROJECT_CATEGORIES.map((category) => {
      const count =
        category === "All"
          ? portfolioData.projects.length
          : portfolioData.projects.filter((p) => p.category === category).length;
      const activeClass = category === activeProjectFilter ? "active" : "";
      return `
        <button
          type="button"
          class="filter-pill ${activeClass}"
          data-filter="${escapeAttr(category)}"
          aria-pressed="${category === activeProjectFilter ? "true" : "false"}"
        >
          ${escapeHtml(category)} <span class="opacity-75">(${count})</span>
        </button>
      `;
    }).join("");

    filtersEl.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeProjectFilter = pill.getAttribute("data-filter") || "All";
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const container = document.getElementById("projectsContainer");
    if (!container) return;

    const filtered =
      activeProjectFilter === "All"
        ? portfolioData.projects
        : portfolioData.projects.filter((p) => p.category === activeProjectFilter);

    if (!filtered.length) {
      container.innerHTML = `
        <div class="col-12">
          <div class="surface-card p-4 text-center text-muted-custom">
            No projects found in "${escapeHtml(activeProjectFilter)}" yet.
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((project) => {
        const isLive = project.status && project.status.toLowerCase() === "live";
        const statusLabel = project.status || (project.live ? "Live" : "In Progress");
        const isAnchorLive = project.live && project.live.startsWith("#");
        const externalModalLink = project.live && !isAnchorLive ? project.live : project.repo || "";
        const externalModalLabel = project.live && !isAnchorLive ? "Open Live Demo" : "View Repository";

        const liveBtn = project.live
          ? `<a
              href="${escapeAttr(project.live)}"
              ${isAnchorLive ? "" : 'target="_blank" rel="noopener noreferrer"'}
              class="btn btn-accent btn-sm-custom flex-grow-1"
            >
              <i class="bi bi-box-arrow-up-right"></i>
              <span>${isAnchorLive ? "You're Here" : "Live Demo"}</span>
            </a>`
          : `<button type="button" class="btn-disabled-custom btn-sm-custom flex-grow-1" disabled>
              <i class="bi bi-clock"></i>
              <span>Coming Soon</span>
            </button>`;

        const repoBtn = project.repo
          ? `<a
              href="${escapeAttr(project.repo)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-surface btn-sm-custom flex-grow-1"
            >
              <i class="bi bi-github"></i>
              <span>Source Code</span>
            </a>`
          : `<button type="button" class="btn-disabled-custom btn-sm-custom flex-grow-1" disabled>
              <i class="bi bi-github"></i>
              <span>Repo Soon</span>
            </button>`;

        return `
          <div class="col-md-6 col-lg-4">
            <article class="surface-card surface-card-hover project-card">
              <button
                type="button"
                class="project-media-btn"
                aria-label="Preview ${escapeAttr(project.title)} screenshot"
                data-preview-image="${escapeAttr(project.image)}"
                data-preview-title="${escapeAttr(project.title)}"
                data-preview-subtitle="${escapeAttr(project.category)} • ${(project.tech || []).join(", ")}"
                data-preview-initials="${escapeAttr(getInitials(project.title))}"
                data-preview-link="${escapeAttr(externalModalLink)}"
                data-preview-link-label="${escapeAttr(externalModalLabel)}"
              >
                <img
                  src="${escapeAttr(project.image)}"
                  alt="${escapeAttr(project.title)} preview"
                  loading="lazy"
                  data-fallback-title="${escapeAttr(project.title)}"
                  data-fallback-sub="${escapeAttr(statusLabel)} • Screenshot coming soon"
                  data-fallback-initials="${escapeAttr(getInitials(project.title))}"
                  onerror="handleImageFallback(this)"
                />
                <span class="project-status-badge ${isLive ? "status-live" : ""}">
                  ${escapeHtml(statusLabel)}
                </span>
                <span class="media-zoom-hint" aria-hidden="true">
                  <i class="bi bi-arrows-fullscreen"></i>
                </span>
              </button>

              <div class="project-body">
                <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                  <span class="small font-mono-custom text-accent">${escapeHtml(project.category)}</span>
                </div>
                <h3 class="h6 mb-2">${escapeHtml(project.title)}</h3>
                <p class="project-desc">${escapeHtml(project.description)}</p>

                <div class="d-flex flex-wrap gap-1 mb-3 mt-auto">
                  ${(project.tech || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                </div>

                <div class="d-flex gap-2">
                  ${liveBtn}
                  ${repoBtn}
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  }

  function renderExperience() {
    const container = document.getElementById("experienceContainer");
    if (!container) return;

    container.innerHTML = portfolioData.experiences
      .map(
        (exp) => `
        <div class="timeline-item">
          <article class="surface-card surface-card-hover experience-card">
            <div class="row g-3 align-items-center">
              <div class="col-md-8 col-lg-9">
                <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                  <span class="badge-accent-soft">${escapeHtml(exp.type || "Experience")}</span>
                  <span class="small font-mono-custom text-muted-custom">
                    <i class="bi bi-calendar3 me-1"></i>${escapeHtml(exp.duration)}
                  </span>
                </div>
                <h3 class="h5 mb-1">${escapeHtml(exp.role)}</h3>
                <div class="small fw-semibold text-accent mb-2">${escapeHtml(exp.organization)}</div>
                <p class="mb-3 small">${escapeHtml(exp.description)}</p>

                <div class="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    class="btn btn-surface btn-sm-custom"
                    data-preview-image="${escapeAttr(exp.image)}"
                    data-preview-title="${escapeAttr(exp.role)}"
                    data-preview-subtitle="${escapeAttr(exp.organization)} • ${escapeAttr(exp.duration)}"
                    data-preview-initials="${escapeAttr(getInitials(exp.organization))}"
                    data-preview-link="${escapeAttr(exp.cert || exp.linkedin || "")}"
                    data-preview-link-label="${exp.cert ? "Open Certificate PDF" : "View LinkedIn Post"}"
                  >
                    <i class="bi bi-image"></i>
                    <span>View Proof</span>
                  </button>

                  ${
                    exp.cert
                      ? `<a
                          href="${escapeAttr(exp.cert)}"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="btn btn-accent btn-sm-custom"
                        >
                          <i class="bi bi-patch-check"></i>
                          <span>Certificate</span>
                        </a>`
                      : ""
                  }

                  ${
                    exp.linkedin
                      ? `<a
                          href="${escapeAttr(exp.linkedin)}"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="btn btn-surface btn-sm-custom"
                        >
                          <i class="bi bi-linkedin"></i>
                          <span>LinkedIn Post</span>
                        </a>`
                      : ""
                  }
                </div>
              </div>

              <div class="col-md-4 col-lg-3">
                <button
                  type="button"
                  class="exp-media-btn"
                  aria-label="Open proof image for ${escapeAttr(exp.role)}"
                  data-preview-image="${escapeAttr(exp.image)}"
                  data-preview-title="${escapeAttr(exp.role)}"
                  data-preview-subtitle="${escapeAttr(exp.organization)} • ${escapeAttr(exp.duration)}"
                  data-preview-initials="${escapeAttr(getInitials(exp.organization))}"
                  data-preview-link="${escapeAttr(exp.cert || exp.linkedin || "")}"
                  data-preview-link-label="${exp.cert ? "Open Certificate PDF" : "View LinkedIn Post"}"
                >
                  <img
                    src="${escapeAttr(exp.image)}"
                    alt="${escapeAttr(exp.organization)} proof"
                    loading="lazy"
                    data-fallback-title="${escapeAttr(exp.organization)}"
                    data-fallback-sub="Proof image"
                    data-fallback-initials="${escapeAttr(getInitials(exp.organization))}"
                    onerror="handleImageFallback(this)"
                  />
                  <span class="media-zoom-hint" aria-hidden="true">
                    <i class="bi bi-arrows-fullscreen"></i>
                  </span>
                </button>
              </div>
            </div>
          </article>
        </div>
      `
      )
      .join("");
  }

  function renderEducation() {
    const container = document.getElementById("educationContainer");
    if (!container) return;

    container.innerHTML = portfolioData.education
      .map(
        (edu) => `
        <div class="col-12">
          <article class="surface-card surface-card-hover education-card">
            <div class="row g-4 align-items-center">
              <div class="col-md-8 col-lg-9">
                <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                  <span class="badge-accent-soft">
                    <i class="bi bi-mortarboard-fill"></i>
                    ${escapeHtml(edu.duration)}
                  </span>
                </div>
                <h3 class="h4 mb-2">${escapeHtml(edu.degree)}</h3>
                <p class="mb-1 fw-medium" style="color: var(--text-primary);">
                  ${escapeHtml(edu.institution)}
                </p>
                <p class="small mb-3">
                  <i class="bi bi-building text-accent me-1"></i>${escapeHtml(edu.university)}
                </p>

                <button
                  type="button"
                  class="btn btn-accent btn-sm-custom"
                  data-preview-image="${escapeAttr(edu.certificateImage)}"
                  data-preview-title="${escapeAttr(edu.degree)}"
                  data-preview-subtitle="${escapeAttr(edu.institution)} • ${escapeAttr(edu.university)}"
                  data-preview-initials="BE"
                >
                  <i class="bi bi-award"></i>
                  <span>${escapeHtml(edu.certificateLabel || "View Degree Certificate")}</span>
                </button>
              </div>

              <div class="col-md-4 col-lg-3">
                <button
                  type="button"
                  class="edu-media-btn"
                  aria-label="Open degree certificate preview"
                  data-preview-image="${escapeAttr(edu.certificateImage)}"
                  data-preview-title="${escapeAttr(edu.degree)}"
                  data-preview-subtitle="${escapeAttr(edu.institution)} • ${escapeAttr(edu.university)}"
                  data-preview-initials="BE"
                >
                  <img
                    src="${escapeAttr(edu.certificateImage)}"
                    alt="${escapeAttr(edu.degree)} certificate"
                    loading="lazy"
                    data-fallback-title="Degree Certificate"
                    data-fallback-sub="${escapeAttr(edu.university)}"
                    data-fallback-initials="BE"
                    onerror="handleImageFallback(this)"
                  />
                  <span class="media-zoom-hint" aria-hidden="true">
                    <i class="bi bi-arrows-fullscreen"></i>
                  </span>
                </button>
              </div>
            </div>
          </article>
        </div>
      `
      )
      .join("");
  }

  function renderCertifications() {
    const container = document.getElementById("certificationsContainer");
    if (!container) return;

    container.innerHTML = portfolioData.certifications
      .map(
        (cert) => `
        <div class="col-md-6 col-lg-4">
          <article class="surface-card surface-card-hover cert-card">
            <button
              type="button"
              class="cert-media-btn"
              aria-label="Preview certificate: ${escapeAttr(cert.title)}"
              data-preview-image="${escapeAttr(cert.image)}"
              data-preview-title="${escapeAttr(cert.title)}"
              data-preview-subtitle="${escapeAttr(cert.issuer)}${cert.date ? ` • ${escapeAttr(cert.date)}` : ""}"
              data-preview-initials="${escapeAttr(getInitials(cert.issuer))}"
              data-preview-link="${escapeAttr(cert.cert || cert.linkedin || "")}"
              data-preview-link-label="${cert.cert ? "Verify Credential" : "View LinkedIn Post"}"
            >
              <img
                src="${escapeAttr(cert.image)}"
                alt="${escapeAttr(cert.title)} certificate"
                loading="lazy"
                data-fallback-title="${escapeAttr(cert.title)}"
                data-fallback-sub="${escapeAttr(cert.issuer)}"
                data-fallback-initials="${escapeAttr(getInitials(cert.issuer))}"
                onerror="handleImageFallback(this)"
              />
              <span class="media-zoom-hint" aria-hidden="true">
                <i class="bi bi-arrows-fullscreen"></i>
              </span>
            </button>

            <div class="cert-body">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                <span class="small fw-semibold text-accent">${escapeHtml(cert.issuer)}</span>
                ${
                  cert.date
                    ? `<span class="small font-mono-custom text-muted-custom">${escapeHtml(cert.date)}</span>`
                    : ""
                }
              </div>
              <h3 class="h6 mb-3">${escapeHtml(cert.title)}</h3>

              <div class="d-flex flex-wrap gap-2 mt-auto">
                <button
                  type="button"
                  class="btn btn-surface btn-sm-custom"
                  data-preview-image="${escapeAttr(cert.image)}"
                  data-preview-title="${escapeAttr(cert.title)}"
                  data-preview-subtitle="${escapeAttr(cert.issuer)}${cert.date ? ` • ${escapeAttr(cert.date)}` : ""}"
                  data-preview-initials="${escapeAttr(getInitials(cert.issuer))}"
                  data-preview-link="${escapeAttr(cert.cert || cert.linkedin || "")}"
                  data-preview-link-label="${cert.cert ? "Verify Credential" : "View LinkedIn Post"}"
                >
                  <i class="bi bi-eye"></i>
                  <span>View</span>
                </button>

                ${
                  cert.cert
                    ? `<a
                        href="${escapeAttr(cert.cert)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-accent btn-sm-custom"
                      >
                        <i class="bi bi-patch-check"></i>
                        <span>Verify</span>
                      </a>`
                    : ""
                }

                ${
                  cert.linkedin
                    ? `<a
                        href="${escapeAttr(cert.linkedin)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-surface btn-sm-custom"
                        title="View LinkedIn post"
                      >
                        <i class="bi bi-linkedin"></i>
                        <span>Post</span>
                      </a>`
                    : ""
                }
              </div>
            </div>
          </article>
        </div>
      `
      )
      .join("");
  }

  function renderContactAndFooter() {
    const contactEl = document.getElementById("contactInfoContainer");
    const footerEl = document.getElementById("footerContainer");
    const { profile } = portfolioData;

    if (contactEl) {
      contactEl.innerHTML = `
        <div class="surface-card contact-card d-flex flex-column gap-3">
          <div>
            <h3 class="h5 mb-1">Direct Contact</h3>
            <p class="small text-muted-custom mb-0">
              One-click copy buttons for fast outreach.
            </p>
          </div>

          <div class="contact-detail-row">
            <div class="d-flex align-items-center gap-3 min-w-0">
              <div class="contact-detail-icon"><i class="bi bi-envelope-fill"></i></div>
              <div class="min-w-0">
                <div class="small text-muted-custom">Email</div>
                <div class="small fw-semibold text-break">${escapeHtml(profile.email)}</div>
              </div>
            </div>
            <button
              type="button"
              class="btn btn-surface btn-sm-custom copy-btn flex-shrink-0"
              id="copyEmailBtn"
              data-copy-value="${escapeAttr(profile.email)}"
              data-copy-label="Email"
            >
              <i class="bi bi-clipboard"></i>
              <span>Copy</span>
            </button>
          </div>

          <div class="contact-detail-row">
            <div class="d-flex align-items-center gap-3">
              <div class="contact-detail-icon"><i class="bi bi-telephone-fill"></i></div>
              <div>
                <div class="small text-muted-custom">Phone</div>
                <div class="small fw-semibold">${escapeHtml(profile.phone)}</div>
              </div>
            </div>
            <button
              type="button"
              class="btn btn-surface btn-sm-custom copy-btn flex-shrink-0"
              id="copyPhoneBtn"
              data-copy-value="${escapeAttr(profile.phone)}"
              data-copy-label="Phone"
            >
              <i class="bi bi-clipboard"></i>
              <span>Copy</span>
            </button>
          </div>

          <div class="contact-detail-row">
            <div class="d-flex align-items-center gap-3">
              <div class="contact-detail-icon"><i class="bi bi-geo-alt-fill"></i></div>
              <div>
                <div class="small text-muted-custom">Location</div>
                <div class="small fw-semibold">${escapeHtml(profile.location)}</div>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap gap-2 mt-auto pt-2">
            <a
              href="${escapeAttr(profile.github)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-surface flex-grow-1"
            >
              <i class="bi bi-github"></i>
              <span>GitHub</span>
            </a>
            <a
              href="${escapeAttr(profile.linkedin)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-surface flex-grow-1"
            >
              <i class="bi bi-linkedin"></i>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      `;

      contactEl.querySelectorAll(".copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const val = btn.getAttribute("data-copy-value") || "";
          const label = btn.getAttribute("data-copy-label") || "Value";
          const ok = await copyToClipboard(val, label);
          if (ok) {
            const originalHtml = btn.innerHTML;
            btn.innerHTML = `<i class="bi bi-check2 text-accent"></i><span>Copied</span>`;
            setTimeout(() => {
              btn.innerHTML = originalHtml;
            }, 1800);
          }
        });
      });
    }

    if (footerEl) {
      const year = new Date().getFullYear();
      footerEl.innerHTML = `
        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
          <p class="small text-muted-custom mb-0">
            &copy; ${year} ${escapeHtml(profile.name)}. Built with HTML5, CSS3, Bootstrap 5 &amp; Vanilla JS.
          </p>
          <div class="d-flex align-items-center gap-2">
            <a
              href="${escapeAttr(profile.github)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-icon-btn"
              style="width: 36px; height: 36px; font-size: 0.95rem;"
              aria-label="GitHub"
            >
              <i class="bi bi-github"></i>
            </a>
            <a
              href="${escapeAttr(profile.linkedin)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-icon-btn"
              style="width: 36px; height: 36px; font-size: 0.95rem;"
              aria-label="LinkedIn"
            >
              <i class="bi bi-linkedin"></i>
            </a>
            <a
              href="#top"
              class="social-icon-btn"
              style="width: 36px; height: 36px; font-size: 0.95rem;"
              aria-label="Back to top"
              title="Back to top"
            >
              <i class="bi bi-arrow-up"></i>
            </a>
          </div>
        </div>
      `;
    }
  }

  /* --------------------------------------------------------------------------
   * Contact Form Validation & Confirmation Toast
   * ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        showToast("Please complete all required fields accurately.", "bi-exclamation-circle-fill");
        return;
      }

      const name = document.getElementById("contactName").value.trim();
      form.reset();
      form.classList.remove("was-validated");
      showToast(`Thanks, ${name}! Your message has been received and validated.`);
    });
  }

  /* --------------------------------------------------------------------------
   * Mobile Navbar Auto-Close & Active Link Scroll Spy
   * ------------------------------------------------------------------------ */
  function initNavigationEnhancements() {
    const collapseEl = document.getElementById("mainNavbarCollapse");
    const navLinks = document.querySelectorAll(".portfolio-navbar .nav-link");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (collapseEl && collapseEl.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getInstance(collapseEl);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!sections.length) return;

    function updateActiveLink() {
      const scrollPos = window.scrollY + 130;
      let currentId = sections[0].id;

      for (const section of sections) {
        if (scrollPos >= section.offsetTop) {
          currentId = section.id;
        }
      }

      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", isMatch);
      });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
  }

  /* --------------------------------------------------------------------------
   * Initialize App
   * ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof portfolioData === "undefined") {
      console.error("portfolioData not found. Make sure assets/js/data.js loads before main.js.");
      return;
    }

    initThemeToggle();
    renderHero();
    renderSkills();
    renderProjectFilters();
    renderProjects();
    renderExperience();
    renderEducation();
    renderCertifications();
    renderContactAndFooter();
    bindPreviewTriggers();
    initContactForm();
    initNavigationEnhancements();
  });
})();
