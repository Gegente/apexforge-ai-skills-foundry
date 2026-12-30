---
name: agents-antigravity-claude-skill-md-meta-authoring-auto-scaling-core
description: Dùng khi người dùng cần thực thi chuyên sâu về Antigravity & Claude SKILL.md Meta-Authoring (AI Agents & MCP) theo chuẩn Auto-Scaling Core. Tích hợp 4 siêu lệnh (/forge-skill, /build-mcp, /eval-agent, /rag-pipeline), quy trình 6 pha và kiểm định QA tự động.
id: SKL-1515
domain: AI Agents & MCP
tier: MASTER
commands: [/forge-skill, /build-mcp, /eval-agent, /rag-pipeline]
strict_mode: true
---

# ANTIGRAVITY & CLAUDE SKILL.MD META-AUTHORING — AUTO-SCALING CORE

> **APEXFORGE V5 CERTIFIED SKILL (SKL-1515 • MASTER TIER)**
> Lĩnh vực: **AI Agents & MCP** | Toolchain: `Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG`

## 1. Siêu Lệnh Thực Thi (Super-Commands)
- `/forge-skill` — Thực thi quy trình tự động chuyên sâu cho AI Agents & MCP
- `/build-mcp` — Thực thi quy trình tự động chuyên sâu cho AI Agents & MCP
- `/eval-agent` — Thực thi quy trình tự động chuyên sâu cho AI Agents & MCP
- `/rag-pipeline` — Thực thi quy trình tự động chuyên sâu cho AI Agents & MCP

## 2. Quy Trình Thực Thi 6 Pha Bắt Buộc
1. **Pha 1 — Spec Lock**: Khóa mục tiêu, định dạng xuất, tỷ lệ và tiêu chí nghiệm thu.
2. **Pha 2 — Architecture / Storyboard**: Phác thảo cấu trúc mô-đun trước khi viết mã.
3. **Pha 3 — Pilot Verification**: Dựng mẫu thử lõi kiểm chứng tỷ lệ, hiệu năng và tương thích.
4. **Pha 4 — Full Zero-Placeholder Build**: Xuất 100% mã nguồn/kịch bản/cấu hình chạy thật.
5. **Pha 5 — Polish Pass**: Tinh chỉnh tương phản, chuyển động, âm thanh/ánh sáng và hiệu năng.
6. **Pha 6 — Automated QA Audit**: Kiểm tra cú pháp, UTF-8 tiếng Việt và đối chiếu checklist trước khi bàn giao.

## 3. Bộ 3 Prompt Kích Hoạt Đi Kèm
- **Prompt 1 (Kickoff)**: Kích hoạt skill `agents-antigravity-claude-skill-md-meta-authoring-auto-scaling-core` bằng siêu lệnh `/forge-skill` cho mục tiêu `{{PROJECT_GOAL}}`.
- **Prompt 2 (Production)**: Xuất đầy đủ 100% không dùng `// TODO` theo stack `Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG`.
- **Prompt 3 (Audit 10x)**: Chạy `/eval-agent` bắt mọi lỗi ẩn và nâng cấp lên >= 9.5/10.

## 4. Cài Đặt Nhanh
- **Antigravity**: `~/.gemini/config/skills/agents-antigravity-claude-skill-md-meta-authoring-auto-scaling-core/SKILL.md`
- **Claude Code**: `~/.claude/skills/agents-antigravity-claude-skill-md-meta-authoring-auto-scaling-core/SKILL.md`
- **Cursor IDE**: `.cursor/rules/agents-antigravity-claude-skill-md-meta-authoring-auto-scaling-core.mdc`