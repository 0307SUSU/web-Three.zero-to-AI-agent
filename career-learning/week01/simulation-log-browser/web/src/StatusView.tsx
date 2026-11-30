type StatusViewProps =
  | {
      status: "idle";
    }
  | {
      status: "parse-error";
      errors: readonly string[];
    };

    export function StatusView(props: StatusViewProps) {
        if (props.status === "idle") {
            return <p>请选择一个 JSON 日志文件</p>;
        }
        if (props.status === "parse-error") {
            return <>
            <p>文件内容不合法</p>
            {props.errors.length > 0 ?
            <ul>
                {props.errors.map((error) => (
                    <li key={error}>{error}</li>
                ))}
            </ul>
            : <p>数据格式不合法</p>}
            </>

        }
    }
