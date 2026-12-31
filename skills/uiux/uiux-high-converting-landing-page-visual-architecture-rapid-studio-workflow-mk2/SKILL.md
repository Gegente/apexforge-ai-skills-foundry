---
name: uiux-high-converting-landing-page-visual-architecture-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về High-Converting Landing Page Visual Architecture (UI/UX & Design) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/design-tokens, /bento-layout, /ux-audit, /micro-polish), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-2808
domain: UI/UX & Design
tier: MASTER
version: 8.0.0
commands: [/design-tokens, /bento-layout, /ux-audit, /micro-polish]
strict_mode: true
---

# HIGH-CONVERTING LANDING PAGE VISUAL ARCHITECTURE — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-2808 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **UI/UX & Design** | Stack thực thi: `CSS Variables + Fluid Clamp + Figma Variables + WCAG AAA`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/design-tokens [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **UI/UX & Design**.
- `/bento-layout [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `CSS Variables + Fluid Clamp + Figma Variables + WCAG AAA`.
- `/ux-audit [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/micro-polish [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Hệ thống Design Tokens CSS đầy đủ (Light + Dark mode, Surface elevation, Border hairlines, Typography scale clamp()), kèm Component Specs và Audit tương phản WCAG AAA.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Tông Đen Obsidian (#0B0B0F) × Trắng Ngà (#F6F6F2 / #FFFFFF) × Vàng Hoàng Kim (#C89200 / #F5C518), viền 1px sắc gọn, 100% SVG stroke icon đồng bộ nét 1.8px, không bóng đổ đục.
- **Thông số kỹ thuật chuẩn**: `Base grid 4px/8px | Border-radius 8/12/16px | Contrast body >=7:1 | Focus ring 2px solid gold | Line-height body 1.65.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (css)
```css
:root, [data-theme="light"] {
  --bg-page: #F6F6F2; --bg-card: #FFFFFF; --ink: #0B0B0F; --ink-muted: #525260;
  --gold-accent: #C89200; --gold-text: #9A6F00; --border: rgba(11,11,15,0.11);
  --shadow-card: 0 2px 6px rgba(11,11,15,0.04), 0 12px 28px rgba(11,11,15,0.06);
}
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Dùng màu vàng sáng #F5C518 làm màu chữ trực tiếp trên nền trắng gây mờ không đọc được (phải dùng #9A6F00/#B07D00). 2) Lạm dụng nhiều kích cỡ radius và shadow lộn xộn. 3) Trộn emoji màu vào giao diện chuyên nghiệp.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/design-tokens`)
> Kích hoạt skill `uiux-high-converting-landing-page-visual-architecture-rapid-studio-workflow-mk2`. Chạy lệnh `/design-tokens` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `CSS Variables + Fluid Clamp + Figma Variables + WCAG AAA` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/bento-layout`)
> Chạy `/bento-layout` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Base grid 4px/8px | Border-radius 8/12/16px | Contrast body >=7:1 | Focus ring 2px solid gold | Line-height body 1.65.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/ux-audit`)
> Chạy `/ux-audit` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\uiux-high-converting-landing-page-visual-architecture-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/uiux-high-converting-landing-page-visual-architecture-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/uiux-high-converting-landing-page-visual-architecture-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.