#!/usr/bin/env node
/**
 * 通用 AI 视觉识别脚本
 * 支持多种 AI 模型和平台
 *
 * 用法: node vision.js <图片路径> [提示语] [--config <配置文件>]
 *
 * 示例:
 *   node vision.js ./screenshot.png
 *   node vision.js ./photo.jpg "描述这张图片的内容"
 *   node vision.js ./code.png "把图片中的代码还原成文本" --config ./configs/openai.json
 */

const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");

// ==================== 常量定义 ====================
const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB
const MAX_RESPONSE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_PROMPT_LENGTH = 10000; // 最大 prompt 长度
const ALLOWED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"];

// ==================== 默认配置 ====================
const DEFAULT_CONFIG = {
  // API 提供商: "openai", "anthropic", "google", "mimo", "custom"
  provider: process.env.VISION_PROVIDER || "anthropic",

  // API Key
  apiKey: process.env.VISION_API_KEY || "",

  // API 地址
  endpoint: process.env.VISION_ENDPOINT || "",

  // 模型名称
  model: process.env.VISION_MODEL || "",

  // 最大输出 token 数
  maxTokens: parseInt(process.env.VISION_MAX_TOKENS, 10) || 4096,

  // 请求超时时间（毫秒）
  timeout: parseInt(process.env.VISION_TIMEOUT, 10) || 60000,
};

// ==================== 提供商配置 ====================
const PROVIDERS = {
  // OpenAI 兼容格式
  openai: {
    name: "OpenAI",
    defaultEndpoint: "https://api.openai.com/v1/chat/completions",
    defaultModel: "gpt-4o",
    headers: (apiKey) => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    }),
    formatRequest: (config, base64Data, mimeType, prompt) => ({
      model: config.model,
      max_tokens: config.maxTokens,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Data}`,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    }),
    parseResponse: (body) => {
      try {
        const json = JSON.parse(body);
        return json.choices?.[0]?.message?.content || JSON.stringify(json, null, 2);
      } catch (e) {
        return body;
      }
    },
  },

  // Anthropic 兼容格式
  anthropic: {
    name: "Anthropic",
    defaultEndpoint: "https://api.anthropic.com/v1/messages",
    defaultModel: "claude-3-5-sonnet-20241022",
    headers: (apiKey) => ({
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    }),
    formatRequest: (config, base64Data, mimeType, prompt) => ({
      model: config.model,
      max_tokens: config.maxTokens,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType,
                data: base64Data,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    }),
    parseResponse: (body) => {
      try {
        const json = JSON.parse(body);
        return json.content
          ?.filter((b) => b.type === "text")
          .map((b) => b.text)
          .join("\n") || JSON.stringify(json, null, 2);
      } catch (e) {
        return body;
      }
    },
  },

  // Google Gemini 兼容格式
  google: {
    name: "Google Gemini",
    defaultEndpoint: "https://generativelanguage.googleapis.com/v1beta/models",
    defaultModel: "gemini-2.0-flash",
    headers: (apiKey) => ({
      "Content-Type": "application/json",
    }),
    formatRequest: (config, base64Data, mimeType, prompt) => ({
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Data,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      ],
      generationConfig: {
        maxOutputTokens: config.maxTokens,
      },
    }),
    parseResponse: (body) => {
      try {
        const json = JSON.parse(body);
        return json.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(json, null, 2);
      } catch (e) {
        return body;
      }
    },
    buildUrl: (config) => {
      // 动态构建 URL，使用配置中的模型名称
      const baseUrl = config.endpoint.replace(/\/$/, '');
      const url = new URL(`${baseUrl}/${config.model}:generateContent`);
      url.searchParams.append("key", config.apiKey);
      return url.toString();
    },
  },

  // 小米 MiMo 兼容格式（复用 Anthropic 格式）
  mimo: {
    name: "小米 MiMo",
    defaultEndpoint: "https://token-plan-cn.xiaomimimo.com/anthropic/v1/messages",
    defaultModel: "mimo-v2.5",
    // 复用 Anthropic 的 headers、formatRequest、parseResponse
    headers: (apiKey) => ({
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    }),
    formatRequest: (config, base64Data, mimeType, prompt) => ({
      model: config.model,
      max_tokens: config.maxTokens,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType,
                data: base64Data,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    }),
    parseResponse: (body) => {
      try {
        const json = JSON.parse(body);
        return json.content
          ?.filter((b) => b.type === "text")
          .map((b) => b.text)
          .join("\n") || JSON.stringify(json, null, 2);
      } catch (e) {
        return body;
      }
    },
  },

  // 通用自定义格式（支持 OpenAI 兼容 API）
  custom: {
    name: "自定义",
    defaultEndpoint: "",
    defaultModel: "",
    headers: (apiKey) => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    }),
    formatRequest: (config, base64Data, mimeType, prompt) => ({
      model: config.model,
      max_tokens: config.maxTokens,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Data}`,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    }),
    parseResponse: (body) => {
      try {
        const json = JSON.parse(body);
        // 尝试多种响应格式
        return (
          json.choices?.[0]?.message?.content ||
          json.content?.[0]?.text ||
          json.candidates?.[0]?.content?.parts?.[0]?.text ||
          json.result ||
          JSON.stringify(json, null, 2)
        );
      } catch (e) {
        return body;
      }
    },
  },
};

