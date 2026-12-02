import type { LogLevel } from "../../simulationLog";
export type SearchControlsProps = {
    query: string;
    level: LogLevel | "all";
    onQueryChange: (query: string) => void;
    onLevelChange: (level: LogLevel | "all") => void;
}
export function SearchControls(props: SearchControlsProps) {
    function isLevelFilter(
        value: string,
      ): value is LogLevel | "all" {
        return (
          value === "all" ||
          value === "info" ||
          value === "debug" ||
          value === "warning" ||
          value === "error"
        );
      }

    return <>
    <label htmlFor="log-search">搜索日志</label>
    <input
    id="log-search"
    type="text"
    value={props.query}
    onChange={(e) => props.onQueryChange(e.currentTarget.value)} />
    <label htmlFor="log-level">日志级别</label>
    <select
    id="log-level"
    value={props.level}
      onChange={(e) => {
      const nextLevel = e.currentTarget.value;
      if (isLevelFilter(nextLevel)) {
        props.onLevelChange(nextLevel);
      }}}>
        <option value="all">All</option>
        <option value="info">Info</option>
        <option value="debug">Debug</option>
        <option value="warning">Warning</option>
        <option value="error">Error</option>
    </select>
    </>
}
