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