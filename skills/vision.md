---
name: vision
description: 使用 AI 模型进行图片识别，支持多种 AI 提供商
user-invocable: true
---

# AI 视觉识别技能

当需要识别、分析、描述任何图片时，使用此技能替代默认的 Read 工具。

## 触发条件

以下情况应使用此技能：
- 用户要求查看、描述、分析图片内容
- 用户要求识别图片中的文字（OCR）
- 用户要求从截图中还原代码
- 用户要求分析图表、UI 设计、照片等
- 任何涉及图片理解的任务

## 执行步骤

1. 接收用户提供的图片路径
2. 确定用户想要的分析类型（默认为"详细描述图片内容"）
3. 运行以下命令调用 AI 视觉识别：

```bash
node "path/to/vision.js" "<图片路径>" "<提示语>" [--config <配置文件>]
```

4. 将返回结果展示给用户

## 提示语模板

根据用户意图选择合适的提示语：

| 场景 | 提示语 |
|------|--------|
| 通用描述 | "请详细描述这张图片的内容" |
| 代码还原 | "请把图片中的代码完整还原成文本，保持原始格式" |
| 文字识别 | "请识别图片中的所有文字，按原始排版输出" |
| 图表分析 | "请分析这个图表的数据、趋势和关键信息" |
| UI 分析 | "请分析这个界面的布局、组件和交互设计" |
| 错误截图 | "请识别截图中的错误信息并分析可能的原因" |
| 自定义 | 使用用户提供的原始提示语 |

## 支持的 AI 提供商

| 提供商 | 说明 | 默认模型 |
|--------|------|----------|
| openai | OpenAI GPT-4o | gpt-4o |
| anthropic | Anthropic Claude | claude-3-5-sonnet-20241022 |
| google | Google Gemini | gemini-2.0-flash |
| mimo | 小米 MiMo | mimo-v2.5 |
| custom | 自定义 (OpenAI 兼容) | 用户配置 |

## 配置说明

### 方式一：环境变量（推荐）

```bash
export VISION_PROVIDER="openai"  # 或 anthropic, google, mimo, custom
export VISION_API_KEY="your-api-key"
export VISION_ENDPOINT="https://api.openai.com/v1/chat/completions"
export VISION_MODEL="gpt-4o"
export VISION_MAX_TOKENS=4096
export VISION_TIMEOUT=60000
```

### 方式二：配置文件

使用 `--config` 参数指定 JSON 配置文件：

```bash
node vision.js ./image.png "描述图片" --config ./configs/openai.json
```

配置文件格式：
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

## 注意事项

- 如果图片路径不存在，提示用户检查路径
- 如果用户没有特别说明分析类型，默认使用"详细描述图片内容"
- 支持的图片格式：PNG、JPG、JPEG、GIF、WebP、BMP
- 配置优先级：配置文件 > 环境变量 > 默认值
- 最大文件大小限制：20MB
- 最大提示语长度：10000 字符
