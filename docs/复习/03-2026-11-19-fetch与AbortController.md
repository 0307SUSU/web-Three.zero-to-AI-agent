[← 返回复习索引](../复习文档.md)

# 2026-11-19：fetch 与 AbortController（续）

## 四、fetch 与 AbortController 基础

### 1. AbortController 是什么

`AbortController` 是浏览器和 Node.js 提供的标准 Web API，不属于 React、Vue、Axios 或某个后端框架。

它解决的问题是：

> 向一个可取消的异步操作发送“停止”信号。

常见的可取消操作包括：

- `fetch` 网络请求；
- 某些事件监听器；
- 支持 `AbortSignal` 的第三方库；
- Node.js 中支持 `signal` 选项的异步 API。

它不是请求本身，也不是 Promise。它只负责创建和管理取消信号。

### 2. 两个核心对象

```ts
const controller = new AbortController();
const signal = controller.signal;
```

- `controller`：控制器，负责产生取消动作；
- `signal`：信号对象，负责让异步操作观察是否发生取消。

可以把它们理解为一个广播装置：

```text
controller（广播按钮）
    ↓ 产生取消
signal（广播接收状态）
    ↓ 被异步操作监听
fetch / 自定义异步任务
```

调用：

```ts
controller.abort();
```

之后：

```ts
controller.signal.aborted === true;
```

已经取消的控制器不能重新恢复。下一次请求应创建新的 `AbortController`。

### 3. 为什么需要两个对象

如果只有一个对象，调用方既能取消，又可能误读或修改内部状态。

把能力拆开后：

- `controller.abort()`：只有掌握控制器的一方能发出取消；
- `controller.signal`：异步操作只能读取或监听信号，不能主动调用 `abort()`。

这体现了“最小权限”原则：

> 负责执行请求的代码只需要知道“是否被取消”，不需要获得“取消其他请求”的能力。

因此 `fetch` 接收的是只读性质的 `signal`，而不是整个 `controller`。

### 4. AbortSignal 的关键属性

#### `signal.aborted`

表示信号是否已经被取消：

```ts
signal.aborted; // false
controller.abort();
signal.aborted; // true
```

这个状态一旦变为 `true`，控制器就不能恢复。

#### `abort` 事件

调用 `controller.abort()` 时，`signal` 会发出一次 `abort` 事件：

```ts
signal.addEventListener(
  "abort",
  () => {
    console.log("任务收到取消通知");
  },
  { once: true },
);
```

支持取消的异步 API 本质上会监听这个信号，或者主动检查 `signal.aborted`。

#### `signal.reason`

保存取消原因：

```ts
controller.abort(new Error("查询条件已经变化"));
console.log(signal.reason);
```

未提供原因时，运行环境通常会生成一个名为 `AbortError` 的错误对象。

### 5. `abort()` 并不直接理解所有异步操作

这是最重要的一点：

> `AbortController` 本身不会自动终止任意函数，异步操作必须主动支持取消。

例如，普通的 `setTimeout` 不理解 `signal`。如果希望定时任务可以取消，必须自己完成三件事：

1. 监听 `signal` 的 `abort` 事件；
2. 在事件发生时清理定时器；
3. 拒绝对应的 Promise。

```ts
function wait(ms: number, signal: AbortSignal): Promise<string> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }

    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };

    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve("完成");
    }, ms);

    signal.addEventListener("abort", onAbort, { once: true });
  });
}
```

这段代码展示了取消协议的完整协作过程：

```text
调用 controller.abort()
→ signal 发出 abort 事件
→ wait 内部的 onAbort 被调用
→ clearTimeout 清理资源
→ Promise 以取消原因 reject
```

第三方库之所以能取消，是因为它遵守了相同的 `AbortSignal` 协议。

### 6. 为什么 `signal` 可以放在 fetch 的 options 里

`fetch` 的标准配置类型允许：

