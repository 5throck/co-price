# scripts/git-sync.ps1
# Usage: .\scripts\git-sync.ps1 [message]
# Commits and pushes all changes to the current branch (no audit, no PR).

param([string]$Message = "chore: auto-sync")

$branch = git rev-parse --abbrev-ref HEAD
Write-Host "--- Git Sync ---" -ForegroundColor Cyan
Write-Host "Branch: $branch"

git add -A

$staged = git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -m $Message
  git push origin $branch
  Write-Host "Successfully synced to Git." -ForegroundColor Green
} else {
  Write-Host "No changes to sync."
}
