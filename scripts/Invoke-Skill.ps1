<#
.SYNOPSIS
PowerShell runner for standalone skill repository fin-startup-fundraising-dataroom.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/fin-startup-fundraising-dataroom'
)

$ErrorActionPreference = 'Stop'
$SkillId = '237'
$SkillSlug = 'fin-startup-fundraising-dataroom'
$RepoUrl = 'https://github.com/vbc-official/fin-startup-fundraising-dataroom.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin vòng gọi vốn'; Detail = 'Giai đoạn (Pre-Seed/Seed/Series A), số tiền dự kiến gọi, hình thức (SAFE, Convertible Note hay Equity), mục đích sử dụng vốn.' },
    @{ Field = 'Số liệu kinh doanh & Traction'; Detail = 'Doanh thu/GMV/MRR 12-24 tháng qua, tốc độ tăng trưởng MoM, Unit Economics, số khách hàng hoạt động.' },
    @{ Field = 'Mô hình tài chính dự phóng'; Detail = 'Kế hoạch 3-5 năm, burn rate hàng tháng, runway hiện tại và các cột mốc (Milestones) đạt được sau vòng gọi vốn.' },
    @{ Field = 'Hồ sơ pháp lý & Sở hữu'; Detail = 'Giấy ĐKKD, Điều lệ, Cap Table hiện tại, hợp đồng lao động key team, đăng ký nhãn hiệu/bản quyền phần mềm.' }
)
$Checklist = @(
    'Bộ slide tài chính Pitch Deck (Traction, Unit Economics, Financial Plan, Use of Funds).',
    'Cấu trúc Data Room 7 thư mục hoàn chỉnh kèm Index file hướng dẫn tra cứu.',
    'Bảng đối chiếu làm sạch dữ liệu tài chính - thuế - pháp lý trước thẩm định (Pre-DD Audit).',
    'Tài liệu FAQ trả lời các câu hỏi thẩm định tài chính và vận hành của quỹ đầu tư.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị Pitch Deck tài chính và Data Room gọi vốn Startup'
            Category = 'Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
