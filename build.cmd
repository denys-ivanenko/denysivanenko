@echo off
REM Builds the static site into dist\, then serves that build for a final check.
REM dist\ is what you upload to any static host.

set "NODE_DIR=%LOCALAPPDATA%\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.18.0-win-x64"
if exist "%NODE_DIR%\node.exe" set "PATH=%NODE_DIR%;%PATH%"

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js was not found.
  echo   Install it with:  winget install OpenJS.NodeJS.LTS --scope user
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" call npm install

call npm run build
if errorlevel 1 (
  echo.
  echo   Build failed - see the errors above.
  pause
  exit /b 1
)

echo.
echo   Build complete. Static output is in:  %~dp0dist
echo   Serving it now for a final check - press Ctrl+C to stop.
echo.
call npm run preview
pause