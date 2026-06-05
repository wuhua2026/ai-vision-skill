# AI 视觉识别技能包 - 目录结构

```
vision-skill-package/
├── README.md                    # 主要文档
├── QUICKSTART.md                # 快速开始指南
├── CHANGELOG.md                 # 变更日志
├── CONTRIBUTING.md              # 贡献指南
├── LICENSE                      # MIT 许可证
├── package.json                 # npm 包配置
├── .gitignore                   # Git 忽略文件
├── STRUCTURE.md                 # 目录结构说明（本文件）
├── vision.js                    # 核心脚本 - AI 视觉识别
├── CLAUDE.md                    # Claude Code 项目规则
├── settings.json                # Claude Code 钩子配置
├── setup.sh                     # Linux/macOS 安装脚本
├── setup.bat                    # Windows 安装脚本
├── test.sh                      # Linux/macOS 测试脚本
├── test.bat                     # Windows 测试脚本
├── hooks/                       # Claude Code 钩子脚本
│   └── validate-read.js         # Read 工具拦截脚本
├── configs/                     # 配置文件目录
│   ├── example.json             # 配置文件示例
│   ├── openai.json              # OpenAI 配置示例
│   ├── anthropic.json           # Anthropic 配置示例
│   ├── google.json              # Google 配置示例
│   ├── mimo.json                # 小米 MiMo 配置示例
│   └── custom.json              # 自定义配置示例
├── skills/
│   └── vision.md                # Claude Code 技能定义
└── examples/
    └── usage-examples.md        # 使用示例
```

## 文件说明

### 核心文件

- **vision.js**: 主要脚本，用于调用 AI 视觉识别 API，支持多种提供商
- **skills/vision.md**: Claude Code 技能定义文件，告诉 Claude Code 如何使用此技能
- **CLAUDE.md**: 项目规则文件，指示 Claude Code 在处理图片时使用 vision 技能
- **settings.json**: Claude Code 钩子配置，自动拦截 Read 工具的图片操作

### 配置文件

- **configs/example.json**: 配置文件示例
- **configs/openai.json**: OpenAI 配置示例
- **configs/anthropic.json**: Anthropic 配置示例
- **configs/google.json**: Google 配置示例
- **configs/mimo.json**: 小米 MiMo 配置示例
- **configs/custom.json**: 自定义配置示例

### 安装和配置

- **setup.sh/setup.bat**: 安装脚本，自动将技能包部署到目标项目
- **test.sh/test.bat**: 测试脚本，验证安装是否成功
- **package.json**: npm 包配置，支持通过 npm 安装

### 文档

- **README.md**: 主要文档，包含完整的安装和使用说明
- **QUICKSTART.md**: 快速开始指南，5 分钟上手
- **CHANGELOG.md**: 变更日志，记录版本更新
- **CONTRIBUTING.md**: 贡献指南，说明如何参与项目开发
- **examples/usage-examples.md**: 使用示例，展示各种使用场景

### 配置文件

- **LICENSE**: MIT 许可证
- **.gitignore**: Git 忽略文件配置

## 支持的 AI 提供商

| 提供商 | 环境变量值 | 默认模型 | 说明 |
|--------|-----------|----------|------|
| OpenAI | `openai` | gpt-4o | OpenAI GPT-4o |
| Anthropic | `anthropic` | claude-3-5-sonnet-20241022 | Anthropic Claude |
| Google | `google` | gemini-2.0-flash | Google Gemini |
| 小米 MiMo | `mimo` | mimo-v2.5 | 小米 MiMo |
| 自定义 | `custom` | 用户配置 | OpenAI 兼容格式 |

## 快速导航

### 想快速上手？
查看 [QUICKSTART.md](QUICKSTART.md)

### 想了解完整功能？
查看 [README.md](README.md)

### 想看使用示例？
查看 [examples/usage-examples.md](examples/usage-examples.md)

### 想了解配置文件？
查看 [configs/](configs/) 目录

### 想参与贡献？
查看 [CONTRIBUTING.md](CONTRIBUTING.md)

### 遇到问题？
查看 [README.md](README.md) 的常见问题部分
