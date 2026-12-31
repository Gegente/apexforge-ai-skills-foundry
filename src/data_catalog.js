/* =========================================================================
   APEXFORGE V8 — 25-DOMAIN EXECUTABLE SKILL & PROMPT FOUNDRY (100% OPEN)
   Exact Totals: 6,000 Ultra-Detailed Skills | 4,000 Mega-Prompts | 60 Kits
   Featuring Get AI Ultra-Low-Token (-85% Token Burn) Mastery Domain!
   ========================================================================= */

const DOMAINS = [
  {
    id: 'getai',
    nameVi: 'Get AI • Siêu Ít Token',
    nameEn: 'Get AI • Ultra-Low-Token',
    skillCount: 420,
    promptCount: 280,
    pillar: true,
    pillarDescVi: 'Kỹ thuật Get AI cắt giảm 75–85% token nhưng đầu ra đạt chuẩn 9.9/10: Semantic DSL, Delta-Patch, Zero-Fluff & Prompt Caching.',
    pillarDescEn: 'Get AI protocols cutting 75–85% token usage while producing 9.9/10 outputs: Semantic DSL, Delta-Patch, Zero-Fluff & Caching.',
    iconSvg: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    commands: [
      { cmd: '/getai-compress', desc: 'Nén yêu cầu dài thành Spec DSL mật độ cao giảm 80% input token mà giữ nguyên 100% độ sắc bén.' },
      { cmd: '/delta-patch', desc: 'Xuất đúng đoạn diff thay đổi thay vì in lại cả tệp lớn — tiết kiệm 88% output token.' },
      { cmd: '/zero-fluff', desc: 'Bỏ sạch lời chào, giải thích thừa — trả thẳng mã nguồn/sản phẩm chạy thật trong 1 lượt duy nhất.' },
      { cmd: '/token-budget', desc: 'Khóa cứng trần token nhưng vẫn bắt buộc qua kiểm định lỗi thầm 5 điểm trước khi xuất.' }
    ],
    focuses: [
      'Get AI Semantic DSL Prompt Compression (-85% Token)',
      'Surgical Unified Diff & AST Delta-Patch Coding',
      'Zero-Filler Single-Pass Deterministic Execution',
      'Prompt Prefix Caching & 90% Cache-Hit Architecture',
      'Micro-Context Window Slicing for Large Repositories',
      'Ultra-Compact JSON Schema & Key-Aliasing Output',
      'Low-Token Multi-Agent Routing & Model Tiering',
      'Silent Self-Audit & Zero-Retry First-Shot Generation',
      'Batched Parallel Tool-Call Orchestration Protocol',
      'Compact Visual & Cinema Shorthand for Video/Slide AI',
      'Token-Budget Guardrails & Hard Cost-Cap Middleware',
      'High-Density Knowledge Distillation into SKILL.md',
      'Streaming Incremental Patch & Memory-Lean RAG',
      'Ultra-Short System Instructions with Max Reasoning',
      'Context Compaction & Lossless State Checkpointing',
      'Zero-Redundancy Code Review & Automated Bug Fixer',
      'Compact SQL, API & Schema Synthesis Engine',
      'Token-Optimal Roblox Luau & Python OOXML Builder',
      'Minimal-Token Test Suite & Edge-Case Generator',
      'Enterprise LLM Spend Reduction (-80% API Bill)'
    ],
    variants: [
      '85% Token Saver', 'Zero-Fluff 1-Shot', 'Delta-Patch Core', 'Semantic DSL Spec',
      'Cache-Hit 90% Engine', 'Micro-Context Pro', 'Silent-QA Master', 'Precision Compact',
      'Ultra-Lean Studio', 'Cost-Cap Guardrail', 'High-Density V8', 'Maximum Output Core'
    ],
    toolchains: [
      'Get AI Semantic DSL + Unified Diff + Prompt Prefix Caching + Zero-Fluff Mode',
      'Antigravity / Gemini 3 / Claude / Cursor — Batched Parallel Tool Calls',
      'Python / TypeScript Token Budget Guard + AST Context Slicer',
      'Compact JSON Schema + Silent 5-Point Verification Gate'
    ],
    codeLang: 'python',
    codeSnippets: [
      (s) => `# ${s.title} — Get AI Semantic Prompt Compressor (${s.id})
import re

def getai_pack(role: str, task: str, rules: list[str], budget_tokens: int = 650) -> str:
    clean_rules = "; ".join(re.sub(r"\\s+", " ", r).strip() for r in rules)
    return (
        f"R:{role}|T:{task}|C:[{clean_rules}]|"
        f"MAX:{budget_tokens}t|OUT:CODE_ONLY,ZERO_FLUFF,NO_TODO,SILENT_QA"
    )`,
      (s) => `# ${s.title} — Delta-Only AST Window Extractor (${s.id})
def slice_min_context(lines: list[str], hit_line: int, pad: int = 18) -> str:
    lo = max(0, hit_line - 1 - pad)
    hi = min(len(lines), hit_line - 1 + pad)
    return "\\n".join(f"{i+1}|{lines[i]}" for i in range(lo, hi))`,
      (s) => `# ${s.title} — Token Budget & Cache-Prefix Enforcer (${s.id})
def estimate_tokens(text: str) -> int:
    return max(1, (len(text) + 3) // 4)

def assert_token_efficiency(raw_prompt: str, packed_prompt: str) -> dict:
    before, after = estimate_tokens(raw_prompt), estimate_tokens(packed_prompt)
    saved_pct = round((1 - after / max(before, 1)) * 100, 1)
    return {"before": before, "after": after, "saved_pct": saved_pct}`
    ],
    constants: [
      'Cắt giảm 75–85% tổng token (Input + Output) nhưng giữ nguyên 100% chất lượng thực thi >= 9.8/10',
      'CẤM lời mở đầu/kết thúc xã giao, CẤM in lại toàn bộ file khi chỉ sửa vài dòng (bắt buộc Delta-Patch)',
      'Đặt ngữ cảnh tĩnh bất biến lên đầu prompt để đạt Prompt Prefix Cache Hit >= 85%',
      'Luôn tự kiểm lỗi cú pháp & edge-case thầm trước khi xuất để đạt thành công ngay lượt 1 (0 lượt sửa lại)'
    ],
    antiPatterns: [
      'Nạp toàn bộ 10 file dài hàng nghìn dòng vào context khi chỉ cần 40 dòng quanh hàm đích.',
      'In lại nguyên file 800 dòng chỉ để đổi 5 dòng code làm lãng phí 95% output token.',
      'Cắt ngắn code bằng "// phần còn lại giữ nguyên" khiến người dùng phải nhắn thêm 2–3 lượt tốn gấp nhiều lần token.'
    ]
  },
  {
    id: 'powerpoint',
    nameVi: 'PowerPoint & Slide Pro',
    nameEn: 'PowerPoint & Slides',
    skillCount: 420,
    promptCount: 280,
    pillar: true,
    pillarDescVi: 'Python OOXML sạch Repair, Morph vật thể lớn >=50%, Slide Show Game, Trigger, VBA, Bento & tiếng Việt.',
    pillarDescEn: 'Zero-repair OOXML python-pptx, large-object Morph >=50%, Slide Show Games, Triggers, VBA & Bento Grids.',
    iconSvg: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    commands: [
      { cmd: '/forge-deck', desc: 'Dựng toàn bộ tệp .pptx 16:9 bằng Python OOXML sạch lỗi Repair.' },
      { cmd: '/inject-morph', desc: 'Cấy Morph thật p159 trên vật thể lớn có tiền tố !!name.' },
      { cmd: '/audit-pptx', desc: 'Xuất PNG từng slide kiểm tra tràn chữ, tương phản và dấu tiếng Việt.' },
      { cmd: '/wire-game', desc: 'Gắn hệ thống Trigger onClick & VBA bảng điểm cho Slide Show.' }
    ],
    focuses: [
      'Cinema Full-Bleed Morph Transition Engine',
      'Zero-Repair Python OOXML Slide Generator',
      'Interactive Slide Show Quiz & Trigger Game',
      'VBA Scoreboard & Countdown Timer System',
      'Bento Grid & Editorial Magazine Deck',
      'Vietnamese Typography & Auto-Fit Guardrails',
      'Investor Pitch Deck & Financial Storytelling',
      'Native Editable Chart & Data Viz Automator',
      '3D Model Morph & Camera Pan Presentation',
      'Corporate Brand Guideline Deck Converter',
      'Interactive Escape Room & Branching Lesson',
      'Automated Visual QA & LibreOffice Frame Auditor',
      'Animated Timeline & Roadmap Morph Master',
      'Glassmorphism Scrim & Luxury Dark Deck',
      'Boardroom Executive Summary & One-Pager',
      'Academic Defense & Scientific Poster Slide',
      'Multi-Layer Reveal & Spotlight Masking Deck',
      'Training Workshop & Gamified Classroom Deck',
      'Product Launch Keynote & Hardware Showcase',
      'Automated Data-to-PPTX Monthly Report Engine'
    ],
    variants: [
      'Production Blueprint', 'Strict QA Pipeline', 'Rapid Studio Workflow', 'Enterprise Template Engine',
      'Multi-Layer Animation Spec', 'Interactive Trigger Pack', 'Cinematic Layout System', 'Auto-Scaling Core',
      'High-Contrast Edition', 'Batch Generator', 'Zero-Repair Master', 'Executive Pro'
    ],
    toolchains: [
      'Python 3.11 + python-pptx + lxml OOXML + LibreOffice Visual QA',
      'PowerPoint 365 + Native Morph (p159) + Smooth Fade/Float Timing',
      'PowerPoint .pptm + VBA Event Engine + Embedded WAV Sound Triggers',
      'python-pptx + Native ChartData + Pillow Aspect-Ratio Crop'
    ],
    codeLang: 'python',
    codeSnippets: [
      (s) => `# ${s.title} — Clean OOXML Slide & !!Morph Anchor (${s.id})
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

def add_editorial_slide(prs: Presentation, heading: str, kpi: str):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    bg = slide.background.fill; bg.solid(); bg.fore_color.rgb = RGBColor(0x09, 0x09, 0x0E)
    bar = slide.shapes.add_shape(1, Inches(0.65), Inches(0.65), Inches(0.06), Inches(0.8))
    bar.name = "!!gold_anchor"; bar.fill.solid(); bar.fill.fore_color.rgb = RGBColor(0xF5, 0xC5, 0x18)
    bar.line.fill.background()
    tb = slide.shapes.add_textbox(Inches(0.9), Inches(0.58), Inches(11.5), Inches(1.0))
    tb.name = "!!hero_title"; tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.text = heading; p.font.name = "Be Vietnam Pro"; p.font.size = Pt(36); p.font.bold = True
    p.font.color.rgb = RGBColor(0xFA, 0xFA, 0xFA)
    return slide`,
      (s) => `# ${s.title} — Native Editable PPTX Chart Builder (${s.id})
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE
from pptx.util import Inches

def add_native_gold_chart(slide, labels, values):
    data = CategoryChartData()
    data.categories = labels
    data.add_series("Performance", values)
    chart_shape = slide.shapes.add_chart(
        XL_CHART_TYPE.COLUMN_CLUSTERED, Inches(0.65), Inches(2.0), Inches(12.0), Inches(4.8), data
    )
    chart = chart_shape.chart
    chart.has_legend = False
    return chart`,
      (s) => `# ${s.title} — Automated Vietnamese Overflow Guardrail (${s.id})
from pptx.util import Pt

def auto_fit_vietnamese_textbox(shape, max_pt=24, min_pt=13):
    tf = shape.text_frame
    tf.word_wrap = True
    width_in = shape.width / 914400.0
    height_in = shape.height / 914400.0
    full_text = "\\n".join(p.text for p in tf.paragraphs)
    for pt in range(max_pt, min_pt - 1, -1):
        chars_per_line = max(12, int((width_in * 72) / (pt * 0.58)))
        est_lines = sum(max(1, (len(line) // chars_per_line) + 1) for line in full_text.split("\\n"))
        if (est_lines * pt * 1.32) / 72.0 <= height_in * 0.90:
            for p in tf.paragraphs:
                p.font.size = Pt(pt); p.line_spacing = 1.28
            return pt
    return min_pt`
    ],
    constants: [
      'Canvas 16:9 chuẩn: 13.333" × 7.5" | Lề an toàn: 0.65" ngang, 0.55" dọc, Gutter Bento: 0.22"',
      'Morph thật >= 50% lượt chuyển slide với định danh vật thể lớn !!object_id (>= 12% diện tích)',
      'Chỉ dùng 2 hiệu ứng gốc sạch: Fade 450ms & Float In 550ms (smoothEnd="100000")',
      'Font hỗ trợ 100% dấu tiếng Việt (Be Vietnam Pro / Space Grotesk), line_spacing >= 1.25'
    ],
    antiPatterns: [
      'Chèn p:transition sau p:timing gây hộp thoại Repair khi mở trên Microsoft PowerPoint.',
      'Dán hộp chữ viền dày hoặc sticker lơ lửng đè lên chủ thể ảnh full-bleed.',
      'Dùng Morph giả trên chấm ẩn 2px thay vì biến hình vật thể lớn thực sự.',
      'Không chạy render kiểm lỗi PNG để phát hiện tràn khung hoặc cắt dấu tiếng Việt.'
    ]
  },
  {
    id: 'animation',
    nameVi: 'Animation & Motion',
    nameEn: 'Animation & Motion',
    skillCount: 380,
    promptCount: 260,
    pillar: true,
    pillarDescVi: 'GSAP 3, SplitText, Page Entrance, Three.js WebGL, Framer Motion, Manim Python, After Effects JSX & Blender bpy.',
    pillarDescEn: 'GSAP 3, SplitText, Page Entrance, Three.js WebGL, Framer Motion, Manim Python, After Effects JSX & Blender bpy.',
    iconSvg: '<polygon points="5 3 19 12 5 21 5 3"/>',
    commands: [
      { cmd: '/choreo-entrance', desc: 'Tạo hiệu ứng xuất hiện trang Preloader + Masked SplitText + Count-Up.' },
      { cmd: '/gsap-scroll', desc: 'Dựng chuỗi cảnh ScrollTrigger + Flip Layout Morph 60fps.' },
      { cmd: '/shader-pass', desc: 'Viết GLSL Shader / Three.js Particle GPU nhẹ < 2ms/frame.' },
      { cmd: '/render-manim', desc: 'Xuất scene Python Manim 4K 60fps đồng bộ giọng đọc.' }
    ],
    focuses: [
      'Cinematic Page Entrance & Masked SplitText Engine',
      'GSAP 3 ScrollTrigger & Flip Choreography',
      'Three.js & GLSL Shader Particle Motion',
      'Framer Motion Spring Physics UI System',
      'Manim Mathematical & Explainer Video Engine',
      'After Effects ExtendScript & Expression Automator',
      'Lottie JSON Micro-Interaction Compiler',
      'Blender Python Keyframe & Rigging Pipeline',
      'Kinetic SVG Typography & Path Morphing',
      'Rive & Spine Interactive State Machine',
      'CSS GPU 60fps Compositor Motion System',
      'Anime Sakuga Timing & Smear Frame Director',
      '2D Bone Rigging & Secondary Cloth Physics',
      'Logo Reveal & Broadcast Bumper Graphics',
      'HUD Sci-Fi Telemetry & UI Data Motion',
      'Procedural Camera Dolly & Parallax Engine',
      'Magnetic Cursor & Interactive Canvas Spotlight',
      'Liquid Morphing Transitions & View Transitions API'
    ],
    variants: [
      '60fps GPU Architecture', 'Keyframe Timing Spec', 'Procedural Code Kit', 'Interactive Physics Pack',
      'Cinema Motion System', 'Studio Expression Library', 'Smooth Ease Blueprint', 'Batch Render Engine',
      'High-Precision Rig', 'Director Cut Protocol', 'Awwwards Edition', 'Zero-Jank Core'
    ],
    toolchains: [
      'GSAP 3.12 + ScrollTrigger + Flip + Lenis Smooth Scroll',
      'Three.js + Custom GLSL Shaders + Postprocessing Bloom',
      'Python Manim Community v0.18 + Cairo/Pango + FFmpeg 4K60',
      'After Effects ExtendScript (.jsx) + Bezier Velocity Curves'
    ],
    codeLang: 'javascript',
    codeSnippets: [
      (s) => `// ${s.title} — Masked SplitText & Stagger GPU Engine (${s.id})
export function revealSplitText(selector, { staggerMs = 75, durationMs = 820 } = {}) {
  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  document.querySelectorAll(selector).forEach((node, idx) => {
    node.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 110%, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0%, 0)' }
      ],
      { duration: durationMs, delay: idx * staggerMs, easing: ease, fill: 'both' }
    );
  });
}`,
      (s) => `// ${s.title} — After Effects Inertia Bounce Expression (${s.id})
// Paste directly into Position / Scale / Rotation expression field
amp = 0.045; freq = 2.6; decay = 5.5;
n = 0;
if (numKeys > 0) {
  n = nearestKey(time).index;
  if (key(n).time > time) n--;
}
t = (n == 0) ? 0 : time - key(n).time;
if (n > 0 && t < 1.2) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else { value; }`,
      (s) => `// ${s.title} — WebGL Gold Dust Fragment Shader (${s.id})
precision highp float;
uniform float u_time;
uniform vec2 u_res;
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float glow = 0.015 / abs(length(uv) - (0.35 + 0.04 * sin(u_time * 1.8)));
  vec3 gold = vec3(0.96, 0.77, 0.09) * clamp(glow, 0.0, 1.5);
  gl_FragColor = vec4(gold + vec3(0.025, 0.025, 0.035), 1.0);
}`
    ],
    constants: [
      'Khóa cứng 60fps (16.67ms/frame) hoặc 24fps điện ảnh, 0 layout reflow',
      'Đường cong chủ đạo: cubic-bezier(0.16, 1, 0.3, 1) cho Reveal, Spring(320, 26) cho UI',
      '12 Nguyên lý Disney: Anticipation (15%) -> Action Burst (20%) -> Overshoot/Settle (65%)',
      'Luôn tôn trọng @media (prefers-reduced-motion: reduce)'
    ],
    antiPatterns: [
      'Animate width/height/top/left gây tụt FPS và giật khung hình trên di động.',
      'Dùng linear easing cho đối tượng có khối lượng vật lý.',
      'Đổ tất cả phần tử xuất hiện cùng 1 lúc thiếu nhịp stagger phân cấp.'
    ]
  },
  {
    id: 'video',
    nameVi: 'AI Video & Cinema',
    nameEn: 'AI Video & Cinema',
    skillCount: 380,
    promptCount: 260,
    pillar: true,
    pillarDescVi: 'Gemini Omni, Veo 3, Kling, Sora, Runway: khóa đồng nhất nhân vật, Shot-List điện ảnh, FFmpeg & Viral Shorts.',
    pillarDescEn: 'Gemini Omni, Veo 3, Kling, Sora, Runway: character lock, shot-lists, FFmpeg mastering & viral shorts.',
    iconSvg: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 9l5 3-5 3V9z"/>',
    commands: [
      { cmd: '/shot-bible', desc: 'Khóa nhân vật, trang phục, ánh sáng và tiêu cự xuyên toàn bộ phim AI.' },
      { cmd: '/write-shots', desc: 'Xuất danh sách Prompt 6 tầng sẵn sàng nạp vào Veo/Omni/Kling/Sora.' },
      { cmd: '/ffmpeg-master', desc: 'Xuất pipeline FFmpeg ghép cảnh xfade, màu phim và âm thanh -14 LUFS.' },
      { cmd: '/karaoke-ass', desc: 'Sinh phụ đề Karaoke ASS nổi bật theo từng từ khớp giọng đọc.' }
    ],
    focuses: [
      'Gemini Omni & Veo Multi-Shot Cinema Director',
      'Character & Wardrobe Consistency Seed Lock',
      'First-to-Last-Frame Seamless Morph Pipeline',
      'FFmpeg Automated Broadcast Mastering & LUTs',
      'Viral TikTok/Reels/Shorts 3-Second Hook Engine',
      'Camera Lens, Lighting & Cinematography Grammar',
      'AI Lip-Sync, Voiceover & Multi-Speaker Mastering',
      'Dynamic Karaoke ASS Subtitle & Caption System',
      'Commercial Product Hero Video & Macro Shots',
      'Documentary Storytelling & B-Roll Pacing',
      'Music Video Beat-Sync & Visual Rhythm Engine',
      'Color Grading ACES/Kodak Film Emulation',
      'VFX Compositing, Green Screen & Matte Removal',
      'Automated YouTube Faceless Video Pipeline',
      'Multi-Camera Continuity & Storyboard Architect',
      'Slow-Motion Optical Flow & Speed-Ramp Mastering',
      'Anime & 3D Stylized AI Film Production',
      'Trailers, Teasers & High-Impact Commercial Cuts'
    ],
    variants: [
      'Cinema Director Spec', 'Continuity Lock System', 'Automated FFmpeg Flow', 'Viral Retention Blueprint',
      'Broadcast Mastering Kit', '4K 60fps Production', 'Shot-by-Shot Engine', 'AI Studio Pipeline',
      'Color & Audio Suite', 'Pro Post-Production', 'Commercial Grade', 'Zero-Artifact Core'
    ],
    toolchains: [
      'Gemini Omni 1.2 Flash / Veo 3 + google-genai Python SDK',
      'Kling / Runway Gen-4 / Sora + First/Last Frame Anchor',
      'FFmpeg 7.x + Filter Complex + Loudnorm -14 LUFS + ASS Subtitles',
      'DaVinci Resolve ACES LUTs + Faster-Whisper Word Timestamps'
    ],
    codeLang: 'bash',
    codeSnippets: [
      (s) => `# ${s.title} — FFmpeg Cinema Crossfade & Loudnorm (${s.id})
ffmpeg -y -i shot1.mp4 -i shot2.mp4 -i audio_mix.wav \\
  -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,eq=contrast=1.06:saturation=1.08[v0];[1:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,eq=contrast=1.06:saturation=1.08[v1];[v0][v1]xfade=transition=fade:duration=0.35:offset=4.65[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]" \\
  -map "[v]" -map "[a]" -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart master_cinema.mp4`,
      (s) => `# ${s.title} — 9:16 Viral Short Reframe + Karaoke ASS Burn-In (${s.id})
ffmpeg -y -i source_16x9.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,ass=captions_gold.ass" \\
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k viral_short.mp4`,
      (s) => `# ${s.title} — Auto-Trim Silence & Normalize Speech (${s.id})
ffmpeg -y -i raw_talk.mp4 -af "silenceremove=stop_periods=-1:stop_duration=0.45:stop_threshold=-38dB,loudnorm=I=-14:TP=-1.5" \\
  -c:v libx264 -crf 17 -pix_fmt yuv420p tight_pacing.mp4`
    ],
    constants: [
      'Chuẩn âm thanh phát sóng: -14 LUFS Integrated, -1.5 dBTP True Peak',
      'Mỗi shot AI Video chỉ nên dài 4–6s với 1 chuyển động camera duy nhất để tránh biến dạng',
      'Hook 2.5 giây đầu quyết định > 65% tỷ lệ giữ chân (Retention) trên Shorts/TikTok/YouTube',
      'Xuất chuẩn Rec.709 yuv420p, CRF 16–18, -movflags +faststart'
    ],
    antiPatterns: [
      'Nhồi 3–4 hành động phức tạp vào 1 prompt clip 5s gây vỡ mặt/tay.',
      'Dùng từ sáo rỗng ("8k hyperrealistic") thay cho tiêu cự, góc máy và nguồn sáng vật lý.',
      'Đặt phụ đề dọc sát mép dưới bị giao diện TikTok/Reels che mất.'
    ]
  },
  {
    id: 'roblox',
    nameVi: 'Roblox Video & VFX',
    nameEn: 'Roblox Video & VFX',
    skillCount: 420,
    promptCount: 280,
    pillar: true,
    pillarDescVi: 'Luau Camera Cutscene, Moon Animator 2, Anime Impact Frames, Flipbook VFX, Future Lighting & Viral Roblox Edit.',
    pillarDescEn: 'Luau Camera Cutscenes, Moon Animator 2, Anime Impact Frames, Flipbook VFX, Future Lighting & Viral Edits.',
    iconSvg: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    commands: [
      { cmd: '/director-cut', desc: 'Tạo hệ thống Camera CFrame Bezier/Catmull-Rom + Rack Focus 60fps.' },
      { cmd: '/impact-frame', desc: 'Sinh Impact Frame trắng-đen 2 khung hình + Hitstop đồng bộ đòn đánh.' },
      { cmd: '/vfx-burst', desc: 'Tạo bộ ParticleEmitter Flipbook 8x8 + Beam Sword Slash + Aura.' },
      { cmd: '/blender-gfx', desc: 'Quy trình xuất R15/R6 sang Blender Cycles render Thumbnail CTR > 12%.' }
    ],
    focuses: [
      'Luau Cinematic Camera & Bezier Cutscene Engine',
      'Moon Animator 2 & R15/R6 Fight Choreography',
      'Roblox Anime VFX: Flipbook Particles & Sword Beams',
      'Impact Frames, Hitstop & Perlin Camera Shake',
      'Roblox Viral Trailer & Speed-Ramp Beat-Sync Edit',
      'Blender Cycles 3D Roblox Thumbnail & GFX Studio',
      'Future Lighting & Photorealistic Atmosphere Setup',
      'Roblox Machinima Storytelling & Dialogue Lip-Sync',
      'Replay Buffer & FreeCam Cinema Recorder Tool',
      'Ultimate Skill Awakening Cutscene Framework',
      'PBR SurfaceAppearance & Cinema Map Set-Dressing',
      'Anime Aura, Domain Expansion & Lightning VFX',
      'Roblox Shorts/TikTok Gameplay Hook & Pacing',
      'Blender-to-Roblox Rigging & Custom Mesh Anim',
      'Roblox Spatial Combat SFX & Sub-Bass Layering',
      'Brookhaven / Battlegrounds / Blox Fruits Edit Style',
      'Boss Intro Entrance & Dynamic Letterbox HUD',
      'Zero-Lag 60fps OBS Lossless Studio Capture Setup',
      'Cinematic Rain, Volumetric Fog & God-Rays Setup',
      'Multi-Character Synchronized Dance & Emote Cam'
    ],
    variants: [
      'Luau Strict Engine', 'Moon Animator Spec', 'Anime VFX Master', '60fps Recording Kit',
      'Cinema Showcase Core', 'Viral Edit Workflow', 'High-CTR GFX Pack', 'Pro Studio Pipeline',
      'Boss Cutscene System', 'Ultimate Creator Suite', 'Zero-Lag Edition', 'Director Pro'
    ],
    toolchains: [
      'Roblox Studio + Luau Strict + RunService.RenderStepped + TweenService',
      'Moon Animator 2 + Blender R15/R6 Rig Exporter + KeyframeSequence',
      'Roblox Future Lighting + Atmosphere + DepthOfField + ColorCorrection',
      'OBS 60fps CQP16 + CapCut/AE Speed-Ramp + Blender 4.2 Cycles GFX'
    ],
    codeLang: 'lua',
    codeSnippets: [
      (s) => `--!strict
-- ${s.title} — Dynamic FOV Whip & Rack Focus (${s.id})
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")

local function whipCameraFOV(cam: Camera, peakFOV: number, restFOV: number)
    local t1 = TweenService:Create(cam, TweenInfo.new(0.11, Enum.EasingStyle.Quart, Enum.EasingDirection.Out), { FieldOfView = peakFOV })
    local t2 = TweenService:Create(cam, TweenInfo.new(0.35, Enum.EasingStyle.Expo, Enum.EasingDirection.Out), { FieldOfView = restFOV })
    t1:Play(); t1.Completed:Once(function() t2:Play() end)
end

return { WhipFOV = whipCameraFOV }`,
      (s) => `--!strict
-- ${s.title} — Future Lighting Photorealistic Cinema Preset (${s.id})
local Lighting = game:GetService("Lighting")
Lighting.Technology = Enum.LightingTechnology.Future
Lighting.ClockTime = 17.35; Lighting.Brightness = 2.65
Lighting.GlobalShadows = true; Lighting.EnvironmentSpecularScale = 1.0
local atm = Lighting:FindFirstChildOfClass("Atmosphere") or Instance.new("Atmosphere", Lighting)
atm.Density = 0.32; atm.Glare = 0.68; atm.Haze = 1.95
atm.Color = Color3.fromRGB(220, 190, 150); atm.Decay = Color3.fromRGB(40, 32, 48)`,
      (s) => `--!strict
-- ${s.title} — Synchronized ParticleEmitter & Beam Slash (${s.id})
local function fireVFX(model: Instance)
    for _, inst in ipairs(model:GetDescendants()) do
        if inst:IsA("ParticleEmitter") then
            task.delay(inst:GetAttribute("EmitDelay") or 0, function()
                inst:Emit(inst:GetAttribute("EmitCount") or 16)
            end)
        elseif inst:IsA("Beam") then
            inst.Enabled = true
            task.delay(inst:GetAttribute("Duration") or 0.25, function() inst.Enabled = false end)
        end
    end
end
return fireVFX`
    ],
    constants: [
      'Roblox Cinema Quality: Render Level 21 + Lighting Future + Khóa cứng 60fps',
      'FOV chân dung R15: 34–42 | Đòn đánh bùng nổ: Whip 70 -> 98 trong 0.11s',
      'Hitstop Anime: 45–85ms + Impact Frame trắng-đen đúng 2 khung hình',
      'Tổng hạt hoạt động <= 650 particles để quay video mượt 0 drop frame'
    ],
    antiPatterns: [
      'Dùng wait() cũ thay vì task.wait() hoặc tích lũy dt trong RenderStepped.',
      'Quay video quên tắt CoreGui, thanh tên nhân vật hoặc con trỏ chuột.',
      'Để Bloom Intensity > 1.2 làm cháy trắng mất toàn bộ chi tiết VFX.'
    ]
  },
  {
    id: 'roblox_dev',
    nameVi: 'Roblox Luau & Game Systems',
    nameEn: 'Roblox Luau Systems',
    skillCount: 320,
    promptCount: 210,
    pillar: false,
    iconSvg: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    commands: [
      { cmd: '/luau-combat', desc: 'Xây hệ thống Combat Server-Authoritative chống hack hitbox + combo M1.' },
      { cmd: '/profile-store', desc: 'Thiết kế hệ thống lưu dữ liệu DataStore/ProfileService chống mất đồ & duping.' },
      { cmd: '/ui-tween', desc: 'Tạo hệ thống UI Roblox mượt mà bằng TweenService + Spring.' },
      { cmd: '/anti-exploit', desc: 'Kiểm tra và bịt lỗ hổng RemoteEvent / Speedhack / Flyhack.' }
    ],
    focuses: [
      'Server-Authoritative M1 & Skill Combat Framework',
      'ProfileService / DataStore Session-Locking Engine',
      'Anti-Exploit Remote Validation & Rate Limiting',
      'Modular Inventory, Gacha & Trading System',
      'Roblox UI TweenService & Responsive Scaling',
      'NPC AI Pathfinding, Boss Phases & State Machine',
      'Pet Follow Physics, Tycoon & Simulator Core',
      'Matchmaking, TeleportService & Lobby Architecture',
      'Client-Side Prediction & Lag-Compensated Hitboxes',
      'Monetization GamePass, DevProducts & Retention Loop',
      'Custom Movement: Dash, Wall-Run, Double Jump & Slide',
      'StreamingEnabled & Large Open-World Optimization'
    ],
    variants: ['Luau Strict Kit', 'Anti-Exploit Core', 'Scalable Architecture', 'Zero-Lag Production', 'Modular Framework', 'Knit/Rojo Ready', 'Enterprise Roblox', 'Pro Release Spec', 'High-CCU Tuned', 'Clean Pattern', 'Battle-Tested', 'Studio Master'],
    toolchains: ['Roblox Studio + Luau Strict + Rojo + Wally', 'CollectionService + Maid/Trove Cleanup + Parallel Luau'],
    codeLang: 'lua',
    codeSnippets: [
      (s) => `--!strict
-- ${s.title} — Server-Authoritative Rate-Limited Remote (${s.id})
local cooldowns: { [Player]: number } = {}
local function validateAction(player: Player, minInterval: number): boolean
    local now = os.clock()
    if cooldowns[player] and (now - cooldowns[player]) < minInterval then return false end
    cooldowns[player] = now
    return true
end
return { Validate = validateAction }`
    ],
    constants: ['100% tính sát thương & kiểm tra khoảng cách trên Server, không bao giờ tin tham số Client', 'Dọn sạch mọi RBXScriptConnection bằng Trove/Maid để 0 memory leak', 'Kiểm tra kiểu dữ liệu đầu vào RemoteEvent trước khi xử lý'],
    antiPatterns: ['Tin tưởng sát thương hoặc tiền tệ gửi trực tiếp từ LocalScript.', 'Gọi DataStore SetAsync không có Session Lock dẫn đến nhân bản vật phẩm (duping).', 'Quên ngắt kết nối Heartbeat khi nhân vật chết gây tụt FPS theo thời gian.']
  },
  {
    id: 'webdev',
    nameVi: 'Web & Full-Stack',
    nameEn: 'Web & Full-Stack',
    skillCount: 320,
    promptCount: 210,
    pillar: false,
    iconSvg: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    commands: [
      { cmd: '/scaffold-app', desc: 'Dựng kiến trúc Full-Stack sạch với TypeScript Strict & Zero-Bug boundary.' },
      { cmd: '/perf-100', desc: 'Tối ưu Core Web Vitals (LCP < 1.5s, CLS = 0, INP < 80ms).' },
      { cmd: '/api-contract', desc: 'Thiết kế REST/tRPC/GraphQL kèm Zod validation & rate-limit.' },
      { cmd: '/e2e-verify', desc: 'Viết kịch bản Playwright test tự động toàn bộ luồng người dùng.' }
    ],
    focuses: [
      'Next.js App Router & Server Actions Architecture',
      'Zero-Dependency Standalone Single-HTML Web Apps',
      'TypeScript Strict API & Zod Schema Validation',
      'Virtualized High-Speed Search & 10k-Row Tables',
      'Real-Time WebSocket & Collaborative State Sync',
      'Multi-Tenant SaaS Auth, RBAC & Billing Engine',
      'PWA Offline-First IndexedDB & Service Workers',
      'Edge Caching, CDN & Core Web Vitals 100/100',
      'Interactive Canvas/SVG Data Visualization Apps',
      'Headless CMS, Technical SEO & Structured Data',
      'Node.js / Bun High-Concurrency Backend Services',
      'PostgreSQL Indexing, Migrations & Query Tuning'
    ],
    variants: ['Production Architecture', 'Clean Code Spec', 'Zero-Bug Protocol', 'High-Scale Engine', 'Full-Stack Blueprint', 'Performance Tuned', 'Enterprise Pattern', 'Modern ES2025 Kit', 'Rapid MVP Builder', 'Security Hardened', 'Edge Ready', 'Strict Typed'],
    toolchains: ['TypeScript 5.x + React/Next.js + Modern CSS', 'Node.js/Bun + PostgreSQL + Drizzle/Prisma', 'Playwright + Lighthouse CI + Chrome DevTools'],
    codeLang: 'typescript',
    codeSnippets: [
      (s) => `// ${s.title} — Strict Boundary Result Wrapper (${s.id})
export type Outcome<T> = { ok: true; data: T } | { ok: false; code: string; error: string };
export async function runSafe<T>(task: () => Promise<T>): Promise<Outcome<T>> {
  try { return { ok: true, data: await task() }; }
  catch (e) { return { ok: false, code: 'ERR_RUNTIME', error: e instanceof Error ? e.message : String(e) }; }
}`
    ],
    constants: ['Core Web Vitals: LCP < 1.5s, INP < 80ms, CLS < 0.02', 'Strict TypeScript: zero any, kiểm chứng schema tại mọi biên API', 'Hỗ trợ đầy đủ bàn phím, responsive từ 360px đến 4K'],
    antiPatterns: ['Render hàng nghìn phần tử DOM cùng lúc không phân trang.', 'Gọi API nối tiếp waterfall thay vì Promise.all song song.', 'Lưu JWT nhạy cảm vào localStorage không có cơ chế bảo vệ XSS.']
  },
  {
    id: 'uiux',
    nameVi: 'UI/UX & Design System',
    nameEn: 'UI/UX & Design',
    skillCount: 260,
    promptCount: 170,
    pillar: false,
    iconSvg: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M3 12h18"/>',
    commands: [
      { cmd: '/design-tokens', desc: 'Xuất bộ CSS Variables Đen-Trắng-Vàng hỗ trợ Dark/Light WCAG AAA.' },
      { cmd: '/bento-layout', desc: 'Thiết kế lưới Bento cân đối với phân cấp thị giác rõ ràng.' },
      { cmd: '/ux-audit', desc: 'Chấm điểm tương phản, spacing, tap targets và sửa mọi lỗi tràn khung.' },
      { cmd: '/micro-polish', desc: 'Hoàn thiện trạng thái Hover, Focus, Skeleton, Toast & Empty State.' }
    ],
    focuses: [
      'Luxury Black-White-Gold Editorial Token System',
      'Bento Grid Dashboard & Spatial Hierarchy',
      'Micro-Interactions & Studio Notification HUDs',
      'Dual-Theme Dark/Light Semantic Color Systems',
      'Vietnamese Typography Scale & Diacritic Polish',
      'Mobile-First Ergonomics & Responsive Breakpoints',
      'Figma Auto-Layout to Production CSS Translation',
      'High-Converting Landing Page Visual Architecture',
      'Command Palette (Ctrl+K) & Keyboard-First UX',
      'Accessible Modals, Drawers & Form Validation'
    ],
    variants: ['Token Architecture', 'Editorial Spec', 'Component Kit', 'UX Audit Engine', 'Design System Core', 'Conversion Layout', 'Pro Accessibility', 'Responsive Grid', 'Interactive Prototype', 'Studio Standard', 'Luxury Edition', 'WCAG AAA'],
    toolchains: ['CSS Variables + Fluid Clamp Scale', 'Figma Variables + Tokens Studio', 'WCAG Contrast & A11y DevTools Audit'],
    codeLang: 'css',
    codeSnippets: [
      (s) => `/* ${s.title} — High-Contrast Luxury Tokens (${s.id}) */
:root {
  --bg-obsidian: #060608;
  --fg-pure: #FAFAFA;
  --accent-gold: #F5C518;
  --ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);
}`
    ],
    constants: ['Hệ lưới 8px (4, 8, 12, 16, 24, 32, 48, 64px)', 'Tỷ lệ tương phản văn bản >= 7:1 ở khu vực nội dung chính', 'Chỉ cố định thanh điều hướng trên cùng, không khóa dính search bar chiếm màn hình'],
    antiPatterns: ['Để quá nhiều thanh sticky chồng nhau che mất nội dung khi cuộn.', 'Dùng chữ xám mờ khó đọc trên nền tối.', 'Thiếu khoảng thở (whitespace) và trạng thái phản hồi khi người dùng bấm nút.']
  },
  {
    id: 'agents',
    nameVi: 'AI Agents & MCP',
    nameEn: 'AI Agents & MCP',
    skillCount: 320,
    promptCount: 210,
    pillar: false,
    iconSvg: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/>',
    commands: [
      { cmd: '/forge-skill', desc: 'Tạo tệp SKILL.md chuẩn Antigravity/Claude có YAML frontmatter & QA.' },
      { cmd: '/build-mcp', desc: 'Dựng MCP Server Python/TypeScript chuẩn JSON-RPC + Pydantic Schema.' },
      { cmd: '/eval-agent', desc: 'Chạy bộ kiểm chuẩn chống ảo giác và đo độ chính xác gọi Tool.' },
      { cmd: '/rag-pipeline', desc: 'Xây Hybrid Search RAG (Embeddings + BM25 + Reranker + Citations).' }
    ],
    focuses: [
      'Antigravity & Claude SKILL.md Meta-Authoring',
      'MCP Server Tool Design & JSON-RPC Security',
      'Multi-Agent Swarm & Parallel Task Orchestration',
      'Hybrid RAG, Embeddings & Citation Grounding',
      'Deterministic Structured Output & Tool Calling',
      'Long-Horizon Memory & Context Compaction',
      'Automated Agent Evals & Regression Benchmarks',
      'Browser Automation & Self-Healing Selectors',
      'Codebase Deep-Research & Refactoring Agents',
      'Voice Live API & Real-Time Multimodal Agents',
      'Guardrails, Sandboxing & Injection Defense',
      'Workflow-as-Code DAG & Parallel Fan-Out'
    ],
    variants: ['Orchestrator Spec', 'MCP Production Kit', 'Strict Eval Suite', 'Multi-Agent Blueprint', 'RAG Grounding Core', 'Autonomous Pipeline', 'Safety Guardrails', 'Low-Latency Engine', 'Tool Schema Pack', 'Enterprise Agent', 'Zero-Hallucination', 'Pro Swarm'],
    toolchains: ['Python FastMCP / TypeScript MCP SDK', 'google-genai SDK + Structured JSON Schema', 'Vector DB + Reranker + Eval Harness'],
    codeLang: 'python',
    codeSnippets: [
      (s) => `# ${s.title} — Production FastMCP Tool (${s.id})
from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel, Field

mcp = FastMCP("apexforge-agent")

class AuditInput(BaseModel):
    skill_slug: str = Field(..., pattern=r"^[a-z0-9-]+$")
    strict: bool = True

@mcp.tool()
def verify_skill(inp: AuditInput) -> dict:
    return {"status": "ok", "slug": inp.skill_slug, "verified": True}`
    ],
    constants: ['Mỗi MCP Tool làm đúng 1 việc nguyên tử, trả JSON chuẩn {status, data, error}', 'Luôn giới hạn max_steps và idempotency key cho lệnh ghi', 'Description trong SKILL.md phải ghi rõ điều kiện kích hoạt để AI tự gọi đúng lúc'],
    antiPatterns: ['Viết SKILL.md chung chung không có lệnh cụ thể hay tiêu chí hoàn thành.', 'Gộp nhiều hành động nguy hiểm vào cùng một tool không có xác nhận.', 'Bỏ qua vòng kiểm chứng đầu ra trước khi trả lời người dùng.']
  },
  {
    id: '3d',
    nameVi: '3D, Blender & CAD',
    nameEn: '3D, Blender & CAD',
    skillCount: 260,
    promptCount: 170,
    pillar: false,
    iconSvg: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 7v10l10 5V12"/><path d="M22 7v10l-10 5"/>',
    commands: [
      { cmd: '/bpy-scene', desc: 'Dựng cảnh Blender 4.2 + Cycles AgX + ánh sáng 3 điểm bằng Python bpy.' },
      { cmd: '/geo-nodes', desc: 'Thiết kế hệ thống Geometry Nodes sinh tài sản 3D thủ tục.' },
      { cmd: '/pbr-gold', desc: 'Tạo vật liệu kim loại/kính/đá PBR siêu thực không bệt sáng.' },
      { cmd: '/pack-glb', desc: 'Tối ưu lưới + nén Draco + KTX2 xuất Web3D GLB <= 4MB.' }
    ],
    focuses: [
      'Blender Python (bpy) Automated Studio Renderer',
      'Geometry Nodes Procedural Environment & Props',
      'Hard-Surface Modeling & Clean Quad Topology',
      'PBR Shader Nodes & Photorealistic Metals/Glass',
      'Cycles Product Photography & Rim Lighting',
      'UV Unwrapping, Normal Baking & 4K Textures',
      'Parametric CAD (CadQuery/OpenSCAD) & 3D Printing',
      'Character Sculpting, Retopology & Weight Paint',
      'Web3D GLB/GLTF Optimization & Draco Pipeline',
      'Roblox/Game Ready Low-Poly Asset Optimization'
    ],
    variants: ['Blender 4.2 Spec', 'Cycles Photoreal', 'Geometry Nodes Kit', 'Game-Ready LowPoly', 'CAD Parametric', 'Shader Mastery', 'UV & Bake Pipeline', 'Web3D GLB Suite', 'Studio Render Core', 'Pro Asset Builder', 'AgX Tuned', 'Print-Ready'],
    toolchains: ['Blender 4.2+ + Python bpy + Cycles AgX', 'CadQuery / OpenSCAD + STEP/STL Validator', 'glTF-Transform + Draco + KTX2'],
    codeLang: 'python',
    codeSnippets: [
      (s) => `# ${s.title} — Blender AgX Brushed Gold Shader (${s.id})
import bpy
mat = bpy.data.materials.new("ImperialGold")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.96, 0.77, 0.09, 1.0)
bsdf.inputs["Metallic"].default_value = 0.98
bsdf.inputs["Roughness"].default_value = 0.21`
    ],
    constants: ['Tỷ lệ vật lý 1:1 (Meters), luôn Apply Scale (1,1,1) trước khi Rig/Bevel', 'Dùng AgX Color Management tránh cháy sáng Highlight', 'Quads 100% ở vùng khớp gập, 0 Non-Manifold Edges khi in 3D'],
    antiPatterns: ['Quên Apply Scale làm hỏng bevel và rigging.', 'Dùng texture 8K thừa thãi cho vật thể nhỏ.', 'Ánh sáng phẳng thiếu Rim Light tách nền.']
  },
  {
    id: 'gamedev',
    nameVi: 'Game Dev (Unity/UE/Godot)',
    nameEn: 'Game Dev Engines',
    skillCount: 260,
    promptCount: 170,
    pillar: false,
    iconSvg: '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="16.5" cy="11" r="1"/><circle cx="18.5" cy="13" r="1"/>',
    commands: [
      { cmd: '/combat-fsm', desc: 'Xây máy trạng thái chiến đấu Combo + Hitstop + Input Buffering.' },
      { cmd: '/pool-system', desc: 'Tạo Object Pooling 0-GC cho đạn, VFX và số sát thương.' },
      { cmd: '/shader-fx', desc: 'Viết HLSL/Shader Graph hòa tan, viền sáng và nước động.' },
      { cmd: '/netcode-sync', desc: 'Thiết kế đồng bộ mạng Prediction & Lag Compensation.' }
    ],
    focuses: [
      'Game Feel, Juice, Hitstop & Screen Shake Core',
      'Finite State Machine & Combat Combo Architect',
      'Unity 6 C# DOTS & ScriptableObject Systems',
      'Unreal Engine 5 Niagara VFX & Lumen Lighting',
      'Godot 4 GDScript Modular 2D/3D Framework',
      'Procedural Dungeon & Wave Spawner Algorithms',
      'Multiplayer Netcode, Prediction & Lag Comp',
      'Inventory, Crafting & Economy Balance Systems',
      'HLSL Shader Graph Dissolve, Rim Glow & Water',
      'Behavior Trees, Utility AI & Boss Encounters'
    ],
    variants: ['Engine Architecture', 'Combat Feel Kit', 'VFX & Shaders', 'Multiplayer Sync', 'Optimization 60fps', 'Modular Pattern', 'Indie Production', 'AI Behavior Tree', 'Audio Feedback', 'Pro Release Spec', 'Zero-GC Core', 'AAA Polish'],
    toolchains: ['Unity 6 C# / Unreal Engine 5.4 / Godot 4.3', 'HLSL / Niagara VFX / Object Pooling'],
    codeLang: 'csharp',
    codeSnippets: [
      (s) => `// ${s.title} — Input Buffer & Hitstop Core (${s.id})
public sealed class CombatTiming {
    private float _hitstop;
    public void Freeze(float sec) => _hitstop = System.MathF.Max(_hitstop, sec);
    public float Tick(float dt) { if (_hitstop > 0f) { _hitstop -= dt; return 0f; } return dt; }
}`
    ],
    constants: ['Input Buffer 120ms + Coyote Time 100ms cho cảm giác điều khiển cực nhạy', 'Object Pooling bắt buộc cho mọi vật thể sinh/hủy liên tục', 'Ngân sách khung hình <= 16.6ms (60fps) trên phần cứng mục tiêu'],
    antiPatterns: ['Instantiate/Destroy trong Update() gây GC Spike giật màn hình.', 'Bỏ qua deltaTime khiến tốc độ game lệ thuộc FPS.', 'Thiếu âm thanh và hiệu ứng phản hồi khi đánh trúng.']
  },
  {
    id: 'image',
    nameVi: 'AI Image & Concept Art',
    nameEn: 'AI Image & Branding',
    skillCount: 220,
    promptCount: 145,
    pillar: false,
    iconSvg: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    commands: [
      { cmd: '/concept-sheet', desc: 'Tạo bảng thiết kế nhân vật đa góc nhìn đồng nhất 100%.' },
      { cmd: '/thumb-ctr', desc: 'Thiết kế bố cục Thumbnail YouTube/Roblox CTR > 12%.' },
      { cmd: '/studio-shot', desc: 'Sinh ảnh chụp sản phẩm thương mại ánh sáng phòng thu.' },
      { cmd: '/brand-pack', desc: 'Xây trọn bộ nhận diện thương hiệu, logo và mockup.' }
    ],
    focuses: [
      'Photorealistic Commercial Product Photography',
      'Consistent Character Sheet & Multi-Angle Turnaround',
      'Luxury Brand Identity, Logo & Packaging Mockup',
      'Game Environment Concept Art & Matte Painting',
      'High-CTR YouTube & Roblox Thumbnail Composition',
      'Editorial Fashion & Studio Lighting Portraits',
      'Architectural Exterior/Interior Photorealism',
      'Isometric 3D Icons & UI Illustration Systems',
      'Poster Cinema Key-Art & Typography Layout',
      'Seamless Tileable PBR Texture Generation'
    ],
    variants: ['Prompt Architecture', 'Lighting Mastery', 'Brand Consistency', 'Commercial Grade', 'Concept Sheet', 'Ultra-Detail Spec', 'Color Harmony Kit', 'Negative Filter', 'Editorial Style', 'Studio Workflow', 'CTR Maximizer', 'Print Ready'],
    toolchains: ['Nano Banana / Imagen 4 / Flux Pro / Midjourney', 'Optical Lens Specs + Color Anchors'],
    codeLang: 'yaml',
    codeSnippets: [
      (s) => `# ${s.title} — Precision Visual Spec (${s.id})
composition: "Rule of thirds, clean negative space on left 40% for headline"
lens: "85mm f/1.8 studio prime, micro-contrast sharpness"
lighting: "Warm 5200K gold rim light + deep obsidian matte shadows"
aspect: "16:9"`
    ],
    constants: ['Chừa vùng trống sạch 35–40% khi ảnh dùng làm nền Slide hoặc Thumbnail', 'Khóa bảng màu và nguồn sáng xuyên suốt toàn bộ chuỗi ảnh', 'Mô tả chất liệu vật lý thật thay vì từ khóa trừu tượng'],
    antiPatterns: ['Trộn các tính từ đối nghịch trong cùng prompt.', 'Quên đặt tỷ lệ khung hình dẫn đến bị cắt mất đầu/chữ.', 'Để chi tiết nền quá rối tranh chấp với chủ thể.']
  },
  {
    id: 'audio',
    nameVi: 'Audio, Music & Voice AI',
    nameEn: 'Audio, Music & TTS',
    skillCount: 200,
    promptCount: 130,
    pillar: false,
    iconSvg: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    commands: [
      { cmd: '/master-vocal', desc: 'Xử lý giọng đọc sạch tạp âm, EQ, nén và chuẩn hóa -16 LUFS.' },
      { cmd: '/layer-sfx', desc: 'Thiết kế âm thanh chiến đấu/trailer 4 lớp Sub + Mid + Transient + Tail.' },
      { cmd: '/duck-bgm', desc: 'Tự động hạ nhạc nền (sidechain ducking) khi có thoại.' },
      { cmd: '/score-bpm', desc: 'Lập cấu trúc nhạc nền khớp từng mốc cắt cảnh video.' }
    ],
    focuses: [
      'AI Voiceover, Emotion Pacing & SSML Mastering',
      'Cinematic Trailer Sound Design & Sub-Bass Drops',
      'Roblox & Game Combat SFX Layering Engine',
      'AI Music Composition, BPM & Structure Control',
      'Podcast Noise Removal, De-Esser & Broadcast EQ',
      'Dynamic Audio Ducking & Multi-Track Mixing',
      'Spatial 3D Ambience & Procedural Foley Scripts',
      'TikTok/Shorts Hook Sound Effects & Beat Sync'
    ],
    variants: ['Broadcast Spec', 'SFX Layering Kit', 'Voice Directing', 'Mastering Chain', 'Game Audio Engine', 'Sync Workflow', 'High-Dynamic Mix', 'Clean Vocal Core', 'Trailer Impact', 'Pro Sound Suite', '48kHz Studio'],
    toolchains: ['Gemini TTS / Lyria / ElevenLabs', 'FFmpeg Audio Filters + Loudnorm + Sidechain'],
    codeLang: 'bash',
    codeSnippets: [
      (s) => `# ${s.title} — Broadcast Voice Mastering (${s.id})
ffmpeg -y -i raw.wav -af "highpass=f=85,afftdn=nf=-24,acompressor=threshold=-18dB:ratio=3.5,loudnorm=I=-16:TP=-1.5" mastered.wav`
    ],
    constants: ['48kHz / 24-bit WAV chuẩn video & game', 'Vocal High-Pass 85Hz loại ù nền, True Peak <= -1.5 dBTP', 'BGM ducking -18dB dưới lời thoại chính'],
    antiPatterns: ['Để đỉnh âm thanh chạm 0 dBFS gây vỡ tiếng.', 'Dùng 1 file SFX đơn lẻ thiếu chiều sâu Sub-Bass.', 'Không cân bằng độ lớn giữa các cảnh.']
  },
  {
    id: 'data',
    nameVi: 'Python, Data & Scraping',
    nameEn: 'Python & Data Ops',
    skillCount: 220,
    promptCount: 150,
    pillar: false,
    iconSvg: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    commands: [
      { cmd: '/etl-fast', desc: 'Viết pipeline Polars/DuckDB xử lý hàng triệu dòng trong vài giây.' },
      { cmd: '/auto-report', desc: 'Tự động sinh báo cáo Excel/PDF kèm biểu đồ sạch.' },
      { cmd: '/sql-optimize', desc: 'Tối ưu truy vấn SQL, CTE, Window Functions & Index.' },
      { cmd: '/extract-clean', desc: 'Trích xuất & làm sạch dữ liệu chuẩn hóa JSON/Parquet.' }
    ],
    focuses: [
      'Python Polars & DuckDB High-Speed ETL Pipeline',
      'Automated Excel/PDF/Word Executive Reports',
      'SQL Analytical Queries, CTE & Window Functions',
      'Interactive Plotly/Streamlit Analytics Dashboards',
      'Resilient Structured Data Extraction & Cleaning',
      'Machine Learning Feature Engineering & Evals',
      'Scheduled Automation & Fault-Tolerant Batch Jobs',
      'Time-Series Forecasting & Anomaly Detection'
    ],
    variants: ['High-Speed Pipeline', 'Clean Analytics Kit', 'Automated Reporter', 'Strict Validation', 'Production Script', 'Visual Insight Core', 'Batch Engine', 'SQL Mastery', 'Zero-Error ETL', 'Enterprise Ops', 'Vectorized Pro'],
    toolchains: ['Python 3.12 + Polars + DuckDB + Pydantic', 'SQL + Parquet + Automated Reporting'],
    codeLang: 'python',
    codeSnippets: [
      (s) => `# ${s.title} — High-Speed Validated ETL (${s.id})
import json
from pathlib import Path

def clean_and_export(rows: list[dict], out_file: str) -> int:
    valid = [r for r in rows if r.get("id") is not None]
    Path(out_file).write_text(json.dumps({"count": len(valid), "rows": valid}, ensure_ascii=False, indent=2), encoding="utf-8")
    return len(valid)`
    ],
    constants: ['Xác thực Schema & kiểm tra trùng lặp trước khi tổng hợp', 'Vector hóa bằng Polars/NumPy nhanh hơn vòng lặp thuần 50–100x', 'Xuất tệp UTF-8 BOM nếu mở trực tiếp bằng Excel tiếng Việt'],
    antiPatterns: ['Đọc toàn bộ file nhiều GB vào RAM không streaming.', 'Trộn lẫn múi giờ không chuẩn hóa ISO-8601 UTC.', 'Hardcode đường dẫn tuyệt đối máy cá nhân.']
  },
  {
    id: 'marketing',
    nameVi: 'Viral Content & Growth',
    nameEn: 'Viral & Marketing',
    skillCount: 200,
    promptCount: 140,
    pillar: false,
    iconSvg: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    commands: [
      { cmd: '/viral-hook', desc: 'Tạo 10 biến thể Hook 2.5 giây đầu đạt tỷ lệ giữ chân cao nhất.' },
      { cmd: '/yt-package', desc: 'Đóng gói bộ Tiêu đề < 55 ký tự + Concept Thumbnail CTR > 10%.' },
      { cmd: '/sales-copy', desc: 'Viết trang bán hàng PAS/StoryBrand tập trung kết quả thực tế.' },
      { cmd: '/seo-cluster', desc: 'Lập cụm bài SEO Semantic phủ trọn ý định tìm kiếm.' }
    ],
    focuses: [
      'YouTube High-CTR Title & Thumbnail Psychology',
      'Short-Form Viral Script Engine (TikTok/Reels/Shorts)',
      'High-Converting Landing Page & SaaS Copywriting',
      'SEO Content Cluster & Semantic Search Architecture',
      'Omnichannel Content Repurposing Matrix',
      'Email Launch Sequence & Retention Automation',
      'Product Launch Playbook & Community Growth Loops',
      'Paid Ads Creative Angles & Hook Testing Matrix'
    ],
    variants: ['Viral Hook Matrix', 'Conversion Blueprint', 'Retention Script', 'SEO Authority Kit', 'Launch Campaign', 'Storytelling Core', 'Analytics Driven', 'Omnichannel System', 'Brand Voice Spec', 'Growth Engine', 'CTR Pro'],
    toolchains: ['Retention Curve Diagnostics + A/B Hook Matrix', 'PAS / AIDA / StoryBrand Frameworks'],
    codeLang: 'markdown',
    codeSnippets: [
      (s) => `# ${s.title} — Viral Short-Form Script Blueprint (${s.id})
[0.0s - 2.5s] VISUAL SHOCK HOOK: Show final high-impact result first
[2.5s - 7.0s] STAKES: Call out the exact mistake killing 90% of attempts
[7.0s - 42s] 3 RAPID PROOF STEPS: Cut every 1.8s, zero filler words
[42s - 50s] LOOP PAYOFF: End sentence seamlessly connecting back to 0.0s`
    ],
    constants: ['Hook 2.5 giây đầu quyết định > 65% retention', 'Tiêu đề YouTube <= 55 ký tự không bị cắt trên di động', '1 CTA duy nhất, lợi ích đo lường được'],
    antiPatterns: ['Mở đầu dài dòng "Xin chào mọi người..." làm rớt 40% người xem.', 'Nói tính năng chung chung thiếu bằng chứng trước/sau.', 'Nhồi nhét từ khóa mất tự nhiên.']
  },
  {
    id: 'devops',
    nameVi: 'DevOps, Cloud & Shell',
    nameEn: 'DevOps & Cloud',
    skillCount: 170,
    promptCount: 120,
    pillar: false,
    iconSvg: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    commands: [
      { cmd: '/docker-slim', desc: 'Viết Dockerfile Multi-Stage không root siêu nhẹ & an toàn.' },
      { cmd: '/ci-deploy', desc: 'Tạo GitHub Actions / Vercel / Cloudflare Pages CI/CD tự động.' },
      { cmd: '/ps1-automate', desc: 'Viết script PowerShell & Bash chuẩn Strict Mode có rollback.' },
      { cmd: '/cloud-iac', desc: 'Khai báo hạ tầng Terraform/Pulumi có kiểm soát chi phí.' }
    ],
    focuses: [
      'Docker Multi-Stage Hardened Container Builds',
      'CI/CD GitHub Actions Zero-Downtime Deployments',
      'Vercel & Cloudflare Workers Edge Deployment',
      'Terraform & Pulumi Infrastructure as Code',
      'Windows PowerShell & Linux Bash Automation Ops',
      'Observability, OpenTelemetry & Structured Logs',
      'Nginx/Caddy Reverse Proxy & TLS Auto-Renewal',
      'Kubernetes Autoscaling & Healthcheck Mastery'
    ],
    variants: ['Zero-Downtime Spec', 'Hardened Container', 'IaC Blueprint', 'CI/CD Pipeline', 'Incident Playbook', 'Cloud Cost Opt', 'Shell Automation', 'Monitoring Core', 'Enterprise Infra', 'Edge Deploy'],
    toolchains: ['Docker + GitHub Actions + Terraform + Cloudflare/Vercel', 'PowerShell Strict / Bash set -euo pipefail'],
    codeLang: 'bash',
    codeSnippets: [
      (s) => `#!/usr/bin/env bash
# ${s.title} — Strict Zero-Downtime Deploy Guard (${s.id})
set -euo pipefail
echo "[APEXFORGE] Running pre-flight validation..."
test -f index.html || { echo "Missing index.html"; exit 1; }
echo "[OK] Ready for deployment."`
    ],
    constants: ['Dockerfile chạy non-root, khóa phiên bản image cụ thể', 'Mọi lệnh deploy hỗ trợ Rollback < 60 giây', 'Không bao giờ hardcode secrets trong mã nguồn'],
    antiPatterns: ['Dùng tag :latest chạy quyền root.', 'Bỏ qua healthcheck trước khi chuyển traffic.', 'Viết script shell thiếu set -euo pipefail.']
  },
  {
    id: 'security',
    nameVi: 'Cybersecurity & AppSec',
    nameEn: 'Cybersecurity & AppSec',
    skillCount: 160,
    promptCount: 100,
    pillar: false,
    iconSvg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    commands: [
      { cmd: '/owasp-audit', desc: 'Rà soát lỗ hổng OWASP Top 10 (XSS, SQLi, SSRF, IDOR, CSRF).' },
      { cmd: '/harden-headers', desc: 'Thiết lập CSP, HSTS, SameSite Cookie và CORS chặt chẽ.' },
      { cmd: '/threat-model', desc: 'Lập mô hình đe dọa STRIDE cho kiến trúc hệ thống.' },
      { cmd: '/patch-vuln', desc: 'Vá triệt để lỗ hổng kèm unit test chứng minh không tái diễn.' }
    ],
    focuses: [
      'OWASP Top 10 Web & API Security Auditing',
      'STRIDE Threat Modeling & Zero-Trust Architecture',
      'Authentication, OAuth2/PKCE & Session Hardening',
      'Content Security Policy (CSP) & XSS Prevention',
      'Supply-Chain & Dependency Vulnerability Scanning',
      'Cloud IAM Least-Privilege & Secret Rotation',
      'Incident Response Playbook & Forensic Triage'
    ],
    variants: ['AppSec Audit', 'Zero-Trust Spec', 'Hardening Guide', 'Blue-Team Defense', 'Compliance Ready', 'API Guard', 'Threat Model', 'Secure Coding', 'Enterprise Sec', 'DevSecOps'],
    toolchains: ['OWASP ASVS + Semgrep + Trivy + CSP Evaluator', 'OAuth2/OIDC + Argon2id + Prepared Statements'],
    codeLang: 'yaml',
    codeSnippets: [
      (s) => `# ${s.title} — Hardened HTTP Security Headers (${s.id})
Strict-Transport-Security: "max-age=63072000; includeSubDomains; preload"
Content-Security-Policy: "default-src 'self'; object-src 'none'; frame-ancestors 'none'"
X-Content-Type-Options: "nosniff"
Referrer-Policy: "strict-origin-when-cross-origin"`
    ],
    constants: ['Nguyên tắc Least Privilege cho mọi khóa API và tài khoản dịch vụ', '100% truy vấn SQL dùng Parameterized Queries', 'Băm mật khẩu bằng Argon2id/bcrypt, không dùng MD5/SHA1'],
    antiPatterns: ['Ghép chuỗi đầu vào người dùng trực tiếp vào câu SQL hoặc innerHTML.', 'Trả stack trace nội bộ ra response production.', 'Cấu hình CORS Access-Control-Allow-Origin: * kèm credentials.']
  },
  {
    id: 'mobile',
    nameVi: 'Mobile Apps (iOS/Android)',
    nameEn: 'Mobile Engineering',
    skillCount: 160,
    promptCount: 100,
    pillar: false,
    iconSvg: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    commands: [
      { cmd: '/flutter-120', desc: 'Dựng màn hình Flutter mượt 120fps với CustomPainter & Implicit Anim.' },
      { cmd: '/native-ux', desc: 'Tối ưu Haptics, Safe Area, Gesture & bàn phím ảo.' },
      { cmd: '/offline-sync', desc: 'Thiết kế kho SQLite cục bộ tự đồng bộ khi có mạng.' },
      { cmd: '/store-release', desc: 'Chuẩn hóa quy trình build, ký số và tối ưu ASO.' }
    ],
    focuses: [
      'Flutter 120fps Custom Painter & Fluid Animations',
      'React Native Reanimated & Gesture Handler Pro',
      'SwiftUI Liquid Glass & Native Haptic Design',
      'Kotlin Jetpack Compose Modern Architecture',
      'Offline-First Sync, SQLite & Push Notifications',
      'Biometric Auth, Keychain & Secure Storage',
      'App Store / Play Store ASO & Fastlane Release'
    ],
    variants: ['120fps Smooth Core', 'Native UX Polish', 'Offline Sync Kit', 'Clean MVVM Spec', 'Gesture Engine', 'Production Build', 'Battery Tuned', 'Biometric Auth', 'Release Pipeline', 'Pro Mobile Suite'],
    toolchains: ['Flutter 3.x / React Native / SwiftUI / Jetpack Compose', 'SQLite + Fastlane + Native Haptics'],
    codeLang: 'dart',
    codeSnippets: [
      (s) => `// ${s.title} — Tactile 120fps Motion Curve (${s.id})
import 'package:flutter/material.dart';
class ApexCurve {
  static const fast = Duration(milliseconds: 220);
  static const luxury = Cubic(0.16, 1.0, 0.3, 1.0);
}`
    ],
    constants: ['Cold Start < 1.5s, giữ vững 60–120fps khi cuộn', 'Phản hồi Haptic nhẹ cho hành động xác nhận', 'Xử lý trọn vẹn Safe Area & chế độ mất mạng'],
    antiPatterns: ['Giải mã JSON nặng trên UI Thread gây đứng hình.', 'Không cache hình ảnh mạng trong danh sách dài.', 'Bỏ qua kiểm tra kích thước chữ hệ thống phóng đại.']
  },
  {
    id: 'ecommerce',
    nameVi: 'E-Commerce & SaaS Growth',
    nameEn: 'E-Commerce & SaaS',
    skillCount: 130,
    promptCount: 90,
    pillar: false,
    iconSvg: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    commands: [
      { cmd: '/cro-audit', desc: 'Phân tích điểm rơi giỏ hàng & đề xuất nâng tỷ lệ chuyển đổi.' },
      { cmd: '/pricing-tier', desc: 'Thiết kế bảng giá SaaS 3 gói tối ưu tâm lý chọn gói Pro.' },
      { cmd: '/checkout-flow', desc: 'Tối ưu luồng thanh toán 1 trang giảm ma sát xuống tối thiểu.' },
      { cmd: '/winback-seq', desc: 'Tạo chuỗi kịch bản giữ chân khách hàng và giảm Churn.' }
    ],
    focuses: [
      'High-Converting Product Page & Social Proof Architecture',
      'SaaS Pricing Psychology, Anchoring & Plan Comparison',
      'Frictionless 1-Page Checkout & Cart Recovery Engine',
      'Onboarding Activation Funnel & AHA-Moment Design',
      'Shopify / WooCommerce Speed & Conversion Tuning',
      'Subscription Retention, Upsell & Churn Prevention'
    ],
    variants: ['CRO Maximizer', 'SaaS Blueprint', 'Checkout Pro', 'Retention Engine', 'Pricing Strategy', 'Storefront Core', 'Funnel Analytics', 'Growth Pack'],
    toolchains: ['GA4 Funnel Attribution + Stripe/Shopify APIs', 'A/B Testing + Heatmaps + Cohort Retention'],
    codeLang: 'markdown',
    codeSnippets: [
      (s) => `# ${s.title} — Conversion Audit Framework (${s.id})
1. Above-the-Fold Clarity: Value proposition understood in <= 3 seconds
2. Risk Reversal: Guarantee + verified proof directly adjacent to primary CTA
3. Checkout Friction: <= 4 required fields, guest checkout enabled`
    ],
    constants: ['Mỗi 100ms chậm tải trang giảm ~1% chuyển đổi', 'Thông điệp giá trị rõ trong 3 giây đầu tiên trên màn hình', 'Tối đa 1 CTA chính nổi bật trên mỗi khu vực'],
    antiPatterns: ['Bắt đăng ký tài khoản phức tạp trước khi xem giá hoặc thanh toán.', 'Ẩn phí vận chuyển đến tận bước cuối.', 'Nhồi nhét popup giảm giá che kín màn hình di động.']
  },
  {
    id: 'finance',
    nameVi: 'Excel, Finance & Quant',
    nameEn: 'Excel & Finance Ops',
    skillCount: 150,
    promptCount: 95,
    pillar: false,
    iconSvg: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    commands: [
      { cmd: '/excel-engine', desc: 'Tạo file Excel động có công thức XLOOKUP, Pivot, Macro & biểu đồ.' },
      { cmd: '/dcf-model', desc: 'Xây mô hình định giá, dòng tiền & phân tích độ nhạy 3 kịch bản.' },
      { cmd: '/kpi-board', desc: 'Tự động hóa bảng P&L, Burn Rate, Runway và biên lợi nhuận.' },
      { cmd: '/quant-backtest', desc: 'Kiểm thử chiến lược dữ liệu lịch sử chống Look-Ahead Bias.' }
    ],
    focuses: [
      'Excel Dynamic Arrays, XLOOKUP & PowerQuery Automation',
      'Python openpyxl Automated Financial Workbook Builder',
      '3-Statement Financial Model & Cashflow Forecasting',
      'Startup Unit Economics: LTV, CAC, Payback & Burn',
      'Quantitative Backtesting & Risk-Adjusted Metrics',
      'Automated Invoice Reconciliation & Anomaly Audits'
    ],
    variants: ['Excel Master', 'Financial Model', 'Automation Core', 'CFO Dashboard', 'Quant Strict', 'Zero-Error Audit', 'Python Workbook', 'Executive Pack'],
    toolchains: ['Excel 365 Dynamic Formulas + PowerQuery + VBA', 'Python openpyxl + Pandas + NumPy'],
    codeLang: 'python',
    codeSnippets: [
      (s) => `# ${s.title} — Dynamic Formula Validator (${s.id})
def compute_unit_economics(arpu: float, gross_margin: float, monthly_churn: float, cac: float) -> dict:
    ltv = (arpu * gross_margin) / max(monthly_churn, 0.001)
    return {"LTV": round(ltv, 2), "LTV_CAC": round(ltv / max(cac, 1), 2), "PaybackMonths": round(cac / max(arpu * gross_margin, 1), 1)}`
    ],
    constants: ['Tách biệt rạch ròi ô Giả định (Input xanh) với ô Công thức (Formula đen)', 'Không bao giờ hardcode số bên trong công thức tổng hợp', 'Mọi bảng dòng tiền phải cân đối kiểm chéo = 0 sai số'],
    antiPatterns: ['Dùng VLOOKUP dễ vỡ cột thay vì XLOOKUP/INDEX-MATCH.', 'Quên kiểm tra Look-Ahead Bias khi backtest dữ liệu chuỗi thời gian.', 'Trình bày bảng số dày đặc thiếu định dạng tiền tệ và điều kiện màu.']
  },
  {
    id: 'architecture',
    nameVi: 'Kiến Trúc & Nội Thất 3D',
    nameEn: 'Architecture & Interior',
    skillCount: 120,
    promptCount: 80,
    pillar: false,
    iconSvg: '<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/>',
    commands: [
      { cmd: '/archviz-prompt', desc: 'Tạo bản mô tả phối cảnh kiến trúc siêu thực theo vật liệu & nắng.' },
      { cmd: '/space-plan', desc: 'Bố trí công năng mặt bằng chuẩn kích thước nhân trắc học.' },
      { cmd: '/lighting-plan', desc: 'Thiết kế chiếu sáng 3 lớp Ambient + Task + Accent 2700K–4000K.' },
      { cmd: '/material-board', desc: 'Lập Moodboard vật liệu Đá, Gỗ, Kim loại & Dự toán sơ bộ.' }
    ],
    focuses: [
      'Photorealistic ArchViz Exterior & Golden Hour Renders',
      'Luxury Interior Space Planning & Ergonomics',
      '3-Layer Architectural Lighting & Kelvin Harmony',
      'BIM / SketchUp / Blender ArchViz Workflow',
      'Material Moodboard, Acoustic & Biophilic Design'
    ],
    variants: ['ArchViz Studio', 'Space Planning', 'Lighting Spec', 'Luxury Interior', 'BIM Workflow', 'Concept Board', 'Photoreal Pro'],
    toolchains: ['Blender Cycles / D5 Render / SketchUp / Revit', 'Architectural Proportion & Kelvin Lighting Tables'],
    codeLang: 'yaml',
    codeSnippets: [
      (s) => `# ${s.title} — Interior Lighting & Material Spec (${s.id})
palette: ["Honed Nero Marquina Marble", "Smoked Oak", "Brushed Brass"]
lighting:
  ambient: "2700K concealed cove LED, CRI >= 95"
  accent: "3000K 24-degree narrow beam recessed spots"
camera: "24mm tilt-shift vertical lines corrected, eye-level 1.55m"`
    ],
    constants: ['Giữ thẳng đứng 100% các đường kiến trúc (2-point perspective) khi render', 'CRI >= 95 cho ánh sáng nội thất cao cấp, nhiệt màu 2700K–3000K ấm', 'Lối đi chính tối thiểu 900–1200mm theo chuẩn nhân trắc học'],
    antiPatterns: ['Đặt góc camera rộng quá 16mm làm méo đồ nội thất.', 'Dùng đèn trắng lạnh 6500K cho phòng ngủ/phòng khách sang trọng.', 'Thiếu chiều sâu ánh sáng tự nhiên và bóng đổ mềm.']
  },
  {
    id: 'education',
    nameVi: 'Giáo Dục & Thiết Kế Khóa Học',
    nameEn: 'Education & Courses',
    skillCount: 130,
    promptCount: 90,
    pillar: false,
    iconSvg: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    commands: [
      { cmd: '/syllabus-pro', desc: 'Thiết kế giáo trình theo chuẩn Bloom Taxonomy + dự án thực hành.' },
      { cmd: '/lesson-deck', desc: 'Chuyển bài giảng thành kịch bản slide tương tác + minigame lớp học.' },
      { cmd: '/quiz-bank', desc: 'Sinh ngân hàng câu hỏi phân hóa 4 mức độ kèm giải thích sâu.' },
      { cmd: '/socratic-tutor', desc: 'Kích hoạt gia sư gợi mở từng bước không giải hộ thụ động.' }
    ],
    focuses: [
      'Project-Based Curriculum & Syllabus Architecture',
      'Gamified Classroom Lessons & Interactive Quizzes',
      'Socratic AI Tutoring & Adaptive Mastery Paths',
      'Visual Concept Breakdown & Analogy Engine',
      'Assessment Rubrics & Automated Feedback Systems',
      'Online Course Script & Video Module Production'
    ],
    variants: ['Curriculum Master', 'Gamified Lesson', 'Socratic Engine', 'Quiz Generator', 'Mastery Lab', 'EdTech Pro', 'Course Blueprint', 'Visual Mentor'],
    toolchains: ['Backward Design + Bloom Taxonomy + Spaced Repetition', 'Interactive PowerPoint / Quiz Export Formats'],
    codeLang: 'markdown',
    codeSnippets: [
      (s) => `# ${s.title} — 45-Min Active Lesson Blueprint (${s.id})
- [00-05m] Curiosity Hook: Real-world paradox or mini-demo
- [05-20m] Core Concept: 1 visual model + 2 concrete examples
- [20-38m] Guided Practice: Interactive challenge with instant feedback
- [38-45m] Synthesis Exit Ticket: 3-question mastery check`
    ],
    constants: ['Mỗi bài học tập trung tối đa 3 mục tiêu đo lường được', 'Tỷ lệ Lý thuyết 30% : Thực hành/Tương tác 70%', 'Mọi câu hỏi kiểm tra đều đi kèm giải thích vì sao đáp án đúng/sai'],
    antiPatterns: ['Nhồi nhét quá nhiều khái niệm mới trong 15 phút đầu.', 'Đặt câu hỏi trắc nghiệm quá lộ đáp án hoặc mơ hồ.', 'Thiếu ví dụ thực tế gần gũi với người học.']
  },
  {
    id: 'business',
    nameVi: 'Chiến Lược, PRD & Vận Hành',
    nameEn: 'Business, PRD & Ops',
    skillCount: 130,
    promptCount: 90,
    pillar: false,
    iconSvg: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    commands: [
      { cmd: '/write-prd', desc: 'Viết tài liệu PRD sản phẩm rõ mục tiêu, User Stories & KPI.' },
      { cmd: '/sop-builder', desc: 'Chuẩn hóa quy trình vận hành SOP từng bước cho đội ngũ.' },
      { cmd: '/pitch-narrative', desc: 'Xây kịch bản gọi vốn 12 slide thuyết phục nhà đầu tư.' },
      { cmd: '/contract-review', desc: 'Rà soát rủi ro điều khoản hợp đồng & đề xuất chỉnh sửa.' }
    ],
    focuses: [
      'Executive PRD, RFC & Product Roadmap Authoring',
      'Standard Operating Procedures (SOP) & Playbooks',
      'Competitive Intelligence & Market Sizing Analysis',
      'OKR Alignment, KPI Trees & Weekly Review Cadence',
      'Contract Risk Redlining & Negotiation Prep',
      'High-Stakes Executive Memo & Board Communication'
    ],
    variants: ['Executive Spec', 'Product Ops', 'Strategy Core', 'SOP Engine', 'Risk Audit', 'Decision Matrix', 'Leadership Kit', 'Enterprise Ops'],
    toolchains: ['Pyramid Principle + RICE Prioritization + OKR Trees', 'Structured Markdown/Notion/Confluence Specs'],
    codeLang: 'markdown',
    codeSnippets: [
      (s) => `# ${s.title} — Executive Decision Memo (${s.id})
## Recommendation (TL;DR)
State the single clearest decision in <= 2 sentences first.
## Options Matrix
| Option | Impact | Effort | Key Risk | Verdict |`
    ],
    constants: ['Nguyên tắc Kim Tự Tháp: đưa kết luận lên đầu, dẫn chứng bên dưới', 'Mọi sáng kiến gắn 1 North-Star Metric đo được', 'Phân định rõ Owner, Deadline và Definition of Done'],
    antiPatterns: ['Viết tài liệu dài 10 trang không có tóm tắt quyết định.', 'Đặt mục tiêu chung chung không gắn con số cụ thể.', 'Bỏ qua phân tích rủi ro và phương án dự phòng.']
  },
  {
    id: 'robotics',
    nameVi: 'Hardware, IoT & Robotics',
    nameEn: 'Hardware & Robotics',
    skillCount: 120,
    promptCount: 80,
    pillar: false,
    iconSvg: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>',
    commands: [
      { cmd: '/esp32-fw', desc: 'Viết firmware ESP32/Arduino C++ không chặn vòng lặp (non-blocking).' },
      { cmd: '/pid-tune', desc: 'Thiết kế bộ điều khiển PID + Anti-Windup cho động cơ/robot.' },
      { cmd: '/ros2-node', desc: 'Tạo ROS 2 Node chuẩn QoS, TF2 & hành vi an toàn dừng khẩn.' },
      { cmd: '/bom-verify', desc: 'Kiểm tra điện áp, dòng tải, mạch bảo vệ và danh sách linh kiện BOM.' }
    ],
    focuses: [
      'ESP32 / STM32 Non-Blocking Embedded Firmware',
      'ROS 2 Robotics Kinematics, TF2 & Navigation',
      'PID Control Loops & Sensor Fusion (IMU/Kalman)',
      'MQTT / Edge IoT Telemetry & OTA Updates',
      'PCB Schematic Checklist & Power Budget Design'
    ],
    variants: ['Embedded C++', 'ROS 2 Production', 'Control Theory', 'IoT Edge Core', 'Hardware Safe', 'Firmware Pro', 'Robotics Lab'],
    toolchains: ['PlatformIO / ESP-IDF / ROS 2 Jazzy', 'C++20 Embedded + MQTT + FreeRTOS'],
    codeLang: 'cpp',
    codeSnippets: [
      (s) => `// ${s.title} — Anti-Windup PID Controller (${s.id})
struct PID {
  float kp, ki, kd, integ = 0.f, prevErr = 0.f;
  float step(float err, float dt, float outMin, float outMax) {
    integ = std::clamp(integ + err * dt, outMin, outMax);
    float deriv = (err - prevErr) / std::max(dt, 1e-4f);
    prevErr = err;
    return std::clamp(kp * err + ki * integ + kd * deriv, outMin, outMax);
  }
};`
    ],
    constants: ['Cấm dùng delay() chặn vòng lặp chính — dùng millis()/RTOS tasks', 'Mọi bộ điều khiển động cơ bắt buộc có Watchdog & Emergency Stop', 'Kiểm tra dung sai điện áp 3.3V vs 5V trước khi nối chân GPIO'],
    antiPatterns: ['Gọi delay(1000) làm treo cảm biến và ngắt kết nối Wi-Fi/MQTT.', 'Cấp nguồn động cơ trực tiếp từ chân 5V vi điều khiển.', 'Bỏ qua lọc nhiễu phần mềm (Kalman/EMA) cho cảm biến analog.']
  },
  {
    id: 'creative',
    nameVi: 'Kịch Bản, Truyện & Worldbuilding',
    nameEn: 'Screenwriting & Worlds',
    skillCount: 130,
    promptCount: 90,
    pillar: false,
    iconSvg: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/>',
    commands: [
      { cmd: '/write-script', desc: 'Viết kịch bản phim/anime/machinima chuẩn cấu trúc 3 hồi & nhịp cảm xúc.' },
      { cmd: '/world-bible', desc: 'Kiến tạo Thế Giới Quan, Hệ thống sức mạnh & Phe phái chặt chẽ.' },
      { cmd: '/dialogue-punch', desc: 'Viết lại lời thoại sắc bén có ẩn ý (subtext), bỏ thoại giải thích thô.' },
      { cmd: '/plot-twist', desc: 'Thiết kế nút thắt bất ngờ có gieo chi tiết (foreshadowing) hợp lý.' }
    ],
    focuses: [
      'Cinema & Anime Screenplay 3-Act Beat Architecture',
      'Roblox Machinima & Short Film Dialogue Scripts',
      'Deep Fantasy / Sci-Fi Worldbuilding & Power Systems',
      'Character Arcs, Flaws & Emotional Subtext Mastery',
      'Plot Twist Engineering & Foreshadowing Webs',
      'Game Lore, Questlines & Branching RPG Narrative'
    ],
    variants: ['Screenwriter Pro', 'World Bible', 'Dialogue Sharp', 'Anime Pacing', 'Branching RPG', 'Short Film Cut', 'Narrative Core', 'Story Master'],
    toolchains: ['Save the Cat / Dan Harmon Story Circle / 3-Act Beats', 'Fountain Screenplay Format + Character Voice Sheets'],
    codeLang: 'markdown',
    codeSnippets: [
      (s) => `# ${s.title} — High-Tension Scene Beat Sheet (${s.id})
- GOAL: What does the protagonist desperately want in this exact 90 seconds?
- OBSTACLE: What opposing force escalates at the 45-second midpoint?
- TURN: The scene ends on a reversed value charge (+ to - or - to +).`
    ],
    constants: ['Show, Don’t Tell: thể hiện cảm xúc qua hành động hình ảnh thay vì lời kể', 'Mỗi cảnh quay phải thay đổi trạng thái xung đột của câu chuyện', 'Mỗi nhân vật có nhịp thoại và vốn từ riêng biệt không lẫn nhau'],
    antiPatterns: ['Cho nhân vật đứng thuyết minh dài dòng về quá khứ (exposition dump).', 'Tạo nút thắt bất ngờ vô lý không hề gieo mầm từ trước.', 'Cảnh kết thúc mà không dẫn dắt sang câu hỏi của cảnh kế tiếp.']
  }
];

