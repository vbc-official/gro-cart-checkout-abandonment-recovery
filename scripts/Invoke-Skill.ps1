<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-cart-checkout-abandonment-recovery.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-cart-checkout-abandonment-recovery'
)

$ErrorActionPreference = 'Stop'
$SkillId = '338'
$SkillSlug = 'gro-cart-checkout-abandonment-recovery'
$RepoUrl = 'https://github.com/vbc-official/gro-cart-checkout-abandonment-recovery.git'

$RequiredInputs = @(
    @{ Field = 'Funnel Abandonment Rates'; Detail = 'View-to-Cart, Cart-to-Checkout, and Checkout-to-Purchase rates by device (mobile vs. desktop).' },
    @{ Field = 'ESP & SMS Stack'; Detail = 'Email/SMS platform (e.g., Klaviyo, Braze, Customer.io) and consent/opt-in rules.' },
    @{ Field = 'Margin & Discount Policy'; Detail = 'Gross margin floor, free-shipping threshold, and whether first-time vs. repeat buyers qualify for incentives.' },
    @{ Field = 'Checkout Technical Telemetry'; Detail = 'Page load speed, payment gateway error logs, and express-wallet adoption rate.' }
)
$Checklist = @(
    'Segmented flow architecture diagram (Checkout vs. Cart vs. Browse + First-Time vs. Repeat).',
    '3-touch email and SMS copy templates with dynamic cart-restore links.',
    'Suppression, quiet-hours, and discount anti-gaming ruleset.',
    'Incremental holdout test plan for Touch 3 incentives.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Multi-Channel Cart and Checkout Abandonment Recovery Flows'
            Category = 'Growth, Paid Ads & CRO'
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
