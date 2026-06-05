@echo off
REM 发布准备脚本 (Windows)
REM 帮助用户配置 package.json 并准备发布

echo 🚀 AI 视觉识别技能包 - 发布准备
echo ================================
echo.

REM 检查是否在正确的目录
if not exist "vision.js" (
    echo ❌ 错误: 请在 vision-skill-package 目录中运行此脚本
    pause
    exit /b 1
)

REM 获取用户信息
echo 📝 请输入以下信息：
echo.

set /p GITHUB_USERNAME="GitHub 用户名: "
set /p AUTHOR_NAME="作者名称: "
set /p AUTHOR_EMAIL="作者邮箱: "
set /p NPM_PACKAGE_NAME="npm 包名 (默认: ai-vision-skill): "

if "%NPM_PACKAGE_NAME%"=="" set NPM_PACKAGE_NAME=ai-vision-skill

echo.
echo 📋 配置信息：
echo   GitHub 用户名: %GITHUB_USERNAME%
echo   作者: %AUTHOR_NAME% ^<%AUTHOR_EMAIL%^>
echo   npm 包名: %NPM_PACKAGE_NAME%
echo.

set /p CONFIRM="确认信息正确？(y/n): "
if not "%CONFIRM%"=="y" (
    echo ❌ 已取消
    pause
    exit /b 1
)

REM 更新 package.json
echo.
echo 📝 更新 package.json...

REM 使用 PowerShell 进行替换
powershell -Command "(Get-Content package.json) -replace '\"name\": \"ai-vision-skill\"', '\"name\": \"%NPM_PACKAGE_NAME%\"' | Set-Content package.json"
powershell -Command "(Get-Content package.json) -replace 'Your Name', '%AUTHOR_NAME%' | Set-Content package.json"
powershell -Command "(Get-Content package.json) -replace 'your.email@example.com', '%AUTHOR_EMAIL%' | Set-Content package.json"
powershell -Command "(Get-Content package.json) -replace 'YOUR_USERNAME', '%GITHUB_USERNAME%' | Set-Content package.json"

echo ✅ package.json 已更新

REM 检查 npm 登录状态
echo.
echo 🔐 检查 npm 登录状态...
npm whoami >nul 2>nul
if %errorlevel% equ 0 (
    echo ✅ 已登录 npm
) else (
    echo ⚠️  未登录 npm，请先运行: npm login
)

REM 检查包名是否可用
echo.
echo 🔍 检查包名是否可用...
npm view "%NPM_PACKAGE_NAME%" >nul 2>nul
if %errorlevel% equ 0 (
    echo ⚠️  警告: 包名 '%NPM_PACKAGE_NAME%' 已被占用
    echo    请考虑使用其他名称，如: @%GITHUB_USERNAME%/vision-skill
) else (
    echo ✅ 包名 '%NPM_PACKAGE_NAME%' 可用
)

REM 显示下一步操作
echo.
echo ================================
echo ✅ 准备完成！
echo.
echo 📋 下一步操作：
echo.
echo 1. 初始化 Git 仓库：
echo    git init
echo    git add .
echo    git commit -m "feat: 初始版本发布 v1.0.1"
echo.
echo 2. 创建 GitHub 仓库：
echo    访问 https://github.com/new
echo    仓库名: %NPM_PACKAGE_NAME%
echo.
echo 3. 推送到 GitHub：
echo    git remote add origin https://github.com/%GITHUB_USERNAME%/%NPM_PACKAGE_NAME%.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 4. 发布到 npm：
echo    npm login
echo    npm publish
echo.
echo 📚 详细说明请参考 PUBLISHING.md
pause