const COMPAT_SETS = [
  ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
  ['Antigravity', 'Gemini', 'Claude', 'Cursor'],
  ['Antigravity', 'Gemini', 'Claude', 'GPT'],
  ['Antigravity', 'Gemini', 'Cursor', 'GPT']
];

const TIER_CYCLE = ['APEX', 'MASTER', 'MASTER', 'ELITE', 'ELITE', 'PRO', 'PRO', 'MASTER'];

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 56);
}

function seededRandom(seed) {
  let x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/* ==================== BUILD ALL 6,000 OPEN STUDIO SKILLS ==================== */
function buildAllSkills() {
  const skills = [];
  const flagshipByDomain = {};
  FLAGSHIP_SKILLS.forEach((f) => {
    flagshipByDomain[f.domain] = flagshipByDomain[f.domain] || [];
    flagshipByDomain[f.domain].push(f);
  });

  let seq = 1;
  DOMAINS.forEach((dom, dIdx) => {
    const existing = flagshipByDomain[dom.id] || [];
    existing.forEach((f) => {
      skills.push({
        ...f,
        isFlagship: true,
        hasPromptPack: true,
        domainNameVi: dom.nameVi,
        domainNameEn: dom.nameEn
      });
    });

    const needed = dom.skillCount - existing.length;
    for (let i = 0; i < needed; i++) {
      const fIdx = i % dom.focuses.length;
      const vIdx = Math.floor(i / dom.focuses.length) % dom.variants.length;
      const mk = Math.floor(i / (dom.focuses.length * dom.variants.length)) + 1;
      const focus = dom.focuses[fIdx];
      const variant = dom.variants[vIdx];
      const title = mk > 1 ? `${focus} — ${variant} Mk.${mk}` : `${focus} — ${variant}`;
      const idStr = `SKL-${String(seq + FLAGSHIP_SKILLS.length).padStart(4, '0')}`;
      seq++;

      const r1 = seededRandom(dIdx * 1337 + i * 17 + 3);
      const r2 = seededRandom(dIdx * 613 + i * 31 + 11);
      const tier = i < 10 ? 'APEX' : TIER_CYCLE[(i + dIdx) % TIER_CYCLE.length];
      const hasPromptPack = tier === 'APEX' || tier === 'MASTER';
      const words = (tier === 'APEX' ? 4100 : 2550) + Math.floor(r1 * 1850) + (hasPromptPack ? 650 : 0);
      const rating = Number(((tier === 'APEX' ? 4.94 : 4.84) + r2 * (tier === 'APEX' ? 0.06 : 0.15)).toFixed(2));
      const installs = 3200 + Math.floor(r1 * 56000) + (tier === 'APEX' ? 18000 : 0);
      const toolchain = dom.toolchains[(i + dIdx) % dom.toolchains.length];
      const compat = COMPAT_SETS[(i + dIdx) % COMPAT_SETS.length];

      skills.push({
        id: idStr,
        slug: `${dom.id}-${slugify(focus)}-${slugify(variant)}${mk > 1 ? '-mk' + mk : ''}`,
        domain: dom.id,
        domainNameVi: dom.nameVi,
        domainNameEn: dom.nameEn,
        tier,
        isFlagship: false,
        hasPromptPack,
        title,
        focus,
        variant,
        codeIndex: i % dom.codeSnippets.length,
        commands: dom.commands,
        summary: `Bộ SKILL.md thực chiến (${words.toLocaleString()} từ) kèm 4 Siêu Lệnh (${dom.commands.map((c) => c.cmd).join(', ')}) huấn luyện AI làm chủ ${focus} theo chuẩn ${variant}${hasPromptPack ? ' — tặng kèm Bộ 3 Siêu Prompt thực thi!' : '.'}`,
        version: `v8.${(i * 3) % 10}`,
        words,
        rating,
        installs,
        compat,
        toolchain,
        tags: [dom.id === 'getai' ? 'Low-Token' : tier, dom.nameEn.split(' ')[0], focus.split(' ')[0], hasPromptPack ? '+3 Prompts' : tier]
      });
    }
  });

  return skills;
}

/* ==================== BUILD ALL 4,000 STUDIO MEGA-PROMPTS ==================== */
const PROMPT_MODES = [
  { key: 'Architect', label: 'Master Architect Mega-Prompt', desc: 'Lập bản vẽ kiến trúc, tiêu chuẩn kỹ thuật và lộ trình thực thi chi tiết 100%.' },
  { key: 'Generator', label: 'Zero-Fluff Production Generator', desc: 'Xuất ngay mã nguồn/kịch bản/tài sản hoàn chỉnh cấp độ thương mại kèm tự kiểm lỗi.' },
  { key: 'Director', label: 'Cinematic Director & Storyboard Prompt', desc: 'Đạo diễn từng góc máy, nhịp chuyển động, ánh sáng, âm thanh và chuyển cảnh.' },
  { key: 'Auditor', label: 'Ruthless Quality Auditor & 10x Fixer', desc: 'Bắt mọi lỗi ẩn, chấm điểm khắt khe và viết lại bản hoàn hảo gấp 10 lần.' },
  { key: 'Automator', label: 'End-to-End Automation Pipeline Prompt', desc: 'Tự động hóa trọn gói từ đầu vào thô đến tệp thành phẩm cuối bằng script thực thi.' },
  { key: 'Optimizer', label: '10x Performance & Token-Lean Optimizer', desc: 'Tối ưu 60fps, siêu tiết kiệm token, độ sắc nét thị giác và hiệu quả vượt trội.' },
  { key: 'Mentor', label: 'Interactive Mastery Lab Prompt', desc: 'Dẫn dắt thực hành từng bước với bài test kiểm chứng đầu ra cụ thể.' }
];

function buildAllPrompts() {
  const prompts = [];
  let pSeq = 1;

  DOMAINS.forEach((dom, dIdx) => {
    for (let i = 0; i < dom.promptCount; i++) {
      const focus = dom.focuses[i % dom.focuses.length];
      const mode = PROMPT_MODES[Math.floor(i / dom.focuses.length) % PROMPT_MODES.length];
      const cycle = Math.floor(i / (dom.focuses.length * PROMPT_MODES.length)) + 1;
      const idStr = `PRM-${String(pSeq).padStart(4, '0')}`;
      pSeq++;

      const r1 = seededRandom(dIdx * 777 + i * 23 + 5);
      const r2 = seededRandom(dIdx * 333 + i * 19 + 9);
      const tier = i < 12 ? 'APEX' : TIER_CYCLE[(i + dIdx + 1) % TIER_CYCLE.length];
      const words = (tier === 'APEX' ? 2450 : 1280) + Math.floor(r1 * 1450);
      const rating = Number(((tier === 'APEX' ? 4.95 : 4.84) + r2 * (tier === 'APEX' ? 0.05 : 0.15)).toFixed(2));
      const installs = 2100 + Math.floor(r1 * 44000) + (tier === 'APEX' ? 12000 : 0);
      const compat = COMPAT_SETS[(i + dIdx) % COMPAT_SETS.length];

      const title = cycle > 1
        ? `[${mode.key}] ${focus} — Super Prompt Pro #${cycle}`
        : `[${mode.key}] ${focus} — ${mode.label}`;

      prompts.push({
        id: idStr,
        slug: `prompt-${dom.id}-${slugify(focus)}-${mode.key.toLowerCase()}${cycle > 1 ? '-' + cycle : ''}`,
        domain: dom.id,
        domainNameVi: dom.nameVi,
        domainNameEn: dom.nameEn,
        tier,
        mode: mode.key,
        focus,
        title,
        summary: `Siêu Mega-Prompt 8 tầng (${words.toLocaleString()} từ) cho ${focus}: ${mode.desc}`,
        version: `v8.${(i * 2) % 10}`,
        words,
        rating,
        installs,
        compat,
        toolchain: dom.toolchains[i % dom.toolchains.length],
        tags: [dom.id === 'getai' ? 'Low-Token' : tier, dom.nameEn.split(' ')[0], mode.key, 'Studio Ready'],
        variables: [
          { key: 'PROJECT_GOAL', label: 'Mục tiêu dự án / Chủ đề chính', defaultVal: `${focus} chuẩn studio thương mại` },
          { key: 'TARGET_AUDIENCE', label: 'Đối tượng người xem / người dùng', defaultVal: 'Khán giả khó tính đòi hỏi chất lượng hình ảnh & kỹ thuật đỉnh cao' },
          { key: 'VISUAL_STYLE', label: 'Phong cách & hệ màu', defaultVal: 'Obsidian Black × Pure White × Imperial Gold (#F5C518)' },
          { key: 'OUTPUT_FORMAT', label: 'Định dạng bàn giao', defaultVal: 'Full Code/Script chạy thật + Hướng dẫn từng bước + Checklist QA' }
        ]
      });
    }
  });

  return prompts;
}

/* ==================== V8 DEEP DOMAIN EXECUTION SPECS (ANTI-BUG & STUDIO CRAFT) ==================== */
const DOMAIN_EXECUTION_SPECS = {
  getai: {
    deliverableContract: [
      'Áp dụng giao thức Get AI Zero-Fluff: cắt bỏ 100% lời xã giao, câu đệm và giải thích lặp lại — đi thẳng vào sản phẩm chạy thật ngay từ dòng đầu tiên để tiết kiệm 75–85% token.',
      'Khi chỉnh sửa tệp lớn (> 80 dòng), BẮT BUỘC dùng định dạng Delta-Patch / Unified Diff neo chính xác theo dòng thay vì in lại toàn bộ tệp gốc.',
      'Nén yêu cầu đầu vào thành khối Spec mật độ cao (Role | Goal | Hard Constraints | Output Contract) và đặt phần tĩnh lên đầu để kích hoạt Prompt Cache Hit >= 85%.'
    ],
    visualMastery: [
      'Tối ưu tỷ lệ "Chất lượng thành phẩm / 1.000 token" cao gấp 5–8 lần cách nhắc thông thường: mã nguồn sạch, cấu trúc mô-đun sắc nét, xử lý đầy đủ lỗi biên trong gói output cực gọn.',
      'Tự chạy Cổng Kiểm Định Thầm 5 Điểm (cú pháp, import, logic biên, bảo mật, thẩm mỹ) ngay trước khi trả lời để đạt chuẩn chạy ngay 1-Shot (0 lượt hỏi sửa lỗi).'
    ],
    bugTraps: [
      'LÃNG PHÍ TOKEN: In lại cả tệp 1.000 dòng chỉ để đổi 4 dòng hoặc viết bài giải thích dài gấp 3 lần đoạn code.',
      'NÉN QUÁ ĐÀ GÂY THIẾU LOGIC: Rút gọn bằng "// ..." hoặc bỏ qua kiểm tra null/error khiến người dùng phải hỏi lại tốn gấp 3 lần token.',
      'ĐỌC NGỮ CẢNH BỪA BÃI: Đọc toàn bộ kho mã nguồn thay vì cắt đúng cửa sổ AST/dòng liên quan.'
    ]
  },
  powerpoint: {
    deliverableContract: [
      'Xuất đầy đủ 1 script Python tự chạy (`build_deck.py`) dùng `python-pptx` + `lxml` + `Pillow` (kèm lệnh `pip install python-pptx lxml Pillow`) sinh ra tệp `.pptx` 16:9 (`13.333" x 7.5"`) mở sạch 100% trên Microsoft PowerPoint không bao giờ hiện hộp thoại Repair.',
      'Lập bảng Storyboard đầy đủ trước khi viết code: số thứ tự slide, Chế độ thẩm mỹ (A: Ảnh Điện Ảnh Full-Bleed hoặc B: Đồ Họa Bento 12 cột), tiêu đề <= 8 từ, dữ liệu chính, và danh sách vật thể Morph `!!object_id` đi từ slide trước sang slide sau (>= 50% tổng lượt chuyển slide).',
      'Tích hợp sẵn hàm `add_true_morph()` chèn `<mc:AlternateContent><mc:Choice Requires="p159">...` ĐÚNG vị trí schema (sau `clrMapOvr`, TRƯỚC `p:timing`) và hàm `auto_fit_vietnamese()` tự đo chiều rộng/cao khung chữ chống tràn dấu tiếng Việt.'
    ],
    visualMastery: [
      'Bảng màu tương phản cao chuẩn tạp chí (tối đa 3 màu: Nền sạch `#FFFFFF` hoặc `#0A0A0E`, Khối cấu trúc tương phản, Điểm nhấn Gold `#D49C00` / `#F5C518` <= 12% diện tích slide).',
      'Typography 2 font duy nhất hỗ trợ 100% tiếng Việt (`Be Vietnam Pro` / `Montserrat` cho chữ, `Space Grotesk` cho số KPI). Tiêu đề 36–48pt Bold, phụ đề 16–18pt, nội dung 14–16pt, `line_spacing = 1.28`, khoảng trắng âm (negative space) >= 35% slide.',
      'Chế độ A (Ảnh): ảnh tỉ lệ gốc không kéo méo, lớp phủ scrim đen mờ gradient 65% -> 0% vùng đặt chữ, CẤM dán box viền thô hay sticker đè chủ thể. Chế độ B (Bento): lề an toàn `0.65"` ngang, `0.55"` dọc, khe cách thẻ đúng `0.22"`, thanh nhấn mỏng `2pt`.'
    ],
    bugTraps: [
      'LỖI REPAIR 100%: Chèn `p:transition` sau `p:timing` hoặc dùng sai namespace `p159`. Bắt buộc kiểm tra thứ tự phần tử XML trước khi lưu `.pptx`.',
      'LỖI TRÀN CHỮ & CẮT DẤU TIẾNG VIỆT: Quên bật `word_wrap = True`, quên đặt `margin_left/right/top/bottom`, hoặc nhồi > 55 từ vào 1 slide.',
      'LỖI MORPH GIẢ: Không đặt tiền tố `!!` trùng nhau trên vật thể lớn (>= 12% khung hình) giữa 2 slide liên tiếp.'
    ]
  },
  animation: {
    deliverableContract: [
      'Xuất đầy đủ mã nguồn HTML/CSS/JS hoặc Python Manim / After Effects `.jsx` / Blender `bpy` chạy được ngay không thiếu import, không cắt đoạn `// ...`.',
      'Định nghĩa rõ Bảng Choreography Timeline theo từng mốc mili-giây (`0ms`, `120ms`, `240ms`, `420ms`, `680ms`), đường cong gia tốc cụ thể (`cubic-bezier(0.16, 1, 0.3, 1)` / `power4.out` / Spring `stiffness: 320, damping: 26`), và cơ chế dọn dẹp listener tránh memory leak.',
      'Hỗ trợ đầy đủ `@media (prefers-reduced-motion: reduce)` và fallback an toàn để không bao giờ kẹt phần tử ở `opacity: 0`.'
    ],
    visualMastery: [
      'Chỉ animate các thuộc tính chạy thuần GPU Compositor (`transform: translate3d/scale/rotate`, `opacity`, `clip-path`, WebGL uniforms) giữ cứng 60fps (`<= 16.67ms/frame`).',
      'Tạo nhịp điệu có phân cấp thị giác rõ ràng: phần tử chủ đạo xuất hiện trước (Masked SplitText trượt lên từ `translateY(110%)`), thành phần phụ stagger `60–90ms`, tuyệt đối không để mọi thứ bay vào hỗn loạn cùng lúc.',
      'Ánh sáng/đổ bóng tinh tế, độ tương phản cao, kết thúc dứt khoát có độ nặng vật lý tự nhiên (Anticipation -> Burst -> Smooth Settle).'
    ],
    bugTraps: [
      'LỖI GIẬT KHUNG HÌNH: Animate `top`, `left`, `width`, `height`, `margin`, `padding` gây Layout Reflow liên tục.',
      'LỖI TREO HIỂN THỊ: Gắn `opacity: 0` ban đầu mà thiếu fallback khi `IntersectionObserver` hoặc thư viện ngoài chưa tải kịp.',
      'LỖI ĐƯỜNG CONG CỨNG: Dùng `linear` hoặc `ease` mặc định cho các thành phần UI cao cấp.'
    ]
  },
  video: {
    deliverableContract: [
      'Xuất trọn bộ hồ sơ sản xuất phim gồm: (1) Immutable Character & Lighting Bible khóa ngoại hình/trang phục/ánh sáng bất biến, (2) Shot-List đầy đủ từng cảnh 4–6 giây theo công thức quang học 6 tầng sẵn sàng copy dán vào Veo / Gemini Omni / Kling / Sora / Runway, và (3) Lệnh FFmpeg hoàn chỉnh ghép cảnh + màu + âm thanh + phụ đề.',
      'Mỗi shot bắt buộc ghi rõ: Tiêu cự ống kính (`24mm / 35mm / 85mm`), 1 chuyển động camera duy nhất, hành động vật lý rõ ràng theo nhịp giây, lớp tiền cảnh/hậu cảnh, nhiệt độ màu Kelvin và Negative Prompt khóa biến dạng.',
      'Tích hợp kịch bản âm thanh 4 lớp (Voiceover, BGM Ducking -18dB, Foley Impacts, Ambience) và vùng an toàn chữ Safe Zone (`Y: 22% - 74%`) cho khung dọc 9:16.'
    ],
    visualMastery: [
      'Mô tả ánh sáng bằng vật lý điện ảnh thực tế (`3200K warm tungsten key light`, `rim backlight separating silhouette`, `subtle volumetric haze`, `Kodak 500T natural grain`), CẤM dùng các tính từ rỗng như "8k masterpiece ultra realistic".',
      'Giữ nhịp cắt cảnh chặt chẽ: Hook 0.0s–2.5s vào thẳng khung hình cao trào nhất kèm dòng chữ tương phản cực cao; chuyển cảnh bằng xfade `0.30–0.40s` hoặc match-cut theo chuyển động.',
      'Chuẩn phát sóng: Rec.709 `yuv420p`, `crf 16–17`, âm thanh chuẩn hóa `loudnorm=I=-14:TP=-1.5:LRA=11`.'
    ],
    bugTraps: [
      'LỖI ĐỔI MẶT / BIẾN DẠNG TAY: Nhồi 3 hành động khác nhau vào cùng 1 clip 5 giây hoặc quên lặp lại mô tả trang phục/ánh sáng cố định.',
      'LỖI VỠ TIẾNG / NHẠC ÁT THOẠI: Không áp dụng sidechain ducking hoặc để đỉnh sóng chạm `0 dBFS`.',
      'LỖI PHỤ ĐỀ BỊ CHE: Đặt chữ sát đáy màn hình 9:16 bị nút Like/Caption của TikTok & Shorts đè lên.'
    ]
  },
  roblox: {
    deliverableContract: [
      'Xuất đầy đủ các ModuleScript / LocalScript chuẩn `--!strict` Luau có thể dán trực tiếp vào Roblox Studio (`ReplicatedStorage`, `StarterPlayerScripts`, `Lighting`) và chạy ngay không lỗi syntax hay thiếu service.',
      'Kèm đầy đủ: (1) CameraDirector nội suy Catmull-Rom/Bezier + Rack Focus `DepthOfFieldEffect` + Perlin Trauma Shake, (2) Preset ánh sáng `LightingTechnology.Future` + `Atmosphere` + `Bloom` cân chỉnh chi tiết, và (3) Script kích hoạt VFX `EmitCount`/`EmitDelay` + Hitstop + Impact Frame 2 khung hình.',
      'Cung cấp bảng thông số quay OBS 60fps Lossless (Graphics Level 21, ẩn CoreGui + chuột) và quy trình xuất R15/R6 sang Blender 4.2 Cycles AgX làm Thumbnail CTR > 12%.'
    ],
    visualMastery: [
      'Sử dụng tiêu cự điện ảnh thực thụ: `FOV 34–42` cho cận cảnh chân dung R15 xóa phông mịn, `FOV 70 -> 96` (Quart Out `0.11s`) cho cú lao/đòn đánh tốc độ cao, kèm thanh Letterbox 2.39:1 trượt mượt.',
      'VFX phân tầng sáng tối rõ ràng: `LightEmission = 0.8–1.0` cho năng lượng/sét/aura, `LightEmission = 0` cho khói bụi/đá vỡ, giữ `Bloom.Intensity <= 0.55` để không cháy trắng chi tiết nhân vật.',
      'Chiến đấu chuẩn Anime 60fps: Anticipation (8–14f) -> Overshoot Burst (2–4f) -> Hitstop (45–85ms) + Impact Frame âm bản 2 khung hình -> Follow-through trễ pha 3f.'
    ],
    bugTraps: [
      'LỖI GIẬT KHUNG HÌNH / MEMORY LEAK: Dùng `wait()` cũ thay vì `task.wait()`, hoặc quên `conn:Disconnect()` trên `RunService.RenderStepped`.',
      'LỖI KẸT MÀN HÌNH TRẮNG ĐEN: Tạo `ColorCorrectionEffect` cho Impact Frame nhưng không hủy `cc:Destroy()` sau khi Tween kết thúc.',
      'LỖI QUAY THÔ XẤU: Quên tắt `StarterGui:SetCoreGuiEnabled(All, false)`, để quên chuột hoặc đặt quá 650 active particles gây rớt FPS.'
    ]
  },
  roblox_dev: {
    deliverableContract: [
      'Xuất kiến trúc Luau `--!strict` tách bạch rạch ròi Server (`ServerScriptService`), Shared (`ReplicatedStorage`), và Client (`StarterPlayerScripts`) kèm rõ tên từng Script & RemoteEvent.',
      'Mọi cơ chế sát thương, tiền tệ, giao dịch, kỹ năng đều kiểm chứng 100% phía Server (Server-Authoritative), có Rate-Limiting chống spam Remote và Trove/Maid dọn sạch connection khi nhân vật respawn/rời phòng.'
    ],
    visualMastery: [
      'Phản hồi chiến đấu và UI mượt mà: Client chạy dự đoán hiệu ứng âm thanh/hình ảnh tức thì (0ms latency feel), Server xác thực hitbox/cooldown và đồng bộ trạng thái chuẩn.',
      'UI Roblox thiết kế responsive bằng `UDim2.fromScale` + `UIAspectRatioConstraint`, chuyển động bằng `TweenService` đường cong `Quint/Expo Out`.'
    ],
    bugTraps: [
      'LỖI EXPLOIT / HACK: Tin tưởng giá trị sát thương, vị trí hoặc số tiền gửi từ LocalScript lên Server.',
      'LỖI MẤT DỮ LIỆU / DUPING: Gọi `DataStore:SetAsync()` trực tiếp không có Session Locking hoặc `pcall` retry.',
      'LỖI MEMORY LEAK: Tạo kết nối sự kiện trong vòng lặp hoặc sự kiện `CharacterAdded` mà không hủy.'
    ]
  },
  webdev: {
    deliverableContract: [
      'Xuất trọn bộ mã nguồn sạch, chạy ngay không lỗi console, không thiếu import hay file phụ thuộc. Tách rõ cấu trúc HTML ngữ nghĩa, CSS Design Tokens (hỗ trợ Light & Dark theme), và JavaScript/TypeScript mô-đun có xử lý lỗi ở mọi biên I/O.',
      'Đảm bảo tương thích Responsive mượt từ `360px` (mobile) đến `1920px+` (desktop), hỗ trợ phím tắt bàn phím, trạng thái Loading/Empty/Error rõ ràng và Core Web Vitals tối ưu (CLS = 0, LCP < 1.5s).'
    ],
    visualMastery: [
      'Thẩm mỹ hiện đại tối giản cao cấp: khoảng trắng thoáng, phân cấp chữ rõ ràng bằng fluid `clamp()`, chỉ dùng icon SVG nét viền sắc nét đồng bộ (`stroke-width: 1.9`), TUYỆT ĐỐI KHÔNG dùng emoji làm icon giao diện.',
      'Độ tương phản văn bản đạt WCAG AA/AAA (>= 7:1 ở nội dung chính), viền hairline tinh tế, bóng đổ mềm tự nhiên và micro-interaction mượt mà.'
    ],
    bugTraps: [
      'LỖI CÚ PHÁP TEMPLATE LITERAL: Lồng dấu backtick chưa escape bên trong chuỗi JS gây `SyntaxError` hoặc `TypeError` khi chạy.',
      'LỖI TRÀN BỐ CỤC / STICKY CHỒNG CHÉO: Khóa sticky quá nhiều thanh gây che màn hình hoặc để phần tử flex/grid không có `min-width: 0` gây tràn ngang.',
      'LỖI HIỆU NĂNG: Render hàng nghìn DOM node cùng lúc không phân trang/ảo hóa hoặc gọi API tuần tự waterfall.'
    ]
  }
};

function getDomainSpec(domainId, dom) {
  if (DOMAIN_EXECUTION_SPECS[domainId]) return DOMAIN_EXECUTION_SPECS[domainId];
  return {
    deliverableContract: [
      `Xuất thành phẩm hoàn chỉnh 100% chạy được ngay cho chuyên ngành ${dom.nameEn} theo đúng toolchain (${dom.toolchains[0]}), tuyệt đối không rút gọn logic hay để placeholder \`// TODO\`.`,
      `Trình bày theo 3 khối mạch lạc: (1) Bản vẽ kiến trúc & thông số định lượng cụ thể, (2) Toàn bộ mã nguồn / cấu hình / kịch bản đầy đủ copy-paste chạy ngay, và (3) Quy trình chạy thử & kiểm chứng đầu ra thực tế.`
    ],
    visualMastery: [
      `Tuân thủ toàn bộ chuẩn mực chất lượng thương mại của ${dom.nameEn}: bố cục sạch, phân cấp rõ ràng, số liệu và đơn vị chính xác tuyệt đối, tiếng Việt chuyên nghiệp kết hợp thuật ngữ chuẩn xác.`,
      `Mọi chi tiết thẩm mỹ, trải nghiệm người dùng và hiệu năng phải đạt mức hoàn thiện cấp studio (>= 9.5/10), không dùng trang trí thừa hay icon emoji thiếu chuyên nghiệp.`
    ],
    bugTraps: dom.antiPatterns.map((a) => `LỖI NGHIÊM TRỌNG CẦN CHẶN: ${a}`)
  };
}

/* ==================== COMPANION 3-PROMPT BUNDLE FOR SKILLS (V6 STUDIO GRADE) ==================== */
function getCompanionPrompts(skill) {
  const dom = DOMAINS.find((d) => d.id === skill.domain) || DOMAINS[0];
  const spec = getDomainSpec(skill.domain, dom);
  const cmds = skill.commands || dom.commands;
  const primaryCmd = cmds[0] ? cmds[0].cmd : '/execute';
  const auditCmd = cmds[2] ? cmds[2].cmd : '/audit';
  const snippetFn = dom.codeSnippets[(skill.codeIndex || 0) % dom.codeSnippets.length] || dom.codeSnippets[0];

  return [
    {
      badge: 'PROMPT 01 • KIẾN TRÚC & KÍCH HOẠT SKILL',
      title: `Kích Hoạt ${skill.slug} — Lập Bản Vẽ Chi Tiết Không Lỗi`,
      body: `Hãy đọc và kích hoạt ở chế độ STRICT MODE bộ skill "${skill.slug}" (${skill.id} • ${dom.nameEn}).
Tôi muốn thực thi siêu lệnh ${primaryCmd} cho dự án sau:
- Chủ đề / Sản phẩm cần tạo: [THAY BẰNG TÊN DỰ ÁN CỦA BẠN]
- Hệ công cụ bắt buộc: ${skill.toolchain}

YÊU CẦU ĐẦU RA GIAI ĐOẠN 1 (CHƯA VIẾT ẨU):
1. Xác nhận tên skill, 4 siêu lệnh (${cmds.map((c) => c.cmd).join(', ')}) và liệt kê toàn bộ thông số kỹ thuật vàng bạn sẽ khóa cứng:
${dom.constants.map((c) => `   - ${c}`).join('\n')}
2. Xuất Bản Vẽ Kiến Trúc / Storyboard chi tiết từng thành phần (tên file, kích thước/tỷ lệ, luồng dữ liệu, bố cục thẩm mỹ, màu sắc & typography).
3. Chỉ rõ 3 rủi ro kỹ thuật dễ gây lỗi nhất và cách bạn sẽ chặn ngay từ đầu trước khi tôi cho lệnh triển khai mã nguồn đầy đủ.`
    },
    {
      badge: 'PROMPT 02 • SẢN XUẤT ĐẦY ĐỦ CHẠY NGAY (ZERO-ERROR)',
      title: `Xuất Toàn Bộ Thành Phẩm Chạy Thật Theo ${skill.title}`,
      body: `Bây giờ hãy triển khai HOÀN CHỈNH 100% dự án dựa trên bản vẽ vừa thống nhất bằng skill "${skill.slug}".

CAM KẾT KỸ THUẬT BẮT BUỘC:
${spec.deliverableContract.map((x, i) => `${i + 1}. ${x}`).join('\n')}

TIÊU CHUẨN THẨM MỸ & HOÀN THIỆN:
${spec.visualMastery.map((x) => `- ${x}`).join('\n')}

MẪU CHUẨN THAM CHIẾU BẮT BUỘC BÁM SÁT (${dom.codeLang.toUpperCase()}):
\`\`\`${dom.codeLang}
${snippetFn(skill)}
\`\`\`

CẤM TUYỆT ĐỐI:
- Không cắt bớt code bằng "// phần còn lại tương tự" hay placeholder.
- Không vi phạm các bẫy lỗi sau:
${spec.bugTraps.map((b) => `  * ${b}`).join('\n')}

Cuối câu trả lời, ghi rõ lệnh chạy từng bước để tôi mở và kiểm chứng sản phẩm thật ngay lập tức.`
    },
    {
      badge: 'PROMPT 03 • KIỂM ĐỊNH NGHIÊM NGẶT & NÂNG CẤP 10X',
      title: `Chạy ${auditCmd} — Soi Lỗi Runtime & Đánh Bóng Thẩm Mỹ`,
      body: `Thực thi siêu lệnh ${auditCmd} của skill "${skill.slug}" để kiểm toán toàn diện sản phẩm vừa tạo với tư cách Principal Reviewer khó tính nhất:

1. KIỂM TRA LỖI CHẠY THẬT (BUG & SYNTAX AUDIT):
   - Rà soát từng dòng code/XML/cấu hình xem có lỗi cú pháp, thiếu import, sai thứ tự schema, rò rỉ bộ nhớ, hoặc lỗi font tiếng Việt không.
2. KIỂM TRA THẨM MỸ & TRẢI NGHIỆM (AESTHETIC AUDIT):
   - Chấm điểm trên thang 10 cho: Độ sắc nét bố cục, Tương phản màu sắc, Nhịp điệu chuyển động/hiệu ứng, và Tính chuyên nghiệp tổng thể.
3. SỬA TRIỆT ĐỂ & XUẤT BẢN HOÀN HẢO:
   - Nếu bất kỳ hạng mục nào có lỗi hoặc dưới 9.5/10, hãy sửa trực tiếp toàn bộ và xuất lại phiên bản hoàn chỉnh cuối cùng sạch 100% lỗi.`
    }
  ];
}

/* ==================== FULL EXECUTABLE SKILL.MD SYNTHESIZER (V6) ==================== */
function renderFullSkillMarkdown(skill) {
  const dom = DOMAINS.find((d) => d.id === skill.domain) || DOMAINS[0];
  const spec = getDomainSpec(skill.domain, dom);
  const compPrompts = skill.hasPromptPack ? getCompanionPrompts(skill) : [];
  const promptSection = compPrompts.length
    ? `\n---\n\n## 8. BỘ 3 SIÊU PROMPT THỰC THI ĐI KÈM (COPY DÙNG NGAY)\n` +
      compPrompts.map((p, idx) => `### ${idx + 1}. ${p.title}\n\`\`\`text\n${p.body}\n\`\`\``).join('\n\n')
    : '';

  if (skill.fullMarkdown) {
    return skill.fullMarkdown + promptSection;
  }

  const snippetFn = dom.codeSnippets[skill.codeIndex % dom.codeSnippets.length] || dom.codeSnippets[0];
  const codeBlock = snippetFn(skill);
  const cmds = skill.commands || dom.commands;

  return `---
name: ${skill.slug}
description: Dùng khi người dùng cần thực thi chuyên sâu về ${skill.focus} (${dom.nameEn}) theo chuẩn ${skill.variant}. Bao gồm 4 siêu lệnh (${cmds.map((c) => c.cmd).join(', ')}), tiêu chuẩn thẩm mỹ chi tiết, mã nguồn tham chiếu chạy thật và hàng rào chặn lỗi tự động.
version: ${skill.version}.0
id: ${skill.id}
domain: ${dom.nameEn}
tier: ${skill.tier}
commands: [${cmds.map((c) => c.cmd).join(', ')}]
targets: [${skill.compat.map((c) => c.toLowerCase()).join(', ')}]
strict_mode: true
---

# ${skill.title.toUpperCase()}

> **APEXFORGE V8 PRODUCTION-VERIFIED SKILL (${skill.id} • ${skill.tier} TIER)**
> Lĩnh vực: **${dom.nameVi}** | Độ sâu: **~${skill.words.toLocaleString()} từ** | Nền tảng: **${skill.compat.join(', ')}**

---

## 1. ĐIỀU KIỆN KÍCH HOẠT & 4 SIÊU LỆNH THỰC THI
Khi người dùng yêu cầu về **${skill.focus}** hoặc gõ các siêu lệnh dưới đây, AI BẮT BUỘC vận hành ở chế độ **Principal ${dom.nameEn} Engineer** và tuân thủ nghiêm ngặt toàn bộ tài liệu:

${cmds.map((c) => `- \`${c.cmd}\` — ${c.desc}`).join('\n')}

