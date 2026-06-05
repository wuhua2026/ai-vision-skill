# AI 视觉识别技能包 - 快速开始

## 5 分钟快速上手

### 步骤 1: 安装

#### 方式一：直接复制

将以下文件复制到你的项目目录：

```
your-project/
├── vision.js                   # AI 视觉识别脚本
├── .claude/
│   └── skills/
│       └── vision.md           # 技能定义文件
└── CLAUDE.md                   # 项目规则文件
```

#### 方式二：使用安装脚本

```bash
# Linux/macOS
chmod +x setup.sh
./setup.sh /path/to/your/project

# Windows
setup.bat C:\path\to\your\project
```

### 步骤 2: 配置 AI 提供商

选择一个 AI 提供商并配置：

#### OpenAI

```bash
export VISION_PROVIDER="openai"
export VISION_API_KEY="sk-your-openai-api-key"
```

#### Anthropic

```bash
export VISION_PROVIDER="anthropic"
export VISION_API_KEY="sk-ant-your-anthropic-api-key"
```

#### Google Gemini

```bash
export VISION_PROVIDER="google"
export VISION_API_KEY="your-google-api-key"
```

#### 小米 MiMo

```bash
export VISION_PROVIDER="mimo"
export VISION_API_KEY="your-mimo-api-key"
```

#### 自定义（OpenAI 兼容）

```bash
export VISION_PROVIDER="custom"
export VISION_API_KEY="your-api-key"
export VISION_ENDPOINT="https://your-api-endpoint.com/v1/chat/completions"
export VISION_MODEL="your-model-name"
```

### 步骤 3: 测试安装

```bash
# 查看帮助
node vision.js --help

# 测试识别（需要准备一张测试图片）
node vision.js ./test-image.png "描述这张图片"
```

### 步骤 4: 开始使用

#### 命令行使用

```bash
# 识别图片
node vision.js ./image.png

# 识别文字
node vision.js ./screenshot.png "请识别图片中的所有文字"

# 分析图表
node vision.js ./chart.png "请分析这个图表的数据"
```

#### 在 Claude Code 中使用

直接告诉 Claude Code 识别图片：

```
帮我看看 screenshot.png 里是什么
```

Claude Code 会自动调用 vision 技能进行识别。

## 使用配置文件

### 创建配置文件

在 `configs/` 目录中创建配置文件：

```json
{
  "provider": "openai",
  "apiKey": "sk-your-openai-api-key",
  "endpoint": "https://api.openai.com/v1/chat/completions",
  "model": "gpt-4-vision-preview",
  "maxTokens": 4096,
  "timeout": 60000
}
```

### 使用配置文件

```bash
node vision.js ./image.png "描述图片" --config ./configs/openai.json
```

## 常见配置示例

### OpenAI 配置

```bash
export VISION_PROVIDER="openai"
export VISION_API_KEY="sk-your-openai-api-key"
export VISION_MODEL="gpt-4-vision-preview"
```

### Anthropic 配置

```bash
export VISION_PROVIDER="anthropic"
export VISION_API_KEY="sk-ant-your-anthropic-api-key"
export VISION_MODEL="claude-3-5-sonnet-20241022"
```

### 小米 MiMo 配置

```bash
export VISION_PROVIDER="mimo"
export VISION_API_KEY="your-mimo-api-key"
export VISION_MODEL="mimo-v2.5"
```

## 故障排除

### 问题 1: "未配置 API Key"

**解决方案**：

```bash
export VISION_API_KEY="your-api-key-here"
```

### 问题 2: "不支持的提供商"

**解决方案**：

检查 `VISION_PROVIDER` 环境变量，支持的值：`openai`, `anthropic`, `google`, `mimo`, `custom`

### 问题 3: "图片格式不支持"

**解决方案**：

转换图片格式：

```bash
# 使用 ImageMagick
convert input.jp2 output.png

# 使用 Python
python -c "from PIL import Image; Image.open('input.jp2').save('output.png')"
```

### 问题 4: "网络连接错误"

**解决方案**：

检查网络连接和 API 地址：

```bash
# 测试网络连接
curl -I https://api.openai.com

# 检查 API 地址
echo $VISION_ENDPOINT
```

## 下一步

- 📖 查看 [README.md](README.md) 了解完整文档
- 📚 查看 [examples/usage-examples.md](examples/usage-examples.md) 了解更多用法
- 🐛 遇到问题？查看 [README.md](README.md) 的常见问题部分

## 获取帮助

- 查看 [README.md](README.md) 的常见问题部分
- 提交 GitHub Issue
- 查看 [examples/](examples/) 目录中的示例
