import {
    validateSimulationLogFile,
    type ParseResult,
  } from "../../simulationLog";

export type DataLoaderProps = {
    onParseResult: (result: ParseResult) => void;
}



export function DataLoader({onParseResult}: DataLoaderProps) {

    async function loadFile(file: File): Promise<void> {
        // 处理一个已经选中的文件
        try {
            const jsonText = await file.text();
            const value: unknown = JSON.parse(jsonText);

            onParseResult(validateSimulationLogFile(value));
          } catch {
            onParseResult({
              ok: false,
              errors: ["文件无法读取或不是合法 JSON"],
            });
          }
        }
    return <>
         <div>
      <label htmlFor="log-file">选择 JSON 日志文件</label>
      <input
        id="log-file"
        type="file"
        accept=".json"
        onChange={(event) => {
          // 取文件并调用 loadFile
          const file = event.currentTarget.files?.[0];

if (file == null) {
  return;
}

void loadFile(file);
        }}
      />
    </div>
    </>
}
