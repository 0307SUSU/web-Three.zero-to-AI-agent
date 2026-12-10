/**
 * `logs` 是一个日志数组，每条日志有 `message` 字段。现在要过滤出 **`message` 非空**的日志（去掉空字符串和没填的）。
 * 请写出 `filter` 回调体里**返回的那个布尔表达式**—— 注意 K-004：回调返回的是条件判断（布尔），不是元素本身。
 */

const logs = [
    {
        message: 'Route planning started'
    },
    {
        message: ''
    },
    {
        message: 'Position confidence dropped'
    },
    {
        message: '    '
    },
    {
        message: 'No valid route found'
    }
]

const filterredlogs = logs.filter((log)=>{
    // 去掉空字符串和空格字符串该用什么方法？trim()方法,该方法怎么用？该方法会返回一个新字符串，该字符串会去掉字符串两端的空格
    return log.message.trim() !== '';
}) // [{message: 'Route planning started' },{message: 'Position confidence dropped'},{message: 'No valid route found'}]