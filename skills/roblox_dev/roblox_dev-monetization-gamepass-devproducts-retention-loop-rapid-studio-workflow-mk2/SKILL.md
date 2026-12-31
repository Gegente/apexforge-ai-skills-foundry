---
name: roblox_dev-monetization-gamepass-devproducts-retention-loop-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Monetization GamePass, DevProducts & Retention Loop (Roblox Luau Systems) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/luau-combat, /profile-store, /ui-tween, /anti-exploit), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-2198
domain: Roblox Luau Systems
tier: MASTER
version: 8.0.0
commands: [/luau-combat, /profile-store, /ui-tween, /anti-exploit]
strict_mode: true
---

# MONETIZATION GAMEPASS, DEVPRODUCTS & RETENTION LOOP — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-2198 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **Roblox Luau Systems** | Stack thực thi: `Roblox Studio + Luau Strict + Rojo + Wally + ProfileService`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/luau-combat [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **Roblox Luau Systems**.
- `/profile-store [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Roblox Studio + Luau Strict + Rojo + Wally + ProfileService`.
- `/ui-tween [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/anti-exploit [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Hệ thống Server/Client Luau --!strict theo mô hình Server-Authoritative (RemoteEvent validation, rate-limit, session-locked DataStore/ProfileService, không lộ lỗ hổng Exploit).

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Phản hồi UI tức thì (TweenService Quad Out 180ms), Scale-based UI có UIAspectRatioConstraint không méo trên Mobile/PC, feedback sát thương & cooldown rõ ràng.
- **Thông số kỹ thuật chuẩn**: `Remote Cooldown Guard >=0.12s | Distance Tolerance <=14 studs | Max Payload Validation | Auto-Save 180s + BindToClose 25s.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (lua)
```lua
--!strict
local Players = game:GetService("Players")
local Cooldowns: { [number]: number } = {}

local Guard = {}
function Guard.CanFire(player: Player, cooldownSec: number): boolean
    local now = os.clock()
    local last = Cooldowns[player.UserId] or 0
    if now - last < cooldownSec then return false end
    Cooldowns[player.UserId] = now
    return true
end
Players.PlayerRemoving:Connect(function(p) Cooldowns[p.UserId] = nil end)
return Guard
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Tin tưởng damage/tiền gửi từ Client khiến hacker spam Remote. 2) Dùng SetAsync thay UpdateAsync gây mất dữ liệu khi đổi server. 3) Memory leak không dọn table player trong PlayerRemoving.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/luau-combat`)
> Kích hoạt skill `roblox_dev-monetization-gamepass-devproducts-retention-loop-rapid-studio-workflow-mk2`. Chạy lệnh `/luau-combat` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Roblox Studio + Luau Strict + Rojo + Wally + ProfileService` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/profile-store`)
> Chạy `/profile-store` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Remote Cooldown Guard >=0.12s | Distance Tolerance <=14 studs | Max Payload Validation | Auto-Save 180s + BindToClose 25s.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/ui-tween`)
> Chạy `/ui-tween` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\roblox_dev-monetization-gamepass-devproducts-retention-loop-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/roblox_dev-monetization-gamepass-devproducts-retention-loop-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/roblox_dev-monetization-gamepass-devproducts-retention-loop-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.