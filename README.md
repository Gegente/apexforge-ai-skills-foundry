# APEXFORGE V6 — 3,220 Individual AI Skills & 2,010 Studio Mega-Prompts Foundry

[![Live Demo](https://img.shields.io/badge/Live_Demo-APEXFORGE_V6-C89200?style=for-the-badge)](https://apexforge-foundry.vercel.app)
[![Skills](https://img.shields.io/badge/Individual_Skills-3,220-0B0B0F?style=for-the-badge)](#24-domains-catalog)
[![Prompts](https://img.shields.io/badge/Studio_Prompts-2,010-FFFFFF?style=for-the-badge)](#24-domains-catalog)

**Website Live (Vercel HTTPS — Light Mode Studio):** https://apexforge-foundry.vercel.app

Kho tài nguyên AI toàn diện theo phong cách **Light Studio (Trắng Ngà × Đen Obsidian × Vàng Hoàng Kim)** với **3,220 bộ Skill tách riêng thành 3,220 tệp `SKILL.md` độc lập** trực tiếp trong cây thư mục `skills/<domain>/<slug>/SKILL.md`, đi kèm **2,010 Siêu Mega-Prompts chuẩn Studio 7 tầng chống lỗi**, **48 Bộ Cài 1-Click**, và trang **Hướng Dẫn Cài Đặt AI** tích hợp trực tiếp trong từng Skill.

---

## Điểm Nâng Cấp Trọng Tâm Ở Phiên Bản V6
1. **3,220 Skill Tách Riêng Biệt 100%**: Mỗi skill là một thư mục riêng `skills/<domain>/<slug>/SKILL.md` sẵn sàng cài thẳng vào Antigravity, Claude Code, Cursor IDE hoặc Google Gemini Gems.
2. **Nâng Cấp Chất Lượng Prompt & Skill Chuẩn Studio (Zero-Bug)**: Mọi Mega-Prompt và Skill đều có Khế ước Thành phẩm (Deliverable Contract), Tiêu chuẩn Thẩm mỹ & Hằng số Vàng, Neo mã nguồn chạy thật, Bẫy lỗi nghiêm trọng phải chặn và Cổng Tự Kiểm Định 5 Điểm bắt buộc (>= 9.5/10).
3. **Giao Diện Sáng Mặc Định + 100% Icon SVG Có Viền (0 Emoji) + Favicon Riêng**: Bố cục thẻ sản phẩm tinh gọn, bấm **Cài AI** chuyển thẳng tới tab *Cài Đặt AI & Hướng Dẫn* trong trang Full Skill.

---

## Tải Trọn Bộ Gói Nén 5,230 Tệp Rời (Release v6.0.0)
- Tải trực tiếp file ZIP chứa toàn bộ 3,220 tệp `SKILL.md` + 2,010 tệp Prompt `.md` rời tại **[Releases v6.0.0](https://github.com/Gegente/apexforge-ai-skills-foundry/releases/tag/v6.0.0)**.
- Hoặc tự sinh cục bộ bằng PowerShell:
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\export_github_repo.ps1
  ```

---

## Cấu Trúc Kho Lưu Trữ
- `index.html` / `apexforge.html` — Web App APEXFORGE V6 độc lập 100%
- `skills/<domain>/<slug>/SKILL.md` — **3,220 bộ AI Skill tách riêng biệt** theo 24 lĩnh vực
- `prompts-catalog/<domain>-prompts.md` — **2,010 Studio Mega-Prompts** chuẩn 7 tầng
- `src/` — Mã nguồn sạch (`template.html`, `styles.css`, `data_flagship.js`, `data_catalog.js`, `app.js`)

---

## 24 Domains Catalog

| Lĩnh Vực (Domain) | Thư Mục Skills Riêng Biệt (3,220) | Kho Studio Mega-Prompts (2,010) |
| :--- | :---: | :---: |
| **3d** | [140 riêng biệt](skills/3d) | [90 Prompts](prompts-catalog/3d-prompts.md) |
| **agents** | [170 riêng biệt](skills/agents) | [110 Prompts](prompts-catalog/agents-prompts.md) |
| **animation** | [220 riêng biệt](skills/animation) | [140 Prompts](prompts-catalog/animation-prompts.md) |
| **architecture** | [70 riêng biệt](skills/architecture) | [40 Prompts](prompts-catalog/architecture-prompts.md) |
| **audio** | [110 riêng biệt](skills/audio) | [70 Prompts](prompts-catalog/audio-prompts.md) |
| **business** | [80 riêng biệt](skills/business) | [45 Prompts](prompts-catalog/business-prompts.md) |
| **creative** | [80 riêng biệt](skills/creative) | [55 Prompts](prompts-catalog/creative-prompts.md) |
| **data** | [130 riêng biệt](skills/data) | [80 Prompts](prompts-catalog/data-prompts.md) |
| **devops** | [100 riêng biệt](skills/devops) | [65 Prompts](prompts-catalog/devops-prompts.md) |
| **ecommerce** | [80 riêng biệt](skills/ecommerce) | [45 Prompts](prompts-catalog/ecommerce-prompts.md) |
| **education** | [80 riêng biệt](skills/education) | [50 Prompts](prompts-catalog/education-prompts.md) |
| **finance** | [90 riêng biệt](skills/finance) | [50 Prompts](prompts-catalog/finance-prompts.md) |
| **gamedev** | [150 riêng biệt](skills/gamedev) | [95 Prompts](prompts-catalog/gamedev-prompts.md) |
| **image** | [130 riêng biệt](skills/image) | [85 Prompts](prompts-catalog/image-prompts.md) |
| **marketing** | [120 riêng biệt](skills/marketing) | [80 Prompts](prompts-catalog/marketing-prompts.md) |
| **mobile** | [100 riêng biệt](skills/mobile) | [60 Prompts](prompts-catalog/mobile-prompts.md) |
| **powerpoint** | [240 riêng biệt](skills/powerpoint) | [150 Prompts](prompts-catalog/powerpoint-prompts.md) |
| **roblox** | [240 riêng biệt](skills/roblox) | [150 Prompts](prompts-catalog/roblox-prompts.md) |
| **roblox_dev** | [180 riêng biệt](skills/roblox_dev) | [110 Prompts](prompts-catalog/roblox_dev-prompts.md) |
| **robotics** | [70 riêng biệt](skills/robotics) | [40 Prompts](prompts-catalog/robotics-prompts.md) |
| **security** | [90 riêng biệt](skills/security) | [55 Prompts](prompts-catalog/security-prompts.md) |
| **uiux** | [150 riêng biệt](skills/uiux) | [95 Prompts](prompts-catalog/uiux-prompts.md) |
| **video** | [220 riêng biệt](skills/video) | [140 Prompts](prompts-catalog/video-prompts.md) |
| **webdev** | [180 riêng biệt](skills/webdev) | [110 Prompts](prompts-catalog/webdev-prompts.md) |

---

## Cài Nhanh Bất Kỳ Skill Nào
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\<slug>\SKILL.md`
- **Claude Code**: `~/.claude/skills/<slug>/SKILL.md`
- **Cursor IDE**: `.cursor/rules/<slug>.mdc`
- **Google Gemini / Gems**: Dán nội dung `SKILL.md` vào mục *Instructions* khi tạo Gem mới.