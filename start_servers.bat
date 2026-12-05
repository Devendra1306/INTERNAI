@echo off
echo ===================================================
echo     Starting InternMatch AI Platform
echo ===================================================

echo Starting FastAPI Backend on http://localhost:8000 ...
start "InternMatch Backend" cmd /k "cd /d %~dp0backend && python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

echo Starting React Vite Frontend on http://localhost:5173 ...
start "InternMatch Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Both servers started!
echo Frontend: http://localhost:5173
echo Backend API & Swagger Docs: http://localhost:8000/docs
echo Demo Credentials:
echo   Email:    student@internmatch.ai
echo   Password: password123
echo ===================================================
pause
