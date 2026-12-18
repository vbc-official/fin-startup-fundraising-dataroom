# Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup

> **Nhóm chuyên môn:** Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn | **Kho độc lập:** `vbc-official/fin-startup-fundraising-dataroom` | **Giấy phép:** MIT

Thiết kế các slide tài chính thuyết phục trong Pitch Deck gọi vốn (Pre-Seed đến Series B) và tổ chức cấu trúc Thư mục thẩm định (Due Diligence Data Room) chuẩn mực giúp rút ngắn thời gian chốt deal với quỹ đầu tư.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Startup chuẩn bị tiếp cận nhà đầu tư thiên thần hoặc quỹ đầu tư mạo hiểm (VC) cho vòng gọi vốn mới.
- Đã nhận được sự quan tâm ban đầu từ nhà đầu tư và bước vào giai đoạn Thẩm định chi tiết (Due Diligence - DD).
- Cần chuẩn hóa toàn bộ hồ sơ pháp lý, tài chính, hợp đồng, IP và chỉ số tăng trưởng để tăng độ tin cậy và định giá.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `fin-startup-fundraising-dataroom` để thực hiện: Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Thông lệ gọi vốn mạo hiểm quốc tế và Đông Nam Á (Sequoia / Y Combinator Pitch Deck & VC Due Diligence Checklist).
- Luật Doanh nghiệp 2020, Luật Đầu tư 2020 (quy định về nhà đầu tư nước ngoài, góp vốn mua cổ phần) và Luật Sở hữu trí tuệ.
- Nguyên tắc bảo mật thông tin (NDA) và phân quyền truy cập dữ liệu theo từng vòng thẩm định (Stage-gated Data Room).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin vòng gọi vốn** | Giai đoạn (Pre-Seed/Seed/Series A), số tiền dự kiến gọi, hình thức (SAFE, Convertible Note hay Equity), mục đích sử dụng vốn. |
| **Số liệu kinh doanh & Traction** | Doanh thu/GMV/MRR 12-24 tháng qua, tốc độ tăng trưởng MoM, Unit Economics, số khách hàng hoạt động. |
| **Mô hình tài chính dự phóng** | Kế hoạch 3-5 năm, burn rate hàng tháng, runway hiện tại và các cột mốc (Milestones) đạt được sau vòng gọi vốn. |
| **Hồ sơ pháp lý & Sở hữu** | Giấy ĐKKD, Điều lệ, Cap Table hiện tại, hợp đồng lao động key team, đăng ký nhãn hiệu/bản quyền phần mềm. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin vòng gọi vốn": "<Giai đoạn (Pre-Seed/Seed/Series A), số tiền dự k>",
  "Số liệu kinh doanh & Traction": "<Doanh thu/GMV/MRR 12-24 tháng qua, tốc độ tăng t>",
  "Mô hình tài chính dự phóng": "<Kế hoạch 3-5 năm, burn rate hàng tháng, runway h>",
  "Hồ sơ pháp lý & Sở hữu": "<Giấy ĐKKD, Điều lệ, Cap Table hiện tại, hợp đồng>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xây dựng câu chuyện tài chính (Financial Narrative) cho Pitch Deck
  - Tóm tắt 3-4 slide tài chính cốt lõi: Traction & Unit Economics (quá khứ chứng minh mô hình), Financial Projections 3-5 năm (tầm nhìn), và The Ask & Use of Funds (số tiền gọi, chia tỷ lệ dùng vốn và Runway 18-24 tháng).
  - Đảm bảo mọi con số trên Pitch Deck khớp tuyệt đối với File Financial Model chi tiết.

### Bước 2: Thiết lập cấu trúc cây thư mục Data Room chuẩn 7 nhóm
  - Tạo cây thư mục đánh số rõ ràng: 01_Corporate_Legal, 02_CapTable_Shareholders, 03_Financials_Tax, 04_Commercial_Traction, 05_Product_Tech_IP, 06_Team_HR, 07_Pitch_Strategy.
  - Áp dụng quy ước đặt tên file thống nhất (YYYY-MM-DD_TenTaiLieu_v1.pdf) để nhà đầu tư dễ tra cứu.

