---
name: agents-multi-agent-swarm-parallel-task-orchestration-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về Multi-Agent Swarm & Parallel Task Orchestration (AI Agents & MCP) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/forge-skill, /build-mcp, /eval-agent, /rag-pipeline), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-3091
domain: AI Agents & MCP
tier: ELITE
version: 8.0.0
commands: [/forge-skill, /build-mcp, /eval-agent, /rag-pipeline]
strict_mode: true
---

# MULTI-AGENT SWARM & PARALLEL TASK ORCHESTRATION — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-3091 | ELITE TIER | 100% OPEN)**
> Lĩnh vực: **AI Agents & MCP** | Stack thực thi: `Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/forge-skill [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **AI Agents & MCP**.
- `/build-mcp [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG`.
- `/eval-agent [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/rag-pipeline [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Tệp SKILL.md / MCP Server hoàn chỉnh có Frontmatter trigger chuẩn, Input/Output JSON Schema chặt, lệnh thực thi xác định, cơ chế timeout/retry và kịch bản Eval kiểm chứng.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Đầu ra Markdown cấu trúc rõ ràng, phân tách rạch ròi giữa Khế ước Đầu ra, Mã nguồn thực thi và Bảng kiểm QA; không thừa lời xã giao.
- **Thông số kỹ thuật chuẩn**: `YAML Frontmatter chuẩn | JSON Schema strict | Tool timeout <=30s | Max retry=3 exponential backoff | Eval pass rate >=95%.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (python)
```python
from pydantic import BaseModel, Field

class SkillExecutionInput(BaseModel):
    goal: str = Field(..., min_length=5, description="Mục tiêu cụ thể cần AI thực thi")
    strict_qa: bool = Field(default=True, description="Bắt buộc chạy cổng kiểm định 5 điểm")
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Description chung chung khiến AI không nhận diện được lúc nào cần kích hoạt Skill. 2) Không validate tham số tool gây crash hoặc prompt injection. 3) Không kiểm tra edge-case khi API trả rỗng.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/forge-skill`)
> Kích hoạt skill `agents-multi-agent-swarm-parallel-task-orchestration-rapid-studio-workflow-mk2`. Chạy lệnh `/forge-skill` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Python FastMCP / TypeScript MCP SDK + google-genai + Vector RAG` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/build-mcp`)
> Chạy `/build-mcp` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (YAML Frontmatter chuẩn | JSON Schema strict | Tool timeout <=30s | Max retry=3 exponential backoff | Eval pass rate >=95%.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/eval-agent`)
> Chạy `/eval-agent` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\agents-multi-agent-swarm-parallel-task-orchestration-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/agents-multi-agent-swarm-parallel-task-orchestration-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/agents-multi-agent-swarm-parallel-task-orchestration-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.