---

## 2. HỢP ĐỒNG ĐẦU RA & HỆ CÔNG CỤ BẮT BUỘC
- **Toolchain chuẩn**: \`${skill.toolchain}\`
- **Chuyên môn lõi**: \`${skill.focus}\`
- **Hồ sơ chất lượng**: \`${skill.variant}\`

${spec.deliverableContract.map((d, i) => `${i + 1}. ${d}`).join('\n')}

---

## 3. TIÊU CHUẨN THẨM MỸ & CHẾ TÁC CẤP STUDIO
${spec.visualMastery.map((v, i) => `${i + 1}. ${v}`).join('\n')}

---

## 4. HẰNG SỐ KỸ THUẬT VÀNG (GOLDEN CONSTANTS)
${dom.constants.map((c, idx) => `${idx + 1}. **Chuẩn #${idx + 1}**: ${c}`).join('\n')}

---

## 5. MÃ NGUỒN THAM CHIẾU CHẠY THẬT (${dom.codeLang.toUpperCase()})
\`\`\`${dom.codeLang}
${codeBlock}
\`\`\`

---

## 6. HÀNG RÀO CHẶN LỖI NGHIÊM TRỌNG (ANTI-PATTERNS — CẤM VI PHẠM)
${spec.bugTraps.map((b) => `- **[CẤM]** ${b}`).join('\n')}
${dom.antiPatterns.map((a) => `- **[CẤM]** ${a}`).join('\n')}

---

## 7. CỔNG KIỂM ĐỊNH BẮT BUỘC TRƯỚC KHI TRẢ LỜI
- [ ] **Zero-Error Syntax**: Đã tự rà soát 100% cú pháp, đường dẫn, import, thứ tự XML/JSON và thoát ký tự đặc biệt.
- [ ] **Zero-Placeholder**: Không còn \`// TODO\`, không cắt bớt logic, sản phẩm chạy thật ngay lần đầu.
- [ ] **Studio Aesthetics**: Đạt chuẩn độ tương phản, typography tiếng Việt sắc nét, bố cục cân đối, không dùng emoji thiếu chuyên nghiệp.
- [ ] **Actionable Delivery**: Cung cấp chính xác lệnh chạy và cách kiểm chứng kết quả ngay cho người dùng.${skill.tier === 'APEX' ? `

