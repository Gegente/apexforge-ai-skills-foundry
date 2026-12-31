---
name: architecture-3-layer-architectural-lighting-kelvin-harmony-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về 3-Layer Architectural Lighting & Kelvin Harmony (Architecture & Interior) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/archviz-prompt, /space-plan, /lighting-plan, /material-board), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-5443
domain: Architecture & Interior
tier: MASTER
version: 8.0.0
commands: [/archviz-prompt, /space-plan, /lighting-plan, /material-board]
strict_mode: true
---

# 3-LAYER ARCHITECTURAL LIGHTING & KELVIN HARMONY — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-5443 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **Architecture & Interior** | Stack thực thi: `Blender Cycles / D5 Render / SketchUp / Revit`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/archviz-prompt [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Architecture & Interior**.
- `/space-plan [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Blender Cycles / D5 Render / SketchUp / Revit`.
- `/lighting-plan [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/material-board [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Thành phẩm Production hoàn chỉnh 100% (mã nguồn / tài liệu kỹ thuật / cấu hình triển khai thực tế), không dùng giả lập, không bỏ trống TODO, kèm hướng dẫn vận hành từng bước và bộ kiểm thử xác minh.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Trình bày đẳng cấp Studio: bố cục sạch, phân cấp thông tin rõ ràng từ tổng quan đến chi tiết kỹ thuật, số liệu cụ thể có đơn vị đo, tương phản sắc nét và chuẩn hóa tiếng Việt đầy đủ dấu.
- **Thông số kỹ thuật chuẩn**: `Zero Placeholder | Zero Syntax Error | Deterministic Output | Benchmarkable Metrics >=9.5/10 | Reproducible Setup.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (yaml)
```yaml
# Verification Gate Checklist (Execute Before Final Delivery)
# [1] Syntax & Build Check   : 0 errors, 0 missing imports
# [2] Visual / UX Polish     : Consistent tokens, clean hierarchy, zero clutter
# [3] Functional Completeness: 100% requirements covered, zero TODO/placeholders
# [4] Edge-Case Safety       : Null, empty, overflow & permission checks handled
# [5] Vietnamese Quality     : Natural phrasing, 100% accurate UTF-8 diacritics
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Trả lời lý thuyết chung chung thay vì xuất sản phẩm chạy thật. 2) Cắt xén mã nguồn bằng '// ... phần còn lại tự viết'. 3) Bỏ qua xử lý lỗi biên, dữ liệu rỗng và kiểm tra tương thích môi trường.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/archviz-prompt`)
> Kích hoạt skill `architecture-3-layer-architectural-lighting-kelvin-harmony-rapid-studio-workflow-mk2`. Chạy lệnh `/archviz-prompt` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Blender Cycles / D5 Render / SketchUp / Revit` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/space-plan`)
> Chạy `/space-plan` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Zero Placeholder | Zero Syntax Error | Deterministic Output | Benchmarkable Metrics >=9.5/10 | Reproducible Setup.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/lighting-plan`)
> Chạy `/lighting-plan` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\architecture-3-layer-architectural-lighting-kelvin-harmony-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/architecture-3-layer-architectural-lighting-kelvin-harmony-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/architecture-3-layer-architectural-lighting-kelvin-harmony-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.