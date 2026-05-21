# scripts/sync-md.ps1
# PostToolUse hook wrapper — runs audit.ps1 after every Write/Edit.

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "--- Post-Edit Audit Hook ---" -ForegroundColor Cyan
& "$scriptDir\audit.ps1"
exit $LASTEXITCODE
