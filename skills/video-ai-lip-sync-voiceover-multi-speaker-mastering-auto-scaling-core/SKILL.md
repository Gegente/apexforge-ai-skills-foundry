---
name: video-ai-lip-sync-voiceover-multi-speaker-mastering-auto-scaling-core
description: Dùng khi người dùng cần thực thi chuyên sâu về AI Lip-Sync, Voiceover & Multi-Speaker Mastering (AI Video & Cinema) theo chuẩn Auto-Scaling Core. Tích hợp 4 siêu lệnh (/shot-bible, /write-shots, /ffmpeg-master, /karaoke-ass), quy trình 6 pha và kiểm định QA tự động.
id: SKL-0593
domain: AI Video & Cinema
tier: MASTER
commands: [/shot-bible, /write-shots, /ffmpeg-master, /karaoke-ass]
strict_mode: true
---

# AI LIP-SYNC, VOICEOVER & MULTI-SPEAKER MASTERING — AUTO-SCALING CORE

> **APEXFORGE V5 CERTIFIED SKILL (SKL-0593 • MASTER TIER)**
> Lĩnh vực: **AI Video & Cinema** | Toolchain: `Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles`

## 1. Siêu Lệnh Thực Thi (Super-Commands)
- `/shot-bible` — Thực thi quy trình tự động chuyên sâu cho AI Video & Cinema
- `/write-shots` — Thực thi quy trình tự động chuyên sâu cho AI Video & Cinema
- `/ffmpeg-master` — Thực thi quy trình tự động chuyên sâu cho AI Video & Cinema
- `/karaoke-ass` — Thực thi quy trình tự động chuyên sâu cho AI Video & Cinema

## 2. Quy Trình Thực Thi 6 Pha Bắt Buộc
1. **Pha 1 — Spec Lock**: Khóa mục tiêu, định dạng xuất, tỷ lệ và tiêu chí nghiệm thu.
2. **Pha 2 — Architecture / Storyboard**: Phác thảo cấu trúc mô-đun trước khi viết mã.
3. **Pha 3 — Pilot Verification**: Dựng mẫu thử lõi kiểm chứng tỷ lệ, hiệu năng và tương thích.
4. **Pha 4 — Full Zero-Placeholder Build**: Xuất 100% mã nguồn/kịch bản/cấu hình chạy thật.
5. **Pha 5 — Polish Pass**: Tinh chỉnh tương phản, chuyển động, âm thanh/ánh sáng và hiệu năng.
6. **Pha 6 — Automated QA Audit**: Kiểm tra cú pháp, UTF-8 tiếng Việt và đối chiếu checklist trước khi bàn giao.

## 3. Bộ 3 Prompt Kích Hoạt Đi Kèm
- **Prompt 1 (Kickoff)**: Kích hoạt skill `video-ai-lip-sync-voiceover-multi-speaker-mastering-auto-scaling-core` bằng siêu lệnh `/shot-bible` cho mục tiêu `{{PROJECT_GOAL}}`.
- **Prompt 2 (Production)**: Xuất đầy đủ 100% không dùng `// TODO` theo stack `Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles`.
- **Prompt 3 (Audit 10x)**: Chạy `/ffmpeg-master` bắt mọi lỗi ẩn và nâng cấp lên >= 9.5/10.

## 4. Cài Đặt Nhanh
- **Antigravity**: `~/.gemini/config/skills/video-ai-lip-sync-voiceover-multi-speaker-mastering-auto-scaling-core/SKILL.md`
- **Claude Code**: `~/.claude/skills/video-ai-lip-sync-voiceover-multi-speaker-mastering-auto-scaling-core/SKILL.md`
- **Cursor IDE**: `.cursor/rules/video-ai-lip-sync-voiceover-multi-speaker-mastering-auto-scaling-core.mdc`