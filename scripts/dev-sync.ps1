# scripts/dev-sync.ps1
# Usage: .\scripts\dev-sync.ps1 "type: summary"
# Full sync pipeline: audit → memory log → git commit → push → GitHub PR

param([string]$Message = "")

$date       = Get-Date -Format "yyyy-MM-dd"
$scriptDir  = Split-Path -Parent $MyInvocation.MyCommand.Path
$memoryDir  = Join-Path $scriptDir "..\memory"
$memoryFile = Join-Path $memoryDir "$date.md"
$indexFile  = Join-Path $memoryDir "MEMORY.md"

Write-Host "--- Dev Sync ---" -ForegroundColor Cyan

# 1. Audit
& "$scriptDir\audit.ps1"
if ($LASTEXITCODE -ne 0) { exit 1 }

# 2. Memory log
if (-not (Test-Path $memoryFile)) {
  Write-Host "Auto-creating memory log for $date..."
  New-Item -ItemType Directory -Force -Path $memoryDir | Out-Null
  @"
# Development Log — $date

<!-- Auto-created by dev-sync.ps1. Add entries below. -->

## $(Get-Date -Format 'HH:mm') — Session

<!-- Describe what was done today -->
"@ | Set-Content $memoryFile
  Write-Host "Created: $memoryFile"
}

# 3. Update index
if ((Test-Path $indexFile) -and -not (Select-String -Path $indexFile -Pattern "\[$date\]")) {
  $summary = if ($Message -match ":\s*(.+)") { $Matches[1] } else { "Development update" }
  $newEntry = "| [$date]($date.md) | $summary |"
  $content  = Get-Content $indexFile
  $out = @()
  foreach ($line in $content) {
    $out += $line
    if ($line -match "^\|---") { $out += $newEntry }
  }
  $out | Set-Content $indexFile
}

# 4. Commit message
if ([string]::IsNullOrWhiteSpace($Message)) {
  $Message = Read-Host "Enter commit message (e.g., feat: add pricing formula)"
}
if ([string]::IsNullOrWhiteSpace($Message)) {
  Write-Host "Error: Commit message is required." -ForegroundColor Red
  exit 1
}

# 5. Git commit
Write-Host "Committing..."
git add -A
git commit -m $Message

# 6. Push / PR branch
$branch     = git branch --show-current
$baseBranch = $branch

if ($branch -eq "main" -or $branch -eq "master") {
  $hash   = git rev-parse HEAD
  $slug   = ($Message -replace '\[.*?\]', '' -replace '[^a-z0-9]', '-' -replace '-+', '-').Trim('-').ToLower()
  if ($slug.Length -gt 40) { $slug = $slug.Substring(0, 40) }
  $prBranch = "pr/$(Get-Date -Format 'yyyyMMdd-HHmmss')-$slug"

  Write-Host "→ Creating PR branch: $prBranch"
  git checkout -b $prBranch $hash
  git checkout $baseBranch
  git reset --hard HEAD~1
  git checkout $prBranch
  $branch = $prBranch
}

Write-Host "→ Pushing $branch to origin"
git push -u origin $branch

# 7. GitHub PR
$existingPr = gh pr view --json number -q '.number' 2>$null
if ($existingPr) {
  Write-Host "PR #$existingPr already exists."
} else {
  $title   = git log -1 --pretty=format:"%s"
  $commits = git log "$baseBranch..HEAD" --pretty=format:"- %s" 2>$null | Select-Object -First 20
  $body    = "## Summary`n`n$($commits -join "`n")`n`n## Branch`n``$branch`` → ``$baseBranch``"

  Write-Host "→ Creating GitHub PR: $title"
  gh pr create --title $title --body $body --base $baseBranch --head $branch
  if ($LASTEXITCODE -eq 0) { Write-Host "✓ PR created" -ForegroundColor Green }
}

Write-Host "Sync complete!" -ForegroundColor Green
