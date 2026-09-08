[![CI](https://github.com/wuhua2026/ai-vision-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/wuhua2026/ai-vision-skill/actions/workflows/ci.yml)
# AI 视觉识别技能包

一个通用的 AI 视觉识别技能包，支持多种 AI 提供商，可轻松集成到 Claude Code 中。

## 功能特点

- 🖼️ **图片识别**：识别图片内容、文字、图表等
- 🔍 **OCR 功能**：提取图片中的文字信息
- 📊 **图表分析**：分析图表数据、趋势和关键信息
- 💻 **代码还原**：从截图中还原代码文本
- 🎨 **UI 分析**：分析界面布局、组件和交互设计
- 🔧 **多平台支持**：支持 OpenAI、Anthropic、Google、小米 MiMo 等
- ⚙️ **灵活配置**：支持环境变量和配置文件

## 支持的 AI 提供商

| 提供商 | 说明 | 默认模型 |
|--------|------|----------|
| `openai` | OpenAI GPT-4o | gpt-4o |
| `anthropic` | Anthropic Claude | claude-3-5-sonnet-20241022 |
| `google` | Google Gemini | gemini-2.0-flash |
| `mimo` | 小米 MiMo | mimo-v2.5 |
| `custom` | 自定义 (OpenAI 兼容) | 用户配置 |

## 安装步骤

### 1. 复制技能文件

将以下文件复制到你的项目目录：

```
your-project/
├── .claude/
│   ├── skills/
│   │   └── vision.md            # 技能定义文件
│   └── settings.json           # 钩子配置（可选）
├── vision.js                   # AI 视觉识别脚本
├── configs/                    # 配置文件目录（可选）
│   ├── openai.json
│   ├── anthropic.json
│   ├── google.json
│   ├── mimo.json
│   └── custom.json
└── CLAUDE.md                   # 项目规则文件
```

### 2. 配置 AI 提供商

#### 方式一：环境变量（推荐）

```bash
# 设置提供商
export VISION_PROVIDER="openai"  # 或 anthropic, google, mimo, custom

# 设置 API Key
export VISION_API_KEY="your-api-key-here"

# 设置端点（可选，使用默认值）
export VISION_ENDPOINT="https://api.openai.com/v1/chat/completions"

# 设置模型（可选，使用默认值）
export VISION_MODEL="gpt-4o"
```

#### 方式二：配置文件

1. 在 `configs/` 目录中选择或创建配置文件
2. 编辑配置文件，填入你的 API Key 和其他配置
3. 使用 `--config` 参数指定配置文件：

```bash
node vision.js ./image.png "描述图片" --config ./configs/openai.json
```

### 3. 配置项目规则（可选）

在项目根目录创建 `CLAUDE.md` 文件，添加以下规则：

```markdown
# 项目规则

## 图片识别规则

**所有图片识别操作必须使用 vision 技能，禁止使用 Read 工具读取图片。**

当遇到以下情况时，调用 `vision` 技能：
- 用户要求查看、描述、分析任何图片文件（.png, .jpg, .jpeg, .gif, .webp, .bmp）
- 用户要求识别图片中的文字（OCR）
- 用户要求从截图中还原代码
- 用户要求分析图表、UI 设计、照片等

调用方式：
```bash
node "path/to/vision.js" "<图片路径>" "<提示语>" [--config <配置文件>]
```
```

### 4. 配置钩子（可选）

在 `.claude/settings.json` 中添加钩子，自动拦截 Read 工具的图片操作：

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read",
        "hooks": [
          {
            "type": "command",
            "command": "node \"${PROJECT_DIR}/hooks/validate-read.js\""
          }
        ]
      }
    ]
  }
}
```

同时需要复制 `hooks/validate-read.js` 文件到项目的 `hooks/` 目录。

## 使用方法

### 基本用法

```bash
# 识别图片内容
node vision.js ./image.png

# 识别图片中的文字
node vision.js ./screenshot.png "请识别图片中的所有文字"

# 分析图表
node vision.js ./chart.png "请分析这个图表的数据和趋势"

# 还原代码
node vision.js ./code-screenshot.png "请把图片中的代码还原成文本"
```

### 使用配置文件

```bash
# 使用 OpenAI 配置
node vision.js ./image.png "描述图片" --config ./configs/openai.json

# 使用 Anthropic 配置
node vision.js ./image.png "描述图片" --config ./configs/anthropic.json

# 使用自定义配置
node vision.js ./image.png "描述图片" --config ./configs/custom.json
```

### 在 Claude Code 中使用

配置完成后，当用户要求识别图片时，Claude Code 会自动调用 vision 技能。

## 配置说明

### 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `VISION_PROVIDER` | API 提供商 | `anthropic` |
| `VISION_API_KEY` | API 密钥 | 无（必须配置） |
| `VISION_ENDPOINT` | API 地址 | 根据提供商不同 |
| `VISION_MODEL` | 模型名称 | 根据提供商不同 |
| `VISION_MAX_TOKENS` | 最大输出 token 数 | `4096` |
| `VISION_TIMEOUT` | 请求超时时间 | `60000` |

### 配置文件格式

```json
{
  "provider": "openai",
  "apiKey": "your-api-key",
  "endpoint": "https://api.openai.com/v1/chat/completions",
  "model": "gpt-4o",
  "maxTokens": 4096,
  "timeout": 60000
}
```

### 配置优先级

配置优先级：**配置文件 > 环境变量 > 默认值**

- 如果同时设置了环境变量和配置文件，配置文件会覆盖环境变量
- 如果都没有设置，使用代码中的默认值

### 限制

- 最大文件大小：20MB
- 最大提示语长度：10000 字符
- 最大响应大小：10MB

### 支持的图片格式

- PNG
- JPG/JPEG
- GIF
- WebP
- BMP

## 常见问题

### 1. API Key 错误

**错误信息**：`❌ 错误: 未配置 API Key`

**解决方案**：配置环境变量或配置文件中的 API Key。

### 2. 图片格式不支持

**错误信息**：`invalid image format`

**解决方案**：确保图片格式为 PNG、JPG、JPEG、GIF、WebP 或 BMP。如果是其他格式，需要先转换格式。

### 3. 网络连接错误

**错误信息**：`connect ECONNREFUSED`

**解决方案**：检查网络连接和 API 地址是否正确。

### 4. 请求超时

**错误信息**：`请求超时`

**解决方案**：增加超时时间或检查网络连接。

## 示例配置

### OpenAI 配置

```json
{
  "provider": "openai",
  "apiKey": "sk-your-openai-api-key",
  "endpoint": "https://api.openai.com/v1/chat/completions",
  "model": "gpt-4o",
  "maxTokens": 4096,
  "timeout": 60000
}
```

### Anthropic 配置

```json
{
  "provider": "anthropic",
  "apiKey": "sk-ant-your-anthropic-api-key",
  "endpoint": "https://api.anthropic.com/v1/messages",
  "model": "claude-3-5-sonnet-20241022",
  "maxTokens": 4096,
  "timeout": 60000
}
```

### 小米 MiMo 配置

```json
{
  "provider": "mimo",
  "apiKey": "your-mimo-api-key",
  "endpoint": "https://token-plan-cn.xiaomimimo.com/anthropic/v1/messages",
  "model": "mimo-v2.5",
  "maxTokens": 4096,
  "timeout": 60000
}
```

### 自定义配置（OpenAI 兼容）

```json
{
  "provider": "custom",
  "apiKey": "your-api-key",
  "endpoint": "https://your-custom-api.com/v1/chat/completions",
  "model": "your-model-name",
  "maxTokens": 4096,
  "timeout": 60000
}
```

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
