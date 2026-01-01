@echo off
:start
cd src
set /P url=Enter url: 
node index.js %url%
echo.
echo mp3 downloaded press any key to download another.
pause >nul
cls
goto start