```ts
type RequestInit = {
  signal?: AbortSignal;
  method?: string;
  headers?: HeadersInit;
  body?: BodyInit;
  // 其他配置
};
```

所以下面的写法是标准协议：

```ts
fetch(url, {
  signal: controller.signal,
});
```

可以把它理解为向 `fetch` 注入一个取消能力：

```text
fetch 开始请求
→ 订阅传入的 signal
→ 等待网络响应

controller.abort()
→ signal 发出 abort
→ fetch 停止客户端请求
→ 返回的 Promise 以取消原因 reject
```

`fetch` 不需要知道谁创建了控制器，也不需要调用 `abort()`。它只需要观察 `signal`。

这就是依赖注入和能力分离：

- 调用方决定在什么时机取消；
- `fetch` 负责在收到取消信号后处理底层请求；
- 双方通过标准 `AbortSignal` 接口协作。

### 7. 取消是客户端行为

调用 `abort()` 主要表示客户端不再等待这个请求，并尽量终止底层连接。

它不保证服务端一定停止已经开始的业务处理。例如服务端可能已经收到请求并开始写数据库。

因此：

- 客户端取消不等于服务端回滚；
- 涉及写操作时仍需要服务端幂等、事务或业务状态控制；
- 不要认为 `abort()` 可以替代服务端的一致性设计。

### 8. 取消生命周期

```ts
const controller = new AbortController();

const responsePromise = fetch(url, {
  signal: controller.signal,
});

controller.abort();

await responsePromise; // 以取消错误结束
```

典型生命周期：

1. 在请求开始前创建控制器；
2. 把 `controller.signal` 交给 `fetch`；
3. 需要取消时调用 `controller.abort()`；
4. `signal.aborted` 变成 `true`；
5. `signal` 触发 `abort` 事件；
6. `fetch` 的 Promise 以取消错误结束；
7. 清理函数和事件监听器释放资源；
8. 后续新请求重新创建控制器。

### 9. 本地原理演示

运行：

```bash
cd /home/991168/chateasyask/转型/career-learning
npm run demo:abort
```

这个演示不使用 `fetch`，而是自己实现一个支持 `AbortSignal` 的 `wait` 函数，用来观察：

- `abort()` 前后 `signal.aborted` 的变化；
- `abort` 事件何时触发；
- 异步任务如何监听信号并拒绝 Promise；
- 已取消的 `signal` 为什么不能复用。

### 3. fetch 是什么

`fetch` 是浏览器和 Node.js 提供的标准 HTTP 请求 API，用于向服务端发送请求并读取响应。

基本形式：

```ts
const response = await fetch(url, options);
```

- `url`：请求地址；
- `options`：请求方法、请求头、请求体和取消信号等配置；
- 返回值是一个 `Promise<Response>`；
- `await` 得到的是响应对象 `Response`。

### 4. GET 请求示例

```ts
async function getTodo() {
  const response = await fetch("https://example.com/api/todo/1");

  if (!response.ok) {
    throw new Error(`请求失败：${response.status}`);
  }

  const data = await response.json();
  return data;
}
```

这里发生了两件事：

1. `await fetch(...)` 等待服务器返回响应头；
2. `await response.json()` 读取并解析响应体。

### 5. 常用 Response 字段

| 字段 | 含义 |
|---|---|
| `response.status` | HTTP 状态码，例如 200、404、500 |
| `response.ok` | 状态码为 200–299 时为 `true` |
| `response.headers` | 响应头 |
| `response.json()` | 将 JSON 响应体解析为数据 |
| `response.text()` | 将响应体读取为文本 |

`fetch` 只有在网络层失败或请求被取消时才通常会抛出错误。HTTP 404 或 500 仍然会得到响应对象，因此必须检查 `response.ok`。

### 6. 带请求配置的 POST 示例

```ts
const response = await fetch("/api/search", {
  method: "POST",
  headers: {
    "content-type": "application/json",
  },
  body: JSON.stringify({ query: "parking" }),
});

if (!response.ok) {
  throw new Error(`请求失败：${response.status}`);
}

const data = await response.json();
```

