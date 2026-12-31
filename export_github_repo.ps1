# APEXFORGE V8 — Export ALL 6,000 Individual SKILL.md Files + 4,000 Studio Mega-Prompt .md Files (25 Domains, 100% Open)
$ErrorActionPreference = "Stop"
$utf8 = New-Object System.Text.UTF8Encoding($false)

$srcRoot = "C:\Users\hoang\.gemini\antigravity\scratch\apexforge-skill-vault"
$repoDir = "C:\Users\hoang\.gemini\antigravity\scratch\apexforge-github-repo"
if (Test-Path $repoDir) { Remove-Item $repoDir -Recurse -Force }
New-Item -ItemType Directory -Force -Path $repoDir | Out-Null

# Copy V8 standalone website & deploy configs
Copy-Item (Join-Path $srcRoot "index.html") (Join-Path $repoDir "index.html")
Copy-Item (Join-Path $srcRoot "apexforge.html") (Join-Path $repoDir "apexforge.html")
Copy-Item (Join-Path $srcRoot "vercel.json") (Join-Path $repoDir "vercel.json")
Copy-Item (Join-Path $srcRoot "netlify.toml") (Join-Path $repoDir "netlify.toml")

# V8 Domain Execution Specs — Real Contracts, Visual Mastery, Golden Constants, Bug Traps & Runnable Code Anchors
$specs = @{
  getai = @{
    deliverable = "Hệ thống Get AI Ultra-Low-Token (Semantic DSL Compressor, Delta-Patch Unified Diff, Prompt Prefix Caching, Zero-Fluff Output) cắt giảm 75-85% lượng token tiêu thụ mà vẫn xuất thành phẩm đạt 9.9/10 ngay lượt 1."
    visualSpec = "Đầu ra cô đọng tuyệt đối, 0 lời chào xã giao, 0 giải thích thừa, chỉ xuất đúng mã nguồn/diff/cấu hình cần chạy kèm bảng kiểm tự sửa thầm 5 điểm."
    constants = "Token Reduction 75-85% | Prefix Cache Hit >=85% | Delta-Only Patching | Zero-Fluff Output | Silent 5-Point QA (0 Retry)."
    bugTraps = "1) Nạp toàn bộ file dài hàng nghìn dòng vào context thay vì cắt đúng cửa sổ AST +/-18 dòng quanh hàm đích. 2) In lại nguyên file 800 dòng chỉ để sửa 5 dòng gây lãng phí 95% output token. 3) Cắt xén code bằng '// TODO' khiến phải nhắn lại nhiều lượt tốn gấp 3 lần token."
    code = @'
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
'@
  }
  powerpoint = @{
    deliverable = "1 kịch bản Python hoàn chỉnh (python-pptx + lxml) chạy 1 lệnh xuất file .pptx 16:9 (13.333 x 7.5 in) sạch 100% không báo Repair, kèm sơ đồ Morph !!object giữa các slide và kịch bản kiểm tra tràn chữ."
    visualSpec = "Tách rạch ròi Chế độ A (Ảnh full-bleed 16:9 phủ gradient đen 65%->0%, cấm sticker/box đè mặt) và Chế độ B (Nền sạch Obsidian #0B0B0F hoặc Ivory #F7F7F2, lưới Bento 12 cột, lề an toàn 0.65 in, khoảng trắng >=35%, thanh nhấn Gold đúng 2pt, tối đa 35 từ/slide, font Be Vietnam Pro + Space Grotesk)."
    constants = "Slide 13.333x7.5 in | Safe margin L/R=0.65 in, T/B=0.55 in | Headline 40-54pt Bold | Body 15-17pt line_spacing=1.28 | Morph duration=700ms (>=50% lượt chuyển) | Chỉ dùng Fade 450ms & Float In 550ms."
    bugTraps = "1) Đặt p:transition sau p:timing gây Repair 100%. 2) Gán font thiếu dấu tiếng Việt gây lỗi nhảy ký tự. 3) Nhồi >45 từ/slide không kiểm chiều cao text_frame gây tràn khung. 4) Tạo chấm Morph 2px giả thay vì Morph vật thể lớn >=12% diện tích."
    code = @'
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
'@
  }
  animation = @{
    deliverable = "Mã nguồn Motion Production (GSAP 3 + ScrollTrigger / CSS GPU / Three.js) chạy mượt 60-120fps, có timeline phân nhịp, hỗ trợ prefers-reduced-motion và cleanup hủy listener chống rò rỉ RAM."
    visualSpec = "Chuyển động có trọng lượng điện ảnh (Anticipation -> Acceleration -> Settle), đường cong power4.out / cubic-bezier(0.16,1,0.3,1), stagger 60-90ms, chỉ animate transform/opacity/clip-path trên GPU."
    constants = "Entrance <=950ms | Micro-hover 180-240ms | Stagger 0.065-0.09s | Frame budget <=16.6ms (60fps) | Cấm animate top/left/width/height/margin."
    bugTraps = "1) Animate top/left/height gây Layout Thrashing giật khung hình. 2) Không gọi ctx.revert() khi unmount gây lỗi ScrollTrigger lặp. 3) Quên media query prefers-reduced-motion. 4) Bỏ will-change bừa bãi gây tràn VRAM."
    code = @'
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
'@
  }
  video = @{
    deliverable = "Shot-Bible 6 tầng bất biến (Nhân vật + Trang phục + Ánh sáng Kelvin + Ống kính mm) sẵn sàng dán thẳng vào Veo 3 / Gemini Omni / Kling, kèm lệnh FFmpeg hậu kỳ ghép cảnh, chỉnh màu và chuẩn âm lượng -14 LUFS."
    visualSpec = "Khóa 100% continuity giữa các shot (cùng nhiệt độ màu 3200K/5600K, tỷ lệ khung 16:9 24fps hoặc 9:16 30fps, độ sâu tiền cảnh-trung cảnh-hậu cảnh, tối đa 1 động tác vật lý rõ ràng mỗi clip 5-8 giây)."
    constants = "Master H.264 High CRF 16 yuv420p | 24fps Cinema / 30fps Shorts | Audio AAC 192k 48kHz loudnorm I=-14 TP=-1.5 LRA=11 | Xfade 0.30-0.45s."
    bugTraps = "1) Nhồi 3-4 hành động vào 1 shot 5 giây làm AI Video méo tay/biến dạng mặt. 2) Không lặp lại Character Anchor ở shot 2+ khiến nhân vật đổi áo. 3) Xuất FFmpeg thiếu -pix_fmt yuv420p khiến trình phát không xem được."
    code = @'
ffmpeg -y -i shot_01.mp4 -i shot_02.mp4 -i bgm.wav \
  -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,setsar=1[v0];\
[1:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,setsar=1[v1];\
[v0][v1]xfade=transition=fade:duration=0.35:offset=4.65[vout];\
[2:a]loudnorm=I=-14:TP=-1.5:LRA=11[aout]" \
  -map "[vout]" -map "[aout]" -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart master_cinema.mp4
'@
  }
  roblox = @{
    deliverable = "ModuleScript Luau --!strict hoàn chỉnh (Cutscene Camera Bezier / Impact Frame / VFX EmitBurst) kèm hướng dẫn phân cấp Explorer, bảng Timing 60fps Moon Animator 2 và thông số Future Lighting."
    visualSpec = "Hiệu ứng Anime sắc nét (Anticipation 10f -> Action 3f -> Hitstop 65ms + Impact Frame trắng-đen 2f -> Follow-through 14f), Future Lighting Bloom Intensity 0.35, ColorCorrection tương phản cao, tổng hạt active <=650 giữ cứng 60fps."
    constants = "FOV 70->42->82 | RenderStepped Priority.Camera.Value+1 | Impact Flash 0.032s+0.028s | Hitstop 45-85ms | Max Active Particles <=650."
    bugTraps = "1) Không khôi phục CameraType = Custom sau cutscene gây kẹt góc nhìn. 2) Không :Disconnect() RenderStepped gây tụt FPS nặng. 3) Quên --!strict và nil-check HumanoidRootPart gây crash khi nhân vật reset."
    code = @'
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
'@
  }
  roblox_dev = @{
    deliverable = "Hệ thống Server/Client Luau --!strict theo mô hình Server-Authoritative (RemoteEvent validation, rate-limit, session-locked DataStore/ProfileService, không lộ lỗ hổng Exploit)."
    visualSpec = "Phản hồi UI tức thì (TweenService Quad Out 180ms), Scale-based UI có UIAspectRatioConstraint không méo trên Mobile/PC, feedback sát thương & cooldown rõ ràng."
    constants = "Remote Cooldown Guard >=0.12s | Distance Tolerance <=14 studs | Max Payload Validation | Auto-Save 180s + BindToClose 25s."
    bugTraps = "1) Tin tưởng damage/tiền gửi từ Client khiến hacker spam Remote. 2) Dùng SetAsync thay UpdateAsync gây mất dữ liệu khi đổi server. 3) Memory leak không dọn table player trong PlayerRemoving."
    code = @'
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
'@
  }
  webdev = @{
    deliverable = "Mã nguồn Full-Stack / Web App chạy thật 100% không phụ thuộc thừa, có kiểu dữ liệu chặt chẽ, xử lý lỗi biên đầy đủ (loading, empty, error, retry), semantic HTML + responsive 375px->1920px."
    visualSpec = "Thiết kế tối giản chuẩn Studio (Light/Dark semantic tokens, tỷ lệ tương phản >=7:1, 100% icon SVG có viền sắc nét không dùng emoji, phân cấp typography rõ ràng, khoảng trắng thoáng)."
    constants = "LCP <1.8s | CLS <0.05 | Touch target >=44px | Debounce search 120ms | Strict XSS escaping trên toàn bộ dữ liệu động."
    bugTraps = "1) Chèn innerHTML chưa escape gây lỗ hổng XSS. 2) Render toàn bộ 3,000+ DOM nodes cùng lúc gây đứng trang thay vì phân trang/windowing. 3) Bỏ quên xử lý responsive mobile ở 375px."
    code = @'
export function safeHtml(input: unknown): string {
  return String(input ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
'@
  }
  uiux = @{
    deliverable = "Hệ thống Design Tokens CSS đầy đủ (Light + Dark mode, Surface elevation, Border hairlines, Typography scale clamp()), kèm Component Specs và Audit tương phản WCAG AAA."
    visualSpec = "Tông Đen Obsidian (#0B0B0F) × Trắng Ngà (#F6F6F2 / #FFFFFF) × Vàng Hoàng Kim (#C89200 / #F5C518), viền 1px sắc gọn, 100% SVG stroke icon đồng bộ nét 1.8px, không bóng đổ đục."
    constants = "Base grid 4px/8px | Border-radius 8/12/16px | Contrast body >=7:1 | Focus ring 2px solid gold | Line-height body 1.65."
    bugTraps = "1) Dùng màu vàng sáng #F5C518 làm màu chữ trực tiếp trên nền trắng gây mờ không đọc được (phải dùng #9A6F00/#B07D00). 2) Lạm dụng nhiều kích cỡ radius và shadow lộn xộn. 3) Trộn emoji màu vào giao diện chuyên nghiệp."
    code = @'
:root, [data-theme="light"] {
  --bg-page: #F6F6F2; --bg-card: #FFFFFF; --ink: #0B0B0F; --ink-muted: #525260;
  --gold-accent: #C89200; --gold-text: #9A6F00; --border: rgba(11,11,15,0.11);
  --shadow-card: 0 2px 6px rgba(11,11,15,0.04), 0 12px 28px rgba(11,11,15,0.06);
}
'@
  }
  agents = @{
    deliverable = "Tệp SKILL.md / MCP Server hoàn chỉnh có Frontmatter trigger chuẩn, Input/Output JSON Schema chặt, lệnh thực thi xác định, cơ chế timeout/retry và kịch bản Eval kiểm chứng."
    visualSpec = "Đầu ra Markdown cấu trúc rõ ràng, phân tách rạch ròi giữa Khế ước Đầu ra, Mã nguồn thực thi và Bảng kiểm QA; không thừa lời xã giao."
    constants = "YAML Frontmatter chuẩn | JSON Schema strict | Tool timeout <=30s | Max retry=3 exponential backoff | Eval pass rate >=95%."
    bugTraps = "1) Description chung chung khiến AI không nhận diện được lúc nào cần kích hoạt Skill. 2) Không validate tham số tool gây crash hoặc prompt injection. 3) Không kiểm tra edge-case khi API trả rỗng."
    code = @'
from pydantic import BaseModel, Field

class SkillExecutionInput(BaseModel):
    goal: str = Field(..., min_length=5, description="Mục tiêu cụ thể cần AI thực thi")
    strict_qa: bool = Field(default=True, description="Bắt buộc chạy cổng kiểm định 5 điểm")
'@
  }
  "3d" = @{
    deliverable = "Script Blender Python (bpy 4.2+) hoặc thông số Cycles AgX + Geometry Nodes dựng cảnh 3D tự động, khóa ánh sáng 3 điểm, vật liệu PBR vật lý và xuất render/GLB sạch."
    visualSpec = "Ánh sáng 3 điểm chuẩn studio (Key 4800K, Fill mềm, Rim Gold tách khối), Color Management AgX Punchy, lưới Quad sạch không N-gon gãy bóng."
    constants = "Cycles Samples 128-256 + OpenImageDenoise | Focal Length 50-85mm | PBR Roughness 0.15-0.45 | GLB Draco <5MB."
    bugTraps = "1) Quên Apply Scale (Ctrl+A) làm méo Bevel & UV. 2) Không bật AgX dẫn đến cháy sáng vùng Gold. 3) Nhập cứng đường dẫn ảnh texture thay vì đóng gói relative/pack."
    code = @'
import bpy
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 160
scene.cycles.use_denoising = True
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Punchy'
'@
  }
  gamedev = @{
    deliverable = "Kiến trúc mã nguồn Game Engine (Unity C# / Unreal / Godot) có State Machine tách biệt Input-Logic-VFX, Object Pooling không phát sinh GC Alloc trong vòng lặp Update."
    visualSpec = "Game Feel đẳng cấp: Input Buffering 120ms, Coyote Time 100ms, Hitstop 50ms, Camera Trauma Shake tắt dần mượt theo bình phương."
    constants = "Fixed Timestep 60Hz | GC Alloc 0B/frame trong Update | Input Buffer 0.12s | Pool prewarm >=32 instances."
    bugTraps = "1) Gọi Instantiate/Destroy liên tục cho đạn & VFX gây giật GC spike. 2) Dùng GetComponent trong Update(). 3) Trộn logic vật lý vào Update thay vì FixedUpdate."
    code = @'
public sealed class HitstopController {
    private float _remaining;
    public void Trigger(float sec) => _remaining = System.Math.Max(_remaining, sec);
    public float Tick(float dt) { if (_remaining <= 0f) return dt; _remaining -= dt; return 0f; }
}
'@
  }
}

$defaultSpec = @{
  deliverable = "Thành phẩm Production hoàn chỉnh 100% (mã nguồn / tài liệu kỹ thuật / cấu hình triển khai thực tế), không dùng giả lập, không bỏ trống TODO, kèm hướng dẫn vận hành từng bước và bộ kiểm thử xác minh."
  visualSpec = "Trình bày đẳng cấp Studio: bố cục sạch, phân cấp thông tin rõ ràng từ tổng quan đến chi tiết kỹ thuật, số liệu cụ thể có đơn vị đo, tương phản sắc nét và chuẩn hóa tiếng Việt đầy đủ dấu."
  constants = "Zero Placeholder | Zero Syntax Error | Deterministic Output | Benchmarkable Metrics >=9.5/10 | Reproducible Setup."
  bugTraps = "1) Trả lời lý thuyết chung chung thay vì xuất sản phẩm chạy thật. 2) Cắt xén mã nguồn bằng '// ... phần còn lại tự viết'. 3) Bỏ qua xử lý lỗi biên, dữ liệu rỗng và kiểm tra tương thích môi trường."
  code = @'
# Verification Gate Checklist (Execute Before Final Delivery)
# [1] Syntax & Build Check   : 0 errors, 0 missing imports
# [2] Visual / UX Polish     : Consistent tokens, clean hierarchy, zero clutter
# [3] Functional Completeness: 100% requirements covered, zero TODO/placeholders
# [4] Edge-Case Safety       : Null, empty, overflow & permission checks handled
# [5] Vietnamese Quality     : Natural phrasing, 100% accurate UTF-8 diacritics
'@
}

$domains = @(
  @{ id="getai"; name="Get AI • Ultra-Low-Token"; skills=420; prompts=280; lang="python"; cmds=@("/getai-compress","/delta-patch","/zero-fluff","/token-budget"); stack="Get AI Semantic DSL + Unified Diff + Prompt Prefix Caching + Zero-Fluff Mode"; focuses=@("Get AI Semantic DSL Prompt Compression (-85% Token)","Surgical Unified Diff & AST Delta-Patch Coding","Zero-Filler Single-Pass Deterministic Execution","Prompt Prefix Caching & 90% Cache-Hit Architecture","Micro-Context Window Slicing for Large Repositories","Ultra-Compact JSON Schema & Key-Aliasing Output","Low-Token Multi-Agent Routing & Model Tiering","Silent Self-Audit & Zero-Retry First-Shot Generation","Batched Parallel Tool-Call Orchestration Protocol","Compact Visual & Cinema Shorthand for Video/Slide AI","Token-Budget Guardrails & Hard Cost-Cap Middleware","High-Density Knowledge Distillation into SKILL.md","Streaming Incremental Patch & Memory-Lean RAG","Ultra-Short System Instructions with Max Reasoning","Context Compaction & Lossless State Checkpointing","Zero-Redundancy Code Review & Automated Bug Fixer","Compact SQL, API & Schema Synthesis Engine","Token-Optimal Roblox Luau & Python OOXML Builder","Minimal-Token Test Suite & Edge-Case Generator","Enterprise LLM Spend Reduction (-80% API Bill)") },
  @{ id="powerpoint"; name="PowerPoint & Slides"; skills=420; prompts=280; lang="python"; cmds=@("/forge-deck","/inject-morph","/audit-pptx","/wire-game"); stack="Python 3.11 + python-pptx + lxml OOXML + LibreOffice Visual QA"; focuses=@("Cinema Full-Bleed Morph Transition Engine","Zero-Repair Python OOXML Slide Generator","Interactive Slide Show Quiz & Trigger Game","VBA Scoreboard & Countdown Timer System","Bento Grid & Editorial Magazine Deck","Vietnamese Typography & Auto-Fit Guardrails","Investor Pitch Deck & Financial Storytelling","Native Editable Chart & Data Viz Automator","3D Model Morph & Camera Pan Presentation","Corporate Brand Guideline Deck Converter","Interactive Escape Room & Branching Lesson","Automated Visual QA & LibreOffice Frame Auditor","Animated Timeline & Roadmap Morph Master","Glassmorphism Scrim & Luxury Dark Deck","Boardroom Executive Summary & One-Pager","Academic Defense & Scientific Poster Slide","Multi-Layer Reveal & Spotlight Masking Deck","Training Workshop & Gamified Classroom Deck","Product Launch Keynote & Hardware Showcase","Automated Data-to-PPTX Monthly Report Engine") },
  @{ id="animation"; name="Animation & Motion"; skills=380; prompts=260; lang="javascript"; cmds=@("/choreo-entrance","/gsap-scroll","/shader-pass","/render-manim"); stack="GSAP 3.12 + ScrollTrigger + Three.js GLSL + Python Manim + After Effects JSX"; focuses=@("Cinematic Page Entrance & Masked SplitText Engine","GSAP 3 ScrollTrigger & Flip Choreography","Three.js & GLSL Shader Particle Motion","Framer Motion Spring Physics UI System","Manim Mathematical & Explainer Video Engine","After Effects ExtendScript & Expression Automator","Lottie JSON Micro-Interaction Compiler","Blender Python Keyframe & Rigging Pipeline","Kinetic SVG Typography & Path Morphing","Rive & Spine Interactive State Machine","CSS GPU 60fps Compositor Motion System","Anime Sakuga Timing & Smear Frame Director","2D Bone Rigging & Secondary Cloth Physics","Logo Reveal & Broadcast Bumper Graphics","HUD Sci-Fi Telemetry & UI Data Motion","Procedural Camera Dolly & Parallax Engine","Magnetic Cursor & Interactive Canvas Spotlight","Liquid Morphing Transitions & View Transitions API") },
  @{ id="video"; name="AI Video & Cinema"; skills=380; prompts=260; lang="bash"; cmds=@("/shot-bible","/write-shots","/ffmpeg-master","/karaoke-ass"); stack="Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles"; focuses=@("Gemini Omni & Veo Multi-Shot Cinema Director","Character & Wardrobe Consistency Seed Lock","First-to-Last-Frame Seamless Morph Pipeline","FFmpeg Automated Broadcast Mastering & LUTs","Viral TikTok/Reels/Shorts 3-Second Hook Engine","Camera Lens, Lighting & Cinematography Grammar","AI Lip-Sync, Voiceover & Multi-Speaker Mastering","Dynamic Karaoke ASS Subtitle & Caption System","Commercial Product Hero Video & Macro Shots","Documentary Storytelling & B-Roll Pacing","Music Video Beat-Sync & Visual Rhythm Engine","Color Grading ACES/Kodak Film Emulation","VFX Compositing, Green Screen & Matte Removal","Automated YouTube Faceless Video Pipeline","Multi-Camera Continuity & Storyboard Architect","Slow-Motion Optical Flow & Speed-Ramp Mastering","Anime & 3D Stylized AI Film Production","Trailers, Teasers & High-Impact Commercial Cuts") },
  @{ id="roblox"; name="Roblox Video & VFX"; skills=420; prompts=280; lang="lua"; cmds=@("/director-cut","/impact-frame","/vfx-burst","/blender-gfx"); stack="Roblox Studio + Luau Strict + Moon Animator 2 + Future Lighting + Blender 4.2 Cycles"; focuses=@("Luau Cinematic Camera & Bezier Cutscene Engine","Moon Animator 2 & R15/R6 Fight Choreography","Roblox Anime VFX: Flipbook Particles & Sword Beams","Impact Frames, Hitstop & Perlin Camera Shake","Roblox Viral Trailer & Speed-Ramp Beat-Sync Edit","Blender Cycles 3D Roblox Thumbnail & GFX Studio","Future Lighting & Photorealistic Atmosphere Setup","Roblox Machinima Storytelling & Dialogue Lip-Sync","Replay Buffer & FreeCam Cinema Recorder Tool","Ultimate Skill Awakening Cutscene Framework","PBR SurfaceAppearance & Cinema Map Set-Dressing","Anime Aura, Domain Expansion & Lightning VFX","Roblox Shorts/TikTok Gameplay Hook & Pacing","Blender-to-Roblox Rigging & Custom Mesh Anim","Roblox Spatial Combat SFX & Sub-Bass Layering","Brookhaven / Battlegrounds / Blox Fruits Edit Style","Boss Intro Entrance & Dynamic Letterbox HUD","Zero-Lag 60fps OBS Lossless Studio Capture Setup","Cinematic Rain, Volumetric Fog & God-Rays Setup","Multi-Character Synchronized Dance & Emote Cam") },
  @{ id="roblox_dev"; name="Roblox Luau Systems"; skills=320; prompts=210; lang="lua"; cmds=@("/luau-combat","/profile-store","/ui-tween","/anti-exploit"); stack="Roblox Studio + Luau Strict + Rojo + Wally + ProfileService"; focuses=@("Server-Authoritative M1 & Skill Combat Framework","ProfileService / DataStore Session-Locking Engine","Anti-Exploit Remote Validation & Rate Limiting","Modular Inventory, Gacha & Trading System","Roblox UI TweenService & Responsive Scaling","NPC AI Pathfinding, Boss Phases & State Machine","Pet Follow Physics, Tycoon & Simulator Core","Matchmaking, TeleportService & Lobby Architecture","Client-Side Prediction & Lag-Compensated Hitboxes","Monetization GamePass, DevProducts & Retention Loop","Custom Movement: Dash, Wall-Run & Slide","StreamingEnabled & Open-World Optimization") },
  @{ id="webdev"; name="Web & Full-Stack"; skills=320; prompts=210; lang="typescript"; cmds=@("/scaffold-app","/perf-100","/api-contract","/e2e-verify"); stack="TypeScript 5 + Next.js/React + PostgreSQL + Playwright"; focuses=@("Next.js App Router & Server Actions Architecture","Zero-Dependency Standalone Single-HTML Web Apps","TypeScript Strict API & Zod Schema Validation","Virtualized High-Speed Search & 10k-Row Tables","Real-Time WebSocket & Collaborative State Sync","Multi-Tenant SaaS Auth, RBAC & Billing Engine","PWA Offline-First IndexedDB & Service Workers","Edge Caching, CDN & Core Web Vitals 100/100","Interactive Canvas/SVG Data Visualization Apps","Headless CMS, Technical SEO & Structured Data","Node.js / Bun High-Concurrency Backend Services","PostgreSQL Indexing, Migrations & Query Tuning") },
  @{ id="uiux"; name="UI/UX & Design"; skills=260; prompts=170; lang="css"; cmds=@("/design-tokens","/bento-layout","/ux-audit","/micro-polish"); stack="CSS Variables + Fluid Clamp + Figma Variables + WCAG AAA"; focuses=@("Luxury Black-White-Gold Editorial Token System","Bento Grid Dashboard & Spatial Hierarchy","Micro-Interactions & Studio Notification HUDs","Dual-Theme Dark/Light Semantic Color Systems","Vietnamese Typography Scale & Diacritic Polish","Mobile-First Ergonomics & Responsive Breakpoints","Figma Auto-Layout to Production CSS Translation","High-Converting Landing Page Visual Architecture","Command Palette (Ctrl+K) & Keyboard-First UX","Accessible Modals, Drawers & Form Validation") },
  @{ id="agents"; name="AI Agents & MCP"; skills=320; prompts=210; lang="python"; cmds=@("/forge-skill","/build-mcp","/eval-agent","/rag-pipeline"); stack="Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG"; focuses=@("Antigravity & Claude SKILL.md Meta-Authoring","MCP Server Tool Design & JSON-RPC Security","Multi-Agent Swarm & Parallel Task Orchestration","Hybrid RAG, Embeddings & Citation Grounding","Deterministic Structured Output & Tool Calling","Long-Horizon Memory & Context Compaction","Automated Agent Evals & Regression Benchmarks","Browser Automation & Self-Healing Selectors","Codebase Deep-Research & Refactoring Agents","Voice Live API & Real-Time Multimodal Agents","Guardrails, Sandboxing & Injection Defense","Workflow-as-Code DAG & Parallel Fan-Out") },
  @{ id="3d"; name="3D, Blender & CAD"; skills=260; prompts=170; lang="python"; cmds=@("/bpy-scene","/geo-nodes","/pbr-gold","/pack-glb"); stack="Blender 4.2 bpy + Cycles AgX + CadQuery + glTF-Transform"; focuses=@("Blender Python (bpy) Automated Studio Renderer","Geometry Nodes Procedural Environment & Props","Hard-Surface Modeling & Clean Quad Topology","PBR Shader Nodes & Photorealistic Metals/Glass","Cycles Product Photography & Rim Lighting","UV Unwrapping, Normal Baking & 4K Textures","Parametric CAD & 3D Printing Tolerance Engine","Character Sculpting, Retopology & Weight Paint","Web3D GLB/GLTF Optimization & Draco Pipeline","Roblox/Game Ready Low-Poly Asset Optimization") },
  @{ id="gamedev"; name="Game Dev Engines"; skills=260; prompts=170; lang="csharp"; cmds=@("/combat-fsm","/pool-system","/shader-fx","/netcode-sync"); stack="Unity 6 C# / Unreal Engine 5.4 / Godot 4.3 + HLSL"; focuses=@("Game Feel, Juice, Hitstop & Screen Shake Core","Finite State Machine & Combat Combo Architect","Unity 6 C# DOTS & ScriptableObject Systems","Unreal Engine 5 Niagara VFX & Lumen Lighting","Godot 4 GDScript Modular 2D/3D Framework","Procedural Dungeon & Wave Spawner Algorithms","Multiplayer Netcode, Prediction & Lag Comp","Inventory, Crafting & Economy Balance Systems","HLSL Shader Graph Dissolve, Rim Glow & Water","Behavior Trees, Utility AI & Boss Encounters") },
  @{ id="image"; name="AI Image & Branding"; skills=220; prompts=145; lang="yaml"; cmds=@("/concept-sheet","/thumb-ctr","/studio-shot","/brand-pack"); stack="Nano Banana / Imagen 4 / Flux Pro / Midjourney"; focuses=@("Photorealistic Commercial Product Photography","Consistent Character Sheet & Multi-Angle Turnaround","Luxury Brand Identity, Logo & Packaging Mockup","Game Environment Concept Art & Matte Painting","High-CTR YouTube & Roblox Thumbnail Composition","Editorial Fashion & Studio Lighting Portraits","Architectural Exterior/Interior Photorealism","Isometric 3D Icons & UI Illustration Systems","Poster Cinema Key-Art & Typography Layout","Seamless Tileable PBR Texture Generation") },
  @{ id="audio"; name="Audio, Music & TTS"; skills=200; prompts=130; lang="bash"; cmds=@("/master-vocal","/layer-sfx","/duck-bgm","/score-bpm"); stack="Gemini TTS / Lyria / ElevenLabs + FFmpeg Loudnorm"; focuses=@("AI Voiceover, Emotion Pacing & SSML Mastering","Cinematic Trailer Sound Design & Sub-Bass Drops","Roblox & Game Combat SFX Layering Engine","AI Music Composition, BPM & Structure Control","Podcast Noise Removal, De-Esser & Broadcast EQ","Dynamic Audio Ducking & Multi-Track Mixing","Spatial 3D Ambience & Procedural Foley Scripts","TikTok/Shorts Hook Sound Effects & Beat Sync") },
  @{ id="data"; name="Python & Data Ops"; skills=220; prompts=150; lang="python"; cmds=@("/etl-fast","/auto-report","/sql-optimize","/extract-clean"); stack="Python 3.12 + Polars + DuckDB + Pydantic + SQL"; focuses=@("Python Polars & DuckDB High-Speed ETL Pipeline","Automated Excel/PDF/Word Executive Reports","SQL Analytical Queries, CTE & Window Functions","Interactive Plotly/Streamlit Analytics Dashboards","Resilient Structured Data Extraction & Cleaning","Machine Learning Feature Engineering & Evals","Scheduled Automation & Fault-Tolerant Batch Jobs","Time-Series Forecasting & Anomaly Detection") },
  @{ id="marketing"; name="Viral & Marketing"; skills=200; prompts=140; lang="markdown"; cmds=@("/viral-hook","/yt-package","/sales-copy","/seo-cluster"); stack="Retention Curve Matrix + PAS/StoryBrand + Semantic SEO"; focuses=@("YouTube High-CTR Title & Thumbnail Psychology","Short-Form Viral Script Engine (TikTok/Reels/Shorts)","High-Converting Landing Page & SaaS Copywriting","SEO Content Cluster & Semantic Search Architecture","Omnichannel Content Repurposing Matrix","Email Launch Sequence & Retention Automation","Product Launch Playbook & Community Growth Loops","Paid Ads Creative Angles & Hook Testing Matrix") },
  @{ id="devops"; name="DevOps & Cloud"; skills=170; prompts=120; lang="bash"; cmds=@("/docker-slim","/ci-deploy","/ps1-automate","/cloud-iac"); stack="Docker + GitHub Actions + Terraform + Cloudflare/Vercel"; focuses=@("Docker Multi-Stage Hardened Container Builds","CI/CD GitHub Actions Zero-Downtime Deployments","Vercel & Cloudflare Workers Edge Deployment","Terraform & Pulumi Infrastructure as Code","Windows PowerShell & Linux Bash Automation Ops","Observability, OpenTelemetry & Structured Logs","Nginx/Caddy Reverse Proxy & TLS Auto-Renewal","Kubernetes Autoscaling & Healthcheck Mastery") },
  @{ id="security"; name="Cybersecurity & AppSec"; skills=160; prompts=100; lang="yaml"; cmds=@("/owasp-audit","/harden-headers","/threat-model","/patch-vuln"); stack="OWASP ASVS + Semgrep + Trivy + CSP + OAuth2/PKCE"; focuses=@("OWASP Top 10 Web & API Security Auditing","STRIDE Threat Modeling & Zero-Trust Architecture","Authentication, OAuth2/PKCE & Session Hardening","Content Security Policy (CSP) & XSS Prevention","Supply-Chain & Dependency Vulnerability Scanning","Cloud IAM Least-Privilege & Secret Rotation","Incident Response Playbook & Forensic Triage") },
  @{ id="mobile"; name="Mobile Engineering"; skills=160; prompts=100; lang="dart"; cmds=@("/flutter-120","/native-ux","/offline-sync","/store-release"); stack="Flutter 3 + React Native Reanimated + SwiftUI + Compose"; focuses=@("Flutter 120fps Custom Painter & Fluid Animations","React Native Reanimated & Gesture Handler Pro","SwiftUI Liquid Glass & Native Haptic Design","Kotlin Jetpack Compose Modern Architecture","Offline-First Sync, SQLite & Push Notifications","Biometric Auth, Keychain & Secure Storage","App Store / Play Store ASO & Fastlane Release") },
  @{ id="ecommerce"; name="E-Commerce & SaaS"; skills=130; prompts=90; lang="markdown"; cmds=@("/cro-audit","/pricing-tier","/checkout-flow","/winback-seq"); stack="GA4 Funnels + Stripe/Shopify + A/B Conversion"; focuses=@("High-Converting Product Page & Social Proof","SaaS Pricing Psychology & Plan Comparison","Frictionless 1-Page Checkout & Cart Recovery","Onboarding Activation Funnel & AHA-Moment","Shopify / WooCommerce Speed & CRO Tuning","Subscription Retention, Upsell & Churn Prevention") },
  @{ id="finance"; name="Excel & Finance Ops"; skills=150; prompts=95; lang="python"; cmds=@("/excel-engine","/dcf-model","/kpi-board","/quant-backtest"); stack="Excel 365 XLOOKUP/VBA + Python openpyxl + NumPy"; focuses=@("Excel Dynamic Arrays, XLOOKUP & PowerQuery","Python openpyxl Automated Financial Workbook","3-Statement Financial Model & Cashflow Forecast","Startup Unit Economics: LTV, CAC & Burn","Quantitative Backtesting & Risk Metrics","Automated Invoice Reconciliation & Audits") },
  @{ id="architecture"; name="Architecture & Interior"; skills=120; prompts=80; lang="yaml"; cmds=@("/archviz-prompt","/space-plan","/lighting-plan","/material-board"); stack="Blender Cycles / D5 Render / SketchUp / Revit"; focuses=@("Photorealistic ArchViz Exterior & Golden Hour","Luxury Interior Space Planning & Ergonomics","3-Layer Architectural Lighting & Kelvin Harmony","BIM / SketchUp / Blender ArchViz Workflow","Material Moodboard, Acoustic & Biophilic Design") },
  @{ id="education"; name="Education & Courses"; skills=130; prompts=90; lang="markdown"; cmds=@("/syllabus-pro","/lesson-deck","/quiz-bank","/socratic-tutor"); stack="Bloom Taxonomy + Backward Design + Interactive PPTX"; focuses=@("Project-Based Curriculum & Syllabus Architecture","Gamified Classroom Lessons & Interactive Quizzes","Socratic AI Tutoring & Adaptive Mastery Paths","Visual Concept Breakdown & Analogy Engine","Assessment Rubrics & Automated Feedback","Online Course Script & Video Module Production") },
  @{ id="business"; name="Business, PRD & Ops"; skills=130; prompts=90; lang="markdown"; cmds=@("/write-prd","/sop-builder","/pitch-narrative","/contract-review"); stack="Pyramid Principle + RICE + OKR Trees + SOP Specs"; focuses=@("Executive PRD, RFC & Product Roadmap Authoring","Standard Operating Procedures (SOP) & Playbooks","Competitive Intelligence & Market Sizing","OKR Alignment, KPI Trees & Review Cadence","Contract Risk Redlining & Negotiation Prep","High-Stakes Executive Memo & Board Decks") },
  @{ id="robotics"; name="Hardware & Robotics"; skills=120; prompts=80; lang="cpp"; cmds=@("/esp32-fw","/pid-tune","/ros2-node","/bom-verify"); stack="PlatformIO / ESP-IDF / ROS 2 Jazzy + C++20"; focuses=@("ESP32 / STM32 Non-Blocking Embedded Firmware","ROS 2 Robotics Kinematics, TF2 & Navigation","PID Control Loops & Sensor Fusion (IMU/Kalman)","MQTT / Edge IoT Telemetry & OTA Updates","PCB Schematic Checklist & Power Budget Design") },
  @{ id="creative"; name="Screenwriting & Worlds"; skills=130; prompts=90; lang="markdown"; cmds=@("/write-script","/world-bible","/dialogue-punch","/plot-twist"); stack="3-Act Beats + Fountain Format + Character Voice"; focuses=@("Cinema & Anime Screenplay 3-Act Beat Architecture","Roblox Machinima & Short Film Dialogue Scripts","Deep Fantasy / Sci-Fi Worldbuilding & Power Systems","Character Arcs, Flaws & Emotional Subtext Mastery","Plot Twist Engineering & Foreshadowing Webs","Game Lore, Questlines & Branching RPG Narrative") }
)

$variants = @("Production Blueprint","Strict QA Pipeline","Rapid Studio Workflow","Enterprise Engine","Multi-Layer Spec","Interactive Pack","Cinematic System","Auto-Scaling Core","High-Contrast Pro","Batch Builder","Zero-Bug Master","Director Edition")
$modes = @("Architect","Generator","Director","Auditor","Automator","Optimizer","Mentor")

function Slug($s) {
  $slug = ($s.ToLower() -replace '[^a-z0-9]+','-').Trim('-')
  if ($slug.Length -gt 52) { $slug = $slug.Substring(0,52).Trim('-') }
  return $slug
}

$skillSeq = 1
$promptSeq = 1
$skillsBase = Join-Path $repoDir "skills"
$promptsBase = Join-Path $repoDir "prompts"

foreach ($d in $domains) {
  $domSkillDir = Join-Path $skillsBase $d.id
  $domPromptDir = Join-Path $promptsBase $d.id
  New-Item -ItemType Directory -Force -Path $domSkillDir | Out-Null
  New-Item -ItemType Directory -Force -Path $domPromptDir | Out-Null

  $sp = if ($specs.ContainsKey($d.id)) { $specs[$d.id] } else { $defaultSpec }
  $cmdsJoined = ($d.cmds -join ", ")
  $cmdsBullets = @(
    "- ``$($d.cmds[0]) [mục_tiêu]`` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **$($d.name)**.",
    "- ``$($d.cmds[1]) [mục_tiêu]`` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn ``$($d.stack)``.",
    "- ``$($d.cmds[2]) [sản_phẩm]`` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.",
    "- ``$($d.cmds[3]) [sản_phẩm]`` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước."
  ) -join "`n"

  for ($i = 0; $i -lt $d.skills; $i++) {
    $focus = $d.focuses[$i % $d.focuses.Count]
    $var = $variants[([int][Math]::Floor($i / $d.focuses.Count)) % $variants.Count]
    $mk = [int][Math]::Floor($i / ($d.focuses.Count * $variants.Count)) + 1
    $title = if ($mk -gt 1) { "$focus — $var Mk.$mk" } else { "$focus — $var" }
    $idStr = "SKL-" + $skillSeq.ToString("0000")
    $slug = "$($d.id)-$(Slug $focus)-$(Slug $var)" + $(if ($mk -gt 1) { "-mk$mk" } else { "" })
    $tier = if ($i -lt 6) { "APEX" } elseif ($i % 3 -eq 0) { "MASTER" } elseif ($i % 2 -eq 0) { "ELITE" } else { "PRO" }
    $skillSeq++

    $skDir = Join-Path $domSkillDir $slug
    if (Test-Path $skDir) {
      $slug = "$slug-$($idStr.ToLower())"
      $skDir = Join-Path $domSkillDir $slug
    }
    New-Item -ItemType Directory -Force -Path $skDir | Out-Null
    $md = @"
---
name: $slug
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về $focus ($($d.name)) theo chuẩn $var. Tích hợp 4 siêu lệnh ($cmdsJoined), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: $idStr
domain: $($d.name)
tier: $tier
version: 8.0.0
commands: [$cmdsJoined]
strict_mode: true
---

# $($title.ToUpper())

> **APEXFORGE V8 STUDIO CERTIFIED SKILL ($idStr | $tier TIER | 100% OPEN)**
> Lĩnh vực: **$($d.name)** | Stack thực thi: ``$($d.stack)``

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
$cmdsBullets

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
$($sp.deliverable)

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: $($sp.visualSpec)
- **Thông số kỹ thuật chuẩn**: ``$($sp.constants)``

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật ($($d.lang))
``````$($d.lang)
$($sp.code)
``````

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
$($sp.bugTraps)

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối ``// TODO``, ``# ... tự viết tiếp`` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (``$($d.cmds[0])``)
> Kích hoạt skill ``$slug``. Chạy lệnh ``$($d.cmds[0])`` cho dự án ``{{PROJECT_GOAL}}`` (đối tượng: ``{{TARGET_AUDIENCE}}``). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack ``$($d.stack)`` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (``$($d.cmds[1])``)
> Chạy ``$($d.cmds[1])`` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ ($($sp.constants)) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (``$($d.cmds[2])``)
> Chạy ``$($d.cmds[2])`` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: ``C:\Users\<Ten>\.gemini\config\skills\$slug\SKILL.md``
- **Claude Code**: ``~/.claude/skills/$slug/SKILL.md``
- **Cursor IDE**: ``.cursor/rules/$slug.mdc``
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.
"@
    [System.IO.File]::WriteAllText((Join-Path $skDir "SKILL.md"), $md, $utf8)
  }

  for ($j = 0; $j -lt $d.prompts; $j++) {
    $focus = $d.focuses[$j % $d.focuses.Count]
    $mode = $modes[([int][Math]::Floor($j / $d.focuses.Count)) % $modes.Count]
    $cyc = [int][Math]::Floor($j / ($d.focuses.Count * $modes.Count)) + 1
    $pidStr = "PRM-" + $promptSeq.ToString("0000")
    $pslug = "$pidStr-$(Slug $focus)-$($mode.ToLower())" + $(if ($cyc -gt 1) { "-$cyc" } else { "" })
    $promptSeq++

    $pmd = @"
# [$pidStr] [$mode] $focus — APEXFORGE V8 Studio Mega-Prompt
- **Lĩnh vực**: $($d.name)
- **Toolchain**: $($d.stack)
- **Chuẩn chất lượng**: V8 Zero-Bug Studio Execution Blueprint (100% Open Access)

<role>
Bạn là Principal $($d.name) $mode với 15+ năm kinh nghiệm thực chiến về **$focus**. Bạn chịu trách nhiệm bàn giao sản phẩm chạy thật ngay lần đầu, thẩm mỹ đạt chuẩn Studio quốc tế và tuyệt đối không viết mã lỗi hay nội dung chung chung.
</role>

<mission_parameters>
- **PROJECT_GOAL**: {{PROJECT_GOAL}}
- **TARGET_AUDIENCE**: {{TARGET_AUDIENCE}}
- **VISUAL_THEME**: {{VISUAL_STYLE}} (Mặc định: Obsidian Black #0B0B0F × Ivory White #F6F6F2 × Imperial Gold #C89200)
- **CONSTRAINTS**: {{CONSTRAINTS}} (Không dùng emoji; 100% tiếng Việt có dấu chuẩn xác; không cắt xén code)
</mission_parameters>

<deliverable_contract>
$($sp.deliverable)
</deliverable_contract>

<visual_and_aesthetic_mastery>
$($sp.visualSpec)
</visual_and_aesthetic_mastery>

<technical_constants_and_code_anchor>
**Hằng số kỹ thuật bắt buộc**: $($sp.constants)

**Mẫu neo kỹ thuật chuẩn ($($d.lang))**:
``````$($d.lang)
$($sp.code)
``````
</technical_constants_and_code_anchor>

<fatal_bug_traps_avoidance>
Tuyệt đối chặn trước các lỗi nghiêm trọng sau trong quá trình sinh sản phẩm:
$($sp.bugTraps)
</fatal_bug_traps_avoidance>

<mandatory_self_audit_gate>
Trước khi xuất câu trả lời cuối cùng, tự chạy kiểm định 5 bước (nếu bất kỳ mục nào dưới 9.5/10 thì tự sửa ngay trước khi bàn giao):
1. **Thực thi 0 lỗi**: Toàn bộ mã nguồn/lệnh chạy khớp cú pháp, đủ import, không gọi hàm chưa định nghĩa.
2. **Thẩm mỹ Studio**: Đúng bảng màu, khoảng trắng thoáng, phân cấp chữ rõ ràng, không dùng emoji.
3. **Đầy đủ 100%**: Cấm viết ``// TODO``, ``...`` hoặc bỏ dở phần khó.
4. **Bảo vệ biên**: Xử lý đúng trường hợp rỗng, tràn khung, hủy tài nguyên sau khi chạy.
5. **Hướng dẫn 1 bước**: Kèm lệnh chạy/cài đặt cụ thể và cách kiểm tra thành phẩm hoạt động ngay.
</mandatory_self_audit_gate>
"@
    [System.IO.File]::WriteAllText((Join-Path $domPromptDir "$pslug.md"), $pmd, $utf8)
  }
}

$totalSkills = $skillSeq - 1
$totalPrompts = $promptSeq - 1
Write-Host "EXPORTED V8 STUDIO GITHUB REPO: $totalSkills individual SKILL.md files + $totalPrompts Studio Mega-Prompt .md files in $repoDir"