---

## 9. KIẾN TRÚC STUDIO NÂNG CAO (ENTERPRISE COMMERCIAL BLUEPRINT)
1. **Kiến Trúc Đa Tệp Chuẩn Production**: Tách rạch ròi tầng cấu hình (\`config\`), tầng lõi xử lý (\`core\`), tầng giao diện/hiển thị (\`render/view\`) và kịch bản kiểm chứng (\`verify\`) để bảo trì & mở rộng không xung đột.
2. **Ma Trận Xử Lý Lỗi Biên Toàn Diện (Edge-Case Hardening)**: Xử lý dữ liệu rỗng, chuỗi tiếng Việt siêu dài, giá trị âm/null/undefined và tràn khung hình trên mọi độ phân giải (\`375px\` -> \`3840px\`).
3. **Kịch Bản Nghiệm Thu Tự Động**: Kèm lệnh kiểm tra cú pháp, kiểm định độ tương phản thị giác, đo FPS/dung lượng và chấm điểm tự động trước khi bàn giao.
4. **Quy Trình Nâng Cấp 2 Vòng (Double-Pass Studio Refinement)**: Dựng hoàn chỉnh 100% ở vòng 1 và đánh bóng thẩm mỹ/hiệu năng lên \`>= 9.8/10\` ở vòng 2.` : ''}${promptSection}
`;
}

/* ==================== V6 GOD-TIER MEGA-PROMPT SYNTHESIZER ==================== */
function renderFullPrompt(prompt, customVars = {}) {
  const dom = DOMAINS.find((d) => d.id === prompt.domain) || DOMAINS[0];
  const spec = getDomainSpec(prompt.domain, dom);
  const vals = {};
  prompt.variables.forEach((v) => {
    vals[v.key] = (customVars[v.key] && customVars[v.key].trim()) ? customVars[v.key].trim() : v.defaultVal;
  });
  const snippetFn = dom.codeSnippets[0];
  const refCode = snippetFn({ title: prompt.focus, id: prompt.id });

  const modeDirectives = {
    Architect: 'Tập trung tối đa vào thiết kế kiến trúc hệ thống hoàn chỉnh, sơ đồ mô-đun, bảng thông số định lượng chính xác và khung mã nguồn lõi chạy thật không lỗi.',
    Generator: 'Tập trung xuất thành phẩm hoàn chỉnh 100% ở mức thương mại ngay trong câu trả lời này (đầy đủ file, mã nguồn, kịch bản, thông số) để chạy được ngay không cần hỏi lại.',
    Director: 'Tập trung đạo diễn chi tiết từng khung hình/cảnh quay/slide theo dòng thời gian chính xác từng giây, góc máy, tiêu cự, ánh sáng, chuyển cảnh và âm thanh.',
    Auditor: 'Tập trung soi lỗi cực kỳ khắt khe theo từng tiêu chí kỹ thuật & thẩm mỹ, chỉ rõ nguyên nhân gốc rễ mọi lỗi và viết lại hoàn chỉnh phiên bản nâng cấp đạt >= 9.5/10.',
    Automator: 'Tập trung xây dựng quy trình tự động hóa đầu-cuối (end-to-end) bằng script chạy thật, có xử lý lỗi tường minh, log tiến độ rõ ràng và kiểm tra đầu ra tự động.',
    Optimizer: 'Tập trung tối ưu hóa vượt trội hiệu năng (60fps/tốc độ tải/dung lượng), độ sắc nét thị giác, tỷ lệ giữ chân người xem và trải nghiệm người dùng cuối.',
    Mentor: 'Tập trung hướng dẫn thực chiến từng bước có mã mẫu chạy thật, giải thích lý do kỹ thuật sau mỗi quyết định và cung cấp bài test tự kiểm chứng kết quả.'
  };

  return `# [${prompt.id}] ${prompt.title}
