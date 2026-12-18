#!/usr/bin/env python3
"""Python runner and input validator for ceo-ma-sellside-readiness."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
