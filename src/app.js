/* =========================================================================
   APEXFORGE V5 — FULL-PAGE ROUTER, AUTO-INSTALL DISPATCHER,
   PRO DOWNLOAD HUD & CINEMATIC ENTRANCE CHOREOGRAPHY
   ========================================================================= */

(function () {
  'use strict';

  const ALL_SKILLS = buildAllSkills();
  const ALL_PROMPTS = buildAllPrompts();
  const INSTALLER_KITS = buildInstallerKits(ALL_SKILLS);
  const SKILL_MAP = new Map(ALL_SKILLS.map((s) => [s.id, s]));
  const PROMPT_MAP = new Map(ALL_PROMPTS.map((p) => [p.id, p]));
  const KIT_MAP = new Map(INSTALLER_KITS.map((k) => [k.id, k]));

  const I18N = {
    vi: {
      brandSub: 'AI Skill & Prompt Foundry',
      tabSkills: 'Thư Viện Skills',
      tabPrompts: 'Siêu Prompts',
      tabInstallers: 'Bộ Cài Skill',
      tabGuide: 'Hướng Dẫn Cài',
      tabSaved: 'Đã Lưu',
      stackBtn: 'Bộ Cài Của Tôi',
      heroBadge: 'APEXFORGE V5.0 • PRODUCTION-VERIFIED AI FOUNDRY',
      heroDesc: 'Mỗi bộ skill là một bản kỹ thuật <strong>SKILL.md thực thi thật</strong> gồm <strong>4 Siêu Lệnh (/command)</strong>, code chạy thật, hằng số chuẩn, bộ Prompt đi kèm và nút <strong>Tự Động Cài cho Antigravity &amp; Gemini</strong> — phủ trọn 24 lĩnh vực từ PowerPoint, Animation, AI Video, Roblox Video/VFX đến Full-Stack, 3D, Bảo Mật và Robotics.',
      ctaSkills: `Khám Phá ${ALL_SKILLS.length.toLocaleString()} Skills`,
      ctaPrompts: `Mở ${ALL_PROMPTS.length.toLocaleString()} Prompts`,
      ctaGuide: 'Hướng Dẫn Cài & Test AI',
      compatLabel: 'Cài tự động & dùng ngay trên:',
      mSkillsLbl: 'Bộ Skill Thực Chiến',
      mSkillsSub: 'Kèm Siêu Lệnh + Code + Prompt',
      mPromptsLbl: 'Siêu Mega-Prompts',
      mPromptsSub: 'Tùy biến tham số trực tiếp',
      mCoreLbl: `24 Lĩnh Vực Toàn Diện • ${INSTALLER_KITS.length} Bộ Cài 1-Click`,
      pillarHeading: 'Chọn Nhanh 4 Hệ Skill Trọng Tâm Siêu Chuyên Sâu',
      showAllDomains: `Xem Tất Cả 24 Lĩnh Vực (${ALL_SKILLS.length.toLocaleString()} Skills)`,
      footerCopy: `${ALL_SKILLS.length.toLocaleString()}+ Executable AI Skills • ${ALL_PROMPTS.length.toLocaleString()}+ Super Mega-Prompts • ${INSTALLER_KITS.length} 1-Click Installers • Auto-Install for Antigravity & Gemini.`
    },
    en: {
      brandSub: 'AI Skill & Prompt Foundry',
      tabSkills: 'Skill Library',
      tabPrompts: 'Super Prompts',
      tabInstallers: 'Installers',
      tabGuide: 'Install Guide',
      tabSaved: 'Saved',
      stackBtn: 'My Stack',
      heroBadge: 'APEXFORGE V5.0 • PRODUCTION-VERIFIED AI FOUNDRY',
      heroDesc: 'Every skill is a <strong>production-executable SKILL.md blueprint</strong> packed with <strong>4 Super-Commands (/cmd)</strong>, real runnable code, golden technical standards, companion prompt packs, and <strong>1-Click Auto-Install for Antigravity &amp; Gemini</strong> across 24 domains.',
      ctaSkills: `Explore ${ALL_SKILLS.length.toLocaleString()} Skills`,
      ctaPrompts: `Browse ${ALL_PROMPTS.length.toLocaleString()} Prompts`,
      ctaGuide: 'Install & AI Verification Guide',
      compatLabel: 'Auto-install & ready for:',
      mSkillsLbl: 'Executable AI Skills',
      mSkillsSub: 'Super-Commands + Code + Prompts',
      mPromptsLbl: 'Super Mega-Prompts',
      mPromptsSub: 'Live variable customizer',
      mCoreLbl: `24 Complete Domains • ${INSTALLER_KITS.length} 1-Click Installer Kits`,
      pillarHeading: 'Jump Into Our 4 Flagship Mastery Pillars',
      showAllDomains: `View All 24 Domains (${ALL_SKILLS.length.toLocaleString()} Skills)`,
      footerCopy: `${ALL_SKILLS.length.toLocaleString()}+ Executable AI Skills • ${ALL_PROMPTS.length.toLocaleString()}+ Super Mega-Prompts • ${INSTALLER_KITS.length} 1-Click Installers • Auto-Install for Antigravity & Gemini.`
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
    view: 'skills', // skills | prompts | installers | guide | saved
    route: { type: 'catalog', id: null, tab: 'formatted' }, // catalog | skill | prompt | kit | guide
    domain: 'all',
    tier: 'all',
    compat: 'all',
    sort: 'featured',
    query: '',
    page: 1,
    perPage: 24,
    lang: 'vi',
    theme: 'dark',
    stackPlatform: 'antigravity',
    savedIds: safeLoadSet('apexforge_saved_v5', ['SKL-0001', 'SKL-0003', 'SKL-0005', 'PRM-0001']),
    stackIds: safeLoadSet('apexforge_stack_v5', ['SKL-0001', 'SKL-0002', 'SKL-0003', 'SKL-0004', 'SKL-0005', 'SKL-0006']),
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
  function showProNotification({ kicker = 'APEXFORGE SYSTEM', title, meta = '', icon = 'check', showGuideBtn = false }) {
    const stack = $('notifStack');
    const card = document.createElement('div');
    card.className = 'pro-notif';
    const svg = icon === 'download'
      ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
      : icon === 'bolt'
        ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
        : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><polyline points="20 6 9 17 4 12"/></svg>';

    card.innerHTML = `
      <div class="pro-notif-head">
        <div class="pro-notif-icon">${svg}</div>
        <div style="min-width:0; flex:1;">
          <div class="pro-notif-kicker">${escapeHtml(kicker)}</div>
          <div class="pro-notif-title">${escapeHtml(title)}</div>
          ${meta ? `<div class="pro-notif-meta">${escapeHtml(meta)}</div>` : ''}
        </div>
        <button class="pro-notif-close" aria-label="Close">×</button>
      </div>
      ${showGuideBtn ? `
        <div class="pro-notif-actions">
          <button class="pro-notif-link" data-notif-guide>Mở Hướng Dẫn Cài →</button>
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

  /* ==================== CINEMATIC ENTRANCE & ANIMATIONS ==================== */
  function runCountUps() {
    document.querySelectorAll('.count-up').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const duration = 950;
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
      pct = Math.min(100, pct + 18);
      fill.style.width = pct + '%';
      meta.textContent = `INITIALIZING ${ALL_SKILLS.length.toLocaleString()} SKILLS • ${ALL_PROMPTS.length.toLocaleString()} PROMPTS • ${pct}%`;
      if (pct < 100) {
        setTimeout(step, 75);
      } else {
        setTimeout(() => {
          pre.classList.add('done');
          document.body.classList.add('page-ready');
          runCountUps();
        }, 160);
      }
    };
    step();
    pre.addEventListener('click', () => {
      pre.classList.add('done');
      document.body.classList.add('page-ready');
      runCountUps();
    });
  }

  // Hero mouse spotlight + navbar subtle shadow on scroll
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
    }, { threshold: 0.06 });
    document.querySelectorAll('.scroll-reveal').forEach((n, idx) => {
      n.style.transitionDelay = `${Math.min(idx % 6, 5) * 45}ms`;
      revealObserver.observe(n);
    });
  }

  /* ==================== COUNTERS, I18N, THEME ==================== */
  function updateCounters() {
    $('navSkillCount').textContent = ALL_SKILLS.length.toLocaleString();
    $('navPromptCount').textContent = ALL_PROMPTS.length.toLocaleString();
    $('navKitCount').textContent = INSTALLER_KITS.length.toLocaleString();
    $('navSavedCount').textContent = state.savedIds.size;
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
      ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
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
    renderPillars();
    renderCategoryRail();
    renderCatalog();
    if (scrollToControls) {
      $('catalogControls').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

  /* ==================== RENDER PILLARS & CATEGORY MAP ==================== */
  function renderPillars() {
    const pillars = DOMAINS.filter((d) => d.pillar);
    $('pillarsGrid').innerHTML = pillars.map((p) => {
      const isActive = state.domain === p.id;
      const title = state.lang === 'vi' ? p.nameVi : p.nameEn;
      const desc = state.lang === 'vi' ? p.pillarDescVi : p.pillarDescEn;
      return `
        <button class="pillar-card scroll-reveal ${isActive ? 'active' : ''}" data-pillar="${p.id}">
          <div class="pillar-top">
            <div class="pillar-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${p.iconSvg}</svg>
            </div>
            <span class="pillar-stat">${p.skillCount} Skills • ${p.promptCount} Prompts</span>
          </div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(desc)}</p>
        </button>
      `;
    }).join('');
    observeScrollReveals();
  }

  function renderCategoryRail() {
    const isPrompt = state.view === 'prompts';
    const isKit = state.view === 'installers';
    const totalCount = isPrompt ? ALL_PROMPTS.length : isKit ? INSTALLER_KITS.length : ALL_SKILLS.length;

    let html = `
      <button class="cat-chip ${state.domain === 'all' ? 'active' : ''}" data-cat="all">
        <span>${state.lang === 'vi' ? 'Tất Cả 24 Lĩnh Vực' : 'All 24 Domains'}</span>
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
        <button class="cat-chip ${state.domain === d.id ? 'active' : ''}" data-cat="${d.id}">
          <span>${escapeHtml(state.lang === 'vi' ? d.nameVi : d.nameEn)}</span>
          <span class="cat-cnt">${cnt}</span>
        </button>
      `;
    });

    $('categoryRail').innerHTML = html;
  }

  /* ==================== FILTERING & CATALOG RENDER ==================== */
  function getFilteredItems() {
    let source = [];
    if (state.view === 'skills') source = ALL_SKILLS.map((item) => ({ type: 'skill', item }));
    else if (state.view === 'prompts') source = ALL_PROMPTS.map((item) => ({ type: 'prompt', item }));
    else if (state.view === 'installers') source = INSTALLER_KITS.map((item) => ({ type: 'kit', item }));
    else if (state.view === 'saved') {
      state.savedIds.forEach((id) => {
        if (SKILL_MAP.has(id)) source.push({ type: 'skill', item: SKILL_MAP.get(id) });
        else if (PROMPT_MAP.has(id)) source.push({ type: 'prompt', item: PROMPT_MAP.get(id) });
      });
    }

    const q = state.query.trim().toLowerCase();
    const filtered = source.filter(({ type, item }) => {
      if (state.domain !== 'all') {
        if (type === 'kit') {
          if (item.domain !== state.domain && item.domain !== 'all') return false;
        } else if (item.domain !== state.domain) {
          return false;
        }
      }
      if (state.tier !== 'all' && item.tier !== state.tier) return false;
      if (state.compat !== 'all' && item.compat && !item.compat.includes(state.compat)) return false;

      if (q) {
        const cmdText = (item.commands || []).map((c) => c.cmd).join(' ');
        const hay = [
          item.id, item.title, item.summary || item.desc || '',
          item.domainNameVi || '', item.domainNameEn || '',
          item.toolchain || '', cmdText, (item.tags || []).join(' ')
        ].join(' ').toLowerCase();
        const terms = q.split(/\s+/).filter(Boolean);
        for (const t of terms) {
          if (!hay.includes(t)) return false;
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
      : state.view === 'prompts' ? 'Super Mega-Prompts'
      : state.view === 'installers' ? 'Bộ Cài Skill 1-Click'
      : 'Mục Đã Lưu';

    $('resultsSummary').innerHTML = state.lang === 'vi'
      ? `Hiển thị <strong>${slice.length}</strong> / <strong>${total.toLocaleString()}</strong> ${viewLabel} (Trang <strong>${state.page}/${totalPages}</strong>)`
      : `Showing <strong>${slice.length}</strong> of <strong>${total.toLocaleString()}</strong> ${viewLabel} (Page <strong>${state.page}/${totalPages}</strong>)`;

    const container = $('catalogContainer');
    if (slice.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Không tìm thấy kết quả phù hợp</h3>
          <p>Thử từ khóa khác (VD: "PowerPoint", "Roblox", "/cutscene", "VFX", "Veo", "Excel") hoặc đặt lại bộ lọc.</p>
          <button class="btn-primary" id="emptyResetBtn">Đặt Lại Toàn Bộ Bộ Lọc</button>
        </div>
      `;
      $('paginationBar').innerHTML = '';
      const rb = $('emptyResetBtn');
      if (rb) rb.addEventListener('click', resetAllFilters);
      return;
    }

    if (state.view === 'installers') {
      container.innerHTML = `<div class="kits-grid">${slice.map(({ item }) => renderKitCard(item)).join('')}</div>`;
    } else {
      container.innerHTML = `<div class="cards-grid">${slice.map((entry) => renderItemCard(entry)).join('')}</div>`;
    }
    renderPagination(totalPages);
    observeScrollReveals();
  }

  function renderItemCard({ type, item }) {
    const isSaved = state.savedIds.has(item.id);
    const inStack = type === 'skill' && state.stackIds.has(item.id);
    const domLabel = state.lang === 'vi' ? item.domainNameVi : item.domainNameEn;
    const cmds = (item.commands || []).slice(0, 3);

    return `
      <article class="item-card scroll-reveal ${item.isFlagship ? 'flagship' : ''}">
        <div class="card-top-row">
          <div class="card-badges">
            <span class="id-badge">${item.id}</span>
            <span class="tier-badge tier-${item.tier}">${item.isFlagship ? '★ ' : ''}${item.tier}</span>
            ${type === 'skill' && item.hasPromptPack ? `<span class="prompt-pack-pill">+3 Prompts</span>` : ''}
          </div>
          <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-action="save" data-id="${item.id}" title="Lưu">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>

        <div style="font-size:0.72rem; font-family:var(--font-mono); color:var(--gold); font-weight:700;">${escapeHtml(domLabel)}</div>
        <h3 class="card-title" data-action="open-page" data-type="${type}" data-id="${item.id}">${escapeHtml(item.title)}</h3>
        <p class="card-summary">${escapeHtml(item.summary)}</p>

        ${cmds.length ? `
          <div class="cmd-strip">
            ${cmds.map((c) => `<span class="cmd-pill">${escapeHtml(c.cmd)}</span>`).join('')}
          </div>
        ` : ''}

        <div class="card-meta-line">
          <span>~${item.words.toLocaleString()} words • ${item.version}</span>
          <span>★ ${item.rating} • ${formatCompact(item.installs)} uses</span>
        </div>

        <div class="card-actions">
          <button class="btn-inspect" data-action="open-page" data-type="${type}" data-id="${item.id}">
            <span>${type === 'skill' ? 'Mở Trang Full Skill →' : 'Mở Trang Prompt →'}</span>
          </button>
          ${type === 'skill' ? `
            <button class="btn-card-sub" data-action="auto-install" data-id="${item.id}" title="Tự Động Cài cho Antigravity / Gemini" style="color:var(--gold); border-color:var(--gold-border);">⚡ Cài AI</button>
            <button class="btn-card-sub ${inStack ? 'in-stack' : ''}" data-action="stack" data-id="${item.id}" title="Thêm vào bộ cài">${inStack ? '✓' : '+'}</button>
          ` : `
            <button class="btn-card-sub" data-action="copy" data-type="prompt" data-id="${item.id}" title="Copy Prompt">Copy</button>
            <button class="btn-card-sub" data-action="download" data-type="prompt" data-id="${item.id}" title="Tải .md">↓</button>
          `}
        </div>
      </article>
    `;
  }

  function renderKitCard(kit) {
    const cliCmd = `powershell -ExecutionPolicy Bypass -File ./apexforge-${kit.id.toLowerCase()}.ps1`;
    return `
      <article class="kit-card scroll-reveal">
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
          <button class="btn-sm-gold" data-action="kit-auto" data-id="${kit.id}">⚡ Tự Động Cài AI</button>
          <button class="btn-sm-outline" data-action="kit-ps1" data-id="${kit.id}">↓ Windows (.ps1)</button>
          <button class="btn-sm-outline" data-action="kit-sh" data-id="${kit.id}">↓ Mac/Linux (.sh)</button>
          <button class="btn-sm-outline" data-action="open-page" data-type="kit" data-id="${kit.id}">Mở Trang Bộ Cài →</button>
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

    let html = `<button class="page-btn" data-page="${cur - 1}" ${cur === 1 ? 'disabled' : ''}>← Trước</button>`;
    let prev = 0;
    valid.forEach((p) => {
      if (prev && p - prev > 1) html += `<span style="color:var(--text-muted); padding:0 4px;">…</span>`;
      html += `<button class="page-btn ${p === cur ? 'active' : ''}" data-page="${p}">${p}</button>`;
      prev = p;
    });
    html += `<button class="page-btn" data-page="${cur + 1}" ${cur === totalPages ? 'disabled' : ''}>Sau →</button>`;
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
              <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:10px;">Sau khi cài skill này vào Antigravity / Gemini / Claude / Cursor, bạn chỉ cần gõ bất kỳ lệnh nào bên dưới để AI chạy trọn pipeline chuyên sâu:</p>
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
              <h4>2. Hằng Số Kỹ Thuật Vàng — Bắt Buộc AI Tuân Thủ (${escapeHtml(dom.nameEn)})</h4>
              <ul>${dom.constants.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
            </div>

            <div class="rich-block">
              <h4>3. Mã Nguồn / Cấu Hình Thực Chiến Chạy Thật (${dom.codeLang.toUpperCase()}) <button class="mini-btn" id="copyCodeSnippetBtn">Copy Code</button></h4>
              <pre id="codeSnippetPre">${escapeHtml(snippetFn(sk))}</pre>
            </div>

            <div class="rich-block">
              <h4>4. Hàng Rào Chống Lỗi &amp; Anti-Patterns (Cấm Vi Phạm)</h4>
              <ul>${dom.antiPatterns.map((a) => `<li><strong>[CẤM]</strong> ${escapeHtml(a)}</li>`).join('')}</ul>
            </div>

            <div class="rich-block">
              <h4>5. Checklist Kiểm Định Tự Động Trước Khi Bàn Giao</h4>
              <ul>
                <li><strong>Zero-Placeholder:</strong> 100% logic, code, thông số chạy thật — không cắt bớt bằng <code>// TODO</code>.</li>
                <li><strong>YAML Frontmatter chuẩn:</strong> Khai báo rõ <code>name</code>, <code>description</code>, <code>commands</code> để Antigravity &amp; Claude tự động nhận diện.</li>
                <li><strong>Self-Verification:</strong> AI tự kiểm chứng cú pháp, hiển thị tiếng Việt và tỷ lệ khung hình trước khi kết thúc.</li>
              </ul>
            </div>
          </div>
        `;
      } else if (tab === 'raw') {
        mainTabHtml = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <span style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-muted);">~/.gemini/config/skills/${escapeHtml(sk.slug)}/SKILL.md • ${fullMd.length.toLocaleString()} ký tự</span>
            <button class="btn-sm-gold" id="copyRawMdBtn">Copy Toàn Bộ SKILL.md</button>
          </div>
          <pre class="spec-viewer">${escapeHtml(fullMd)}</pre>
        `;
      } else if (tab === 'prompts') {
        mainTabHtml = compPrompts.length ? `
          <div class="rich-doc">
            ${compPrompts.map((p, idx) => `
              <div class="rich-block">
                <h4><span>${escapeHtml(p.badge)} — ${escapeHtml(p.title)}</span> <button class="mini-btn" data-copy-comp="${idx}">Copy Prompt</button></h4>
                <pre>${escapeHtml(p.body)}</pre>
              </div>
            `).join('')}
          </div>
        ` : `<p style="color:var(--text-secondary);">Skill cấp ${sk.tier} này tập trung thuần kỹ thuật SKILL.md. Bạn có thể xem thêm 2,010+ Siêu Prompts ở tab Siêu Prompts!</p>`;
      } else {
        const verifyPrompt = `Kiểm tra ngay xem bạn đã cài thành công skill "${sk.slug}" (${sk.id}) chưa:\n1. Liệt kê đúng 4 Siêu Lệnh (/command) trong skill này.\n2. Nêu 2 Hằng Số Kỹ Thuật Vàng và 2 Anti-Patterns bị cấm.\n3. Chạy thử siêu lệnh ${cmds[0].cmd} cho một ví dụ ngắn chạy thật 100%.`;
        mainTabHtml = `
          <div class="rich-doc">
            <div class="rich-block">
              <h4>Prompt Test Kiểm Chứng AI Đã Học Skill Thật Chưa <button class="mini-btn" id="copyVerifyPromptBtn">Copy Test Prompt</button></h4>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:8px;">Dán câu lệnh này sau khi cài vào Antigravity / Gemini / Claude — nếu AI trả lời khớp 100% 4 siêu lệnh và thông số vàng, nghĩa là skill đang chạy thật!</p>
              <pre>${escapeHtml(verifyPrompt)}</pre>
            </div>
            <div class="rich-block">
              <h4>Lệnh Cài Nhanh Windows PowerShell (.ps1)</h4>
              <pre>${escapeHtml(buildInstallerScript([sk], state.stackPlatform, 'ps1'))}</pre>
            </div>
          </div>
        `;
      }

      shell.innerHTML = `
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="backToCatalogLink">← Quay lại Thư Viện (${ALL_SKILLS.length.toLocaleString()} Skills)</span>
              <span>/</span>
              <span class="breadcrumb-link" data-jump-domain="${dom.id}">${escapeHtml(dom.nameVi)}</span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">${sk.id}</span>
            </div>
            <button class="mini-btn" id="backBtnTop">← Trở Về Danh Sách</button>
          </div>

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="id-badge">${sk.id}</span>
              <span class="tier-badge tier-${sk.tier}">${sk.isFlagship ? '★ FLAGSHIP ' : ''}${sk.tier}</span>
              <span class="id-badge" style="color:var(--gold);">${escapeHtml(dom.nameVi)}</span>
              ${sk.hasPromptPack ? `<span class="prompt-pack-pill">Kèm Bộ 3 Siêu Prompt</span>` : ''}
              <span class="id-badge">${sk.version} • ~${sk.words.toLocaleString()} từ</span>
            </div>
            <h1 class="detail-title">${escapeHtml(sk.title)}</h1>
            <p class="detail-summary">${escapeHtml(sk.summary)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--text-muted);">TOOLCHAIN:</span>
              <span class="compat-pill">${escapeHtml(sk.toolchain)}</span>
              <span class="compat-pill">★ ${sk.rating} (${formatCompact(sk.installs)} lượt cài)</span>
            </div>
          </div>

          <div class="detail-layout">
            <div class="detail-main-card">
              <div class="detail-tabs-bar">
                <button class="detail-tab-btn ${tab === 'formatted' ? 'active' : ''}" data-dtab="formatted">Bản Kỹ Thuật &amp; Siêu Lệnh</button>
                <button class="detail-tab-btn ${tab === 'raw' ? 'active' : ''}" data-dtab="raw">Full SKILL.md (Raw)</button>
                ${sk.hasPromptPack ? `<button class="detail-tab-btn ${tab === 'prompts' ? 'active' : ''}" data-dtab="prompts">Bộ 3 Prompt Đi Kèm</button>` : ''}
                <button class="detail-tab-btn ${tab === 'install' ? 'active' : ''}" data-dtab="install">Cài Đặt &amp; Prompt Test AI</button>
              </div>
              <div class="detail-content-pad">${mainTabHtml}</div>
            </div>

            <aside class="detail-sidebar">
              <div class="sidebar-panel gold-outline">
                <h4>⚡ Tự Động Cài Cho AI</h4>
                <p style="font-size:0.81rem; color:var(--text-secondary);">Gửi trọn bộ <code>SKILL.md</code> kèm lệnh tự ghi tệp trực tiếp cho <strong>Antigravity</strong> hoặc kích hoạt ngay trên <strong>Google Gemini</strong>.</p>
                <button class="btn-primary btn-full" id="sideAutoInstallBtn" style="height:44px; font-size:0.84rem;">⚡ Tự Động Cài Antigravity / Gemini</button>
                <button class="btn-contrast btn-full" id="sideCopyMdBtn" style="height:42px; font-size:0.83rem;">Copy Full SKILL.md</button>
              </div>

              <div class="sidebar-panel">
                <h4>↓ Tải Bộ Cài Đặt Tệp</h4>
                <button class="btn-sm-gold btn-full" id="sideDlMd">↓ Tải File SKILL.md</button>
                <button class="btn-sm-outline btn-full" id="sideDlPs1">↓ Tải Installer Windows (.ps1)</button>
                <button class="btn-sm-outline btn-full" id="sideDlSh">↓ Tải Installer Mac/Linux (.sh)</button>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:4px;">
                  <button class="btn-sm-outline" id="sideStackBtn" style="justify-content:center;">${inStack ? '✓ Đã Vào Bộ Cài' : '+ Bộ Cài'}</button>
                  <button class="btn-sm-outline" id="sideSaveBtn" style="justify-content:center;">${isSaved ? '★ Đã Lưu' : '☆ Lưu Lại'}</button>
                </div>
              </div>

              <div class="sidebar-panel">
                <h4>Chưa Biết Cách Cài?</h4>
                <p style="font-size:0.8rem; color:var(--text-muted);">Xem hướng dẫn từng bước và mẫu prompt ra lệnh cho Antigravity, Gemini, Claude, Cursor tự cài đặt.</p>
                <button class="mini-btn btn-full" id="sideOpenGuideBtn" style="justify-content:center; padding:10px;">Mở Trang Hướng Dẫn Cài →</button>
              </div>
            </aside>
          </div>

          <div style="margin-top:40px;">
            <div class="section-kicker">RELATED SKILLS IN ${escapeHtml(dom.nameEn.toUpperCase())}</div>
            <h3 class="section-title" style="margin-bottom:16px;">Các Skill Chuyên Sâu Liên Quan</h3>
            <div class="cards-grid">${related.map((r) => renderItemCard({ type: 'skill', item: r })).join('')}</div>
          </div>
        </div>
      `;

      // Bind skill detail events
      $('backToCatalogLink').onclick = () => navigateToCatalog('skills');
      $('backBtnTop').onclick = () => navigateToCatalog('skills');
      shell.querySelector('[data-jump-domain]').onclick = () => {
        state.domain = dom.id;
        navigateToCatalog('skills', true);
      };
      shell.querySelectorAll('[data-dtab]').forEach((b) => {
        b.onclick = () => { state.route.tab = b.dataset.dtab; renderDedicatedPage(); };
      });
      $('sideAutoInstallBtn').onclick = () => openAutoInstallModal([sk]);
      $('sideCopyMdBtn').onclick = () => copyText(fullMd, `Đã copy full SKILL.md (${sk.id})`, `Đường dẫn cài: ~/.gemini/config/skills/${sk.slug}/SKILL.md`);
      $('sideDlMd').onclick = () => downloadFile(`${sk.slug}-SKILL.md`, fullMd, 'text/markdown;charset=utf-8', `Lưu vào ~/.gemini/config/skills/${sk.slug}/SKILL.md`);
      $('sideDlPs1').onclick = () => downloadFile(`install-${sk.slug}.ps1`, buildInstallerScript([sk], state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', 'Chạy bằng PowerShell để tự cài');
      $('sideDlSh').onclick = () => downloadFile(`install-${sk.slug}.sh`, buildInstallerScript([sk], state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', 'Chạy bash trên macOS/Linux');
      $('sideStackBtn').onclick = () => { toggleStack(sk.id); renderDedicatedPage(); };
      $('sideSaveBtn').onclick = () => { toggleSave(sk.id); renderDedicatedPage(); };
      $('sideOpenGuideBtn').onclick = navigateToGuide;

      const copyCodeBtn = $('copyCodeSnippetBtn');
      if (copyCodeBtn) copyCodeBtn.onclick = () => copyText($('codeSnippetPre').textContent, 'Đã copy đoạn mã tham chiếu!');
      const copyRawBtn = $('copyRawMdBtn');
      if (copyRawBtn) copyRawBtn.onclick = () => copyText(fullMd, `Đã copy full SKILL.md (${sk.id})`);
      const copyVerifyBtn = $('copyVerifyPromptBtn');
      if (copyVerifyBtn) copyVerifyBtn.onclick = () => copyText(shell.querySelector('.rich-block pre').textContent, 'Đã copy Prompt Test Kiểm Chứng AI!');
      shell.querySelectorAll('[data-copy-comp]').forEach((b) => {
        b.onclick = () => copyText(compPrompts[Number(b.dataset.copyComp)].body, 'Đã copy Prompt đi kèm!');
      });
      observeScrollReveals();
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
              <span class="breadcrumb-link" id="backPromptLink">← Quay lại ${ALL_PROMPTS.length.toLocaleString()} Siêu Prompts</span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">${pr.id}</span>
            </div>
            <button class="mini-btn" id="backPromptBtn">← Trở Về Danh Sách</button>
          </div>

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="id-badge">${pr.id}</span>
              <span class="tier-badge tier-${pr.tier}">${pr.tier} MEGA-PROMPT</span>
              <span class="id-badge" style="color:var(--gold);">${escapeHtml(pr.domainNameVi)}</span>
              <span class="id-badge">Mode: ${escapeHtml(pr.mode)}</span>
            </div>
            <h1 class="detail-title">${escapeHtml(pr.title)}</h1>
            <p class="detail-summary">${escapeHtml(pr.summary)}</p>
          </div>

          <div class="detail-layout">
            <div class="detail-main-card">
              <div class="detail-content-pad">
                <div class="var-box">
                  <div class="var-box-title">⚡ Tùy Biến Tham Số Trực Tiếp (Live Variable Injector)</div>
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
                <h4>⚡ Gửi Nhanh Sang AI</h4>
                <button class="btn-primary btn-full" id="prCopyBtn" style="height:44px;">Copy Mega-Prompt Đã Tùy Biến</button>
                <button class="btn-contrast btn-full" id="prSendGeminiBtn" style="height:42px;">⚡ Copy &amp; Mở Google Gemini</button>
                <button class="btn-sm-outline btn-full" id="prDownloadBtn">↓ Tải Prompt (.md)</button>
              </div>
            </aside>
          </div>

          <div style="margin-top:40px;">
            <h3 class="section-title" style="margin-bottom:16px;">Siêu Prompts Liên Quan</h3>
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
      $('prCopyBtn').onclick = () => copyText(renderFullPrompt(pr, state.promptVars), `Đã copy Mega-Prompt ${pr.id}!`);
      $('prSendGeminiBtn').onclick = async () => {
        await copyText(renderFullPrompt(pr, state.promptVars), `Đã copy ${pr.id} & mở Google Gemini!`, 'Dán (Ctrl+V) và nhấn Enter trong cửa sổ Gemini');
        window.open('https://gemini.google.com/app', '_blank', 'noopener');
      };
      $('prDownloadBtn').onclick = () => downloadFile(`${pr.slug}.md`, renderFullPrompt(pr, state.promptVars), 'text/markdown;charset=utf-8');
      observeScrollReveals();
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
              <span class="breadcrumb-link" id="backKitLink">← Quay lại ${INSTALLER_KITS.length} Bộ Cài Skill</span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">${kit.id}</span>
            </div>
            <button class="mini-btn" id="backKitBtn">← Trở Về</button>
          </div>
          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="id-badge">${kit.id}</span>
              <span class="tier-badge tier-${kit.tier}">${kit.tier} BUNDLE</span>
              <span class="id-badge" style="color:var(--gold);">${skills.length} Skills Thực Chiến</span>
            </div>
            <h1 class="detail-title">${escapeHtml(kit.title)}</h1>
            <p class="detail-summary">${escapeHtml(kit.desc)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button class="btn-primary" id="kitPageAutoBtn">⚡ Tự Động Cài Cho Antigravity / Gemini</button>
              <button class="btn-contrast" id="kitPagePs1Btn">↓ Tải Bộ Cài Windows (.ps1)</button>
              <button class="btn-outline" id="kitPageShBtn">↓ Tải Mac/Linux (.sh)</button>
              <button class="btn-outline" id="kitPageMdBtn">↓ Xuất Gộp .md</button>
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
      return;
    }

    if (type === 'guide') {
      const antigravityCmdPrompt = `Hãy tự động cài bộ skill sau vào hệ thống Antigravity của tôi:
1. Tạo thư mục: C:\\Users\\$env:USERNAME\\.gemini\\config\\skills\\<ten-skill>
2. Ghi toàn bộ nội dung SKILL.md bên dưới vào tệp SKILL.md (mã hóa UTF-8).
3. Đọc lại phần YAML frontmatter để xác nhận hợp lệ và liệt kê 4 Siêu Lệnh (/command) sẵn sàng sử dụng!

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const geminiGemPrompt = `Bạn là trợ lý chuyên gia được trang bị bộ kỹ năng chuẩn APEXFORGE.
Mỗi khi tôi gõ các Siêu Lệnh (/command) hoặc yêu cầu đúng chủ đề trong SKILL.md dưới đây, bạn BẮT BUỘC tuân theo đúng Quy Trình 6 Pha, Hằng Số Kỹ Thuật Vàng và KHÔNG ĐƯỢC vi phạm bất kỳ Anti-Pattern nào.
Xác nhận đã nạp skill bằng cách liệt kê các Siêu Lệnh bạn vừa học được:

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const claudeCursorPrompt = `Hãy lưu bộ kỹ năng sau vào đúng chuẩn dự án:
- Nếu bạn là Claude Code: ghi vào ~/.claude/skills/<slug>/SKILL.md
- Nếu bạn là Cursor IDE: ghi vào .cursor/rules/<slug>.mdc
Sau khi ghi xong, xác nhận đường dẫn tệp và chạy thử 1 ví dụ kiểm chứng.

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const proofPrompt = `TEST KIỂM CHỨNG SKILL ĐANG CHẠY THẬT (CHỐNG BA LOA):
1. Hãy đọc lại đúng tệp SKILL.md của skill tôi vừa cài và báo tên chính xác (name + version).
2. Trích dẫn nguyên văn 4 Siêu Lệnh (/command) và 3 Hằng Số Kỹ Thuật Vàng từ tệp đó.
3. Thực thi ngay siêu lệnh đầu tiên trên một bài toán thật, xuất code/sản phẩm hoàn chỉnh 100% không placeholder để tôi kiểm chứng.`;

      shell.innerHTML = `
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="guideBackLink">← Quay lại Trang Chủ APEXFORGE</span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">HƯỚNG DẪN CÀI ĐẶT &amp; KIỂM CHỨNG AI</span>
            </div>
            <button class="mini-btn" id="guideBackBtn">← Quay Lại Thư Viện</button>
          </div>

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="tier-badge tier-APEX">OFFICIAL SETUP MANUAL</span>
              <span class="id-badge" style="color:var(--gold);">Antigravity • Gemini • Claude • Cursor • ChatGPT</span>
            </div>
            <h1 class="detail-title">Hướng Dẫn Cài Skill Tự Động &amp; Viết Prompt Cho Từng AI</h1>
            <p class="detail-summary">Không cần lo lắng skill có dùng được thật hay không — làm đúng 3 bước dưới đây, AI sẽ nạp vĩnh viễn tệp <code>SKILL.md</code> vào hệ thống, tự kích hoạt khi bạn ra lệnh và bạn có thể chạy ngay <strong>Prompt Test Kiểm Chứng</strong> để xác thực 100%.</p>
          </div>

          <div class="guide-grid">
            <div class="guide-card featured-guide">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">01</span>
                <span class="tier-badge tier-APEX">ANTIGRAVITY (KHUYÊN DÙNG)</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Tự Động Vào Antigravity (2 Cách Siêu Nhanh)</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Cách A — Nút "⚡ Tự Động Cài AI":</strong> Bấm nút vàng <strong>⚡ Tự Động Cài</strong> trên bất kỳ Skill nào → Copy lệnh tự động → Dán vào khung chat Antigravity. Antigravity sẽ tự tạo thư mục <code>C:\\Users\\&lt;Tên&gt;\\.gemini\\config\\skills\\&lt;slug&gt;\\SKILL.md</code> cho bạn!</p>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Cách B — Chạy file <code>.ps1</code> 1-Click trên Windows:</strong> Tải file <code>.ps1</code> về rồi mở PowerShell chạy đúng 1 dòng:</p>
              <pre class="spec-viewer" style="padding:12px 14px;">powershell -ExecutionPolicy Bypass -File .\\install-skill.ps1</pre>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt mẫu ra lệnh cho Antigravity tự cài:</strong>
                <button class="mini-btn" id="copyGuideAgy">Copy Prompt</button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(antigravityCmdPrompt)}</pre>
            </div>

            <div class="guide-card featured-guide">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">02</span>
                <span class="tier-badge tier-MASTER">GOOGLE GEMINI / GEMS</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Vào Google Gemini (Web App &amp; Gemini Gems)</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Cách chuẩn nhất (Dùng vĩnh viễn):</strong> Mở <a href="https://gemini.google.com/gems/create" target="_blank" rel="noopener" style="color:var(--gold); text-decoration:underline;">Gemini Gem Manager</a> → Tạo Gem mới → Dán toàn bộ nội dung <code>SKILL.md</code> vào ô <strong>Instructions (Hướng dẫn)</strong> → Lưu lại. Từ đó mọi cuộc chat trong Gem đó đều có sẵn skill!</p>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Cách nhanh 1 giây:</strong> Bấm nút <strong>⚡ Tự Động Cài → Tab Google Gemini</strong>, web sẽ tự copy sẵn lệnh kích hoạt và mở Gemini để bạn chỉ cần nhấn <code>Ctrl+V → Enter</code>.</p>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt mẫu nạp Skill vào Gemini:</strong>
                <button class="mini-btn" id="copyGuideGemini">Copy Prompt</button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(geminiGemPrompt)}</pre>
            </div>

            <div class="guide-card">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">03</span>
                <span class="tier-badge tier-ELITE">CLAUDE CODE &amp; CURSOR IDE</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.18rem;">Cài Cho Claude Code, Cursor IDE &amp; ChatGPT</h3>
              <ul style="padding-left:18px; font-size:0.86rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:6px;">
                <li><strong>Claude Code:</strong> Đặt vào <code>~/.claude/skills/&lt;slug&gt;/SKILL.md</code> (hoặc chọn target <em>Claude Code</em> trong Bộ Cài Của Tôi để xuất <code>.ps1</code> / <code>.sh</code> đúng đường dẫn).</li>
                <li><strong>Cursor IDE:</strong> Đặt vào <code>.cursor/rules/&lt;slug&gt;.mdc</code> trong thư mục dự án của bạn.</li>
                <li><strong>ChatGPT (Projects / Custom GPT):</strong> Tải file <code>SKILL.md</code> rồi upload vào mục <em>Project Files / Knowledge</em> và dán Prompt kích hoạt vào <em>Custom Instructions</em>.</li>
              </ul>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt ra lệnh Claude / Cursor tự ghi file:</strong>
                <button class="mini-btn" id="copyGuideClaude">Copy Prompt</button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(claudeCursorPrompt)}</pre>
            </div>

            <div class="guide-card">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">04</span>
                <span class="tier-badge tier-APEX">XÁC THỰC 100% CHẠY THẬT</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.18rem;">Cách Test Chứng Minh AI Đã Học Skill Thật</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);">Sau khi cài xong, đừng chỉ hỏi "bạn biết skill chưa?". Hãy dán chính xác <strong>Prompt Kiểm Chứng</strong> bên dưới — AI phải trích đúng tên, phiên bản, 4 Siêu Lệnh và chạy ra code thật thì mới đạt chuẩn:</p>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt Kiểm Chứng Skill (Verification Test):</strong>
                <button class="mini-btn" id="copyGuideProof">Copy Test Prompt</button>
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
      ? `⚡ Tự Động Cài: ${single.title}`
      : `⚡ Tự Động Cài Gói ${count} Skills Cho AI`;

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
          ? 'Bấm nút vàng bên dưới: hệ thống sẽ <strong>tự động copy trọn gói lệnh nạp Skill</strong> và <strong>mở thẳng Google Gemini</strong> — bạn chỉ cần bấm <code>Ctrl + V → Enter</code> để Gemini học và kích hoạt ngay!'
          : 'Bấm nút vàng bên dưới để copy <strong>Siêu Lệnh Tự Động Cài</strong> rồi dán vào khung chat <strong>' + autoInstallTarget.toUpperCase() + '</strong> — AI sẽ tự tạo thư mục và ghi file <code>SKILL.md</code> chuẩn xác 100%, hoặc bấm tải file <code>.ps1</code> chạy 1-Click trên Windows!'}
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
        ${autoInstallTarget === 'gemini' ? `
          <button class="btn-primary" id="aiDispatchGeminiBtn">⚡ Tự Động Copy &amp; Gửi Sang Google Gemini Ngay →</button>
        ` : `
          <button class="btn-primary" id="aiCopyDispatchBtn">⚡ Copy Lệnh Tự Động Cài Cho ${autoInstallTarget.toUpperCase()}</button>
        `}
        <button class="btn-contrast" id="aiDlPs1DispatchBtn">↓ Hoặc Tải File Cài Tự Động Windows (.ps1)</button>
        <button class="btn-outline" id="aiDlShDispatchBtn">↓ Mac/Linux (.sh)</button>
      </div>
      <pre class="spec-viewer" style="max-height:340px;">${escapeHtml(payload)}</pre>
    `;

    $('autoInstallBody').querySelectorAll('[data-aitarget]').forEach((b) => {
      b.onclick = () => { autoInstallTarget = b.dataset.aitarget; renderAutoInstallModal(); };
    });

    const gemBtn = $('aiDispatchGeminiBtn');
    if (gemBtn) {
      gemBtn.onclick = async () => {
        await copyText(payload, 'Đã nạp lệnh Auto-Install vào Clipboard & mở Google Gemini!', 'Nhấn Ctrl + V → Enter trong Gemini để AI kích hoạt skill ngay');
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
      showProNotification({ kicker: 'INSTALLER STACK UPDATED', title: `+ Đã thêm ${skillId} vào Bộ Cài Của Tôi`, meta: `Tổng cộng ${state.stackIds.size} skills sẵn sàng xuất`, icon: 'bolt' });
    }
    safeSaveSet('apexforge_stack_v5', state.stackIds);
    updateCounters();
    if (state.route.type === 'catalog') renderCatalog();
    renderDrawer();
  }

  function toggleSave(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showProNotification({ kicker: 'VAULT', title: `Đã bỏ lưu ${id}`, icon: 'check' });
    } else {
      state.savedIds.add(id);
      showProNotification({ kicker: 'SAVED TO VAULT', title: `★ Đã lưu ${id} vào kho cá nhân`, icon: 'check' });
    }
    safeSaveSet('apexforge_saved_v5', state.savedIds);
    updateCounters();
    if (state.route.type === 'catalog') renderCatalog();
  }

  function renderDrawer() {
    const skills = Array.from(state.stackIds).map((id) => SKILL_MAP.get(id)).filter(Boolean);
    $('drawerCount').textContent = skills.length;
    if (!skills.length) {
      $('drawerBody').innerHTML = `
        <div class="empty-state" style="padding:36px 18px;">
          <h3>Bộ Cài Đang Trống</h3>
          <p>Nhấn nút <strong>+</strong> trên bất kỳ Skill nào để gom thành 1 gói cài đặt tự động.</p>
        </div>`;
      return;
    }
    $('drawerBody').innerHTML = skills.map((sk) => `
      <div class="stack-item-row">
        <div class="stack-item-info">
          <strong>${escapeHtml(sk.title)}</strong>
          <span>${sk.id} • ${escapeHtml(sk.domainNameVi)}</span>
        </div>
        <button class="mini-btn" data-remove-stack="${sk.id}" style="color:#F87171;">Xóa</button>
      </div>
    `).join('');
  }

  function resetAllFilters() {
    state.domain = 'all';
    state.tier = 'all';
    state.compat = 'all';
    state.sort = 'featured';
    state.query = '';
    state.page = 1;
    $('searchInput').value = '';
    $('tierFilter').value = 'all';
    $('compatFilter').value = 'all';
    $('sortFilter').value = 'featured';
    renderPillars();
    renderCategoryRail();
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
  $('ctaExplorePrompts').addEventListener('click', () => navigateToCatalog('prompts', true));
  $('ctaOpenGuide').addEventListener('click', navigateToGuide);

  $('pillarsGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-pillar]');
    if (!card) return;
    const domId = card.dataset.pillar;
    state.domain = state.domain === domId ? 'all' : domId;
    state.page = 1;
    navigateToCatalog(state.view === 'saved' || state.view === 'guide' ? 'skills' : state.view, true);
  });

  $('categoryRail').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-cat]');
    if (!chip) return;
    state.domain = chip.dataset.cat;
    state.page = 1;
    renderPillars();
    renderCategoryRail();
    renderCatalog();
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

  // Unified click handler for catalog AND related cards inside dedicated pages
  function handleCardDelegation(e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const id = el.dataset.id;
    const type = el.dataset.type;

    if (action === 'open-page') {
      if (type === 'skill') navigateToSkillPage(id);
      else if (type === 'prompt') navigateToPromptPage(id);
      else if (type === 'kit') navigateToKitPage(id);
    } else if (action === 'auto-install') {
      const sk = SKILL_MAP.get(id);
      if (sk) openAutoInstallModal([sk]);
    } else if (action === 'save') {
      toggleSave(id);
    } else if (action === 'stack') {
      toggleStack(id);
    } else if (action === 'copy') {
      if (type === 'prompt') {
        const pr = PROMPT_MAP.get(id);
        if (pr) copyText(renderFullPrompt(pr), `Đã copy Mega-Prompt ${pr.id}!`);
      }
    } else if (action === 'download' && type === 'prompt') {
      const pr = PROMPT_MAP.get(id);
      if (pr) downloadFile(`${pr.slug}.md`, renderFullPrompt(pr), 'text/markdown;charset=utf-8');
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

  /* Modals & Drawer */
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
    safeSaveSet('apexforge_stack_v5', state.stackIds);
    updateCounters();
    renderDrawer();
    if (state.route.type === 'catalog') renderCatalog();
    showProNotification({ kicker: 'STACK CLEARED', title: 'Đã làm sạch Bộ Cài Của Tôi', icon: 'check' });
  });

  $('quickAddPageBtn').addEventListener('click', () => {
    let added = 0;
    state.currentPageItems.forEach(({ type, item }) => {
      if (type === 'skill') { state.stackIds.add(item.id); added++; }
    });
    if (!added) return showProNotification({ kicker: 'NOTICE', title: 'Chuyển sang tab Thư Viện Skills để thêm hàng loạt!', icon: 'bolt' });
    safeSaveSet('apexforge_stack_v5', state.stackIds);
    updateCounters();
    renderCatalog();
    showProNotification({ kicker: 'BATCH ADDED', title: `+ Đã thêm ${added} skills trên trang này vào Bộ Cài`, meta: `Tổng cộng ${state.stackIds.size} skills`, icon: 'bolt' });
  });

  $('exportCatalogJsonBtn').addEventListener('click', () => {
    const payload = {
      brand: 'APEXFORGE V5',
      exportedAt: new Date().toISOString(),
      totals: { skills: ALL_SKILLS.length, prompts: ALL_PROMPTS.length, installerKits: INSTALLER_KITS.length, domains: DOMAINS.length },
      skills: ALL_SKILLS.map(({ id, slug, domain, tier, title, version, words, hasPromptPack }) => ({ id, slug, domain, tier, title, version, words, hasPromptPack })),
      prompts: ALL_PROMPTS.map(({ id, slug, domain, tier, mode, title, words }) => ({ id, slug, domain, tier, mode, title, words }))
    };
    downloadFile('apexforge-v5-full-index.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8', 'Toàn bộ mục lục 3,220 Skills & 2,010 Prompts');
  });

  $('footerGuideBtn').addEventListener('click', navigateToGuide);
  $('footerDownloadStarterBtn').addEventListener('click', () => {
    const starter = ALL_SKILLS.filter((s) => s.tier === 'APEX').slice(0, 30);
    downloadFile('apexforge-v5-starter-30-apex-skills.ps1', buildInstallerScript(starter, state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', '30 APEX Skills tinh hoa kèm Siêu Lệnh');
  });
  $('footerBackTopBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  $('langToggleBtn').addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    applyLang();
    showProNotification({ kicker: 'LANGUAGE', title: state.lang === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)', icon: 'check' });
  });

  $('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    showProNotification({ kicker: 'THEME ENGINE', title: state.theme === 'dark' ? 'Obsidian Gold Mode (Đen × Vàng)' : 'Ivory Obsidian Mode (Trắng × Vàng)', icon: 'check' });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.route.type !== 'catalog') navigateToCatalog('skills', true);
      setTimeout(() => { $('searchInput').focus(); $('searchInput').select(); }, 80);
    } else if (e.key === 'Escape') {
      if ($('autoInstallModal').classList.contains('open')) closeAutoInstallModal();
      if ($('stackDrawer').classList.contains('open')) $('stackDrawer').classList.remove('open');
    }
  });

  window.__APEXFORGE__ = {
    getStats: () => ({
      skills: ALL_SKILLS.length,
      prompts: ALL_PROMPTS.length,
      kits: INSTALLER_KITS.length,
      domains: DOMAINS.length,
      flagships: FLAGSHIP_SKILLS.length
    })
  };

  /* ==================== INIT ==================== */
  applyTheme();
  updateCounters();
  applyLang();
  runPreloader();
  if (window.location.hash) handleHashChange();
})();
