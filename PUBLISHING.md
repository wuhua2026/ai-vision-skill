# 发布指南

本指南将帮助你将 AI 视觉识别技能包发布到 npm 和 GitHub。

## 📋 发布前检查清单

- [ ] 更新 `package.json` 中的作者信息和仓库地址
- [ ] 确保所有测试通过
- [ ] 更新版本号
- [ ] 更新 CHANGELOG.md
- [ ] 确保 .gitignore 正确配置
- [ ] 准备好 npm 账号
- [ ] 准备好 GitHub 账号

---

## 🚀 步骤一：发布到 GitHub

### 1.1 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `ai-vision-skill`
   - **Description**: `通用 AI 视觉识别技能包 - 支持多种 AI 提供商，可轻松集成到 Claude Code`
   - **Public** 或 **Private**（根据需要选择）
   - **不要**勾选 "Add a README file"（我们已有）
   - **不要**勾选 "Add .gitignore"（我们已有）
3. 点击 "Create repository"

### 1.2 配置 Git 并推送

```bash
# 进入技能包目录
cd vision-skill-package

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 首次提交
git commit -m "feat: 初始版本发布 v1.0.1

- 支持多种 AI 提供商：OpenAI、Anthropic、Google、小米 MiMo、自定义
- 完整的安全修复和错误处理
- 跨平台安装脚本
- 详细的文档和使用示例"

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/ai-vision-skill.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 1.3 创建 Release

1. 访问你的 GitHub 仓库页面
2. 点击右侧的 "Releases"
3. 点击 "Create a new release"
4. 填写信息：
   - **Tag version**: `v1.0.1`
   - **Release title**: `v1.0.1 - 安全修复和功能改进`
   - **Description**: 复制 CHANGELOG.md 中的内容
5. 点击 "Publish release"

---

## 🚀 步骤二：发布到 npm

### 2.1 注册 npm 账号

如果还没有 npm 账号：
1. 访问 https://www.npmjs.com/signup
2. 注册账号
3. 验证邮箱

### 2.2 登录 npm

```bash
# 登录 npm
npm login

# 输入用户名、密码、邮箱
# 输入一次性验证码（如果启用了 2FA）
```

### 2.3 检查包名是否可用

```bash
# 检查包名是否已被占用
npm view ai-vision-skill

# 如果显示 404 错误，说明包名可用
```

### 2.4 更新 package.json

在发布前，需要更新 `package.json` 中的信息：

```json
{
  "name": "ai-vision-skill",
  "version": "1.0.1",
  "description": "通用 AI 视觉识别技能包 - 支持多种 AI 提供商，可轻松集成到 Claude Code",
  "main": "vision.js",
  "scripts": {
    "test": "node test-vision.js",
    "setup": "bash setup.sh || setup.bat",
    "start": "node vision.js"
  },
  "keywords": [
    "ai",
    "vision",
    "image-recognition",
    "ocr",
    "claude-code",
    "skill",
    "openai",
    "anthropic",
    "google",
    "gemini",
    "mimo",
    "xiaomi"
  ],
  "author": "Your Name <your.email@example.com>",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/YOUR_USERNAME/ai-vision-skill.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR_USERNAME/ai-vision-skill/issues"
  },
  "homepage": "https://github.com/YOUR_USERNAME/ai-vision-skill#readme",
  "engines": {
    "node": ">=14.0.0"
  },
  "os": [
    "darwin",
    "linux",
    "win32"
  ],
  "cpu": [
    "x64",
    "arm64"
  ],
  "files": [
    "vision.js",
    "hooks/",
    "configs/",
    "skills/",
    "CLAUDE.md",
    "README.md",
    "LICENSE",
    "CHANGELOG.md"
  ]
}
```

**重要**: 添加 `files` 字段，指定要发布的文件，避免发布不必要的文件。

### 2.5 创建 .npmignore

```bash
# 创建 .npmignore 文件
cat > .npmignore << 'EOF'
# 开发文件
test-vision.js
test.sh
test.bat
setup.sh
setup.bat
STRUCTURE.md
CONTRIBUTING.md
PUBLISHING.md
QUICKSTART.md

# Git
.git
.gitignore

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# 用户配置文件（包含 API Key）
configs/openai.json
configs/anthropic.json
configs/google.json
configs/mimo.json
configs/custom.json
EOF
```

### 2.6 测试发布（可选）

```bash
# 创建 tarball 但不发布
npm pack

# 查看生成的文件
ls -la *.tgz

# 解压查看内容
tar -tzf ai-vision-skill-1.0.1.tgz
```

### 2.7 正式发布

```bash
# 发布到 npm
npm publish