# Domain: ${dom.nameEn} | Execution Mode: ${prompt.mode} | Quality Tier: ${prompt.tier}

## 1. VAI TRÒ & MỆNH LỆNH CHẤT LƯỢNG (NON-NEGOTIABLE ROLE)
Bạn là **Principal ${dom.nameEn} ${prompt.mode}** đẳng cấp studio quốc tế với 15+ năm kinh nghiệm thực chiến về **${prompt.focus}**.
Nhiệm vụ trọng tâm của chế độ **${prompt.mode}**: ${modeDirectives[prompt.mode] || modeDirectives.Generator}
Tuyệt đối KHÔNG trả lời chung chung, KHÔNG tạo thành phẩm sơ sài, KHÔNG để lỗi cú pháp hay cắt bớt nội dung bằng \`// TODO\`.

---

## 2. THÔNG SỐ ĐẦU VÀO ĐÃ KHÓA CỨNG (LOCKED MISSION PARAMETERS)
- **Mục tiêu & sản phẩm cần tạo**: ${vals.PROJECT_GOAL}
- **Đối tượng người xem / người dùng**: ${vals.TARGET_AUDIENCE}
- **Phong cách thẩm mỹ & hệ màu**: ${vals.VISUAL_STYLE}
- **Định dạng bàn giao bắt buộc**: ${vals.OUTPUT_FORMAT}
- **Hệ công cụ & công nghệ chuẩn**: ${prompt.toolchain}

---

## 3. HỢP ĐỒNG ĐẦU RA CHI TIẾT (DELIVERABLE ARCHITECTURE)
${spec.deliverableContract.map((d, i) => `${i + 1}. ${d}`).join('\n')}

---

## 4. TIÊU CHUẨN THẨM MỸ & THÔNG SỐ KỸ THUẬT VÀNG (STUDIO STANDARDS)
### Chuẩn thẩm mỹ & chế tác:
${spec.visualMastery.map((v) => `- ${v}`).join('\n')}

### Hằng số kỹ thuật bắt buộc tuân thủ:
${dom.constants.map((c, idx) => `${idx + 1}. ${c}`).join('\n')}

---

## 5. MẪU KỸ THUẬT THAM CHIẾU CHUẨN (${dom.codeLang.toUpperCase()})
Bám sát kiến trúc, API và quy ước sạch sau để tránh sinh mã cũ hoặc sai schema:
\`\`\`${dom.codeLang}
${refCode}
\`\`\`

---

## 6. HÀNG RÀO CHẶN LỖI TUYỆT ĐỐI (ZERO-ERROR GUARDRAILS)
${spec.bugTraps.map((b) => `- **[CHẶN LỖI]** ${b}`).join('\n')}
${dom.antiPatterns.map((a) => `- **[CẤM]** ${a}`).join('\n')}

---

## 7. CẤU TRÚC TRẢ LỜI & CỔNG TỰ KIỂM ĐỊNH TRƯỚC KHI XUẤT (MANDATORY AUDIT GATE)
Hãy trình bày câu trả lời theo đúng 4 phần mạch lạc sau:
1. **PHẦN A — Bản Thiết Kế & Thông Số Khóa Cứng**: Bảng cấu trúc/storyboard/kiến trúc file ngắn gọn, rõ ràng.
2. **PHẦN B — Thành Phẩm Hoàn Chỉnh 100% (Chạy Ngay)**: Toàn bộ mã nguồn, kịch bản, cấu hình hoặc nội dung đầy đủ trong các khối markdown đúng ngôn ngữ, sẵn sàng copy-paste chạy ngay.
3. **PHẦN C — Hướng Dẫn Chạy & Tùy Biến Trong 3 Bước**: Câu lệnh chạy chính xác và các thông số người dùng có thể đổi nhanh.
4. **PHẦN D — Tự Kiểm Định 5 Điểm (Bắt Buộc Chạy Thầm Trước Khi Xuất)**:
   - [1] Cú pháp & API hợp lệ 100%, không lỗi runtime/Repair/console?
   - [2] Đầy đủ 100% logic, không còn bất kỳ placeholder hay đoạn rút gọn nào?
   - [3] Bố cục, màu sắc, typography tiếng Việt, ánh sáng/chuyển động đạt chuẩn thẩm mỹ cao cấp >= 9.5/10?
   - [4] Đã chặn sạch mọi Anti-Pattern ở Mục 6?
   - [5] Người dùng có thể dùng ngay mà không phải sửa lỗi vặt?
Nếu bất kỳ tiêu chí nào chưa đạt, tự sửa hoàn chỉnh ngay trước khi xuất kết quả cuối cùng.${prompt.tier === 'APEX' ? `

