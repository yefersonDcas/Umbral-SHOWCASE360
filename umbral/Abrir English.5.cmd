@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo No se encontro Node.js. Instala Node.js para iniciar la muestra.
  pause
  exit /b 1
)
node local-demo.mjs start
if errorlevel 1 pause
