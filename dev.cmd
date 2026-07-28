@echo off
REM Starts the dev server at http://localhost:4321
REM Double-click this file, or run it from any terminal.
REM
REM Node was installed by winget into a user-scope folder. Terminals opened
REM BEFORE that install do not have it on PATH, so we add it here explicitly.
REM Once it is on PATH normally, this line is simply redundant, not harmful.

set "NODE_DIR=%LOCALAPPDATA%\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.18.0-win-x64"
if exist "%NODE_DIR%\node.exe" set "PATH=%NODE_DIR%;%PATH%"

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js was not found.
  echo   Expected it at: %NODE_DIR%
  echo   Install it with:  winget install OpenJS.NodeJS.LTS --scope user
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies for the first time...
  call npm install
)

echo.
echo   Starting dev server - open http://localhost:4321
echo   Press Ctrl+C in this window to stop it.
echo.
call npm run dev
pause