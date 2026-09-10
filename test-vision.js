#!/usr/bin/env node
/**
 * Vision.js 测试脚本
 * 用于 npm test 命令
 */

const { execSync } = require('child_process');
const fs = require('fs');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    passed++;
  } catch (e) {
    console.log(`✗ ${name}: ${e.message}`);
    failed++;
  }
}

console.log('🧪 运行测试...\n');

// 测试 1: 帮助信息
test('帮助信息输出正确', () => {
  const result = execSync('node vision.js --help', { encoding: 'utf8' });
  if (!result.includes('通用 AI 视觉识别脚本')) {
    throw new Error('缺少帮助信息');
  }
  if (!result.includes('openai')) {
    throw new Error('缺少提供商信息');
  }
  if (!result.includes('20MB')) {
    throw new Error('缺少限制说明');
  }
});

// 测试 2: 模块导出
test('模块导出完整', () => {
  const v = require('./vision.js');
  const expected = ['recognizeImage', 'PROVIDERS', 'loadConfig', 'mergeConfig', 'validateConfig', 'validateImageFile', 'getMimeType'];
  for (const key of expected) {
    if (!v[key]) {
      throw new Error(`缺少导出: ${key}`);
    }
  }
});

// 测试 3: 提供商配置
test('提供商配置正确', () => {
  const { PROVIDERS } = require('./vision.js');
  const providers = ['openai', 'anthropic', 'google', 'mimo', 'custom'];
  for (const p of providers) {
    if (!PROVIDERS[p]) {
      throw new Error(`缺少提供商: ${p}`);
    }
    // custom 提供商允许没有默认模型（用户需要自己配置）
    if (p !== 'custom' && !PROVIDERS[p].defaultModel) {
      throw new Error(`提供商 ${p} 缺少默认模型`);
    }
  }
});

// 测试 4: 模型名称更新
test('模型名称已更新', () => {
  const { PROVIDERS } = require('./vision.js');
  if (PROVIDERS.openai.defaultModel !== 'gpt-4o') {
    throw new Error(`OpenAI 模型错误: ${PROVIDERS.openai.defaultModel}`);
  }
  if (PROVIDERS.google.defaultModel !== 'gemini-2.0-flash') {
    throw new Error(`Google 模型错误: ${PROVIDERS.google.defaultModel}`);
  }
});

// 测试 5: 文件类型验证
test('拒绝不支持的文件类型', () => {
  fs.writeFileSync('test.txt', 'test');
  try {
    execSync('node vision.js test.txt', { encoding: 'utf8', stdio: 'pipe' });
    throw new Error('应该拒绝 .txt 文件');
  } catch (e) {
    if (!e.stderr || !e.stderr.includes('不支持的文件类型')) {
      throw new Error('错误信息不正确');
    }
  } finally {
    fs.unlinkSync('test.txt');
  }
});

// 测试 6: 文件存在性验证
test('拒绝不存在的文件', () => {
  try {
    execSync('node vision.js nonexistent.png', { encoding: 'utf8', stdio: 'pipe' });
    throw new Error('应该拒绝不存在的文件');
  } catch (e) {
    if (!e.stderr || !e.stderr.includes('文件不存在')) {
      throw new Error('错误信息不正确');
    }
  }
});

// 测试 7: 参数解析
test('拒绝 --config 无值', () => {
  fs.writeFileSync('test.png', Buffer.from([0x89, 0x50, 0x4E, 0x47]));
  try {
    execSync('node vision.js test.png --config', { encoding: 'utf8', stdio: 'pipe' });
    throw new Error('应该拒绝 --config 无值');
  } catch (e) {
    if (!e.stderr || !e.stderr.includes('--config 需要指定配置文件路径')) {
      throw new Error('错误信息不正确');
    }
  } finally {
    fs.unlinkSync('test.png');
  }
});

// 测试 8: hooks 文件存在
test('hooks 文件存在', () => {
  if (!fs.existsSync('hooks/validate-read.js')) {
    throw new Error('hooks/validate-read.js 不存在');
  }
});

// 测试 9: 配置文件格式
test('配置文件格式正确', () => {
  const configs = ['configs/example.json', 'configs/openai.json', 'configs/anthropic.json', 'configs/custom.json'];
  for (const config of configs) {
    if (!fs.existsSync(config)) {
      throw new Error(`${config} 不存在`);
    }
    const content = fs.readFileSync(config, 'utf8');
    const parsed = JSON.parse(content);
    if (!parsed.provider || !parsed.model) {
      throw new Error(`${config} 格式不正确`);
    }
  }
});

// 测试 10: 导出 validateEndpoint
test('导出 validateEndpoint', () => {
  const v = require('./vision.js');
  if (typeof v.validateEndpoint !== 'function') {
    throw new Error('缺少导出: validateEndpoint');
  }
});

// 测试 11: 拒绝内网地址（防 SSRF）
test('validateEndpoint 拒绝内网地址', () => {
  const { validateEndpoint } = require('./vision.js');
  const privateUrls = [
    'http://169.254.169.254/latest/meta-data',  // 云元数据端点
    'http://10.0.0.1/v1',
    'http://127.0.0.1:8080/v1',
    'http://192.168.1.1/v1',
    'http://172.16.0.1/v1',
    'http://localhost:11434/v1',
    'http://my-service.internal/v1',
    'http://[::1]:8080/v1',
  ];
  for (const url of privateUrls) {
    let rejected = false;
    try {
      validateEndpoint(url);
    } catch (e) {
      rejected = true;
      if (!e.message.includes('内网')) {
        throw new Error(`${url} 的错误信息未提及内网: ${e.message}`);
      }
    }
    if (!rejected) {
      throw new Error(`未拒绝内网地址: ${url}`);
    }
  }
});

// 测试 12: 放行公网地址
test('validateEndpoint 放行公网地址', () => {
  const { validateEndpoint } = require('./vision.js');
  validateEndpoint('https://api.openai.com/v1/chat/completions');
  validateEndpoint('https://api.anthropic.com/v1/messages');
  validateEndpoint('https://generativelanguage.googleapis.com/v1beta/models');
});

// 测试 13: 显式放行内网的环境变量开关
test('AI_VISION_ALLOW_PRIVATE=1 放行内网地址', () => {
  process.env.AI_VISION_ALLOW_PRIVATE = '1';
  try {
    const { validateEndpoint } = require('./vision.js');
    validateEndpoint('http://127.0.0.1:8080/v1');
    validateEndpoint('http://169.254.169.254/latest');
  } finally {
    delete process.env.AI_VISION_ALLOW_PRIVATE;
  }
});

// 测试 14: 无效 URL 仍报错
test('validateEndpoint 拒绝无效 URL', () => {
  const { validateEndpoint } = require('./vision.js');
  let rejected = false;
  try {
    validateEndpoint('not-a-valid-url');
  } catch (e) {
    rejected = true;
  }
  if (!rejected) {
    throw new Error('未拒绝无效 URL');
  }
});

// 测试结果
console.log('\n' + '='.repeat(40));
console.log(`\n📊 测试结果: ${passed} 通过, ${failed} 失败\n`);

if (failed > 0) {
  process.exit(1);
}
