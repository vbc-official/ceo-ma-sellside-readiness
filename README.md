# Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)

> **Nhóm chuyên môn:** Chiến lược CEO, Quản trị & Khởi nghiệp | **Kho độc lập:** `vbc-official/ceo-ma-sellside-readiness` | **Giấy phép:** MIT

Hướng dẫn CEO chuẩn hóa hồ sơ pháp lý, tài chính, vận hành và xây dựng Phòng dữ liệu ảo (Virtual Data Room - VDR) trước 6-12 tháng để tối đa hóa định giá và vượt qua thẩm định (Due Diligence) khi gọi vốn hoặc bán cổ phần.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp dự kiến gọi vốn chiến lược (Series A/B, Private Equity) hoặc bán một phần/toàn bộ công ty trong 6-18 tháng tới.
- Sổ sách tài chính, hợp đồng lao động, hồ sơ sở hữu trí tuệ hiện tại còn lộn xộn hoặc chưa qua kiểm toán.
- CEO muốn chủ động nâng định giá (Valuation) và tránh bị nhà đầu tư ép giá (Price Chipping) trong giai đoạn thẩm định.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ceo-ma-sellside-readiness` để thực hiện: Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Quy trình M&A Sell-side chuẩn mực (Preparation - Teaser/IM - Management Presentation - Due Diligence - SPA/SHA Negotiation - Closing).
- Luật Doanh nghiệp 2020, Luật Đầu tư 2020 (điều kiện tiếp cận thị trường nếu có nhà đầu tư nước ngoài) và Luật Cạnh tranh 2018 (ngưỡng thông báo tập trung kinh tế).
- Chuẩn mực kế toán Việt Nam (VAS) / IFRS cho việc chuẩn hóa báo cáo tài chính.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Báo cáo tài chính 3 năm gần nhất** | Báo cáo kết quả kinh doanh, bảng cân đối kế toán, lưu chuyển tiền tệ và quyết toán thuế. |
| **Cơ cấu sở hữu & Pháp lý doanh nghiệp** | Giấy ĐKDN, Điều lệ, sổ cổ đông (Cap Table), biên bản họp ĐHĐCĐ/HĐQT. |
| **Hợp đồng trọng yếu & Tài sản trí tuệ** | Hợp đồng với top khách hàng/nhà cung cấp, hợp đồng thuê mặt bằng, giấy chứng nhận nhãn hiệu/bản quyền. |
| **Kế hoạch tài chính 3-5 năm tới** | Mô hình dự báo doanh thu, EBITDA, nhu cầu vốn đầu tư (CAPEX) và luận điểm tăng trưởng (Equity Story). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Báo cáo tài chính 3 năm gần nhất": "<Báo cáo kết quả kinh doanh, bảng cân đối kế toán>",
  "Cơ cấu sở hữu & Pháp lý doanh nghiệp": "<Giấy ĐKDN, Điều lệ, sổ cổ đông (Cap Table), biên>",
  "Hợp đồng trọng yếu & Tài sản trí tuệ": "<Hợp đồng với top khách hàng/nhà cung cấp, hợp đồ>",
  "Kế hoạch tài chính 3-5 năm tới": "<Mô hình dự báo doanh thu, EBITDA, nhu cầu vốn đầ>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Thực hiện Tự thẩm định (Vendor Due Diligence) và Dọn dẹp rủi ro
  - Rà soát toàn bộ 'xác chết trong tủ' về thuế (hóa đơn, giao dịch liên kết, chi phí không hợp lệ), BHXH, tranh chấp lao động và pháp lý đất đai/PCCC/giấy phép con.
  - Lập kế hoạch khắc phục triệt để các sai sót trước khi mở cửa cho nhà đầu tư vào kiểm tra.

### Bước 2: Chuẩn hóa Báo cáo tài chính và tính EBITDA điều chỉnh
  - Tách bạch hoàn toàn tài chính cá nhân của chủ doanh nghiệp ra khỏi dòng tiền công ty; thực hiện kiểm toán độc lập ít nhất 2-3 năm gần nhất.
  - Xây dựng bảng EBITDA điều chỉnh (Normalized EBITDA) loại bỏ các chi phí/thu nhập bất thường không lặp lại để phản ánh đúng năng lực sinh lời.

### Bước 3: Xây dựng Câu chuyện tăng trưởng (Equity Story) và Hồ sơ chào bán
  - Soạn thảo Teaser (1-2 trang ẩn danh) và Bản ghi nhớ thông tin (Information Memorandum - IM / Pitch Deck) nêu rõ động lực tăng trưởng, lợi thế cạnh tranh và kế hoạch sử dụng vốn.
  - Xây dựng mô hình tài chính 3-5 năm hợp lý, có căn cứ giả định rõ ràng để bảo vệ định giá.

### Bước 4: Thiết lập Phòng dữ liệu ảo (Virtual Data Room - VDR)
  - Sắp xếp toàn bộ tài liệu theo cấu trúc thư mục chuẩn (01. Pháp lý doanh nghiệp, 02. Tài chính & Thuế, 03. Thương mại & Khách hàng, 04. Nhân sự, 05. Tài sản & SHTT, 06. Kiện tụng & Tuân thủ).
  - Thiết lập phân quyền xem/tải và theo dõi nhật ký truy cập của từng bên quan tâm.

### Bước 5: Chuẩn bị Phiên trình bày ban lãnh đạo (Management Presentation) và Chốt giao dịch
  - Diễn tập trả lời các câu hỏi hóc búa (Q&A) về giảm phụ thuộc vào cá nhân CEO, rủi ro tập trung khách hàng và biên lợi nhuận.
  - Rà soát các điều khoản bảo đảm (Representations & Warranties) và cơ chế giữ lại tiền (Escrow/Earn-out) trong Hợp đồng mua bán cổ phần (SPA).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Giá trị doanh nghiệp (EV) = Normalized EBITDA x Bội số ngành (EV/EBITDA Multiple) hoặc Chiết khấu dòng tiền (DCF); Giá trị vốn chủ sở hữu (Equity Value) = EV - Nợ vay + Tiền mặt.
- Quy tắc VDR: Mọi tài liệu đưa lên VDR phải được đặt tên chuẩn hóa, đánh số mục lục và kiểm tra tính nhất quán số liệu chéo giữa BCTC và hợp đồng.
- Thời gian chuẩn bị tối ưu: Bắt đầu dọn dẹp sổ sách và pháp lý tối thiểu 6-12 tháng trước ngày mở vòng gọi vốn/bán cổ phần.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Sử dụng hệ thống 2 sổ sách kế toán khiến nhà đầu tư mất niềm tin hoàn toàn hoặc định giá cực thấp theo sổ thuế.
- [!] Không kiểm tra điều khoản thay đổi quyền kiểm soát (Change of Control) trong các hợp đồng khách hàng/thuê mặt bằng lớn.
- [!] Ký Thư bày tỏ ý định (LOI/Term Sheet) độc quyền quá sớm với một bên duy nhất mà không tạo thế cạnh tranh giữa nhiều nhà đầu tư.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo tự rà soát rủi ro pháp lý - thuế - tài chính (Vendor DD Checklist) và lộ trình khắc phục.
- [ ] Bảng chuẩn hóa Normalized EBITDA và Mô hình tài chính dự báo 3-5 năm.
- [ ] Bộ tài liệu Teaser (ẩn danh) và Information Memorandum (IM) hoàn chỉnh.
- [ ] Phòng dữ liệu ảo (VDR) đã phân mục lục chuẩn 6 nhóm hồ sơ sẵn sàng chia sẻ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ceo-ma-sellside-readiness.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ceo-ma-sellside-readiness` (Windows) hoặc `~/.gemini/config/plugins/ceo-ma-sellside-readiness` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ceo-ma-sellside-readiness/` vào `.agents/skills/ceo-ma-sellside-readiness` hoặc `.claude/skills/ceo-ma-sellside-readiness`.

### Cấu trúc tệp trong Repository
```text
ceo-ma-sellside-readiness/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ceo-ma-sellside-readiness/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
