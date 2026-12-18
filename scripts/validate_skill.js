#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "488",
  "slug": "ceo-ma-sellside-readiness",
  "title": "Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)",
  "description": "Hướng dẫn CEO chuẩn hóa hồ sơ pháp lý, tài chính, vận hành và xây dựng Phòng dữ liệu ảo (Virtual Data Room - VDR) trước 6-12 tháng để tối đa hóa định giá và vượt qua thẩm định (Due Diligence) khi gọi vốn hoặc bán cổ phần.",
  "category": "Chiến lược CEO, Quản trị & Khởi nghiệp",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Báo cáo tài chính 3 năm gần nhất",
      "detail": "Báo cáo kết quả kinh doanh, bảng cân đối kế toán, lưu chuyển tiền tệ và quyết toán thuế."
    },
    {
      "field": "Cơ cấu sở hữu & Pháp lý doanh nghiệp",
      "detail": "Giấy ĐKDN, Điều lệ, sổ cổ đông (Cap Table), biên bản họp ĐHĐCĐ/HĐQT."
    },
    {
      "field": "Hợp đồng trọng yếu & Tài sản trí tuệ",
      "detail": "Hợp đồng với top khách hàng/nhà cung cấp, hợp đồng thuê mặt bằng, giấy chứng nhận nhãn hiệu/bản quyền."
    },
    {
      "field": "Kế hoạch tài chính 3-5 năm tới",
      "detail": "Mô hình dự báo doanh thu, EBITDA, nhu cầu vốn đầu tư (CAPEX) và luận điểm tăng trưởng (Equity Story)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Thực hiện Tự thẩm định (Vendor Due Diligence) và Dọn dẹp rủi ro",
      "actions": [
        "Rà soát toàn bộ 'xác chết trong tủ' về thuế (hóa đơn, giao dịch liên kết, chi phí không hợp lệ), BHXH, tranh chấp lao động và pháp lý đất đai/PCCC/giấy phép con.",
        "Lập kế hoạch khắc phục triệt để các sai sót trước khi mở cửa cho nhà đầu tư vào kiểm tra."
      ]
    },
    {
      "stepTitle": "Chuẩn hóa Báo cáo tài chính và tính EBITDA điều chỉnh",
      "actions": [
        "Tách bạch hoàn toàn tài chính cá nhân của chủ doanh nghiệp ra khỏi dòng tiền công ty; thực hiện kiểm toán độc lập ít nhất 2-3 năm gần nhất.",
        "Xây dựng bảng EBITDA điều chỉnh (Normalized EBITDA) loại bỏ các chi phí/thu nhập bất thường không lặp lại để phản ánh đúng năng lực sinh lời."
      ]
    },
    {
      "stepTitle": "Xây dựng Câu chuyện tăng trưởng (Equity Story) và Hồ sơ chào bán",
      "actions": [
        "Soạn thảo Teaser (1-2 trang ẩn danh) và Bản ghi nhớ thông tin (Information Memorandum - IM / Pitch Deck) nêu rõ động lực tăng trưởng, lợi thế cạnh tranh và kế hoạch sử dụng vốn.",
        "Xây dựng mô hình tài chính 3-5 năm hợp lý, có căn cứ giả định rõ ràng để bảo vệ định giá."
      ]
    },
    {
      "stepTitle": "Thiết lập Phòng dữ liệu ảo (Virtual Data Room - VDR)",
      "actions": [
        "Sắp xếp toàn bộ tài liệu theo cấu trúc thư mục chuẩn (01. Pháp lý doanh nghiệp, 02. Tài chính & Thuế, 03. Thương mại & Khách hàng, 04. Nhân sự, 05. Tài sản & SHTT, 06. Kiện tụng & Tuân thủ).",
        "Thiết lập phân quyền xem/tải và theo dõi nhật ký truy cập của từng bên quan tâm."
      ]
    },
    {
      "stepTitle": "Chuẩn bị Phiên trình bày ban lãnh đạo (Management Presentation) và Chốt giao dịch",
      "actions": [
        "Diễn tập trả lời các câu hỏi hóc búa (Q&A) về giảm phụ thuộc vào cá nhân CEO, rủi ro tập trung khách hàng và biên lợi nhuận.",
        "Rà soát các điều khoản bảo đảm (Representations & Warranties) và cơ chế giữ lại tiền (Escrow/Earn-out) trong Hợp đồng mua bán cổ phần (SPA)."
      ]
    }
  ],
  "rules": [
    "Giá trị doanh nghiệp (EV) = Normalized EBITDA x Bội số ngành (EV/EBITDA Multiple) hoặc Chiết khấu dòng tiền (DCF); Giá trị vốn chủ sở hữu (Equity Value) = EV - Nợ vay + Tiền mặt.",
    "Quy tắc VDR: Mọi tài liệu đưa lên VDR phải được đặt tên chuẩn hóa, đánh số mục lục và kiểm tra tính nhất quán số liệu chéo giữa BCTC và hợp đồng.",
    "Thời gian chuẩn bị tối ưu: Bắt đầu dọn dẹp sổ sách và pháp lý tối thiểu 6-12 tháng trước ngày mở vòng gọi vốn/bán cổ phần."
  ],
  "pitfalls": [
    "Sử dụng hệ thống 2 sổ sách kế toán khiến nhà đầu tư mất niềm tin hoàn toàn hoặc định giá cực thấp theo sổ thuế.",
    "Không kiểm tra điều khoản thay đổi quyền kiểm soát (Change of Control) trong các hợp đồng khách hàng/thuê mặt bằng lớn.",
    "Ký Thư bày tỏ ý định (LOI/Term Sheet) độc quyền quá sớm với một bên duy nhất mà không tạo thế cạnh tranh giữa nhiều nhà đầu tư."
  ],
  "checklist": [
    "Báo cáo tự rà soát rủi ro pháp lý - thuế - tài chính (Vendor DD Checklist) và lộ trình khắc phục.",
    "Bảng chuẩn hóa Normalized EBITDA và Mô hình tài chính dự báo 3-5 năm.",
    "Bộ tài liệu Teaser (ẩn danh) và Information Memorandum (IM) hoàn chỉnh.",
    "Phòng dữ liệu ảo (VDR) đã phân mục lục chuẩn 6 nhóm hồ sơ sẵn sàng chia sẻ."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
