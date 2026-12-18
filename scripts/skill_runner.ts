import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