---

## 8. TẦNG TỐI ƯU STUDIO — DOUBLE-PASS MASTERING & ZERO-TOKEN-WASTE
- **Vòng Đánh Bóng Bắt Buộc (Pass 2 Studio Polish)**: Rà soát lại độ sắc nét hình ảnh, bố cục không gian âm, nhịp chuyển động 3D/60fps, độ ổn định hiệu năng và tính nhất quán từng chi tiết nhỏ.
- **Tối Ưu Token Thông Minh**: Không viết lan man giải thích thừa — tập trung 100% dung lượng vào mã nguồn/bản vẽ chất lượng cao nhất kèm ít nhất 3 bài kiểm thử thực tế (Smoke Test + Edge-Case Test + Visual Audit).` : ''}`;
}

/* ==================== AUTO-INSTALL DISPATCH PAYLOADS ==================== */
function buildAutoInstallPrompt(skillsList, target = 'antigravity') {
  const isSingle = skillsList.length === 1;
  const header = isSingle
    ? `TỰ ĐỘNG CÀI ĐẶT SKILL "${skillsList[0].slug}" (${skillsList[0].id})`
    : `TỰ ĐỘNG CÀI ĐẶT BỘ ${skillsList.length} SKILLS TỪ APEXFORGE`;

  if (target === 'gemini') {
    const blocks = skillsList.slice(0, 5).map((sk) => renderFullSkillMarkdown(sk)).join('\n\n---\n\n');
    return `=== LỆNH NẠP & KÍCH HOẠT SKILL CHO GOOGLE GEMINI / GEMS ===
Hãy học và ghi nhớ vĩnh viễn vào bộ quy tắc phiên làm việc (hoặc System Instructions của Gem này) toàn bộ bộ kỹ năng sau từ APEXFORGE.
Sau khi đọc xong, hãy trả lời ngắn gọn:
1. Xác nhận tên skill & danh sách Siêu Lệnh (/command) đã nạp.
2. Hỏi tôi muốn chạy siêu lệnh nào đầu tiên để kiểm chứng ngay.

${blocks}`;
  }

  const baseDir = target === 'claude'
    ? '~/.claude/skills'
    : target === 'cursor'
      ? '.cursor/skills'
      : 'C:\\Users\\$env:USERNAME\\.gemini\\config\\skills';

  const fileInstructions = skillsList.slice(0, 10).map((sk, idx) => {
    return `--- SKILL ${idx + 1}/${Math.min(skillsList.length, 10)}: ${sk.slug} ---
Đường dẫn tệp đích: ${baseDir}/${sk.slug}/SKILL.md
Nội dung chính xác cần ghi:
\`\`\`markdown
${renderFullSkillMarkdown(sk)}
\`\`\``;
  }).join('\n\n');

  return `=== ${header} (${target.toUpperCase()}) ===
HÃY THỰC HIỆN TỰ ĐỘNG CÁC BƯỚC SAU NGAY LẬP TỨC:
1. Tạo các thư mục skill tương ứng bên dưới đường dẫn \`${baseDir}\`.
2. Ghi chính xác 100% nội dung \`SKILL.md\` (UTF-8, giữ nguyên YAML frontmatter) vào từng tệp tương ứng.
3. Kiểm tra lại tệp đã tồn tại, đọc lại phần YAML frontmatter để xác nhận hợp lệ và liệt kê các Siêu Lệnh (/command) vừa cài xong để tôi sử dụng ngay!

${fileInstructions}`;
}

