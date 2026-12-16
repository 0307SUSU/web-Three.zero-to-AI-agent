/**
 * 1.1.6 同步 / 异步边界判断 · 业务时序题（2026-12-15）
 * 场景：汇总一份日志，同步先统计 error 数量；再用 setTimeout 模拟一次网络 I/O 回填在线数。
 * 考点：函数同步返回的那一刻，异步回填的字段还没生效；return 不等宏任务。
 * 对应口述点：return 不等任何异步回调；同步字段当场有值，异步字段仍是默认值。
 */

const logs = [
  { level: "info" },
  { level: "error" },
  { level: "warn" },
  { level: "error" },
];

function buildSummary(logs) {
  const summary = { errorCount: 0, onlineCount: null };
  // TODO（纯同步）：遍历 logs，把 level === "error" 的条数写入 summary.errorCount。
  //   只能用 for / for...of / 数组方法，不要在这里引入异步。
  for ( let i = 0; i < logs.length; i++){
    const level = logs[i].level;
    if(level === "error"){
      summary.errorCount++
    }
  }
  setTimeout(() => {
    summary.onlineCount = 42; // 模拟接口异步回填，宏任务，当前同步代码结束后才执行
  }, 0);

  return summary;
}

const summary = buildSummary(logs);

// 验收断言（在同步返回那一刻读取，宏任务回调尚未执行）：
// summary.errorCount === 2
// summary.onlineCount === null   ← 关键：return 那一刻 setTimeout 回调还没跑
console.log(summary);
