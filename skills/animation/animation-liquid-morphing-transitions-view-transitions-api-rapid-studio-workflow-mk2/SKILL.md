---
name: animation-liquid-morphing-transitions-view-transitions-api-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Liquid Morphing Transitions & View Transitions API (Animation & Motion) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/choreo-entrance, /gsap-scroll, /shader-pass, /render-manim), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-1110
domain: Animation & Motion
tier: PRO
version: 8.0.0
commands: [/choreo-entrance, /gsap-scroll, /shader-pass, /render-manim]
strict_mode: true
---

# LIQUID MORPHING TRANSITIONS & VIEW TRANSITIONS API — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-1110 | PRO TIER | 100% OPEN)**
> Lĩnh vực: **Animation & Motion** | Stack thực thi: `GSAP 3.12 + ScrollTrigger + Three.js GLSL + Python Manim + After Effects JSX`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/choreo-entrance [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Animation & Motion**.
- `/gsap-scroll [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `GSAP 3.12 + ScrollTrigger + Three.js GLSL + Python Manim + After Effects JSX`.
- `/shader-pass [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/render-manim [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Mã nguồn Motion Production (GSAP 3 + ScrollTrigger / CSS GPU / Three.js) chạy mượt 60-120fps, có timeline phân nhịp, hỗ trợ prefers-reduced-motion và cleanup hủy listener chống rò rỉ RAM.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Chuyển động có trọng lượng điện ảnh (Anticipation -> Acceleration -> Settle), đường cong power4.out / cubic-bezier(0.16,1,0.3,1), stagger 60-90ms, chỉ animate transform/opacity/clip-path trên GPU.
- **Thông số kỹ thuật chuẩn**: `Entrance <=950ms | Micro-hover 180-240ms | Stagger 0.065-0.09s | Frame budget <=16.6ms (60fps) | Cấm animate top/left/width/height/margin.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (javascript)
```javascript
export function createCinematicEntrance(root = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.querySelectorAll('[data-reveal]').forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, idx) => {
      if (!e.isIntersecting) return;
      e.target.style.transition = `transform 720ms cubic-bezier(0.16,1,0.3,1) ${idx * 65}ms, opacity 580ms ease ${idx * 65}ms`;
      e.target.style.opacity = '1';
      e.target.style.transform = 'translate3d(0,0,0)';
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  root.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
  return () => io.disconnect();
}
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Animate top/left/height gây Layout Thrashing giật khung hình. 2) Không gọi ctx.revert() khi unmount gây lỗi ScrollTrigger lặp. 3) Quên media query prefers-reduced-motion. 4) Bỏ will-change bừa bãi gây tràn VRAM.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/choreo-entrance`)
> Kích hoạt skill `animation-liquid-morphing-transitions-view-transitions-api-rapid-studio-workflow-mk2`. Chạy lệnh `/choreo-entrance` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `GSAP 3.12 + ScrollTrigger + Three.js GLSL + Python Manim + After Effects JSX` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/gsap-scroll`)
> Chạy `/gsap-scroll` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Entrance <=950ms | Micro-hover 180-240ms | Stagger 0.065-0.09s | Frame budget <=16.6ms (60fps) | Cấm animate top/left/width/height/margin.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/shader-pass`)
> Chạy `/shader-pass` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\animation-liquid-morphing-transitions-view-transitions-api-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/animation-liquid-morphing-transitions-view-transitions-api-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/animation-liquid-morphing-transitions-view-transitions-api-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.