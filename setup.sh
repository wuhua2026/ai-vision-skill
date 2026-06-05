#!/bin/bash

# AI 视觉识别技能包安装脚本

set -e

echo "🚀 开始安装 AI 视觉识别技能包..."

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

# 获取当前脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# 获取目标项目目录
if [ -z "$1" ]; then
    TARGET_DIR="."
else
    TARGET_DIR="$1"
fi

# 检查目标目录是否存在
if [ ! -d "$TARGET_DIR" ]; then
    echo "❌ 错误: 目标目录不存在: $TARGET_DIR"
    exit 1
fi

echo "📁 目标项目目录: $TARGET_DIR"

# 创建必要的目录
mkdir -p "$TARGET_DIR/.claude/skills"
mkdir -p "$TARGET_DIR/configs"
mkdir -p "$TARGET_DIR/hooks"

# 复制文件
echo "📋 复制技能文件..."
cp "$SCRIPT_DIR/vision.js" "$TARGET_DIR/"
cp "$SCRIPT_DIR/skills/vision.md" "$TARGET_DIR/.claude/skills/"
cp "$SCRIPT_DIR/hooks/validate-read.js" "$TARGET_DIR/hooks/"

# 复制配置文件示例
if [ ! -f "$TARGET_DIR/configs/openai.json" ]; then
    cp "$SCRIPT_DIR/configs/"*.json "$TARGET_DIR/configs/" 2>/dev/null || true
    echo "✅ 已复制配置文件示例"
else
    echo "⚠️  配置文件已存在，跳过覆盖"
fi

# 如果 CLAUDE.md 不存在，则复制
if [ ! -f "$TARGET_DIR/CLAUDE.md" ]; then
    cp "$SCRIPT_DIR/CLAUDE.md" "$TARGET_DIR/"
    echo "✅ 已创建 CLAUDE.md"
else
    echo "⚠️  CLAUDE.md 已存在，跳过覆盖"
fi

# 如果 settings.json 不存在，则复制
if [ ! -f "$TARGET_DIR/.claude/settings.json" ]; then
    cp "$SCRIPT_DIR/settings.json" "$TARGET_DIR/.claude/" 2>/dev/null || true
    echo "✅ 已创建 .claude/settings.json"
else
    echo "⚠️  .claude/settings.json 已存在，跳过覆盖"
fi

# 设置执行权限
chmod +x "$TARGET_DIR/vision.js"

echo ""
echo "✅ 安装完成！"
echo ""
echo "📝 接下来的步骤："
echo "1. 配置 AI 提供商："
echo "   export VISION_PROVIDER=\"openai\"  # 或 anthropic, google, mimo, custom"
echo "   export VISION_API_KEY=\"your-api-key-here\""
echo ""
echo "2. 测试安装："
echo "   node $TARGET_DIR/vision.js --help"
echo ""
echo "3. 使用示例："
echo "   node $TARGET_DIR/vision.js ./image.png \"描述这张图片\""
echo ""
echo "📚 详细说明请参考 README.md"
