<#
.SYNOPSIS
PowerShell runner for standalone skill repository ceo-ma-sellside-readiness.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ceo-ma-sellside-readiness'
)

$ErrorActionPreference = 'Stop'
$SkillId = '488'
$SkillSlug = 'ceo-ma-sellside-readiness'
$RepoUrl = 'https://github.com/vbc-official/ceo-ma-sellside-readiness.git'

$RequiredInputs = @(
    @{ Field = 'Báo cáo tài chính 3 năm gần nhất'; Detail = 'Báo cáo kết quả kinh doanh, bảng cân đối kế toán, lưu chuyển tiền tệ và quyết toán thuế.' },
    @{ Field = 'Cơ cấu sở hữu & Pháp lý doanh nghiệp'; Detail = 'Giấy ĐKDN, Điều lệ, sổ cổ đông (Cap Table), biên bản họp ĐHĐCĐ/HĐQT.' },
    @{ Field = 'Hợp đồng trọng yếu & Tài sản trí tuệ'; Detail = 'Hợp đồng với top khách hàng/nhà cung cấp, hợp đồng thuê mặt bằng, giấy chứng nhận nhãn hiệu/bản quyền.' },
    @{ Field = 'Kế hoạch tài chính 3-5 năm tới'; Detail = 'Mô hình dự báo doanh thu, EBITDA, nhu cầu vốn đầu tư (CAPEX) và luận điểm tăng trưởng (Equity Story).' }
)
$Checklist = @(
    'Báo cáo tự rà soát rủi ro pháp lý - thuế - tài chính (Vendor DD Checklist) và lộ trình khắc phục.',
    'Bảng chuẩn hóa Normalized EBITDA và Mô hình tài chính dự báo 3-5 năm.',
    'Bộ tài liệu Teaser (ẩn danh) và Information Memorandum (IM) hoàn chỉnh.',
    'Phòng dữ liệu ảo (VDR) đã phân mục lục chuẩn 6 nhóm hồ sơ sẵn sàng chia sẻ.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị doanh nghiệp sẵn sàng gọi vốn chiến lược hoặc bán cổ phần (Sell-side)'
            Category = 'Chiến lược CEO, Quản trị & Khởi nghiệp'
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
