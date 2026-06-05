@echo off
REM AI 视觉识别技能包安装脚本 (Windows)

echo 🚀 开始安装 AI 视觉识别技能包...

REM 检查 Node.js 是否安装
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到 Node.js，请先安装 Node.js
    pause
    exit /b 1
)

REM 获取当前脚本所在目录
set "SCRIPT_DIR=%~dp0"

REM 获取目标项目目录
if "%~1"=="" (
    set "TARGET_DIR=."
) else (
    set "TARGET_DIR=%~1"
)

REM 检查目标目录是否存在
if not exist "%TARGET_DIR%" (
    echo ❌ 错误: 目标目录不存在: %TARGET_DIR%
    pause
    exit /b 1
)

echo 📁 目标项目目录: %TARGET_DIR%

REM 创建必要的目录
if not exist "%TARGET_DIR%\.claude\skills" mkdir "%TARGET_DIR%\.claude\skills"
if not exist "%TARGET_DIR%\configs" mkdir "%TARGET_DIR%\configs"
if not exist "%TARGET_DIR%\hooks" mkdir "%TARGET_DIR%\hooks"

REM 复制文件
echo 📋 复制技能文件...
copy "%SCRIPT_DIR%vision.js" "%TARGET_DIR%\" >nul
copy "%SCRIPT_DIR%skills\vision.md" "%TARGET_DIR%\.claude\skills\" >nul
copy "%SCRIPT_DIR%hooks\validate-read.js" "%TARGET_DIR%\hooks\" >nul

REM 复制配置文件示例
if not exist "%TARGET_DIR%\configs\openai.json" (
    copy "%SCRIPT_DIR%configs\*.json" "%TARGET_DIR%\configs\" >nul 2>nul
    echo ✅ 已复制配置文件示例
) else (
    echo ⚠️  配置文件已存在，跳过覆盖
)

REM 如果 CLAUDE.md 不存在，则复制
if not exist "%TARGET_DIR%\CLAUDE.md" (
    copy "%SCRIPT_DIR%CLAUDE.md" "%TARGET_DIR%\" >nul
    echo ✅ 已创建 CLAUDE.md
) else (
    echo ⚠️  CLAUDE.md 已存在，跳过覆盖
)

REM 如果 settings.json 不存在，则复制
if not exist "%TARGET_DIR%\.claude\settings.json" (
    copy "%SCRIPT_DIR%settings.json" "%TARGET_DIR%\.claude\" >nul 2>nul
    echo ✅ 已创建 .claude\settings.json
) else (
    echo ⚠️  .claude\settings.json 已存在，跳过覆盖
)

echo.
echo ✅ 安装完成！
echo.
echo 📝 接下来的步骤：
echo 1. 配置 AI 提供商：
echo    set VISION_PROVIDER=openai  # 或 anthropic, google, mimo, custom
echo    set VISION_API_KEY=your-api-key-here
echo.
echo 2. 测试安装：
echo    node %TARGET_DIR%\vision.js --help
echo.
echo 3. 使用示例：
echo    node %TARGET_DIR%\vision.js .\image.png "描述这张图片"
echo.
echo 📚 详细说明请参考 README.md
pause
