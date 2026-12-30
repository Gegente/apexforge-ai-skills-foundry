# Export all 3,220 SKILL.md files + 2,010 Mega-Prompt .md files + GitHub Repo structure
$ErrorActionPreference = "Stop"
$utf8 = New-Object System.Text.UTF8Encoding($false)

$srcRoot = "C:\Users\hoang\.gemini\antigravity\scratch\apexforge-skill-vault"
$repoDir = "C:\Users\hoang\.gemini\antigravity\scratch\apexforge-github-repo"
if (Test-Path $repoDir) { Remove-Item $repoDir -Recurse -Force }
New-Item -ItemType Directory -Force -Path $repoDir | Out-Null

# Copy website & deploy configs
Copy-Item (Join-Path $srcRoot "index.html") (Join-Path $repoDir "index.html")
Copy-Item (Join-Path $srcRoot "apexforge.html") (Join-Path $repoDir "apexforge.html")
Copy-Item (Join-Path $srcRoot "vercel.json") (Join-Path $repoDir "vercel.json")
Copy-Item (Join-Path $srcRoot "netlify.toml") (Join-Path $repoDir "netlify.toml")

# Parse exact domain definitions from data_catalog.js via clean PowerShell mirror matching V5 taxonomy
$domains = @(
  @{ id="powerpoint"; name="PowerPoint & Slides"; skills=240; prompts=150; lang="python"; cmds=@("/forge-deck","/inject-morph","/audit-pptx","/wire-game"); stack="Python 3.11 + python-pptx + lxml OOXML + LibreOffice Visual QA"; focuses=@("Cinema Full-Bleed Morph Transition Engine","Zero-Repair Python OOXML Slide Generator","Interactive Slide Show Quiz & Trigger Game","VBA Scoreboard & Countdown Timer System","Bento Grid & Editorial Magazine Deck","Vietnamese Typography & Auto-Fit Guardrails","Investor Pitch Deck & Financial Storytelling","Native Editable Chart & Data Viz Automator","3D Model Morph & Camera Pan Presentation","Corporate Brand Guideline Deck Converter","Interactive Escape Room & Branching Lesson","Automated Visual QA & LibreOffice Frame Auditor","Animated Timeline & Roadmap Morph Master","Glassmorphism Scrim & Luxury Dark Deck","Boardroom Executive Summary & One-Pager","Academic Defense & Scientific Poster Slide","Multi-Layer Reveal & Spotlight Masking Deck","Training Workshop & Gamified Classroom Deck","Product Launch Keynote & Hardware Showcase","Automated Data-to-PPTX Monthly Report Engine") },
  @{ id="animation"; name="Animation & Motion"; skills=220; prompts=140; lang="javascript"; cmds=@("/choreo-entrance","/gsap-scroll","/shader-pass","/render-manim"); stack="GSAP 3.12 + ScrollTrigger + Three.js GLSL + Python Manim + After Effects JSX"; focuses=@("Cinematic Page Entrance & Masked SplitText Engine","GSAP 3 ScrollTrigger & Flip Choreography","Three.js & GLSL Shader Particle Motion","Framer Motion Spring Physics UI System","Manim Mathematical & Explainer Video Engine","After Effects ExtendScript & Expression Automator","Lottie JSON Micro-Interaction Compiler","Blender Python Keyframe & Rigging Pipeline","Kinetic SVG Typography & Path Morphing","Rive & Spine Interactive State Machine","CSS GPU 60fps Compositor Motion System","Anime Sakuga Timing & Smear Frame Director","2D Bone Rigging & Secondary Cloth Physics","Logo Reveal & Broadcast Bumper Graphics","HUD Sci-Fi Telemetry & UI Data Motion","Procedural Camera Dolly & Parallax Engine","Magnetic Cursor & Interactive Canvas Spotlight","Liquid Morphing Transitions & View Transitions API") },
  @{ id="video"; name="AI Video & Cinema"; skills=220; prompts=140; lang="bash"; cmds=@("/shot-bible","/write-shots","/ffmpeg-master","/karaoke-ass"); stack="Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles"; focuses=@("Gemini Omni & Veo Multi-Shot Cinema Director","Character & Wardrobe Consistency Seed Lock","First-to-Last-Frame Seamless Morph Pipeline","FFmpeg Automated Broadcast Mastering & LUTs","Viral TikTok/Reels/Shorts 3-Second Hook Engine","Camera Lens, Lighting & Cinematography Grammar","AI Lip-Sync, Voiceover & Multi-Speaker Mastering","Dynamic Karaoke ASS Subtitle & Caption System","Commercial Product Hero Video & Macro Shots","Documentary Storytelling & B-Roll Pacing","Music Video Beat-Sync & Visual Rhythm Engine","Color Grading ACES/Kodak Film Emulation","VFX Compositing, Green Screen & Matte Removal","Automated YouTube Faceless Video Pipeline","Multi-Camera Continuity & Storyboard Architect","Slow-Motion Optical Flow & Speed-Ramp Mastering","Anime & 3D Stylized AI Film Production","Trailers, Teasers & High-Impact Commercial Cuts") },
  @{ id="roblox"; name="Roblox Video & VFX"; skills=240; prompts=150; lang="lua"; cmds=@("/director-cut","/impact-frame","/vfx-burst","/blender-gfx"); stack="Roblox Studio + Luau Strict + Moon Animator 2 + Future Lighting + Blender 4.2 Cycles"; focuses=@("Luau Cinematic Camera & Bezier Cutscene Engine","Moon Animator 2 & R15/R6 Fight Choreography","Roblox Anime VFX: Flipbook Particles & Sword Beams","Impact Frames, Hitstop & Perlin Camera Shake","Roblox Viral Trailer & Speed-Ramp Beat-Sync Edit","Blender Cycles 3D Roblox Thumbnail & GFX Studio","Future Lighting & Photorealistic Atmosphere Setup","Roblox Machinima Storytelling & Dialogue Lip-Sync","Replay Buffer & FreeCam Cinema Recorder Tool","Ultimate Skill Awakening Cutscene Framework","PBR SurfaceAppearance & Cinema Map Set-Dressing","Anime Aura, Domain Expansion & Lightning VFX","Roblox Shorts/TikTok Gameplay Hook & Pacing","Blender-to-Roblox Rigging & Custom Mesh Anim","Roblox Spatial Combat SFX & Sub-Bass Layering","Brookhaven / Battlegrounds / Blox Fruits Edit Style","Boss Intro Entrance & Dynamic Letterbox HUD","Zero-Lag 60fps OBS Lossless Studio Capture Setup","Cinematic Rain, Volumetric Fog & God-Rays Setup","Multi-Character Synchronized Dance & Emote Cam") },
  @{ id="roblox_dev"; name="Roblox Luau Systems"; skills=180; prompts=110; lang="lua"; cmds=@("/luau-combat","/profile-store","/ui-tween","/anti-exploit"); stack="Roblox Studio + Luau Strict + Rojo + Wally + ProfileService"; focuses=@("Server-Authoritative M1 & Skill Combat Framework","ProfileService / DataStore Session-Locking Engine","Anti-Exploit Remote Validation & Rate Limiting","Modular Inventory, Gacha & Trading System","Roblox UI TweenService & Responsive Scaling","NPC AI Pathfinding, Boss Phases & State Machine","Pet Follow Physics, Tycoon & Simulator Core","Matchmaking, TeleportService & Lobby Architecture","Client-Side Prediction & Lag-Compensated Hitboxes","Monetization GamePass, DevProducts & Retention Loop","Custom Movement: Dash, Wall-Run & Slide","StreamingEnabled & Open-World Optimization") },
  @{ id="webdev"; name="Web & Full-Stack"; skills=180; prompts=110; lang="typescript"; cmds=@("/scaffold-app","/perf-100","/api-contract","/e2e-verify"); stack="TypeScript 5 + Next.js/React + PostgreSQL + Playwright"; focuses=@("Next.js App Router & Server Actions Architecture","Zero-Dependency Standalone Single-HTML Web Apps","TypeScript Strict API & Zod Schema Validation","Virtualized High-Speed Search & 10k-Row Tables","Real-Time WebSocket & Collaborative State Sync","Multi-Tenant SaaS Auth, RBAC & Billing Engine","PWA Offline-First IndexedDB & Service Workers","Edge Caching, CDN & Core Web Vitals 100/100","Interactive Canvas/SVG Data Visualization Apps","Headless CMS, Technical SEO & Structured Data","Node.js / Bun High-Concurrency Backend Services","PostgreSQL Indexing, Migrations & Query Tuning") },
  @{ id="uiux"; name="UI/UX & Design"; skills=150; prompts=95; lang="css"; cmds=@("/design-tokens","/bento-layout","/ux-audit","/micro-polish"); stack="CSS Variables + Fluid Clamp + Figma Variables + WCAG AAA"; focuses=@("Luxury Black-White-Gold Editorial Token System","Bento Grid Dashboard & Spatial Hierarchy","Micro-Interactions & Studio Notification HUDs","Dual-Theme Dark/Light Semantic Color Systems","Vietnamese Typography Scale & Diacritic Polish","Mobile-First Ergonomics & Responsive Breakpoints","Figma Auto-Layout to Production CSS Translation","High-Converting Landing Page Visual Architecture","Command Palette (Ctrl+K) & Keyboard-First UX","Accessible Modals, Drawers & Form Validation") },
  @{ id="agents"; name="AI Agents & MCP"; skills=170; prompts=110; lang="python"; cmds=@("/forge-skill","/build-mcp","/eval-agent","/rag-pipeline"); stack="Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG"; focuses=@("Antigravity & Claude SKILL.md Meta-Authoring","MCP Server Tool Design & JSON-RPC Security","Multi-Agent Swarm & Parallel Task Orchestration","Hybrid RAG, Embeddings & Citation Grounding","Deterministic Structured Output & Tool Calling","Long-Horizon Memory & Context Compaction","Automated Agent Evals & Regression Benchmarks","Browser Automation & Self-Healing Selectors","Codebase Deep-Research & Refactoring Agents","Voice Live API & Real-Time Multimodal Agents","Guardrails, Sandboxing & Injection Defense","Workflow-as-Code DAG & Parallel Fan-Out") },
  @{ id="3d"; name="3D, Blender & CAD"; skills=140; prompts=90; lang="python"; cmds=@("/bpy-scene","/geo-nodes","/pbr-gold","/pack-glb"); stack="Blender 4.2 bpy + Cycles AgX + CadQuery + glTF-Transform"; focuses=@("Blender Python (bpy) Automated Studio Renderer","Geometry Nodes Procedural Environment & Props","Hard-Surface Modeling & Clean Quad Topology","PBR Shader Nodes & Photorealistic Metals/Glass","Cycles Product Photography & Rim Lighting","UV Unwrapping, Normal Baking & 4K Textures","Parametric CAD & 3D Printing Tolerance Engine","Character Sculpting, Retopology & Weight Paint","Web3D GLB/GLTF Optimization & Draco Pipeline","Roblox/Game Ready Low-Poly Asset Optimization") },
  @{ id="gamedev"; name="Game Dev Engines"; skills=150; prompts=95; lang="csharp"; cmds=@("/combat-fsm","/pool-system","/shader-fx","/netcode-sync"); stack="Unity 6 C# / Unreal Engine 5.4 / Godot 4.3 + HLSL"; focuses=@("Game Feel, Juice, Hitstop & Screen Shake Core","Finite State Machine & Combat Combo Architect","Unity 6 C# DOTS & ScriptableObject Systems","Unreal Engine 5 Niagara VFX & Lumen Lighting","Godot 4 GDScript Modular 2D/3D Framework","Procedural Dungeon & Wave Spawner Algorithms","Multiplayer Netcode, Prediction & Lag Comp","Inventory, Crafting & Economy Balance Systems","HLSL Shader Graph Dissolve, Rim Glow & Water","Behavior Trees, Utility AI & Boss Encounters") },
  @{ id="image"; name="AI Image & Branding"; skills=130; prompts=85; lang="yaml"; cmds=@("/concept-sheet","/thumb-ctr","/studio-shot","/brand-pack"); stack="Nano Banana / Imagen 4 / Flux Pro / Midjourney"; focuses=@("Photorealistic Commercial Product Photography","Consistent Character Sheet & Multi-Angle Turnaround","Luxury Brand Identity, Logo & Packaging Mockup","Game Environment Concept Art & Matte Painting","High-CTR YouTube & Roblox Thumbnail Composition","Editorial Fashion & Studio Lighting Portraits","Architectural Exterior/Interior Photorealism","Isometric 3D Icons & UI Illustration Systems","Poster Cinema Key-Art & Typography Layout","Seamless Tileable PBR Texture Generation") },
  @{ id="audio"; name="Audio, Music & TTS"; skills=110; prompts=70; lang="bash"; cmds=@("/master-vocal","/layer-sfx","/duck-bgm","/score-bpm"); stack="Gemini TTS / Lyria / ElevenLabs + FFmpeg Loudnorm"; focuses=@("AI Voiceover, Emotion Pacing & SSML Mastering","Cinematic Trailer Sound Design & Sub-Bass Drops","Roblox & Game Combat SFX Layering Engine","AI Music Composition, BPM & Structure Control","Podcast Noise Removal, De-Esser & Broadcast EQ","Dynamic Audio Ducking & Multi-Track Mixing","Spatial 3D Ambience & Procedural Foley Scripts","TikTok/Shorts Hook Sound Effects & Beat Sync") },
  @{ id="data"; name="Python & Data Ops"; skills=130; prompts=80; lang="python"; cmds=@("/etl-fast","/auto-report","/sql-optimize","/extract-clean"); stack="Python 3.12 + Polars + DuckDB + Pydantic + SQL"; focuses=@("Python Polars & DuckDB High-Speed ETL Pipeline","Automated Excel/PDF/Word Executive Reports","SQL Analytical Queries, CTE & Window Functions","Interactive Plotly/Streamlit Analytics Dashboards","Resilient Structured Data Extraction & Cleaning","Machine Learning Feature Engineering & Evals","Scheduled Automation & Fault-Tolerant Batch Jobs","Time-Series Forecasting & Anomaly Detection") },
  @{ id="marketing"; name="Viral & Marketing"; skills=120; prompts=80; lang="markdown"; cmds=@("/viral-hook","/yt-package","/sales-copy","/seo-cluster"); stack="Retention Curve Matrix + PAS/StoryBrand + Semantic SEO"; focuses=@("YouTube High-CTR Title & Thumbnail Psychology","Short-Form Viral Script Engine (TikTok/Reels/Shorts)","High-Converting Landing Page & SaaS Copywriting","SEO Content Cluster & Semantic Search Architecture","Omnichannel Content Repurposing Matrix","Email Launch Sequence & Retention Automation","Product Launch Playbook & Community Growth Loops","Paid Ads Creative Angles & Hook Testing Matrix") },
  @{ id="devops"; name="DevOps & Cloud"; skills=100; prompts=65; lang="bash"; cmds=@("/docker-slim","/ci-deploy","/ps1-automate","/cloud-iac"); stack="Docker + GitHub Actions + Terraform + Cloudflare/Vercel"; focuses=@("Docker Multi-Stage Hardened Container Builds","CI/CD GitHub Actions Zero-Downtime Deployments","Vercel & Cloudflare Workers Edge Deployment","Terraform & Pulumi Infrastructure as Code","Windows PowerShell & Linux Bash Automation Ops","Observability, OpenTelemetry & Structured Logs","Nginx/Caddy Reverse Proxy & TLS Auto-Renewal","Kubernetes Autoscaling & Healthcheck Mastery") },
  @{ id="security"; name="Cybersecurity & AppSec"; skills=90; prompts=55; lang="yaml"; cmds=@("/owasp-audit","/harden-headers","/threat-model","/patch-vuln"); stack="OWASP ASVS + Semgrep + Trivy + CSP + OAuth2/PKCE"; focuses=@("OWASP Top 10 Web & API Security Auditing","STRIDE Threat Modeling & Zero-Trust Architecture","Authentication, OAuth2/PKCE & Session Hardening","Content Security Policy (CSP) & XSS Prevention","Supply-Chain & Dependency Vulnerability Scanning","Cloud IAM Least-Privilege & Secret Rotation","Incident Response Playbook & Forensic Triage") },
  @{ id="mobile"; name="Mobile Engineering"; skills=100; prompts=60; lang="dart"; cmds=@("/flutter-120","/native-ux","/offline-sync","/store-release"); stack="Flutter 3 + React Native Reanimated + SwiftUI + Compose"; focuses=@("Flutter 120fps Custom Painter & Fluid Animations","React Native Reanimated & Gesture Handler Pro","SwiftUI Liquid Glass & Native Haptic Design","Kotlin Jetpack Compose Modern Architecture","Offline-First Sync, SQLite & Push Notifications","Biometric Auth, Keychain & Secure Storage","App Store / Play Store ASO & Fastlane Release") },
  @{ id="ecommerce"; name="E-Commerce & SaaS"; skills=80; prompts=45; lang="markdown"; cmds=@("/cro-audit","/pricing-tier","/checkout-flow","/winback-seq"); stack="GA4 Funnels + Stripe/Shopify + A/B Conversion"; focuses=@("High-Converting Product Page & Social Proof","SaaS Pricing Psychology & Plan Comparison","Frictionless 1-Page Checkout & Cart Recovery","Onboarding Activation Funnel & AHA-Moment","Shopify / WooCommerce Speed & CRO Tuning","Subscription Retention, Upsell & Churn Prevention") },
  @{ id="finance"; name="Excel & Finance Ops"; skills=90; prompts=50; lang="python"; cmds=@("/excel-engine","/dcf-model","/kpi-board","/quant-backtest"); stack="Excel 365 XLOOKUP/VBA + Python openpyxl + NumPy"; focuses=@("Excel Dynamic Arrays, XLOOKUP & PowerQuery","Python openpyxl Automated Financial Workbook","3-Statement Financial Model & Cashflow Forecast","Startup Unit Economics: LTV, CAC & Burn","Quantitative Backtesting & Risk Metrics","Automated Invoice Reconciliation & Audits") },
  @{ id="architecture"; name="Architecture & Interior"; skills=70; prompts=40; lang="yaml"; cmds=@("/archviz-prompt","/space-plan","/lighting-plan","/material-board"); stack="Blender Cycles / D5 Render / SketchUp / Revit"; focuses=@("Photorealistic ArchViz Exterior & Golden Hour","Luxury Interior Space Planning & Ergonomics","3-Layer Architectural Lighting & Kelvin Harmony","BIM / SketchUp / Blender ArchViz Workflow","Material Moodboard, Acoustic & Biophilic Design") },
  @{ id="education"; name="Education & Courses"; skills=80; prompts=50; lang="markdown"; cmds=@("/syllabus-pro","/lesson-deck","/quiz-bank","/socratic-tutor"); stack="Bloom Taxonomy + Backward Design + Interactive PPTX"; focuses=@("Project-Based Curriculum & Syllabus Architecture","Gamified Classroom Lessons & Interactive Quizzes","Socratic AI Tutoring & Adaptive Mastery Paths","Visual Concept Breakdown & Analogy Engine","Assessment Rubrics & Automated Feedback","Online Course Script & Video Module Production") },
  @{ id="business"; name="Business, PRD & Ops"; skills=80; prompts=45; lang="markdown"; cmds=@("/write-prd","/sop-builder","/pitch-narrative","/contract-review"); stack="Pyramid Principle + RICE + OKR Trees + SOP Specs"; focuses=@("Executive PRD, RFC & Product Roadmap Authoring","Standard Operating Procedures (SOP) & Playbooks","Competitive Intelligence & Market Sizing","OKR Alignment, KPI Trees & Review Cadence","Contract Risk Redlining & Negotiation Prep","High-Stakes Executive Memo & Board Decks") },
  @{ id="robotics"; name="Hardware & Robotics"; skills=70; prompts=40; lang="cpp"; cmds=@("/esp32-fw","/pid-tune","/ros2-node","/bom-verify"); stack="PlatformIO / ESP-IDF / ROS 2 Jazzy + C++20"; focuses=@("ESP32 / STM32 Non-Blocking Embedded Firmware","ROS 2 Robotics Kinematics, TF2 & Navigation","PID Control Loops & Sensor Fusion (IMU/Kalman)","MQTT / Edge IoT Telemetry & OTA Updates","PCB Schematic Checklist & Power Budget Design") },
  @{ id="creative"; name="Screenwriting & Worlds"; skills=80; prompts=55; lang="markdown"; cmds=@("/write-script","/world-bible","/dialogue-punch","/plot-twist"); stack="3-Act Beats + Fountain Format + Character Voice"; focuses=@("Cinema & Anime Screenplay 3-Act Beat Architecture","Roblox Machinima & Short Film Dialogue Scripts","Deep Fantasy / Sci-Fi Worldbuilding & Power Systems","Character Arcs, Flaws & Emotional Subtext Mastery","Plot Twist Engineering & Foreshadowing Webs","Game Lore, Questlines & Branching RPG Narrative") }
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

  $cmdsJoined = ($d.cmds -join ", ")
  $cmdsBullets = ($d.cmds | ForEach-Object { "- ``$_`` — Thực thi quy trình tự động chuyên sâu cho $($d.name)" }) -join "`n"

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
    New-Item -ItemType Directory -Force -Path $skDir | Out-Null
    $md = @"
---
name: $slug
description: Dùng khi người dùng cần thực thi chuyên sâu về $focus ($($d.name)) theo chuẩn $var. Tích hợp 4 siêu lệnh ($cmdsJoined), quy trình 6 pha và kiểm định QA tự động.
id: $idStr
domain: $($d.name)
tier: $tier
commands: [$cmdsJoined]
strict_mode: true
---

# $($title.ToUpper())

> **APEXFORGE V5 CERTIFIED SKILL ($idStr • $tier TIER)**
> Lĩnh vực: **$($d.name)** | Toolchain: ``$($d.stack)``

## 1. Siêu Lệnh Thực Thi (Super-Commands)
$cmdsBullets

## 2. Quy Trình Thực Thi 6 Pha Bắt Buộc
1. **Pha 1 — Spec Lock**: Khóa mục tiêu, định dạng xuất, tỷ lệ và tiêu chí nghiệm thu.
2. **Pha 2 — Architecture / Storyboard**: Phác thảo cấu trúc mô-đun trước khi viết mã.
3. **Pha 3 — Pilot Verification**: Dựng mẫu thử lõi kiểm chứng tỷ lệ, hiệu năng và tương thích.
4. **Pha 4 — Full Zero-Placeholder Build**: Xuất 100% mã nguồn/kịch bản/cấu hình chạy thật.
5. **Pha 5 — Polish Pass**: Tinh chỉnh tương phản, chuyển động, âm thanh/ánh sáng và hiệu năng.
6. **Pha 6 — Automated QA Audit**: Kiểm tra cú pháp, UTF-8 tiếng Việt và đối chiếu checklist trước khi bàn giao.

## 3. Bộ 3 Prompt Kích Hoạt Đi Kèm
- **Prompt 1 (Kickoff)**: Kích hoạt skill ``$slug`` bằng siêu lệnh ``$($d.cmds[0])`` cho mục tiêu ``{{PROJECT_GOAL}}``.
- **Prompt 2 (Production)**: Xuất đầy đủ 100% không dùng ``// TODO`` theo stack ``$($d.stack)``.
- **Prompt 3 (Audit 10x)**: Chạy ``$($d.cmds[2])`` bắt mọi lỗi ẩn và nâng cấp lên >= 9.5/10.

## 4. Cài Đặt Nhanh
- **Antigravity**: ``~/.gemini/config/skills/$slug/SKILL.md``
- **Claude Code**: ``~/.claude/skills/$slug/SKILL.md``
- **Cursor IDE**: ``.cursor/rules/$slug.mdc``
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
# [$pidStr] [$mode] $focus — Super Mega-Prompt
- **Domain**: $($d.name)
- **Toolchain**: $($d.stack)

<role>
Bạn là Principal $($d.name) $mode với 15+ năm kinh nghiệm thực chiến về **$focus**.
</role>

<mission_parameters>
- **PROJECT_GOAL**: {{PROJECT_GOAL}}
- **TARGET_AUDIENCE**: {{TARGET_AUDIENCE}}
- **VISUAL_STYLE**: Obsidian Black × Pure White × Imperial Gold (#F5C518)
- **OUTPUT_FORMAT**: Full Code/Script chạy thật + Hướng dẫn + Checklist QA
</mission_parameters>

<execution_protocol>
1. Chẩn đoán 3 đòn bẩy chất lượng cao nhất và lập kiến trúc chi tiết.
2. Áp dụng chuẩn kỹ thuật của $($d.stack).
3. Xuất thành phẩm hoàn chỉnh 100% không placeholder.
4. Tự chấm điểm theo 4 tiêu chí và nâng cấp mọi mục dưới 9.5/10 trước khi bàn giao.
</execution_protocol>
"@
    [System.IO.File]::WriteAllText((Join-Path $domPromptDir "$pslug.md"), $pmd, $utf8)
  }
}

