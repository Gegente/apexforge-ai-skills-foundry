/* =========================================================================
   APEXFORGE V9 — 1,080+ PROFESSIONAL DOMAINS • 10,800 SKILLS • 10,800 PROMPTS
   DISTINCT PER-PAGE ARCHITECTURAL UI • WEBSITE CREATION & GET AI -85% TOKEN
   OUTLINED SVG ICONS ONLY (0 EMOJIS) • LIGHT MODE DEFAULT
   ========================================================================= */

(function () {
  'use strict';

  const ALL_SKILLS = buildAllSkills();
  const ALL_PROMPTS = buildAllPrompts();
  const INSTALLER_KITS = buildInstallerKits(ALL_SKILLS);
  const SKILL_MAP = new Map(ALL_SKILLS.map((s) => [s.id, s]));
  const PROMPT_MAP = new Map(ALL_PROMPTS.map((p) => [p.id, p]));
  const KIT_MAP = new Map(INSTALLER_KITS.map((k) => [k.id, k]));
  const SUBDOMAIN_BY_ID = new Map(SUBDOMAINS.map((sd) => [sd.id, sd]));

  /* ==================== 100% OUTLINED SVG ICON SYSTEM (ZERO EMOJIS) ==================== */
  const ICON_PATHS = {
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
  };

  function iconSvg(name, cls = 'ui-icon') {
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.check}</svg>`;
  }

  const I18N = {
    vi: {
      tabSkills: 'Thư Viện Skills',
      tabPrompts: 'Siêu Prompts',
      tabInstallers: 'Bộ Cài',
      tabGuide: 'Hướng Dẫn',
      tabSaved: 'Đã Lưu',
      heroBadge: `${SUBDOMAINS.length.toLocaleString()}+ LĨNH VỰC CHUYÊN SÂU • ${ALL_SKILLS.length.toLocaleString()} SKILLS • ${ALL_PROMPTS.length.toLocaleString()} PROMPTS`,
      heroDesc: `Mở khóa 100% miễn phí <strong>${ALL_SKILLS.length.toLocaleString()} bộ Skill tách rời</strong> &amp; <strong>${ALL_PROMPTS.length.toLocaleString()} Mega-Prompts 10 tầng siêu chi tiết</strong> trải rộng trên <strong>${SUBDOMAINS.length.toLocaleString()} lĩnh vực chuyên nghiệp</strong> — nổi bật với hệ <strong>Tạo Website Đẳng Cấp Awwwards</strong> và công nghệ <strong>Get AI giảm 85% token nhưng chất lượng vượt trội bản nhiều token</strong>.`,
      ctaSkills: `Khám Phá ${ALL_SKILLS.length.toLocaleString()} Skills`,
      ctaPrompts: `Mở ${ALL_PROMPTS.length.toLocaleString()} Prompts`,
      compatLabel: 'Cài tự động & chạy chuẩn trên:',
      mDomainsLbl: 'Lĩnh Vực Chuyên Sâu',
      mSkillsLbl: 'Bộ Skill Tách Rời',
      mPromptsLbl: 'Studio Mega-Prompts',
      mCoreLbl: `${SUBDOMAINS.length.toLocaleString()} Lĩnh Vực Toàn Diện • ${INSTALLER_KITS.length} Bộ Cài Tự Động 1-Click`,
      pillarHeading: 'Chọn Nhanh 6 Hệ Sinh Thái Trọng Tâm Siêu Chuyên Sâu',
      showAllDomains: `Tất Cả ${SUBDOMAINS.length.toLocaleString()} Lĩnh Vực`,
      footerCopy: `Hệ sinh thái mở 100% miễn phí gồm ${SUBDOMAINS.length.toLocaleString()}+ lĩnh vực chuyên nghiệp, ${ALL_SKILLS.length.toLocaleString()} AI Skills chuẩn SKILL.md, ${ALL_PROMPTS.length.toLocaleString()} Studio Mega-Prompts 10 tầng, hệ Tạo Website Đỉnh Cao và công nghệ Get AI tiết kiệm 85% token vượt trội bản nhiều token.`
    },
    en: {
      tabSkills: 'Skill Library',
      tabPrompts: 'Super Prompts',
      tabInstallers: 'Installers',
      tabGuide: 'Guide',
      tabSaved: 'Saved',
      heroBadge: `${SUBDOMAINS.length.toLocaleString()}+ SPECIALIZED DOMAINS • ${ALL_SKILLS.length.toLocaleString()} SKILLS • ${ALL_PROMPTS.length.toLocaleString()} PROMPTS`,
      heroDesc: `100% free & open access to <strong>${ALL_SKILLS.length.toLocaleString()} executable AI Skills</strong> and <strong>${ALL_PROMPTS.length.toLocaleString()} 10-layer Studio Mega-Prompts</strong> across <strong>${SUBDOMAINS.length.toLocaleString()} professional domains</strong> — featuring <strong>Awwwards Website Creation</strong> &amp; <strong>Get AI -85% Token Anti-Laziness Engine</strong>.`,
      ctaSkills: `Explore ${ALL_SKILLS.length.toLocaleString()} Skills`,
      ctaPrompts: `Browse ${ALL_PROMPTS.length.toLocaleString()} Prompts`,
      compatLabel: 'Auto-install & ready for:',
      mDomainsLbl: 'Professional Domains',
      mSkillsLbl: 'Standalone AI Skills',
      mPromptsLbl: 'Studio Mega-Prompts',
      mCoreLbl: `${SUBDOMAINS.length.toLocaleString()} Full Domains • ${INSTALLER_KITS.length} 1-Click Installer Kits`,
      pillarHeading: 'Jump Into Our 6 Flagship Mastery Ecosystems',
      showAllDomains: `All ${SUBDOMAINS.length.toLocaleString()} Domains`,
      footerCopy: `100% free & open ecosystem with ${SUBDOMAINS.length.toLocaleString()}+ professional domains, ${ALL_SKILLS.length.toLocaleString()} standalone SKILL.md files, ${ALL_PROMPTS.length.toLocaleString()} 10-layer Studio Mega-Prompts and Get AI 85% token-saving engineering.`
    }
  };

  function safeLoadSet(key, fallbackArr = []) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return new Set(fallbackArr);
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : fallbackArr);
    } catch {
      return new Set(fallbackArr);
    }
  }

  function safeSaveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch {
      /* ignore */
    }
  }

  const state = {
    view: 'skills',
    route: { type: 'catalog', id: null, tab: 'formatted' },
    domain: 'all',
    subDomain: 'all',
    savedFilter: 'all',
    tier: 'all',
    compat: 'all',
    sort: 'featured',
    query: '',
    page: 1,
    perPage: 24,
    lang: 'vi',
    theme: 'light',
    stackPlatform: 'antigravity',
    installPageTarget: 'antigravity',
    savedIds: safeLoadSet('apexforge_saved_v9', ['SKL-0013', 'SKL-0016', 'SKL-0001', 'PRM-00001', 'PRM-00004']),
    stackIds: safeLoadSet('apexforge_stack_v9', ['SKL-0013', 'SKL-0016', 'SKL-0017', 'SKL-0001', 'SKL-0008', 'SKL-0009']),
    currentPageItems: [],
    promptVars: {}
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCompact(n) {
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(n);
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  /* ==================== PRO STUDIO NOTIFICATION HUD ==================== */
  function showProNotification({ kicker = 'APEXFORGE V8', title, meta = '', icon = 'check', showGuideBtn = false }) {
    const stack = $('notifStack');
    const card = document.createElement('div');
    card.className = 'pro-notif';

    card.innerHTML = `
      <div class="pro-notif-head">
        <div class="pro-notif-icon">${iconSvg(icon)}</div>
        <div style="min-width:0; flex:1;">
          <div class="pro-notif-kicker">${escapeHtml(kicker)}</div>
          <div class="pro-notif-title">${escapeHtml(title)}</div>
          ${meta ? `<div class="pro-notif-meta">${escapeHtml(meta)}</div>` : ''}
        </div>
        <button class="pro-notif-close" aria-label="Close">${iconSvg('close', 'ui-icon ui-icon-sm')}</button>
      </div>
      ${showGuideBtn ? `
        <div class="pro-notif-actions">
          <button class="pro-notif-link" data-notif-guide>Mở Hướng Dẫn Cài</button>
        </div>
      ` : ''}
      <div class="pro-notif-progress"><div class="pro-notif-progress-bar"></div></div>
    `;

    const dismiss = () => {
      card.classList.add('closing');
      setTimeout(() => card.remove(), 260);
    };

    card.querySelector('.pro-notif-close').addEventListener('click', dismiss);
    const guideBtn = card.querySelector('[data-notif-guide]');
    if (guideBtn) {
      guideBtn.addEventListener('click', () => {
        dismiss();
        navigateToGuide();
      });
    }

    stack.appendChild(card);
    while (stack.children.length > 3) stack.firstElementChild.remove();
    setTimeout(dismiss, showGuideBtn ? 5600 : 3400);
  }

  async function copyText(text, title = 'Đã sao chép vào Clipboard', meta = 'Sẵn sàng dán (Ctrl + V) vào Antigravity / Gemini / Claude') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showProNotification({ kicker: 'CLIPBOARD READY • 100%', title, meta, icon: 'check' });
    } catch {
      showProNotification({ kicker: 'CLIPBOARD NOTICE', title: 'Hãy chọn thủ công hoặc bấm Tải Tệp', meta: 'Trình duyệt hạn chế copy tự động', icon: 'bolt' });
    }
  }

  function downloadFile(filename, content, mime = 'text/plain;charset=utf-8', hint = '') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    showProNotification({
      kicker: 'DOWNLOAD COMPLETE • VERIFIED PACKAGE',
      title: filename,
      meta: `Dung lượng: ${formatBytes(blob.size)}${hint ? ' • ' + hint : ' • UTF-8 Sạch Chuẩn AI'}`,
      icon: 'download',
      showGuideBtn: true
    });
  }

  /* ==================== INTERACTIVE 3D TILT & SPECULAR ENGINE ==================== */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function bind3DTiltEffects(scope = document) {
    if (prefersReducedMotion) return;
    scope.querySelectorAll('.item-card, .prompt-bp-card, .pillar-card, .kit-card').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';
      const maxDeg = 4.2;

      card.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = card.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        const rx = (0.5 - py) * maxDeg * 2;
        const ry = (px - 0.5) * maxDeg * 2;
        card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        card.classList.add('tilting');
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.classList.remove('tilting');
      });
    });
  }

  /* ==================== CINEMATIC ENTRANCE & ANIMATIONS ==================== */
  function runCountUps() {
    document.querySelectorAll('.count-up').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const duration = 900;
      const start = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  function runPreloader() {
    const pre = $('preloader');
    const fill = $('preloaderFill');
    const meta = $('preloaderMeta');
    if (!pre) {
      document.body.classList.add('page-ready');
      runCountUps();
      return;
    }
    let pct = 0;
    const step = () => {
      pct = Math.min(100, pct + 25);
      fill.style.width = pct + '%';
      meta.textContent = `INITIALIZING ${SUBDOMAINS.length.toLocaleString()} DOMAINS • ${ALL_SKILLS.length.toLocaleString()} SKILLS • ${ALL_PROMPTS.length.toLocaleString()} PROMPTS • ${pct}%`;
      if (pct < 100) {
        setTimeout(step, 55);
      } else {
        setTimeout(() => {
          pre.classList.add('done');
          document.body.classList.add('page-ready');
          runCountUps();
        }, 120);
      }
    };
    step();
    pre.addEventListener('click', () => {
      pre.classList.add('done');
      document.body.classList.add('page-ready');
      runCountUps();
    });
  }

  const heroEl = $('heroSection');
  if (heroEl) {
    heroEl.addEventListener('pointermove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      heroEl.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      heroEl.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  }

  window.addEventListener('scroll', () => {
    const nav = $('mainNavbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
    const bar = $('scrollProgressBar');
    if (bar) {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      bar.style.width = `${Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)).toFixed(2)}%`;
    }
  }, { passive: true });

  let revealObserver = null;
  function observeScrollReveals() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.scroll-reveal').forEach((n) => n.classList.add('in-view'));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll('.scroll-reveal').forEach((n, idx) => {
      n.style.transitionDelay = `${Math.min(idx % 6, 5) * 35}ms`;
      revealObserver.observe(n);
    });
  }

  /* ==================== COUNTERS, I18N, THEME ==================== */
  function updateCounters() {
    $('navSkillCount').textContent = ALL_SKILLS.length.toLocaleString();
    $('navPromptCount').textContent = ALL_PROMPTS.length.toLocaleString();
    $('navKitCount').textContent = INSTALLER_KITS.length.toLocaleString();
    $('navSavedCount').textContent = state.savedIds.size;
    const domStat = $('heroDomainStat');
    if (domStat) {
      domStat.dataset.target = String(SUBDOMAINS.length);
      if (document.body.classList.contains('page-ready')) domStat.textContent = SUBDOMAINS.length.toLocaleString();
    }
    $('heroSkillStat').dataset.target = String(ALL_SKILLS.length);
    $('heroPromptStat').dataset.target = String(ALL_PROMPTS.length);
    if (document.body.classList.contains('page-ready')) {
      $('heroSkillStat').textContent = ALL_SKILLS.length.toLocaleString();
      $('heroPromptStat').textContent = ALL_PROMPTS.length.toLocaleString();
    }
    $('stackCountBadge').textContent = state.stackIds.size;
    $('drawerCount').textContent = state.stackIds.size;
  }

  function applyLang() {
    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    $('langLabel').textContent = state.lang === 'vi' ? 'VI' : 'EN';
    renderPillars();
    renderCategoryRail();
    if (state.route.type === 'catalog') renderCatalog();
    else renderDedicatedPage();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('themeIcon').innerHTML = state.theme === 'dark'
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }

  /* ==================== NAVIGATION & HASH ROUTING ==================== */
  function syncNavTabs(activeKey) {
    document.querySelectorAll('.nav-tab[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === activeKey);
    });
  }

  function navigateToCatalog(view = state.view, scrollToControls = false) {
    state.view = view;
    state.route = { type: 'catalog', id: null, tab: 'formatted' };
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    $('catalogShell').style.display = '';
    $('dedicatedPageShell').style.display = 'none';
    syncNavTabs(view);
    syncViewChrome();
    if (view === 'skills') renderPillars();
    renderCategoryRail();
    renderSubDomainRail();
    renderCatalog();
    if (scrollToControls) {
      $('catalogControls').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ==================== DISTINCT PER-PAGE HEADERS & CHROME ==================== */
  function syncViewChrome() {
    const isHome = state.view === 'skills';
    $('heroSection').style.display = isHome ? '' : 'none';
    $('domainMarqueeStrip').style.display = isHome ? '' : 'none';
    $('pillarsSection').style.display = isHome ? '' : 'none';

    const host = $('viewBannerHost');
    if (isHome) {
      host.style.display = 'none';
      host.innerHTML = '';
      return;
    }

    host.style.display = 'block';
    if (state.view === 'prompts') {
      host.innerHTML = `
        <div class="container view-enter">
          <div class="banner-prompts">
            <div>
              <div class="banner-kicker">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>PROMPT ENGINEERING LAB • ${ALL_PROMPTS.length.toLocaleString()} BLUEPRINTS</span></div>
              <h1>Phòng Lab <span>${ALL_PROMPTS.length.toLocaleString()} Siêu Mega-Prompts</span> Chuẩn 10 Tầng</h1>
              <p>Từng Mega-Prompt đều tích hợp Khế Ước Thành Phẩm, Tiêu Chuẩn Thẩm Mỹ, Neo Mã Nguồn Chạy Thật, Luật <strong>Get AI Giảm 85% Token Không Làm Qua Loa</strong> và Cổng Tự Kiểm Định 6 Điểm — trải rộng trên <strong>${SUBDOMAINS.length.toLocaleString()} lĩnh vực chuyên sâu</strong>.</p>
              <div class="banner-prompts-chips">
                <button type="button" class="prompt-lab-chip ${state.domain === 'getai' ? 'active' : ''}" data-banner-dom="getai">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Get AI -85% Token (440)</span></button>
                <button type="button" class="prompt-lab-chip ${state.domain === 'webdev' ? 'active' : ''}" data-banner-dom="webdev">${iconSvg('layers', 'ui-icon ui-icon-sm')}<span>Tạo Website Đỉnh Cao (440)</span></button>
                <button type="button" class="prompt-lab-chip ${state.domain === 'powerpoint' ? 'active' : ''}" data-banner-dom="powerpoint"><span>PowerPoint Morph (440)</span></button>
                <button type="button" class="prompt-lab-chip ${state.domain === 'roblox' ? 'active' : ''}" data-banner-dom="roblox"><span>Roblox VFX (440)</span></button>
                <button type="button" class="prompt-lab-chip" data-banner-atlas><span>Mở 1,080 Lĩnh Vực</span></button>
              </div>
            </div>
            <div class="prompt-syntax-card">
              <div class="prompt-syntax-head">
                <span>GET AI ANTI-LAZINESS SPEC-DSL</span>
                <span class="syn-ok">TOKEN -85% • QA 10/10</span>
              </div>
              <div><span class="syn-key">MODE:</span> <span class="syn-val">ZERO_FLUFF | NO_SHORTCUTS | 1_SHOT</span></div>
              <div><span class="syn-key">SCOPE:</span> <span class="syn-val">${SUBDOMAINS.length.toLocaleString()} Professional Domains × 10 Layers</span></div>
              <div><span class="syn-key">RULES:</span> <span class="syn-val">Zero TODO, Full Runnable Code, WCAG AAA</span></div>
              <div><span class="syn-key">VERIFY:</span> <span class="syn-ok">[6/6] Syntax • Edge • Visual • Speed • Secure</span></div>
            </div>
          </div>
        </div>
      `;
    } else if (state.view === 'installers') {
      const plat = state.stackPlatform || 'antigravity';
      const cmdPreview = plat === 'gemini'
        ? 'Copy Payload -> Google Gemini Gems Instructions -> Enter (Instant Activation)'
        : `powershell -ExecutionPolicy Bypass -File ./apexforge-kit-01.ps1  # Target: ${getPlatformPath(plat, 'ps1')}`;
      host.innerHTML = `
        <div class="container view-enter">
          <div class="banner-installers">
            <div>
              <div class="section-kicker" style="margin-bottom:8px;">DEPLOYMENT WORKBENCH • ${INSTALLER_KITS.length} BỘ CÀI 1-CLICK</div>
              <h1>Trung Tâm Triển Khai &amp; Đóng Gói <span>${INSTALLER_KITS.length} Bộ Cài AI</span></h1>
              <p style="font-size:0.92rem; color:var(--text-secondary); line-height:1.65; margin-bottom:16px;">Cài hàng chục kỹ năng chuẩn <code>SKILL.md</code> chỉ bằng 1 lệnh duy nhất cho <strong>Antigravity, Claude Code, Cursor IDE &amp; Google Gemini</strong> — bao gồm gói chủ lực <strong>Get AI -85% Token</strong> và <strong>Tạo Website Awwwards</strong>.</p>
              <div style="display:flex; flex-wrap:wrap; gap:10px;">
                <button type="button" class="btn-primary btn-3d shimmer-btn" id="wbDownloadTopWebBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Bộ Tạo Website (60 Skills .ps1)</span></button>
                <button type="button" class="btn-contrast btn-3d" id="wbDownloadTopGetAiBtn">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Tải Bộ Get AI -85% Token (.ps1)</span></button>
              </div>
            </div>
            <div class="wb-terminal">
              <div class="wb-term-head">
                <div class="wb-term-dots"><span></span><span></span><span></span></div>
                <span style="font-family:var(--font-mono); font-size:0.7rem; color:#F5C518; font-weight:700;">TARGET PLATFORM SELECTOR</span>
              </div>
              <div class="wb-plat-switch">
                ${['antigravity', 'claude', 'cursor', 'gemini'].map((p) => `
                  <button type="button" class="wb-plat-btn ${plat === p ? 'active' : ''}" data-wb-plat="${p}">${p.toUpperCase()}</button>
                `).join('')}
              </div>
              <div class="wb-cmd-box">$ ${escapeHtml(cmdPreview)}</div>
            </div>
          </div>
        </div>
      `;
    } else if (state.view === 'saved') {
      let savedSkills = 0;
      let savedPrompts = 0;
      state.savedIds.forEach((id) => {
        if (SKILL_MAP.has(id)) savedSkills++;
        else if (PROMPT_MAP.has(id)) savedPrompts++;
      });
      host.innerHTML = `
        <div class="container view-enter">
          <div class="banner-saved">
            <div style="max-width:600px;">
              <div class="section-kicker" style="margin-bottom:6px;">PERSONAL STUDIO VAULT • KHO LƯU TRỮ CÁ NHÂN</div>
              <h1 style="font-family:var(--font-display); font-size:clamp(1.6rem,2.6vw,2.2rem); margin-bottom:8px;">Kho Tài Nguyên Đã Lưu Của Bạn</h1>
              <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.6;">Quản lý nhanh các bộ Skill &amp; Siêu Prompt yêu thích bạn đã đánh dấu để tải gộp hoặc cài tức thì cho AI bất kỳ lúc nào.</p>
              <div class="vault-filter-bar">
                <button type="button" class="vault-tab-btn ${state.savedFilter === 'all' ? 'active' : ''}" data-vault-filter="all">Tất Cả (${savedSkills + savedPrompts})</button>
                <button type="button" class="vault-tab-btn ${state.savedFilter === 'skill' ? 'active' : ''}" data-vault-filter="skill">Chỉ Skills (${savedSkills})</button>
                <button type="button" class="vault-tab-btn ${state.savedFilter === 'prompt' ? 'active' : ''}" data-vault-filter="prompt">Chỉ Prompts (${savedPrompts})</button>
                <button type="button" class="mini-btn mini-btn-gold" id="vaultExportAllBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Xuất Toàn Bộ Kho Đã Lưu (.md)</span></button>
              </div>
            </div>
            <div class="vault-stats-row">
              <div class="vault-stat-pill"><strong>${savedSkills}</strong><span>Skills Đã Lưu</span></div>
              <div class="vault-stat-pill"><strong>${savedPrompts}</strong><span>Prompts Đã Lưu</span></div>
              <div class="vault-stat-pill"><strong>${state.stackIds.size}</strong><span>Trong Bộ Cài</span></div>
            </div>
          </div>
        </div>
      `;
    }

    host.querySelectorAll('[data-banner-dom]').forEach((btn) => {
      btn.onclick = () => {
        state.domain = state.domain === btn.dataset.bannerDom ? 'all' : btn.dataset.bannerDom;
        state.subDomain = 'all';
        state.page = 1;
        syncViewChrome();
        renderCategoryRail();
        renderSubDomainRail();
        renderCatalog();
      };
    });
    const bAtlas = host.querySelector('[data-banner-atlas]');
    if (bAtlas) bAtlas.onclick = openDomainAtlas;

    host.querySelectorAll('[data-wb-plat]').forEach((btn) => {
      btn.onclick = () => {
        state.stackPlatform = btn.dataset.wbPlat;
        syncViewChrome();
        showProNotification({ kicker: 'TARGET SWITCHED', title: `Đã chuyển nền tảng đích sang ${btn.dataset.wbPlat.toUpperCase()}`, icon: 'terminal' });
      };
    });
    const wbWeb = $('wbDownloadTopWebBtn');
    if (wbWeb) wbWeb.onclick = () => {
      const kit = KIT_MAP.get('KIT-02');
      if (kit) {
        const sks = kit.skillIds.map((id) => SKILL_MAP.get(id)).filter(Boolean);
        downloadFile('apexforge-website-creation-60-skills.ps1', buildInstallerScript(sks, state.stackPlatform === 'gemini' ? 'antigravity' : state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', '60 Skills Tạo Website Awwwards');
      }
    };
    const wbGetAi = $('wbDownloadTopGetAiBtn');
    if (wbGetAi) wbGetAi.onclick = () => {
      const kit = KIT_MAP.get('KIT-01');
      if (kit) {
        const sks = kit.skillIds.map((id) => SKILL_MAP.get(id)).filter(Boolean);
        downloadFile('apexforge-getai-low-token-60-skills.ps1', buildInstallerScript(sks, state.stackPlatform === 'gemini' ? 'antigravity' : state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', '60 Skills Get AI -85% Token');
      }
    };

    host.querySelectorAll('[data-vault-filter]').forEach((btn) => {
      btn.onclick = () => {
        state.savedFilter = btn.dataset.vaultFilter;
        state.page = 1;
        syncViewChrome();
        renderCatalog();
      };
    });
    const vExp = $('vaultExportAllBtn');
    if (vExp) vExp.onclick = () => {
      const chunks = [];
      state.savedIds.forEach((id) => {
        if (SKILL_MAP.has(id)) chunks.push(renderFullSkillMarkdown(SKILL_MAP.get(id)));
        else if (PROMPT_MAP.has(id)) chunks.push(renderFullPrompt(PROMPT_MAP.get(id)));
      });
      if (!chunks.length) return showProNotification({ kicker: 'VAULT EMPTY', title: 'Kho đã lưu đang trống!', icon: 'bookmark' });
      downloadFile(`apexforge-saved-vault-${chunks.length}-items.md`, chunks.join('\n\n====================\n\n'), 'text/markdown;charset=utf-8', `Xuất trọn bộ ${chunks.length} mục đã lưu`);
    };
  }

  /* ==================== KINETIC 1,080-DOMAIN MARQUEE ==================== */
  function renderDomainMarquee() {
    const track = $('domainMarqueeTrack');
    if (!track) return;
    const sample = [];
    DOMAINS.forEach((d) => {
      if (d.subDomains && d.subDomains.length >= 2) {
        sample.push(d.subDomains[0], d.subDomains[1]);
      }
    });
    const doubled = [...sample, ...sample];
    track.innerHTML = doubled.map((sd) => `
      <button type="button" class="marquee-chip" data-marquee-sub="${sd.id}" data-marquee-macro="${sd.macroId}">
        <span class="marquee-dot"></span>
        <span>${escapeHtml(sd.name)}</span>
      </button>
    `).join('');
  }

  function navigateToSkillPage(skillId, tab = 'formatted') {
    const sk = SKILL_MAP.get(skillId);
    if (!sk) return;
    state.route = { type: 'skill', id: skillId, tab };
    window.location.hash = `skill/${skillId}`;
    $('catalogShell').style.display = 'none';
    $('dedicatedPageShell').style.display = 'block';
    syncNavTabs('skills');
    renderDedicatedPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToPromptPage(promptId) {
    const pr = PROMPT_MAP.get(promptId);
    if (!pr) return;
    state.route = { type: 'prompt', id: promptId, tab: 'builder' };
    state.promptVars = {};
    window.location.hash = `prompt/${promptId}`;
    $('catalogShell').style.display = 'none';
    $('dedicatedPageShell').style.display = 'block';
    syncNavTabs('prompts');
    renderDedicatedPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToKitPage(kitId) {
    const kit = KIT_MAP.get(kitId);
    if (!kit) return;
    state.route = { type: 'kit', id: kitId, tab: 'list' };
    window.location.hash = `kit/${kitId}`;
    $('catalogShell').style.display = 'none';
    $('dedicatedPageShell').style.display = 'block';
    syncNavTabs('installers');
    renderDedicatedPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToGuide() {
    state.view = 'guide';
    state.route = { type: 'guide', id: null, tab: 'antigravity' };
    window.location.hash = 'guide';
    $('catalogShell').style.display = 'none';
    $('dedicatedPageShell').style.display = 'block';
    syncNavTabs('guide');
    renderDedicatedPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHashChange() {
    const h = window.location.hash.replace(/^#/, '');
    if (!h) {
      if (state.route.type !== 'catalog') navigateToCatalog(state.view === 'guide' ? 'skills' : state.view, false);
      return;
    }
    if (h === 'guide') {
      if (state.route.type !== 'guide') navigateToGuide();
    } else if (h.startsWith('skill/')) {
      const id = h.slice(6);
      if (SKILL_MAP.has(id) && state.route.id !== id) navigateToSkillPage(id);
    } else if (h.startsWith('prompt/')) {
      const id = h.slice(7);
      if (PROMPT_MAP.has(id) && state.route.id !== id) navigateToPromptPage(id);
    } else if (h.startsWith('kit/')) {
      const id = h.slice(4);
      if (KIT_MAP.has(id) && state.route.id !== id) navigateToKitPage(id);
    }
  }
  window.addEventListener('hashchange', handleHashChange);

  /* ==================== RENDER 6 PILLARS, 25 ECOSYSTEMS & 1,080 SUB-DOMAINS ==================== */
  function renderPillars() {
    const pillars = DOMAINS.filter((d) => d.pillar);
    $('pillarsGrid').innerHTML = pillars.map((p) => {
      const isActive = state.domain === p.id;
      const title = state.lang === 'vi' ? p.nameVi : p.nameEn;
      const desc = state.lang === 'vi' ? p.pillarDescVi : p.pillarDescEn;
      const extraCls = p.id === 'getai' ? 'pillar-getai' : p.id === 'webdev' ? 'pillar-webdev' : '';
      return `
        <button class="pillar-card scroll-reveal ${isActive ? 'active' : ''} ${extraCls}" data-pillar="${p.id}">
          <div class="pillar-top">
            <div class="pillar-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p.iconSvg}</svg>
            </div>
            <span class="pillar-stat">${p.subDomainCount} ngành • ${p.skillCount}</span>
          </div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(desc)}</p>
        </button>
      `;
    }).join('');
    observeScrollReveals();
    bind3DTiltEffects($('pillarsGrid'));
  }

  function renderCategoryRail() {
    const isPrompt = state.view === 'prompts';
    const isKit = state.view === 'installers';
    const totalCount = isPrompt ? ALL_PROMPTS.length : isKit ? INSTALLER_KITS.length : ALL_SKILLS.length;

    let html = `
      <button class="cat-chip ${state.domain === 'all' ? 'active' : ''}" data-cat="all">
        <span>${state.lang === 'vi' ? `Tất Cả ${SUBDOMAINS.length.toLocaleString()} Lĩnh Vực` : `All ${SUBDOMAINS.length.toLocaleString()} Domains`}</span>
        <span class="cat-cnt">${totalCount.toLocaleString()}</span>
      </button>
    `;

    DOMAINS.forEach((d) => {
      const cnt = isPrompt
        ? d.promptCount
        : isKit
          ? INSTALLER_KITS.filter((k) => k.domain === d.id || k.domain === 'all').length
          : d.skillCount;
      html += `
        <button class="cat-chip ${state.domain === d.id ? 'active' : ''} ${(d.id === 'getai' || d.id === 'webdev') ? 'cat-highlight' : ''}" data-cat="${d.id}">
          <span>${escapeHtml(state.lang === 'vi' ? d.nameVi : d.nameEn)}</span>
          <span class="cat-cnt">${cnt}</span>
        </button>
      `;
    });

    $('categoryRail').innerHTML = html;
  }

  function renderSubDomainRail() {
    const wrap = $('subDomainRailWrap');
    if (!wrap) return;
    if (state.domain === 'all' || state.view === 'installers') {
      wrap.style.display = 'none';
      wrap.innerHTML = '';
      return;
    }
    const dom = DOMAINS.find((d) => d.id === state.domain);
    if (!dom || !dom.subDomains || !dom.subDomains.length) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';
    wrap.innerHTML = `
      <div class="subdomain-rail-head">
        <span>Chuyên Ngành Sâu Trong <strong>${escapeHtml(dom.nameVi)}</strong> (${dom.subDomains.length} lĩnh vực chuyên biệt):</span>
        <button type="button" class="mini-btn" data-sub-cat="all">Tất Cả ${dom.subDomains.length} Ngành</button>
      </div>
      <div class="subdomain-rail-chips">
        ${dom.subDomains.map((sd) => `
          <button type="button" class="sub-chip ${state.subDomain === sd.id ? 'active' : ''}" data-sub-cat="${sd.id}">${escapeHtml(sd.name)}</button>
        `).join('')}
      </div>
    `;
  }

  /* ==================== 1,080-DOMAIN INTERACTIVE ATLAS MODAL ==================== */
  function openDomainAtlas() {
    const sel = $('atlasMacroSelect');
    if (sel && sel.options.length <= 1) {
      DOMAINS.forEach((d) => {
        const opt = document.createElement('option');
        opt.value = d.id;
        opt.textContent = `${d.nameVi} (${d.subDomainCount} lĩnh vực • ${d.skillCount} skills)`;
        sel.appendChild(opt);
      });
    }
    if (sel) sel.value = state.domain === 'all' ? 'all' : state.domain;
    if ($('atlasSearchInput')) $('atlasSearchInput').value = '';
    renderAtlasGrid();
    $('domainAtlasModal').classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => { if ($('atlasSearchInput')) $('atlasSearchInput').focus(); }, 60);
  }

  function closeDomainAtlas() {
    $('domainAtlasModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderAtlasGrid() {
    const q = ($('atlasSearchInput')?.value || '').trim().toLowerCase();
    const macro = $('atlasMacroSelect')?.value || 'all';
    const matches = SUBDOMAINS.filter((sd) => {
      if (macro !== 'all' && sd.macroId !== macro) return false;
      if (!q) return true;
      return sd.name.toLowerCase().includes(q) || sd.id.toLowerCase().includes(q) || sd.macroId.includes(q);
    });

    const shown = matches.slice(0, 180);
    $('atlasMetaBar').innerHTML = `
      <span>Tìm thấy <strong>${matches.length.toLocaleString()}</strong> / <strong>${SUBDOMAINS.length.toLocaleString()}</strong> lĩnh vực chuyên nghiệp ${matches.length > 180 ? '(nhập từ khóa để lọc sâu hơn — đang hiển thị 180 ngành đầu)' : ''}</span>
      ${state.subDomain !== 'all' ? `<button type="button" class="mini-btn" id="atlasClearSubBtn">Bỏ Lọc Chuyên Ngành Đang Chọn</button>` : ''}
    `;
    const clr = $('atlasClearSubBtn');
    if (clr) clr.onclick = () => {
      state.subDomain = 'all';
      closeDomainAtlas();
      renderSubDomainRail();
      renderCatalog();
    };

    const domMap = new Map(DOMAINS.map((d) => [d.id, d.nameVi]));
    $('atlasGrid').innerHTML = shown.map((sd) => `
      <button type="button" class="atlas-card ${state.subDomain === sd.id ? 'active' : ''}" data-atlas-sub="${sd.id}" data-atlas-macro="${sd.macroId}">
        <div class="atlas-card-top">
          <span>${sd.id}</span>
          <span>20 Skills • 10 Prompts</span>
        </div>
        <div class="atlas-card-name">${escapeHtml(sd.name)}</div>
        <div class="atlas-card-meta">${escapeHtml(domMap.get(sd.macroId) || sd.macroId)}</div>
      </button>
    `).join('');
  }

  /* ==================== FILTERING & CATALOG RENDER ==================== */
  function getFilteredItems() {
    let source = [];
    if (state.view === 'skills') source = ALL_SKILLS.map((item) => ({ type: 'skill', item }));
    else if (state.view === 'prompts') source = ALL_PROMPTS.map((item) => ({ type: 'prompt', item }));
    else if (state.view === 'installers') source = INSTALLER_KITS.map((item) => ({ type: 'kit', item }));
    else if (state.view === 'saved') {
      state.savedIds.forEach((id) => {
        if (SKILL_MAP.has(id) && (state.savedFilter === 'all' || state.savedFilter === 'skill')) {
          source.push({ type: 'skill', item: SKILL_MAP.get(id) });
        } else if (PROMPT_MAP.has(id) && (state.savedFilter === 'all' || state.savedFilter === 'prompt')) {
          source.push({ type: 'prompt', item: PROMPT_MAP.get(id) });
        }
      });
    }

    const q = state.query.trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const filtered = source.filter(({ type, item }) => {
      if (state.domain !== 'all') {
        if (type === 'kit') {
          if (item.domain !== state.domain && item.domain !== 'all') return false;
        } else if (item.domain !== state.domain) {
          return false;
        }
      }
      if (state.subDomain !== 'all' && type !== 'kit' && item.subDomainId !== state.subDomain) {
        return false;
      }
      if (state.tier !== 'all' && item.tier !== state.tier) return false;
      if (state.compat !== 'all' && item.compat && !item.compat.includes(state.compat)) return false;

      if (terms.length) {
        const hay = item._search || `${item.id} ${item.title} ${item.summary || item.desc || ''}`.toLowerCase();
        for (let i = 0; i < terms.length; i++) {
          if (!hay.includes(terms[i])) return false;
        }
      }
      return true;
    });

    if (state.view !== 'installers') {
      const tw = { APEX: 4, MASTER: 3, ELITE: 2, PRO: 1 };
      filtered.sort((a, b) => {
        if (state.sort === 'featured') {
          const fd = (b.item.isFlagship ? 1 : 0) - (a.item.isFlagship ? 1 : 0);
          if (fd !== 0) return fd;
          const td = (tw[b.item.tier] || 0) - (tw[a.item.tier] || 0);
          if (td !== 0) return td;
          return (b.item.installs || 0) - (a.item.installs || 0);
        }
        if (state.sort === 'popular') return (b.item.installs || 0) - (a.item.installs || 0);
        if (state.sort === 'rating') return (b.item.rating || 0) - (a.item.rating || 0);
        return b.item.id.localeCompare(a.item.id);
      });
    }

    return filtered;
  }

  function renderCatalog() {
    const items = getFilteredItems();
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * state.perPage;
    const slice = items.slice(start, start + state.perPage);
    state.currentPageItems = slice;

    const viewLabel = state.view === 'skills' ? 'AI Skills'
      : state.view === 'prompts' ? 'Studio Mega-Prompts'
      : state.view === 'installers' ? 'Bộ Cài Skill 1-Click'
      : 'Mục Đã Lưu';

    const subBadge = state.subDomain !== 'all' && SUBDOMAIN_BY_ID.has(state.subDomain)
      ? ` • Ngành: <strong style="color:var(--gold);">${escapeHtml(SUBDOMAIN_BY_ID.get(state.subDomain).name)}</strong>`
      : '';

    $('resultsSummary').innerHTML = state.lang === 'vi'
      ? `Hiển thị <strong>${slice.length}</strong> / <strong>${total.toLocaleString()}</strong> ${viewLabel} (Trang <strong>${state.page}/${totalPages}</strong>)${subBadge}`
      : `Showing <strong>${slice.length}</strong> of <strong>${total.toLocaleString()}</strong> ${viewLabel} (Page <strong>${state.page}/${totalPages}</strong>)${subBadge}`;

    const container = $('catalogContainer');
    if (slice.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Không tìm thấy kết quả phù hợp</h3>
          <p>Thử từ khóa khác (VD: "Tạo Website", "Get AI", "ít token", "Awwwards", "PowerPoint", "Roblox") hoặc đặt lại bộ lọc.</p>
          <button class="btn-primary btn-3d" id="emptyResetBtn">Đặt Lại Toàn Bộ Bộ Lọc</button>
        </div>
      `;
      $('paginationBar').innerHTML = '';
      const rb = $('emptyResetBtn');
      if (rb) rb.addEventListener('click', resetAllFilters);
      return;
    }

    if (state.view === 'installers') {
      container.innerHTML = `<div class="kits-grid view-enter">${slice.map(({ item }) => renderKitCard(item)).join('')}</div>`;
    } else if (state.view === 'prompts') {
      container.innerHTML = `<div class="prompts-editorial-grid view-enter">${slice.map(({ item }) => renderPromptBlueprintCard(item)).join('')}</div>`;
    } else {
      container.innerHTML = `<div class="cards-grid view-enter">${slice.map((entry) => renderItemCard(entry)).join('')}</div>`;
    }
    renderPagination(totalPages);
    observeScrollReveals();
    bind3DTiltEffects(container);
  }

  /* ==================== DISTINCT 2-COLUMN EDITORIAL PROMPT BLUEPRINT CARD ==================== */
  function renderPromptBlueprintCard(item) {
    const isSaved = state.savedIds.has(item.id);
    const isGetAi = item.domain === 'getai';
    const isWeb = item.domain === 'webdev';
    const tierPill = isGetAi
      ? `<span class="access-pill getai-pill">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>GET AI • -85% TOKEN</span></span>`
      : isWeb
        ? `<span class="access-pill web-pill">${iconSvg('layers', 'ui-icon ui-icon-sm')}<span>TẠO WEBSITE ĐỈNH CAO</span></span>`
        : `<span class="access-pill free">${item.tier} • 10-LAYER</span>`;

    return `
      <article class="prompt-bp-card scroll-reveal ${item.isFlagship ? 'flagship-bp' : ''}">
        <div class="prompt-bp-top">
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
            ${tierPill}
            <span class="prompt-mode-tag">${escapeHtml(item.mode)}</span>
            <span class="id-badge">${item.id}</span>
          </div>
          <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-action="save" data-id="${item.id}" title="Lưu Prompt này">
            ${iconSvg('bookmark', 'ui-icon ui-icon-sm')}
          </button>
        </div>

        <div class="prompt-subdomain-line">${escapeHtml(item.subDomainId || 'DOM-0001')} • ${escapeHtml(item.subDomainName || item.domainNameVi)}</div>
        <h3 class="card-title" data-action="open-page" data-type="prompt" data-id="${item.id}" style="font-size:1.05rem;">${escapeHtml(item.title)}</h3>
        <p class="card-summary">${escapeHtml(item.summary)}</p>

        <div class="prompt-vars-strip">
          ${(item.variables || []).slice(0, 4).map((v) => `<span class="prompt-var-pill">{{${escapeHtml(v.key)}}}</span>`).join('')}
        </div>

        <div class="card-metrics-bar">
          <span class="metric-grp">${iconSvg('file', 'ui-icon ui-icon-sm')}<span>${item.words.toLocaleString()} từ • 10 tầng</span></span>
          <span class="metric-grp star-accent">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${item.rating}</span></span>
          <span class="metric-grp">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>${formatCompact(item.installs)}</span></span>
        </div>

        <div class="card-actions">
          <button class="btn-inspect btn-3d shimmer-btn" data-action="open-page" data-type="prompt" data-id="${item.id}">
            <span>Mở Phòng Lab Prompt</span>
            ${iconSvg('arrowRight', 'ui-icon ui-icon-sm')}
          </button>
          <button class="btn-card-sub btn-3d" data-action="copy" data-type="prompt" data-id="${item.id}" title="Copy trọn bộ Mega-Prompt 10 tầng">
            ${iconSvg('copy', 'ui-icon ui-icon-sm')}
            <span>Copy Ngay</span>
          </button>
        </div>
      </article>
    `;
  }

  /* ==================== V9 3D LUXURY ARCHITECTURAL PRODUCT CARD ==================== */
  function renderItemCard({ type, item }) {
    const isSaved = state.savedIds.has(item.id);
    const dom = DOMAINS.find((d) => d.id === item.domain) || DOMAINS[0];
    const domLabel = item.subDomainName || (state.lang === 'vi' ? item.domainNameVi : item.domainNameEn);
    const cmds = (item.commands || []).slice(0, 2);
    const extraCmdCount = Math.max(0, (item.commands || []).length - 2);
    const isGetAi = item.domain === 'getai';
    const isWeb = item.domain === 'webdev';
    const isFeaturedCard = Boolean(item.isFlagship || isGetAi || isWeb);

    const tierPill = isGetAi
      ? `<span class="access-pill getai-pill">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>GET AI • -85% TOKEN</span></span>`
      : isWeb && item.isFlagship
        ? `<span class="access-pill web-pill">${iconSvg('layers', 'ui-icon ui-icon-sm')}<span>WEBSITE ARCHITECT</span></span>`
        : item.isFlagship
          ? `<span class="access-pill flagship-pill">${iconSvg('layers', 'ui-icon ui-icon-sm')}<span>FLAGSHIP APEX</span></span>`
          : `<span class="access-pill free">${item.tier} STUDIO</span>`;

    return `
      <article class="item-card card-3d scroll-reveal ${isFeaturedCard ? 'flagship-3d' : ''}">
        <div class="card-cover">
          <div class="cover-top">
            <div class="card-badges">
              ${tierPill}
              ${type === 'skill' && item.hasPromptPack ? `<span class="prompt-pack-pill">+3 Prompts</span>` : ''}
            </div>
            <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-action="save" data-id="${item.id}" title="Lưu vào kho cá nhân">
              ${iconSvg('bookmark', 'ui-icon ui-icon-sm')}
            </button>
          </div>
          <div class="cover-bottom">
            <div class="cover-medallion">
              <svg class="ui-icon" viewBox="0 0 24 24">${dom.iconSvg}</svg>
            </div>
            <div class="cover-domain-meta">
              <span class="cover-domain-name">${escapeHtml(domLabel)}</span>
              <span class="cover-sub-id">${item.id} • ${item.version}</span>
            </div>
          </div>
        </div>

        <div class="card-body">
          <h3 class="card-title" data-action="open-page" data-type="${type}" data-id="${item.id}">${escapeHtml(item.title)}</h3>
          <p class="card-summary">${escapeHtml(item.summary)}</p>

          ${cmds.length ? `
            <div class="cmd-strip">
              ${cmds.map((c) => `<span class="cmd-pill">${escapeHtml(c.cmd)}</span>`).join('')}
              ${extraCmdCount ? `<span class="cmd-pill">+${extraCmdCount} lệnh</span>` : ''}
            </div>
          ` : ''}

          <div class="card-metrics-bar">
            <span class="metric-grp">${iconSvg('file', 'ui-icon ui-icon-sm')}<span>${item.words.toLocaleString()} từ</span></span>
            <span class="metric-grp star-accent">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${item.rating}</span></span>
            <span class="metric-grp">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>${formatCompact(item.installs)}</span></span>
          </div>

          <div class="card-actions">
            <button class="btn-inspect btn-3d shimmer-btn" data-action="open-page" data-type="${type}" data-id="${item.id}">
              <span>${type === 'skill' ? 'Xem Full Skill' : 'Mở Studio Prompt'}</span>
              ${iconSvg('arrowRight', 'ui-icon ui-icon-sm')}
            </button>
            ${type === 'skill' ? `
              <button class="btn-card-sub btn-3d" data-action="open-install-tab" data-id="${item.id}" title="Mở trang Skill Full kèm hướng dẫn cài AI">
                ${iconSvg('terminal', 'ui-icon ui-icon-sm')}
                <span>Cài AI</span>
              </button>
            ` : `
              <button class="btn-card-sub btn-3d" data-action="copy" data-type="prompt" data-id="${item.id}" title="Copy Studio Mega-Prompt">
                ${iconSvg('copy', 'ui-icon ui-icon-sm')}
                <span>Copy</span>
              </button>
            `}
          </div>
        </div>
      </article>
    `;
  }

  function renderKitCard(kit) {
    const cliCmd = `powershell -ExecutionPolicy Bypass -File ./apexforge-${kit.id.toLowerCase()}.ps1`;
    return `
      <article class="kit-card card-3d scroll-reveal">
        <div class="kit-header">
          <div>
            <div class="card-badges">
              <span class="id-badge">${kit.id}</span>
              <span class="tier-badge tier-${kit.tier}">${kit.tier} BUNDLE</span>
              <span class="id-badge" style="color:var(--gold);">1-Click Installer</span>
            </div>
            <h3 class="kit-title">${escapeHtml(kit.title)}</h3>
          </div>
          <div class="kit-count-box">
            <strong>${kit.skillIds.length}</strong>
            <span>SKILLS</span>
          </div>
        </div>
        <p style="font-size:0.86rem; color:var(--text-secondary); line-height:1.55;">${escapeHtml(kit.desc)}</p>
        <div class="kit-cli-preview">$ ${escapeHtml(cliCmd)}</div>
        <div class="kit-actions">
          <button class="btn-sm-gold btn-3d" data-action="kit-auto" data-id="${kit.id}">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Tự Động Cài AI</span></button>
          <button class="btn-sm-outline" data-action="kit-ps1" data-id="${kit.id}">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Windows (.ps1)</span></button>
          <button class="btn-sm-outline" data-action="kit-sh" data-id="${kit.id}">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Mac/Linux (.sh)</span></button>
          <button class="btn-sm-outline" data-action="open-page" data-type="kit" data-id="${kit.id}"><span>Mở Trang Bộ Cài</span>${iconSvg('arrowRight', 'ui-icon ui-icon-sm')}</button>
        </div>
      </article>
    `;
  }

  function renderPagination(totalPages) {
    const bar = $('paginationBar');
    if (totalPages <= 1) { bar.innerHTML = ''; return; }
    const cur = state.page;
    const pages = new Set([1, totalPages, cur - 2, cur - 1, cur, cur + 1, cur + 2]);
    const valid = Array.from(pages).filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);

    let html = `<button class="page-btn" data-page="${cur - 1}" ${cur === 1 ? 'disabled' : ''}>Trước</button>`;
    let prev = 0;
    valid.forEach((p) => {
      if (prev && p - prev > 1) html += `<span style="color:var(--text-muted); padding:0 4px;">...</span>`;
      html += `<button class="page-btn ${p === cur ? 'active' : ''}" data-page="${p}">${p}</button>`;
      prev = p;
    });
    html += `<button class="page-btn" data-page="${cur + 1}" ${cur === totalPages ? 'disabled' : ''}>Sau</button>`;
    bar.innerHTML = html;
  }

  /* ==================== DEDICATED FULL-PAGE VIEWS ==================== */
  function renderDedicatedPage() {
    const shell = $('dedicatedPageShell');
    const { type, id, tab } = state.route;

    if (type === 'skill') {
      const sk = SKILL_MAP.get(id);
      if (!sk) return navigateToCatalog('skills');
      const dom = DOMAINS.find((d) => d.id === sk.domain) || DOMAINS[0];
      const spec = getDomainSpec(sk.domain, dom);
      const fullMd = renderFullSkillMarkdown(sk);
      const cmds = sk.commands || dom.commands;
      const compPrompts = sk.hasPromptPack ? getCompanionPrompts(sk) : [];
      const inStack = state.stackIds.has(sk.id);
      const isSaved = state.savedIds.has(sk.id);
      const snippetFn = dom.codeSnippets[(sk.codeIndex || 0) % dom.codeSnippets.length] || dom.codeSnippets[0];
      const related = ALL_SKILLS.filter((x) => x.domain === sk.domain && x.id !== sk.id).slice(0, 3);

      let mainTabHtml = '';
      if (tab === 'formatted') {
        mainTabHtml = `
          <div class="rich-doc">
            <div class="rich-block">
              <h4>1. 4 Siêu Lệnh Thực Thi Trực Tiếp (Super-Commands)</h4>
              <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:10px;">Sau khi cài skill này vào Antigravity / Gemini / Claude / Cursor, bạn chỉ cần gọi bất kỳ siêu lệnh nào bên dưới để AI chạy trọn quy trình kỹ thuật:</p>
              <div class="super-cmd-grid">
                ${cmds.map((c) => `
                  <div class="super-cmd-card">
                    <code>${escapeHtml(c.cmd)}</code>
                    <p>${escapeHtml(c.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="rich-block">
              <h4>2. Hợp Đồng Đầu Ra &amp; Tiêu Chuẩn Thẩm Mỹ Studio (${escapeHtml(dom.nameEn)})</h4>
              <ul>
                ${spec.deliverableContract.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                ${spec.visualMastery.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}
              </ul>
            </div>

            <div class="rich-block">
              <h4>3. Hằng Số Kỹ Thuật Vàng — Khóa Cứng Chất Lượng</h4>
              <ul>${dom.constants.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
            </div>

            <div class="rich-block">
              <h4>4. Mã Nguồn / Cấu Hình Thực Chiến Chạy Thật (${dom.codeLang.toUpperCase()}) <button class="mini-btn" id="copyCodeSnippetBtn">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Code</span></button></h4>
              <pre id="codeSnippetPre">${escapeHtml(snippetFn(sk))}</pre>
            </div>

            <div class="rich-block">
              <h4>5. Hàng Rào Chặn Lỗi &amp; Anti-Patterns (Cấm Vi Phạm)</h4>
              <ul>
                ${spec.bugTraps.map((b) => `<li><strong>[CHẶN LỖI]</strong> ${escapeHtml(b)}</li>`).join('')}
                ${dom.antiPatterns.map((a) => `<li><strong>[CẤM]</strong> ${escapeHtml(a)}</li>`).join('')}
              </ul>
            </div>
          </div>
        `;
      } else if (tab === 'raw') {
        mainTabHtml = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <span style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-muted);">~/.gemini/config/skills/${escapeHtml(sk.slug)}/SKILL.md • ${fullMd.length.toLocaleString()} ký tự</span>
            <button class="btn-sm-gold" id="copyRawMdBtn">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Toàn Bộ SKILL.md</span></button>
          </div>
          <pre class="spec-viewer">${escapeHtml(fullMd)}</pre>
        `;
      } else if (tab === 'prompts') {
        mainTabHtml = compPrompts.length ? `
          <div class="rich-doc">
            ${compPrompts.map((p, idx) => `
              <div class="rich-block">
                <h4><span>${escapeHtml(p.badge)} — ${escapeHtml(p.title)}</span> <button class="mini-btn" data-copy-comp="${idx}">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button></h4>
                <pre>${escapeHtml(p.body)}</pre>
              </div>
            `).join('')}
          </div>
        ` : `<p style="color:var(--text-secondary);">Skill cấp ${sk.tier} này tập trung thuần kỹ thuật SKILL.md. Bạn có thể mở tab Siêu Prompts để dùng thêm ${ALL_PROMPTS.length.toLocaleString()} Studio Mega-Prompts!</p>`;
      } else {
        const target = state.installPageTarget || 'antigravity';
        const autoPayload = buildAutoInstallPrompt([sk], target);
        const verifyPrompt = `Kiểm tra ngay xem bạn đã cài thành công skill "${sk.slug}" (${sk.id}) chưa:\n1. Liệt kê chính xác 4 Siêu Lệnh (${cmds.map((c) => c.cmd).join(', ')}) của skill.\n2. Trích dẫn 2 Hằng Số Kỹ Thuật Vàng và 2 lỗi bị cấm.\n3. Chạy thử siêu lệnh ${cmds[0].cmd} trên một ví dụ thật, xuất đầy đủ code chạy được 100% không placeholder.`;
        const targetSteps = {
          antigravity: `Đường dẫn cài tự động trên Antigravity: <code>C:\\Users\\&lt;Tên&gt;\\.gemini\\config\\skills\\${escapeHtml(sk.slug)}\\SKILL.md</code>. Copy lệnh bên dưới và dán thẳng vào khung chat Antigravity để AI tự tạo thư mục và ghi file, hoặc tải tệp <code>.ps1</code> chạy bằng PowerShell.`,
          gemini: `Dùng cho <strong>Google Gemini / Gemini Gems</strong>: Bấm nút <strong>Copy &amp; Mở Google Gemini</strong> bên dưới rồi nhấn <code>Ctrl + V → Enter</code> để Gemini nạp ngay bộ kỹ năng vào phiên chat (hoặc dán vào mục <em>Instructions</em> khi tạo Gem mới để dùng vĩnh viễn).`,
          claude: `Đường dẫn chuẩn cho <strong>Claude Code</strong>: <code>~/.claude/skills/${escapeHtml(sk.slug)}/SKILL.md</code>. Dán lệnh tự động bên dưới vào Claude Code hoặc tải tệp <code>.ps1</code> / <code>.sh</code> để cài 1-Click.`,
          cursor: `Đường dẫn chuẩn cho <strong>Cursor IDE</strong>: <code>.cursor/rules/${escapeHtml(sk.slug)}.mdc</code> (hoặc <code>.cursor/skills/${escapeHtml(sk.slug)}/SKILL.md</code>). Dán lệnh bên dưới vào Cursor Agent để ghi tệp trực tiếp vào dự án.`
        };
        mainTabHtml = `
          <div class="rich-doc">
            <div class="rich-block">
              <h4>1. Chọn Nền Tảng AI Để Tự Động Cài Skill Này</h4>
              <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                ${['antigravity', 'gemini', 'claude', 'cursor'].map((t) => `
                  <button class="detail-tab-btn ${target === t ? 'active' : ''}" data-inst-target="${t}">${t.toUpperCase()}</button>
                `).join('')}
              </div>
              <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:14px;">${targetSteps[target]}</p>
              <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                ${target === 'gemini' ? `
                  <button class="btn-sm-gold" id="inlineSendGeminiBtn">${iconSvg('external', 'ui-icon ui-icon-sm')}<span>Copy Lệnh Nạp &amp; Mở Google Gemini</span></button>
                ` : `
                  <button class="btn-sm-gold" id="inlineCopyAutoBtn">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Copy Lệnh Tự Động Cài (${target.toUpperCase()})</span></button>
                `}
                <button class="btn-sm-outline" id="inlineDlPs1Btn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Auto-Installer Windows (.ps1)</span></button>
                <button class="btn-sm-outline" id="inlineDlShBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Mac/Linux (.sh)</span></button>
              </div>
              <pre style="max-height:300px;">${escapeHtml(autoPayload)}</pre>
            </div>

            <div class="rich-block">
              <h4>2. Prompt Test Kiểm Chứng AI Đã Học Skill Thật Chưa <button class="mini-btn" id="copyVerifyPromptBtn">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Test Prompt</span></button></h4>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:8px;">Sau khi cài xong, dán câu lệnh dưới đây vào AI — nếu AI trả đúng 4 siêu lệnh và xuất code thực thi hoàn chỉnh thì skill đã hoạt động 100%:</p>
              <pre id="verifyPromptPre">${escapeHtml(verifyPrompt)}</pre>
            </div>
          </div>
        `;
      }

      shell.innerHTML = `
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="backToCatalogLink" style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Thư Viện (${ALL_SKILLS.length.toLocaleString()} Skills)</span></span>
              <span>/</span>
              <span class="breadcrumb-link" data-jump-domain="${dom.id}">${escapeHtml(dom.nameVi)}</span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">${sk.id}</span>
            </div>
            <button class="mini-btn" id="backBtnTop">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Trở Về Danh Sách</span></button>
          </div>

          <div class="detail-hero-card card-3d-elev">
            <div class="card-badges">
              <span class="id-badge">${sk.id}</span>
              <span class="tier-badge tier-${sk.tier}">${sk.isFlagship ? 'FLAGSHIP ' : ''}${sk.tier}</span>
              <span class="id-badge" style="color:var(--gold);">${escapeHtml(dom.nameVi)}</span>
              ${sk.hasPromptPack ? `<span class="prompt-pack-pill">Kèm Bộ 3 Siêu Prompt</span>` : ''}
              <span class="id-badge">${sk.version} • ${sk.words.toLocaleString()} từ</span>
            </div>
            <h1 class="detail-title">${escapeHtml(sk.title)}</h1>
            <p class="detail-summary">${escapeHtml(sk.summary)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--text-muted);">TOOLCHAIN:</span>
              <span class="compat-pill">${escapeHtml(sk.toolchain)}</span>
              <span class="compat-pill" style="display:inline-flex; align-items:center; gap:5px;">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${sk.rating}/5 • ${formatCompact(sk.installs)} lượt cài</span></span>
            </div>
          </div>

          <div class="detail-layout">
            <div class="detail-main-card">
              <div class="detail-tabs-bar">
                <button class="detail-tab-btn ${tab === 'formatted' ? 'active' : ''}" data-dtab="formatted">Bản Kỹ Thuật &amp; Siêu Lệnh</button>
                <button class="detail-tab-btn ${tab === 'install' ? 'active' : ''}" data-dtab="install">Cài Đặt AI &amp; Hướng Dẫn</button>
                <button class="detail-tab-btn ${tab === 'raw' ? 'active' : ''}" data-dtab="raw">Full SKILL.md (Raw)</button>
                ${sk.hasPromptPack ? `<button class="detail-tab-btn ${tab === 'prompts' ? 'active' : ''}" data-dtab="prompts">Bộ 3 Prompt Đi Kèm</button>` : ''}
              </div>
              <div class="detail-content-pad">${mainTabHtml}</div>
            </div>

            <aside class="detail-sidebar">
              <div class="sidebar-panel gold-outline">
                <h4>${iconSvg('bolt', 'ui-icon')}<span>Tự Động Cài Cho AI</span></h4>
                <p style="font-size:0.81rem; color:var(--text-secondary);">Mở hướng dẫn cài nhanh hoặc xuất lệnh tự động ghi <code>SKILL.md</code> cho <strong>Antigravity, Gemini, Claude &amp; Cursor</strong>.</p>
                <button class="btn-primary btn-3d btn-full shimmer-btn" id="sideAutoInstallBtn" style="height:44px; font-size:0.84rem;">${iconSvg('terminal', 'ui-icon ui-icon-sm')}<span>Tự Động Cài Antigravity / Gemini</span></button>
                <button class="btn-contrast btn-3d btn-full" id="sideCopyMdBtn" style="height:42px; font-size:0.83rem;">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Full SKILL.md</span></button>
              </div>

              <div class="sidebar-panel">
                <h4>${iconSvg('download', 'ui-icon')}<span>Tải Tệp Trực Tiếp</span></h4>
                <button class="btn-sm-gold btn-full" id="sideDlMd">${iconSvg('file', 'ui-icon ui-icon-sm')}<span>Tải File SKILL.md</span></button>
                <button class="btn-sm-outline btn-full" id="sideDlPs1">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Installer Windows (.ps1)</span></button>
                <button class="btn-sm-outline btn-full" id="sideDlSh">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Installer Mac/Linux (.sh)</span></button>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:4px;">
                  <button class="btn-sm-outline" id="sideStackBtn" style="justify-content:center;">${iconSvg(inStack ? 'check' : 'plus', 'ui-icon ui-icon-sm')}<span>${inStack ? 'Trong Stack' : 'Gom Stack'}</span></button>
                  <button class="btn-sm-outline" id="sideSaveBtn" style="justify-content:center;">${iconSvg('bookmark', 'ui-icon ui-icon-sm')}<span>${isSaved ? 'Đã Lưu' : 'Lưu Lại'}</span></button>
                </div>
              </div>

              <div class="sidebar-panel">
                <h4>${iconSvg('book', 'ui-icon')}<span>Cẩm Nang Cài Đặt Toàn Diện</span></h4>
                <p style="font-size:0.8rem; color:var(--text-muted);">Xem hướng dẫn chi tiết cho từng nền tảng AI và mẫu Prompt Test chứng minh skill chạy thật.</p>
                <button class="mini-btn btn-full" id="sideOpenGuideBtn" style="justify-content:center; padding:10px;"><span>Mở Trang Hướng Dẫn Cài</span>${iconSvg('arrowRight', 'ui-icon ui-icon-sm')}</button>
              </div>
            </aside>
          </div>

          <div style="margin-top:42px;">
            <div class="section-kicker">RELATED SKILLS IN ${escapeHtml(dom.nameEn.toUpperCase())}</div>
            <h3 class="section-title" style="margin-bottom:16px;">Các Skill Chuyên Sâu Liên Quan</h3>
            <div class="cards-grid">${related.map((r) => renderItemCard({ type: 'skill', item: r })).join('')}</div>
          </div>
        </div>
      `;

      $('backToCatalogLink').onclick = () => navigateToCatalog('skills');
      $('backBtnTop').onclick = () => navigateToCatalog('skills');
      shell.querySelector('[data-jump-domain]').onclick = () => {
        state.domain = dom.id;
        navigateToCatalog('skills', true);
      };
      shell.querySelectorAll('[data-dtab]').forEach((b) => {
        b.onclick = () => { state.route.tab = b.dataset.dtab; renderDedicatedPage(); };
      });
      shell.querySelectorAll('[data-inst-target]').forEach((b) => {
        b.onclick = () => { state.installPageTarget = b.dataset.instTarget; renderDedicatedPage(); };
      });

      $('sideAutoInstallBtn').onclick = () => openAutoInstallModal([sk]);
      $('sideCopyMdBtn').onclick = () => copyText(fullMd, `Đã copy full SKILL.md (${sk.id})`, `Đường dẫn cài: ~/.gemini/config/skills/${sk.slug}/SKILL.md`);
      $('sideDlMd').onclick = () => downloadFile(`${sk.slug}-SKILL.md`, fullMd, 'text/markdown;charset=utf-8', `Lưu vào ~/.gemini/config/skills/${sk.slug}/SKILL.md`);
      $('sideDlPs1').onclick = () => downloadFile(`install-${sk.slug}.ps1`, buildInstallerScript([sk], state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', 'Chạy bằng PowerShell để tự cài');
      $('sideDlSh').onclick = () => downloadFile(`install-${sk.slug}.sh`, buildInstallerScript([sk], state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', 'Chạy bash trên macOS/Linux');
      $('sideStackBtn').onclick = () => { toggleStack(sk.id); renderDedicatedPage(); };
      $('sideSaveBtn').onclick = () => { toggleSave(sk.id); renderDedicatedPage(); };
      $('sideOpenGuideBtn').onclick = navigateToGuide;

      const inlineCopyAuto = $('inlineCopyAutoBtn');
      if (inlineCopyAuto) inlineCopyAuto.onclick = () => copyText(buildAutoInstallPrompt([sk], state.installPageTarget), `Đã copy Lệnh Tự Động Cài (${state.installPageTarget.toUpperCase()})`);
      const inlineSendGem = $('inlineSendGeminiBtn');
      if (inlineSendGem) inlineSendGem.onclick = async () => {
        await copyText(buildAutoInstallPrompt([sk], 'gemini'), 'Đã copy lệnh nạp Skill & mở Google Gemini!', 'Nhấn Ctrl + V → Enter trong cửa sổ Gemini');
        window.open('https://gemini.google.com/app', '_blank', 'noopener');
      };
      const inlinePs1 = $('inlineDlPs1Btn');
      if (inlinePs1) inlinePs1.onclick = () => downloadFile(`install-${sk.slug}.ps1`, buildInstallerScript([sk], state.installPageTarget === 'gemini' ? 'antigravity' : state.installPageTarget, 'ps1'));
      const inlineSh = $('inlineDlShBtn');
      if (inlineSh) inlineSh.onclick = () => downloadFile(`install-${sk.slug}.sh`, buildInstallerScript([sk], state.installPageTarget === 'gemini' ? 'antigravity' : state.installPageTarget, 'sh'));

      const copyCodeBtn = $('copyCodeSnippetBtn');
      if (copyCodeBtn) copyCodeBtn.onclick = () => copyText($('codeSnippetPre').textContent, 'Đã copy đoạn mã thực chiến!');
      const copyRawBtn = $('copyRawMdBtn');
      if (copyRawBtn) copyRawBtn.onclick = () => copyText(fullMd, `Đã copy full SKILL.md (${sk.id})`);
      const copyVerifyBtn = $('copyVerifyPromptBtn');
      if (copyVerifyBtn) copyVerifyBtn.onclick = () => copyText($('verifyPromptPre').textContent, 'Đã copy Prompt Test Kiểm Chứng AI!');
      shell.querySelectorAll('[data-copy-comp]').forEach((b) => {
        b.onclick = () => copyText(compPrompts[Number(b.dataset.copyComp)].body, 'Đã copy Studio Prompt đi kèm!');
      });
      observeScrollReveals();
      bind3DTiltEffects(shell);
      return;
    }

    if (type === 'prompt') {
      const pr = PROMPT_MAP.get(id);
      if (!pr) return navigateToCatalog('prompts');
      const liveText = renderFullPrompt(pr, state.promptVars);
      const related = ALL_PROMPTS.filter((x) => x.domain === pr.domain && x.id !== pr.id).slice(0, 3);

      shell.innerHTML = `
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="backPromptLink" style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>${ALL_PROMPTS.length.toLocaleString()} Siêu Prompts</span></span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">${pr.id}</span>
            </div>
            <button class="mini-btn" id="backPromptBtn">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Trở Về Danh Sách</span></button>
          </div>

          <div class="detail-hero-card card-3d-elev">
            <div class="card-badges">
              <span class="id-badge">${pr.id}</span>
              <span class="tier-badge tier-${pr.tier}">${pr.tier} STUDIO PROMPT</span>
              <span class="id-badge" style="color:var(--gold);">${escapeHtml(pr.domainNameVi)}</span>
              <span class="id-badge">Mode: ${escapeHtml(pr.mode)}</span>
              <span class="compat-pill" style="display:inline-flex; align-items:center; gap:5px;">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${pr.rating}/5</span></span>
            </div>
            <h1 class="detail-title">${escapeHtml(pr.title)}</h1>
            <p class="detail-summary">${escapeHtml(pr.summary)}</p>
          </div>

          <div class="detail-layout">
            <div class="detail-main-card">
              <div class="detail-content-pad">
                <div class="var-box">
                  <div class="var-box-title" style="display:flex; align-items:center; gap:7px;">${iconSvg('sliders', 'ui-icon ui-icon-sm')}<span>Tùy Biến Tham Số Trực Tiếp (Live Variable Injector)</span></div>
                  <div class="var-grid">
                    ${pr.variables.map((v) => `
                      <div class="var-field">
                        <label for="pv_${v.key}">{{${v.key}}} — ${escapeHtml(v.label)}</label>
                        <input id="pv_${v.key}" data-varkey="${v.key}" type="text" value="${escapeHtml(state.promptVars[v.key] ?? v.defaultVal)}" />
                      </div>
                    `).join('')}
                  </div>
                </div>
                <pre class="spec-viewer" id="livePromptViewer">${escapeHtml(liveText)}</pre>
              </div>
            </div>

            <aside class="detail-sidebar">
              <div class="sidebar-panel gold-outline">
                <h4>${iconSvg('bolt', 'ui-icon')}<span>Dùng Ngay Trên AI</span></h4>
                <p style="font-size:0.8rem; color:var(--text-secondary);">Prompt đã tích hợp sẵn Hợp đồng đầu ra, tiêu chuẩn thẩm mỹ, mã tham chiếu và cổng chặn lỗi 5 điểm.</p>
                <button class="btn-primary btn-3d btn-full shimmer-btn" id="prCopyBtn" style="height:44px;">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Studio Mega-Prompt</span></button>
                <button class="btn-contrast btn-3d btn-full" id="prSendGeminiBtn" style="height:42px;">${iconSvg('external', 'ui-icon ui-icon-sm')}<span>Copy &amp; Mở Google Gemini</span></button>
                <button class="btn-sm-outline btn-full" id="prDownloadBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải File Prompt (.md)</span></button>
              </div>
            </aside>
          </div>

          <div style="margin-top:42px;">
            <h3 class="section-title" style="margin-bottom:16px;">Studio Prompts Liên Quan</h3>
            <div class="cards-grid">${related.map((r) => renderItemCard({ type: 'prompt', item: r })).join('')}</div>
          </div>
        </div>
      `;

      $('backPromptLink').onclick = () => navigateToCatalog('prompts');
      $('backPromptBtn').onclick = () => navigateToCatalog('prompts');
      shell.querySelectorAll('input[data-varkey]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          state.promptVars[e.target.dataset.varkey] = e.target.value;
          $('livePromptViewer').textContent = renderFullPrompt(pr, state.promptVars);
        });
      });
      $('prCopyBtn').onclick = () => copyText(renderFullPrompt(pr, state.promptVars), `Đã copy Studio Mega-Prompt ${pr.id}!`);
      $('prSendGeminiBtn').onclick = async () => {
        await copyText(renderFullPrompt(pr, state.promptVars), `Đã copy ${pr.id} & mở Google Gemini!`, 'Dán (Ctrl + V) và nhấn Enter trong cửa sổ Gemini');
        window.open('https://gemini.google.com/app', '_blank', 'noopener');
      };
      $('prDownloadBtn').onclick = () => downloadFile(`${pr.slug}.md`, renderFullPrompt(pr, state.promptVars), 'text/markdown;charset=utf-8');
      observeScrollReveals();
      bind3DTiltEffects(shell);
      return;
    }

    if (type === 'kit') {
      const kit = KIT_MAP.get(id);
      if (!kit) return navigateToCatalog('installers');
      const skills = kit.skillIds.map((sid) => SKILL_MAP.get(sid)).filter(Boolean);

      shell.innerHTML = `
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="backKitLink" style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>${INSTALLER_KITS.length} Bộ Cài Skill</span></span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">${kit.id}</span>
            </div>
            <button class="mini-btn" id="backKitBtn">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Trở Về</span></button>
          </div>
          <div class="detail-hero-card card-3d-elev">
            <div class="card-badges">
              <span class="id-badge">${kit.id}</span>
              <span class="tier-badge tier-${kit.tier}">${kit.tier} BUNDLE</span>
              <span class="id-badge" style="color:var(--gold);">${skills.length} Skills Thực Chiến</span>
            </div>
            <h1 class="detail-title">${escapeHtml(kit.title)}</h1>
            <p class="detail-summary">${escapeHtml(kit.desc)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button class="btn-primary btn-3d" id="kitPageAutoBtn">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Tự Động Cài Cho Antigravity / Gemini</span></button>
              <button class="btn-contrast btn-3d" id="kitPagePs1Btn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Bộ Cài Windows (.ps1)</span></button>
              <button class="btn-outline" id="kitPageShBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Mac/Linux (.sh)</span></button>
              <button class="btn-outline" id="kitPageMdBtn">${iconSvg('file', 'ui-icon ui-icon-sm')}<span>Xuất Gộp .md</span></button>
            </div>
          </div>
          <h3 class="section-title" style="margin-bottom:16px;">Toàn Bộ ${skills.length} Skills Trong Gói Này</h3>
          <div class="cards-grid">${skills.map((s) => renderItemCard({ type: 'skill', item: s })).join('')}</div>
        </div>
      `;
      $('backKitLink').onclick = () => navigateToCatalog('installers');
      $('backKitBtn').onclick = () => navigateToCatalog('installers');
      $('kitPageAutoBtn').onclick = () => openAutoInstallModal(skills);
      $('kitPagePs1Btn').onclick = () => downloadFile(`apexforge-${kit.id.toLowerCase()}.ps1`, buildInstallerScript(skills, state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', `Gồm ${skills.length} skills đầy đủ`);
      $('kitPageShBtn').onclick = () => downloadFile(`apexforge-${kit.id.toLowerCase()}.sh`, buildInstallerScript(skills, state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', `Gồm ${skills.length} skills đầy đủ`);
      $('kitPageMdBtn').onclick = () => downloadFile(`apexforge-${kit.id.toLowerCase()}.md`, skills.map((s) => renderFullSkillMarkdown(s)).join('\n\n===\n\n'), 'text/markdown;charset=utf-8');
      observeScrollReveals();
      bind3DTiltEffects(shell);
      return;
    }

    if (type === 'guide') {
      const antigravityCmdPrompt = `Hãy tự động cài bộ skill sau vào hệ thống Antigravity của tôi:
1. Tạo thư mục: C:\\Users\\$env:USERNAME\\.gemini\\config\\skills\\<ten-skill>
2. Ghi toàn bộ nội dung SKILL.md bên dưới vào tệp SKILL.md (mã hóa UTF-8).
3. Đọc lại phần YAML frontmatter để xác nhận hợp lệ và liệt kê 4 Siêu Lệnh (/command) sẵn sàng sử dụng!

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const geminiGemPrompt = `Bạn là trợ lý chuyên gia được trang bị bộ kỹ năng chuẩn APEXFORGE V8.
Mỗi khi tôi gõ các Siêu Lệnh (/command) hoặc yêu cầu đúng chủ đề trong SKILL.md dưới đây, bạn BẮT BUỘC tuân theo đúng Hợp Đồng Đầu Ra, Tiêu Chuẩn Thẩm Mỹ Studio, Hằng Số Kỹ Thuật Vàng và KHÔNG ĐƯỢC vi phạm bất kỳ Anti-Pattern nào.
Xác nhận đã nạp skill bằng cách liệt kê các Siêu Lệnh bạn vừa học được:

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const claudeCursorPrompt = `Hãy lưu bộ kỹ năng sau vào đúng chuẩn dự án:
- Nếu bạn là Claude Code: ghi vào ~/.claude/skills/<slug>/SKILL.md
- Nếu bạn là Cursor IDE: ghi vào .cursor/rules/<slug>.mdc
Sau khi ghi xong, xác nhận đường dẫn tệp và chạy thử 1 ví dụ kiểm chứng.

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const proofPrompt = `TEST KIỂM CHỨNG SKILL ĐANG CHẠY THẬT:
1. Đọc lại đúng tệp SKILL.md của skill tôi vừa cài và báo tên chính xác (name + version).
2. Trích dẫn nguyên văn 4 Siêu Lệnh (/command) và 3 Hằng Số Kỹ Thuật Vàng từ tệp đó.
3. Thực thi ngay siêu lệnh đầu tiên trên một bài toán thật, xuất code/sản phẩm hoàn chỉnh 100% không placeholder để tôi kiểm chứng.`;

      shell.innerHTML = `
        <div class="container view-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="guideBackLink" style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Trang Chủ APEXFORGE</span></span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">HỌC VIỆN CÀI ĐẶT &amp; KIỂM CHỨNG AI</span>
            </div>
            <button class="mini-btn" id="guideBackBtn">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Quay Lại Thư Viện</span></button>
          </div>

          <div class="guide-academy-hero">
            <div>
              <div class="banner-kicker" style="display:inline-flex; align-items:center; gap:7px; padding:5px 12px; border-radius:999px; background:rgba(245,197,24,0.16); border:1px solid rgba(245,197,24,0.4); color:#F5C518; font-family:var(--font-mono); font-size:0.72rem; font-weight:700;">OFFICIAL SETUP ACADEMY • 4-STEP PLAYBOOK</div>
              <h1>Học Viện Cài Đặt Skill Tự Động &amp; Kiểm Chứng AI</h1>
              <p>Làm đúng 4 bước theo lộ trình bên dưới để AI nạp vĩnh viễn tệp <code>SKILL.md</code> từ kho <strong>${SUBDOMAINS.length.toLocaleString()} lĩnh vực</strong>, kích hoạt 4 Siêu Lệnh và chạy <strong>Prompt Test</strong> xác nhận chất lượng thật 100%.</p>
            </div>
            <div class="guide-academy-checklist">
              <div>${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Hỗ trợ Antigravity, Gemini Gems, Claude Code, Cursor</span></div>
              <div>${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Cài 1-Click bằng script PowerShell (.ps1) &amp; Bash (.sh)</span></div>
              <div>${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Kèm giao thức Get AI -85% Token không làm qua loa</span></div>
              <div>${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Có Prompt Kiểm Chứng xác thực AI đã học thật</span></div>
            </div>
          </div>

          <div class="guide-timeline">
            <div class="guide-step-row">
              <div class="guide-step-dot">01</div>
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Tự Động Vào Antigravity (Khuyên Dùng)</h3>
                <span class="tier-badge tier-APEX">ANTIGRAVITY NATIVE</span>
              </div>
              <p style="font-size:0.87rem; color:var(--text-secondary);"><strong>Cách A — Ngay trong trang Skill:</strong> Bấm <strong>Cài AI</strong> trên thẻ Skill → mở tab <em>Cài Đặt AI &amp; Hướng Dẫn</em> → Copy lệnh → Dán vào Antigravity để AI tự ghi <code>C:\\Users\\&lt;Tên&gt;\\.gemini\\config\\skills\\&lt;slug&gt;\\SKILL.md</code>.</p>
              <p style="font-size:0.87rem; color:var(--text-secondary);"><strong>Cách B — Chạy file <code>.ps1</code> 1-Click trên Windows:</strong></p>
              <pre class="spec-viewer" style="padding:12px 14px;">powershell -ExecutionPolicy Bypass -File .\\install-skill.ps1</pre>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt mẫu ra lệnh cho Antigravity tự cài:</strong>
                <button class="mini-btn" id="copyGuideAgy">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(antigravityCmdPrompt)}</pre>
            </div>

            <div class="guide-step-row">
              <div class="guide-step-dot">02</div>
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Vĩnh Viễn Vào Google Gemini / Gems</h3>
                <span class="tier-badge tier-MASTER">GOOGLE GEMINI</span>
              </div>
              <p style="font-size:0.87rem; color:var(--text-secondary);">Mở <a href="https://gemini.google.com/gems/create" target="_blank" rel="noopener" style="color:var(--gold); text-decoration:underline;">Gemini Gem Manager</a> → Tạo Gem mới → Dán toàn bộ nội dung <code>SKILL.md</code> vào ô <strong>Instructions</strong> → Lưu lại để dùng mãi mãi. Hoặc bấm <strong>Copy &amp; Mở Google Gemini</strong> trong trang Skill để nạp tức thì.</p>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt mẫu nạp Skill vào Gemini:</strong>
                <button class="mini-btn" id="copyGuideGemini">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(geminiGemPrompt)}</pre>
            </div>

            <div class="guide-step-row">
              <div class="guide-step-dot">03</div>
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Cho Claude Code, Cursor IDE &amp; ChatGPT</h3>
                <span class="tier-badge tier-ELITE">MULTI-PLATFORM</span>
              </div>
              <ul style="padding-left:18px; font-size:0.87rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:6px;">
                <li><strong>Claude Code:</strong> Ghi vào <code>~/.claude/skills/&lt;slug&gt;/SKILL.md</code> (hoặc chọn target <em>CLAUDE</em> trong trang Bộ Cài để tải <code>.ps1</code> / <code>.sh</code>).</li>
                <li><strong>Cursor IDE:</strong> Ghi vào <code>.cursor/rules/&lt;slug&gt;.mdc</code> trong thư mục gốc dự án.</li>
                <li><strong>ChatGPT Projects / Custom GPT:</strong> Tải tệp <code>SKILL.md</code> rồi tải lên mục <em>Project Files / Knowledge</em>.</li>
              </ul>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt ra lệnh Claude / Cursor tự ghi file:</strong>
                <button class="mini-btn" id="copyGuideClaude">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(claudeCursorPrompt)}</pre>
            </div>

            <div class="guide-step-row">
              <div class="guide-step-dot">04</div>
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="font-family:var(--font-display); font-size:1.22rem;">Kiểm Chứng AI Đã Học Skill Thật 100%</h3>
                <span class="tier-badge tier-APEX">VERIFICATION GATE</span>
              </div>
              <p style="font-size:0.87rem; color:var(--text-secondary);">Dán chính xác <strong>Prompt Kiểm Chứng</strong> bên dưới sau khi cài — AI bắt buộc đọc đúng tên, 4 Siêu Lệnh và xuất thành phẩm chạy thật không <code>// TODO</code>:</p>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt Kiểm Chứng Skill (Verification Test):</strong>
                <button class="mini-btn" id="copyGuideProof">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Test Prompt</span></button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(proofPrompt)}</pre>
            </div>
          </div>
        </div>
      `;

      $('guideBackLink').onclick = () => navigateToCatalog('skills');
      $('guideBackBtn').onclick = () => navigateToCatalog('skills');
      $('copyGuideAgy').onclick = () => copyText(antigravityCmdPrompt, 'Đã copy Prompt tự cài cho Antigravity!');
      $('copyGuideGemini').onclick = () => copyText(geminiGemPrompt, 'Đã copy Prompt nạp Skill cho Google Gemini!');
      $('copyGuideClaude').onclick = () => copyText(claudeCursorPrompt, 'Đã copy Prompt tự cài cho Claude / Cursor!');
      $('copyGuideProof').onclick = () => copyText(proofPrompt, 'Đã copy Prompt Kiểm Chứng AI!');
    }
  }

  /* ==================== AUTO-INSTALL DISPATCHER MODAL ==================== */
  let autoInstallSkills = [];
  let autoInstallTarget = 'antigravity';

  function openAutoInstallModal(skillsList) {
    autoInstallSkills = skillsList;
    autoInstallTarget = 'antigravity';
    renderAutoInstallModal();
    $('autoInstallModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAutoInstallModal() {
    $('autoInstallModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderAutoInstallModal() {
    const count = autoInstallSkills.length;
    const single = count === 1 ? autoInstallSkills[0] : null;
    $('autoInstallTitle').textContent = single
      ? `Tự Động Cài: ${single.title}`
      : `Tự Động Cài Gói ${count} Skills Cho AI`;

    const payload = buildAutoInstallPrompt(autoInstallSkills, autoInstallTarget);
    const labelMap = {
      antigravity: 'Antigravity (Ghi thẳng ~/.gemini/config/skills)',
      gemini: 'Google Gemini / Gems (Copy & Mở Gemini ngay)',
      claude: 'Claude Code (~/.claude/skills)',
      cursor: 'Cursor IDE (.cursor/skills)'
    };

    $('autoInstallBody').innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
        ${['antigravity', 'gemini', 'claude', 'cursor'].map((t) => `
          <button class="detail-tab-btn ${autoInstallTarget === t ? 'active' : ''}" data-aitarget="${t}">${t.toUpperCase()}</button>
        `).join('')}
      </div>
      <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:14px;">
        Chế độ đang chọn: <strong style="color:var(--gold);">${labelMap[autoInstallTarget]}</strong>.
        ${autoInstallTarget === 'gemini'
          ? 'Bấm nút bên dưới để copy trọn gói lệnh nạp Skill và mở thẳng Google Gemini — nhấn <code>Ctrl + V → Enter</code> để kích hoạt ngay.'
          : 'Bấm nút bên dưới để copy Siêu Lệnh Tự Động Cài rồi dán vào khung chat <strong>' + autoInstallTarget.toUpperCase() + '</strong>, hoặc tải tệp <code>.ps1</code> chạy 1-Click trên Windows.'}
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
        ${autoInstallTarget === 'gemini' ? `
          <button class="btn-primary btn-3d" id="aiDispatchGeminiBtn">${iconSvg('external', 'ui-icon ui-icon-sm')}<span>Copy &amp; Gửi Sang Google Gemini</span></button>
        ` : `
          <button class="btn-primary btn-3d" id="aiCopyDispatchBtn">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Lệnh Tự Động Cài (${autoInstallTarget.toUpperCase()})</span></button>
        `}
        <button class="btn-contrast btn-3d" id="aiDlPs1DispatchBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Auto-Installer Windows (.ps1)</span></button>
        <button class="btn-outline" id="aiDlShDispatchBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Mac/Linux (.sh)</span></button>
      </div>
      <pre class="spec-viewer" style="max-height:340px;">${escapeHtml(payload)}</pre>
    `;

    $('autoInstallBody').querySelectorAll('[data-aitarget]').forEach((b) => {
      b.onclick = () => { autoInstallTarget = b.dataset.aitarget; renderAutoInstallModal(); };
    });

    const gemBtn = $('aiDispatchGeminiBtn');
    if (gemBtn) {
      gemBtn.onclick = async () => {
        await copyText(payload, 'Đã nạp lệnh Auto-Install vào Clipboard & mở Google Gemini!', 'Nhấn Ctrl + V → Enter trong Gemini để kích hoạt ngay');
        window.open('https://gemini.google.com/app', '_blank', 'noopener');
      };
    }

    const cpBtn = $('aiCopyDispatchBtn');
    if (cpBtn) {
      cpBtn.onclick = () => copyText(payload, `Đã copy Lệnh Tự Động Cài cho ${autoInstallTarget.toUpperCase()}!`, `Dán vào khung chat ${autoInstallTarget.toUpperCase()} để AI tự ghi file SKILL.md`);
    }

    $('aiDlPs1DispatchBtn').onclick = () => {
      const fname = single ? `auto-install-${single.slug}.ps1` : `auto-install-${count}-skills.ps1`;
      downloadFile(fname, buildInstallerScript(autoInstallSkills, autoInstallTarget === 'gemini' ? 'antigravity' : autoInstallTarget, 'ps1'), 'text/plain;charset=utf-8', `Cài tự động ${count} skill vào ${autoInstallTarget.toUpperCase()}`);
    };
    $('aiDlShDispatchBtn').onclick = () => {
      const fname = single ? `auto-install-${single.slug}.sh` : `auto-install-${count}-skills.sh`;
      downloadFile(fname, buildInstallerScript(autoInstallSkills, autoInstallTarget === 'gemini' ? 'antigravity' : autoInstallTarget, 'sh'), 'text/plain;charset=utf-8', `Cài tự động ${count} skill (macOS/Linux)`);
    };
  }

  /* ==================== STACK & SAVED HELPERS ==================== */
  function toggleStack(skillId) {
    if (state.stackIds.has(skillId)) {
      state.stackIds.delete(skillId);
      showProNotification({ kicker: 'INSTALLER STACK', title: `Đã bỏ ${skillId} khỏi Bộ Cài`, icon: 'check' });
    } else {
      state.stackIds.add(skillId);
      showProNotification({ kicker: 'INSTALLER STACK UPDATED', title: `Đã thêm ${skillId} vào Bộ Cài Của Tôi`, meta: `Tổng cộng ${state.stackIds.size} skills sẵn sàng xuất`, icon: 'bolt' });
    }
    safeSaveSet('apexforge_stack_v9', state.stackIds);
    updateCounters();
    if (state.route.type === 'catalog') {
      if (state.view === 'saved') syncViewChrome();
      renderCatalog();
    }
    renderDrawer();
  }

  function toggleSave(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showProNotification({ kicker: 'VAULT', title: `Đã bỏ lưu ${id}`, icon: 'check' });
    } else {
      state.savedIds.add(id);
      showProNotification({ kicker: 'SAVED TO VAULT', title: `Đã lưu ${id} vào kho cá nhân`, icon: 'bookmark' });
    }
    safeSaveSet('apexforge_saved_v9', state.savedIds);
    updateCounters();
    if (state.route.type === 'catalog') {
      if (state.view === 'saved') syncViewChrome();
      renderCatalog();
    }
  }

  function renderDrawer() {
    const skills = Array.from(state.stackIds).map((id) => SKILL_MAP.get(id)).filter(Boolean);
    $('drawerCount').textContent = skills.length;
    if (!skills.length) {
      $('drawerBody').innerHTML = `
        <div class="empty-state" style="padding:36px 18px;">
          <h3>Bộ Cài Đang Trống</h3>
          <p>Mở bất kỳ trang Skill nào và nhấn <strong>Gom Stack</strong> (hoặc bấm Thêm Trang Này) để gộp thành 1 tệp cài đặt.</p>
        </div>`;
      return;
    }
    $('drawerBody').innerHTML = skills.map((sk) => `
      <div class="stack-item-row">
        <div class="stack-item-info">
          <strong>${escapeHtml(sk.title)}</strong>
          <span>${sk.id} • ${escapeHtml(sk.domainNameVi)}</span>
        </div>
        <button class="mini-btn" data-remove-stack="${sk.id}" style="color:#DC2626;">Xóa</button>
      </div>
    `).join('');
  }

  function resetAllFilters() {
    state.domain = 'all';
    state.subDomain = 'all';
    state.savedFilter = 'all';
    state.tier = 'all';
    state.compat = 'all';
    state.sort = 'featured';
    state.query = '';
    state.page = 1;
    $('searchInput').value = '';
    $('tierFilter').value = 'all';
    $('compatFilter').value = 'all';
    $('sortFilter').value = 'featured';
    syncViewChrome();
    if (state.view === 'skills') renderPillars();
    renderCategoryRail();
    renderSubDomainRail();
    renderCatalog();
  }

  /* ==================== GLOBAL EVENT BINDINGS ==================== */
  $('brandHomeBtn').addEventListener('click', () => navigateToCatalog('skills', false));

  document.querySelectorAll('.nav-tab[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      if (v === 'guide') navigateToGuide();
      else navigateToCatalog(v, false);
    });
  });

  $('ctaExploreSkills').addEventListener('click', () => navigateToCatalog('skills', true));
  $('ctaExplorePrompts').addEventListener('click', () => navigateToCatalog('prompts', false));
  $('ctaOpenAtlas').addEventListener('click', openDomainAtlas);
  $('openAtlasFromPillarsBtn').addEventListener('click', openDomainAtlas);
  $('openAtlasToolbarBtn').addEventListener('click', openDomainAtlas);
  $('footerOpenAtlasBtn').addEventListener('click', openDomainAtlas);
  $('heroOpenAtlasTag').addEventListener('click', openDomainAtlas);

  $('heroQuickWebBtn').addEventListener('click', () => {
    state.domain = 'webdev';
    state.subDomain = 'all';
    state.page = 1;
    navigateToCatalog('skills', true);
  });
  $('heroQuickGetAiBtn').addEventListener('click', () => {
    state.domain = 'getai';
    state.subDomain = 'all';
    state.page = 1;
    navigateToCatalog('skills', true);
  });
  document.querySelectorAll('[data-hero-dom]').forEach((b) => {
    b.addEventListener('click', () => {
      state.domain = b.dataset.heroDom;
      state.subDomain = 'all';
      state.page = 1;
      navigateToCatalog('skills', true);
    });
  });

  $('quickFilterWebBtn').addEventListener('click', () => {
    state.domain = state.domain === 'webdev' ? 'all' : 'webdev';
    state.subDomain = 'all';
    state.page = 1;
    syncViewChrome();
    if (state.view === 'skills') renderPillars();
    renderCategoryRail();
    renderSubDomainRail();
    renderCatalog();
  });

  $('quickFilterGetAiBtn').addEventListener('click', () => {
    state.domain = state.domain === 'getai' ? 'all' : 'getai';
    state.subDomain = 'all';
    state.page = 1;
    syncViewChrome();
    if (state.view === 'skills') renderPillars();
    renderCategoryRail();
    renderSubDomainRail();
    renderCatalog();
  });

  $('domainMarqueeTrack').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-marquee-sub]');
    if (!chip) return;
    state.domain = chip.dataset.marqueeMacro;
    state.subDomain = chip.dataset.marqueeSub;
    state.page = 1;
    navigateToCatalog('skills', true);
  });

  $('pillarsGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-pillar]');
    if (!card) return;
    const domId = card.dataset.pillar;
    state.domain = state.domain === domId ? 'all' : domId;
    state.subDomain = 'all';
    state.page = 1;
    navigateToCatalog(state.view === 'saved' || state.view === 'guide' ? 'skills' : state.view, true);
  });

  $('categoryRail').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-cat]');
    if (!chip) return;
    state.domain = chip.dataset.cat;
    state.subDomain = 'all';
    state.page = 1;
    syncViewChrome();
    if (state.view === 'skills') renderPillars();
    renderCategoryRail();
    renderSubDomainRail();
    renderCatalog();
  });

  $('subDomainRailWrap').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-sub-cat]');
    if (!chip) return;
    state.subDomain = chip.dataset.subCat;
    state.page = 1;
    renderSubDomainRail();
    renderCatalog();
  });

  // 1,080-Domain Atlas Modal Events
  $('closeAtlasModalBtn').addEventListener('click', closeDomainAtlas);
  $('domainAtlasModal').addEventListener('click', (e) => { if (e.target === $('domainAtlasModal')) closeDomainAtlas(); });
  $('atlasSearchInput').addEventListener('input', renderAtlasGrid);
  $('atlasMacroSelect').addEventListener('change', renderAtlasGrid);
  $('atlasGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-atlas-sub]');
    if (!card) return;
    state.domain = card.dataset.atlasMacro;
    state.subDomain = card.dataset.atlasSub;
    state.page = 1;
    closeDomainAtlas();
    const targetView = state.view === 'prompts' ? 'prompts' : 'skills';
    navigateToCatalog(targetView, true);
  });

  $('resetFiltersTopBtn').addEventListener('click', () => {
    resetAllFilters();
    navigateToCatalog('skills', true);
  });

  let searchDebounce = null;
  $('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      state.query = e.target.value;
      state.page = 1;
      renderCatalog();
    }, 100);
  });

  $('tierFilter').addEventListener('change', (e) => { state.tier = e.target.value; state.page = 1; renderCatalog(); });
  $('compatFilter').addEventListener('change', (e) => { state.compat = e.target.value; state.page = 1; renderCatalog(); });
  $('sortFilter').addEventListener('change', (e) => { state.sort = e.target.value; state.page = 1; renderCatalog(); });

  function handleCardDelegation(e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const id = el.dataset.id;
    const type = el.dataset.type;

    if (action === 'open-page') {
      if (type === 'skill') navigateToSkillPage(id, 'formatted');
      else if (type === 'prompt') navigateToPromptPage(id);
      else if (type === 'kit') navigateToKitPage(id);
    } else if (action === 'open-install-tab') {
      navigateToSkillPage(id, 'install');
    } else if (action === 'save') {
      toggleSave(id);
    } else if (action === 'copy') {
      if (type === 'prompt') {
        const pr = PROMPT_MAP.get(id);
        if (pr) copyText(renderFullPrompt(pr), `Đã copy Studio Mega-Prompt ${pr.id}!`);
      }
    } else if (action.startsWith('kit-')) {
      const kit = KIT_MAP.get(id);
      if (!kit) return;
      const skills = kit.skillIds.map((sid) => SKILL_MAP.get(sid)).filter(Boolean);
      if (action === 'kit-auto') openAutoInstallModal(skills);
      else if (action === 'kit-ps1') downloadFile(`apexforge-${kit.id.toLowerCase()}.ps1`, buildInstallerScript(skills, state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', `Gồm ${skills.length} skills đầy đủ`);
      else if (action === 'kit-sh') downloadFile(`apexforge-${kit.id.toLowerCase()}.sh`, buildInstallerScript(skills, state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', `Gồm ${skills.length} skills đầy đủ`);
    }
  }

  $('catalogContainer').addEventListener('click', handleCardDelegation);
  $('dedicatedPageShell').addEventListener('click', handleCardDelegation);

  $('paginationBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    renderCatalog();
    $('catalogControls').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('closeAutoModalBtn').addEventListener('click', closeAutoInstallModal);
  $('autoInstallModal').addEventListener('click', (e) => { if (e.target === $('autoInstallModal')) closeAutoInstallModal(); });

  $('openStackBtn').addEventListener('click', () => { renderDrawer(); $('stackDrawer').classList.add('open'); });
  $('closeDrawerBtn').addEventListener('click', () => $('stackDrawer').classList.remove('open'));
  $('stackDrawer').addEventListener('click', (e) => { if (e.target === $('stackDrawer')) $('stackDrawer').classList.remove('open'); });
  $('drawerBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-stack]');
    if (btn) toggleStack(btn.dataset.removeStack);
  });
  $('drawerPlatformPills').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-plat]');
    if (!pill) return;
    state.stackPlatform = pill.dataset.plat;
    $('drawerPlatformPills').querySelectorAll('.plat-pill').forEach((p) => p.classList.toggle('active', p === pill));
  });

  $('autoInstallStackBtn').addEventListener('click', () => {
    const skills = Array.from(state.stackIds).map((id) => SKILL_MAP.get(id)).filter(Boolean);
    if (!skills.length) return showProNotification({ kicker: 'STACK EMPTY', title: 'Hãy thêm ít nhất 1 Skill vào Bộ Cài!', icon: 'bolt' });
    $('stackDrawer').classList.remove('open');
    openAutoInstallModal(skills);
  });
  $('downloadStackPs1Btn').addEventListener('click', () => {
    const skills = Array.from(state.stackIds).map((id) => SKILL_MAP.get(id)).filter(Boolean);
    if (!skills.length) return showProNotification({ kicker: 'STACK EMPTY', title: 'Bộ cài đang trống!', icon: 'bolt' });
    downloadFile(`apexforge-custom-${skills.length}-skills.ps1`, buildInstallerScript(skills, state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', `Target: ${state.stackPlatform.toUpperCase()}`);
  });
  $('downloadStackShBtn').addEventListener('click', () => {
    const skills = Array.from(state.stackIds).map((id) => SKILL_MAP.get(id)).filter(Boolean);
    if (!skills.length) return showProNotification({ kicker: 'STACK EMPTY', title: 'Bộ cài đang trống!', icon: 'bolt' });
    downloadFile(`apexforge-custom-${skills.length}-skills.sh`, buildInstallerScript(skills, state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', `Target: ${state.stackPlatform.toUpperCase()}`);
  });
  $('downloadStackMdBtn').addEventListener('click', () => {
    const skills = Array.from(state.stackIds).map((id) => SKILL_MAP.get(id)).filter(Boolean);
    if (!skills.length) return showProNotification({ kicker: 'STACK EMPTY', title: 'Bộ cài đang trống!', icon: 'bolt' });
    downloadFile(`apexforge-custom-${skills.length}-skills.md`, skills.map((s) => renderFullSkillMarkdown(s)).join('\n\n===\n\n'), 'text/markdown;charset=utf-8');
  });
  $('clearStackBtn').addEventListener('click', () => {
    state.stackIds.clear();
    safeSaveSet('apexforge_stack_v9', state.stackIds);
    updateCounters();
    renderDrawer();
    if (state.route.type === 'catalog') {
      if (state.view === 'saved') syncViewChrome();
      renderCatalog();
    }
    showProNotification({ kicker: 'STACK CLEARED', title: 'Đã làm sạch Bộ Cài Của Tôi', icon: 'check' });
  });

  $('quickAddPageBtn').addEventListener('click', () => {
    let added = 0;
    state.currentPageItems.forEach(({ type, item }) => {
      if (type === 'skill') { state.stackIds.add(item.id); added++; }
    });
    if (!added) return showProNotification({ kicker: 'NOTICE', title: 'Chuyển sang tab Thư Viện Skills để thêm hàng loạt vào Bộ Cài!', icon: 'bolt' });
    safeSaveSet('apexforge_stack_v9', state.stackIds);
    updateCounters();
    renderCatalog();
    showProNotification({ kicker: 'BATCH ADDED', title: `Đã thêm ${added} skills trên trang này vào Bộ Cài`, meta: `Tổng cộng ${state.stackIds.size} skills`, icon: 'bolt' });
  });

  $('exportCatalogJsonBtn').addEventListener('click', () => {
    const payload = {
      brand: 'APEXFORGE',
      version: 'V9',
      exportedAt: new Date().toISOString(),
      totals: { domains: SUBDOMAINS.length, ecosystems: DOMAINS.length, skills: ALL_SKILLS.length, prompts: ALL_PROMPTS.length, installerKits: INSTALLER_KITS.length },
      domains: SUBDOMAINS.map(({ id, macroId, name }) => ({ id, macroId, name })),
      skills: ALL_SKILLS.map(({ id, slug, domain, subDomainId, tier, title, version, words, hasPromptPack }) => ({ id, slug, domain, subDomainId, tier, title, version, words, hasPromptPack })),
      prompts: ALL_PROMPTS.map(({ id, slug, domain, subDomainId, tier, mode, title, words }) => ({ id, slug, domain, subDomainId, tier, mode, title, words }))
    };
    downloadFile('apexforge-v9-full-index.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8', `Toàn bộ mục lục ${SUBDOMAINS.length.toLocaleString()} Lĩnh Vực • ${ALL_SKILLS.length.toLocaleString()} Skills & ${ALL_PROMPTS.length.toLocaleString()} Prompts`);
  });

  // Professional Footer Interactive Links
  document.querySelectorAll('[data-footer-domain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.domain = btn.dataset.footerDomain;
      state.subDomain = 'all';
      state.page = 1;
      navigateToCatalog('skills', true);
    });
  });
  document.querySelectorAll('[data-footer-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.domain = 'all';
      state.subDomain = 'all';
      state.page = 1;
      navigateToCatalog(btn.dataset.footerView, false);
    });
  });

  $('footerGuideBtn').addEventListener('click', navigateToGuide);
  $('footerDownloadStarterBtn').addEventListener('click', () => {
    const starter = ALL_SKILLS.filter((s) => s.tier === 'APEX').slice(0, 30);
    downloadFile('apexforge-v9-starter-30-apex-skills.ps1', buildInstallerScript(starter, state.stackPlatform === 'gemini' ? 'antigravity' : state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', '30 APEX Skills tinh hoa kèm Get AI & Tạo Website');
  });

  $('langToggleBtn').addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    applyLang();
    showProNotification({ kicker: 'LANGUAGE', title: state.lang === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)', icon: 'check' });
  });

  $('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    showProNotification({ kicker: 'THEME ENGINE', title: state.theme === 'light' ? 'Ivory Gold 3D Mode (Giao Diện Sáng)' : 'Obsidian Gold 3D Mode (Giao Diện Tối)', icon: 'check' });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.route.type !== 'catalog') navigateToCatalog('skills', true);
      setTimeout(() => { $('searchInput').focus(); $('searchInput').select(); }, 80);
    } else if (e.key === 'Escape') {
      if ($('domainAtlasModal').classList.contains('open')) closeDomainAtlas();
      if ($('autoInstallModal').classList.contains('open')) closeAutoInstallModal();
      if ($('stackDrawer').classList.contains('open')) $('stackDrawer').classList.remove('open');
    }
  });

  window.__APEXFORGE__ = {
    getStats: () => ({
      version: 'V10',
      domains: SUBDOMAINS.length,
      ecosystems: DOMAINS.length,
      skills: ALL_SKILLS.length,
      prompts: ALL_PROMPTS.length,
      kits: INSTALLER_KITS.length,
      flagships: FLAGSHIP_SKILLS.length
    })
  };

  /* ==================== 60FPS INTERACTIVE 3D SPATIAL WIREFRAME CANVAS ==================== */
  function initHeroSpatial3D() {
    const canvas = $('heroSpatialCanvas');
    const hero = $('heroSection');
    if (!canvas || !hero) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let rafId = null;

    // Build Golden Ratio Icosahedron vertices & edges for crisp architectural 3D geometry
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
        if (d < 1.12) edges.push([i, j]);
      }
    }

    // Dual orbital rings & 36 floating spatial depth nodes
    const ringPts = [];
    for (let k = 0; k < 44; k++) {
      const a = (k / 44) * Math.PI * 2;
      ringPts.push([Math.cos(a) * 1.48, Math.sin(a) * 0.42, Math.sin(a) * 1.48]);
    }
    const stars = [];
    for (let i = 0; i < 36; i++) {
      const s1 = seededRandom(i * 97 + 13);
      const s2 = seededRandom(i * 193 + 29);
      const s3 = seededRandom(i * 311 + 47);
      stars.push({
        x: (s1 - 0.5) * 4.4,
        y: (s2 - 0.5) * 2.4,
        z: (s3 - 0.5) * 3.0,
        r: 1.4 + s1 * 2.2
      });
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(320, Math.floor(rect.width));
      H = Math.max(320, Math.floor(rect.height));
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }, { passive: true });
    hero.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
    }, { passive: true });

    function rotate3D(p, ax, ay) {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p[0] * cosY - p[2] * sinY;
      const z1 = p[0] * sinY + p[2] * cosY;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = p[1] * cosX - z1 * sinX;
      const z2 = p[1] * sinX + z1 * cosX;
      return [x1, y2, z2];
    }

    function project(p, cx, cy, scale) {
      const fov = 4.2;
      const dz = fov + p[2];
      const f = fov / Math.max(0.8, dz);
      return [cx + p[0] * scale * f, cy + p[1] * scale * f, f, p[2]];
    }

    let t = 0;
    function frame() {
      rafId = requestAnimationFrame(frame);
      if (hero.style.display === 'none' || document.hidden) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > window.innerHeight + 40) return;

      t += 0.0055;
      smoothX += (mouseX - smoothX) * 0.05;
      smoothY += (mouseY - smoothY) * 0.05;

      ctx.clearRect(0, 0, W, H);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const cx = W * 0.54 + smoothX * 26;
      const cy = H * 0.46 + smoothY * 18;
      const scale = Math.min(W, H) * 0.34;
      const ay = t + smoothX * 0.42;
      const ax = 0.34 + Math.sin(t * 0.7) * 0.14 + smoothY * 0.3;

      // 1. Floating 3D depth nodes & soft connecting constellation lines
      const projStars = stars.map((st) => {
        const rp = rotate3D([st.x, st.y, st.z], ax * 0.35, ay * 0.35);
        return { p: project(rp, cx, cy, scale * 0.95), r: st.r };
      });
      for (let i = 0; i < projStars.length; i++) {
        const a = projStars[i];
        const alpha = Math.max(0.08, Math.min(0.45, (a.p[2] - 0.55) * 0.7));
        ctx.fillStyle = isDark ? `rgba(245, 197, 24, ${alpha})` : `rgba(184, 130, 0, ${alpha * 0.95})`;
        ctx.beginPath();
        ctx.arc(a.p[0], a.p[1], a.r * a.p[2], 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Tilted 3D Golden Orbital Ring
      ctx.beginPath();
      for (let k = 0; k <= ringPts.length; k++) {
        const pt = ringPts[k % ringPts.length];
        const rp = rotate3D(pt, ax * 0.8 + 0.35, ay * 1.15);
        const pp = project(rp, cx, cy, scale);
        if (k === 0) ctx.moveTo(pp[0], pp[1]);
        else ctx.lineTo(pp[0], pp[1]);
      }
      ctx.strokeStyle = isDark ? 'rgba(245, 197, 24, 0.24)' : 'rgba(184, 130, 0, 0.22)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // 3. Rotating 3D Architectural Icosahedron Wireframe
      const projVerts = verts.map((v) => project(rotate3D(v, ax, ay), cx, cy, scale));
      edges.forEach(([i, j]) => {
        const a = projVerts[i];
        const b = projVerts[j];
        const depth = ((a[2] + b[2]) * 0.5 - 0.65);
        const alpha = Math.max(0.07, Math.min(0.32, depth * 0.55));
        ctx.strokeStyle = isDark ? `rgba(245, 197, 24, ${alpha})` : `rgba(148, 102, 0, ${alpha})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      });

      projVerts.forEach((v) => {
        const alpha = Math.max(0.16, Math.min(0.55, (v[2] - 0.6) * 0.9));
        ctx.fillStyle = isDark ? `rgba(255, 224, 102, ${alpha})` : `rgba(184, 130, 0, ${alpha})`;
        ctx.beginPath();
        ctx.arc(v[0], v[1], Math.max(1.8, 3.1 * v[2]), 0, Math.PI * 2);
        ctx.fill();
      });
    }
    rafId = requestAnimationFrame(frame);

    // Subtle 3D interactive tilt on Hero Bento metric cards
    const bento = $('heroBentoStage');
    if (bento) {
      bento.querySelectorAll('.metric-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
          card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        }, { passive: true });
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        }, { passive: true });
      });
    }
  }

  /* ==================== INIT ==================== */
  applyTheme();
  updateCounters();
  renderDomainMarquee();
  syncViewChrome();
  applyLang();
  bind3DTiltEffects(document);
  initHeroSpatial3D();
  runPreloader();
  if (window.location.hash) handleHashChange();
})();