// ==================== 工具函数 ====================

/**
 * 获取图片 MIME 类型
 * @param {string} filePath - 文件路径
 * @returns {string} MIME 类型
 * @throws {Error} 不支持的文件类型
 */
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mimeMap = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".bmp": "image/bmp",
  };

  if (!mimeMap[ext]) {
    throw new Error(
      `不支持的文件类型: ${ext || "(无扩展名)"}\n支持的类型: ${ALLOWED_EXTENSIONS.join(", ")}`
    );
  }

  return mimeMap[ext];
}

/**
 * 验证图片文件
 * @param {string} filePath - 文件路径
 * @throws {Error} 文件不存在、类型不支持或大小超限
 */
function validateImageFile(filePath) {
  const resolvedPath = path.resolve(filePath);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`文件不存在: ${resolvedPath}`);
  }

  // 检查文件扩展名
  getMimeType(resolvedPath); // 会在不支持时抛出错误

  // 检查文件大小
  const stats = fs.statSync(resolvedPath);
  if (stats.size === 0) {
    throw new Error(`文件为空: ${resolvedPath}`);
  }
  if (stats.size > MAX_FILE_SIZE) {
    const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
    const maxSizeMB = (MAX_FILE_SIZE / 1024 / 1024).toFixed(0);
    throw new Error(`文件太大: ${sizeMB}MB，最大支持 ${maxSizeMB}MB`);
  }

  return resolvedPath;
}

/**
 * 判断主机名是否指向私有/内网地址
 * @param {string} host - URL 的 hostname（已转小写）
 * @returns {boolean} 是否为内网地址
 */
function isPrivateHost(host) {
  // 本机与内网保留域名
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }

  // IPv6 字面量：回环、唯一本地地址（fc00::/7）、链路本地（fe80::/10）
  // URL hostname 对 IPv6 返回带方括号的形式（如 [::1]），需先去除
  if (host.includes(":")) {
    const h = host.replace(/^\[|\]$/g, "");
    return (
      h === "::1" ||
      h === "::" ||
      h.startsWith("fc") ||
      h.startsWith("fd") ||
      h.startsWith("fe8") ||
      h.startsWith("fe9") ||
      h.startsWith("fea") ||
      h.startsWith("feb")
    );
  }

  // IPv4 字面量：回环 / 私网段 / 链路本地 / 未指定地址
  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (m) {
    const [a, b] = [parseInt(m[1], 10), parseInt(m[2], 10)];
    if (a === 127 || a === 10 || a === 0) return true;
    if (a === 192 && b === 168) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 169 && b === 254) return true;
  }
  return false;
}

/**
 * 验证端点 URL
 * @param {string} url - URL 字符串
 * @throws {Error} 不安全或无效的 URL
 */
function validateEndpoint(url) {
  if (!url) return;

  let parsed;
  try {
    parsed = new URL(url);
  } catch (e) {
    throw new Error(`无效的端点 URL: ${url}`);
  }

  if (parsed.protocol === "http:") {
    console.warn(`⚠️  警告: 使用 HTTP 明文传输，API Key 和图片数据可能被窃听`);
    console.warn(`   建议使用 HTTPS: ${url.replace("http://", "https://")}`);
  }

  // 拦截指向内网的请求（如云元数据端点 169.254.169.254）。
  // 本地网关等场景可通过环境变量 AI_VISION_ALLOW_PRIVATE=1 显式放行。
  const host = parsed.hostname.toLowerCase();
  if (isPrivateHost(host) && process.env.AI_VISION_ALLOW_PRIVATE !== "1") {
    throw new Error(
      `拒绝请求内网地址: ${host}（防止 SSRF；如确需本地网关，请设置环境变量 AI_VISION_ALLOW_PRIVATE=1）`
    );
  }
}

/**
 * 加载配置文件
 * @param {string} configPath - 配置文件路径
 * @returns {Object} 配置对象
 */
