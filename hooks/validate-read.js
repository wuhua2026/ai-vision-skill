#!/usr/bin/env node
/**
 * Claude Code PreToolUse 钩子：拦截 Read 工具的图片操作
 *
 * 当 Read 工具尝试读取图片文件时，阻止操作并提示使用 vision 技能
 */

const fs = require("fs");
const path = require("path");

// 支持的图片扩展名
const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"];

// 读取 stdin 数据
const input = fs.readFileSync(0, "utf8");

try {
  const args = JSON.parse(input);
  const filePath = args?.tool_input?.file_path || "";

  if (filePath) {
    const ext = path.extname(filePath).toLowerCase();

    if (IMAGE_EXTENSIONS.includes(ext)) {
      // 输出 JSON，阻止 Read 操作
      console.log(
        JSON.stringify({
          decision: "block",
          reason: `图片文件请使用 vision 技能识别，运行: node "vision.js" "${filePath}"`,
        })
      );
      process.exit(0);
    }
  }

  // 非图片文件，允许 Read 操作
  console.log(JSON.stringify({ decision: "approve" }));
} catch (e) {
  // 解析失败，允许操作（安全降级）
  console.log(JSON.stringify({ decision: "approve" }));
}
