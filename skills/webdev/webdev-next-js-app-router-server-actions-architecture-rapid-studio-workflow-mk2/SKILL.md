---
name: webdev-next-js-app-router-server-actions-architecture-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Next.js App Router & Server Actions Architecture (Web & Full-Stack) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/scaffold-app, /perf-100, /api-contract, /e2e-verify), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-2509
domain: Web & Full-Stack
tier: MASTER
version: 8.0.0
commands: [/scaffold-app, /perf-100, /api-contract, /e2e-verify]
strict_mode: true
---

# NEXT.JS APP ROUTER & SERVER ACTIONS ARCHITECTURE — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-2509 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **Web & Full-Stack** | Stack thực thi: `TypeScript 5 + Next.js/React + PostgreSQL + Playwright`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/scaffold-app [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Web & Full-Stack**.
- `/perf-100 [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `TypeScript 5 + Next.js/React + PostgreSQL + Playwright`.
- `/api-contract [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/e2e-verify [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Mã nguồn Full-Stack / Web App chạy thật 100% không phụ thuộc thừa, có kiểu dữ liệu chặt chẽ, xử lý lỗi biên đầy đủ (loading, empty, error, retry), semantic HTML + responsive 375px->1920px.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Thiết kế tối giản chuẩn Studio (Light/Dark semantic tokens, tỷ lệ tương phản >=7:1, 100% icon SVG có viền sắc nét không dùng emoji, phân cấp typography rõ ràng, khoảng trắng thoáng).
- **Thông số kỹ thuật chuẩn**: `LCP <1.8s | CLS <0.05 | Touch target >=44px | Debounce search 120ms | Strict XSS escaping trên toàn bộ dữ liệu động.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (typescript)
```typescript
export function safeHtml(input: unknown): string {
  return String(input ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Chèn innerHTML chưa escape gây lỗ hổng XSS. 2) Render toàn bộ 3,000+ DOM nodes cùng lúc gây đứng trang thay vì phân trang/windowing. 3) Bỏ quên xử lý responsive mobile ở 375px.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/scaffold-app`)
> Kích hoạt skill `webdev-next-js-app-router-server-actions-architecture-rapid-studio-workflow-mk2`. Chạy lệnh `/scaffold-app` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `TypeScript 5 + Next.js/React + PostgreSQL + Playwright` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/perf-100`)
> Chạy `/perf-100` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (LCP <1.8s | CLS <0.05 | Touch target >=44px | Debounce search 120ms | Strict XSS escaping trên toàn bộ dữ liệu động.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/api-contract`)
> Chạy `/api-contract` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\webdev-next-js-app-router-server-actions-architecture-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/webdev-next-js-app-router-server-actions-architecture-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/webdev-next-js-app-router-server-actions-architecture-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.