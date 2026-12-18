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
  "id": "237",
  "slug": "fin-startup-fundraising-dataroom",
  "title": "Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup",
  "description": "Thiết kế các slide tài chính thuyết phục trong Pitch Deck gọi vốn (Pre-Seed đến Series B) và tổ chức cấu trúc Thư mục thẩm định (Due Diligence Data Room) chuẩn mực giúp rút ngắn thời gian chốt deal với quỹ đầu tư.",
  "category": "Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông tin vòng gọi vốn",
      "detail": "Giai đoạn (Pre-Seed/Seed/Series A), số tiền dự kiến gọi, hình thức (SAFE, Convertible Note hay Equity), mục đích sử dụng vốn."
    },
    {
      "field": "Số liệu kinh doanh & Traction",
      "detail": "Doanh thu/GMV/MRR 12-24 tháng qua, tốc độ tăng trưởng MoM, Unit Economics, số khách hàng hoạt động."
    },
    {
      "field": "Mô hình tài chính dự phóng",
      "detail": "Kế hoạch 3-5 năm, burn rate hàng tháng, runway hiện tại và các cột mốc (Milestones) đạt được sau vòng gọi vốn."
    },
    {
      "field": "Hồ sơ pháp lý & Sở hữu",
      "detail": "Giấy ĐKKD, Điều lệ, Cap Table hiện tại, hợp đồng lao động key team, đăng ký nhãn hiệu/bản quyền phần mềm."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xây dựng câu chuyện tài chính (Financial Narrative) cho Pitch Deck",
      "actions": [
        "Tóm tắt 3-4 slide tài chính cốt lõi: Traction & Unit Economics (quá khứ chứng minh mô hình), Financial Projections 3-5 năm (tầm nhìn), và The Ask & Use of Funds (số tiền gọi, chia tỷ lệ dùng vốn và Runway 18-24 tháng).",
        "Đảm bảo mọi con số trên Pitch Deck khớp tuyệt đối với File Financial Model chi tiết."
      ]
    },
    {
      "stepTitle": "Thiết lập cấu trúc cây thư mục Data Room chuẩn 7 nhóm",
      "actions": [
        "Tạo cây thư mục đánh số rõ ràng: 01_Corporate_Legal, 02_CapTable_Shareholders, 03_Financials_Tax, 04_Commercial_Traction, 05_Product_Tech_IP, 06_Team_HR, 07_Pitch_Strategy.",
        "Áp dụng quy ước đặt tên file thống nhất (YYYY-MM-DD_TenTaiLieu_v1.pdf) để nhà đầu tư dễ tra cứu."
      ]
    },
    {
      "stepTitle": "Làm sạch hồ sơ tài chính, thuế và công nợ trước DD",
      "actions": [
        "Rà soát sự khớp nối giữa BCTC nội bộ, BCTC nộp thuế và sao kê ngân hàng; chuẩn bị sẵn bảng giải trình nếu có chênh lệch.",
        "Kiểm tra tình trạng nghĩa vụ thuế, bảo hiểm xã hội và các hợp đồng vay mượn cổ đông để xử lý dứt điểm trước khi vào DD."
      ]
    },
    {
      "stepTitle": "Rà soát pháp lý, Cap Table và quyền sở hữu trí tuệ (IP)",
      "actions": [
        "Đảm bảo toàn bộ mã nguồn, tên miền, nhãn hiệu đứng tên công ty (không đứng tên cá nhân founder) và có thỏa thuận chuyển giao IP.",
        "Kiểm tra hợp đồng lao động, cam kết bảo mật (NDA) và điều khoản không cạnh tranh (NCA) của nhân sự chủ chốt."
      ]
    },
    {
      "stepTitle": "Phân quyền truy cập Data Room và chuẩn bị Q&A thẩm định",
      "actions": [
        "Chia quyền truy cập 2 cấp: Light Data Room (xem trước khi ký Term Sheet) và Full Data Room (mở sau khi ký Term Sheet/NDA).",
        "Lập sẵn file Q&A trả lời 20 câu hỏi hóc búa thường gặp của VC về Burn Rate, Churn, đối thủ và rủi ro pháp lý."
      ]
    }
  ],
  "rules": [
    "Monthly Gross Burn = Tổng chi tiền mặt hàng tháng; Net Burn = Tổng chi tiền mặt - Tổng thu tiền mặt hàng tháng.",
    "Runway (tháng) = Tiền mặt khả dụng hiện tại / Monthly Net Burn.",
    "Use of Funds chuẩn nên gắn với các mốc tăng trưởng cụ thể (Milestones) đủ đưa công ty tới ngưỡng gọi vòng tiếp theo trong 18-24 tháng."
  ],
  "pitfalls": [
    "Đưa số liệu dự phóng 'gậy khúc côn cầu' (tăng trưởng 10x mỗi năm) mà không giải thích được động lực doanh thu và chi phí thu hút khách hàng tương ứng.",
    "Mở toàn bộ hợp đồng khách hàng chi tiết, bảng lương từng cá nhân và mã nguồn cho nhà đầu tư mới gặp lần đầu (rò rỉ dữ liệu nhạy cảm).",
    "Phát hiện lỗi pháp lý nghiêm trọng vào phút chót khi DD (như thương hiệu chưa đăng ký, cổ đông cũ tranh chấp, nợ thuế chưa quyết toán) làm đổ vỡ Term Sheet."
  ],
  "checklist": [
    "Bộ slide tài chính Pitch Deck (Traction, Unit Economics, Financial Plan, Use of Funds).",
    "Cấu trúc Data Room 7 thư mục hoàn chỉnh kèm Index file hướng dẫn tra cứu.",
    "Bảng đối chiếu làm sạch dữ liệu tài chính - thuế - pháp lý trước thẩm định (Pre-DD Audit).",
    "Tài liệu FAQ trả lời các câu hỏi thẩm định tài chính và vận hành của quỹ đầu tư."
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

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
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
