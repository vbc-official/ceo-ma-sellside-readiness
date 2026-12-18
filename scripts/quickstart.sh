#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="488"
SKILL_SLUG="ceo-ma-sellside-readiness"
REPO_URL="https://github.com/vbc-official/ceo-ma-sellside-readiness.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Báo cáo tài chính 3 năm gần nhất" "Báo cáo kết quả kinh doanh, bảng cân đối kế toán, lưu chuyển tiền tệ và quyết toán thuế."
  printf '  - %s: %s\n' "Cơ cấu sở hữu & Pháp lý doanh nghiệp" "Giấy ĐKDN, Điều lệ, sổ cổ đông (Cap Table), biên bản họp ĐHĐCĐ/HĐQT."
  printf '  - %s: %s\n' "Hợp đồng trọng yếu & Tài sản trí tuệ" "Hợp đồng với top khách hàng/nhà cung cấp, hợp đồng thuê mặt bằng, giấy chứng nhận nhãn hiệu/bản quyền."
  printf '  - %s: %s\n' "Kế hoạch tài chính 3-5 năm tới" "Mô hình dự báo doanh thu, EBITDA, nhu cầu vốn đầu tư (CAPEX) và luận điểm tăng trưởng (Equity Story)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo tự rà soát rủi ro pháp lý - thuế - tài chính (Vendor DD Checklist) và lộ trình khắc phục."
  printf '%s\n' "2. [ ] Bảng chuẩn hóa Normalized EBITDA và Mô hình tài chính dự báo 3-5 năm."
  printf '%s\n' "3. [ ] Bộ tài liệu Teaser (ẩn danh) và Information Memorandum (IM) hoàn chỉnh."
  printf '%s\n' "4. [ ] Phòng dữ liệu ảo (VDR) đã phân mục lục chuẩn 6 nhóm hồ sơ sẵn sàng chia sẻ."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
