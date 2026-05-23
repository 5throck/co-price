# scripts/audit.ps1
# Documentation audit for Pricing-Mgmt-Simulation (Windows/PowerShell).

param()
$failed = $false
Write-Host "--- Documentation Audit ---" -ForegroundColor Cyan

# 1. Absolute Path Check
$mdFiles = Get-ChildItem -Path . -Filter *.md -Recurse |
  Where-Object { $_.FullName -notmatch "node_modules|\.git|\.claude|\.gemini|\.next|dist|CLAUDE\.md|GEMINI\.md|gemini\.md" }

$abs = $mdFiles | Select-String -Pattern "[A-Z]:\\", "/Users/", "/home/"
if ($abs) {
  Write-Host "  [!] Absolute paths detected in docs:" -ForegroundColor Red
  $abs | Select-Object -First 5 | ForEach-Object { Write-Host "    $_" }
  $failed = $true
}

# 2. Broken link check
foreach ($f in $mdFiles) {
  $txt = Get-Content $f.FullName -Raw
  if ($null -eq $txt) { continue }

  if ($txt -match "\[.*?\]\(.*?\\.*?\)") {
    Write-Host "  [!] Backslash in link: $($f.Name) ??use forward slashes" -ForegroundColor Yellow
    $failed = $true
  }

  $matches_ = [regex]::Matches($txt, "\[.*?\]\(([^#\)\s]+)\)")
  foreach ($m in $matches_) {
    $l = $m.Groups[1].Value
    if ($l -match "^http|^mailto:|^#|YYYY-MM-DD|^\.\./\.\.") { continue }
    $dl = $l.Replace("%20", " ")
    $tp = Join-Path (Split-Path $f.FullName) $dl
    if (-not (Test-Path $tp)) {
      Write-Host "  [!] Broken link in $($f.Name): $l" -ForegroundColor Red
      $failed = $true
    }
  }
}

# 3. Script pairing check
Get-ChildItem -Path scripts -File | ForEach-Object {
  $base = $_.BaseName
  $ext  = $_.Extension
  if ($ext -eq ".sh"  -and -not (Test-Path "scripts\$base.ps1")) {
    Write-Host "  [!] Missing .ps1 pair for scripts\$base.sh" -ForegroundColor Red
    $failed = $true
  }
  if ($ext -eq ".ps1" -and -not (Test-Path "scripts\$base.sh")) {
    Write-Host "  [!] Missing .sh pair for scripts\$base.ps1" -ForegroundColor Red
    $failed = $true
  }
}

# 4. PRD.md existence check
if (-not (Test-Path "docs\PRD.md")) {
  Write-Host "  [!] docs/PRD.md not found ??required for Math Integrity rule" -ForegroundColor Red
  $failed = $true
}

# 5. CHANGELOG.md existence check
if (-not (Test-Path "CHANGELOG.md")) {
  Write-Host "  [!] CHANGELOG.md not found ??run /changelog to create it" -ForegroundColor Red
  $failed = $true
}

# 9. Active CRITICAL security advisories (warn only)
if (Test-Path "security") {
    $secFiles = Get-ChildItem "security\*.md" -ErrorAction SilentlyContinue
    if ($secFiles) {
        $criticalCount = 0
        foreach ($sf in $secFiles) {
            $content = Get-Content $sf.FullName -Raw -ErrorAction SilentlyContinue
            if ($content -match "(?m)^severity: CRITICAL" -and $content -match "(?m)^status: active") {
                $criticalCount++
            }
        }
        if ($criticalCount -gt 0) {
            Write-Host "  [WARN] security/: $criticalCount active CRITICAL advisory/advisories — run /security-check to review" -ForegroundColor Yellow
        }
    }
}

if ($failed) {
  Write-Host "Audit FAILED." -ForegroundColor Red
  exit 1
}

Write-Host "Audit PASSED." -ForegroundColor Green
exit 0
