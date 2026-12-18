/**
 * 1.2.4 验收：discriminatedUnion 样本断言。写完练习文件后运行：
 *   node --experimental-strip-types --test career-learning/basicSupplement/typescriptcode/discriminatedUnion.test.ts
 * 类型检查：npm run typecheck
 */

import assert from "node:assert/strict";
import test from "node:test";

import {
  describeState,
  getSuccessFrames,
  filterSuccessFrames,
  type SimLoadState,
} from "./discriminatedUnion.ts";

const idle: SimLoadState = { kind: "idle" };
const loading: SimLoadState = { kind: "loading", progress: 40 };
const success: SimLoadState = { kind: "success", frames: ["cam_0", "cam_1"] };
const error: SimLoadState = { kind: "error", message: "磁盘已满" };

test("题 2 describeState：四种状态各自返回对应中文描述", () => {
  assert.equal(describeState(idle), "等待开始");
  assert.equal(describeState(loading), "加载中 40%");
  assert.equal(describeState(success), "已加载 2 帧");
  assert.equal(describeState(error), "加载失败：磁盘已满");
});

test("题 3 getSuccessFrames：只有 success 返回 frames，其余返回 null", () => {
  assert.deepEqual(getSuccessFrames(success), ["cam_0", "cam_1"]);
  assert.equal(getSuccessFrames(loading), null);
  assert.equal(getSuccessFrames(error), null);
  assert.equal(getSuccessFrames(idle), null);
});

test("题 4 filterSuccessFrames：混合数组中只收集 success 的 frames，保留原顺序", () => {
  const states: SimLoadState[] = [
    idle,
    loading,
    { kind: "success", frames: ["cam_0", "cam_1"] },
    error,
    { kind: "success", frames: ["lidar_0"] },
  ];
  assert.deepEqual(filterSuccessFrames(states), [
    ["cam_0", "cam_1"],
    ["lidar_0"],
  ]);
});
