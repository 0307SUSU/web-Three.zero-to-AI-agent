// App：根组件，负责状态编排与组件装配。契约由本人先写，再实现 JSX。
/*
App:
Props 输入：无
内部状态：logs: SimulationLog[]；fileState: "idle" | "loaded" | "parse-error"；errors: string[]；query: string；level: LogLevel | "all"；派生值 filteredLogs = searchLogs(logs, query, level)
对外事件：DataLoader 回调成功 → 保存 logs、fileState 置 loaded；失败 → 保存 errors、fileState 置 parse-error 并清空旧 logs；搜索控件回调 → 更新 query / level
渲染什么：顶部渲染 DataLoader；fileState 为 loaded 时渲染 SearchControls 和 LogList(filteredLogs)；否则渲染 StatusView
边界情况：未加载时不显示搜索控件；搜索无结果由 LogList 的空状态呈现

LogList：
props: logs，因为它是展示组件，展示的是logs中的数据，不需要整个文件对象
内部状态：无，纯展示组件不需要状态
对外事件：无，组件内部没有需要外部协助处理的事情，外部也没有需要获取组件内容的需求，不产生事件
渲染什么：渲染logs中的数据
边界请况：logs列表为空，在页面上输出提示文案

SearchControls：
Props 输入：query: string；level: LogLevel | "all"；onQueryChange(q)；onLevelChange(l)
内部状态：无（受控组件，值全部来自 Props）
对外事件：输入框变化时调 onQueryChange(新值)；下拉变化时调 onLevelChange(新值)
渲染什么：一个搜索输入框 + 一个 level 下拉框（all/info/debug/warning/error）
边界情况：空白输入原样传给 onQueryChange，组件自己不做筛选

DataLoader：
Props 输入：onParseResult: (result: ParseResult) => void
内部状态：无（读取完成后立即回调，不自己保存结果）
对外事件：选择文件后读取文本 → JSON.parse → validateSimulationLogFile → 调 onParseResult；读取或解析失败 → 调 onParseResult({ ok: false, errors: ["文件无法读取或不是合法 JSON"] })
渲染什么：一个文件选择按钮（accept=".json"）
边界情况：用户取消选择不回调；每次选择都重新读取；空文件按非法 JSON 处理

StatusView：
Props 输入：status: "idle" | "parse-error"；errors?: string[]，仅 parse-error 时传入
内部状态：无
对外事件：无
渲染什么：idle 时显示"请选择一个 JSON 日志文件"；parse-error 时显示"文件内容不合法"并逐条列出 errors
边界情况：status 为 parse-error 但 errors 为空时，显示默认文案"数据格式不合法"
*/

import { useState } from "react";

import type {
  LogLevel,
  ParseResult,
  SimulationLog,
} from "../../simulationLog";
import { searchLogs } from "../../simulationLog";
import { DataLoader } from "./DataLoader";
import { LogList } from "./LogList";
import { SearchControls } from "./SearchControls";
import { StatusView } from "./StatusView";

type FileState = "idle" | "loaded" | "parse-error";

export function App() {
  const [logs, setLogs] = useState<SimulationLog[]>([]);
  const [fileState, setFileState] =
    useState<FileState>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [level, setLevel] =
    useState<LogLevel | "all">("all");

  const filteredLogs = searchLogs(logs, query, level);

  function handleParseResult(result: ParseResult): void {
    if (result.ok) {
      setLogs(result.data.logs);
      setErrors([]);
      setFileState("loaded");
      return;
    }

    setLogs([]);
    setErrors(result.errors);
    setFileState("parse-error");
  }

  return (
    <main>
      <h1>仿真日志浏览器</h1>

      <DataLoader onParseResult={handleParseResult} />

      {fileState === "idle" && (
        <StatusView status="idle" />
      )}

      {fileState === "parse-error" && (
        <StatusView
          status="parse-error"
          errors={errors}
        />
      )}

      {fileState === "loaded" && (
        <>
          <SearchControls
            query={query}
            level={level}
            onQueryChange={setQuery}
            onLevelChange={setLevel}
          />
          <LogList logs={filteredLogs} />
        </>
      )}
    </main>
  );
}
