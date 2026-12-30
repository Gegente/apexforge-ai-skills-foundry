# APEXFORGE V5 — 3,220+ AI Skills, 2,010+ Super Mega-Prompts & Auto-Install Foundry

[![Live Demo](https://img.shields.io/badge/Live_Demo-APEXFORGE_V5-F5C518?style=for-the-badge)](https://apexforge-foundry.vercel.app)
[![Skills](https://img.shields.io/badge/AI_Skills-3,220+-060608?style=for-the-badge)](#24-domains-catalog)
[![Prompts](https://img.shields.io/badge/Mega_Prompts-2,010+-FFFFFF?style=for-the-badge)](#24-domains-catalog)

**Website Live (Vercel HTTPS):** https://apexforge-foundry.vercel.app

Kho tài nguyên AI toàn diện theo thẩm mỹ **Obsidian Black × Pure White × Imperial Gold**, cung cấp **3,220 bộ Skill thực chiến (SKILL.md)** kèm 4 Siêu Lệnh (/command), **2,010 Siêu Mega-Prompts**, **48 Bộ Cài 1-Click**, nút **Tự Động Cài cho Antigravity & Google Gemini**, và trang **Hướng Dẫn Cài & Kiểm Chứng AI**.

---

## Tải Trọn Bộ 5,230 Tệp Rời (3,220 SKILL.md + 2,010 Prompt .md)
- Tải ngay gói nén đầy đủ tại **[Releases v5.0.0](https://github.com/Gegente/apexforge-ai-skills-foundry/releases/tag/v5.0.0)** (pexforge-github-bundle-3220-skills-2010-prompts.zip).
- Hoặc chạy script sinh trọn bộ 5,230 tệp cục bộ trong 15 giây:
  `powershell
  powershell -ExecutionPolicy Bypass -File .\export_github_repo.ps1
  `

---

## Cấu Trúc Kho Lưu Trữ
- index.html / pexforge.html — Web App độc lập chạy 100% offline & online
- skills/<slug>/SKILL.md — Các bộ Flagship Skill sẵn sàng nạp trực tiếp vào Antigravity / Claude Code / Cursor
- skills-catalog/<domain>-skills.md — Toàn bộ **3,220 bộ AI Skill** phân loại theo 24 lĩnh vực
- prompts-catalog/<domain>-prompts.md — Toàn bộ **2,010 Siêu Mega-Prompts** phân loại theo 24 lĩnh vực
- src/ — Mã nguồn mô-đun sạch (styles.css, 	emplate.html, data_flagship.js, data_catalog.js, pp.js)

---

## 24 Domains Catalog

| Lĩnh Vực (Domain) | Thư Viện Skills (3,220) | Kho Siêu Prompts (2,010) |
| :--- | :---: | :---: |
| **3d** | [140 Skills](skills-catalog/3d-skills.md) | [90 Prompts](prompts-catalog/3d-prompts.md) |
| **agents** | [170 Skills](skills-catalog/agents-skills.md) | [110 Prompts](prompts-catalog/agents-prompts.md) |
| **animation** | [220 Skills](skills-catalog/animation-skills.md) | [140 Prompts](prompts-catalog/animation-prompts.md) |
| **architecture** | [70 Skills](skills-catalog/architecture-skills.md) | [40 Prompts](prompts-catalog/architecture-prompts.md) |
| **audio** | [110 Skills](skills-catalog/audio-skills.md) | [70 Prompts](prompts-catalog/audio-prompts.md) |
| **business** | [80 Skills](skills-catalog/business-skills.md) | [45 Prompts](prompts-catalog/business-prompts.md) |
| **creative** | [80 Skills](skills-catalog/creative-skills.md) | [55 Prompts](prompts-catalog/creative-prompts.md) |
| **data** | [130 Skills](skills-catalog/data-skills.md) | [80 Prompts](prompts-catalog/data-prompts.md) |
| **devops** | [100 Skills](skills-catalog/devops-skills.md) | [65 Prompts](prompts-catalog/devops-prompts.md) |
| **ecommerce** | [80 Skills](skills-catalog/ecommerce-skills.md) | [45 Prompts](prompts-catalog/ecommerce-prompts.md) |
| **education** | [80 Skills](skills-catalog/education-skills.md) | [50 Prompts](prompts-catalog/education-prompts.md) |
| **finance** | [90 Skills](skills-catalog/finance-skills.md) | [50 Prompts](prompts-catalog/finance-prompts.md) |
| **gamedev** | [150 Skills](skills-catalog/gamedev-skills.md) | [95 Prompts](prompts-catalog/gamedev-prompts.md) |
| **image** | [130 Skills](skills-catalog/image-skills.md) | [85 Prompts](prompts-catalog/image-prompts.md) |
| **marketing** | [120 Skills](skills-catalog/marketing-skills.md) | [80 Prompts](prompts-catalog/marketing-prompts.md) |
| **mobile** | [100 Skills](skills-catalog/mobile-skills.md) | [60 Prompts](prompts-catalog/mobile-prompts.md) |
| **powerpoint** | [240 Skills](skills-catalog/powerpoint-skills.md) | [150 Prompts](prompts-catalog/powerpoint-prompts.md) |
| **roblox** | [240 Skills](skills-catalog/roblox-skills.md) | [150 Prompts](prompts-catalog/roblox-prompts.md) |
| **roblox_dev** | [180 Skills](skills-catalog/roblox_dev-skills.md) | [110 Prompts](prompts-catalog/roblox_dev-prompts.md) |
| **robotics** | [70 Skills](skills-catalog/robotics-skills.md) | [40 Prompts](prompts-catalog/robotics-prompts.md) |
| **security** | [90 Skills](skills-catalog/security-skills.md) | [55 Prompts](prompts-catalog/security-prompts.md) |
| **uiux** | [150 Skills](skills-catalog/uiux-skills.md) | [95 Prompts](prompts-catalog/uiux-prompts.md) |
| **video** | [220 Skills](skills-catalog/video-skills.md) | [140 Prompts](prompts-catalog/video-prompts.md) |
| **webdev** | [180 Skills](skills-catalog/webdev-skills.md) | [110 Prompts](prompts-catalog/webdev-prompts.md) |

---

## Cài Nhanh Vào AI Agent
- **Antigravity (Windows):** Copy thư mục skill vào `C:\Users\<User>\.gemini\config\skills\<slug>\SKILL.md`
- **Claude Code:** Copy vào `~/.claude/skills/<slug>/SKILL.md`
- **Cursor IDE:** Copy vào `.cursor/rules/<slug>.mdc`
- **Google Gemini / Gems:** Dán trực tiếp SKILL.md vào mục *Instructions* của Gem hoặc dùng nút **⚡ Tự Động Cài** ngay trên https://apexforge-foundry.vercel.app