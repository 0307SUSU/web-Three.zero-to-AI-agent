/**
 * `logs` 是一个日志数组，每条日志有 `message` 字段。现在要过滤出 **`message` 非空**的日志（去掉空字符串和没填的）。
 * 请写出 `filter` 回调体里**返回的那个布尔表达式**—— 注意 K-004：回调返回的是条件判断（布尔），不是元素本身。
 */

const logs = [
    {
        message: 'Route planning started',
        level: 'error'
    },
    {
        message: '',
        level: 'warning'
    },
    {
        message: 'Position confidence dropped',
        level: 'info'
    },
    {
        message: '    ',
        level: 'sucoces'
    },
    {
        message: 'No valid route found',
        level: 'all'
    }
]

const filteredlogs = logs.filter((log)=>{
    // 去掉空字符串和空格字符串该用什么方法？trim()方法,该方法怎么用？该方法会返回一个新字符串，该字符串会去掉字符串两端的空格
    return log.message.trim() !== '';
}) // [{message: 'Route planning started' },{message: 'Position confidence dropped'},{message: 'No valid route found'}]

/**
 * 假设现在换一批数据：元素类型是 `{ name: string | undefined; age: number }`，要过滤出 **`name` 有内容**的项。
 * 这时候 `name` 可能是 `undefined`，不再是 "必填 string"。回调表达式该怎么写？直接照抄 `item.name.trim() !== ''` 会不会有风险，风险是什么？
 */

const data = [
    { name: '张三', age: 18 },
    { name: undefined, age: 20 },
    { name: '  ', age: 22 },
    { name: '', age: 18 }
]

const filtereddata = data.filter((item)=>{
    // 先筛出要过滤的条件：name有可能是undefined或字符串，字符串还是原来的过滤掉空的和未填的，在此之上需要同时过滤掉undefined。判断name是不是undefined的方法有哪些？
    return item.name != null &&item.name.trim() !== '';
})

// reduce

const errorCount = logs.reduce((acc, log) => {
    // ① acc：累加器，当前已经累计到的数量
    // ② log：当前遍历到的这一条日志
    // ③ 这里要返回更新后的 acc
    if (log.level === 'error') {
        return acc + 1;
    } else {
        return acc;
    }
  }, 0); // ④ 初始值：计数从 0 开始


  /**
   * 需求：把所有 `level === "error"` 日志的 `message` 收集成一个字符串数组 `errorMessages`。
数据仍是 `logs: SimulationLog[]`，`message` 是 string。
   */
  

const errorMessages = logs.reduce((acc, log) => {
return log.level === 'error' ? [...acc, log.message] : acc;
}, [])

/* ============================================================
 * 1.1.3 闭卷摸底 · 五道题（2026-12-14）
 * 规则：TODO 处的实现全部本人手写，不看笔记、不靠 AI 生成解法。
 * 样本数据与预期结果已给；写完由豆包跑验收核对。
 * ============================================================ */

const sampleLogs = [
  { message: 'Route planning started', level: 'info' },
  { message: '', level: 'info' },
  { message: 'Position confidence dropped', level: 'warning' },
  { message: '    ', level: 'warning' },
  { message: 'No valid route found', level: 'error' },
  { message: 'Motor overheat', level: 'error' },
]

// 题 1 · map（一对一，长度不变）
// 需求：把每条 message 转成大写，得到新字符串数组；长度必须与 sampleLogs 相等
//       （map 不筛选，空串、纯空格消息也照样保留）。
// 预期（6 条）：'ROUTE PLANNING STARTED'、''、'POSITION CONFIDENCE DROPPED'、'    '、'NO VALID ROUTE FOUND'、'MOTOR OVERHEAT'
// TODO: const upperMessages = sampleLogs.map((log) => { ... })
const upperMessages = sampleLogs.map((log)=>{
    return log.message.toUpperCase();
})

// 题 2 · filter（筛选，回调返回布尔）
// 需求：筛出 level === 'error' 的条目，返回新数组。
// 预期：2 条（第 5、6 条）
// TODO: const errorLogs = sampleLogs.filter((log) => { ... })
const errorLogs = sampleLogs.filter((log)=>{
    return log.level === 'error';
})

// 题 3 · reduce（多对一 · 计数，初始值 0）
// 需求：统计 error 日志条数。
// 预期：2
// TODO: const sampleErrorCount = sampleLogs.reduce((acc, log) => { ... }, 0)
const sampleErrorCount = sampleLogs.reduce((acc,log)=>{
    return log.level === 'error' ? acc+= 1 : acc;
},0)

// 题 4 · forEach（副作用，无返回值，往外部数组累计）
// 需求：把去空格后非空的 message 收集进 nonEmptyMessages。
// 预期（4 条）：'Route planning started'、'Position confidence dropped'、'No valid route found'、'Motor overheat'
const nonEmptyMessages = []
// TODO: sampleLogs.forEach((log) => { ... })
sampleLogs.forEach((log)=>{
    if(log.message.trim() !== ''){
        nonEmptyMessages.push(log.message);
    }
})


// 题 5 · for...of（可中断循环）
// 需求：找到第一条 level === 'error' 的日志，记下它的 message，找到就 break；没有则保持 null。
// 预期：'No valid route found'
let firstErrorMessage = null
// TODO: for (const log of sampleLogs) { ... break }
for (const log of sampleLogs){
    if(log.level === 'error'){
        firstErrorMessage = log.message;
        break;
    }
}