### 7. AbortController 与 fetch 配合

```ts
const controller = new AbortController();

const response = await fetch("/api/search?q=parking", {
  signal: controller.signal,
});
```

请求过程中调用：

```ts
controller.abort();
```

`fetch` 会以取消错误结束。

在 React 中通常写成：

```ts
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(query)}`,
        { signal: controller.signal },
      );

      if (!response.ok) {
        throw new Error(`请求失败：${response.status}`);
      }

      const data = await response.json();
      setResults(data);
    } catch (error) {
      if (controller.signal.aborted) {
        return;
      }

      setError(error);
    }
  }

  void load();

  return () => controller.abort();
}, [query]);
```

各部分的职责：

| 代码 | 职责 |
|---|---|
| `new AbortController()` | 为当前这次请求创建独立控制器 |
| `{ signal: controller.signal }` | 让 `fetch` 支持取消 |
| `return () => controller.abort()` | 查询变化或组件卸载时取消旧请求 |
| `if (controller.signal.aborted) return` | 在 `catch` 中忽略主动取消产生的错误 |
| `if (!response.ok) throw` | 把 HTTP 4xx/5xx 转成业务错误 |

### 8. 本地可运行演示

练习目录提供：

```text
career-learning/week01/day02/requestDemo.ts
```

运行：

```bash
cd /home/991168/chateasyask/转型/career-learning
npm run demo:day02
```

演示会启动本地 HTTP 服务器，并依次展示：

1. 成功请求；
2. HTTP 500 不会自动进入 `catch`；
3. 使用 `AbortController` 取消慢请求。

不会访问外部网络，也不依赖公司项目。

### 9. 使用 AbortController 的注意事项

- 每个独立请求或每次 `useEffect` 执行应创建自己的控制器；
- 不要把已经取消的控制器复用给下一次请求；
- 清理函数中的 `abort()` 是主动取消；
- `catch` 中的 `signal.aborted` 判断是为了避免把取消显示成错误；
- `AbortController` 与 React 无关，只是在 React 生命周期中经常配合使用；
- 不需要为了取消普通同步函数而强行使用它，它主要用于支持取消信号的异步操作。

## 五、AbortController 与旧结果标志的区别

`AbortController` 可以主动取消请求，而不只是忽略已经返回的结果。

```ts
const controller = new AbortController();

fetch("/api/search?q=test", {
  signal: controller.signal,
});

