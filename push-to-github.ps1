param()
$ErrorActionPreference = "Stop"
Write-Host "=== Step 1: GitHub CLI ==" -ForegroundColor Cyan
Write-Host "Use Google (mobilewindow@gmail.com) to login when browser opens"
gh auth login --web --hostname github.com --git-protocol https
if ($LASTEXITCODE -ne 0) {
    Write-Host "Auth failed - check network/VPN first" -ForegroundColor Red
    exit 1
}
Write-Host "=== Step 2: Create repo & push ===" -ForegroundColor Cyan
gh repo create VideoManual --public --source=. --remote=origin --push
if ($LASTEXITCODE -ne 0) {
    Write-Host "Push failed" -ForegroundColor Red
    exit 1
}
Write-Host "=== Done ===" -ForegroundColor Green
Write-Host "Repo pushed to https://github.com/mobilewindow/VideoManual"
