#!/bin/bash

# AI 视觉识别技能包测试脚本

set -e

echo "🧪 开始测试 AI 视觉识别技能包..."

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

# 检查 vision.js 是否存在
if [ ! -f "vision.js" ]; then
    echo "❌ 错误: 未找到 vision.js"
    exit 1
fi

# 检查技能文件是否存在
if [ ! -f ".claude/skills/vision.md" ]; then
    echo "❌ 错误: 未找到 .claude/skills/vision.md"
    exit 1
fi

# 检查配置
echo "📋 检查配置..."

if [ -z "$VISION_PROVIDER" ]; then
    echo "⚠️  警告: 未设置 VISION_PROVIDER 环境变量"
    echo "   请设置: export VVISION_PROVIDER=\"openai\"  # 或 anthropic, google, mimo, custom"
else
    echo "✅ 提供商: $VISION_PROVIDER"
fi

if [ -z "$VISION_API_KEY" ]; then
    echo "⚠️  警告: 未设置 VISION_API_KEY 环境变量"
    echo "   请设置: export VISION_API_KEY=\"your-api-key-here\""
else
    echo "✅ API Key 已配置"
fi

# 测试脚本帮助信息
echo ""
echo "📋 测试脚本帮助信息..."
node vision.js --help

echo ""
echo "✅ 测试完成！"
echo ""
echo "📝 下一步："
echo "1. 确保已配置 VISION_PROVIDER 和 VISION_API_KEY 环境变量"
echo "2. 使用测试图片运行："
echo "   node vision.js ./test-image.png \"描述这张图片\""
