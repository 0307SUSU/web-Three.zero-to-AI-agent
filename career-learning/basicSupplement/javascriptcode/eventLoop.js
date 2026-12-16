/**
 * 1.1.7 事件循环 / 宏任务 / 微任务 · 顺序预测题（2026-12-16）
 * 规则：先按"同步栈跑完 → 清空微任务 → 取一个宏任务 → 再清空微任务"推演，
 *       把预测顺序填进 expected，再跑 node 对照实际输出。
 * 队列归属：Promise.then / queueMicrotask → 微任务；setTimeout / setInterval → 宏任务。
 * 注意：在哪个任务里注册，决定它进哪一批队列；宏任务内部才注册的微任务，排在该宏任务之后。
 */

// 用例 1 · 基础
const out1 = [];
out1.push("1");
setTimeout(() => out1.push("2"), 0);
Promise.resolve().then(() => out1.push("3"));
out1.push("4");
// TODO: 填你预测的最终顺序，例如 ["1", "4", ...]
const expected1 = ["1","4","3","2"];

// 用例 2 · 嵌套：宏任务回调里再挂一个定时器和一个微任务
const out2 = [];
out2.push("1");
setTimeout(() => {
  out2.push("2");
  setTimeout(() => out2.push("x"), 0);
  Promise.resolve().then(() => out2.push("3"));
}, 0);
Promise.resolve().then(() => out2.push("4"));
out2.push("5");
// TODO: 填你预测的最终顺序
const expected2 = ["1","5","4","2","3","x"];

// 兜底：等所有宏任务跑完后，打印实际顺序与预测顺序对照
setTimeout(() => {
  console.log("用例1 实际:", out1, " 预测:", expected1);
  console.log("用例2 实际:", out2, " 预测:", expected2);
}, 20);