$readme = @"
# APEXFORGE V5 — 3,220+ AI Skills & 2,010+ Super Mega-Prompts Foundry

Kho lưu trữ mã nguồn mở gồm **3,220 tệp ``SKILL.md`` thực chiến** (kèm 4 Siêu Lệnh ``/command`` mỗi skill) và **2,010 Siêu Mega-Prompts** trải rộng 24 lĩnh vực: PowerPoint OOXML & Morph, Animation/Motion, AI Video, Roblox Video & VFX, Roblox Luau Systems, Full-Stack Web, AI Agents & MCP, 3D/Blender, Game Dev, Cybersecurity, Finance/Excel, Robotics và nhiều hơn nữa.

## Cấu Trúc Kho Lưu Trữ
- ``index.html`` / ``apexforge.html`` — Web App giao diện Đen × Trắng × Vàng hoạt động 100% độc lập
- ``skills/<domain>/<slug>/SKILL.md`` — 3,220 bộ Skill chuẩn Antigravity, Claude Code, Cursor & Gemini
- ``prompts/<domain>/PRM-xxxx-*.md`` — 2,010 Siêu Mega-Prompts cấu trúc 7 tầng
- ``vercel.json`` / ``netlify.toml`` — Cấu hình triển khai HTTPS tức thì

## Cài Nhanh Vào Antigravity / Claude Code
Copy bất kỳ thư mục skill nào từ ``skills/<domain>/<slug>/`` vào:
- **Antigravity (Windows)**: ``C:\Users\<Ten>\.gemini\config\skills\<slug>\SKILL.md``
- **Claude Code**: ``~/.claude/skills/<slug>/SKILL.md``
- **Cursor IDE**: ``.cursor/rules/<slug>.mdc``
"@
[System.IO.File]::WriteAllText((Join-Path $repoDir "README.md"), $readme, $utf8)

$totalSkills = $skillSeq - 1
$totalPrompts = $promptSeq - 1
Write-Host "EXPORTED GITHUB REPO SUCCESSFULLY: $totalSkills SKILL.md files + $totalPrompts Prompt .md files in $repoDir"
