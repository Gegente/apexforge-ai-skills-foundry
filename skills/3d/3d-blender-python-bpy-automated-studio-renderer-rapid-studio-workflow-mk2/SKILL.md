---
name: 3d-blender-python-bpy-automated-studio-renderer-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Blender Python (bpy) Automated Studio Renderer (3D, Blender & CAD) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/bpy-scene, /geo-nodes, /pbr-gold, /pack-glb), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-3381
domain: 3D, Blender & CAD
tier: ELITE
version: 8.0.0
commands: [/bpy-scene, /geo-nodes, /pbr-gold, /pack-glb]
strict_mode: true
---

# BLENDER PYTHON (BPY) AUTOMATED STUDIO RENDERER — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-3381 | ELITE TIER | 100% OPEN)**
> Lĩnh vực: **3D, Blender & CAD** | Stack thực thi: `Blender 4.2 bpy + Cycles AgX + CadQuery + glTF-Transform`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/bpy-scene [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **3D, Blender & CAD**.
- `/geo-nodes [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Blender 4.2 bpy + Cycles AgX + CadQuery + glTF-Transform`.
- `/pbr-gold [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/pack-glb [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Script Blender Python (bpy 4.2+) hoặc thông số Cycles AgX + Geometry Nodes dựng cảnh 3D tự động, khóa ánh sáng 3 điểm, vật liệu PBR vật lý và xuất render/GLB sạch.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Ánh sáng 3 điểm chuẩn studio (Key 4800K, Fill mềm, Rim Gold tách khối), Color Management AgX Punchy, lưới Quad sạch không N-gon gãy bóng.
- **Thông số kỹ thuật chuẩn**: `Cycles Samples 128-256 + OpenImageDenoise | Focal Length 50-85mm | PBR Roughness 0.15-0.45 | GLB Draco <5MB.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (python)
```python
import bpy
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 160
scene.cycles.use_denoising = True
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Punchy'
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Quên Apply Scale (Ctrl+A) làm méo Bevel & UV. 2) Không bật AgX dẫn đến cháy sáng vùng Gold. 3) Nhập cứng đường dẫn ảnh texture thay vì đóng gói relative/pack.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/bpy-scene`)
> Kích hoạt skill `3d-blender-python-bpy-automated-studio-renderer-rapid-studio-workflow-mk2`. Chạy lệnh `/bpy-scene` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Blender 4.2 bpy + Cycles AgX + CadQuery + glTF-Transform` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/geo-nodes`)
> Chạy `/geo-nodes` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Cycles Samples 128-256 + OpenImageDenoise | Focal Length 50-85mm | PBR Roughness 0.15-0.45 | GLB Draco <5MB.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/pbr-gold`)
> Chạy `/pbr-gold` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\3d-blender-python-bpy-automated-studio-renderer-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/3d-blender-python-bpy-automated-studio-renderer-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/3d-blender-python-bpy-automated-studio-renderer-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.