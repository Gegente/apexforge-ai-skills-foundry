---
name: video-ai-lip-sync-voiceover-multi-speaker-mastering-rapid-studio-workflow-mk2
description: Kích hoạt khi người dùng cần thiết kế, lập trình hoặc sản xuất thành phẩm chuyên sâu về AI Lip-Sync, Voiceover & Multi-Speaker Mastering (AI Video & Cinema) theo chuẩn Rapid Studio Workflow. Tích hợp 4 siêu lệnh (/shot-bible, /write-shots, /ffmpeg-master, /karaoke-ass), khế ước đầu ra, thông số thẩm mỹ studio, neo mã nguồn chạy thật và cổng tự kiểm định 5 điểm chống lỗi.
id: SKL-1479
domain: AI Video & Cinema
tier: MASTER
version: 8.0.0
commands: [/shot-bible, /write-shots, /ffmpeg-master, /karaoke-ass]
strict_mode: true
---

# AI LIP-SYNC, VOICEOVER & MULTI-SPEAKER MASTERING — RAPID STUDIO WORKFLOW MK.2

> **APEXFORGE V8 STUDIO CERTIFIED SKILL (SKL-1479 | MASTER TIER | 100% OPEN)**
> Lĩnh vực: **AI Video & Cinema** | Stack thực thi: `Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles`

## 1. Siêu Lệnh Thực Thi (Executable Super-Commands)
- `/shot-bible [mục_tiêu]` — Khóa hợp đồng sản phẩm, lập kiến trúc lõi và dựng mẫu thử kiểm chứng cho **AI Video & Cinema**.
- `/write-shots [mục_tiêu]` — Sinh 100% thành phẩm chạy thật (Zero-Placeholder, không TODO) theo chuẩn `Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles`.
- `/ffmpeg-master [sản_phẩm]` — Chạy Cổng Tự Kiểm Định 5 Điểm (Cú pháp, Thẩm mỹ, Bẫy lỗi, Dữ liệu biên, Tiếng Việt) và vá tự động.
- `/karaoke-ass [sản_phẩm]` — Đóng gói, tối ưu hiệu năng/tương phản và bàn giao kèm hướng dẫn vận hành 1 bước.

## 2. Khế Ước Thành Phẩm (Deliverable Contract)
Shot-Bible 6 tầng bất biến (Nhân vật + Trang phục + Ánh sáng Kelvin + Ống kính mm) sẵn sàng dán thẳng vào Veo 3 / Gemini Omni / Kling, kèm lệnh FFmpeg hậu kỳ ghép cảnh, chỉnh màu và chuẩn âm lượng -14 LUFS.

## 3. Tiêu Chuẩn Thẩm Mỹ & Hằng Số Vàng (Visual Mastery & Golden Constants)
- **Thẩm mỹ bắt buộc**: Khóa 100% continuity giữa các shot (cùng nhiệt độ màu 3200K/5600K, tỷ lệ khung 16:9 24fps hoặc 9:16 30fps, độ sâu tiền cảnh-trung cảnh-hậu cảnh, tối đa 1 động tác vật lý rõ ràng mỗi clip 5-8 giây).
- **Thông số kỹ thuật chuẩn**: `Master H.264 High CRF 16 yuv420p | 24fps Cinema / 30fps Shorts | Audio AAC 192k 48kHz loudnorm I=-14 TP=-1.5 LRA=11 | Xfade 0.30-0.45s.`

## 4. Neo Mã Nguồn / Cấu Hình Chạy Thật (bash)
```bash
ffmpeg -y -i shot_01.mp4 -i shot_02.mp4 -i bgm.wav \
  -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,setsar=1[v0];\
[1:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,setsar=1[v1];\
[v0][v1]xfade=transition=fade:duration=0.35:offset=4.65[vout];\
[2:a]loudnorm=I=-14:TP=-1.5:LRA=11[aout]" \
  -map "[vout]" -map "[aout]" -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart master_cinema.mp4
```