function loadConfig(configPath) {
  if (!configPath) return {};

  try {
    const fullPath = path.resolve(configPath);
    if (!fs.existsSync(fullPath)) {
      console.warn(`⚠️  配置文件不存在: ${fullPath}`);
      return {};
    }
    const content = fs.readFileSync(fullPath, "utf8");
    return JSON.parse(content);
  } catch (e) {
    console.warn(`⚠️  加载配置文件失败: ${e.message}`);
    return {};
  }
}

/**
 * 合并配置（文件配置覆盖环境变量，环境变量覆盖默认值）
 * @param {Object} fileConfig - 文件配置
 * @returns {Object} 合并后的配置
 */
function mergeConfig(fileConfig) {
  // 优先级: 文件配置 > 环境变量 > 默认值
  // DEFAULT_CONFIG 已经读取了环境变量
  // 文件配置覆盖 DEFAULT_CONFIG
  return { ...DEFAULT_CONFIG, ...fileConfig };
}

/**
 * 验证配置
 * @param {Object} config - 配置对象
 * @returns {Object} 验证后的配置
 * @throws {Error} 配置无效
 */
function validateConfig(config) {
  const provider = PROVIDERS[config.provider];
  if (!provider) {
    throw new Error(`不支持的提供商: ${config.provider}\n支持的提供商: ${Object.keys(PROVIDERS).join(", ")}`);
  }

  if (!config.apiKey) {
    throw new Error(
      "未配置 API Key\n" +
      "请通过以下方式之一配置:\n" +
      "  1. 设置环境变量: export VISION_API_KEY=\"your-api-key\"\n" +
      "  2. 在配置文件中指定: { \"apiKey\": \"your-api-key\" }"
    );
  }

  // 设置默认值
  if (!config.endpoint) {
    config.endpoint = provider.defaultEndpoint;
  }
  if (!config.model) {
    config.model = provider.defaultModel;
  }

  // 验证端点 URL
  validateEndpoint(config.endpoint);

  return config;
}

/**
 * 发送 HTTP 请求
 * @param {string} url - 请求 URL
 * @param {Object} options - 请求选项
 * @param {string} body - 请求体
 * @param {number} timeout - 超时时间
 * @returns {Promise<string>} 响应内容
 */
function sendRequest(url, options, body, timeout) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const isHttps = parsedUrl.protocol === "https:";
    const client = isHttps ? https : http;

    const reqOptions = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (isHttps ? 443 : 80),
      path: parsedUrl.pathname + parsedUrl.search,
      method: "POST",
      headers: {
        ...options.headers,
        "Content-Length": Buffer.byteLength(body),
      },
      timeout: timeout,
    };

    const req = client.request(reqOptions, (res) => {
      let data = "";
      let responseSize = 0;

      res.on("data", (chunk) => {
        responseSize += chunk.length;
        if (responseSize > MAX_RESPONSE_SIZE) {
          req.destroy();
          reject(new Error(`响应内容过大: 超过 ${(MAX_RESPONSE_SIZE / 1024 / 1024).toFixed(0)}MB 限制`));
          return;
        }
        data += chunk;
      });

      res.on("end", () => {
        if (res.statusCode !== 200) {
          // 截断过长的错误信息
          const errorBody = data.length > 1000 ? data.substring(0, 1000) + "..." : data;
          reject(new Error(`API 返回错误 (HTTP ${res.statusCode}):\n${errorBody}`));
          return;
        }
        resolve(data);
      });

      // 处理响应流错误
      res.on("error", (err) => {
        reject(new Error(`响应流错误: ${err.message}`));
      });
    });

    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error(`请求超时 (${timeout}ms)`));
    });

    req.write(body);
    req.end();
  });
}

// ==================== 主函数 ====================

/**
 * 执行视觉识别
 * @param {string} imagePath - 图片路径
 * @param {string} prompt - 提示语
 * @param {string} configPath - 配置文件路径
 * @returns {Promise<string>} 识别结果
 */
