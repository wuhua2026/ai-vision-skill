# Changelog

All notable changes to the AI 视觉识别技能包 will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] - 2026-09-10

### Security
- `validateEndpoint` 新增内网地址拦截（防 SSRF）：拒绝回环、私网段（10/172.16-31/192.168）、链路本地（含云元数据端点 169.254.169.254）、`localhost` / `*.internal` / `*.local` 及 IPv6 本地地址
- 本地网关等合法场景可通过环境变量 `AI_VISION_ALLOW_PRIVATE=1` 显式放行
- `validateEndpoint` 加入 `module.exports`，便于测试与集成方校验端点

### Added
- 补齐 README 引用的配置模板：`configs/openai.json`、`configs/anthropic.json`、`configs/custom.json`
- 新增 5 个测试用例：内网拦截、公网放行、环境变量开关、无效 URL、导出检查（14/14）

### Fixed
- `package.json` 版本号与 Release 同步（1.0.1 → 1.0.2）

## [1.0.1] - 2026-06-05

### Security Fixes
- 修复 settings.json 钩子中的命令注入漏洞，将内联 node -e 代码移到单独的 hooks/validate-read.js 文件
- 添加文件扩展名验证，防止任意文件读取
- 添加文件大小限制（20MB），防止内存耗尽
- 添加响应大小限制（10MB），防止恶意响应攻击
- 添加 HTTP 明文传输警告
- 修复 Google 提供商 API Key 在 URL 中暴露的问题

### Bug Fixes
- 修复 parseInt 缺少基数参数的问题
- 修复未知文件扩展名静默默认为 PNG 的问题，现在会抛出错误
- 修复 --config 参数解析不健壮的问题
- 为所有 parseResponse 函数添加 try-catch 错误处理
- 修复配置优先级文档与代码不一致的问题（配置文件 > 环境变量 > 默认值）
- 修复配置重复加载导致警告显示两次的问题

### Improvements
- 更新过时的模型名称：OpenAI gpt-4-vision-preview -> gpt-4o，Google gemini-pro-vision -> gemini-2.0-flash
- 修复 Google 配置中 endpoint 和 model 字段不一致的问题
- 添加 prompt 长度验证（最大 10000 字符）
- 添加端点 URL 验证
- 改进错误信息，提供更详细的指导
- 添加 validateImageFile 和 getMimeType 函数导出

### Documentation
- 修复配置优先级文档错误
- 更新所有文档中的过时模型名称
- 添加限制说明（文件大小、prompt 长度、响应大小）
- 更新钩子配置文档，使用新的安全脚本

## [1.0.0] - 2026-06-05

### Added
- 初始版本发布
- 通用 AI 视觉识别脚本 (vision.js)
- 支持多种 AI 提供商：OpenAI、Anthropic、Google、小米 MiMo、自定义
- Claude Code 技能定义文件 (skills/vision.md)
- 项目规则文件 (CLAUDE.md)
- 钩子配置文件 (settings.json)
- 安装脚本 (setup.sh/setup.bat)
- 测试脚本 (test.sh/test.bat)
- 配置文件示例 (configs/)
- 使用示例文档 (examples/usage-examples.md)
- README 文档
- MIT 许可证

### Features
- 支持多种图片格式：PNG、JPG、JPEG、GIF、WebP、BMP
- 支持多种识别场景：通用描述、OCR、图表分析、代码还原、UI 分析
- 支持环境变量和配置文件两种配置方式
- 自动拦截 Read 工具的图片操作，提示使用 vision 技能
- 跨平台支持：Linux、macOS、Windows
- 灵活的提供商配置，支持自定义 OpenAI 兼容 API

### Technical Details
- 支持 OpenAI、Anthropic、Google、小米 MiMo 等多种 API 格式
- 基于 Node.js 实现，无额外依赖
- 配置优先级：配置文件 > 环境变量 > 默认值
- 支持请求超时配置
- 完善的错误处理和提示信息
