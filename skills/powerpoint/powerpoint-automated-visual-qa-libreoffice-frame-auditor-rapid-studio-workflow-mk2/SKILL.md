---
name: powerpoint-automated-visual-qa-libreoffice-frame-auditor-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Automated Visual QA & LibreOffice Frame Auditor (PowerPoint & Slides) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/forge-deck, /inject-morph, /audit-pptx, /wire-game), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-0712
domain: PowerPoint & Slides
tier: MASTER
version: 8.0.0
commands: [/forge-deck, /inject-morph, /audit-pptx, /wire-game]
strict_mode: true
---

# AUTOMATED VISUAL QA & LIBREOFFICE FRAME AUDITOR — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-0712 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **PowerPoint & Slides** | Stack thực thi: `Python 3.11 + python-pptx + lxml OOXML + LibreOffice Visual QA`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/forge-deck [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **PowerPoint & Slides**.
- `/inject-morph [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Python 3.11 + python-pptx + lxml OOXML + LibreOffice Visual QA`.
- `/audit-pptx [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/wire-game [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
1 kịch bản Python hoàn chỉnh (python-pptx + lxml) chạy 1 lệnh xuất file .pptx 16:9 (13.333 x 7.5 in) sạch 100% không báo Repair, kèm sơ đồ Morph !!object giữa các slide và kịch bản kiểm tra tràn chữ.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Tách rạch ròi Chế độ A (Ảnh full-bleed 16:9 phủ gradient đen 65%->0%, cấm sticker/box đè mặt) và Chế độ B (Nền sạch Obsidian #0B0B0F hoặc Ivory #F7F7F2, lưới Bento 12 cột, lề an toàn 0.65 in, khoảng trắng >=35%, thanh nhấn Gold đúng 2pt, tối đa 35 từ/slide, font Be Vietnam Pro + Space Grotesk).
- **Thông số kỹ thuật chuẩn**: `Slide 13.333x7.5 in | Safe margin L/R=0.65 in, T/B=0.55 in | Headline 40-54pt Bold | Body 15-17pt line_spacing=1.28 | Morph duration=700ms (>=50% lượt chuyển) | Chỉ dùng Fade 450ms & Float In 550ms.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (python)
```python
from pptx import Presentation
from pptx.util import Inches, Pt
from lxml import etree

NS_P = "http://schemas.openxmlformats.org/presentationml/2006/main"
NS_MC = "http://schemas.openxmlformats.org/markup-compatibility/2006"
NS_P14 = "http://schemas.microsoft.com/office/powerpoint/2010/main"
NS_P159 = "http://schemas.microsoft.com/office/powerpoint/2015/09/main"

def inject_clean_morph(slide, dur_ms=700, option="byObject"):
    sld = slide._element
    for old in list(sld.findall(f"{{{NS_P}}}transition")) + list(sld.findall(f"{{{NS_MC}}}AlternateContent")):
        if old.find(f".//{{{NS_P159}}}morph") is not None or old.tag.endswith("transition"):
            sld.remove(old)
    ac = etree.Element(f"{{{NS_MC}}}AlternateContent")
    choice = etree.SubElement(ac, f"{{{NS_MC}}}Choice", Requires="p159")
    tr = etree.SubElement(choice, f"{{{NS_P}}}transition", spd="med")
    tr.set(f"{{{NS_P14}}}dur", str(dur_ms))
    etree.SubElement(tr, f"{{{NS_P159}}}morph", option=option)
    fb = etree.SubElement(ac, f"{{{NS_MC}}}Fallback")
    etree.SubElement(etree.SubElement(fb, f"{{{NS_P}}}transition", spd="med"), f"{{{NS_P}}}fade")
    timing = sld.find(f"{{{NS_P}}}timing")
    sld.insert(list(sld).index(timing), ac) if timing is not None else sld.append(ac)
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Đặt p:transition sau p:timing gây Repair 100%. 2) Gán font thiếu dấu tiếng Việt gây lỗi nhảy ký tự. 3) Nhồi >45 từ/slide không kiểm chiều cao text_frame gây tràn khung. 4) Tạo chấm Morph 2px giả thay vì Morph vật thể lớn >=12% diện tích.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/forge-deck`)
> Kích hoạt skill `powerpoint-automated-visual-qa-libreoffice-frame-auditor-rapid-studio-workflow-mk2`. Chạy lệnh `/forge-deck` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Python 3.11 + python-pptx + lxml OOXML + LibreOffice Visual QA` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/inject-morph`)
> Chạy `/inject-morph` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Slide 13.333x7.5 in | Safe margin L/R=0.65 in, T/B=0.55 in | Headline 40-54pt Bold | Body 15-17pt line_spacing=1.28 | Morph duration=700ms (>=50% lượt chuyển) | Chỉ dùng Fade 450ms & Float In 550ms.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/audit-pptx`)
> Chạy `/audit-pptx` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\powerpoint-automated-visual-qa-libreoffice-frame-auditor-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/powerpoint-automated-visual-qa-libreoffice-frame-auditor-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/powerpoint-automated-visual-qa-libreoffice-frame-auditor-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.