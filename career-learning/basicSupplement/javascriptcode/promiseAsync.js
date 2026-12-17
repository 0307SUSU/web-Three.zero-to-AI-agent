/**
 * 1.1.8 Promise / async-await 恢复时机 · 手写题（2026-12-17）
 * 规则：TODO 处本人手写，不看笔记、不靠 AI 生成解法；样本与预期已给。
 * 对应口述点：async 返回 Promise；await 暂停/恢复；链式 then 传值；try/catch 接 reject。
 */

// 题 1 · async 取值：写一个 async 函数 doubleAsync，接收 n，返回 n * 2。
// 注意：async 函数 return 的原始值会被自动包成 Promise。
// TODO: 定义 doubleAsync(n)，函数体返回 n * 2
async function doubleAsync(n){
  return n * 2
}
// 题 2 · 链式传递：基于 doubleAsync(4) 用 .then 把结果再 ×3，交给 chain。
// TODO: 补全 .then 回调，return 上一步结果 ×3
const chain = doubleAsync(4).then(v => {
  // TODO
  return v * 3
});

// 题 3 · 错误处理：failAsync 内部抛出 Error("boom")；在 main 的 try/catch 里接住。
async function failAsync() {
  // TODO: throw new Error("boom")
  throw new Error("boom");
}

async function main() {
  const r1 = await doubleAsync(4); // 预期 8
  const r2 = await chain;          // 预期 24
  let caught = null;
  try {
    await failAsync();
  } catch (e) {
    // TODO: 把错误信息存到 caught（取 e.message）
    caught = e.message;
  }
  console.log({ r1, r2, caught });
}

main();
