$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dist = Join-Path $root "dist"
$zip = Join-Path $dist "CalendarIO-Lara.zip"

New-Item -ItemType Directory -Force -Path $dist | Out-Null
if (Test-Path $zip) { Remove-Item $zip -Force }

$items = Get-ChildItem -LiteralPath $root -Force | Where-Object {
    $_.Name -notin @(".git", "dist")
}
Compress-Archive -LiteralPath $items.FullName -DestinationPath $zip -CompressionLevel Optimal

Write-Host ""
Write-Host "Paquete creado: $zip" -ForegroundColor Green
Write-Host "Antes de compartirlo, comprueba que contiene las fotografías de assets/photos."
