/**
 * =========================================================================
 * PRASHIK HUMANE - OFFICIAL PORTFOLIO MAIN CONTROLLER
 * =========================================================================
 * 
 * Features:
 * - Proper Full-Width Sticky Navbar with smooth section highlights
 * - Flagship Showcase Project Cards with real-world browser mockup frames
 * - Category Filtering with active state
 * - Architecture Deep-Dive Modals & Resume Viewer
 * - 1-Click Clipboard copy for Email & Phone with Toast notifications
 * - Dark & Light Theme engine with localStorage persistence
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.portfolioData;
  if (!data) {
    console.error("Portfolio data not found. Ensure data.js is loaded.");
    return;
  }

  // 1. Theme Management
  initTheme();

  // 2. Render Hero Social Links
  renderHero(data.personal);

  // 3. Render Flagship Projects Stack
  renderProjects(data.projects);

  // 3.5. Render Open Source Contributions
  renderOpenSource(data.openSource);

  // 4. Render Achievements & Competitive Programming
  renderAchievements(data.achievements);

  // 5. Render Technical Skills Matrix
  renderSkills(data.skills);

  // 6. Render Education & Leadership Timelines
  renderTimelines(data.education, data.responsibilities);

  // 7. Render Contact Info Cards
  renderContact(data.personal);

  // 8. Setup Sticky Navigation & Active Link tracking
  setupNavigation();

  // 9. Contact Form Dispatch
  setupContactForm(data.personal.email);
});

/* -------------------------------------------------------------------------
 * 1. THEME MANAGEMENT
 * ------------------------------------------------------------------------- */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  let storedTheme = localStorage.getItem('theme');
  if (!storedTheme) {
    storedTheme = 'light';
    localStorage.setItem('theme', 'light');
  }
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} mode`);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle-btn i');
  if (icon) {
    icon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
  }
}

/* -------------------------------------------------------------------------
 * 2. HERO & SOCIAL LINKS
 * ------------------------------------------------------------------------- */
function renderHero(personal) {
  const heroSocialsContainer = document.getElementById('hero-socials');
  if (heroSocialsContainer) {
    const rawPhone = (personal.phone || '').replace(/[^+\d]/g, '');
    heroSocialsContainer.innerHTML = `
      <a href="${personal.socials.github}" target="_blank" rel="noopener noreferrer" class="social-pill github" title="GitHub (2,000+ Contributions)">
        <img src="assets/images/logos/github-white.svg" alt="GitHub" class="brand-img-icon logo-dark" />
        <img src="assets/images/logos/github.svg" alt="GitHub" class="brand-img-icon logo-light" />
      </a>
      <a href="${personal.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="social-pill linkedin" title="LinkedIn Profile">
        <img src="assets/images/logos/linkedin.svg" alt="LinkedIn" class="brand-img-icon" />
      </a>
      <a href="tel:${rawPhone}" class="social-pill phone" title="Call Phone (${personal.phone})">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M21 16.42v3.536a1 1 0 0 1-.93.998c-.427.03-.81.046-1.07.046-8.837 0-16-7.163-16-16 0-.26.015-.643.046-1.07A1 1 0 0 1 4.044 3H7.58a1 1 0 0 1 .982.804l.745 3.725a1 1 0 0 1-.418 1.004l-2.008 1.506a12.04 12.04 0 0 0 6.082 6.082l1.506-2.008a1 1 0 0 1 1.004-.418l3.725.745a1 1 0 0 1 .804.982z"/></svg>
      </a>
      <a href="${personal.socials.leetcode}" target="_blank" rel="noopener noreferrer" class="social-pill leetcode" title="LeetCode (1491 Max Rating)">
        <img src="assets/images/logos/leetcode.png" alt="LeetCode" class="brand-img-icon logo-dark" />
        <img src="assets/images/logos/leetcode-light.png" alt="LeetCode" class="brand-img-icon logo-light" />
      </a>
      <a href="${personal.socials.codeforces}" target="_blank" rel="noopener noreferrer" class="social-pill codeforces" title="Codeforces (Specialist 1572)">
        <img src="assets/images/logos/codeforces.png" alt="Codeforces" class="brand-img-icon" />
      </a>
      <a href="${personal.socials.codechef}" target="_blank" rel="noopener noreferrer" class="social-pill codechef" title="CodeChef (4★ Peak 1800)">
        <img src="assets/images/logos/codechef-white.svg" alt="CodeChef" class="brand-img-icon logo-dark" />
        <img src="assets/images/logos/codechef.svg" alt="CodeChef" class="brand-img-icon logo-light" />
      </a>
      <a href="${personal.socials.email}" class="social-pill email" title="Send Email">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm9.06 8.683L5.648 6.238 4.353 7.762l7.72 6.555 7.58-6.56-1.306-1.514-6.287 5.44z"/></svg>
      </a>
    `;
  }
}

/* -------------------------------------------------------------------------
 * 3. FLAGSHIP PROJECTS SHOWCASE (2x2 Grid with Uniform Mockup Ratio)
 * ------------------------------------------------------------------------- */
let allProjects = [];

function renderProjects(projects) {
  allProjects = projects;
  const container = document.getElementById('projects-grid') || document.getElementById('projects-stack');
  if (!container) return;

  displayFilteredProjects('all');

  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterButtons.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const category = e.currentTarget.getAttribute('data-filter');
      displayFilteredProjects(category);
    });
  });
}

function displayFilteredProjects(category) {
  const container = document.getElementById('projects-grid') || document.getElementById('projects-stack');
  if (!container) return;

  const filtered = category === 'all' 
    ? allProjects 
    : allProjects.filter(p => p.category === category);

  container.innerHTML = filtered.map(project => {
    const rawUrl = project.deployment?.liveUrl || '';
    const cleanUrl = rawUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') || `github.com/prashik24/${project.id}`;

    return `
      <article class="project-card-2x2" data-id="${project.id}">
        <!-- Realistic Browser Mockup Frame -->
        <div class="mockup-top-bar">
          <div class="mockup-window-dots">
            <span class="mockup-dot red"></span>
            <span class="mockup-dot yellow"></span>
            <span class="mockup-dot green"></span>
          </div>
          <div class="mockup-url-pill" title="${rawUrl}">
            <i class="ri-lock-line"></i> ${cleanUrl}
          </div>
          <div style="width: 36px;"></div>
        </div>

        <div class="project-img-wrapper">
          <img src="${project.image}" alt="${project.title} Screenshot" loading="lazy" />
          ${project.deployment ? `
            <div class="live-float-badge">
              <span class="live-dot"></span> Live • ${project.deployment.platform}
            </div>
          ` : ''}
        </div>

        <!-- Project Detail Content Side -->
        <div class="project-content-side">
          <div class="project-meta-row">
            <span class="project-category-tag">${project.categoryLabel}</span>
          </div>

          <div class="project-title">
            <h3>${project.title}</h3>
          </div>

          <p class="project-summary">${project.shortDescription}</p>

          <div class="project-tech-chips">
            ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>

          <ul class="project-achieve-list">
            ${project.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>

          ${project.stats && Object.keys(project.stats).length > 0 ? `
            <div class="project-stat-chips-grid">
              ${Object.entries(project.stats).map(([k, v]) => `
                <div class="project-stat-chip">
                  <span class="stat-lbl">${k.replace(/([A-Z])/g, ' $1')}:</span>
                  <span class="stat-val">${v}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="project-action-row">
            <div class="project-buttons">
              ${project.links.demo ? `
                <a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" title="Visit Live Application">
                  <i class="ri-external-link-line"></i> Live Demo
                </a>
              ` : ''}
              <a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" title="View Source on GitHub">
                <i class="ri-github-line"></i> Source Code
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* -------------------------------------------------------------------------
 * 3.5. OPEN SOURCE CONTRIBUTIONS (NumPy Upstream Bug Fixes)
 * ------------------------------------------------------------------------- */
function renderOpenSource(openSourceData) {
  const container = document.getElementById('opensource-container');
  if (!container || !openSourceData || !openSourceData.length) return;

  container.innerHTML = openSourceData.map(item => `
    <article class="os-card">
      <div class="os-card-header">
        <div class="os-org-meta">
          <div class="os-logo-box" title="${item.organization} Official Numerical Computing Logo">
            <img src="assets/images/logos/numpy.svg" alt="${item.organization} Official Logo" class="os-logo-img" />
          </div>
          <div class="os-titles">
            <div class="os-title-row">
              <h3 class="os-org-title">
                <span class="os-role-text">${item.role}</span> <span class="os-sep">–</span> <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" class="os-org-name">${item.organization}</a>
              </h3>
              <span class="os-status-pill">
                <i class="ri-git-merge-line"></i> ${item.status}
              </span>
            </div>
            <div class="os-meta-row">
              <span class="os-period"><i class="ri-calendar-line"></i> ${item.period}</span>
              <span class="os-meta-dot">•</span>
              <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" class="os-repo-link">
                <i class="ri-github-fill"></i> ${item.repo}
              </a>
            </div>
          </div>
        </div>
      </div>

      <p class="os-summary">${item.summary}</p>

      <div class="os-prs-grid">
        ${item.prs.map(pr => `
          <div class="os-pr-card">
            <div class="os-pr-top">
              <a href="${pr.url}" target="_blank" rel="noopener noreferrer" class="os-pr-badge">
                <i class="ri-git-pull-request-line"></i> ${pr.number}
              </a>
              <span class="os-pr-module">${pr.module}</span>
              <span class="os-pr-merged-pill"><i class="ri-check-line"></i> Merged</span>
            </div>
            <p class="os-pr-desc">${pr.title}</p>
            <div class="os-pr-footer">
              <span class="os-pr-tag"><i class="ri-price-tag-3-line"></i> ${pr.tag}</span>
              <a href="${pr.url}" target="_blank" rel="noopener noreferrer" class="os-pr-link">
                View on GitHub <i class="ri-arrow-right-up-line"></i>
              </a>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="os-highlights-box">
        <div class="os-hl-icon"><i class="ri-checkbox-circle-fill"></i></div>
        <div class="os-hl-text"><strong>Engineering Verification:</strong> ${item.highlights}</div>
      </div>
    </article>
  `).join('');
}

/* -------------------------------------------------------------------------
 * 4. ACHIEVEMENTS & COMPETITIVE PROGRAMMING (Official SVG Logos)
 * ------------------------------------------------------------------------- */
function getPlatformLogo(platform) {
  const p = (platform || '').toLowerCase();
  switch (p) {
    case 'codechef':
      return `
        <div class="achieve-logo-box codechef-logo-box" title="CodeChef Official Logo">
          <img src="assets/images/logos/codechef-white.svg" alt="CodeChef" class="brand-img-icon logo-dark" />
          <img src="assets/images/logos/codechef.svg" alt="CodeChef" class="brand-img-icon logo-light" />
        </div>
      `;
    case 'codeforces':
      return `
        <div class="achieve-logo-box codeforces-logo-box" title="Codeforces Official Logo">
          <img src="assets/images/logos/codeforces.png" alt="Codeforces" class="brand-img-icon" />
        </div>
      `;
    case 'leetcode':
      return `
        <div class="achieve-logo-box leetcode-logo-box" title="LeetCode Official Logo">
          <img src="assets/images/logos/leetcode.png" alt="LeetCode" class="brand-img-icon logo-dark" />
          <img src="assets/images/logos/leetcode-light.png" alt="LeetCode" class="brand-img-icon logo-light" />
        </div>
      `;
    case 'github':
      return `
        <div class="achieve-logo-box github-logo-box" title="GitHub Official Logo">
          <img src="assets/images/logos/github-white.svg" alt="GitHub" class="brand-img-icon logo-dark" />
          <img src="assets/images/logos/github.svg" alt="GitHub" class="brand-img-icon logo-light" />
        </div>
      `;
    case 'numpy':
      return `
        <div class="achieve-logo-box numpy-logo-box" title="NumPy Official Logo">
          <img src="assets/images/logos/numpy.svg" alt="NumPy" class="brand-img-icon" />
        </div>
      `;
    case 'adobe':
      return `
        <div class="achieve-logo-box adobe-logo-box" title="Adobe Official Logo">
          <img src="assets/images/logos/adobe.png" alt="Adobe" class="brand-img-icon" style="border-radius: 5px;" />
        </div>
      `;
    case 'naukri':
      return `
        <div class="achieve-logo-box naukri-logo-box" title="Naukri Campus Young Turks">
          <img src="assets/images/logos/naukri.png" alt="Naukri Campus" class="brand-img-icon" style="border-radius: 6px;" />
        </div>
      `;
    case 'algouniversity':
    default:
      return `
        <div class="achieve-logo-box algouniv-logo-box" title="AlgoUniversity Official Logo">
          <img src="assets/images/logos/algouniversity.png" alt="AlgoUniversity" class="brand-img-icon" style="border-radius: 6px;" />
        </div>
      `;
  }
}

function renderAchievements(achievements) {
  const container = document.getElementById('achievements-grid');
  if (!container) return;

  container.innerHTML = achievements.map(item => `
    <div class="achievement-card">
      <div class="achieve-header">
        ${getPlatformLogo(item.platform || '')}
        <span class="achieve-badge ${(item.platform || '').toLowerCase()}-badge">
          ${item.badge}
        </span>
      </div>
      <h3 class="achieve-title">${item.title}</h3>
      <div class="achieve-rating">${item.rating}</div>
      <p class="achieve-desc">${item.description}</p>
      <div class="achieve-links-row">
        ${item.links
          ? item.links.map(link => `
              <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="achieve-link">
                ${link.label} <i class="ri-arrow-right-up-line"></i>
              </a>
            `).join('')
          : `
              <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="achieve-link">
                ${item.linkLabel || 'Verified Profile'} <i class="ri-arrow-right-up-line"></i>
              </a>
            `
        }
      </div>
    </div>
  `).join('');
}

/* -------------------------------------------------------------------------
 * 5. TECHNICAL SKILLS MATRIX
 * ------------------------------------------------------------------------- */
function renderSkills(skillsData) {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = skillsData.categories.map(category => `
    <div class="skill-category-card">
      <div class="category-title-wrap">
        <div class="category-icon">
          <i class="ri-${category.icon === 'terminal' ? 'code-box-line' : category.icon === 'layers' ? 'stack-line' : category.icon === 'database' ? 'database-2-line' : 'cpu-line'}"></i>
        </div>
        <h3 class="category-title">${category.title}</h3>
      </div>
      <div class="skill-items-wrap">
        ${category.items.map(skill => `
          <div class="skill-item">
            <div class="skill-name">${skill.name}</div>
            <div class="skill-sub">
              <span class="skill-level">${skill.level}</span>
              <span class="skill-tag">${skill.tag}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* -------------------------------------------------------------------------
 * 6. EDUCATION & LEADERSHIP TIMELINE
 * ------------------------------------------------------------------------- */
function renderTimelines(education, responsibilities) {
  const eduContainer = document.getElementById('education-timeline');
  if (eduContainer) {
    eduContainer.innerHTML = education.map(item => `
      <div class="timeline-item">
        <div class="timeline-dot ${item.current ? 'current' : ''}"></div>
        <div class="timeline-card">
          <div class="timeline-meta">
            <span class="timeline-period">${item.period}</span>
            <span class="timeline-score">${item.score}</span>
          </div>
          <div class="timeline-card-top">
            ${item.logo ? `
              <div class="timeline-logo-box">
                <img src="${item.logo}" alt="${item.institution} logo" class="timeline-logo-img" loading="lazy" />
              </div>
            ` : ''}
            <div class="timeline-title-wrap">
              <h4 class="timeline-institution">${item.institution}</h4>
              <div class="timeline-degree">${item.degree} • ${item.location}</div>
            </div>
          </div>
          <ul class="timeline-details">
            ${item.details.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  const respContainer = document.getElementById('leadership-timeline');
  if (respContainer) {
    respContainer.innerHTML = responsibilities.map(item => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-meta">
            <span class="timeline-period">${item.period}</span>
            <span class="timeline-score">${item.institution}</span>
          </div>
          <div class="timeline-card-top">
            ${item.logo ? `
              <div class="timeline-logo-box ${item.logoDark ? 'dark-logo-box' : ''}">
                <img src="${item.logo}" alt="${item.organization} logo" class="timeline-logo-img" loading="lazy" />
              </div>
            ` : ''}
            <div class="timeline-title-wrap">
              <h4 class="timeline-institution">${item.role}</h4>
              <div class="timeline-degree">${item.organization}</div>
            </div>
          </div>
          <ul class="timeline-details">
            ${item.points.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }
}

/* -------------------------------------------------------------------------
 * 7. CONTACT SECTION & CLIPBOARD
 * ------------------------------------------------------------------------- */
function renderContact(personal) {
  const contactContainer = document.getElementById('contact-methods-list');
  if (!contactContainer) return;

  contactContainer.innerHTML = `
    <div class="contact-method-item">
      <div class="contact-icon email" title="Email">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm9.06 8.683L5.648 6.238 4.353 7.762l7.72 6.555 7.58-6.56-1.306-1.514-6.287 5.44z"/></svg>
      </div>
      <div class="contact-details">
        <span class="contact-lbl">Email Address</span>
        <span class="contact-val" id="email-text">${personal.email}</span>
      </div>
      <button class="copy-btn" onclick="copyToClipboard('${personal.email}', 'Email copied to clipboard!')" title="Copy Email">
        <i class="ri-file-copy-line"></i>
      </button>
    </div>

    <div class="contact-method-item">
      <div class="contact-icon phone" title="Phone">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M21 16.42v3.536a1 1 0 0 1-.93.998c-.427.03-.81.046-1.07.046-8.837 0-16-7.163-16-16 0-.26.015-.643.046-1.07A1 1 0 0 1 4.044 3H7.58a1 1 0 0 1 .982.804l.745 3.725a1 1 0 0 1-.418 1.004l-2.008 1.506a12.04 12.04 0 0 0 6.082 6.082l1.506-2.008a1 1 0 0 1 1.004-.418l3.725.745a1 1 0 0 1 .804.982z"/></svg>
      </div>
      <div class="contact-details">
        <span class="contact-lbl">Phone Number</span>
        <span class="contact-val" id="phone-text">${personal.phone}</span>
      </div>
      <button class="copy-btn" onclick="copyToClipboard('${personal.phone}', 'Phone copied to clipboard!')" title="Copy Phone">
        <i class="ri-file-copy-line"></i>
      </button>
    </div>

    <div class="contact-method-item">
      <div class="contact-icon location" title="Location">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.9l4.95-4.95a7 7 0 1 0-9.9 0L12 20.9zm0 2.828l-6.364-6.364a9 9 0 1 1 12.728 0L12 23.728zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>
      </div>
      <div class="contact-details">
        <span class="contact-lbl">Location</span>
        <span class="contact-val">${personal.location} (IIIT Lucknow)</span>
      </div>
    </div>

    <div class="contact-method-item">
      <div class="contact-icon linkedin" title="LinkedIn">
        <img src="assets/images/logos/linkedin.svg" alt="LinkedIn" class="brand-img-icon" />
      </div>
      <div class="contact-details">
        <span class="contact-lbl">LinkedIn</span>
        <a href="${personal.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-val">
          linkedin.com/in/prashik-humane-510728289
        </a>
      </div>
    </div>

    <div class="contact-method-item">
      <div class="contact-icon github" title="GitHub">
        <img src="assets/images/logos/github-white.svg" alt="GitHub" class="brand-img-icon logo-dark" />
        <img src="assets/images/logos/github.svg" alt="GitHub" class="brand-img-icon logo-light" />
      </div>
      <div class="contact-details">
        <span class="contact-lbl">GitHub</span>
        <a href="${personal.socials.github}" target="_blank" rel="noopener noreferrer" class="contact-val">
          github.com/prashik24 (2,000+ Contributions)
        </a>
      </div>
    </div>
  `;
}

window.copyToClipboard = function(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg);
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(successMsg);
  });
};

/* -------------------------------------------------------------------------
 * 8. NAVIGATION & SCROLL TRACKING
 * ------------------------------------------------------------------------- */
function setupNavigation() {
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  // Immediate active class switch on click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }
  });

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = mobileDrawer.classList.contains('open') ? 'ri-close-line' : 'ri-menu-line';
      }
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'ri-menu-line';
      });
    });
  }
}

/* -------------------------------------------------------------------------
 * 10. CONTACT FORM DISPATCH
 * ------------------------------------------------------------------------- */
function setupContactForm(receiverEmail) {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill out all required fields.';
      status.className = 'form-status error';
      return;
    }

    const mailtoLink = `mailto:${receiverEmail}?subject=${encodeURIComponent(subject || `Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`Hi Prashik,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    status.textContent = 'Opening your email client to send message directly to Prashik...';
    status.className = 'form-status success';
    
    setTimeout(() => {
      window.location.href = mailtoLink;
      form.reset();
    }, 600);
  });
}

/* -------------------------------------------------------------------------
 * TOAST NOTIFICATIONS
 * ------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="ri-checkbox-circle-fill" style="color: var(--accent-emerald);"></i> ${message}`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}
