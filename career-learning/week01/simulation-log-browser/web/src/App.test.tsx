import { fireEvent, render, screen } from "@testing-library/react";

import { App } from "./App";

const sampleLogs = {
  version: 1,
  runId: "run-test",
  logs: [
    {
      id: "log-1",
      timestampMs: 1000,
      level: "info",
      source: "planner",
      message: "Route planning started",
    },
    {
      id: "log-2",
      timestampMs: 1120,
      level: "warning",
      source: "localization",
      message: "Position confidence dropped",
    },
    {
      id: "log-3",
      timestampMs: 1530,
      level: "error",
      source: "planner",
      message: "No valid route found",
    },
  ],
};

function makeJsonFile(content: string, name = "logs.json"): File {
  const file = new File([content], name, {
    type: "application/json",
  });

  Object.defineProperty(file, "text", {
    value: async () => content,
  });

  return file;
}

async function loadJson(content: string): Promise<void> {
  const input = screen.getByLabelText("选择 JSON 日志文件");

  fireEvent.change(input, {
    target: {
      files: [makeJsonFile(content)],
    },
  });

  await Promise.resolve();
}

async function loadValidJson(content: string): Promise<void> {
  await loadJson(content);
  await screen.findByLabelText("搜索日志");
}

describe("simulation log browser", () => {
  test("shows the idle state initially", () => {
    render(<App />);

    expect(
      screen.getByText("请选择一个 JSON 日志文件"),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("搜索日志"),
    ).not.toBeInTheDocument();
  });

  test("loads a valid file and displays logs", async () => {
    render(<App />);

    await loadValidJson(JSON.stringify(sampleLogs));

    expect(
      await screen.findByText(/Route planning started/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Position confidence dropped/),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText("搜索日志"),
    ).toBeInTheDocument();
  });

  test("shows an error for invalid JSON", async () => {
    render(<App />);

    await loadJson("{not-json");

    expect(
      await screen.findByText("文件内容不合法"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("文件无法读取或不是合法 JSON"),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("搜索日志"),
    ).not.toBeInTheDocument();
  });

  test("filters logs by keyword", async () => {
    render(<App />);
    await loadValidJson(JSON.stringify(sampleLogs));

    fireEvent.change(screen.getByLabelText("搜索日志"), {
      target: { value: "planner" },
    });

    expect(
      screen.getByText(/Route planning started/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/No valid route found/),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Position confidence dropped/),
    ).not.toBeInTheDocument();
  });

  test("filters logs by level", async () => {
    render(<App />);
    await loadValidJson(JSON.stringify(sampleLogs));

    fireEvent.change(screen.getByLabelText("日志级别"), {
      target: { value: "error" },
    });

    expect(
      screen.getByText(/No valid route found/),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Route planning started/),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Position confidence dropped/),
    ).not.toBeInTheDocument();
  });

  test("shows the empty state when nothing matches", async () => {
    render(<App />);
    await loadValidJson(JSON.stringify(sampleLogs));

    fireEvent.change(screen.getByLabelText("搜索日志"), {
      target: { value: "camera" },
    });

    expect(screen.getByText("暂无数据")).toBeInTheDocument();
  });

  test("clears previous logs after a later parse failure", async () => {
    render(<App />);
    await loadValidJson(JSON.stringify(sampleLogs));

    expect(
      await screen.findByText(/Route planning started/),
    ).toBeInTheDocument();

    await loadJson("{bad-json");

    expect(
      await screen.findByText("文件内容不合法"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Route planning started/),
    ).not.toBeInTheDocument();
  });
});
