@echo off
cd /d "%~dp0"
node local-demo.mjs stop
if errorlevel 1 pause
