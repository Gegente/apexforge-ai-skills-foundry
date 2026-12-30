/* =========================================================================
   APEXFORGE V5 — FLAGSHIP HANDCRAFTED MASTER BLUEPRINTS (APEX TIER)
   Every Flagship skill includes executable Super-Commands (/cmd), real
   verified code, strict QA rules, and a 3-Prompt Companion Execution Pack.
   ========================================================================= */

const FLAGSHIP_SKILLS = [
  {
    id: 'SKL-0001',
    slug: 'powerpoint-cinema-morph-ooxml-master',
    domain: 'powerpoint',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'PowerPoint Cinema Morph & Zero-Repair OOXML Engine',
    summary: 'Thiết kế slide PowerPoint chuẩn điện ảnh & tạp chí bằng Python OOXML (`python-pptx`), ép Morph thật trên vật thể lớn (>=50% lượt chuyển slide), chặn tuyệt đối lỗi Repair và tràn chữ tiếng Việt.',
    version: 'v5.2',
    words: 3920,
    rating: 4.99,
    installs: 64200,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['PowerPoint', 'OOXML', 'Morph Transition', 'python-pptx', 'Vietnamese Typography'],
    toolchain: 'Python 3.11+, python-pptx, lxml, Pillow, LibreOffice + pdftoppm Visual QA',
    commands: [
      { cmd: '/forge-deck', desc: 'Sinh toàn bộ bộ slide .pptx 16:9 sạch Repair theo dàn ý + bản đồ Morph !!object.' },
      { cmd: '/inject-morph', desc: 'Cấy XML mc:AlternateContent p159:morph (byObject/byChar) đúng chuẩn schema sau clrMapOvr.' },
      { cmd: '/audit-pptx', desc: 'Render PNG từng slide bằng LibreOffice & quét tràn chữ, độ tương phản, dấu tiếng Việt.' },
      { cmd: '/restyle-bento', desc: 'Chuyển đổi slide cũ lộn xộn sang bố cục Bento Grid 12 cột Đen–Trắng–Vàng.' }
    ],
    fullMarkdown: `---
name: powerpoint-cinema-morph-ooxml-master
description: Dùng khi người dùng muốn thiết kế, lập trình hoặc nâng cấp tệp PowerPoint (.pptx) chuẩn điện ảnh & tạp chí bằng Python OOXML sạch 100% không lỗi Repair, áp dụng Morph thật trên vật thể lớn (!!name >= 50% lượt chuyển), tách rạch ròi Chế độ Ảnh Điện Ảnh và Chế độ Đồ Họa Bento, tối ưu typography tiếng Việt và kiểm duyệt từng khung hình.
version: 5.2.0
tier: APEX
commands: [/forge-deck, /inject-morph, /audit-pptx, /restyle-bento]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# POWERPOINT CINEMA MORPH & ZERO-REPAIR OOXML ENGINE

## 1. SIÊU LỆNH THỰC THI (EXECUTABLE SUPER-COMMANDS)
Khi người dùng gọi bất kỳ siêu lệnh nào dưới đây, AI phải kích hoạt ngay pipeline tương ứng:
- \`/forge-deck [chủ đề] [số slide] [chế độ A/B]\` → Lập storyboard, viết script Python \`python-pptx + lxml\`, xuất tệp \`.pptx\` hoàn chỉnh, chạy kiểm định XML và xuất ảnh preview kiểm lỗi.
- \`/inject-morph [file.pptx]\` → Tự động gán tiền tố \`!!\` cho vật thể chủ đạo xuyên slide và chèn đúng vị trí schema \`mc:AlternateContent/p159:morph\`.
- \`/audit-pptx [file.pptx]\` → Quét 100% text_frame tính chiều cao ước lượng, phát hiện tràn khung, kiểm tra thiếu font tiếng Việt và xuất báo cáo sửa lỗi.
- \`/restyle-bento [file.pptx]\` → Tái cấu trúc toàn bộ slide theo lưới Bento 12 cột, 60% nền sạch / 30% thẻ khối / 10% nhấn Gold.

## 2. LUẬT TÁCH RẠCH RÒI 2 CHẾ ĐỘ THẨM MỸ
1. **CHẾ ĐỘ A — Slide Ảnh Điện Ảnh (Cinematic Full-Bleed)**:
   - Ảnh full-bleed 16:9 (\`13.333" × 7.5"\`) >= \`1920×1080\`, dùng lớp phủ gradient đen mờ (65% → 0%) hoặc kính mờ tinh tế (18%–25%) tại vùng chữ.
   - **CẤM TUYỆT ĐỐI** dán box viền dày hay sticker lơ lửng đè lên chủ thể ảnh.
   - Tối đa 35 từ/slide, tiêu đề 40–54pt Bold, thanh nhấn Gold rộng đúng \`2pt\`.
2. **CHẾ ĐỘ B — Slide Đồ Họa / Tạp Chí / Bento**:
   - Nền sạch Obsidian \`#0B0B0F\` hoặc Ivory \`#F8F8F5\`, lưới 12 cột lề an toàn \`0.65"\` ngang, \`0.55"\` dọc, khoảng trắng >= 35%.
   - Dùng tối đa **2 họ font hỗ trợ đầy đủ dấu tiếng Việt** (\`Be Vietnam Pro\` + \`Space Grotesk\`).

## 3. KIẾN TRÚC MORPH THẬT (>= 50% LƯỢT CHUYỂN SLIDE)
- Mọi vật thể Morph xuyên slide PHẢI có tên bắt đầu bằng \`!!\` trùng khớp giữa slide N và N+1 (\`!!hero_photo\`, \`!!accent_bar\`, \`!!stage_card\`).
- **CHẶN TRÒ BỊP MORPH**: Cấm tạo chấm 2px ẩn góc; vật thể Morph phải chiếm >= 12% diện tích slide hoặc dịch chuyển rõ vai trò thị giác.
- Chỉ dùng 2 hiệu ứng gốc sạch: **Fade 450ms** và **Float In 550ms** (\`smoothEnd="100000"\`).

## 4. MÃ NGUỒN PYTHON OOXML CHUẨN ZERO-REPAIR
\`\`\`python
from pptx import Presentation
from lxml import etree

NS_P = "http://schemas.openxmlformats.org/presentationml/2006/main"
NS_MC = "http://schemas.openxmlformats.org/markup-compatibility/2006"
NS_P14 = "http://schemas.microsoft.com/office/powerpoint/2010/main"
NS_P159 = "http://schemas.microsoft.com/office/powerpoint/2015/09/main"

def add_true_morph(slide, duration_ms=700, option="byObject"):
    sld = slide._element
    for old in list(sld.findall(f"{{{NS_P}}}transition")) + list(sld.findall(f"{{{NS_MC}}}AlternateContent")):
        if old.find(f".//{{{NS_P159}}}morph") is not None or old.tag.endswith("transition"):
            sld.remove(old)
    ac = etree.Element(f"{{{NS_MC}}}AlternateContent")
    choice = etree.SubElement(ac, f"{{{NS_MC}}}Choice", Requires="p159")
    tr_c = etree.SubElement(choice, f"{{{NS_P}}}transition", spd="med")
    tr_c.set(f"{{{NS_P14}}}dur", str(duration_ms))
    etree.SubElement(tr_c, f"{{{NS_P159}}}morph", option=option)
    fb = etree.SubElement(ac, f"{{{NS_MC}}}Fallback")
    etree.SubElement(etree.SubElement(fb, f"{{{NS_P}}}transition", spd="med"), f"{{{NS_P}}}fade")
    timing = sld.find(f"{{{NS_P}}}timing")
    sld.insert(list(sld).index(timing), ac) if timing is not None else sld.append(ac)
\`\`\`

## 5. HÀNG RÀO CHỐNG LỖI & CHECKLIST NGHIỆM THU
- **KHÔNG BAO GIỜ** đặt \`p:transition\` sau \`p:timing\` (gây Repair 100%).
- Luôn chạy thí điểm 3 slide đầu (Cover + Agenda + Content), kiểm tra tràn chữ tiếng Việt ở \`line_spacing >= 1.25\` trước khi xuất toàn bộ deck.`
  },
  {
    id: 'SKL-0002',
    slug: 'powerpoint-interactive-game-trigger-vba-architect',
    domain: 'powerpoint',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'PowerPoint Interactive Slide Show Game, Trigger & VBA Engine',
    summary: 'Xây dựng game tương tác nhiều lớp chạy trực tiếp trong PowerPoint Slide Show (Trắc nghiệm, Lật ô, Boss RPG, Escape Room) dùng OOXML Trigger chuẩn và VBA Scoreboard.',
    version: 'v5.0',
    words: 3680,
    rating: 4.99,
    installs: 48900,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['PowerPoint Game', 'OOXML Triggers', 'VBA Macro', 'Interactive Lesson', 'Slide Show'],
    toolchain: 'Python OOXML, PowerPoint .pptm / .pptx, VBA Module Generator, Audio WAV/MP3 Embed',
    commands: [
      { cmd: '/build-quiz-game', desc: 'Tạo game trắc nghiệm 10–30 câu chạy trong Slide Show với nút đúng/sai & hiệu ứng phản hồi.' },
      { cmd: '/wire-triggers', desc: 'Sinh cây XML interactiveSeq (onClick -> spTgt) liên kết chính xác spid không lỗi Repair.' },
      { cmd: '/inject-vba-hud', desc: 'Tạo module VBA tính điểm nhiều đội, đồng hồ đếm ngược và nút Reset toàn màn chơi.' },
      { cmd: '/lock-kiosk', desc: 'Tắt advClick="0" toàn bộ slide game để bấm trượt không nhảy nhầm slide.' }
    ],
    fullMarkdown: `---
name: powerpoint-interactive-game-trigger-vba-architect
description: Dùng khi người dùng muốn xây dựng game PowerPoint tương tác nhiều lớp chạy trong Slide Show (Quiz, Lật mảnh ghép, RPG Boss HP, Escape Room, Board Game) sử dụng OOXML Interactive Trigger (nodeType="interactiveSeq"), nhánh Hyperlink và kịch bản VBA quản lý điểm số/đồng hồ.
version: 5.0.0
tier: APEX
commands: [/build-quiz-game, /wire-triggers, /inject-vba-hud, /lock-kiosk]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# POWERPOINT INTERACTIVE GAME, TRIGGER & VBA ARCHITECT

## 1. SIÊU LỆNH THỰC THI
- \`/build-quiz-game [chủ đề] [số câu]\` → Thiết kế sân khấu 5 lớp Z-Index, hitbox đặc >= 1.8"×0.85", hiệu ứng đúng/sai và nút Next.
- \`/wire-triggers\` → Gắn \`evt="onClick"\` chính xác theo \`spid\` của shape nút bấm.
- \`/inject-vba-hud\` → Xuất module VBA chuẩn \`Option Explicit\` cập nhật bảng điểm Team A / Team B xuyên toàn bộ slide.
- \`/lock-kiosk\` → Khóa \`advClick="0"\` trên mọi slide game tránh nhảy slide ngoài ý muốn.

## 2. MÃ VBA SCOREBOARD & TIMER ENGINE CHUẨN KHÔNG LỖI RUNTIME
\`\`\`vb
Option Explicit
Public ScoreTeamA As Long, ScoreTeamB As Long

Public Sub ResetGame()
    ScoreTeamA = 0: ScoreTeamB = 0
    SyncScoreboards
    SlideShowWindows(1).View.GotoSlide 1
End Sub

Public Sub AddTeamScore(ByVal team As String, ByVal delta As Long)
    If team = "A" Then ScoreTeamA = ScoreTeamA + delta
    If team = "B" Then ScoreTeamB = ScoreTeamB + delta
    SyncScoreboards
End Sub

Public Sub SyncScoreboards()
    Dim sld As Slide, shp As Shape
    For Each sld In ActivePresentation.Slides
        For Each shp In sld.Shapes
            If shp.Name = "HUD_A" Then shp.TextFrame.TextRange.Text = "TEAM A: " & ScoreTeamA
            If shp.Name = "HUD_B" Then shp.TextFrame.TextRange.Text = "TEAM B: " & ScoreTeamB
        Next shp
    Next sld
End Sub
\`\`\``
  },
  {
    id: 'SKL-0003',
    slug: 'roblox-cinematic-video-luau-cutscene-director',
    domain: 'roblox',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Roblox Cinematic Video & Luau Camera Cutscene Director',
    summary: 'Đạo diễn video điện ảnh trong Roblox Studio: Hệ thống Camera CFrame Bezier/Catmull-Rom Spline, DepthOfField kéo nét tự động, FOV Whip-Pan, Perlin Trauma Shake và đồng bộ BPM 60fps.',
    version: 'v5.4',
    words: 4120,
    rating: 5.0,
    installs: 74100,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Roblox Video', 'Luau Cutscene', 'Camera Spline', 'DepthOfField', 'Roblox Studio'],
    toolchain: 'Roblox Studio, Luau Strict, RunService.RenderStepped, TweenService, Future Lighting, OBS 60fps CQP16',
    commands: [
      { cmd: '/director-cut', desc: 'Tạo storyboard shot-by-shot + script Luau CameraDirector Catmull-Rom hoàn chỉnh.' },
      { cmd: '/rack-focus', desc: 'Thiết lập DepthOfFieldEffect kéo nét động theo khoảng cách tới TargetPart mỗi frame.' },
      { cmd: '/trauma-shake', desc: 'Tạo hiệu ứng rung máy Perlin Noise suy giảm bậc 2 theo va chạm hoặc beat nhạc.' },
      { cmd: '/cinema-record', desc: 'Tắt sạch CoreGui/chuột, khóa Render Quality 21, bật Letterbox 2.39:1 chuẩn quay OBS.' }
    ],
    fullMarkdown: `---
name: roblox-cinematic-video-luau-cutscene-director
description: Dùng khi người dùng muốn làm video điện ảnh, trailer game, cutscene cốt truyện hoặc machinima trong Roblox Studio bằng Luau Strict: điều khiển Camera theo đường cong Catmull-Rom/Bezier, kéo nét DepthOfField tự động, FOV Dolly Zoom, rung máy Perlin Noise và đồng bộ cắt cảnh theo BPM nhạc.
version: 5.4.0
tier: APEX
commands: [/director-cut, /rack-focus, /trauma-shake, /cinema-record]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# ROBLOX CINEMATIC VIDEO & LUAU CAMERA CUTSCENE DIRECTOR

## 1. SIÊU LỆNH THỰC THI
- \`/director-cut [cảnh/game] [BPM] [thời lượng]\` → Sinh trọn bộ ModuleScript \`CameraDirector.luau\` + mảng Shot Keyframes đồng bộ nhịp BPM.
- \`/rack-focus [targetPart]\` → Gắn hệ thống kéo nét tự động \`DepthOfFieldEffect\` xóa phông mượt như ống kính 50mm f/1.4.
- \`/trauma-shake [cường độ 0-1]\` → Kích hoạt rung máy 3 trục dựa trên \`math.noise()\` không giật cục.
- \`/cinema-record\` → Script chuẩn bị phim trường: tắt CoreGui, ẩn chuột, dựng thanh Letterbox 2.39:1 và áp Future Lighting.

## 2. PRODUCTION LUAU CAMERA SPLINE & TRAUMA SHAKE ENGINE
\`\`\`lua
--!strict
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")

local CameraDirector = {}

export type Shot = {
    CFrame: CFrame,
    FOV: number,
    Duration: number,
    ShakeTrauma: number?,
    FocusTarget: BasePart?,
}

local function catmullRom(p0: Vector3, p1: Vector3, p2: Vector3, p3: Vector3, t: number): Vector3
    local t2 = t * t
    local t3 = t2 * t
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
end

function CameraDirector.Play(camera: Camera, shots: { Shot }, onDone: (() -> ())?)
    camera.CameraType = Enum.CameraType.Scriptable
    local dof = Lighting:FindFirstChildOfClass("DepthOfFieldEffect")
    local idx, elapsed, trauma = 1, 0, 0
    local conn: RBXScriptConnection
    conn = RunService.RenderStepped:Connect(function(dt)
        local cur, nxt = shots[idx], shots[idx + 1]
        if not cur or not nxt then
            conn:Disconnect()
            if onDone then onDone() end
            return
        end
        elapsed += dt
        local a = math.clamp(elapsed / math.max(cur.Duration, 0.01), 0, 1)
        local s = a * a * (3 - 2 * a)
        local p0 = (shots[idx - 1] or cur).CFrame.Position
        local p3 = (shots[idx + 2] or nxt).CFrame.Position
        local pos = catmullRom(p0, cur.CFrame.Position, nxt.CFrame.Position, p3, s)
        local rot = cur.CFrame.Rotation:Lerp(nxt.CFrame.Rotation, s)

        if cur.ShakeTrauma and elapsed < 0.05 then trauma = math.min(1, trauma + cur.ShakeTrauma) end
        trauma = math.max(0, trauma - dt * 1.8)
        local mag, tNow = trauma * trauma, os.clock() * 28
        local shake = CFrame.new(math.noise(tNow, 1.3) * mag * 0.65, math.noise(tNow, 4.7) * mag * 0.65, 0)
            * CFrame.Angles(0, 0, math.rad(math.noise(tNow, 9.1) * mag * 4.5))

        camera.CFrame = CFrame.new(pos) * rot * shake
        camera.FieldOfView = cur.FOV + (nxt.FOV - cur.FOV) * s
        if dof and cur.FocusTarget then
            dof.FocusDistance = (camera.CFrame.Position - cur.FocusTarget.Position).Magnitude
        end
        if a >= 1 then idx += 1; elapsed = 0 end
    end)
end

return CameraDirector
\`\`\``
  },
  {
    id: 'SKL-0004',
    slug: 'roblox-moon-animator-vfx-anime-impact-master',
    domain: 'roblox',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Roblox Moon Animator 2, Anime VFX & Impact Frame Pipeline',
    summary: 'Quy trình làm video chiến đấu Roblox đẳng cấp Anime: Keyframe Moon Animator 2 (Anticipation → Smear → Hitstop), Impact Frame trắng-đen 2 khung hình, Flipbook ParticleEmitter và Beam Sword Slash.',
    version: 'v5.1',
    words: 3790,
    rating: 4.99,
    installs: 61800,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Roblox VFX', 'Moon Animator 2', 'Impact Frames', 'Anime Combat', 'ParticleEmitter'],
    toolchain: 'Roblox Studio, Moon Animator 2, Blender R15/R6 Exporter, Luau VFX Emitter, Flipbook Textures',
    commands: [
      { cmd: '/choreo-fight', desc: 'Lập bảng khung hình 60fps chi tiết từng nhịp Anticipation/Action/Hitstop cho Moon Animator 2.' },
      { cmd: '/impact-frame', desc: 'Xuất script Luau kích hoạt Impact Frame âm bản 2 khung hình + Hitstop đồng bộ hai nhân vật.' },
      { cmd: '/emit-vfx', desc: 'Sinh hệ thống EmitBurst chuẩn thuộc tính EmitCount/EmitDelay + Beam Sword Slash.' },
      { cmd: '/optimize-vfx', desc: 'Tối ưu ngân sách hạt <= 650 active particles giữ cứng 60fps khi quay video.' }
    ],
    fullMarkdown: `---
name: roblox-moon-animator-vfx-anime-impact-master
description: Dùng khi người dùng muốn làm video đánh nhau Roblox phong cách Anime (The Strongest Battlegrounds, Blox Fruits, Jujutsu), dựng hoạt ảnh Moon Animator 2, hiệu ứng Impact Frame 2 khung hình, Hitstop 45–85ms, ParticleEmitter Flipbook 8x8 và vệt chém Beam/Mesh.
version: 5.1.0
tier: APEX
commands: [/choreo-fight, /impact-frame, /emit-vfx, /optimize-vfx]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# ROBLOX MOON ANIMATOR 2, ANIME VFX & IMPACT FRAME PIPELINE

## 1. NHỊP VÀNG CHIẾN ĐẤU ROBLOX (60FPS TIMING SPEC)
- **Anticipation (8–14 frames)**: Hạ trọng tâm \`LowerTorso\`, xoay vai lấy đà (\`Quad Out\`).
- **Action Burst (2–4 frames)**: Đẩy đòn qua điểm va chạm bằng \`Exponential Out\` + Mesh Smear.
- **Hitstop + Impact Frame (45–85ms)**: Đóng băng tốc độ \`AnimationTrack:AdjustSpeed(0)\` + chớp \`ColorCorrectionEffect\` trắng-đen âm bản đúng 2 khung hình.
- **Follow-Through (12–20 frames)**: Trễ pha tóc/áo choàng 3 frame tạo trọng lượng thật.

## 2. PRODUCTION LUAU IMPACT FRAME & EMITBURST
\`\`\`lua
--!strict
local Lighting = game:GetService("Lighting")
local TweenService = game:GetService("TweenService")

local ImpactFX = {}

function ImpactFX.Trigger(fadeTime: number)
    local cc = Instance.new("ColorCorrectionEffect")
    cc.Saturation = -1; cc.Contrast = 9; cc.Brightness = -0.22; cc.Parent = Lighting
    task.wait(0.032)
    cc.Contrast = -7; cc.Brightness = 0.55
    task.wait(0.028)
    local tw = TweenService:Create(cc, TweenInfo.new(fadeTime, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
        Saturation = 0, Contrast = 0, Brightness = 0
    })
    tw:Play(); tw.Completed:Once(function() cc:Destroy() end)
end

function ImpactFX.EmitAll(root: Instance)
    for _, d in ipairs(root:GetDescendants()) do
        if d:IsA("ParticleEmitter") then
            task.delay(d:GetAttribute("EmitDelay") or 0, function() d:Emit(d:GetAttribute("EmitCount") or 12) end)
        end
    end
end

return ImpactFX
\`\`\``
  },
  {
    id: 'SKL-0005',
    slug: 'ai-video-cinema-veo-omni-continuity-director',
    domain: 'video',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'AI Video Cinema Director (Veo / Gemini Omni / Kling / Sora Continuity)',
    summary: 'Đạo diễn phim AI đa cảnh đồng nhất nhân vật & ánh sáng: Character Bible Seed Lock, Prompt 6 tầng chuẩn quang học, First-to-Last-Frame Morph Transition và Pipeline hậu kỳ FFmpeg.',
    version: 'v5.3',
    words: 3980,
    rating: 4.99,
    installs: 67500,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['AI Video', 'Gemini Omni', 'Veo 3', 'Kling', 'Continuity', 'FFmpeg'],
    toolchain: 'Gemini Omni 1.2 / Veo / Kling / Runway Gen-4, google-genai SDK, FFmpeg 7, Whisper',
    commands: [
      { cmd: '/shot-bible', desc: 'Khởi tạo Character & Lighting Bible bất biến chống đổi mặt/đổi áo xuyên 20 cảnh.' },
      { cmd: '/write-shots', desc: 'Xuất Shot-List đầy đủ theo công thức quang học 6 tầng sẵn sàng nạp vào Veo/Omni/Kling.' },
      { cmd: '/ffmpeg-master', desc: 'Tạo lệnh FFmpeg ghép nối xfade mượt, áp màu điện ảnh & chuẩn âm thanh -14 LUFS.' },
      { cmd: '/viral-reframe', desc: 'Cắt khung dọc 9:16 + gắn phụ đề Karaoke ASS động khớp từng từ cho Shorts/TikTok.' }
    ],
    fullMarkdown: `---
name: ai-video-cinema-veo-omni-continuity-director
description: Dùng khi người dùng muốn đạo diễn video AI nhiều cảnh liên tục giữ đồng nhất nhân vật, trang phục, ánh sáng và góc máy trên Gemini Omni, Veo, Kling, Runway hoặc Sora, kèm hậu kỳ ghép phim & chuẩn hóa âm thanh tự động bằng FFmpeg.
version: 5.3.0
tier: APEX
commands: [/shot-bible, /write-shots, /ffmpeg-master, /viral-reframe]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# AI VIDEO CINEMA DIRECTOR & MULTI-SHOT CONTINUITY SYSTEM

## 1. CÔNG THỨC 6 TẦNG CHO MỌI SHOT AI VIDEO
\`[Camera Movement & Lens 35mm/50mm] + [Immutable Character & Wardrobe Anchor] + [1 Single Physical Action Beat] + [Foreground/Midground/Background Depth] + [Physical Lighting Kelvin & Film Texture] + [Foley Audio & Negative Lock]\`

## 2. PIPELINE GHÉP PHIM & ÂM THANH CHUẨN PHÁT SÓNG (FFMPEG)
\`\`\`bash
ffmpeg -y -i s1.mp4 -i s2.mp4 -i bgm.wav \\
  -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24[v0];[1:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24[v1];[v0][v1]xfade=transition=fade:duration=0.35:offset=4.65[vout];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11[aout]" \\
  -map "[vout]" -map "[aout]" -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart master.mp4
\`\`\``
  },
  {
    id: 'SKL-0006',
    slug: 'animation-gsap-webgl-kinetic-choreographer',
    domain: 'animation',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'GSAP 3, ScrollTrigger & WebGL 60fps Kinetic Motion Engine',
    summary: 'Thiết kế hiệu ứng xuất hiện trang, SplitText chữ điện ảnh, ScrollTrigger choreography, WebGL Shaders và chuyển động 60fps GPU Compositor chuẩn Awwwards.',
    version: 'v5.1',
    words: 3720,
    rating: 4.99,
    installs: 55400,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Animation', 'GSAP 3', 'SplitText', 'WebGL', '60fps GPU', 'Page Entrance'],
    toolchain: 'GSAP 3.12, ScrollTrigger, Flip, Three.js / GLSL, Lenis, CSS GPU Compositor',
    commands: [
      { cmd: '/entrance-choreo', desc: 'Tạo hệ thống Preloader Curtain + Masked SplitText + Count-Up Hero Entrance mượt 60fps.' },
      { cmd: '/scroll-scenes', desc: 'Xây dựng chuỗi cảnh cuộn ScrollTrigger có pin, scrub và stagger tinh tế.' },
      { cmd: '/gpu-audit', desc: 'Quét và loại bỏ mọi animation gây Layout Thrashing (top/left/width/height).' },
      { cmd: '/shader-canvas', desc: 'Sinh WebGL Fragment Shader nền hạt vàng/điện ảnh nhẹ < 2ms/frame.' }
    ],
    fullMarkdown: `---
name: animation-gsap-webgl-kinetic-choreographer
description: Dùng khi người dùng cần tạo hiệu ứng xuất hiện trang (Preloader, SplitText, ScrollTrigger, Flip Morph, WebGL Shader) mượt 60–120fps chỉ dùng GPU Compositor và tôn trọng prefers-reduced-motion.
version: 5.1.0
tier: APEX
commands: [/entrance-choreo, /scroll-scenes, /gpu-audit, /shader-canvas]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# GSAP 3, SCROLLTRIGGER & WEBGL 60FPS KINETIC MOTION ENGINE

## 1. HỆ THỐNG ĐƯỜNG CONG ĐỘC QUYỀN
- **Luxury Reveal**: \`cubic-bezier(0.16, 1, 0.3, 1)\` / GSAP \`power4.out\`.
- **Magnetic Spring**: \`back.out(1.4)\` hoặc Spring \`stiffness: 320, damping: 26\`.
- **Curtain Wipe**: \`expo.inOut\` trên \`clip-path: inset(...)\`.

## 2. CODE CHOREOGRAPHY CHẠY THẬT
\`\`\`javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function bootPageEntrance() {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({ defaults: { ease: 'power4.out', duration: 0.9 } })
      .from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.55 })
      .from('.hero-line', { yPercent: 115, stagger: 0.09 }, '-=0.3')
      .from('.hero-card', { y: 28, opacity: 0, stagger: 0.08 }, '-=0.5');
  });
}
\`\`\``
  }
];