controller.abort();
```

核心组成：

- `controller.signal`：交给 `fetch`，让请求能够监听取消信号；
- `controller.abort()`：主动发出取消；
- 取消后 `fetch` 会以取消错误结束。

### 1. 两者区别

| 方式 | 作用 |
|---|---|
| `cancelled` 标志 | 请求继续执行，返回后不写入状态 |
| `AbortController.abort()` | 主动取消请求，使请求尽快结束 |

如果只是忽略旧结果，`cancelled` 可以做到。

如果需要真正停止网络请求，应使用 `AbortController`。

### 2. 较完整的请求结构

```ts
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      setState({ status: "loading" });

      const response = await fetch(
        `/api/search?q=${encodeURIComponent(query)}`,
        { signal: controller.signal },
      );

      if (!response.ok) {
        throw new Error(`请求失败：${response.status}`);
      }

      const data = await response.json();
      setState({ status: "success", data });
    } catch (error) {
      if (controller.signal.aborted) {
        return;
      }

      setState({ status: "error", error });
    }
  }

  void load();

  return () => {
    controller.abort();
  };
}, [query]);
```

这段代码里要区分两个位置：

```ts
controller.abort();
```

位于清理函数中，作用是主动取消请求。

```ts
if (controller.signal.aborted) {
  return;
}
```

位于 `catch` 中，作用是不要把用户主动取消当成需要展示的错误。

## 六、fetch 错误处理

`fetch` 不会因为 HTTP 404 或 500 自动进入 `catch`。

例如服务器返回 500 时，Promise 仍然可能成功完成，所以需要主动检查：

```ts
if (!response.ok) {
  throw new Error(`请求失败：${response.status}`);
}
```

需要区分的失败：

- 网络断开或 DNS 失败：`fetch` 抛出错误；
- HTTP 4xx/5xx：请求完成，但 `response.ok` 为 `false`；
- JSON 格式错误：`response.json()` 抛出错误；
- 用户取消：请求抛出取消错误，通常不应展示为业务错误。

## 七、其他生产环境处理

- 使用 `encodeURIComponent` 编码查询参数；
- 设置 loading、success、empty 和 error 状态；
- 校验服务端返回的数据结构；
- 组件卸载时取消请求；
- 对真实业务错误提供可理解的提示；
- 不要把已取消请求显示成“网络错误”；
- 避免在多个请求之间共享同一个取消标志。

## 八、常见错误

### 错误 1：认为先执行宏任务再执行微任务

实际顺序是：当前同步代码结束后，先清空微任务，再执行宏任务。

### 错误 2：认为 `cancelled = true` 会停止请求

它只改变一个本地布尔值。请求仍会继续，只是返回后不能更新状态。

### 错误 3：认为调用了 `AbortController` 就一定会自动忽略错误

取消请求后仍需要进行错误处理，并在 `catch` 中识别用户主动取消。

### 错误 4：只写 `catch`，不检查 `response.ok`

HTTP 500 不一定会自动进入 `catch`，需要检查响应状态。

### 错误 5：忘记清理

如果 `useEffect` 不返回清理函数，组件卸载或查询变化后，旧请求仍可能写入状态。

## 九、自测题

### 题目 1

`Promise.then` 和 `queueMicrotask` 进入哪个队列？

答案：微任务队列。

### 题目 2

`setTimeout` 的回调属于什么任务？

答案：宏任务。

### 题目 3

`cancelled` 阻止的是请求本身还是状态写入？

答案：状态写入。请求本身仍会继续。

### 题目 4

真正主动取消 `fetch` 的方法是什么？

答案：把 `controller.signal` 传给 `fetch`，在清理阶段调用 `controller.abort()`。

### 题目 5

为什么检查 `response.ok`？

答案：`fetch` 遇到 HTTP 404 或 500 时不会自动抛出异常，需要主动判断。

### 题目 6

以下哪些是微任务？

```text
Promise.then 回调
setTimeout 回调
queueMicrotask 回调
点击事件回调
```

答案：`Promise.then` 回调和 `queueMicrotask` 回调是微任务；`setTimeout` 回调和点击事件回调通常是宏任务。

### 题目 7

`new Promise((resolve) => { ... })` 中的执行器函数是否异步执行？

答案：不是，执行器函数会同步执行。`.then` 注册的回调才进入微任务队列。

### 题目 8

调用 `async` 函数后，`await` 前面的代码什么时候执行？

答案：同步执行。只有在遇到第一个 `await` 后，函数才会暂停；后续恢复执行属于微任务。

### 题目 9

下面代码的输出顺序是什么？

```ts
setTimeout(() => console.log("timer-1"), 0);
Promise.resolve().then(() => console.log("micro-1"));
setTimeout(() => console.log("timer-2"), 0);
Promise.resolve().then(() => console.log("micro-2"));
```

答案：

```text
micro-1
micro-2
timer-1
timer-2
```

## 十、面试表达

> 在 React 搜索请求中，我使用 `useEffect` 清理函数处理请求竞态。如果只需要忽略旧响应，可以用局部 `cancelled` 标志阻止旧结果调用 `setState`；如果还需要停止网络请求，则使用 `AbortController`，把 `signal` 传给 `fetch`，并在清理阶段执行 `abort()`。同时会检查 `response.ok` 并区分网络错误、HTTP 错误、JSON 错误和主动取消。
