@echo off
chcp 65001 >nul
title AeroTransit DongNai - Doi AEROTRANSIT (DNTU)
cd /d "%~dp0"

echo ================================================================
echo   AEROTRANSIT DONGNAI - KHOI DONG MAY CHU THU NGHIEM
echo   Doi thi: AEROTRANSIT (DNTU)
echo ================================================================
echo.

set "PY_CMD="
where py >nul 2>nul
if %errorlevel%==0 (
    set "PY_CMD=py -3"
) else (
    where python >nul 2>nul
    if %errorlevel%==0 set "PY_CMD=python"
)

if "%PY_CMD%"=="" (
    echo [LOI] Khong tim thay Python tren may. Vui long cai dat Python 3.11+
    pause
    exit /b 1
)

echo [1/2] Dang mo trinh duyet tai http://127.0.0.1:8000 ...
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:8000"

echo [2/2] Dang khoi dong may chu FastAPI (nhan Ctrl + C de tat)...
echo.
%PY_CMD% -m uvicorn main:app --host 127.0.0.1 --port 8000
pause
