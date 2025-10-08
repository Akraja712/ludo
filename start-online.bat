@echo off
echo =======================================
echo    Ludo Game - Online Multiplayer Setup
echo =======================================
echo.

REM Check if ngrok exists
if not exist "ngrok.exe" (
    echo [ERROR] ngrok.exe not found!
    echo.
    echo Please download ngrok from: https://ngrok.com/download
    echo Extract ngrok.exe to this folder: %cd%
    echo.
    pause
    exit
)

echo Starting game server...
start "Ludo Server" cmd /k "npm start"

timeout /t 3 /nobreak >nul

echo.
echo Starting ngrok tunnel...
echo.
echo =======================================
echo  SHARE THIS URL WITH YOUR FRIEND!
echo =======================================
echo.

ngrok http 8080


