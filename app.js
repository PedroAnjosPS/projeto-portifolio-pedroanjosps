(() => {
  'use strict';

  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const THEME_KEY = 'pedro_portfolio_retro_theme_v3';
  const CACHE_KEY = `pedro_portfolio_gh_cache_${cfg.githubUsername}_v4`;
  const CACHE_TTL_MS = 15 * 60 * 1000;
  const PAGE_SIZE = 6;

  const AREAS = ['Todos', 'Full-Stack', 'Back-end', 'Front-end', 'Banco de Dados', 'Games & Outros'];

  const BACKEND_LANGS = new Set(['java', 'c#', 'php', 'python', 'go', 'kotlin', 'ruby', 'rust']);
  const FRONTEND_LANGS = new Set(['html', 'css', 'javascript', 'typescript', 'scss', 'vue', 'react']);
  const DB_LANGS = new Set(['tsql', 'sql', 'plpgsql', 'plsql']);

  const LANG_COLORS = {
    Java: '#ff6b2b',
    'C#': '#34d399',
    PHP: '#8b96e0',
    JavaScript: '#f7c931',
    TypeScript: '#4e8dff',
    HTML: '#e53935',
    CSS: '#38bdf8',
    TSQL: '#f43f5e',
    Dockerfile: '#2a6df4',
    React: '#38bdf8',
    'Game Maker Language': '#34d399',
    Excel: '#22c55e',
    'Jupyter Notebook': '#ff6b2b'
  };

  let allRepos = [];
  let repoMap = new Map();
  let selectedArea = 'Todos';
  let visibleCount = PAGE_SIZE;
  let toastTimer = null;

  const dom = {
    html: document.documentElement,
    btnTheme: document.getElementById('btn-theme'),
    themeLabel: document.getElementById('theme-label'),
    btnMenu: document.getElementById('btn-menu'),
    navLinks: document.getElementById('nav-links'),
    brandName: document.getElementById('brand-name'),
    heroTag: document.getElementById('hero-tag'),
    heroLocation: document.getElementById('hero-location'),
    heroRole: document.getElementById('hero-role'),
    heroBio: document.getElementById('hero-bio'),
    heroGithubLink: document.getElementById('hero-github-link'),
    heroLinkedinLink: document.getElementById('hero-linkedin-link'),
    btnHeroCopyEmail: document.getElementById('btn-hero-copy-email'),
    profileAvatar: document.getElementById('profile-avatar'),
    cardStatus: document.getElementById('card-status'),
    statRepos: document.getElementById('stat-repos'),
    statPrimaryLang: document.getElementById('stat-primary-lang'),
    statFollowers: document.getElementById('stat-followers'),
    coreStackStrip: document.getElementById('core-stack-strip'),
    aboutParagraphs: document.getElementById('about-paragraphs'),
    playerSpecList: document.getElementById('player-spec-list'),
    featuredGrid: document.getElementById('featured-grid'),
    skillsGrid: document.getElementById('skills-grid'),
    questList: document.getElementById('quest-list'),
    githubSyncStatus: document.getElementById('github-sync-status'),
    areaTabs: document.getElementById('area-tabs'),
    repoSearchInput: document.getElementById('repo-search-input'),
    repoLangSelect: document.getElementById('repo-lang-select'),
    repoSort: document.getElementById('repo-sort'),
    toggleOnlyDescribed: document.getElementById('toggle-only-described'),
    repoCounter: document.getElementById('repo-counter'),
    btnClearFilters: document.getElementById('btn-clear-filters'),
    repoList: document.getElementById('repo-list'),
    repoPagination: document.getElementById('repo-pagination'),
    btnShowMore: document.getElementById('btn-show-more'),
    btnShowLess: document.getElementById('btn-show-less'),
    contactEmailLink: document.getElementById('contact-email-link'),
    btnCopyEmail: document.getElementById('btn-copy-email'),
    copyEmailLabel: document.getElementById('copy-email-label'),
    contactLinkedinLink: document.getElementById('contact-linkedin-link'),
    contactGithubLink: document.getElementById('contact-github-link'),
    footerYear: document.getElementById('footer-year'),
    dialog: document.getElementById('project-dialog'),
    btnCloseDialog: document.getElementById('btn-close-dialog'),
    dialogBadge: document.getElementById('dialog-badge'),
    dialogTitle: document.getElementById('dialog-title'),
    dialogTagline: document.getElementById('dialog-tagline'),
    dialogDescription: document.getElementById('dialog-description'),
    dialogHighlights: document.getElementById('dialog-highlights'),
    dialogStack: document.getElementById('dialog-stack'),
    dialogMeta: document.getElementById('dialog-meta'),
    dialogLiveBtn: document.getElementById('dialog-live-btn'),
    dialogRepoBtn: document.getElementById('dialog-repo-btn'),
    toast: document.getElementById('toast')
  };

  // =========================================================================
  // Utilitários & Classificação Correta (Full-Stack / Back / Front / DB / Games)
  // =========================================================================

  function escapeHtml(str) {
    const el = document.createElement('div');
    el.textContent = str ?? '';
    return el.innerHTML;
  }

  function safeUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) return trimmed;
    return '';
  }

  function formatShortDate(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
  }

  function getRepoLanguages(repo) {
    const audited = cfg.repoLanguagesAudit?.[repo.name];
    if (Array.isArray(audited) && audited.length > 0) return audited;
    if (repo.language) return [repo.language];
    return [];
  }

  function classifyRepoArea(repo, langs) {
    const overrides = cfg.repoAreaOverrides || {};
    if (overrides[repo.name]) return overrides[repo.name];

    const lowerLangs = langs.map((l) => String(l).toLowerCase());
    const name = String(repo.name || '').toLowerCase();

    if (lowerLangs.some((l) => l.includes('game maker')) || name.includes('game') || name.includes('tank')) {
      return 'Games & Outros';
    }

    const hasBackend = lowerLangs.some((l) => BACKEND_LANGS.has(l));
    const hasFrontendWeb = lowerLangs.some((l) => FRONTEND_LANGS.has(l));
    const hasDbOnly = lowerLangs.length > 0 && lowerLangs.every((l) => DB_LANGS.has(l));

    if (hasDbOnly || name.includes('banco-de-dados')) return 'Banco de Dados';
    if (hasBackend && hasFrontendWeb) return 'Full-Stack';
    if (hasBackend) return 'Back-end';
    if (hasFrontendWeb) return 'Front-end';
    return 'Games & Outros';
  }

  function getVerifiedLiveUrl(repo, area) {
    if (!repo || area !== 'Front-end') return '';
    const verifiedSet = new Set((cfg.verifiedPagesRepos || []).map((n) => n.toLowerCase()));
    const nameLower = String(repo.name || '').toLowerCase();
    if (repo.has_pages === true || verifiedSet.has(nameLower)) {
      return `https://${cfg.githubUsername.toLowerCase()}.github.io/${repo.name}/`;
    }
    return '';
  }

  function areaBadgeClass(area) {
    if (area === 'Full-Stack') return 'a-full';
    if (area === 'Back-end') return 'a-back';
    if (area === 'Front-end') return 'a-front';
    if (area === 'Banco de Dados') return 'a-db';
    return 'a-other';
  }

  function cardAreaClass(area) {
    if (area === 'Full-Stack') return 'area-full';
    if (area === 'Back-end') return 'area-back';
    if (area === 'Front-end') return 'area-front';
    return 'area-game';
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2400);
  }

  // =========================================================================
  // Tema (CRT NIGHT <-> MANUAL PAPER)
  // =========================================================================

  function applyTheme(theme) {
    dom.html.setAttribute('data-theme', theme);
    dom.themeLabel.textContent = theme === 'dark' ? 'ESCURO' : 'CLARO';
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }
    applyTheme(saved === 'light' || saved === 'dark' ? saved : 'dark');
  }

  function toggleTheme() {
    const next = dom.html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignora restrição local
    }
    showToast(next === 'dark' ? 'Tema escuro ativado' : 'Tema claro ativado');
  }

  // =========================================================================
  // Renderização Estática
  // =========================================================================

  function renderStaticContent() {
    const p = cfg.profile;

    dom.brandName.textContent = p.displayName;
    dom.heroTag.textContent = p.heroTag;
    dom.heroLocation.textContent = p.location;
    dom.heroRole.textContent = p.role;
    dom.heroBio.textContent = p.heroBio;
    dom.heroGithubLink.href = safeUrl(p.github) || '#';
    dom.heroLinkedinLink.href = safeUrl(p.linkedin) || '#';

    dom.profileAvatar.src = p.avatarFallback;
    dom.cardStatus.textContent = p.statusText;

    dom.coreStackStrip.innerHTML = (p.coreStack || [])
      .map((tech) => `<span class="console-chip">${escapeHtml(tech)}</span>`)
      .join('');

    dom.aboutParagraphs.innerHTML = p.aboutParagraphs
      .map((text) => `<p>${escapeHtml(text)}</p>`)
      .join('');

    dom.playerSpecList.innerHTML = cfg.playerCardStats
      .map(
        (row) => `
        <div class="spec-row">
          <dt>${escapeHtml(row.label)}</dt>
          <dd>${escapeHtml(row.value)}</dd>
        </div>`
      )
      .join('');

    dom.skillsGrid.innerHTML = cfg.skills
      .map(
        (group) => `
        <article class="skill-box">
          <div class="skill-box-bar pal-${escapeHtml(group.palette || 'cobalt')}"></div>
          <div class="skill-box-inner">
            <h3>${escapeHtml(group.group)}</h3>
            <ul class="skill-tags">
              ${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </article>`
      )
      .join('');

    const stageLabels = { done: 'FEITO', current: 'AGORA', next: 'PRÓXIMO' };
    dom.questList.innerHTML = cfg.questLog
      .map(
        (q) => `
        <li class="stage-item ${escapeHtml(q.status)}">
          <span class="stage-tag">${stageLabels[q.status] || 'PRÓXIMO'}</span>
          <span>${escapeHtml(q.label)}</span>
        </li>`
      )
      .join('');

    dom.contactEmailLink.href = `mailto:${p.email}`;
    dom.copyEmailLabel.textContent = p.email;
    dom.contactLinkedinLink.href = safeUrl(p.linkedin) || '#';
    dom.contactGithubLink.href = safeUrl(p.github) || '#';
    dom.footerYear.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // Projetos em Destaque — Capas Físicas com Lombada
  // =========================================================================

  function renderFeaturedProjects() {
    dom.featuredGrid.innerHTML = cfg.featuredProjects
      .map((proj, index) => {
        const ghRepo = repoMap.get((proj.repoName || '').toLowerCase());
        const liveUrl = proj.area === 'Front-end'
          ? safeUrl(proj.liveUrl || (ghRepo ? getVerifiedLiveUrl(ghRepo, 'Front-end') : ''))
          : '';
        const repoUrl = safeUrl(proj.repoUrl || ghRepo?.html_url || cfg.profile.github);

        return `
          <article class="game-case">
            <div class="case-spine pal-${escapeHtml(proj.palette || 'cobalt')}" aria-hidden="true">
              <span class="spine-code">${escapeHtml(proj.spineLabel || 'DEV')}</span>
              <span class="spine-year">${escapeHtml(proj.year || '')}</span>
            </div>

            <div class="case-main">
              <div class="case-body">
                <div class="case-top-meta">
                  <span class="area-pill ${cardAreaClass(proj.area)}">${escapeHtml(proj.area)}</span>
                  ${liveUrl ? `<span class="online-tag">● ONLINE</span>` : `<span class="mono" style="font-size:0.68rem;color:var(--text-soft);">${escapeHtml(proj.badge)}</span>`}
                </div>

                <h3 class="case-title">${escapeHtml(proj.title)}</h3>
                <p class="case-tagline">${escapeHtml(proj.tagline)}</p>

                <div class="chip-row">
                  ${proj.stack.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join('')}
                </div>
              </div>

              <div class="case-footer">
                <button type="button" class="case-btn primary" data-open-project="${index}">Ver detalhes</button>
                ${
                  liveUrl
                    ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="case-btn">Online ↗</a>`
                    : ''
                }
                <a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="case-btn">GitHub ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    dom.featuredGrid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectDialog(cfg.featuredProjects[Number(btn.dataset.openProject)]);
      });
    });
  }

  function openProjectDialog(proj) {
    if (!proj) return;
    const ghRepo = repoMap.get((proj.repoName || '').toLowerCase());
    const liveUrl = proj.area === 'Front-end'
      ? safeUrl(proj.liveUrl || (ghRepo ? getVerifiedLiveUrl(ghRepo, 'Front-end') : ''))
      : '';
    const repoUrl = safeUrl(proj.repoUrl || ghRepo?.html_url || cfg.profile.github);

    dom.dialogBadge.textContent = `${proj.area} · ${proj.badge} · ${proj.year}`;
    dom.dialogTitle.textContent = proj.title;
    dom.dialogTagline.textContent = proj.tagline;
    dom.dialogDescription.textContent = proj.description;

    dom.dialogHighlights.innerHTML = (proj.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    dom.dialogStack.innerHTML = (proj.stack || [])
      .map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`)
      .join('');

    const updated = ghRepo?.updated_at ? `Atualizado em ${formatShortDate(ghRepo.updated_at)}` : 'Projeto em destaque';
    const extra = ghRepo ? ` · ★ ${ghRepo.stargazers_count} · ⑂ ${ghRepo.forks_count}` : '';
    dom.dialogMeta.textContent = `${updated}${extra}`;

    if (liveUrl) {
      dom.dialogLiveBtn.href = liveUrl;
      dom.dialogLiveBtn.hidden = false;
    } else {
      dom.dialogLiveBtn.hidden = true;
    }

    dom.dialogRepoBtn.href = repoUrl;

    if (typeof dom.dialog.showModal === 'function') {
      dom.dialog.showModal();
    } else {
      dom.dialog.setAttribute('open', '');
    }
  }

  function closeProjectDialog() {
    if (typeof dom.dialog.close === 'function') {
      dom.dialog.close();
    } else {
      dom.dialog.removeAttribute('open');
    }
  }

  // =========================================================================
  // GitHub API + Classificação Multi-Linguagem + Paginação Exata
  // =========================================================================

  async function fetchGitHubData() {
    const user = cfg.githubUsername;

    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS && Array.isArray(cached.repos)) {
          applyGitHubData(cached.profile, cached.repos, 'cache');
          return;
        }
      }
    } catch {
      // Segue para API
    }

    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(user)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=100`)
      ]);

      if (!profileRes.ok || !reposRes.ok) {
        throw new Error(`HTTP ${profileRes.status}/${reposRes.status}`);
      }

      const [profileData, reposData] = await Promise.all([profileRes.json(), reposRes.json()]);
      const cleanRepos = Array.isArray(reposData)
        ? reposData.filter((r) => String(r.name).toLowerCase() !== user.toLowerCase())
        : [];

      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), profile: profileData, repos: cleanRepos })
        );
      } catch {
        // Ignora limite de storage
      }

      applyGitHubData(profileData, cleanRepos, 'live');
    } catch {
      applyGitHubData(null, cfg.fallbackRepos || [], 'fallback');
    }
  }

  function applyGitHubData(profileData, rawRepos, source) {
    allRepos = rawRepos.map((repo) => {
      const langs = getRepoLanguages(repo);
      const area = classifyRepoArea(repo, langs);
      return {
        ...repo,
        _langs: langs,
        _area: area,
        _liveUrl: getVerifiedLiveUrl(repo, area)
      };
    });
    repoMap = new Map(allRepos.map((r) => [String(r.name).toLowerCase(), r]));

    if (profileData) {
      if (profileData.avatar_url) dom.profileAvatar.src = profileData.avatar_url;
      if (typeof profileData.public_repos === 'number') {
        dom.statRepos.textContent = String(profileData.public_repos);
      }
      if (typeof profileData.followers === 'number') {
        dom.statFollowers.textContent = String(profileData.followers);
      }
    }

    // Conta presença de cada linguagem considerando TODAS as linguagens dos projetos
    const langCounts = {};
    allRepos.forEach((r) => {
      r._langs.forEach((lang) => {
        langCounts[lang] = (langCounts[lang] || 0) + 1;
      });
    });

    if (langCounts.Java) {
      dom.statPrimaryLang.textContent = 'Java';
    } else {
      const topLang = Object.entries(langCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
      if (topLang) dom.statPrimaryLang.textContent = topLang;
    }

    if (source === 'live') {
      dom.githubSyncStatus.textContent = `● GitHub ao vivo · ${allRepos.length} repos`;
    } else if (source === 'cache') {
      dom.githubSyncStatus.textContent = `● GitHub conectado · ${allRepos.length} repos`;
    } else {
      dom.githubSyncStatus.textContent = `● Modo local · ${allRepos.length} repos`;
    }

    renderFeaturedProjects();
    renderAreaTabs();
    populateLanguageSelect(langCounts);
    renderRepos();
  }

  function renderAreaTabs() {
    const counts = { Todos: allRepos.length };
    AREAS.slice(1).forEach((area) => {
      counts[area] = allRepos.filter((r) => r._area === area).length;
    });

    dom.areaTabs.innerHTML = AREAS.map((area) => {
      const isActive = area === selectedArea;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="area-tab ${isActive ? 'active' : ''}"
          data-area="${escapeHtml(area)}"
        >
          ${escapeHtml(area)} <span>${counts[area] || 0}</span>
        </button>`;
    }).join('');

    dom.areaTabs.querySelectorAll('[data-area]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedArea = btn.dataset.area;
        visibleCount = PAGE_SIZE;
        renderAreaTabs();
        renderRepos();
      });
    });
  }

  function populateLanguageSelect(langCounts) {
    const currentVal = dom.repoLangSelect.value || 'all';
    const langs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);

    dom.repoLangSelect.innerHTML = [
      `<option value="all">Todas linguagens</option>`,
      ...langs.map(
        ([lang, count]) => `<option value="${escapeHtml(lang)}">${escapeHtml(lang)} (${count})</option>`
      )
    ].join('');

    if ([...dom.repoLangSelect.options].some((opt) => opt.value === currentVal)) {
      dom.repoLangSelect.value = currentVal;
    }
  }

  function getFilteredRepos() {
    const query = dom.repoSearchInput.value.trim().toLowerCase();
    const lang = dom.repoLangSelect.value;
    const sortBy = dom.repoSort.value;
    const onlyDescribed = dom.toggleOnlyDescribed.checked;

    const filtered = allRepos.filter((repo) => {
      if (selectedArea !== 'Todos' && repo._area !== selectedArea) return false;
      if (lang !== 'all' && !repo._langs.includes(lang)) return false;
      if (onlyDescribed && !(repo.description && repo.description.trim())) return false;
      if (query) {
        const hay = `${repo.name} ${repo.description || ''} ${repo._langs.join(' ')} ${repo._area}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'stars') {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0) || new Date(b.updated_at) - new Date(a.updated_at);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name, 'pt-BR');
      }
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

    return filtered;
  }

  function hasActiveFilters() {
    return (
      selectedArea !== 'Todos' ||
      dom.repoLangSelect.value !== 'all' ||
      dom.repoSearchInput.value.trim() !== '' ||
      dom.toggleOnlyDescribed.checked
    );
  }

  function renderRepos() {
    const filtered = getFilteredRepos();
    const totalFiltered = filtered.length;
    const slice = filtered.slice(0, visibleCount);
    const remaining = Math.max(0, totalFiltered - slice.length);

    dom.btnClearFilters.hidden = !hasActiveFilters();

    if (totalFiltered === 0) {
      dom.repoCounter.textContent = '0 repositórios encontrados';
      dom.repoList.innerHTML = `<div class="repo-empty">Nenhum repositório corresponde a esses filtros.</div>`;
      dom.btnShowMore.textContent = '';
      dom.btnShowMore.hidden = true;
      dom.btnShowLess.hidden = true;
      dom.repoPagination.hidden = true;
      return;
    }

    dom.repoCounter.textContent = `Mostrando ${slice.length} de ${totalFiltered} ${
      totalFiltered === 1 ? 'repositório' : 'repositórios'
    }`;

    dom.repoList.innerHTML = slice
      .map((repo) => {
        const repoUrl = safeUrl(repo.html_url);
        const liveUrl = safeUrl(repo._liveUrl);
        const dateLabel = formatShortDate(repo.updated_at);
        const langsHtml = (repo._langs.length ? repo._langs.slice(0, 4) : ['Projeto'])
          .map((lang) => {
            const dot = LANG_COLORS[lang] || 'var(--cobalt-bright)';
            return `<span class="repo-lang-chip"><span class="lang-dot" style="background:${dot}"></span>${escapeHtml(lang)}</span>`;
          })
          .join('');

        return `
          <article class="repo-row">
            <div class="repo-row-main">
              <div class="repo-row-head">
                <a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="repo-name">
                  ${escapeHtml(repo.name)}
                </a>
                <span class="repo-area-badge ${areaBadgeClass(repo._area)}">${escapeHtml(repo._area)}</span>
                <span class="repo-lang-list">${langsHtml}</span>
                ${repo.stargazers_count > 0 ? `<span class="mono" style="font-size:0.72rem;color:var(--gold);">★ ${repo.stargazers_count}</span>` : ''}
              </div>
              <p class="repo-desc-line">
                ${escapeHtml(repo.description || 'Repositório de código e prática no GitHub.')}
              </p>
            </div>

            <div class="repo-row-right">
              ${dateLabel ? `<span class="mono repo-date">${escapeHtml(dateLabel)}</span>` : ''}
              ${liveUrl ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="repo-mini-link live">Demo ↗</a>` : ''}
              <a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="repo-mini-link">Código ↗</a>
            </div>
          </article>
        `;
      })
      .join('');

    const canShowMore = remaining > 0;
    const canShowLess = slice.length > PAGE_SIZE;

    if (canShowMore) {
      dom.btnShowMore.textContent = `Mostrar mais (+${remaining})`;
      dom.btnShowMore.hidden = false;
    } else {
      dom.btnShowMore.textContent = '';
      dom.btnShowMore.hidden = true;
    }

    dom.btnShowLess.hidden = !canShowLess;
    dom.repoPagination.hidden = !canShowMore && !canShowLess;
  }

  // =========================================================================
  // Eventos
  // =========================================================================

  async function copyEmail() {
    const email = cfg.profile.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast(`E-mail copiado: ${email}`);
    } catch {
      showToast(`E-mail: ${email}`);
    }
  }

  function setupActiveNav() {
    const sections = [...document.querySelectorAll('main section[id]')];
    const links = [...dom.navLinks.querySelectorAll('a[href^="#"]')];

    const onScroll = () => {
      const pos = window.scrollY + 130;
      let current = '';
      sections.forEach((sec) => {
        if (pos >= sec.offsetTop) current = sec.id;
      });
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function bindEvents() {
    dom.btnTheme.addEventListener('click', toggleTheme);

    dom.btnMenu.addEventListener('click', () => {
      const open = dom.navLinks.classList.toggle('open');
      dom.btnMenu.setAttribute('aria-expanded', String(open));
    });

    dom.navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        dom.navLinks.classList.remove('open');
        dom.btnMenu.setAttribute('aria-expanded', 'false');
      });
    });

    dom.repoSearchInput.addEventListener('input', () => {
      visibleCount = PAGE_SIZE;
      renderRepos();
    });

    dom.repoLangSelect.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      renderRepos();
    });

    dom.repoSort.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      renderRepos();
    });

    dom.toggleOnlyDescribed.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      renderRepos();
    });

    dom.btnClearFilters.addEventListener('click', () => {
      selectedArea = 'Todos';
      dom.repoLangSelect.value = 'all';
      dom.repoSearchInput.value = '';
      dom.toggleOnlyDescribed.checked = false;
      dom.repoSort.value = 'updated';
      visibleCount = PAGE_SIZE;
      renderAreaTabs();
      renderRepos();
    });

    dom.btnShowMore.addEventListener('click', () => {
      visibleCount += PAGE_SIZE;
      renderRepos();
    });

    dom.btnShowLess.addEventListener('click', () => {
      visibleCount = PAGE_SIZE;
      renderRepos();
    });

    dom.btnHeroCopyEmail.addEventListener('click', copyEmail);
    dom.btnCopyEmail.addEventListener('click', copyEmail);

    dom.btnCloseDialog.addEventListener('click', closeProjectDialog);
    dom.dialog.addEventListener('click', (e) => {
      if (e.target === dom.dialog) closeProjectDialog();
    });
  }

  // Inicialização
  initTheme();
  renderStaticContent();
  renderFeaturedProjects();
  bindEvents();
  setupActiveNav();
  fetchGitHubData();
})();