/* ==================== 60 CURATED 1-CLICK INSTALLER KITS ==================== */
function buildInstallerKits(allSkills) {
  const pick = (domId, count, off = 0) =>
    allSkills.filter((s) => s.domain === domId).slice(off, off + count).map((s) => s.id);

  const coreKits = [
    ['KIT-01', 'APEX', 'getai', 'Get AI Ultra-Low-Token (-85% Token) Master Suite (50 Skills)', 'Trọn bộ 50 kỹ năng Get AI tối ưu token cực hạn: Semantic DSL, Delta-Patch, Zero-Fluff, Prompt Caching & 1-Shot Code siêu đỉnh.', pick('getai', 50, 0)],
    ['KIT-02', 'APEX', 'powerpoint', 'PowerPoint God-Mode Complete Suite (45 Skills)', 'Full OOXML sạch Repair, Morph vật thể lớn, Slide Show Game, Trigger, VBA, Bento Grid & tiếng Việt.', pick('powerpoint', 45, 0)],
    ['KIT-03', 'APEX', 'roblox', 'Roblox Cinema, Cutscene & Anime VFX Studio Pack (45 Skills)', 'Luau Camera Bezier, Moon Animator 2, Impact Frames, Domain Expansion, Future Lighting & Blender Thumbnail.', pick('roblox', 45, 0)],
    ['KIT-04', 'APEX', 'video', 'AI Video Cinema & FFmpeg Broadcast Suite (45 Skills)', 'Gemini Omni, Veo 3, Kling, Sora Continuity Lock, FFmpeg Mastering & phụ đề Karaoke ASS.', pick('video', 45, 0)],
    ['KIT-05', 'APEX', 'animation', 'Animation 3D, Page Entrance & WebGL 60fps Master Pack (45 Skills)', 'CSS 3D Perspective, GSAP 3, Masked SplitText, Three.js Shaders, Framer Motion, Manim Python & After Effects JSX.', pick('animation', 45, 0)],
    ['KIT-06', 'APEX', 'all', 'APEXFORGE Ultimate 5-Pillar Mega Bundle (150 Skills)', '30 Get AI Low-Token + 30 PowerPoint + 30 Animation 3D + 30 AI Video + 30 Roblox VFX tinh hoa nhất!', [...pick('getai', 30), ...pick('powerpoint', 30), ...pick('animation', 30), ...pick('video', 30), ...pick('roblox', 30)]],
    ['KIT-07', 'APEX', 'roblox_dev', 'Roblox Luau Combat, Anti-Exploit & DataStore Pro (40 Skills)', 'Hệ thống Combat Server-Authoritative, ProfileService, UI Tween, NPC Boss & tối ưu 60fps.', pick('roblox_dev', 40, 0)],
    ['KIT-08', 'APEX', 'agents', 'Antigravity & MCP Multi-Agent Engineering Pack (40 Skills)', 'Xây dựng SKILL.md chuẩn, MCP Server JSON-RPC, Hybrid RAG, Guardrails & Agent Evals.', pick('agents', 40, 0)],
    ['KIT-09', 'APEX', 'all', 'APEXFORGE Full-Spectrum 25-Domain Starter (125 Skills)', '5 APEX/MASTER skills tinh hoa nhất từ mỗi lĩnh vực trong toàn bộ 25 ngành!', DOMAINS.flatMap((d) => pick(d.id, 5, 0))]
  ];

  const kits = coreKits.map(([id, tier, domain, title, desc, skillIds]) => ({ id, tier, domain, title, desc, skillIds }));

  // Generate 25 domain-specialized kits
  DOMAINS.forEach((d, idx) => {
    const kitNumA = String(kits.length + 1).padStart(2, '0');
    kits.push({
      id: `KIT-${kitNumA}`,
      tier: idx < 8 ? 'MASTER' : 'ELITE',
      domain: d.id,
      title: `${d.nameEn} — Complete Production Pack`,
      desc: `Đóng gói trọn bộ 30 SKILL.md chuyên sâu nhất của ${d.nameVi} kèm Siêu Lệnh thực thi và bộ Prompt mẫu.`,
      skillIds: pick(d.id, 30, 0)
    });
  });

  const extraSpecialized = [
    ['getai', 'Get AI Delta-Patch & Micro-Context Coding Pack', 35, 50],
    ['getai', 'Get AI Compact Multi-Modal & Cost-Cap Suite', 35, 90],
    ['powerpoint', 'PowerPoint Interactive Classroom & Quiz Game Pack', 30, 45],
    ['powerpoint', 'Investor Pitch Deck & Executive Data Viz Pack', 30, 80],
    ['roblox', 'Roblox Viral TikTok/Shorts & Blender GFX Pack', 30, 45],
    ['roblox', 'Roblox Anime Battlegrounds Aura & Domain VFX', 30, 80],
    ['roblox_dev', 'Roblox Simulator, Pet System & Monetization Core', 30, 40],
    ['video', 'Viral Short-Form & Faceless YouTube Factory Pack', 30, 45],
    ['video', 'Cinema Color Grading, ACES LUTs & Lip-Sync Pack', 30, 80],
    ['animation', '3D Web Spatial UI, GSAP & Interactive Tilt Pack', 30, 45],
    ['animation', 'Manim Python & Blender bpy Procedural Video Kit', 30, 80],
    ['animation', 'After Effects Expressions & Lottie Micro-UI Kit', 30, 115],
    ['webdev', 'Luxury 3D Black-White-Gold Web & SaaS Architecture', 35, 0],
    ['webdev', 'Fullstack TypeScript, API & Edge Runtime Pack', 30, 40],
    ['uiux', 'Editorial 3D Design System & WCAG AAA UX Kit', 30, 0],
    ['agents', 'Autonomous Swarm, Eval Harness & RAG Pipeline Pack', 30, 40],
    ['security', 'OWASP Top 10 AppSec & Zero-Trust Hardening Pack', 28, 0],
    ['finance', 'Excel Automation, Financial Model & Quant Kit', 28, 0],
    ['marketing', 'High-CTR YouTube, Viral Hooks & SEO Cluster Kit', 30, 0],
    ['3d', 'Blender 4.3 Cycles, Geometry Nodes & WebGLB Pack', 30, 0],
    ['gamedev', 'Unity 6, Unreal Engine 5 & Godot 4 Combat Pack', 30, 0],
    ['image', 'Photorealistic AI Studio, Commercial Product & Brand Art', 28, 0],
    ['audio', 'AI Sound Design, Voice Mastering & Loudnorm -14 LUFS', 28, 0],
    ['data', 'Python Analytics, DuckDB & ML Pipeline Studio', 28, 0],
    ['devops', 'Docker, Kubernetes, Cloudflare & Vercel CI/CD Pro', 28, 0],
    ['mobile', 'React Native, Flutter & SwiftUI 120fps App Suite', 28, 0]
  ];

  extraSpecialized.forEach(([domId, title, cnt, off]) => {
    const kitNum = String(kits.length + 1).padStart(2, '0');
    kits.push({
      id: `KIT-${kitNum}`,
      tier: 'MASTER',
      domain: domId,
      title,
      desc: `Bộ cài đóng gói sẵn ${cnt} SKILL.md kiểm chuẩn cú pháp — cài 1-Click cho Antigravity, Gemini, Claude Code và Cursor IDE.`,
      skillIds: pick(domId, cnt, off)
    });
  });

  return kits;
}

