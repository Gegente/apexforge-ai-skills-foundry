/* =========================================================================
   APEXFORGE V6 — LIGHT-FIRST EDITORIAL ENGINE, OUTLINED SVG ICONS ONLY,
   DEDICATED SKILL PAGES WITH INTEGRATED AI INSTALL GUIDE & PRO HUD
   ========================================================================= */

(function () {
  'use strict';

  const ALL_SKILLS = buildAllSkills();
  const ALL_PROMPTS = buildAllPrompts();
  const INSTALLER_KITS = buildInstallerKits(ALL_SKILLS);
  const SKILL_MAP = new Map(ALL_SKILLS.map((s) => [s.id, s]));
  const PROMPT_MAP = new Map(ALL_PROMPTS.map((p) => [p.id, p]));
  const KIT_MAP = new Map(INSTALLER_KITS.map((k) => [k.id, k]));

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
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    message: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    thumbsUp: '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',
    crown: '<path d="M2 18h20l-2-11-5 4-3-6-3 6-5-4-2 11z"/><line x1="2" y1="21" x2="22" y2="21"/>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
  };

  /* ==================== ZERO-EXPOSURE SHA-256 VIP KEY VERIFIER ==================== */
  const ZALO_PHONE = '0969283163';
  const ZALO_DISPLAY = '0969.283.163';
  const ZALO_URL = 'https://zalo.me/0969283163';
  const VIP_KEY_SALT = 'APEXFORGE_V7_VIP_SALT_0969283163::';
  // Only irreversible salted SHA-256 digests are stored — ZERO plaintext activation keys exist on the web!
  const VIP_KEY_HASHES = new Set([
    'a57f308ad7bba036c41adcc4944a68775b5d903d33ab6a761533fd6c31fde26a',
    '878139bc2ddca73141c20724cdbb4570faed08b141d3ebb8513a4964f6ef1a0e',
    'ec3efcca84b0ff8accbb94512877e562533c5e29e3caac709b1a912efe7f7db3',
    '66fff8f2110b3e04bafc5b59f138a447ab08df7e40941642eb1fc22ac4fc2c2f',
    'bf2a0693ff6355052c20a4d93285eaca52af5df25600ad0aa0f3b906af373a36',
    '3cd8892885492d6c633a92f74e6c48024979b837b2a0c4fc5c537818b52f1be4',
    'd7fd711f8633c0b5d9e7e9aec18e6d402cf8ce0ac50a9a93dbef9821194172d1',
    '5bd35ffc04db86f1277d72145d5fdce447c2edf0df3a8ce03bc8710cfba5e266',
    '2937a05eb406904ecca7e3d35a018b54e867bd3a5ecd553b26d63d845889eba0',
    'c7354c413fbd5609806a5e0e49da353b2344670bfbc801c0bd96e81e6cf2347a',
    'cb8206898ef26a371922860becbea8d6baf578d5a410e2a09ed98c39075ea469',
    '729ad9ca6bcde34cf761c126bd040828420a45bbe5c79f099d5fe99aa41bcfdf',
    '73e3a3ccb287adbed4dc91b25cf6cd2152b431c0df59d4190eaa108603d8047f',
    'd3aa1e5e78333645360441018c33487ea24685998bf41184fa2871ba71ba48b5',
    '634fed892163b5d081b5da8968ff841aea80d2830e1a7f2d52012e934dc70676',
    '99893ceb6de3b3f32e59be28551993f0128e5b7b0e845de1b7fd4c389598bb4c',
    '73995da4fb2b309d8102530a49d26df9b8bf3a39b388968814746d4d68f6e245',
    '1a7ab21722f348b783b82cc7428a7848faac07b2483c247be602ce229f64ae9c',
    'e2016a359614d1eb6cf12a06fc82b267d7eb481b56c90e97a2c95d7410709002',
    '041a81eea0e982aeed7b400c36749b7f914a6ea851e906d59bdb337f9917e5fd'
  ]);

  function sha256HexSync(str) {
    const utf8 = unescape(encodeURIComponent(str));
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bytes = [];
    for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
    const W = new Array(64);
    for (let chunk = 0; chunk < bytes.length; chunk += 64) {
      for (let i = 0; i < 16; i++) {
        W[i] = ((bytes[chunk + i * 4] << 24) | (bytes[chunk + i * 4 + 1] << 16) | (bytes[chunk + i * 4 + 2] << 8) | bytes[chunk + i * 4 + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = (((W[i - 15] >>> 7) | (W[i - 15] << 25)) ^ ((W[i - 15] >>> 18) | (W[i - 15] << 14)) ^ (W[i - 15] >>> 3)) >>> 0;
        const s1 = (((W[i - 2] >>> 17) | (W[i - 2] << 15)) ^ ((W[i - 2] >>> 19) | (W[i - 2] << 13)) ^ (W[i - 2] >>> 10)) >>> 0;
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) >>> 0;
        const ch = ((e & f) ^ ((~e) & g)) >>> 0;
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = (((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) >>> 0;
        const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
    }
    return H.map((v) => v.toString(16).padStart(8, '0')).join('');
  }

  function iconSvg(name, cls = 'ui-icon') {
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.check}</svg>`;
  }

  const I18N = {
    vi: {
      brandSub: 'AI Skill & Prompt Foundry',
      tabSkills: 'Thư Viện Skills',
      tabPrompts: 'Siêu Prompts',
      tabInstallers: 'Bộ Cài',
      tabCommunity: 'Cộng Đồng',
      tabGuide: 'Hướng Dẫn',
      tabSaved: 'Đã Lưu',
      stackBtn: 'Bộ Cài Của Tôi',
      heroBadge: 'APEXFORGE V7.0 • LUXURY AI SKILL & PRO VIP FOUNDRY',
      heroDesc: 'Mỗi bộ skill và prompt được chế tác theo chuẩn <strong>sản xuất thực chiến không lỗi</strong>: khóa cứng thông số kỹ thuật, mã nguồn chạy thật, hàng rào chống lỗi, <strong>4 Siêu Lệnh (/command)</strong> cùng hệ sinh thái <strong>PRO VIP Độc Quyền</strong>, tài khoản đánh giá &amp; góp ý cho <strong>Antigravity, Gemini, Claude Code &amp; Cursor</strong>.',
      ctaSkills: `Khám Phá ${ALL_SKILLS.length.toLocaleString()} Skills`,
      ctaPrompts: `Mở ${ALL_PROMPTS.length.toLocaleString()} Prompts`,
      ctaGuide: 'Hướng Dẫn Cài & Test AI',
      compatLabel: 'Cài tự động & dùng ngay trên:',
      mSkillsLbl: 'Bộ Skill Tách Rời',
      mSkillsSub: 'Free Studio + 600 PRO VIP',
      mPromptsLbl: 'Studio Mega-Prompts',
      mPromptsSub: 'Chuẩn 7-9 tầng không lỗi',
      mCoreLbl: `24 Lĩnh Vực Toàn Diện • ${INSTALLER_KITS.length} Bộ Cài • Hỗ Trợ Zalo 0969.283.163`,
      pillarHeading: 'Chọn Nhanh 4 Hệ Skill Trọng Tâm Siêu Chuyên Sâu',
      showAllDomains: `Xem Tất Cả 24 Lĩnh Vực (${ALL_SKILLS.length.toLocaleString()} Skills)`,
      footerCopy: `${ALL_SKILLS.length.toLocaleString()}+ Executable AI Skills • ${ALL_PROMPTS.length.toLocaleString()}+ Studio Mega-Prompts • PRO VIP Edition • Hỗ trợ & Mua Mã VIP qua Zalo: 0969.283.163.`
    },
    en: {
      brandSub: 'AI Skill & Prompt Foundry',
      tabSkills: 'Skill Library',
      tabPrompts: 'Super Prompts',
      tabInstallers: 'Installers',
      tabCommunity: 'Community',
      tabGuide: 'Guide',
      tabSaved: 'Saved',
      stackBtn: 'My Stack',
      heroBadge: 'APEXFORGE V7.0 • LUXURY AI SKILL & PRO VIP FOUNDRY',
      heroDesc: 'Every skill and prompt is engineered to <strong>zero-error studio production standards</strong>: locked technical specs, runnable code anchors, bug-prevention guardrails, <strong>PRO VIP Exclusive Blueprints</strong>, member accounts & reviews across 24 domains.',
      ctaSkills: `Explore ${ALL_SKILLS.length.toLocaleString()} Skills`,
      ctaPrompts: `Browse ${ALL_PROMPTS.length.toLocaleString()} Prompts`,
      ctaGuide: 'Install & AI Verification Guide',
      compatLabel: 'Auto-install & ready for:',
      mSkillsLbl: 'Standalone AI Skills',
      mSkillsSub: 'Free Studio + 600 PRO VIP',
      mPromptsLbl: 'Studio Mega-Prompts',
      mPromptsSub: '7-9 layer zero-error specs',
      mCoreLbl: `24 Domains • ${INSTALLER_KITS.length} 1-Click Kits • Zalo VIP Support: 0969.283.163`,
      pillarHeading: 'Jump Into Our 4 Flagship Mastery Pillars',
      showAllDomains: `View All 24 Domains (${ALL_SKILLS.length.toLocaleString()} Skills)`,
      footerCopy: `${ALL_SKILLS.length.toLocaleString()}+ Executable AI Skills • ${ALL_PROMPTS.length.toLocaleString()}+ Studio Mega-Prompts • PRO VIP Edition • Zalo VIP Support: 0969.283.163.`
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

  function safeLoadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSaveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
  }

  const DEFAULT_COMMUNITY_POSTS = [
    { id: 'FB-01', author: 'Minh Khoa Studio', role: 'PRO VIP', cat: 'Đánh giá chất lượng', title: 'Bản PowerPoint V7 OOXML Morph chạy sạch 100% không lỗi Repair', body: 'Mình vừa dùng SKL-0007 xuất bộ Pitch Deck 18 slide cho khách hàng. Morph vật thể lớn mượt và dấu tiếng Việt Be Vietnam Pro rất chuẩn, tiết kiệm hơn 6 tiếng làm tay.', votes: 42, date: 'Hôm nay' },
    { id: 'FB-02', author: 'Hải Đăng Dev', role: 'PRO VIP', cat: 'Đề xuất Skill mới', title: 'Đề xuất thêm bộ Skill Roblox Cutscene kết hợp Blender Rig 4.3', body: 'Bộ SKL-0008 Domain Expansion chạy Luau --!strict quá ngon. Mong team cập nhật thêm mẫu ánh sáng Volumetric mưa đêm cho map Battlegrounds.', votes: 31, date: '1 ngày trước' },
    { id: 'FB-03', author: 'Thảo Vy Creative', role: 'MEMBER', cat: 'Góp ý giao diện', title: 'Giao diện Sáng V7 trình bày thẻ sản phẩm gọn và sang hẳn', body: 'Thích cách tách rạch ròi bản Free Studio và bản PRO VIP có bìa đen vàng nổi bật, tìm kiếm 3,600 skill cũng siêu mượt.', votes: 27, date: '2 ngày trước' },
    { id: 'FB-04', author: 'Quốc Bảo VFX', role: 'PRO VIP', cat: 'Đánh giá chất lượng', title: 'Prompt Veo 3 & FFmpeg Mastering xuất clip quảng cáo cực nét', body: 'Công thức khóa 8 tham số nhân vật trong SKL-0009 giúp chuyển 6 cảnh liên tục không bị đổi mặt, lệnh FFmpeg sidechain ducking nhạc chạy phát ăn ngay.', votes: 24, date: '3 ngày trước' }
  ];

  const state = {
    view: 'skills',
    route: { type: 'catalog', id: null, tab: 'formatted' },
    domain: 'all',
    access: 'all',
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
    savedIds: safeLoadSet('apexforge_saved_v7', ['SKL-0001', 'SKL-0007', 'SKL-0008', 'PRM-0001']),
    stackIds: safeLoadSet('apexforge_stack_v7', ['SKL-0001', 'SKL-0002', 'SKL-0003', 'SKL-0004', 'SKL-0005', 'SKL-0006']),
    users: safeLoadJson('apexforge_users_v7', []),
    sessionEmail: localStorage.getItem('apexforge_session_v7') || '',
    vipUnlockedHash: localStorage.getItem('apexforge_vip_hash_v7') || '',
    reviewsByItem: safeLoadJson('apexforge_reviews_v7', {}),
    communityPosts: safeLoadJson('apexforge_community_v7', DEFAULT_COMMUNITY_POSTS),
    upvotedIds: safeLoadSet('apexforge_upvotes_v7', []),
    authMode: 'login',
    reviewDraftStars: 5,
    currentPageItems: [],
    promptVars: {}
  };

  function getCurrentUser() {
    if (!state.sessionEmail) return null;
    return state.users.find((u) => u.email.toLowerCase() === state.sessionEmail.toLowerCase()) || null;
  }

  function isVipUnlocked() {
    if (state.vipUnlockedHash && VIP_KEY_HASHES.has(state.vipUnlockedHash)) return true;
    const u = getCurrentUser();
    if (u && u.vipHash && VIP_KEY_HASHES.has(u.vipHash)) return true;
    return false;
  }

  function isItemLocked(item) {
    return Boolean(item && item.isVip && !isVipUnlocked());
  }

  function getItemReviews(itemId) {
    const custom = state.reviewsByItem[itemId] || [];
    const seed = [
      { id: 'SEED-1', author: 'Tuấn Anh AI', role: 'PRO VIP', stars: 5, tag: 'Chất lượng xuất sắc', text: 'Chạy thử trực tiếp trên Antigravity và Gemini đều nhận diện siêu lệnh rất chuẩn, mã xuất ra chạy được ngay không phải sửa lỗi vặt.', date: '2 ngày trước' },
      { id: 'SEED-2', author: 'Lan Phương', role: 'MEMBER', stars: 5, tag: 'Góp ý cải tiến', text: 'Cấu trúc 7 tầng chặt chẽ, rõ thông số kỹ thuật và bẫy lỗi. Rất hữu ích cho dự án thương mại thực tế.', date: '5 ngày trước' }
    ];
    return [...custom, ...seed];
  }

  function getLiveRatingInfo(item) {
    const custom = state.reviewsByItem[item.id] || [];
    const count = custom.length + 2;
    if (!custom.length) return { rating: item.rating, count };
    const sum = custom.reduce((s, r) => s + r.stars, 0) + item.rating * 2;
    return { rating: Number((sum / count).toFixed(2)), count };
  }

  function syncAccountAndVipNav() {
    const user = getCurrentUser();
    const vip = isVipUnlocked();
    const vipBtn = $('openVipModalBtn');
    const vipLbl = $('vipNavLabel');
    if (vipBtn && vipLbl) {
      vipBtn.classList.toggle('unlocked', vip);
      vipLbl.textContent = vip ? 'PRO VIP' : 'Mã VIP';
    }
    const accBtn = $('accountNavBtn');
    if (accBtn) {
      if (user) {
        const init = (user.name || 'U').trim().charAt(0).toUpperCase();
        accBtn.innerHTML = `<span class="user-avatar-chip">${escapeHtml(init)}</span><span id="accountNavLabel">${escapeHtml(user.name.split(' ')[0])}</span>`;
      } else {
        accBtn.innerHTML = `${iconSvg('user', 'ui-icon ui-icon-sm')}<span id="accountNavLabel">Đăng Nhập</span>`;
      }
    }
    const commPill = $('navCommunityCount');
    if (commPill) commPill.textContent = String(state.communityPosts.length);
  }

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
      pct = Math.min(100, pct + 20);
      fill.style.width = pct + '%';
      meta.textContent = `INITIALIZING ${ALL_SKILLS.length.toLocaleString()} SKILLS • ${ALL_PROMPTS.length.toLocaleString()} PROMPTS • ${pct}%`;
      if (pct < 100) {
        setTimeout(step, 68);
      } else {
        setTimeout(() => {
          pre.classList.add('done');
          document.body.classList.add('page-ready');
          runCountUps();
        }, 140);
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
      n.style.transitionDelay = `${Math.min(idx % 6, 5) * 40}ms`;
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
    syncAccountAndVipNav();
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

  function navigateToCommunity() {
    state.view = 'community';
    state.route = { type: 'community', id: null, tab: 'all' };
    window.location.hash = 'community';
    $('catalogShell').style.display = 'none';
    $('dedicatedPageShell').style.display = 'block';
    syncNavTabs('community');
    renderDedicatedPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHashChange() {
    const h = window.location.hash.replace(/^#/, '');
    if (!h) {
      if (state.route.type !== 'catalog') navigateToCatalog((state.view === 'guide' || state.view === 'community') ? 'skills' : state.view, false);
      return;
    }
    if (h === 'guide') {
      if (state.route.type !== 'guide') navigateToGuide();
    } else if (h === 'community') {
      if (state.route.type !== 'community') navigateToCommunity();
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p.iconSvg}</svg>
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
      if (state.access === 'vip' && !item.isVip) return false;
      if (state.access === 'free' && item.isVip) return false;
      if (state.tier !== 'all' && item.tier !== state.tier) return false;
      if (state.compat !== 'all' && item.compat && !item.compat.includes(state.compat)) return false;

      if (q) {
        const cmdText = (item.commands || []).map((c) => c.cmd).join(' ');
        const hay = [
          item.id, item.title, item.summary || item.desc || '',
          item.domainNameVi || '', item.domainNameEn || '',
          item.toolchain || '', cmdText, (item.tags || []).join(' '),
          item.isVip ? 'vip pro paid tra phi' : 'free mien phi'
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
        if (state.sort === 'vip_first') {
          const vd = (b.item.isVip ? 1 : 0) - (a.item.isVip ? 1 : 0);
          if (vd !== 0) return vd;
          return (b.item.installs || 0) - (a.item.installs || 0);
        }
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

  /* ==================== V7 LUXURY STUDIO GALLERY PRODUCT CARD ==================== */
  function renderItemCard({ type, item }) {
    const isSaved = state.savedIds.has(item.id);
    const dom = DOMAINS.find((d) => d.id === item.domain) || DOMAINS[0];
    const domLabel = state.lang === 'vi' ? item.domainNameVi : item.domainNameEn;
    const cmds = (item.commands || []).slice(0, 2);
    const extraCmdCount = Math.max(0, (item.commands || []).length - 2);
    const vip = Boolean(item.isVip);
    const locked = isItemLocked(item);
    const liveR = getLiveRatingInfo(item);

    const accessBadge = vip
      ? (locked
        ? `<span class="access-pill vip">${iconSvg('lock', 'ui-icon ui-icon-sm')}<span>PRO VIP</span></span>`
        : `<span class="access-pill vip-unlocked">${iconSvg('unlock', 'ui-icon ui-icon-sm')}<span>VIP UNLOCKED</span></span>`)
      : `<span class="access-pill free">${item.isFlagship ? 'FLAGSHIP FREE' : item.tier + ' FREE'}</span>`;

    return `
      <article class="item-card scroll-reveal ${item.isFlagship ? 'flagship' : ''} ${vip ? 'vip-card' : ''}">
        <div class="card-cover">
          <div class="cover-top">
            <div class="card-badges">
              ${accessBadge}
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
            <span class="metric-grp star-accent">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${liveR.rating} (${liveR.count})</span></span>
            <span class="metric-grp">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>${formatCompact(item.installs)}</span></span>
          </div>

          <div class="card-actions">
            <button class="btn-inspect shimmer-btn ${locked ? 'vip-cta' : ''}" data-action="open-page" data-type="${type}" data-id="${item.id}">
              ${locked ? iconSvg('lock', 'ui-icon ui-icon-sm') : ''}
              <span>${locked ? 'Mở Khóa PRO VIP' : (type === 'skill' ? 'Xem Full Skill' : 'Mở Studio Prompt')}</span>
              ${!locked ? iconSvg('arrowRight', 'ui-icon ui-icon-sm') : ''}
            </button>
            ${type === 'skill' ? `
              <button class="btn-card-sub" data-action="open-install-tab" data-id="${item.id}" title="Mở trang Skill Full kèm hướng dẫn cài AI">
                ${iconSvg('terminal', 'ui-icon ui-icon-sm')}
                <span>Cài AI</span>
              </button>
            ` : `
              <button class="btn-card-sub" data-action="${locked ? 'open-vip' : 'copy'}" data-type="prompt" data-id="${item.id}" title="${locked ? 'Nhập mã VIP để mở khóa & copy' : 'Copy Studio Mega-Prompt'}">
                ${iconSvg(locked ? 'key' : 'copy', 'ui-icon ui-icon-sm')}
                <span>${locked ? 'Nhập Mã' : 'Copy'}</span>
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
          <button class="btn-sm-gold" data-action="kit-auto" data-id="${kit.id}">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Tự Động Cài AI</span></button>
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

  /* ==================== VIP LOCK GATE, REVIEWS STUDIO, AUTH & VIP MODALS ==================== */
  function renderVipLockGate(item) {
    return `
      <div class="vip-lock-gate">
        <h3>${iconSvg('crown', 'ui-icon')}<span>Nội Dung Độc Quyền PRO VIP — Yêu Cầu Mã Kích Hoạt</span></h3>
        <p>
          <strong>${escapeHtml(item.title)}</strong> là ấn phẩm <strong>PRO VIP Studio (${item.words.toLocaleString()} từ)</strong> tích hợp kiến trúc đa tệp thương mại, bộ kiểm thử tự động &amp; 2 vòng đánh bóng chất lượng cao cấp nhất.
          Để xem toàn bộ mã nguồn, tải tệp hoặc cài tự động cho AI, vui lòng nhập <strong>Mã Kích Hoạt PRO VIP</strong> của bạn.
        </p>
        <div class="vip-perks-grid">
          <div class="vip-perk-item">${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Mở khóa vĩnh viễn 600+ PRO VIP Skills</span></div>
          <div class="vip-perk-item">${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Mở khóa 400+ PRO VIP Studio Mega-Prompts</span></div>
          <div class="vip-perk-item">${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Tải trọn bộ .md / .ps1 / .sh &amp; Auto-Install</span></div>
          <div class="vip-perk-item">${iconSvg('check', 'ui-icon ui-icon-sm')}<span>Hỗ trợ cài đặt 1-1 trực tiếp qua Zalo</span></div>
        </div>
        <div class="vip-gate-actions">
          <button class="btn-primary shimmer-btn" data-trigger-vip-modal="1">
            ${iconSvg('key', 'ui-icon ui-icon-sm')}
            <span>Nhập Mã Kích Hoạt VIP</span>
          </button>
          <a class="zalo-cta-link shimmer-btn" href="${ZALO_URL}" target="_blank" rel="noopener" style="padding:0 18px; height:48px;">
            ${iconSvg('message', 'ui-icon ui-icon-sm')}
            <span>Mua Mã Qua Zalo: ${ZALO_DISPLAY}</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderStarsInline(count) {
    let html = '<span class="review-stars-inline">';
    for (let i = 1; i <= 5; i++) {
      html += `<svg class="ui-icon ui-icon-sm ${i <= count ? 'filled' : ''}" viewBox="0 0 24 24">${ICON_PATHS.star}</svg>`;
    }
    return html + '</span>';
  }

  function renderReviewsStudioHtml(item) {
    const user = getCurrentUser();
    const reviews = getItemReviews(item.id);
    const liveR = getLiveRatingInfo(item);
    return `
      <section class="reviews-studio" id="reviewsStudio">
        <div class="reviews-head">
          <div>
            <div class="section-kicker" style="margin-bottom:2px;">COMMUNITY RATINGS &amp; FEEDBACK</div>
            <h3 style="font-family:var(--font-display); font-size:1.22rem; font-weight:800;">Đánh Giá &amp; Góp Ý (${liveR.rating}/5 • ${liveR.count} đánh giá)</h3>
          </div>
          ${!user ? `<button class="mini-btn" id="reviewSignInBtn">${iconSvg('user', 'ui-icon ui-icon-sm')}<span>Đăng Nhập Để Đánh Giá</span></button>` : `<span class="compat-pill">Đang đăng nhập: <strong>${escapeHtml(user.name)}</strong></span>`}
        </div>

        <div class="rich-block" style="padding:16px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <strong style="font-size:0.84rem;">Chấm điểm chất lượng sản phẩm này:</strong>
            <div class="star-picker" id="starPicker">
              ${[1, 2, 3, 4, 5].map((n) => `
                <button type="button" class="star-btn ${n <= state.reviewDraftStars ? 'lit' : ''}" data-star="${n}" aria-label="${n} sao">
                  ${iconSvg('star', 'ui-icon ui-icon-sm')}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="form-field" style="margin-bottom:10px;">
            <select id="reviewTagSelect" class="form-input" style="padding:8px 12px; font-size:0.82rem;">
              <option value="Chất lượng xuất sắc">Chất lượng xuất sắc</option>
              <option value="Góp ý cải tiến">Góp ý cải tiến</option>
              <option value="Đề xuất thêm lệnh / tính năng">Đề xuất thêm lệnh / tính năng</option>
            </select>
          </div>
          <div class="form-field" style="margin-bottom:10px;">
            <textarea id="reviewTextarea" class="form-textarea" placeholder="${user ? 'Chia sẻ trải nghiệm thực tế sau khi dùng Skill/Prompt này hoặc góp ý để team nâng cấp thêm...' : 'Vui lòng Đăng Nhập / Tạo Tài Khoản để gửi đánh giá và góp ý...'}"></textarea>
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button class="btn-primary shimmer-btn" id="submitReviewBtn" style="height:40px; font-size:0.82rem;">
              ${iconSvg('message', 'ui-icon ui-icon-sm')}
              <span>${user ? 'Gửi Đánh Giá & Góp Ý' : 'Đăng Nhập Để Gửi Đánh Giá'}</span>
            </button>
          </div>
        </div>

        <div class="review-list">
          ${reviews.map((r) => `
            <div class="review-item">
              <div class="review-item-top">
                <div class="review-author">
                  <span class="user-avatar-chip">${escapeHtml((r.author || 'U').charAt(0).toUpperCase())}</span>
                  <span>${escapeHtml(r.author)}</span>
                  <span class="tier-badge ${r.role === 'PRO VIP' ? 'tier-APEX' : 'tier-PRO'}" style="font-size:0.6rem;">${escapeHtml(r.role)}</span>
                  <span class="id-badge" style="font-size:0.64rem;">${escapeHtml(r.tag || 'Đánh giá')}</span>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  ${renderStarsInline(r.stars)}
                  <span style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(r.date)}</span>
                </div>
              </div>
              <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.55;">${escapeHtml(r.text)}</p>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function bindReviewsStudio(shell, item) {
    const signInBtn = $('reviewSignInBtn');
    if (signInBtn) signInBtn.onclick = () => openAuthModal('login');
    shell.querySelectorAll('#starPicker .star-btn').forEach((btn) => {
      btn.onclick = () => {
        state.reviewDraftStars = Number(btn.dataset.star);
        shell.querySelectorAll('#starPicker .star-btn').forEach((b) => {
          b.classList.toggle('lit', Number(b.dataset.star) <= state.reviewDraftStars);
        });
      };
    });
    const subBtn = $('submitReviewBtn');
    if (subBtn) {
      subBtn.onclick = () => {
        const user = getCurrentUser();
        if (!user) {
          openAuthModal('register');
          showProNotification({ kicker: 'ACCOUNT REQUIRED', title: 'Hãy tạo tài khoản hoặc đăng nhập để gửi đánh giá!', icon: 'user' });
          return;
        }
        const text = ($('reviewTextarea').value || '').trim();
        if (text.length < 6) {
          showProNotification({ kicker: 'VALIDATION', title: 'Vui lòng nhập nội dung đánh giá tối thiểu 6 ký tự', icon: 'message' });
          return;
        }
        const tag = $('reviewTagSelect').value;
        const list = state.reviewsByItem[item.id] || [];
        list.unshift({
          id: 'REV-' + Date.now(),
          author: user.name,
          email: user.email,
          role: isVipUnlocked() ? 'PRO VIP' : 'MEMBER',
          stars: state.reviewDraftStars,
          tag,
          text,
          date: 'Vừa xong'
        });
        state.reviewsByItem[item.id] = list;
        safeSaveJson('apexforge_reviews_v7', state.reviewsByItem);
        showProNotification({ kicker: 'REVIEW PUBLISHED', title: 'Cảm ơn bạn đã đánh giá & góp ý!', meta: `${state.reviewDraftStars}/5 sao cho ${item.id}`, icon: 'star' });
        renderDedicatedPage();
      };
    }
    shell.querySelectorAll('[data-trigger-vip-modal]').forEach((b) => {
      b.onclick = () => openVipModal();
    });
  }

  function openAuthModal(mode = 'login') {
    state.authMode = mode;
    renderAuthModal();
    $('authModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAuthModal() {
    $('authModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderAuthModal(errMsg = '') {
    const user = getCurrentUser();
    const vip = isVipUnlocked();
    const body = $('authModalBody');
    if (user) {
      $('authModalTitle').textContent = `Xin chào, ${user.name}`;
      const myRevCount = Object.values(state.reviewsByItem).flat().filter((r) => r.email === user.email).length;
      body.innerHTML = `
        <div style="display:flex; align-items:center; gap:14px; padding:16px; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border-subtle); margin-bottom:16px;">
          <div class="user-avatar-chip" style="width:48px; height:48px; font-size:1.2rem;">${escapeHtml(user.name.charAt(0).toUpperCase())}</div>
          <div>
            <div style="font-family:var(--font-display); font-weight:800; font-size:1.05rem;">${escapeHtml(user.name)}</div>
            <div style="font-family:var(--font-mono); font-size:0.76rem; color:var(--text-muted);">${escapeHtml(user.email)}</div>
            <div style="margin-top:6px;">
              <span class="access-pill ${vip ? 'vip' : 'free'}">${vip ? iconSvg('crown', 'ui-icon ui-icon-sm') + '<span>PRO VIP LIFETIME</span>' : '<span>FREE MEMBER</span>'}</span>
            </div>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:16px; text-align:center;">
          <div class="rich-block" style="padding:12px;"><strong style="font-size:1.25rem; color:var(--gold); display:block;">${state.savedIds.size}</strong><span style="font-size:0.72rem; color:var(--text-muted);">Đã Lưu</span></div>
          <div class="rich-block" style="padding:12px;"><strong style="font-size:1.25rem; color:var(--gold); display:block;">${myRevCount}</strong><span style="font-size:0.72rem; color:var(--text-muted);">Đánh Giá</span></div>
          <div class="rich-block" style="padding:12px;"><strong style="font-size:1.25rem; color:var(--gold); display:block;">${vip ? 'FULL' : 'FREE'}</strong><span style="font-size:0.72rem; color:var(--text-muted);">Quyền Tải</span></div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${!vip ? `<button class="btn-primary btn-full shimmer-btn" id="profileOpenVipBtn">${iconSvg('key', 'ui-icon ui-icon-sm')}<span>Nhập Mã Kích Hoạt PRO VIP</span></button>` : ''}
          <button class="btn-contrast btn-full" id="profileGoCommBtn">${iconSvg('message', 'ui-icon ui-icon-sm')}<span>Vào Cộng Đồng Đánh Giá &amp; Góp Ý</span></button>
          <button class="btn-outline btn-full" id="profileLogoutBtn" style="color:#DC2626; border-color:rgba(220,38,38,0.35);">${iconSvg('logOut', 'ui-icon ui-icon-sm')}<span>Đăng Xuất Tài Khoản</span></button>
        </div>
      `;
      const pv = $('profileOpenVipBtn');
      if (pv) pv.onclick = () => { closeAuthModal(); openVipModal(); };
      $('profileGoCommBtn').onclick = () => { closeAuthModal(); navigateToCommunity(); };
      $('profileLogoutBtn').onclick = () => {
        state.sessionEmail = '';
        localStorage.removeItem('apexforge_session_v7');
        syncAccountAndVipNav();
        closeAuthModal();
        showProNotification({ kicker: 'ACCOUNT', title: 'Đã đăng xuất tài khoản', icon: 'check' });
        if (state.route.type !== 'catalog') renderDedicatedPage();
      };
      return;
    }

    const isReg = state.authMode === 'register';
    $('authModalTitle').textContent = isReg ? 'Tạo Tài Khoản Thành Viên' : 'Đăng Nhập APEXFORGE';
    body.innerHTML = `
      <div class="auth-tabs">
        <button type="button" class="auth-tab-btn ${!isReg ? 'active' : ''}" data-amode="login">Đăng Nhập</button>
        <button type="button" class="auth-tab-btn ${isReg ? 'active' : ''}" data-amode="register">Tạo Tài Khoản Mới</button>
      </div>
      ${errMsg ? `<div class="form-error">${escapeHtml(errMsg)}</div>` : ''}
      <form id="authForm">
        ${isReg ? `
          <div class="form-field">
            <label for="authName">Tên hiển thị</label>
            <input id="authName" class="form-input" type="text" required placeholder="VD: Nguyễn Minh Khoa" />
          </div>
        ` : ''}
        <div class="form-field">
          <label for="authEmail">Email hoặc Tên đăng nhập</label>
          <input id="authEmail" class="form-input" type="text" required placeholder="VD: khoa@studio.vn" />
        </div>
        <div class="form-field">
          <label for="authPass">Mật khẩu (tối thiểu 6 ký tự)</label>
          <input id="authPass" class="form-input" type="password" required minlength="6" placeholder="••••••••" />
        </div>
        <button type="submit" class="btn-primary btn-full shimmer-btn" style="height:44px; margin-top:4px;">
          ${iconSvg('user', 'ui-icon ui-icon-sm')}
          <span>${isReg ? 'Tạo Tài Khoản & Đăng Nhập Ngay' : 'Đăng Nhập'}</span>
        </button>
      </form>
      <p style="font-size:0.77rem; color:var(--text-muted); margin-top:12px; text-align:center;">
        Tài khoản giúp bạn lưu bộ skill yêu thích, đánh giá 5 sao, gửi góp ý và đồng bộ trạng thái PRO VIP trên trình duyệt này.
      </p>
    `;
    body.querySelectorAll('[data-amode]').forEach((b) => {
      b.onclick = () => { state.authMode = b.dataset.amode; renderAuthModal(); };
    });
    $('authForm').onsubmit = (e) => {
      e.preventDefault();
      const email = ($('authEmail').value || '').trim().toLowerCase();
      const pass = $('authPass').value || '';
      const passHash = sha256HexSync('AF_USER_PW::' + pass);
      if (isReg) {
        const name = ($('authName').value || '').trim();
        if (name.length < 2) return renderAuthModal('Vui lòng nhập tên hiển thị tối thiểu 2 ký tự.');
        if (state.users.some((u) => u.email.toLowerCase() === email)) {
          return renderAuthModal('Email/Tên đăng nhập này đã tồn tại. Vui lòng chuyển sang tab Đăng Nhập.');
        }
        const newUser = { name, email, passHash, createdAt: new Date().toISOString(), vipHash: state.vipUnlockedHash || '' };
        state.users.push(newUser);
        safeSaveJson('apexforge_users_v7', state.users);
        state.sessionEmail = email;
        localStorage.setItem('apexforge_session_v7', email);
        syncAccountAndVipNav();
        closeAuthModal();
        showProNotification({ kicker: 'WELCOME TO APEXFORGE', title: `Tạo tài khoản thành công: ${name}`, meta: 'Bạn đã có thể đánh giá 5 sao & gửi góp ý!', icon: 'check' });
        if (state.route.type !== 'catalog') renderDedicatedPage();
      } else {
        const found = state.users.find((u) => u.email.toLowerCase() === email && u.passHash === passHash);
        if (!found) return renderAuthModal('Sai thông tin đăng nhập hoặc tài khoản chưa được tạo.');
        state.sessionEmail = found.email;
        localStorage.setItem('apexforge_session_v7', found.email);
        if (found.vipHash && !state.vipUnlockedHash) {
          state.vipUnlockedHash = found.vipHash;
          localStorage.setItem('apexforge_vip_hash_v7', found.vipHash);
        }
        syncAccountAndVipNav();
        closeAuthModal();
        showProNotification({ kicker: 'SIGNED IN', title: `Chào mừng trở lại, ${found.name}!`, icon: 'check' });
        if (state.route.type === 'catalog') renderCatalog();
        else renderDedicatedPage();
      }
    };
  }

  function openVipModal() {
    renderVipModal();
    $('vipModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeVipModal() {
    $('vipModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderVipModal(feedback = null) {
    const vip = isVipUnlocked();
    const body = $('vipModalBody');
    if (vip) {
      body.innerHTML = `
        <div class="form-success" style="display:flex; align-items:center; gap:9px;">
          ${iconSvg('unlock', 'ui-icon')}
          <span><strong>Tài khoản đã kích hoạt PRO VIP Vĩnh Viễn!</strong> Toàn bộ 600+ PRO VIP Skills và 400+ PRO VIP Studio Mega-Prompts đã mở khóa hoàn toàn.</span>
        </div>
        <div class="vip-perks-grid" style="margin-bottom:16px;">
          <div class="rich-block" style="padding:12px; font-size:0.8rem;">Tải không giới hạn toàn bộ SKILL.md VIP</div>
          <div class="rich-block" style="padding:12px; font-size:0.8rem;">Xuất bộ cài .ps1 / .sh &amp; Auto-Install VIP</div>
        </div>
        <button class="btn-primary btn-full" id="vipDoneBrowseBtn">${iconSvg('crown', 'ui-icon ui-icon-sm')}<span>Khám Phá Ngay Kho PRO VIP</span></button>
      `;
      $('vipDoneBrowseBtn').onclick = () => {
        closeVipModal();
        state.access = 'vip';
        $('accessFilter').value = 'vip';
        navigateToCatalog('skills', true);
      };
      return;
    }

    body.innerHTML = `
      <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:14px;">
        Nhập <strong>Mã Kích Hoạt PRO VIP</strong> (định dạng <code>APX7-XXXX-XXXX-XXXX</code>) để mở khóa vĩnh viễn toàn bộ các Skill &amp; Mega-Prompt trả phí siêu cấp trên mọi trang.
      </p>
      ${feedback ? `<div class="${feedback.ok ? 'form-success' : 'form-error'}">${escapeHtml(feedback.msg)}</div>` : ''}
      <form id="vipActivateForm">
        <div class="form-field">
          <label for="vipKeyInput">Mã Kích Hoạt PRO VIP</label>
          <input id="vipKeyInput" class="form-input" type="text" autocomplete="off" spellcheck="false" placeholder="APX7-XXXX-XXXX-XXXX" style="font-family:var(--font-mono); letter-spacing:0.08em; text-transform:uppercase; font-weight:700;" required />
        </div>
        <button type="submit" class="btn-primary btn-full shimmer-btn" style="height:44px;">
          ${iconSvg('unlock', 'ui-icon ui-icon-sm')}
          <span>Xác Thực &amp; Mở Khóa PRO VIP</span>
        </button>
      </form>

      <div style="margin-top:18px; padding-top:16px; border-top:1px dashed var(--border-strong);">
        <div style="font-size:0.75rem; font-family:var(--font-mono); font-weight:700; color:var(--gold); letter-spacing:0.08em; margin-bottom:8px;">CHƯA CÓ MÃ KÍCH HOẠT? MUA CHÍNH HÃNG TẠI ĐÂY</div>
        <div class="zalo-phone-box" style="margin-bottom:10px;">
          <div>
            <div class="zalo-phone-lbl">LIÊN HỆ ZALO MUA MÃ VIP</div>
            <div class="zalo-phone-num">${ZALO_DISPLAY}</div>
          </div>
          <button type="button" class="mini-btn" id="vipModalCopyZalo">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy SĐT</span></button>
        </div>
        <a class="zalo-cta-link shimmer-btn" href="${ZALO_URL}" target="_blank" rel="noopener">
          ${iconSvg('message', 'ui-icon ui-icon-sm')}
          <span>Nhắn Zalo Ngay: ${ZALO_DISPLAY}</span>
        </a>
      </div>
    `;

    $('vipModalCopyZalo').onclick = () => copyText(ZALO_PHONE, `Đã copy số Zalo: ${ZALO_DISPLAY}`, 'Mở Zalo để nhắn tin mua mã kích hoạt PRO VIP');
    $('vipActivateForm').onsubmit = (e) => {
      e.preventDefault();
      const normalized = ($('vipKeyInput').value || '').trim().toUpperCase();
      const digest = sha256HexSync(VIP_KEY_SALT + normalized);
      if (!VIP_KEY_HASHES.has(digest)) {
        return renderVipModal({ ok: false, msg: 'Mã kích hoạt không hợp lệ. Vui lòng kiểm tra lại hoặc liên hệ Zalo 0969.283.163 để nhận mã chính hãng.' });
      }
      state.vipUnlockedHash = digest;
      localStorage.setItem('apexforge_vip_hash_v7', digest);
      const u = getCurrentUser();
      if (u) {
        u.vipHash = digest;
        safeSaveJson('apexforge_users_v7', state.users);
      }
      syncAccountAndVipNav();
      showProNotification({ kicker: 'PRO VIP ACTIVATED', title: 'Mở khóa PRO VIP thành công!', meta: 'Toàn bộ 600+ VIP Skills & 400+ VIP Prompts đã sẵn sàng tải về', icon: 'crown' });
      renderVipModal();
      if (state.route.type === 'catalog') renderCatalog();
      else renderDedicatedPage();
    };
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
      const locked = isItemLocked(sk);
      const fullMd = renderFullSkillMarkdown(sk);
      const cmds = sk.commands || dom.commands;
      const compPrompts = sk.hasPromptPack ? getCompanionPrompts(sk) : [];
      const inStack = state.stackIds.has(sk.id);
      const liveR = getLiveRatingInfo(sk);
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
        ` : `<p style="color:var(--text-secondary);">Skill cấp ${sk.tier} này tập trung thuần kỹ thuật SKILL.md. Bạn có thể mở tab Siêu Prompts để dùng thêm 2,010 Studio Mega-Prompts!</p>`;
      } else {
        // Integrated Full AI Installation & Verification Guide right inside the Dedicated Skill Page!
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

      if (locked) {
        mainTabHtml = renderVipLockGate(sk);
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

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="id-badge">${sk.id}</span>
              ${sk.isVip ? `<span class="access-pill ${locked ? 'vip' : 'vip-unlocked'}">${iconSvg(locked ? 'lock' : 'unlock', 'ui-icon ui-icon-sm')}<span>${locked ? 'PRO VIP EXCLUSIVE' : 'PRO VIP UNLOCKED'}</span></span>` : `<span class="tier-badge tier-${sk.tier}">${sk.isFlagship ? 'FLAGSHIP ' : ''}${sk.tier}</span>`}
              <span class="id-badge" style="color:var(--gold);">${escapeHtml(dom.nameVi)}</span>
              ${sk.hasPromptPack ? `<span class="prompt-pack-pill">Kèm Bộ 3 Siêu Prompt</span>` : ''}
              <span class="id-badge">${sk.version} • ${sk.words.toLocaleString()} từ</span>
            </div>
            <h1 class="detail-title">${escapeHtml(sk.title)}</h1>
            <p class="detail-summary">${escapeHtml(sk.summary)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--text-muted);">TOOLCHAIN:</span>
              <span class="compat-pill">${escapeHtml(sk.toolchain)}</span>
              <span class="compat-pill" style="display:inline-flex; align-items:center; gap:5px;">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${liveR.rating}/5 (${liveR.count} đánh giá • ${formatCompact(sk.installs)} lượt cài)</span></span>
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
                <h4>${iconSvg(locked ? 'lock' : 'bolt', 'ui-icon')}<span>${locked ? 'Mở Khóa PRO VIP' : 'Tự Động Cài Cho AI'}</span></h4>
                <p style="font-size:0.81rem; color:var(--text-secondary);">${locked ? 'Ấn phẩm PRO VIP yêu cầu nhập mã kích hoạt 1 lần để mở khóa tải xuống & cài đặt tự động.' : 'Mở hướng dẫn cài nhanh hoặc xuất lệnh tự động ghi <code>SKILL.md</code> cho <strong>Antigravity, Gemini, Claude &amp; Cursor</strong>.'}</p>
                <button class="btn-primary btn-full shimmer-btn" id="sideAutoInstallBtn" style="height:44px; font-size:0.84rem;">${iconSvg(locked ? 'key' : 'terminal', 'ui-icon ui-icon-sm')}<span>${locked ? 'Nhập Mã Kích Hoạt VIP' : 'Tự Động Cài Antigravity / Gemini'}</span></button>
                <button class="btn-contrast btn-full" id="sideCopyMdBtn" style="height:42px; font-size:0.83rem;">${iconSvg(locked ? 'message' : 'copy', 'ui-icon ui-icon-sm')}<span>${locked ? 'Mua Mã Qua Zalo 0969.283.163' : 'Copy Full SKILL.md'}</span></button>
              </div>

              <div class="sidebar-panel">
                <h4>${iconSvg('download', 'ui-icon')}<span>Tải Tệp Trực Tiếp</span></h4>
                <button class="btn-sm-gold btn-full" id="sideDlMd">${iconSvg(locked ? 'lock' : 'file', 'ui-icon ui-icon-sm')}<span>${locked ? 'Tải File SKILL.md (VIP)' : 'Tải File SKILL.md'}</span></button>
                <button class="btn-sm-outline btn-full" id="sideDlPs1">${iconSvg(locked ? 'lock' : 'download', 'ui-icon ui-icon-sm')}<span>Installer Windows (.ps1)</span></button>
                <button class="btn-sm-outline btn-full" id="sideDlSh">${iconSvg(locked ? 'lock' : 'download', 'ui-icon ui-icon-sm')}<span>Installer Mac/Linux (.sh)</span></button>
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

          ${renderReviewsStudioHtml(sk)}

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

      const requireUnlock = (fn) => {
        if (locked) {
          openVipModal();
          showProNotification({ kicker: 'PRO VIP LOCKED', title: 'Cần nhập Mã Kích Hoạt VIP để tải ấn phẩm này', meta: `Liên hệ Zalo ${ZALO_DISPLAY} để nhận mã chính hãng`, icon: 'lock' });
          return;
        }
        fn();
      };

      $('sideAutoInstallBtn').onclick = () => requireUnlock(() => openAutoInstallModal([sk]));
      $('sideCopyMdBtn').onclick = () => {
        if (locked) { window.open(ZALO_URL, '_blank', 'noopener'); return; }
        copyText(fullMd, `Đã copy full SKILL.md (${sk.id})`, `Đường dẫn cài: ~/.gemini/config/skills/${sk.slug}/SKILL.md`);
      };
      $('sideDlMd').onclick = () => requireUnlock(() => downloadFile(`${sk.slug}-SKILL.md`, fullMd, 'text/markdown;charset=utf-8', `Lưu vào ~/.gemini/config/skills/${sk.slug}/SKILL.md`));
      $('sideDlPs1').onclick = () => requireUnlock(() => downloadFile(`install-${sk.slug}.ps1`, buildInstallerScript([sk], state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', 'Chạy bằng PowerShell để tự cài'));
      $('sideDlSh').onclick = () => requireUnlock(() => downloadFile(`install-${sk.slug}.sh`, buildInstallerScript([sk], state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', 'Chạy bash trên macOS/Linux'));
      $('sideStackBtn').onclick = () => requireUnlock(() => { toggleStack(sk.id); renderDedicatedPage(); });
      $('sideSaveBtn').onclick = () => { toggleSave(sk.id); renderDedicatedPage(); };
      $('sideOpenGuideBtn').onclick = navigateToGuide;

      const inlineCopyAuto = $('inlineCopyAutoBtn');
      if (inlineCopyAuto) inlineCopyAuto.onclick = () => requireUnlock(() => copyText(buildAutoInstallPrompt([sk], state.installPageTarget), `Đã copy Lệnh Tự Động Cài (${state.installPageTarget.toUpperCase()})`));
      const inlineSendGem = $('inlineSendGeminiBtn');
      if (inlineSendGem) inlineSendGem.onclick = () => requireUnlock(async () => {
        await copyText(buildAutoInstallPrompt([sk], 'gemini'), 'Đã copy lệnh nạp Skill & mở Google Gemini!', 'Nhấn Ctrl + V → Enter trong cửa sổ Gemini');
        window.open('https://gemini.google.com/app', '_blank', 'noopener');
      });
      const inlinePs1 = $('inlineDlPs1Btn');
      if (inlinePs1) inlinePs1.onclick = () => requireUnlock(() => downloadFile(`install-${sk.slug}.ps1`, buildInstallerScript([sk], state.installPageTarget === 'gemini' ? 'antigravity' : state.installPageTarget, 'ps1')));
      const inlineSh = $('inlineDlShBtn');
      if (inlineSh) inlineSh.onclick = () => requireUnlock(() => downloadFile(`install-${sk.slug}.sh`, buildInstallerScript([sk], state.installPageTarget === 'gemini' ? 'antigravity' : state.installPageTarget, 'sh')));

      const copyCodeBtn = $('copyCodeSnippetBtn');
      if (copyCodeBtn) copyCodeBtn.onclick = () => copyText($('codeSnippetPre').textContent, 'Đã copy đoạn mã thực chiến!');
      const copyRawBtn = $('copyRawMdBtn');
      if (copyRawBtn) copyRawBtn.onclick = () => copyText(fullMd, `Đã copy full SKILL.md (${sk.id})`);
      const copyVerifyBtn = $('copyVerifyPromptBtn');
      if (copyVerifyBtn) copyVerifyBtn.onclick = () => copyText($('verifyPromptPre').textContent, 'Đã copy Prompt Test Kiểm Chứng AI!');
      shell.querySelectorAll('[data-copy-comp]').forEach((b) => {
        b.onclick = () => copyText(compPrompts[Number(b.dataset.copyComp)].body, 'Đã copy Studio Prompt đi kèm!');
      });
      bindReviewsStudio(shell, sk);
      observeScrollReveals();
      return;
    }

    if (type === 'prompt') {
      const pr = PROMPT_MAP.get(id);
      if (!pr) return navigateToCatalog('prompts');
      const locked = isItemLocked(pr);
      const liveText = renderFullPrompt(pr, state.promptVars);
      const related = ALL_PROMPTS.filter((x) => x.domain === pr.domain && x.id !== pr.id).slice(0, 3);
      const liveR = getLiveRatingInfo(pr);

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

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="id-badge">${pr.id}</span>
              ${pr.isVip ? `<span class="access-pill ${locked ? 'vip' : 'vip-unlocked'}">${iconSvg(locked ? 'lock' : 'unlock', 'ui-icon ui-icon-sm')}<span>${locked ? 'PRO VIP PROMPT' : 'PRO VIP UNLOCKED'}</span></span>` : `<span class="tier-badge tier-${pr.tier}">${pr.tier} STUDIO PROMPT</span>`}
              <span class="id-badge" style="color:var(--gold);">${escapeHtml(pr.domainNameVi)}</span>
              <span class="id-badge">Mode: ${escapeHtml(pr.mode)}</span>
              <span class="compat-pill" style="display:inline-flex; align-items:center; gap:5px;">${iconSvg('star', 'ui-icon ui-icon-sm')}<span>${liveR.rating}/5 (${liveR.count})</span></span>
            </div>
            <h1 class="detail-title">${escapeHtml(pr.title)}</h1>
            <p class="detail-summary">${escapeHtml(pr.summary)}</p>
          </div>

          <div class="detail-layout">
            <div class="detail-main-card">
              <div class="detail-content-pad">
                ${locked ? renderVipLockGate(pr) : `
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
                `}
              </div>
            </div>

            <aside class="detail-sidebar">
              <div class="sidebar-panel gold-outline">
                <h4>${iconSvg(locked ? 'lock' : 'bolt', 'ui-icon')}<span>${locked ? 'Mở Khóa PRO VIP' : 'Dùng Ngay Trên AI'}</span></h4>
                <p style="font-size:0.8rem; color:var(--text-secondary);">${locked ? 'Prompt PRO VIP 9 tầng bao gồm Double-Pass Mastering & bộ Test QA tự động.' : 'Prompt đã tích hợp sẵn Hợp đồng đầu ra, tiêu chuẩn thẩm mỹ, mã tham chiếu và cổng chặn lỗi 5 điểm.'}</p>
                <button class="btn-primary btn-full shimmer-btn" id="prCopyBtn" style="height:44px;">${iconSvg(locked ? 'key' : 'copy', 'ui-icon ui-icon-sm')}<span>${locked ? 'Nhập Mã Kích Hoạt VIP' : 'Copy Studio Mega-Prompt'}</span></button>
                <button class="btn-contrast btn-full" id="prSendGeminiBtn" style="height:42px;">${iconSvg(locked ? 'message' : 'external', 'ui-icon ui-icon-sm')}<span>${locked ? 'Mua Mã Qua Zalo 0969.283.163' : 'Copy & Mở Google Gemini'}</span></button>
                <button class="btn-sm-outline btn-full" id="prDownloadBtn">${iconSvg(locked ? 'lock' : 'download', 'ui-icon ui-icon-sm')}<span>Tải File Prompt (.md)</span></button>
              </div>
            </aside>
          </div>

          ${renderReviewsStudioHtml(pr)}

          <div style="margin-top:42px;">
            <h3 class="section-title" style="margin-bottom:16px;">Studio Prompts Liên Quan</h3>
            <div class="cards-grid">${related.map((r) => renderItemCard({ type: 'prompt', item: r })).join('')}</div>
          </div>
        </div>
      `;

      $('backPromptLink').onclick = () => navigateToCatalog('prompts');
      $('backPromptBtn').onclick = () => navigateToCatalog('prompts');
      if (!locked) {
        shell.querySelectorAll('input[data-varkey]').forEach((inp) => {
          inp.addEventListener('input', (e) => {
            state.promptVars[e.target.dataset.varkey] = e.target.value;
            $('livePromptViewer').textContent = renderFullPrompt(pr, state.promptVars);
          });
        });
      }
      $('prCopyBtn').onclick = () => {
        if (locked) return openVipModal();
        copyText(renderFullPrompt(pr, state.promptVars), `Đã copy Studio Mega-Prompt ${pr.id}!`);
      };
      $('prSendGeminiBtn').onclick = async () => {
        if (locked) { window.open(ZALO_URL, '_blank', 'noopener'); return; }
        await copyText(renderFullPrompt(pr, state.promptVars), `Đã copy ${pr.id} & mở Google Gemini!`, 'Dán (Ctrl + V) và nhấn Enter trong cửa sổ Gemini');
        window.open('https://gemini.google.com/app', '_blank', 'noopener');
      };
      $('prDownloadBtn').onclick = () => {
        if (locked) return openVipModal();
        downloadFile(`${pr.slug}.md`, renderFullPrompt(pr, state.promptVars), 'text/markdown;charset=utf-8');
      };
      bindReviewsStudio(shell, pr);
      observeScrollReveals();
      return;
    }

    if (type === 'community') {
      const user = getCurrentUser();
      shell.innerHTML = `
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="commBackLink" style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Trang Chủ APEXFORGE</span></span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">CỘNG ĐỒNG ĐÁNH GIÁ &amp; GÓP Ý</span>
            </div>
            <button class="mini-btn" id="commBackBtn">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Quay Lại Thư Viện</span></button>
          </div>

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="tier-badge tier-APEX">COMMUNITY HUB</span>
              <span class="id-badge" style="color:var(--gold);">${state.communityPosts.length} Bài Đóng Góp &amp; Đề Xuất</span>
            </div>
            <h1 class="detail-title">Cộng Đồng Đánh Giá, Góp Ý &amp; Đề Xuất Skill Mới</h1>
            <p class="detail-summary">Tạo tài khoản thành viên để bình chọn đề xuất, góp ý cải thiện chất lượng Prompt/Skill hoặc đặt yêu cầu bộ kỹ năng mới trực tiếp cho đội ngũ APEXFORGE.</p>
          </div>

          <div class="community-grid">
            <div class="sidebar-panel gold-outline" style="position:sticky; top:92px;">
              <h4>${iconSvg('message', 'ui-icon')}<span>Gửi Góp Ý / Đề Xuất Mới</span></h4>
              ${!user ? `
                <p style="font-size:0.84rem; color:var(--text-secondary);">Đăng nhập hoặc tạo tài khoản miễn phí trong 5 giây để gửi góp ý và nhận huy hiệu thành viên.</p>
                <button class="btn-primary btn-full shimmer-btn" id="commSignInBtn">${iconSvg('user', 'ui-icon ui-icon-sm')}<span>Đăng Nhập / Tạo Tài Khoản</span></button>
              ` : `
                <form id="commPostForm">
                  <div class="form-field">
                    <label for="commCat">Phân loại</label>
                    <select id="commCat" class="form-input">
                      <option value="Đề xuất Skill mới">Đề xuất Skill mới</option>
                      <option value="Đánh giá chất lượng">Đánh giá chất lượng</option>
                      <option value="Góp ý giao diện">Góp ý giao diện</option>
                      <option value="Báo lỗi kỹ thuật">Báo lỗi kỹ thuật</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="commTitle">Tiêu đề ngắn gọn</label>
                    <input id="commTitle" class="form-input" type="text" required placeholder="VD: Thêm bộ Skill After Effects + Roblox VFX..." />
                  </div>
                  <div class="form-field">
                    <label for="commBody">Nội dung chi tiết</label>
                    <textarea id="commBody" class="form-textarea" required placeholder="Mô tả chi tiết nhu cầu hoặc góp ý của bạn..."></textarea>
                  </div>
                  <button type="submit" class="btn-primary btn-full shimmer-btn" style="height:42px;">${iconSvg('message', 'ui-icon ui-icon-sm')}<span>Đăng Góp Ý Lên Cộng Đồng</span></button>
                </form>
              `}
            </div>

            <div class="review-list">
              ${state.communityPosts.map((p) => {
                const voted = state.upvotedIds.has(p.id);
                return `
                  <article class="review-item" style="background:var(--bg-card); padding:18px 20px;">
                    <div class="review-item-top">
                      <div class="review-author">
                        <span class="user-avatar-chip">${escapeHtml((p.author || 'U').charAt(0).toUpperCase())}</span>
                        <span>${escapeHtml(p.author)}</span>
                        <span class="tier-badge ${p.role === 'PRO VIP' ? 'tier-APEX' : 'tier-PRO'}" style="font-size:0.6rem;">${escapeHtml(p.role)}</span>
                        <span class="id-badge">${escapeHtml(p.cat)}</span>
                      </div>
                      <button class="upvote-btn ${voted ? 'voted' : ''}" data-upvote="${p.id}">
                        ${iconSvg('thumbsUp', 'ui-icon ui-icon-sm')}
                        <span>${p.votes}</span>
                      </button>
                    </div>
                    <h4 style="font-family:var(--font-display); font-size:1.02rem; font-weight:800;">${escapeHtml(p.title)}</h4>
                    <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.58;">${escapeHtml(p.body)}</p>
                    <div style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(p.date)}</div>
                  </article>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
      $('commBackLink').onclick = () => navigateToCatalog('skills');
      $('commBackBtn').onclick = () => navigateToCatalog('skills');
      const cs = $('commSignInBtn');
      if (cs) cs.onclick = () => openAuthModal('register');
      const cf = $('commPostForm');
      if (cf) {
        cf.onsubmit = (e) => {
          e.preventDefault();
          const title = ($('commTitle').value || '').trim();
          const bodyText = ($('commBody').value || '').trim();
          if (title.length < 4 || bodyText.length < 8) {
            return showProNotification({ kicker: 'VALIDATION', title: 'Vui lòng nhập đầy đủ tiêu đề và nội dung góp ý', icon: 'message' });
          }
          state.communityPosts.unshift({
            id: 'FB-' + Date.now(),
            author: user.name,
            role: isVipUnlocked() ? 'PRO VIP' : 'MEMBER',
            cat: $('commCat').value,
            title,
            body: bodyText,
            votes: 1,
            date: 'Vừa xong'
          });
          safeSaveJson('apexforge_community_v7', state.communityPosts);
          syncAccountAndVipNav();
          showProNotification({ kicker: 'FEEDBACK POSTED', title: 'Đã đăng góp ý của bạn lên cộng đồng!', icon: 'check' });
          renderDedicatedPage();
        };
      }
      shell.querySelectorAll('[data-upvote]').forEach((btn) => {
        btn.onclick = () => {
          const pid = btn.dataset.upvote;
          const post = state.communityPosts.find((x) => x.id === pid);
          if (!post) return;
          if (state.upvotedIds.has(pid)) {
            state.upvotedIds.delete(pid);
            post.votes = Math.max(0, post.votes - 1);
          } else {
            state.upvotedIds.add(pid);
            post.votes += 1;
          }
          safeSaveSet('apexforge_upvotes_v7', state.upvotedIds);
          safeSaveJson('apexforge_community_v7', state.communityPosts);
          renderDedicatedPage();
        };
      });
      return;
    }

    if (type === 'kit') {
      const kit = KIT_MAP.get(id);
      if (!kit) return navigateToCatalog('installers');
      const skills = kit.skillIds.map((sid) => SKILL_MAP.get(sid)).filter(Boolean);
      const unlockedSkills = skills.filter((s) => !isItemLocked(s));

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
          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="id-badge">${kit.id}</span>
              <span class="tier-badge tier-${kit.tier}">${kit.tier} BUNDLE</span>
              <span class="id-badge" style="color:var(--gold);">${skills.length} Skills Thực Chiến</span>
            </div>
            <h1 class="detail-title">${escapeHtml(kit.title)}</h1>
            <p class="detail-summary">${escapeHtml(kit.desc)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button class="btn-primary" id="kitPageAutoBtn">${iconSvg('bolt', 'ui-icon ui-icon-sm')}<span>Tự Động Cài Cho Antigravity / Gemini</span></button>
              <button class="btn-contrast" id="kitPagePs1Btn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Bộ Cài Windows (.ps1)</span></button>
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
      $('kitPageAutoBtn').onclick = () => openAutoInstallModal(unlockedSkills);
      $('kitPagePs1Btn').onclick = () => downloadFile(`apexforge-${kit.id.toLowerCase()}.ps1`, buildInstallerScript(unlockedSkills, state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', `Gồm ${unlockedSkills.length} skills đã mở khóa`);
      $('kitPageShBtn').onclick = () => downloadFile(`apexforge-${kit.id.toLowerCase()}.sh`, buildInstallerScript(unlockedSkills, state.stackPlatform, 'sh'), 'text/plain;charset=utf-8', `Gồm ${unlockedSkills.length} skills đã mở khóa`);
      $('kitPageMdBtn').onclick = () => downloadFile(`apexforge-${kit.id.toLowerCase()}.md`, unlockedSkills.map((s) => renderFullSkillMarkdown(s)).join('\n\n===\n\n'), 'text/markdown;charset=utf-8');
      observeScrollReveals();
      return;
    }

    if (type === 'guide') {
      const antigravityCmdPrompt = `Hãy tự động cài bộ skill sau vào hệ thống Antigravity của tôi:
1. Tạo thư mục: C:\\Users\\$env:USERNAME\\.gemini\\config\\skills\\<ten-skill>
2. Ghi toàn bộ nội dung SKILL.md bên dưới vào tệp SKILL.md (mã hóa UTF-8).
3. Đọc lại phần YAML frontmatter để xác nhận hợp lệ và liệt kê 4 Siêu Lệnh (/command) sẵn sàng sử dụng!

[DÁN NỘI DUNG SKILL.MD TỪ APEXFORGE VÀO ĐÂY]`;

      const geminiGemPrompt = `Bạn là trợ lý chuyên gia được trang bị bộ kỹ năng chuẩn APEXFORGE V6.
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
        <div class="container page-enter">
          <div class="breadcrumb-bar">
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" id="guideBackLink" style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Trang Chủ APEXFORGE</span></span>
              <span>/</span>
              <span style="color:var(--gold); font-weight:700;">HƯỚNG DẪN CÀI ĐẶT &amp; KIỂM CHỨNG AI</span>
            </div>
            <button class="mini-btn" id="guideBackBtn">${iconSvg('arrowLeft', 'ui-icon ui-icon-sm')}<span>Quay Lại Thư Viện</span></button>
          </div>

          <div class="detail-hero-card">
            <div class="card-badges">
              <span class="tier-badge tier-APEX">OFFICIAL SETUP MANUAL</span>
              <span class="id-badge" style="color:var(--gold);">Antigravity • Gemini • Claude • Cursor • ChatGPT</span>
            </div>
            <h1 class="detail-title">Hướng Dẫn Cài Skill Tự Động &amp; Viết Prompt Cho Từng AI</h1>
            <p class="detail-summary">Làm đúng hướng dẫn dưới đây để AI nạp vĩnh viễn tệp <code>SKILL.md</code> vào hệ thống, tự kích hoạt khi bạn ra lệnh và kiểm chứng 100% chất lượng thực thi bằng <strong>Prompt Test</strong>.</p>
          </div>

          <div class="guide-grid">
            <div class="guide-card featured-guide">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">01</span>
                <span class="tier-badge tier-APEX">ANTIGRAVITY (KHUYÊN DÙNG)</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Tự Động Vào Antigravity</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Cách A — Ngay trong trang Skill:</strong> Bấm nút <strong>Cài AI</strong> trên thẻ Skill → chuyển thẳng tới tab <em>Cài Đặt AI &amp; Hướng Dẫn</em> → Copy lệnh tự động → Dán vào Antigravity để AI tự ghi <code>C:\\Users\\&lt;Tên&gt;\\.gemini\\config\\skills\\&lt;slug&gt;\\SKILL.md</code>.</p>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Cách B — Chạy <code>.ps1</code> 1-Click trên Windows:</strong></p>
              <pre class="spec-viewer" style="padding:12px 14px;">powershell -ExecutionPolicy Bypass -File .\\install-skill.ps1</pre>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt mẫu ra lệnh cho Antigravity tự cài:</strong>
                <button class="mini-btn" id="copyGuideAgy">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(antigravityCmdPrompt)}</pre>
            </div>

            <div class="guide-card featured-guide">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">02</span>
                <span class="tier-badge tier-MASTER">GOOGLE GEMINI / GEMS</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.22rem;">Cài Vào Google Gemini (Web &amp; Gems)</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Dùng vĩnh viễn:</strong> Mở <a href="https://gemini.google.com/gems/create" target="_blank" rel="noopener" style="color:var(--gold); text-decoration:underline;">Gemini Gem Manager</a> → Tạo Gem mới → Dán toàn bộ nội dung <code>SKILL.md</code> vào ô <strong>Instructions</strong> → Lưu lại.</p>
              <p style="font-size:0.86rem; color:var(--text-secondary);"><strong>Nạp tức thì 1 giây:</strong> Chọn tab <em>GEMINI</em> trong trang Skill → bấm <strong>Copy Lệnh Nạp &amp; Mở Google Gemini</strong> rồi nhấn <code>Ctrl + V → Enter</code>.</p>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt mẫu nạp Skill vào Gemini:</strong>
                <button class="mini-btn" id="copyGuideGemini">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button>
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
                <li><strong>Claude Code:</strong> Đặt vào <code>~/.claude/skills/&lt;slug&gt;/SKILL.md</code> (hoặc chọn target <em>Claude Code</em> để xuất <code>.ps1</code> / <code>.sh</code> đúng đường dẫn).</li>
                <li><strong>Cursor IDE:</strong> Đặt vào <code>.cursor/rules/&lt;slug&gt;.mdc</code> trong thư mục dự án của bạn.</li>
                <li><strong>ChatGPT (Projects / Custom GPT):</strong> Tải file <code>SKILL.md</code> rồi upload vào <em>Project Files / Knowledge</em>.</li>
              </ul>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong style="font-size:0.82rem; color:var(--gold);">Prompt ra lệnh Claude / Cursor tự ghi file:</strong>
                <button class="mini-btn" id="copyGuideClaude">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Prompt</span></button>
              </div>
              <pre class="spec-viewer" style="padding:12px 14px; font-size:0.76rem;">${escapeHtml(claudeCursorPrompt)}</pre>
            </div>

            <div class="guide-card">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="step-num-badge">04</span>
                <span class="tier-badge tier-APEX">XÁC THỰC 100% CHẠY THẬT</span>
              </div>
              <h3 style="font-family:var(--font-display); font-size:1.18rem;">Cách Test Chứng Minh AI Đã Học Skill Thật</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);">Sau khi cài xong, dán chính xác <strong>Prompt Kiểm Chứng</strong> bên dưới — AI phải trích đúng tên, phiên bản, 4 Siêu Lệnh và chạy ra code thật không placeholder:</p>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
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
          <button class="btn-primary" id="aiDispatchGeminiBtn">${iconSvg('external', 'ui-icon ui-icon-sm')}<span>Copy &amp; Gửi Sang Google Gemini</span></button>
        ` : `
          <button class="btn-primary" id="aiCopyDispatchBtn">${iconSvg('copy', 'ui-icon ui-icon-sm')}<span>Copy Lệnh Tự Động Cài (${autoInstallTarget.toUpperCase()})</span></button>
        `}
        <button class="btn-contrast" id="aiDlPs1DispatchBtn">${iconSvg('download', 'ui-icon ui-icon-sm')}<span>Tải Auto-Installer Windows (.ps1)</span></button>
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
    safeSaveSet('apexforge_stack_v7', state.stackIds);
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
      showProNotification({ kicker: 'SAVED TO VAULT', title: `Đã lưu ${id} vào kho cá nhân`, icon: 'bookmark' });
    }
    safeSaveSet('apexforge_saved_v7', state.savedIds);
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
    state.access = 'all';
    state.tier = 'all';
    state.compat = 'all';
    state.sort = 'featured';
    state.query = '';
    state.page = 1;
    $('searchInput').value = '';
    $('accessFilter').value = 'all';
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
      else if (v === 'community') navigateToCommunity();
      else navigateToCatalog(v, false);
    });
  });

  $('ctaExploreSkills').addEventListener('click', () => navigateToCatalog('skills', true));
  $('ctaExplorePrompts').addEventListener('click', () => navigateToCatalog('prompts', true));
  $('ctaOpenVip').addEventListener('click', openVipModal);
  $('openVipModalBtn').addEventListener('click', openVipModal);
  $('accountNavBtn').addEventListener('click', () => openAuthModal('login'));
  $('closeAuthModalBtn').addEventListener('click', closeAuthModal);
  $('authModal').addEventListener('click', (e) => { if (e.target === $('authModal')) closeAuthModal(); });
  $('closeVipModalBtn').addEventListener('click', closeVipModal);
  $('vipModal').addEventListener('click', (e) => { if (e.target === $('vipModal')) closeVipModal(); });

  // Hyper-Animated Zalo Concierge Dock Interactions
  const zaloDock = $('zaloDock');
  const zaloFab = $('zaloFabBtn');
  if (zaloDock && zaloFab) {
    zaloFab.addEventListener('click', () => {
      const open = zaloDock.classList.toggle('open');
      $('zaloPopover').setAttribute('aria-hidden', String(!open));
    });
    zaloFab.addEventListener('pointermove', (e) => {
      const r = zaloFab.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
      zaloFab.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 3).toFixed(1)}px, 0) scale(1.03)`;
    });
    zaloFab.addEventListener('pointerleave', () => { zaloFab.style.transform = ''; });
    $('closeZaloPopBtn').addEventListener('click', () => {
      zaloDock.classList.remove('open');
      $('zaloPopover').setAttribute('aria-hidden', 'true');
    });
    $('copyZaloPhoneBtn').addEventListener('click', () => copyText(ZALO_PHONE, `Đã copy Zalo: ${ZALO_DISPLAY}`, 'Liên hệ Zalo để nhận mã kích hoạt PRO VIP'));
    $('zaloOpenVipKeyBtn').addEventListener('click', () => {
      zaloDock.classList.remove('open');
      openVipModal();
    });
  }

  $('accessFilter').addEventListener('change', (e) => { state.access = e.target.value; state.page = 1; renderCatalog(); });
  $('quickFilterVipBtn').addEventListener('click', () => {
    state.access = state.access === 'vip' ? 'all' : 'vip';
    $('accessFilter').value = state.access;
    state.page = 1;
    renderCatalog();
  });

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
    } else if (action === 'open-vip') {
      openVipModal();
    } else if (action === 'save') {
      toggleSave(id);
    } else if (action === 'copy') {
      if (type === 'prompt') {
        const pr = PROMPT_MAP.get(id);
        if (pr) {
          if (isItemLocked(pr)) return openVipModal();
          copyText(renderFullPrompt(pr), `Đã copy Studio Mega-Prompt ${pr.id}!`);
        }
      }
    } else if (action.startsWith('kit-')) {
      const kit = KIT_MAP.get(id);
      if (!kit) return;
      const skills = kit.skillIds.map((sid) => SKILL_MAP.get(sid)).filter((s) => s && !isItemLocked(s));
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
    safeSaveSet('apexforge_stack_v6', state.stackIds);
    updateCounters();
    renderDrawer();
    if (state.route.type === 'catalog') renderCatalog();
    showProNotification({ kicker: 'STACK CLEARED', title: 'Đã làm sạch Bộ Cài Của Tôi', icon: 'check' });
  });

  $('quickAddPageBtn').addEventListener('click', () => {
    let added = 0;
    state.currentPageItems.forEach(({ type, item }) => {
      if (type === 'skill' && !isItemLocked(item)) { state.stackIds.add(item.id); added++; }
    });
    if (!added) return showProNotification({ kicker: 'NOTICE', title: 'Chuyển sang tab Thư Viện Skills (hoặc mở khóa VIP) để thêm hàng loạt!', icon: 'bolt' });
    safeSaveSet('apexforge_stack_v7', state.stackIds);
    updateCounters();
    renderCatalog();
    showProNotification({ kicker: 'BATCH ADDED', title: `Đã thêm ${added} skills trên trang này vào Bộ Cài`, meta: `Tổng cộng ${state.stackIds.size} skills`, icon: 'bolt' });
  });

  $('exportCatalogJsonBtn').addEventListener('click', () => {
    const payload = {
      brand: 'APEXFORGE V7',
      exportedAt: new Date().toISOString(),
      totals: { skills: ALL_SKILLS.length, prompts: ALL_PROMPTS.length, installerKits: INSTALLER_KITS.length, domains: DOMAINS.length },
      skills: ALL_SKILLS.map(({ id, slug, domain, tier, isVip, title, version, words, hasPromptPack }) => ({ id, slug, domain, tier, isVip: Boolean(isVip), title, version, words, hasPromptPack })),
      prompts: ALL_PROMPTS.map(({ id, slug, domain, tier, isVip, mode, title, words }) => ({ id, slug, domain, tier, isVip: Boolean(isVip), mode, title, words }))
    };
    downloadFile('apexforge-v7-full-index.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8', `Toàn bộ mục lục ${ALL_SKILLS.length.toLocaleString()} Skills & ${ALL_PROMPTS.length.toLocaleString()} Prompts`);
  });

  $('footerGuideBtn').addEventListener('click', navigateToGuide);
  $('footerDownloadStarterBtn').addEventListener('click', () => {
    const starter = ALL_SKILLS.filter((s) => s.tier === 'APEX' && !s.isVip).slice(0, 30);
    downloadFile('apexforge-v7-starter-30-free-apex-skills.ps1', buildInstallerScript(starter, state.stackPlatform, 'ps1'), 'text/plain;charset=utf-8', '30 Free APEX Skills tinh hoa kèm Siêu Lệnh');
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
    showProNotification({ kicker: 'THEME ENGINE', title: state.theme === 'light' ? 'Ivory Gold Mode (Giao Diện Sáng)' : 'Obsidian Gold Mode (Giao Diện Tối)', icon: 'check' });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.route.type !== 'catalog') navigateToCatalog('skills', true);
      setTimeout(() => { $('searchInput').focus(); $('searchInput').select(); }, 80);
    } else if (e.key === 'Escape') {
      if ($('autoInstallModal').classList.contains('open')) closeAutoInstallModal();
      if ($('authModal').classList.contains('open')) closeAuthModal();
      if ($('vipModal').classList.contains('open')) closeVipModal();
      if ($('stackDrawer').classList.contains('open')) $('stackDrawer').classList.remove('open');
      if (zaloDock) zaloDock.classList.remove('open');
    }
  });

  window.__APEXFORGE__ = {
    getStats: () => ({
      version: 'V7',
      skills: ALL_SKILLS.length,
      prompts: ALL_PROMPTS.length,
      vipSkills: ALL_SKILLS.filter((s) => s.isVip).length,
      vipPrompts: ALL_PROMPTS.filter((p) => p.isVip).length,
      kits: INSTALLER_KITS.length,
      domains: DOMAINS.length,
      flagships: FLAGSHIP_SKILLS.length,
      vipUnlocked: isVipUnlocked()
    }),
    sha256: sha256HexSync
  };

  /* ==================== INIT ==================== */
  applyTheme();
  updateCounters();
  applyLang();
  runPreloader();
  if (window.location.hash) handleHashChange();
})();
