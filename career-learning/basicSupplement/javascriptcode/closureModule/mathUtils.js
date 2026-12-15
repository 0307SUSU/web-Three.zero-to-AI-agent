/**
 * 1.1.5 模块 · 被导出方（2026-12-15）
 * 规则：TODO 处的导出语法与函数实现本人手写，不看笔记、不靠 AI 生成解法。
 * 对应口述点：命名导出、默认导出、一个文件只能有一个默认导出。
 */

// 题 1 · 命名导出：加法，返回两数之和
// TODO: 用命名导出导出 add
export function add(a, b) {
  // TODO: 返回 a + b
  return a + b
}

// 题 2 · 命名导出：翻倍，返回 x 的 2 倍
// TODO: 用命名导出导出 double
export function double(x) {
  // TODO: 返回 x * 2
  return x * 2
}

// 题 3 · 默认导出：三倍，返回 x 的 3 倍
// TODO: 用默认导出导出 triple（注意：默认导出只能有一个）
export default function triple(x) {
  // TODO: 返回 x * 3
  return x * 3
}
