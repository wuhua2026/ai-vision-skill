# 项目规则

## 图片识别规则（重要）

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

提示语根据场景选择：
- 通用描述："请详细描述这张图片的内容"
- 代码还原："请把图片中的代码完整还原成文本，保持原始格式"
- 文字识别："请识别图片中的所有文字，按原始排版输出"
- 图表分析："请分析这个图表的数据、趋势和关键信息"
- 错误截图："请识别截图中的错误信息并分析可能的原因"

## API 配置

支持多种 AI 提供商，通过环境变量或配置文件设置：

### 环境变量配置

```bash
export VISION_PROVIDER="openai"  # 或 anthropic, google, mimo, custom
export VISION_API_KEY="your-api-key"
export VISION_ENDPOINT="https://api.openai.com/v1/chat/completions"
export VISION_MODEL="gpt-4o"
```

### 配置文件

使用 `--config` 参数指定 JSON 配置文件，参考 `configs/` 目录中的示例。

## 支持的提供商

- **openai**: OpenAI GPT-4o
- **anthropic**: Anthropic Claude
- **google**: Google Gemini
- **mimo**: 小米 MiMo
- **custom**: 自定义 (OpenAI 兼容格式)

## 限制

- 最大文件大小：20MB
- 最大提示语长度：10000 字符
- 最大响应大小：10MB
- 支持的图片格式：PNG、JPG、JPEG、GIF、WebP、BMP