## 5. Bẫy Lỗi Nghiêm Trọng Phải Chặn Tuyệt Đối (Fatal Bug Traps)
1) Nhồi 3-4 hành động vào 1 shot 5 giây làm AI Video méo tay/biến dạng mặt. 2) Không lặp lại Character Anchor ở shot 2+ khiến nhân vật đổi áo. 3) Xuất FFmpeg thiếu -pix_fmt yuv420p khiến trình phát không xem được.

## 6. Cổng Tự Kiểm Định 5 Điểm Bắt Buộc (Mandatory Self-Audit Gate)
Trước khi bàn giao cho người dùng, AI bắt buộc tự rà soát và sửa triệt để nếu bất kỳ mục nào dưới **9.5/10**:
1. **Chạy thật 0 lỗi**: Kiểm tra cú pháp, biến khai báo, import, đóng ngoặc và lệnh chạy cuối cùng.
2. **Thẩm mỹ đạt chuẩn Studio**: Bố cục cân đối, tương phản cao, khoảng trắng thoáng, không dán box/emoji thừa.
3. **Đầy đủ 100% không cắt xén**: Cấm tuyệt đối `// TODO`, `# ... tự viết tiếp` hay ví dụ nửa vời.
4. **An toàn dữ liệu biên**: Xử lý nil/null, chuỗi rỗng, tràn khung hình và dọn bộ nhớ/listener sạch.
5. **Tiếng Việt chuẩn xác**: Đầy đủ dấu UTF-8, thuật ngữ thống nhất, hướng dẫn chạy rõ ràng từng bước.

## 7. Bộ 3 Mega-Prompt Thực Chiến Đi Kèm
### Prompt 1 — Khởi Tạo & Khóa Kiến Trúc (`/shot-bible`)
> Kích hoạt skill `video-ai-lip-sync-voiceover-multi-speaker-mastering-rapid-studio-workflow-mk2`. Chạy lệnh `/shot-bible` cho dự án `{{PROJECT_GOAL}}` (đối tượng: `{{TARGET_AUDIENCE}}`). Lập Khế ước Thành phẩm, sơ đồ mô-đun, bảng thông số vàng theo stack `Gemini Omni / Veo 3 / Kling / Sora + FFmpeg 7 + Loudnorm -14 LUFS + ASS Subtitles` và dựng bản mẫu lõi kiểm chứng trước khi xuất toàn bộ.

### Prompt 2 — Sản Xuất Đầy Đủ 100% Không Lỗi (`/write-shots`)
> Chạy `/write-shots` theo đúng kiến trúc đã khóa. Xuất 100% mã nguồn / kịch bản / cấu hình chạy thật (không TODO, không cắt bớt), áp dụng đầy đủ chuẩn thẩm mỹ (Master H.264 High CRF 16 yuv420p | 24fps Cinema / 30fps Shorts | Audio AAC 192k 48kHz loudnorm I=-14 TP=-1.5 LRA=11 | Xfade 0.30-0.45s.) và chặn toàn bộ bẫy lỗi đã liệt kê ở Mục 5.

### Prompt 3 — Kiểm Định & Nâng Cấp Lên 9.8/10 (`/ffmpeg-master`)
> Chạy `/ffmpeg-master` rà soát toàn bộ thành phẩm theo 5 cổng kiểm định. Liệt kê rõ mọi lỗi cú pháp, lỗi bố cục hoặc điểm thẩm mỹ chưa đạt, tự động viết lại bản hoàn chỉnh đã vá lỗi và kèm lệnh kiểm chứng cuối cùng.

## 8. Đường Dẫn Cài Đặt Chuẩn
- **Antigravity (Windows)**: `C:\Users\<Ten>\.gemini\config\skills\video-ai-lip-sync-voiceover-multi-speaker-mastering-rapid-studio-workflow-mk2\SKILL.md`
- **Claude Code**: `~/.claude/skills/video-ai-lip-sync-voiceover-multi-speaker-mastering-rapid-studio-workflow-mk2/SKILL.md`
- **Cursor IDE**: `.cursor/rules/video-ai-lip-sync-voiceover-multi-speaker-mastering-rapid-studio-workflow-mk2.mdc`
- **Google Gemini / Gems**: Dán toàn bộ nội dung tệp này vào ô *Instructions* khi tạo Gem mới.