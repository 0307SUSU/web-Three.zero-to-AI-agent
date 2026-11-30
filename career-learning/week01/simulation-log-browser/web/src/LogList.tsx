import type { SimulationLog } from "../../simulationLog";


type LogListProps = {
    logs: readonly SimulationLog[];
  };

export function LogList({logs}: LogListProps) {
    const nullText = <p>暂无数据</p>;
    const list = logs.map((log) => {
      return (
        <li key={log.id}>
          {log.timestampMs} {log.level} {log.source} {log.message}
        </li>
      );
    });
    return <>
        {list.length > 0 ? <ul>{list}</ul> : nullText}
    </>;
  }
