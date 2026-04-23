# PowerShell script to start Vite server persistently
$ErrorActionPreference = "SilentlyContinue"
$env:Path = "C:\Program Files\nodejs;" + $env:Path
$proc = Start-Process -FilePath "node" -ArgumentList "./node_modules/vite/bin/vite.js", "--port=3000", "--host" -WorkingDirectory "C:\Users\Ariadna\Desktop\IA\Idea_Negocio_Buena-main\Idea_Negocio_Buena-main" -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 3
if ($proc -and -not $proc.HasExited) {
    Write-Host "Server started with PID: $($proc.Id)"
    Write-Host "URL: http://localhost:3000"
} else {
    Write-Host "Server failed to start"
}