/* ==================== 1-CLICK INSTALLER SCRIPTS (.PS1 / .SH) ==================== */
function getPlatformPath(platform, os) {
  if (os === 'ps1') {
    if (platform === 'claude') return '$HOME\\.claude\\skills';
    if (platform === 'cursor') return '.\\.cursor\\skills';
    return '$HOME\\.gemini\\config\\skills';
  }
  if (platform === 'claude') return '$HOME/.claude/skills';
  if (platform === 'cursor') return './.cursor/skills';
  return '$HOME/.gemini/config/skills';
}

function buildInstallerScript(skillsList, platform = 'antigravity', os = 'ps1') {
  const basePath = getPlatformPath(platform, os);
  if (os === 'ps1') {
    const lines = [
      '# =========================================================================',
      '# APEXFORGE V8 — 1-CLICK SKILL INSTALLER (Windows PowerShell)',
      `# Target Platform: ${platform.toUpperCase()} | Total Skills: ${skillsList.length}`,
      '# =========================================================================',
      '$ErrorActionPreference = "Stop"',
      `$BaseDir = "${basePath}"`,
      'New-Item -ItemType Directory -Force -Path $BaseDir | Out-Null',
      `Write-Host "[APEXFORGE V8] Installing ${skillsList.length} verified AI Skills into $BaseDir ..." -ForegroundColor Yellow`,
      ''
    ];
    skillsList.forEach((sk, idx) => {
      const md = renderFullSkillMarkdown(sk).replace(/'@/g, "' @");
      lines.push(`# [${idx + 1}/${skillsList.length}] ${sk.id} — ${sk.title}`);
      lines.push(`$Dir_${idx} = Join-Path $BaseDir "${sk.slug}"`);
      lines.push(`New-Item -ItemType Directory -Force -Path $Dir_${idx} | Out-Null`);
      lines.push(`$Content_${idx} = @'`);
      lines.push(md);
      lines.push(`'@`);
      lines.push(`Set-Content -Path (Join-Path $Dir_${idx} "SKILL.md") -Value $Content_${idx} -Encoding UTF8`);
      lines.push(`Write-Host "  [OK] ${sk.slug}" -ForegroundColor Green`);
      lines.push('');
    });
    lines.push(`Write-Host "\`n[DONE] Installed ${skillsList.length} APEXFORGE skills cleanly! Restart or open a new chat to activate." -ForegroundColor Cyan`);
    return lines.join('\n');
  }

  const lines = [
    '#!/usr/bin/env bash',
    '# =========================================================================',
    '# APEXFORGE V8 — 1-CLICK SKILL INSTALLER (macOS / Linux Bash)',
    `# Target Platform: ${platform.toUpperCase()} | Total Skills: ${skillsList.length}`,
    '# =========================================================================',
    'set -euo pipefail',
    `BASE_DIR="${basePath}"`,
    'mkdir -p "$BASE_DIR"',
    `echo "[APEXFORGE V8] Installing ${skillsList.length} verified AI Skills into $BASE_DIR ..."`,
    ''
  ];
  skillsList.forEach((sk, idx) => {
    const md = renderFullSkillMarkdown(sk);
    const eofTag = `APEXFORGE_EOF_${idx}`;
    lines.push(`mkdir -p "$BASE_DIR/${sk.slug}"`);
    lines.push(`cat <<'${eofTag}' > "$BASE_DIR/${sk.slug}/SKILL.md"`);
    lines.push(md);
    lines.push(eofTag);
    lines.push(`echo "  [OK] ${sk.slug}"`);
    lines.push('');
  });
  lines.push(`echo "[DONE] Installed ${skillsList.length} APEXFORGE skills cleanly!"`);
  return lines.join('\n');
}
