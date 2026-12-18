#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="237"
SKILL_SLUG="fin-startup-fundraising-dataroom"
REPO_URL="https://github.com/vbc-official/fin-startup-fundraising-dataroom.git"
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
  printf '  - %s: %s\n' "Thông tin vòng gọi vốn" "Giai đoạn (Pre-Seed/Seed/Series A), số tiền dự kiến gọi, hình thức (SAFE, Convertible Note hay Equity), mục đích sử dụng vốn."
  printf '  - %s: %s\n' "Số liệu kinh doanh & Traction" "Doanh thu/GMV/MRR 12-24 tháng qua, tốc độ tăng trưởng MoM, Unit Economics, số khách hàng hoạt động."
  printf '  - %s: %s\n' "Mô hình tài chính dự phóng" "Kế hoạch 3-5 năm, burn rate hàng tháng, runway hiện tại và các cột mốc (Milestones) đạt được sau vòng gọi vốn."
  printf '  - %s: %s\n' "Hồ sơ pháp lý & Sở hữu" "Giấy ĐKKD, Điều lệ, Cap Table hiện tại, hợp đồng lao động key team, đăng ký nhãn hiệu/bản quyền phần mềm."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bộ slide tài chính Pitch Deck (Traction, Unit Economics, Financial Plan, Use of Funds)."
  printf '%s\n' "2. [ ] Cấu trúc Data Room 7 thư mục hoàn chỉnh kèm Index file hướng dẫn tra cứu."
  printf '%s\n' "3. [ ] Bảng đối chiếu làm sạch dữ liệu tài chính - thuế - pháp lý trước thẩm định (Pre-DD Audit)."
  printf '%s\n' "4. [ ] Tài liệu FAQ trả lời các câu hỏi thẩm định tài chính và vận hành của quỹ đầu tư."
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