### Bước 3: Làm sạch hồ sơ tài chính, thuế và công nợ trước DD
  - Rà soát sự khớp nối giữa BCTC nội bộ, BCTC nộp thuế và sao kê ngân hàng; chuẩn bị sẵn bảng giải trình nếu có chênh lệch.
  - Kiểm tra tình trạng nghĩa vụ thuế, bảo hiểm xã hội và các hợp đồng vay mượn cổ đông để xử lý dứt điểm trước khi vào DD.

### Bước 4: Rà soát pháp lý, Cap Table và quyền sở hữu trí tuệ (IP)
  - Đảm bảo toàn bộ mã nguồn, tên miền, nhãn hiệu đứng tên công ty (không đứng tên cá nhân founder) và có thỏa thuận chuyển giao IP.
  - Kiểm tra hợp đồng lao động, cam kết bảo mật (NDA) và điều khoản không cạnh tranh (NCA) của nhân sự chủ chốt.

### Bước 5: Phân quyền truy cập Data Room và chuẩn bị Q&A thẩm định
  - Chia quyền truy cập 2 cấp: Light Data Room (xem trước khi ký Term Sheet) và Full Data Room (mở sau khi ký Term Sheet/NDA).
  - Lập sẵn file Q&A trả lời 20 câu hỏi hóc búa thường gặp của VC về Burn Rate, Churn, đối thủ và rủi ro pháp lý.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Monthly Gross Burn = Tổng chi tiền mặt hàng tháng; Net Burn = Tổng chi tiền mặt - Tổng thu tiền mặt hàng tháng.
- Runway (tháng) = Tiền mặt khả dụng hiện tại / Monthly Net Burn.
- Use of Funds chuẩn nên gắn với các mốc tăng trưởng cụ thể (Milestones) đủ đưa công ty tới ngưỡng gọi vòng tiếp theo trong 18-24 tháng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Đưa số liệu dự phóng 'gậy khúc côn cầu' (tăng trưởng 10x mỗi năm) mà không giải thích được động lực doanh thu và chi phí thu hút khách hàng tương ứng.
- [!] Mở toàn bộ hợp đồng khách hàng chi tiết, bảng lương từng cá nhân và mã nguồn cho nhà đầu tư mới gặp lần đầu (rò rỉ dữ liệu nhạy cảm).
- [!] Phát hiện lỗi pháp lý nghiêm trọng vào phút chót khi DD (như thương hiệu chưa đăng ký, cổ đông cũ tranh chấp, nợ thuế chưa quyết toán) làm đổ vỡ Term Sheet.

### Checklist đầu ra bắt buộc
- [ ] Bộ slide tài chính Pitch Deck (Traction, Unit Economics, Financial Plan, Use of Funds).
- [ ] Cấu trúc Data Room 7 thư mục hoàn chỉnh kèm Index file hướng dẫn tra cứu.
- [ ] Bảng đối chiếu làm sạch dữ liệu tài chính - thuế - pháp lý trước thẩm định (Pre-DD Audit).
- [ ] Tài liệu FAQ trả lời các câu hỏi thẩm định tài chính và vận hành của quỹ đầu tư.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/fin-startup-fundraising-dataroom.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\fin-startup-fundraising-dataroom` (Windows) hoặc `~/.gemini/config/plugins/fin-startup-fundraising-dataroom` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/fin-startup-fundraising-dataroom/` vào `.agents/skills/fin-startup-fundraising-dataroom` hoặc `.claude/skills/fin-startup-fundraising-dataroom`.

### Cấu trúc tệp trong Repository
```text
fin-startup-fundraising-dataroom/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/fin-startup-fundraising-dataroom/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
