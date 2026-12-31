---
name: gamedev-finite-state-machine-combat-combo-architect-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Finite State Machine & Combat Combo Architect (Game Dev Engines) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/combat-fsm, /pool-system, /shader-fx, /netcode-sync), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-3642
domain: Game Dev Engines
tier: MASTER
version: 8.0.0
commands: [/combat-fsm, /pool-system, /shader-fx, /netcode-sync]
strict_mode: true
---

# FINITE STATE MACHINE & COMBAT COMBO ARCHITECT — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-3642 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **Game Dev Engines** | Stack thực thi: `Unity 6 C# / Unreal Engine 5.4 / Godot 4.3 + HLSL`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/combat-fsm [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Game Dev Engines**.
- `/pool-system [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Unity 6 C# / Unreal Engine 5.4 / Godot 4.3 + HLSL`.
- `/shader-fx [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/netcode-sync [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Kiến trúc mã nguồn Game Engine (Unity C# / Unreal / Godot) có State Machine tách biệt Input-Logic-VFX, Object Pooling không phát sinh GC Alloc trong vòng lặp Update.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Game Feel đẳng cấp: Input Buffering 120ms, Coyote Time 100ms, Hitstop 50ms, Camera Trauma Shake tắt dần mượt theo bình phương.
- **Thông số kỹ thuật chuẩn**: `Fixed Timestep 60Hz | GC Alloc 0B/frame trong Update | Input Buffer 0.12s | Pool prewarm >=32 instances.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (csharp)
```csharp
public sealed class HitstopController {
    private float _remaining;
    public void Trigger(float sec) => _remaining = System.Math.Max(_remaining, sec);
    public float Tick(float dt) { if (_remaining <= 0f) return dt; _remaining -= dt; return 0f; }
}
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Gọi Instantiate/Destroy liên tục cho đạn & VFX gây giật GC spike. 2) Dùng GetComponent trong Update(). 3) Trộn logic vật lý vào Update thay vì FixedUpdate.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/combat-fsm`)
> Kích hoạt skill `gamedev-finite-state-machine-combat-combo-architect-rapid-studio-workflow-mk2`. Chạy lệnh `/combat-fsm` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Unity 6 C# / Unreal Engine 5.4 / Godot 4.3 + HLSL` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/pool-system`)
> Chạy `/pool-system` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Fixed Timestep 60Hz | GC Alloc 0B/frame trong Update | Input Buffer 0.12s | Pool prewarm >=32 instances.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/shader-fx`)
> Chạy `/shader-fx` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\gamedev-finite-state-machine-combat-combo-architect-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/gamedev-finite-state-machine-combat-combo-architect-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/gamedev-finite-state-machine-combat-combo-architect-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.