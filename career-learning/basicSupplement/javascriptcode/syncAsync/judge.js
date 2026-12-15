/**
 * 1.1.6 同步 / 异步边界判断 · 标注题（2026-12-15）
 * 规则：判断每段代码是同步还是异步，在 TODO 处写 SYNC 或 ASYNC，并写出依据信号；
 *       异步的再注明是宏任务还是微任务。
 * 信号清单：
 *   同步：for / for...of / while、数组方法（map/filter/reduce/forEach）、纯计算与变量读写。
 *   异步：setTimeout / setInterval（宏任务）、Promise/.then/.await、fetch/网络、文件 I/O、
 *         DOM 事件监听、queueMicrotask（微任务）。
 * 注意：回调 ≠ 异步。map/filter/forEach 的回调是同步回调；setTimeout/.then 的回调才是异步回调。
 */

const logs = [{ level: "error" }, { level: "info" }, { level: "error" }];
let pending = [];
let x = 1;
let n = 0;

// 片段 1
const doubled = logs.map(item => item * 2);
// TODO: SYNC / ASYNC？依据信号：

// 片段 2
setTimeout(() => {
  pending.push(x);
}, 0);
// TODO: SYNC / ASYNC？依据信号：宏任务 / 微任务？

// 片段 3（注释掉避免真实发请求，只做判断）
// fetch("/api/logs").then(res => res.json());
// TODO: SYNC / ASYNC？依据信号：宏任务 / 微任务？

// 片段 4
for (const log of logs) {
  if (log.level === "error") n++;
}
// TODO: SYNC / ASYNC？依据信号：
