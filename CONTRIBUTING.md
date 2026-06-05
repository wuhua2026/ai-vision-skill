# 贡献指南

感谢你对 AI 视觉识别技能包的关注！我们欢迎任何形式的贡献。

## 如何贡献

### 报告问题

1. 使用 GitHub Issues 报告问题
2. 提供详细的问题描述
3. 包含复现步骤
4. 提供错误日志（如果有）
5. 说明你的环境（操作系统、Node.js 版本等）

### 提交功能请求

1. 使用 GitHub Issues 提交功能请求
2. 详细描述你想要的功能
3. 说明使用场景
4. 如果可能，提供实现建议

### 提交代码

1. Fork 项目
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 开发环境设置

### 前置要求

- Node.js >= 14.0.0
- Git

### 设置开发环境

```bash
# 克隆仓库
git clone https://github.com/yourusername/ai-vision-skill.git
cd ai-vision-skill

# 安装依赖（如果有）
npm install

# 运行测试
npm test
```

## 代码规范

### JavaScript

- 使用 2 空格缩进
- 使用单引号
- 使用分号
- 使用 const/let 而不是 var
- 使用箭头函数
- 添加适当的注释

### 提交信息

使用清晰的提交信息，格式如下：

```
<type>(<scope>): <subject>

<body>

<footer>
```

类型（type）：
- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

示例：
```
feat(provider): 添加对新 AI 提供商的支持

- 添加对新提供商的支持
- 更新配置文件示例
- 添加相关测试用例

Closes #123
```

## 测试

### 运行测试

```bash
# Linux/macOS
chmod +x test.sh
./test.sh

# Windows
test.bat
```

### 添加测试

如果你添加了新功能，请确保添加相应的测试：

1. 在 `examples/` 目录中添加使用示例
2. 更新 `README.md` 和 `usage-examples.md`
3. 确保所有现有测试通过

## 文档

### 更新文档

如果你修改了功能，请更新以下文档：

- `README.md` - 主要文档
- `QUICKSTART.md` - 快速开始指南
- `examples/usage-examples.md` - 使用示例
- `CHANGELOG.md` - 变更日志

### 文档风格

- 使用清晰、简洁的语言
- 提供代码示例
- 使用 Markdown 格式
- 保持一致性

## 许可证

通过贡献，你同意你的贡献将在 MIT 许可证下发布。

## 行为准则

### 我们的承诺

为了营造一个开放和友好的环境，我们作为贡献者和维护者承诺：

- 尊重所有人
- 接受建设性的批评
- 专注于对社区最有利的事情
- 对他人表示同理心

### 我们的标准

积极行为包括：

- 使用友好和包容的语言
- 尊重不同的观点和经验
- 优雅地接受建设性的批评
- 关注对社区最有利的事情
- 对其他社区成员表示同理心

不可接受的行为包括：

- 使用性暗示的语言或图像
- 恶意评论或人身攻击
- 公开或私下骚扰
- 未经明确许可发布他人的私人信息
- 其他不道德或不专业的行为

## 联系方式

如果你有任何问题，请通过以下方式联系我们：

- GitHub Issues
- Email: your.email@example.com

## 致谢

感谢所有为这个项目做出贡献的人！