async function recognizeImage(imagePath, prompt, configPath) {
  // 验证图片文件（在加载配置之前，这样用户能更快看到文件错误）
  const resolvedPath = validateImageFile(imagePath);

  // 加载并合并配置
  const fileConfig = loadConfig(configPath);
  const config = mergeConfig(fileConfig);
  validateConfig(config);

  const provider = PROVIDERS[config.provider];
  const mimeType = getMimeType(resolvedPath);
  const base64Data = fs.readFileSync(resolvedPath).toString("base64");
  const defaultPrompt = "请详细描述这张图片的内容。如果图片中包含代码，请还原成文本。";

  // 验证 prompt 长度
  const finalPrompt = prompt || defaultPrompt;
  if (finalPrompt.length > MAX_PROMPT_LENGTH) {
    throw new Error(`提示语过长: ${finalPrompt.length} 字符，最大支持 ${MAX_PROMPT_LENGTH} 字符`);
  }

  // 格式化请求
  const requestBody = provider.formatRequest(config, base64Data, mimeType, finalPrompt);
  const body = JSON.stringify(requestBody);

  // 构建 URL
  let url = config.endpoint;
  if (provider.buildUrl) {
    url = provider.buildUrl(config);
  }

  // 构建请求头
  const headers = provider.headers(config.apiKey);

  // 发送请求
  const response = await sendRequest(url, { headers }, body, config.timeout);

  // 解析响应
  return provider.parseResponse(response);
}

/**
 * 显示帮助信息
 */
function showHelp() {
  console.log(`
通用 AI 视觉识别脚本
====================

用法: node vision.js <图片路径> [提示语] [--config <配置文件>]

示例:
  node vision.js ./screenshot.png
  node vision.js ./photo.jpg "描述这张图片的内容"
  node vision.js ./code.png "还原图片中的代码" --config ./configs/openai.json

支持的提供商:
  openai      - OpenAI (GPT-4o)
  anthropic   - Anthropic (Claude)
  google      - Google (Gemini)
  mimo        - 小米 MiMo
  custom      - 自定义 (OpenAI 兼容格式)

环境变量:
  VISION_PROVIDER   - API 提供商 (默认: anthropic)
  VISION_API_KEY    - API 密钥
  VISION_ENDPOINT   - API 地址
  VISION_MODEL      - 模型名称
  VISION_MAX_TOKENS - 最大输出 token 数 (默认: 4096)
  VISION_TIMEOUT    - 请求超时时间 (默认: 60000ms)

配置文件:
  使用 --config 参数指定 JSON 配置文件，格式如下:
  {
    "provider": "openai",
    "apiKey": "your-api-key",
    "endpoint": "https://api.openai.com/v1/chat/completions",
    "model": "gpt-4o",
    "maxTokens": 4096,
    "timeout": 60000
  }

支持的图片格式:
  PNG, JPG/JPEG, GIF, WebP, BMP

限制:
  - 最大文件大小: 20MB
  - 最大提示语长度: 10000 字符
  - 最大响应大小: 10MB
`);
}

/**
 * 解析命令行参数
 * @param {string[]} args - 命令行参数数组
 * @returns {Object} 解析结果
 */
function parseArgs(args) {
  let imagePath = null;
  let prompt = null;
  let configPath = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--config") {
      if (i + 1 < args.length && !args[i + 1].startsWith("--")) {
        configPath = args[++i];
      } else {
        throw new Error("--config 需要指定配置文件路径");
      }
    } else if (args[i] === "--help" || args[i] === "-h") {
      showHelp();
      process.exit(0);
    } else if (!imagePath) {
      imagePath = args[i];
    } else if (!prompt) {
      prompt = args[i];
    }
  }

  return { imagePath, prompt, configPath };
}

/**
 * 主入口
 */
async function main() {
  const args = process.argv.slice(2);

  // 显示帮助
  if (args.length === 0) {
    showHelp();
    process.exit(0);
  }

  // 解析参数
  let imagePath, prompt, configPath;
  try {
    ({ imagePath, prompt, configPath } = parseArgs(args));
  } catch (e) {
    console.error(`❌ 参数错误: ${e.message}`);
    process.exit(1);
  }

  if (!imagePath) {
    console.error("❌ 错误: 请指定图片路径");
    process.exit(1);
  }

  // 显示信息（使用合并后的配置，但不重复加载）
  const fileConfig = loadConfig(configPath);
  const config = mergeConfig(fileConfig);
  const providerName = PROVIDERS[config.provider]?.name || config.provider;

  console.error(`📷 图片: ${path.resolve(imagePath)}`);
  console.error(`💬 提示: ${prompt || "(默认)"}`);
  console.error(`🤖 提供商: ${providerName}`);
  console.error(`🔧 模型: ${config.model || "(默认)"}`);
  console.error("---");

  try {
    const result = await recognizeImage(imagePath, prompt, configPath);
    console.log(result);
  } catch (err) {
    console.error(`❌ 识别失败: ${err.message}`);
    process.exit(1);
  }
}

// 导出函数供外部使用
module.exports = {
  recognizeImage,
  PROVIDERS,
  loadConfig,
  mergeConfig,
  validateConfig,
  validateImageFile,
  validateEndpoint,
  getMimeType,
};

// 如果直接运行则执行 main
if (require.main === module) {
  main();
}
