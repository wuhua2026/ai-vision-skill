# AI 视觉识别技能包使用示例

## 基本用法

### 1. 识别图片内容

```bash
# 使用默认配置
node vision.js ./image.png

# 使用指定提供商
VISION_PROVIDER=openai node vision.js ./image.png
```

### 2. 识别图片中的文字（OCR）

```bash
node vision.js ./screenshot.png "请识别图片中的所有文字，按原始排版输出"
```

### 3. 分析图表

```bash
node vision.js ./chart.png "请分析这个图表的数据、趋势和关键信息"
```

### 4. 还原代码

```bash
node vision.js ./code-screenshot.png "请把图片中的代码完整还原成文本，保持原始格式"
```

### 5. 分析 UI 设计

```bash
node vision.js ./ui-design.png "请分析这个界面的布局、组件和交互设计"
```

### 6. 识别错误截图

```bash
node vision.js ./error-screenshot.png "请识别截图中的错误信息并分析可能的原因"
```

## 使用配置文件

### 使用 OpenAI 配置

```bash
node vision.js ./image.png "描述图片" --config ./configs/openai.json
```

### 使用 Anthropic 配置

```bash
node vision.js ./image.png "描述图片" --config ./configs/anthropic.json
```

### 使用 Google 配置

```bash
node vision.js ./image.png "描述图片" --config ./configs/google.json
```

### 使用小米 MiMo 配置

```bash
node vision.js ./image.png "描述图片" --config ./configs/mimo.json
```

### 使用自定义配置

```bash
node vision.js ./image.png "描述图片" --config ./configs/custom.json
```

## 在 Claude Code 中使用

### 场景 1：用户要求查看图片

**用户输入**：
```
帮我看看 screenshot.png 里是什么
```

**Claude Code 会自动调用**：
```bash
node vision.js ./screenshot.png "请详细描述这张图片的内容"
```

### 场景 2：用户要求识别图片文字

**用户输入**：
```
帮我识别 photo.jpg 中的文字
```

**Claude Code 会自动调用**：
```bash
node vision.js ./photo.jpg "请识别图片中的所有文字，按原始排版输出"
```

### 场景 3：用户要求分析图表

**用户输入**：
```
分析一下 chart.png 中的数据趋势
```

**Claude Code 会自动调用**：
```bash
node vision.js ./chart.png "请分析这个图表的数据、趋势和关键信息"
```

## 批量处理

### 批量识别多个图片

```bash
#!/bin/bash

# 批量识别当前目录下的所有 PNG 文件
for image in *.png; do
    echo "Processing: $image"
    node vision.js "$image" "请详细描述这张图片的内容"
    echo "---"
done
```

### 批量 OCR

```bash
#!/bin/bash

# 批量识别当前目录下所有 JPG 文件中的文字
for image in *.jpg; do
    echo "OCR: $image"
    node vision.js "$image" "请识别图片中的所有文字，按原始排版输出"
    echo "---"
done
```

## 高级用法

### 1. 使用环境变量配置

```bash
# 设置提供商
export VISION_PROVIDER="openai"

# 设置 API Key
export VISION_API_KEY="sk-your-openai-api-key"

# 设置自定义端点（如果使用其他平台）
export VISION_ENDPOINT="https://your-platform.com/v1/chat/completions"

# 设置自定义模型
export VISION_MODEL="gpt-4-vision-preview"

# 运行识别
node vision.js ./image.png
```

### 2. 在脚本中使用

```javascript
const { execSync } = require('child_process');

function recognizeImage(imagePath, prompt, provider) {
    const env = provider ? `VISION_PROVIDER=${provider}` : '';
    const cmd = `${env} node vision.js "${imagePath}" "${prompt || '请详细描述这张图片的内容'}"`;
    try {
        const result = execSync(cmd, { encoding: 'utf8' });
        return result;
    } catch (error) {
        console.error('识别失败:', error.message);
        return null;
    }
}

// 使用示例
const description = recognizeImage('./photo.png', '描述这张图片', 'openai');
console.log(description);
```

### 3. 集成到其他工具

```python
import subprocess
import os

def recognize_image(image_path, prompt="请详细描述这张图片的内容", provider=None):
    """使用 vision.js 识别图片"""
    env = os.environ.copy()
    if provider:
        env['VISION_PROVIDER'] = provider
    
    cmd = ["node", "vision.js", image_path, prompt]
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True, env=env)
        return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"识别失败: {e}")
        return None

# 使用示例
description = recognize_image("./photo.png", "识别图片中的文字", "openai")
print(description)
```

## 常见问题解答

### Q: 图片格式不支持怎么办？

A: 先转换图片格式：

```bash
# 使用 ImageMagick 转换
convert input.jp2 output.png

# 使用 Python 转换
python -c "from PIL import Image; Image.open('input.jp2').save('output.png')"
```

### Q: 如何提高识别精度？

A: 使用更具体的提示语：

```bash
# 不够具体
node vision.js ./image.png "描述图片"

# 更具体
node vision.js ./image.png "请详细描述这张图片的内容，包括：1) 图片类型（照片/截图/图表等）2) 主要元素 3) 文字内容 4) 颜色和布局"
```

### Q: 如何处理大图片？

A: 可以先压缩图片：

```bash
# 使用 ImageMagick 压缩
convert input.png -resize 1024x1024 compressed.png

# 使用 Python 压缩
python -c "from PIL import Image; Image.open('input.png').resize((1024, 1024)).save('compressed.png')"
```

### Q: 如何切换不同的 AI 提供商？

A: 通过环境变量或配置文件：

```bash
# 使用环境变量
export VISION_PROVIDER="openai"  # 或 anthropic, google, mimo, custom

# 使用配置文件
node vision.js ./image.png --config ./configs/openai.json
```

### Q: 配置优先级是什么？

A: 配置优先级从高到低：
1. 环境变量
2. 配置文件
3. 默认值
