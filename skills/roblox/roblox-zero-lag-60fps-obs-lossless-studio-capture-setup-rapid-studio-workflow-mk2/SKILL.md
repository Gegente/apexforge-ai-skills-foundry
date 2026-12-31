---
name: roblox-zero-lag-60fps-obs-lossless-studio-capture-setup-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Zero-Lag 60fps OBS Lossless Studio Capture Setup (Roblox Video & VFX) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/director-cut, /impact-frame, /vfx-burst, /blender-gfx), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-1898
domain: Roblox Video & VFX
tier: MASTER
version: 8.0.0
commands: [/director-cut, /impact-frame, /vfx-burst, /blender-gfx]
strict_mode: true
---

# ZERO-LAG 60FPS OBS LOSSLESS STUDIO CAPTURE SETUP — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-1898 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **Roblox Video & VFX** | Stack thực thi: `Roblox Studio + Luau Strict + Moon Animator 2 + Future Lighting + Blender 4.2 Cycles`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/director-cut [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Roblox Video & VFX**.
- `/impact-frame [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Roblox Studio + Luau Strict + Moon Animator 2 + Future Lighting + Blender 4.2 Cycles`.
- `/vfx-burst [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/blender-gfx [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
ModuleScript Luau --!strict hoàn chỉnh (Cutscene Camera Bezier / Impact Frame / VFX EmitBurst) kèm hướng dẫn phân cấp Explorer, bảng Timing 60fps Moon Animator 2 và thông số Future Lighting.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Hiệu ứng Anime sắc nét (Anticipation 10f -> Action 3f -> Hitstop 65ms + Impact Frame trắng-đen 2f -> Follow-through 14f), Future Lighting Bloom Intensity 0.35, ColorCorrection tương phản cao, tổng hạt active <=650 giữ cứng 60fps.
- **Thông số kỹ thuật chuẩn**: `FOV 70->42->82 | RenderStepped Priority.Camera.Value+1 | Impact Flash 0.032s+0.028s | Hitstop 45-85ms | Max Active Particles <=650.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (lua)
```lua
--!strict
local Lighting = game:GetService("Lighting")
local TweenService = game:GetService("TweenService")
local RunService = game:GetService("RunService")

local CinemaFX = {}

function CinemaFX.ImpactFlash(fadeDuration: number)
    local cc = Instance.new("ColorCorrectionEffect")
    cc.Saturation = -1; cc.Contrast = 9; cc.Brightness = -0.22; cc.Parent = Lighting
    task.wait(0.032)
    cc.Contrast = -7; cc.Brightness = 0.55
    task.wait(0.028)
    local tw = TweenService:Create(cc, TweenInfo.new(fadeDuration, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
        Saturation = 0, Contrast = 0, Brightness = 0
    })
    tw:Play()
    tw.Completed:Once(function() cc:Destroy() end)
end

function CinemaFX.EmitAll(container: Instance)
    for _, inst in ipairs(container:GetDescendants()) do
        if inst:IsA("ParticleEmitter") then
            local delaySec = tonumber(inst:GetAttribute("EmitDelay")) or 0
            local count = tonumber(inst:GetAttribute("EmitCount")) or 14
            task.delay(delaySec, function()
                if inst.Parent then inst:Emit(count) end
            end)
        end
    end
end

return CinemaFX
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Không khôi phục CameraType = Custom sau cutscene gây kẹt góc nhìn. 2) Không :Disconnect() RenderStepped gây tụt FPS nặng. 3) Quên --!strict và nil-check HumanoidRootPart gây crash khi nhân vật reset.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/director-cut`)
> Kích hoạt skill `roblox-zero-lag-60fps-obs-lossless-studio-capture-setup-rapid-studio-workflow-mk2`. Chạy lệnh `/director-cut` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Roblox Studio + Luau Strict + Moon Animator 2 + Future Lighting + Blender 4.2 Cycles` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/impact-frame`)
> Chạy `/impact-frame` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (FOV 70->42->82 | RenderStepped Priority.Camera.Value+1 | Impact Flash 0.032s+0.028s | Hitstop 45-85ms | Max Active Particles <=650.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/vfx-burst`)
> Chạy `/vfx-burst` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\roblox-zero-lag-60fps-obs-lossless-studio-capture-setup-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/roblox-zero-lag-60fps-obs-lossless-studio-capture-setup-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/roblox-zero-lag-60fps-obs-lossless-studio-capture-setup-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.