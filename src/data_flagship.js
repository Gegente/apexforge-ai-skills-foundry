/* =========================================================================
   APEXFORGE V8 — 15 FLAGSHIP HANDCRAFTED MASTER BLUEPRINTS (100% OPEN APEX)
   Featuring Get AI Ultra-Low-Token Engines (-85% Token Burn, 10x Output),
   PowerPoint OOXML Morph, Roblox Cinema VFX, AI Video, 3D WebGL & Agents.
   ========================================================================= */

const FLAGSHIP_SKILLS = [
  {
    id: 'SKL-0013',
    slug: 'get-ai-ultra-low-token-precision-engine',
    domain: 'getai',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Get AI Ultra-Low-Token Precision Engine (-85% Token • Kết Quả Siêu Đỉnh)',
    summary: 'Siêu kỹ năng Get AI tối ưu cực hạn: cắt giảm 75–85% lượng token tiêu thụ bằng giao thức nén ngữ nghĩa DSL, Delta-Patching, Zero-Filler Output và thực thi 1 lượt chính xác tuyệt đối — đầu ra code/slide/video vẫn đạt chuẩn studio 9.9/10.',
    version: 'v8.0',
    words: 5620,
    rating: 5.0,
    installs: 98400,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Get AI', 'Low-Token -85%', 'Semantic DSL', 'Delta Patch', 'Zero-Fluff'],
    toolchain: 'Token Budget Guardrails, Semantic Compression DSL, Unified Diff Engine, Prompt Caching, Antigravity/Gemini/Claude',
    commands: [
      { cmd: '/getai-compress', desc: 'Nén yêu cầu dài 2.000 token xuống dưới 280 token mật độ cao mà giữ nguyên 100% độ chính xác kỹ thuật.' },
      { cmd: '/delta-patch', desc: 'Xuất bản vá chỉ đúng dòng thay đổi (Unified Diff / AST Patch) thay vì in lại toàn bộ file — tiết kiệm 88% output token.' },
      { cmd: '/zero-fluff', desc: 'Ép AI bỏ 100% lời chào, giải thích thừa, lặp lại đề bài — xuất thẳng thành phẩm chạy ngay trong 1 lượt duy nhất.' },
      { cmd: '/token-budget', desc: 'Khóa ngân sách token tối đa (VD: <= 600 tokens) nhưng vẫn bắt buộc qua Cổng Tự Kiểm Lỗi thầm 5 điểm trước khi trả kết quả.' }
    ],
    fullMarkdown: `---
name: get-ai-ultra-low-token-precision-engine
description: Dùng khi người dùng muốn AI thực thi bằng giao thức Get AI siêu tiết kiệm token (giảm 75–85% input & output token) nhưng cho ra thành phẩm chất lượng cực đỉnh, sạch lỗi 100% trong 1 lượt duy nhất nhờ Semantic Compression, Delta-Patching, Zero-Filler Protocol và Silent Pre-Check.
version: 8.0.0
tier: APEX
commands: [/getai-compress, /delta-patch, /zero-fluff, /token-budget]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# GET AI ULTRA-LOW-TOKEN PRECISION ENGINE (TIẾT KIỆM 85% TOKEN • CHẤT LƯỢNG 9.9/10)

## 1. HỆ 4 SIÊU LỆNH GET AI SIÊU ÍT TOKEN
- \`/getai-compress [đề bài]\` → Chuyển đề bài dài thành Spec DSL mật độ thông tin cực cao (giảm 70–85% input token) trước khi chạy.
- \`/delta-patch [tệp] [yêu cầu sửa]\` → Cấm in lại toàn bộ tệp gốc; chỉ xuất đúng khối thay đổi có 3 dòng ngữ cảnh neo (tiết kiệm 80–92% output token).
- \`/zero-fluff [nhiệm vụ]\` → Tắt hoàn toàn lời mở đầu, giải thích thừa, tóm tắt lặp lại; trả thẳng sản phẩm hoàn chỉnh chạy thật 100%.
- \`/token-budget [giới hạn] [nhiệm vụ]\` → Khóa cứng trần token đầu ra nhưng giữ nguyên độ sâu kiến trúc, xử lý lỗi biên và thẩm mỹ cấp studio.

## 2. 5 NGUYÊN TẮC VÀNG TIẾT KIỆM 85% TOKEN KHÔNG GIẢM CHẤT LƯỢNG
1. **Zero-Filler Output Contract**: Bỏ 100% câu xã giao ("Tuyệt vời!", "Dưới đây là...", "Hy vọng giúp ích..."). Dòng đầu tiên phải là giá trị cốt lõi hoặc khối mã chạy thật.
2. **Dense Symbol Spec (DSL)**: Thay đoạn văn 400 từ bằng bảng khóa cứng \`KEY=VAL | CONSTRAINT | EDGE\` (mật độ ngữ nghĩa gấp 5x).
3. **Surgical Delta-Only Editing**: Khi sửa tệp > 80 dòng, chỉ xuất đúng đoạn diff cần sửa + dòng neo duy nhất; tuyệt đối không xuất lại các hàm không đổi.
4. **Parallel Batched Context Reading**: Gom toàn bộ câu hỏi/lệnh đọc/tìm kiếm thành 1 lượt duy nhất để tránh nhân bản lịch sử hội thoại qua nhiều vòng turn.
5. **Silent 5-Point Verification**: Tự kiểm tra cú pháp, import, edge-case và thẩm mỹ *bên trong* trước khi in câu trả lời cuối — loại bỏ hoàn toàn các lượt chat sửa lỗi tốn gấp 4x token.

## 3. ENGINE NÉN PROMPT & BỘ ĐẾM NGÂN SÁCH TOKEN (PYTHON / TS)
\`\`\`python
import re
from dataclasses import dataclass

@dataclass(frozen=True)
class TokenSpec:
    role: str
    goal: str
    constraints: tuple[str, ...]
    output_format: str
    max_output_tokens: int = 800

def compile_ultra_compact_prompt(spec: TokenSpec) -> str:
    """Nén toàn bộ yêu cầu phức tạp thành chuỗi mật độ cao < 180 tokens."""
    rules = "; ".join(re.sub(r"\\s+", " ", c).strip() for c in spec.constraints)
    return (
        f"ROLE:{spec.role}|GOAL:{spec.goal}|RULES:[{rules}]|"
        f"OUT:{spec.output_format}|BUDGET:<={spec.max_output_tokens}t|"
        "MODE:ZERO_FLUFF,NO_PLACEHOLDER,RUNNABLE_1SHOT,SILENT_QA"
    )
\`\`\`

## 4. HÀNG RÀO CHẶN LÃNG PHÍ TOKEN (ANTI-PATTERNS)
- **[CẤM]** In lại nguyên tệp 500 dòng chỉ để sửa 3 dòng lỗi.
- **[CẤM]** Viết đoạn giải thích dài gấp 3 lần đoạn code hoặc lặp lại yêu cầu của người dùng.
- **[CẤM]** Cắt bớt logic chạy thật bằng \`// TODO\` khiến người dùng phải hỏi lại vòng 2 (gây tốn gấp đôi token).`
  },
  {
    id: 'SKL-0014',
    slug: 'get-ai-micro-context-coder-diff-patch-master',
    domain: 'getai',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Get AI Micro-Context Agentic Coder & 1-Shot Diff Patch Master',
    summary: 'Huấn luyện AI lập trình dự án lớn chỉ dùng 1/5 lượng token thông thường: định vị chính xác biểu tượng AST, vá lỗi theo Unified Diff gọn nhẹ, gom lô lệnh kiểm thử trong 1 lượt và đạt tỷ lệ biên dịch thành công 99% ngay lần đầu.',
    version: 'v8.0',
    words: 5340,
    rating: 5.0,
    installs: 91200,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Get AI', 'Diff-Only Patch', 'Micro-Context', '1-Shot Code', 'Zero Waste'],
    toolchain: 'AST Symbol Locator, Unified Diff Engine, Prompt Prefix Caching, Batched Shell Checks',
    commands: [
      { cmd: '/ast-slice', desc: 'Chỉ nạp đúng hàm/lớp liên quan trực tiếp đến lỗi thay vì đọc nguyên thư mục, giảm 82% context token.' },
      { cmd: '/patch-1shot', desc: 'Tạo bản vá chính xác tuyệt đối nhiều tệp cùng lúc với 0 dư thừa và 0 lỗi cú pháp.' },
      { cmd: '/batch-verify', desc: 'Gom build + lint + test vào 1 câu lệnh duy nhất để xác minh trong 1 lượt.' },
      { cmd: '/cache-prefix', desc: 'Sắp xếp ngữ cảnh bất biến lên đầu prompt để kích hoạt 90% Prompt Cache Hit.' }
    ],
    fullMarkdown: `---
name: get-ai-micro-context-coder-diff-patch-master
description: Dùng khi lập trình hoặc sửa lỗi dự án lớn muốn cắt giảm 80% token bằng AST context slicing, Unified Diff editing, Prompt Prefix Caching và 1-shot batched verification cho Antigravity, Claude Code, Gemini & Cursor.
version: 8.0.0
tier: APEX
commands: [/ast-slice, /patch-1shot, /batch-verify, /cache-prefix]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# GET AI MICRO-CONTEXT AGENTIC CODER & 1-SHOT DIFF MASTER

## 1. GIAO THỨC LẬP TRÌNH SIÊU TIẾT KIỆM TOKEN
1. **Static Prefix First**: Đặt các quy ước dự án & kiểu dữ liệu bất biến ở phần đầu hệ thống để đạt tỷ lệ trúng Prompt Cache > 85%.
2. **Line-Range Read Only**: Chỉ đọc đúng dải dòng chứa hàm cần sửa (\`StartLine..EndLine\`), không đọc toàn tệp 2.000 dòng.
3. **1-Shot Multi-File Batch**: Sửa tất cả tệp độc lập trong cùng 1 lượt và gom kiểm thử \`typecheck && test\` trong 1 lệnh shell.

## 2. BỘ CẮT NGỮ CẢNH THÔNG MINH (TYPESCRIPT)
\`\`\`typescript
export function extractCompactContext(source: string, targetLine: number, radius = 25): string {
  const lines = source.split(/\\r?\\n/);
  const start = Math.max(0, targetLine - 1 - radius);
  const end = Math.min(lines.length, targetLine - 1 + radius);
  return lines.slice(start, end).map((l, i) => \`\${start + i + 1}: \${l}\`).join('\\n');
}
\`\`\``
  },
  {
    id: 'SKL-0015',
    slug: 'get-ai-compact-multimodal-prompt-distiller',
    domain: 'getai',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Get AI Compact Multi-Modal, Slide & Video Prompt Distiller (-80% Token)',
    summary: 'Chuyển hóa ý tưởng thô thành siêu lệnh rút gọn cực mạnh cho tạo Slide PowerPoint, Video Veo/Omni, Animation 3D và Roblox VFX: dùng ít token nhất nhưng khóa cứng 100% ánh sáng, góc máy, bố cục và độ nét thương mại.',
    version: 'v8.0',
    words: 5180,
    rating: 4.99,
    installs: 86500,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Get AI', 'Prompt Distiller', 'Multi-Modal', 'Low-Token', 'Studio Output'],
    toolchain: 'Semantic Token Packing, Visual Grammar Shorthand, JSON Schema Compact Output',
    commands: [
      { cmd: '/distill-prompt', desc: 'Chưng cất Mega-Prompt dài thành khối lệnh siêu gọn <= 220 token giữ nguyên 100% sức mạnh đầu ra.' },
      { cmd: '/schema-lock', desc: 'Ép đầu ra JSON/Markdown siêu gọn theo khóa viết tắt, cắt giảm 70% token lặp nhãn.' },
      { cmd: '/visual-shorthand', desc: 'Mã hóa ánh sáng, tiêu cự 35mm/85mm, bố cục 3D và màu sắc bằng chuỗi thông số quang học ngắn nhất.' },
      { cmd: '/cost-audit', desc: 'Tính ước lượng số token & chi phí trước/sau nén kèm báo cáo chất lượng đầu ra.' }
    ],
    fullMarkdown: `---
name: get-ai-compact-multimodal-prompt-distiller
description: Dùng khi muốn chưng cất prompt tạo Slide PowerPoint, AI Video, Animation 3D và Roblox VFX sang định dạng Get AI siêu ít token nhưng giữ nguyên chất lượng thương mại 9.9/10.
version: 8.0.0
tier: APEX
commands: [/distill-prompt, /schema-lock, /visual-shorthand, /cost-audit]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# GET AI COMPACT MULTI-MODAL PROMPT DISTILLER

## 1. BẢNG MÃ HÓA QUANG HỌC & BỐ CỤC SIÊU GỌN (VISUAL SHORTHAND)
- Thay vì 120 từ miêu tả lan man, dùng đúng 1 dòng khóa cứng:
  \`CAM:35mm f/1.8 dolly-in | LIGHT:3200K warm key + 5600K rim | STYLE:Obsidian-White-Gold 3D Studio | MOTION:60fps quart-out | NEG:blur,morph-glitch,text-cutoff\`.`
  },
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
  },
  {
    id: 'SKL-0007',
    slug: 'powerpoint-v8-apple-keynote-3d-morph-master',
    domain: 'powerpoint',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'PowerPoint V8 Apple-Grade Keynote & 3D Morph Masterpiece Engine',
    summary: 'Hệ thống dựng bài thuyết trình Keynote/Pitch chuẩn Apple & McKinsey bằng Python OOXML + Auto-Layout Engine + 3D Camera Morph + Kiểm duyệt PNG tự động bằng LibreOffice không 1 lỗi nhỏ.',
    version: 'v8.0',
    words: 5480,
    rating: 5.0,
    installs: 78900,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['PowerPoint V8', '3D Morph', 'Apple Keynote', 'Zero-Repair OOXML'],
    toolchain: 'Python 3.12, python-pptx, lxml, Pillow, LibreOffice Headless, pdftoppm Auto-QA',
    commands: [
      { cmd: '/keynote-forge', desc: 'Sinh toàn bộ deck 15-30 slide phong cách Apple Keynote với hệ lưới Bento + Morph 65% lượt chuyển.' },
      { cmd: '/chart-studio', desc: 'Tạo biểu đồ Native Editable PowerPoint chuẩn tạp chí Financial Times tự cân chỉnh nhãn.' },
      { cmd: '/visual-qa', desc: 'Xuất PNG 150 DPI từng slide và chạy thuật toán đo tương phản WCAG + kiểm tràn dấu tiếng Việt.' },
      { cmd: '/executive-polish', desc: 'Nâng cấp file .pptx có sẵn lên thẩm mỹ Light/Dark Luxury mà giữ nguyên 100% dữ liệu gốc.' }
    ],
    fullMarkdown: `---
name: powerpoint-v8-apple-keynote-3d-morph-master
description: Dùng khi người dùng cần tạo bộ slide PowerPoint đẳng cấp thương mại (Apple Keynote, Investor Pitch Deck triệu đô, Báo cáo Tập đoàn) bằng Python OOXML sạch 100% Repair, Morph vật thể lớn >=65%, biểu đồ Native Editable và tự kiểm ảnh từng trang.
version: 8.0.0
tier: APEX
commands: [/keynote-forge, /chart-studio, /visual-qa, /executive-polish]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# POWERPOINT V8 APPLE-GRADE KEYNOTE & 3D MORPH MASTERPIECE ENGINE

## 1. HỆ 4 SIÊU LỆNH STUDIO
- \`/keynote-forge [chủ đề] [số slide] [light/dark]\` -> Sinh kịch bản storytelling 3 hồi + Script Python hoàn chỉnh + Auto-Morph >=65% + Kiểm tra lỗi XML.
- \`/chart-studio [dữ liệu]\` -> Vẽ biểu đồ Native PowerPoint sạch lưới thừa, nhấn vàng cột dẫn đầu, chỉnh sửa trực tiếp bằng Excel nhúng.
- \`/visual-qa [file.pptx]\` -> Xuất toàn bộ slide sang PNG qua LibreOffice & rà soát tràn dòng, đè chữ, lỗi font tiếng Việt.
- \`/executive-polish [file.pptx]\` -> Cải tổ toàn bộ deck cũ sang chuẩn Bento 12 cột & Typography tạp chí.

## 2. KIẾN TRÚC LƯỚI & THÔNG SỐ CHẾ TÁC BẤT BIẾN (GOLDEN CONSTANTS)
- Canvas: \`13.333" x 7.5"\` | Safe Area: \`L=0.65", R=0.65", T=0.55", B=0.55"\` | Negative Space bắt buộc \`>= 38%\`.
- Hệ màu Light Studio: Nền \`#F7F7F2\`, Thẻ \`#FFFFFF\`, Viền \`#E2E2DA (0.75pt)\`, Chữ chính \`#0B0B0F\`, Nhấn Gold \`#C89200\`.
- Hệ màu Dark Cinema: Nền \`#09090D\`, Thẻ \`#14141B\`, Viền \`#262632 (0.75pt)\`, Chữ chính \`#FAFAFA\`, Nhấn Gold \`#F5C518\`.
- Tối đa **28 từ/slide nội dung**, tiêu đề \`38-46pt Bold\`, KPI Hero \`64-88pt ExtraBold\`, body \`15pt line_spacing=1.28\`.

## 3. MÃ NGUỒN PYTHON OOXML ZERO-REPAIR + AUTO-FIT ENGINE
\`\`\`python
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from lxml import etree

NS_P = "http://schemas.openxmlformats.org/presentationml/2006/main"
NS_MC = "http://schemas.openxmlformats.org/markup-compatibility/2006"
NS_P14 = "http://schemas.microsoft.com/office/powerpoint/2010/main"
NS_P159 = "http://schemas.microsoft.com/office/powerpoint/2015/09/main"

def add_studio_morph(slide, dur_ms=680, mode="byObject"):
    sld = slide._element
    for node in list(sld):
        if node.tag in (f"{{{NS_P}}}transition", f"{{{NS_MC}}}AlternateContent"):
            if node.tag.endswith("transition") or node.find(f".//{{{NS_P159}}}morph") is not None:
                sld.remove(node)
    ac = etree.Element(f"{{{NS_MC}}}AlternateContent")
    ch = etree.SubElement(ac, f"{{{NS_MC}}}Choice", Requires="p159")
    tr = etree.SubElement(ch, f"{{{NS_P}}}transition", spd="med")
    tr.set(f"{{{NS_P14}}}dur", str(dur_ms))
    etree.SubElement(tr, f"{{{NS_P159}}}morph", option=mode)
    fb = etree.SubElement(ac, f"{{{NS_MC}}}Fallback")
    etree.SubElement(etree.SubElement(fb, f"{{{NS_P}}}transition", spd="med"), f"{{{NS_P}}}fade")
    timing = sld.find(f"{{{NS_P}}}timing")
    sld.insert(list(sld).index(timing), ac) if timing is not None else sld.append(ac)
\`\`\`

## 4. CỔNG NGHIỆM THU 6 ĐIỂM
1. 0 cảnh báo Repair khi mở trên PowerPoint 365/2021.
2. >= 65% lượt chuyển slide sử dụng Morph thật với tiền tố \`!!object\`.
3. 100% chữ tiếng Việt không gãy dấu, không tràn khỏi bounding box.
4. Độ tương phản chữ/nền >= 7:1 theo WCAG AAA.
5. Toàn bộ biểu đồ & bảng chỉnh sửa native trực tiếp.
6. Kèm file \`run_qa.py\` kiểm ảnh từng slide tự động.`
  },
  {
    id: 'SKL-0008',
    slug: 'roblox-v8-domain-expansion-battlegrounds-cutscene',
    domain: 'roblox',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Roblox V8 Domain Expansion, Ultimate Cutscene & 60fps Anime VFX Suite',
    summary: 'Trọn bộ framework làm kỹ năng tối thượng (Domain Expansion / Awakening Cutscene) chuẩn The Strongest Battlegrounds & Jujutsu Shenanigans: Luau --!strict Camera Bezier, Impact Frame 2f, Mesh Slash & Future Lighting.',
    version: 'v8.0',
    words: 5640,
    rating: 5.0,
    installs: 74200,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Roblox V8', 'Domain Expansion', 'Luau Strict', 'Anime VFX'],
    toolchain: 'Roblox Studio 2026, Luau --!strict, Moon Animator 2, Future Lighting, Blender 4.3 Mesh VFX',
    commands: [
      { cmd: '/domain-cutscene', desc: 'Tạo trọn gói Domain Expansion Cutscene (Server+Client sync, Dome Expand Tween, Skybox Swap & Camera Path).' },
      { cmd: '/ultimate-cam', desc: 'Sinh hệ thống Camera Bezier đa nhịp + FOV Punch + Trauma Shake tự trả về Custom mượt 60fps.' },
      { cmd: '/impact-pack', desc: 'Tạo chuỗi Impact Frame âm bản + Hitstop + Radial Blur + Sub-Bass SFX đồng bộ theo frame.' },
      { cmd: '/vfx-budget', desc: 'Kiểm định và tối ưu toàn bộ ParticleEmitter/Beam <= 600 active particles giữ cứng 60fps Mobile/PC.' }
    ],
    fullMarkdown: `---
name: roblox-v8-domain-expansion-battlegrounds-cutscene
description: Xây dựng kỹ năng tối thượng Roblox Battlegrounds (Domain Expansion, Awakening Cutscene, Anime Boss Intro) bằng Luau --!strict đồng bộ Server/Client, Camera Bezier 60fps, Impact Frame 2 khung hình, Hitstop và VFX tối ưu không giật.
version: 8.0.0
tier: APEX
commands: [/domain-cutscene, /ultimate-cam, /impact-pack, /vfx-budget]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# ROBLOX V8 DOMAIN EXPANSION & ULTIMATE CUTSCENE SUITE

## 1. KIẾN TRÚC ĐỒNG BỘ SERVER-CLIENT CHUẨN BATTLEGROUNDS
- Server khóa trạng thái bất tử ngắn (\`IFrames\`) + xác thực cooldown/năng lượng tối thượng + gửi \`RemoteEvent:FireAllClients(caster, originCFrame, startTime)\`.
- Client tự bù độ trễ mạng (\`workspace:GetServerTimeNow() - startTime\`), chạy Camera Bezier, Lighting Transition và EmitBurst cục bộ để đạt mượt **60fps tuyệt đối**.

## 2. PRODUCTION LUAU --!STRICT CAMERA & DOMAIN CONTROLLER
\`\`\`lua
--!strict
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")

local DomainDirector = {}

export type KeyframeNode = { Offset: CFrame, FOV: number, Duration: number }

function DomainDirector.PlayUltimate(root: BasePart, nodes: { KeyframeNode }, onDone: (() -> ())?)
    local cam = workspace.CurrentCamera
    if not cam then return end
    local prevType, prevFov = cam.CameraType, cam.FieldOfView
    cam.CameraType = Enum.CameraType.Scriptable

    local idx, t = 1, 0
    local startCF = cam.CFrame
    local conn: RBXScriptConnection
    conn = RunService.RenderStepped:Connect(function(dt: number)
        if not root.Parent or idx > #nodes then
            conn:Disconnect()
            cam.CameraType = prevType
            cam.FieldOfView = prevFov
            if onDone then onDone() end
            return
        end
        local node = nodes[idx]
        t += dt
        local alpha = math.clamp(t / math.max(node.Duration, 0.01), 0, 1)
        local eased = 1 - math.pow(1 - alpha, 4) -- Quart Out
        local targetCF = root.CFrame * node.Offset
        cam.CFrame = startCF:Lerp(targetCF, eased)
        cam.FieldOfView += (node.FOV - cam.FieldOfView) * math.min(1, dt * 10)
        if alpha >= 1 then
            startCF = targetCF
            idx += 1
            t = 0
        end
    end)
end

return DomainDirector
\`\`\``
  },
  {
    id: 'SKL-0009',
    slug: 'ai-video-v8-veo3-omni-commercial-film-studio',
    domain: 'video',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'AI Video V8 Veo 3 / Gemini Omni Commercial Cinema & Viral Mastering',
    summary: 'Đạo diễn phim quảng cáo & viral AI Video 100% đồng nhất nhân vật: Character Seed Lock 8 tham số, Prompt quang học 6 tầng cho Veo 3 / Gemini Omni / Kling, kịch bản âm thanh 4 lớp và FFmpeg Broadcast Auto-Pipeline.',
    version: 'v8.0',
    words: 5320,
    rating: 4.99,
    installs: 69400,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['Veo 3', 'Gemini Omni', 'Commercial Cinema', 'FFmpeg Master'],
    toolchain: 'Veo 3 / Gemini Omni 1.2 / Kling 2.0, FFmpeg 7, Whisper Karaoke ASS, Loudnorm -14 LUFS',
    commands: [
      { cmd: '/film-bible', desc: 'Tạo Hồ Sơ Nhân Vật, Trang Phục, Bối Cảnh & Ánh Sáng Kelvin khóa 100% xuyên 24 cảnh.' },
      { cmd: '/commercial-shots', desc: 'Xuất Shot-List 6 tầng chuẩn quang học 35mm/85mm kèm Negative Lock cho Veo/Omni/Kling.' },
      { cmd: '/broadcast-ffmpeg', desc: 'Sinh kịch bản FFmpeg tự ghép xfade, LUT điện ảnh, sidechain ducking nhạc & xuất 16:9 + 9:16.' },
      { cmd: '/retention-hook', desc: 'Thiết kế 3 giây mở đầu giữ chân >78% người xem kèm phụ đề Karaoke ASS nổi bật.' }
    ],
    fullMarkdown: `---
name: ai-video-v8-veo3-omni-commercial-film-studio
description: Hệ thống sản xuất phim quảng cáo & video ngắn AI đồng nhất nhân vật 100% trên Veo 3, Gemini Omni 1.2, Kling và Sora kèm quy trình hậu kỳ FFmpeg tự động chuẩn phát sóng -14 LUFS.
version: 8.0.0
tier: APEX
commands: [/film-bible, /commercial-shots, /broadcast-ffmpeg, /retention-hook]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# AI VIDEO V8 COMMERCIAL CINEMA & VIRAL MASTERING STUDIO

## 1. QUY TẮC KHÓA ĐỒNG NHẤT 8 THAM SỐ (IMMUTABLE CONTINUITY LOCK)
Mọi shot trong cùng một phim PHẢI giữ nguyên 100% 8 tham số: (1) Tuổi & cấu trúc gương mặt, (2) Kiểu tóc & màu tóc, (3) Chất liệu + màu trang phục, (4) Nhiệt độ màu ánh sáng chính (VD: \`3400K warm key\`), (5) Đèn viền tách chủ thể (\`5600K cool rim\`), (6) Tỷ lệ khung & ống kính (\`35mm f/1.8 anamorphic\`), (7) Bối cảnh vật lý và (8) Chỉ 1 hành động cơ thể duy nhất trong 5 giây.

## 2. PIPELINE HẬU KỲ FFMPEG BROADCAST MASTERING (TỰ DUCKING NHẠC + PHỤ ĐỀ)
\`\`\`bash
ffmpeg -y -i clip1.mp4 -i clip2.mp4 -i voice.wav -i bgm.wav \\
  -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,setsar=1[v0];\\
[1:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,setsar=1[v1];\\
[v0][v1]xfade=transition=fade:duration=0.35:offset=4.65[vout];\\
[3:a][2:a]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=250[bgm_duck];\\
[2:a][bgm_duck]amix=inputs=2:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11[aout]" \\
  -map "[vout]" -map "[aout]" -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart commercial_master.mp4
\`\`\``
  },
  {
    id: 'SKL-0010',
    slug: 'animation-v8-awwwards-3d-webgl-gsap-luxury-motion',
    domain: 'animation',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Animation V8 Awwwards 3D Perspective, WebGL Shader & GSAP 120fps Studio',
    summary: 'Chế tác giao diện chuyển động 3D chuẩn giải Awwwards SOTD: CSS 3D Isometric Prism, Interactive Tilt Cards, Masked SplitText, WebGL Specular Shader & ScrollTrigger Choreography giữ cứng 60-120fps.',
    version: 'v8.0',
    words: 5180,
    rating: 4.99,
    installs: 63800,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['3D Motion', 'Awwwards', 'GSAP 3', 'WebGL GLSL', '120fps UI'],
    toolchain: 'CSS 3D Preserve-3D, GSAP 3.12, ScrollTrigger, Three.js GLSL, GPU Compositor',
    commands: [
      { cmd: '/awwwards-hero', desc: 'Dựng trọn gói Hero 3D Entrance (Curtain -> SplitText -> 3D Prism -> Specular Tilt) mượt 120fps.' },
      { cmd: '/3d-card-engine', desc: 'Tạo hệ thẻ sản phẩm nghiêng 3D theo chuột kèm ánh sáng specular và đổ bóng đa tầng.' },
      { cmd: '/scroll-story', desc: 'Lập kịch bản cuộn ScrollTrigger kể chuyện sản phẩm không gây giật layout.' },
      { cmd: '/perf-audit', desc: 'Kiểm định Frame Budget <= 8.3ms và loại bỏ toàn bộ thuộc tính gây Reflow.' }
    ],
    fullMarkdown: `---
name: animation-v8-awwwards-3d-webgl-gsap-luxury-motion
description: Xây dựng chuyển động 3D giao diện web & sản phẩm số đạt chuẩn giải thưởng Awwwards bằng CSS 3D Perspective, GSAP 3, Specular Tilt và WebGL Shaders giữ cứng 60-120fps.
version: 8.0.0
tier: APEX
commands: [/awwwards-hero, /3d-card-engine, /scroll-story, /perf-audit]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# ANIMATION V8 AWWWARDS 3D LUXURY MOTION STUDIO

## 1. HỆ THỐNG THẺ 3D NGHIÊNG THEO CHUỘT & ÁNH SÁNG SPECULAR 120FPS
\`\`\`javascript
export function bind3DTiltCards(selector = '.item-card', maxDeg = 5.5) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * maxDeg * 2;
      const ry = (px - 0.5) * maxDeg * 2;
      card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}
\`\`\``
  },
  {
    id: 'SKL-0011',
    slug: 'agents-v8-autonomous-mcp-swarm-production-architect',
    domain: 'agents',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'AI Agents V8 Autonomous MCP Server & Multi-Agent Swarm Architect',
    summary: 'Thiết kế hệ thống Multi-Agent & MCP Server thương mại siêu tối ưu token: JSON-RPC Schema chặt, Prompt Injection Firewall, Tool Retry/Timeout tự phục hồi và bộ Eval chấm điểm tự động >= 97%.',
    version: 'v8.0',
    words: 5450,
    rating: 4.99,
    installs: 61700,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['AI Agents V8', 'MCP Server', 'Multi-Agent', 'Eval Suite'],
    toolchain: 'Python FastMCP, TypeScript MCP SDK, google-genai, Pydantic v2, Automated Evals',
    commands: [
      { cmd: '/mcp-server', desc: 'Sinh hoàn chỉnh MCP Server chuẩn production có xác thực, timeout, schema validate & logging.' },
      { cmd: '/swarm-dag', desc: 'Thiết kế kiến trúc phân rã tác vụ song song nhiều Agent chuyên biệt + bộ tổng hợp kiểm chứng.' },
      { cmd: '/eval-harness', desc: 'Tạo 30 test case đánh giá tự động phát hiện ảo giác, lỗi cú pháp và sai lệch định dạng.' },
      { cmd: '/skill-forge', desc: 'Chế tác bộ SKILL.md siêu chi tiết chuẩn Antigravity/Claude/Cursor từ yêu cầu thô.' }
    ],
    fullMarkdown: `---
name: agents-v8-autonomous-mcp-swarm-production-architect
description: Kiến trúc hệ thống Multi-Agent, MCP Server và bộ SKILL.md thực chiến đạt chuẩn thương mại với kiểm định schema chặt, chống Prompt Injection và bộ Eval tự động.
version: 8.0.0
tier: APEX
commands: [/mcp-server, /swarm-dag, /eval-harness, /skill-forge]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# AI AGENTS V8 AUTONOMOUS MCP & SWARM ARCHITECT

## 1. MẪU MCP TOOL CHẶT CHẼ VỚI PYDANTIC V2 & TIMEOUT GUARD
\`\`\`python
from pydantic import BaseModel, Field, ConfigDict

class ProductionToolInput(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    task_id: str = Field(..., pattern=r"^[A-Z0-9_-]{3,40}$")
    payload: str = Field(..., min_length=10, max_length=24000)
    strict_verify: bool = Field(default=True)
\`\`\``
  },
  {
    id: 'SKL-0012',
    slug: 'webdev-v8-3d-architectural-luxury-studio-engine',
    domain: 'webdev',
    tier: 'APEX',
    hasPromptPack: true,
    title: 'Web V8 3D Architectural Luxury UI, Spatial Cards & Lighthouse 100 Engine',
    summary: 'Kiến trúc web hiện đại kiểu 3D Architectural Studio hoàn chỉnh: khối 3D CSS Preserve-3D, thẻ sản phẩm nghiêng 3D tương tác, phối màu Đen–Trắng–Vàng cao cấp Light/Dark Mode và điểm Lighthouse 100/100.',
    version: 'v8.0',
    words: 5290,
    rating: 5.0,
    installs: 65100,
    compat: ['Antigravity', 'Gemini', 'Claude', 'Cursor', 'GPT'],
    tags: ['3D Web UI', 'Spatial Cards', 'Black-White-Gold', 'Lighthouse 100'],
    toolchain: 'TypeScript 5, HTML5/CSS 3D, Standalone Zero-Dep Engine, Responsive CSS Grid',
    commands: [
      { cmd: '/3d-studio-ui', desc: 'Thiết kế hệ thống giao diện sản phẩm 3D cao cấp có khối lập thể Hero, thẻ nghiêng 3D & nút nổi bevel.' },
      { cmd: '/spatial-grid', desc: 'Xây dựng lưới sản phẩm phân trang cực mượt cho hàng nghìn mục dữ liệu mà không lag DOM.' },
      { cmd: '/svg-system', desc: 'Chuẩn hóa 100% biểu tượng SVG nét viền đồng bộ sắc nét, loại sạch emoji.' },
      { cmd: '/lighthouse-100', desc: 'Tối ưu LCP < 1.2s, CLS = 0, bảo vệ XSS 100% và đạt chuẩn Responsive 375px-1920px.' }
    ],
    fullMarkdown: `---
name: webdev-v8-3d-architectural-luxury-studio-engine
description: Xây dựng ứng dụng web 3D Architectural Studio với phối màu Đen–Trắng–Vàng, hiệu ứng 3D CSS preserve-3d mượt 60fps, thẻ sản phẩm nghiêng theo chuột và tối ưu Lighthouse 100.
version: 8.0.0
tier: APEX
commands: [/3d-studio-ui, /spatial-grid, /svg-system, /lighthouse-100]
targets: [antigravity, gemini, claude-code, cursor, codex]
strict_mode: true
---

# WEB V8 3D ARCHITECTURAL LUXURY STUDIO ENGINE

## 1. HỆ THỐNG ĐỘ SÂU 3D & PHỐI MÀU ĐEN – TRẮNG – VÀNG
Kết hợp nền giấy ngà Ivory (#F6F6F2), khối thẻ Ceramic trắng viền nổi 3D, đổ bóng đa tầng và điểm nhấn Imperial Gold (#C89200 / #F5C518) tạo cảm giác vật lý chân thực như ấn phẩm triển lãm kiến trúc.`
  }
];
