---
name: getai-micro-context-window-slicing-for-large-repositories-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Micro-Context Window Slicing for Large Repositories (Get AI • Ultra-Low-Token) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/getai-compress, /delta-patch, /zero-fluff, /token-budget), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-0285
domain: Get AI • Ultra-Low-Token
tier: ELITE
version: 8.0.0
commands: [/getai-compress, /delta-patch, /zero-fluff, /token-budget]
strict_mode: true
---

# MICRO-CONTEXT WINDOW SLICING FOR LARGE REPOSITORIES — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-0285 | ELITE TIER | 100% OPEN)**
> Lĩnh vực: **Get AI • Ultra-Low-Token** | Stack thực thi: `Get AI Semantic DSL + Unified Diff + Prompt Prefix Caching + Zero-Fluff Mode`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/getai-compress [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Get AI • Ultra-Low-Token**.
- `/delta-patch [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Get AI Semantic DSL + Unified Diff + Prompt Prefix Caching + Zero-Fluff Mode`.
- `/zero-fluff [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/token-budget [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Hệ thống Get AI Ultra-Low-Token (Semantic DSL Compressor, Delta-Patch Unified Diff, Prompt Prefix Caching, Zero-Fluff Output) cắt giảm 75-85% lượng token tiêu thụ mà vẫn xuất thành phẩm đạt 9.9/10 ngay lượt 1.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Đầu ra cô đọng tuyệt đối, 0 lời chào xã giao, 0 giải thích thừa, chỉ xuất đúng mã nguồn/diff/cấu hình cần chạy kèm bảng kiểm tự sửa thầm 5 điểm.
- **Thông số kỹ thuật chuẩn**: `Token Reduction 75-85% | Prefix Cache Hit >=85% | Delta-Only Patching | Zero-Fluff Output | Silent 5-Point QA (0 Retry).`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (python)
```python
import re

def getai_pack(role: str, task: str, rules: list[str], budget_tokens: int = 650) -> str:
    clean_rules = "; ".join(re.sub(r"\s+", " ", r).strip() for r in rules)
    return (
        f"R:{role}|T:{task}|C:[{clean_rules}]|"
        f"MAX:{budget_tokens}t|OUT:CODE_ONLY,ZERO_FLUFF,NO_TODO,SILENT_QA"
    )

def slice_min_context(lines: list[str], hit_line: int, pad: int = 18) -> str:
    lo = max(0, hit_line - 1 - pad)
    hi = min(len(lines), hit_line - 1 + pad)
    return "\n".join(f"{i+1}|{lines[i]}" for i in range(lo, hi))
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Nạp toàn bộ file dài hàng nghìn dòng vào context thay vì cắt đúng cửa sổ AST +/-18 dòng quanh hàm đích. 2) In lại nguyên file 800 dòng chỉ để sửa 5 dòng gây lãng phí 95% output token. 3) Cắt xén code bằng '// TODO' khiến phải nhắn lại nhiều lượt tốn gấp 3 lần token.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/getai-compress`)
> Kích hoạt skill `getai-micro-context-window-slicing-for-large-repositories-rapid-studio-workflow-mk2`. Chạy lệnh `/getai-compress` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Get AI Semantic DSL + Unified Diff + Prompt Prefix Caching + Zero-Fluff Mode` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/delta-patch`)
> Chạy `/delta-patch` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Token Reduction 75-85% | Prefix Cache Hit >=85% | Delta-Only Patching | Zero-Fluff Output | Silent 5-Point QA (0 Retry).) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/zero-fluff`)
> Chạy `/zero-fluff` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\getai-micro-context-window-slicing-for-large-repositories-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/getai-micro-context-window-slicing-for-large-repositories-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/getai-micro-context-window-slicing-for-large-repositories-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.