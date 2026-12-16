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
// TODO: SYNC / ASYNC？依据信号： sync,map是数组的回调函数方法，没有延迟执行也没有挂载到异步执行队列不存在异步

// 片段 2
setTimeout(() => {
  pending.push(x);
}, 0);
// TODO: ASYNC 依据信号：宏任务，定时器是异步宏任务，会延迟执行，根据它的第二个参数决定多久之后执行

// 片段 3（注释掉避免真实发请求，只做判断）
// fetch("/api/logs").then(res => res.json());
// TODO: ASYNC 依据信号：微任务，fetch是接口请求方法，接口请求会等服务器返回结果，.then也是异步promise的方法，最终会返回新的promise，它是异步任务中的微任务

// 片段 4
for (const log of logs) {
  if (log.level === "error") n++;
}
// TODO: SYNC 依据信号：循环是同步任务，不会挂载到异步执行队列
