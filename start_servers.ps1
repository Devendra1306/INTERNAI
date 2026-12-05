Write-Host "===================================================" -ForegroundColor Magenta
Write-Host "     Starting InternMatch AI Platform" -ForegroundColor Magenta
Write-Host "===================================================" -ForegroundColor Magenta

$backendDir = Join-Path $PSScriptRoot "backend"
$frontendDir = Join-Path $PSScriptRoot "frontend"

Write-Host "Starting FastAPI Backend on http://localhost:8000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

Write-Host "Starting React Vite Frontend on http://localhost:5173 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; npm run dev"

Write-Host "`nBoth servers started in separate windows!" -ForegroundColor Green
Write-Host "Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "Backend API & Swagger: http://localhost:8000/docs" -ForegroundColor White
Write-Host "`nDemo Student Credentials:" -ForegroundColor Yellow
Write-Host "  Email:    student@internmatch.ai" -ForegroundColor Yellow
Write-Host "  Password: password123" -ForegroundColor Yellow
Write-Host "===================================================" -ForegroundColor Magenta
