@echo off
REM AI 视觉识别技能包测试脚本 (Windows)

echo 🧪 开始测试 AI 视觉识别技能包...

REM 检查 Node.js 是否安装
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到 Node.js，请先安装 Node.js
    pause
    exit /b 1
)

REM 检查 vision.js 是否存在
if not exist "vision.js" (
    echo ❌ 错误: 未找到 vision.js
    pause
    exit /b 1
)

REM 检查技能文件是否存在
if not exist ".claude\skills\vision.md" (
    echo ❌ 错误: 未找到 .claude\skills\vision.md
    pause
    exit /b 1
)

REM 检查配置
echo 📋 检查配置...

if "%VISION_PROVIDER%"=="" (
    echo ⚠️  警告: 未设置 VISION_PROVIDER 环境变量
    echo    请设置: set VISION_PROVIDER=openai  # 或 anthropic, google, mimo, custom
) else (
    echo ✅ 提供商: %VISION_PROVIDER%
)

if "%VISION_API_KEY%"=="" (
    echo ⚠️  警告: 未设置 VISION_API_KEY 环境变量
    echo    请设置: set VISION_API_KEY=your-api-key-here
) else (
    echo ✅ API Key 已配置
)

REM 测试脚本帮助信息
echo.
echo 📋 测试脚本帮助信息...
node vision.js --help

echo.
echo ✅ 测试完成！
echo.
echo 📝 下一步：
echo 1. 确保已配置 VISION_PROVIDER 和 VISION_API_KEY 环境变量
echo 2. 使用测试图片运行：
echo    node vision.js .\test-image.png "描述这张图片"
pause
