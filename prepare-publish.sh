#!/bin/bash

# 发布准备脚本
# 帮助用户配置 package.json 并准备发布

set -e

echo "🚀 AI 视觉识别技能包 - 发布准备"
echo "================================"
echo ""

# 检查是否在正确的目录
if [ ! -f "vision.js" ]; then
    echo "❌ 错误: 请在 vision-skill-package 目录中运行此脚本"
    exit 1
fi

# 获取用户信息
echo "📝 请输入以下信息："
echo ""

read -p "GitHub 用户名: " GITHUB_USERNAME
read -p "作者名称: " AUTHOR_NAME
read -p "作者邮箱: " AUTHOR_EMAIL
read -p "npm 包名 (默认: ai-vision-skill): " NPM_PACKAGE_NAME
NPM_PACKAGE_NAME=${NPM_PACKAGE_NAME:-ai-vision-skill}

echo ""
echo "📋 配置信息："
echo "  GitHub 用户名: $GITHUB_USERNAME"
echo "  作者: $AUTHOR_NAME <$AUTHOR_EMAIL>"
echo "  npm 包名: $NPM_PACKAGE_NAME"
echo ""

read -p "确认信息正确？(y/n): " CONFIRM
if [ "$CONFIRM" != "y" ]; then
    echo "❌ 已取消"
    exit 1
fi

# 更新 package.json
echo ""
echo "📝 更新 package.json..."

# 使用 sed 替换内容（兼容 macOS 和 Linux）
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/\"name\": \"ai-vision-skill\"/\"name\": \"$NPM_PACKAGE_NAME\"/g" package.json
    sed -i '' "s/Your Name/$AUTHOR_NAME/g" package.json
    sed -i '' "s/your.email@example.com/$AUTHOR_EMAIL/g" package.json
    sed -i '' "s/YOUR_USERNAME/$GITHUB_USERNAME/g" package.json
else
    # Linux
    sed -i "s/\"name\": \"ai-vision-skill\"/\"name\": \"$NPM_PACKAGE_NAME\"/g" package.json
    sed -i "s/Your Name/$AUTHOR_NAME/g" package.json
    sed -i "s/your.email@example.com/$AUTHOR_EMAIL/g" package.json
    sed -i "s/YOUR_USERNAME/$GITHUB_USERNAME/g" package.json
fi

echo "✅ package.json 已更新"

# 检查 npm 登录状态
echo ""
echo "🔐 检查 npm 登录状态..."
if npm whoami > /dev/null 2>&1; then
    echo "✅ 已登录 npm: $(npm whoami)"
else
    echo "⚠️  未登录 npm，请先运行: npm login"
fi

# 检查包名是否可用
echo ""
echo "🔍 检查包名是否可用..."
if npm view "$NPM_PACKAGE_NAME" > /dev/null 2>&1; then
    echo "⚠️  警告: 包名 '$NPM_PACKAGE_NAME' 已被占用"
    echo "   请考虑使用其他名称，如: @${GITHUB_USERNAME}/vision-skill"
else
    echo "✅ 包名 '$NPM_PACKAGE_NAME' 可用"
fi

# 创建测试脚本
echo ""
echo "🧪 创建测试脚本..."
cat > test-vision.js << 'TESTEOF'
#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    passed++;
  } catch (e) {
    console.log(`✗ ${name}: ${e.message}`);
    failed++;
  }
}

console.log('Running tests...\n');

test('Help output', () => {
  const result = execSync('node vision.js --help', { encoding: 'utf8' });
  if (!result.includes('通用 AI 视觉识别脚本')) throw new Error('Missing help text');
});

test('Module exports', () => {
  const v = require('./vision.js');
  if (!v.recognizeImage) throw new Error('Missing recognizeImage');
  if (!v.PROVIDERS) throw new Error('Missing PROVIDERS');
});

console.log(`\nResults: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
TESTEOF

echo "✅ 测试脚本已创建"

# 运行测试
echo ""
echo "🧪 运行测试..."
if node test-vision.js; then
    echo "✅ 测试通过"
else
    echo "❌ 测试失败，请检查代码"
    exit 1
fi

# 显示下一步操作
echo ""
echo "================================"
echo "✅ 准备完成！"
echo ""
echo "📋 下一步操作："
echo ""
echo "1. 初始化 Git 仓库："
echo "   git init"
echo "   git add ."
echo "   git commit -m \"feat: 初始版本发布 v1.0.1\""
echo ""
echo "2. 创建 GitHub 仓库："
echo "   访问 https://github.com/new"
echo "   仓库名: $NPM_PACKAGE_NAME"
echo ""
echo "3. 推送到 GitHub："
echo "   git remote add origin https://github.com/$GITHUB_USERNAME/$NPM_PACKAGE_NAME.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "4. 发布到 npm："
echo "   npm login"
echo "   npm publish"
echo ""
echo "📚 详细说明请参考 PUBLISHING.md"