# 如果使用 scope（如 @username/ai-vision-skill）
# npm publish --access public
```

### 2.8 验证发布

```bash
# 检查包是否已发布
npm view ai-vision-skill

# 测试安装
mkdir /tmp/test-install
cd /tmp/test-install
npm init -y
npm install ai-vision-skill
node -e "const v = require('ai-vision-skill'); console.log(Object.keys(v))"
```

---

## 🔄 版本更新流程

### 更新版本号

```bash
# 补丁版本（1.0.1 -> 1.0.2）
npm version patch

# 次要版本（1.0.1 -> 1.1.0）
npm version minor

# 主要版本（1.0.1 -> 2.0.0）
npm version major
```

### 发布更新

```bash
# 1. 更新代码
# 2. 更新 CHANGELOG.md
# 3. 提交更改
git add .
git commit -m "fix: 修复 xxx 问题"

# 4. 更新版本号
npm version patch  # 或 minor, major

# 5. 推送到 GitHub
git push && git push --tags

# 6. 发布到 npm
npm publish
```

---

## 📝 最佳实践

### 1. 版本管理

遵循 [语义化版本](https://semver.org/) 规范：
- **主版本号 (MAJOR)**: 不兼容的 API 修改
- **次版本号 (MINOR)**: 向下兼容的功能性新增
- **修订号 (PATCH)**: 向下兼容的问题修正

### 2. 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/ 规范：

```
<type>(<scope>): <subject>

<body>

<footer>
```

类型：
- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

### 3. CHANGELOG 管理

每次发布都要更新 CHANGELOG.md：

```markdown
## [1.0.2] - 2026-06-06

### Fixed
- 修复 xxx 问题

### Added
- 添加 xxx 功能
```

### 4. 测试

发布前确保所有测试通过：

```bash
npm test
```

### 5. 文档

保持文档与代码同步：
- README.md - 主要文档
- CHANGELOG.md - 变更日志
- API 文档 - 如果有

---

## 🛠️ 持续集成（可选）

### GitHub Actions

创建 `.github/workflows/publish.yml`：

```yaml
name: Publish to npm

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm install
      - run: npm test
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### 设置 GitHub Secrets

1. 访问 GitHub 仓库 -> Settings -> Secrets and variables -> Actions
2. 添加 Secret：
   - **Name**: `NPM_TOKEN`
   - **Value**: 你的 npm access token

### 获取 npm Access Token

```bash
# 登录 npm
npm login

# 创建 token
npm token create

# 复制生成的 token
```

---

## 📊 发布后检查

### 1. npm 包页面

访问 https://www.npmjs.com/package/ai-vision-skill 检查：
- 包信息是否正确
- README 是否显示
- 版本号是否正确

### 2. GitHub 仓库

检查：
- 代码是否正确推送
- Release 是否创建
- README 是否显示

### 3. 测试安装

```bash
# 全局安装测试
npm install -g ai-vision-skill
ai-vision-skill --help

# 本地安装测试
mkdir test-project
cd test-project
npm init -y
npm install ai-vision-skill
node -e "const v = require('ai-vision-skill'); console.log(Object.keys(v))"
```

---

## 🔧 常见问题

### Q: 包名已被占用怎么办？

A: 尝试其他名称：
- `ai-vision-skill-cli`
- `vision-ai-skill`
- `claude-vision-skill`
- `@yourusername/vision-skill`（使用 scope）

### Q: 发布失败怎么办？

A: 检查：
1. 是否已登录 npm
2. 包名是否可用
3. 版本号是否已存在
4. 网络连接是否正常

### Q: 如何撤回已发布的版本？

A: 在 72 小时内可以撤回：

```bash
# 撤回特定版本
npm unpublish ai-vision-skill@1.0.1

# 撤回整个包（谨慎操作）
npm unpublish ai-vision-skill --force
```

### Q: 如何设置 npm 镜像？

A: 使用淘宝镜像：

```bash
npm config set registry https://registry.npmmirror.com
```

---

## 📚 相关资源

- [npm 文档](https://docs.npmjs.com/)
- [GitHub 文档](https://docs.github.com/)
- [语义化版本](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Actions](https://docs.github.com/en/actions)

---

## ✅ 发布检查清单

发布前请确认：

- [ ] 代码已测试通过
- [ ] 版本号已更新
- [ ] CHANGELOG.md 已更新
- [ ] README.md 已更新
- [ ] package.json 信息正确
- [ ] .gitignore 配置正确
- [ ] .npmignore 配置正确
- [ ] npm 账号已登录
- [ ] GitHub 仓库已创建
- [ ] 所有更改已提交

发布后请确认：

- [ ] npm 包页面显示正确
- [ ] GitHub 仓库显示正确
- [ ] 测试安装成功
- [ ] 功能正常工作
