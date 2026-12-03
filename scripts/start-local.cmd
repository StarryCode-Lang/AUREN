@echo off
setlocal
cd /d "%~dp0.."

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is required. Install Node.js 24, then run this file again.
  pause
  exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
  echo npm is required. Reinstall Node.js 24, then run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\next\package.json" (
  echo Installing AUREN dependencies...
  call npm ci
  if errorlevel 1 (
    echo Dependency installation failed.
    pause
    exit /b 1
  )
)

call npm run local
if errorlevel 1 pause
