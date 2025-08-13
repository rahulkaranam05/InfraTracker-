@echo off
echo ========================================
echo InfraTrack - Infrastructure Project Tracker
echo ========================================
echo.
echo Installing dependencies...
echo.

REM Install dependencies
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies!
    echo Please try running this as Administrator or use Command Prompt.
    echo.
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.
echo Starting development server...
echo.
echo The application will open at: http://localhost:5173
echo Press Ctrl+C to stop the server
echo.

REM Start development server
call npm run dev

pause

