$ErrorActionPreference = "Stop"

Write-Host "KadroOS upstream açık kaynak repoları çekiliyor (shallow --depth 1)..." -ForegroundColor Cyan
git submodule sync --recursive
git submodule update --init --depth 1
git submodule status
Write-Host "Tamamlandı." -ForegroundColor Green
