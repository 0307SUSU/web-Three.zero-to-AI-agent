/**
 * 1.2.3 验收：predicateGuard 样本断言。写完练习文件后运行：
 *   node --experimental-strip-types --test career-learning/basicSupplement/typescriptcode/predicateGuard.test.ts
 * 类型检查：npm run typecheck
 */

import assert from "node:assert/strict";
import test from "node:test";

import {
  isNumber,
  isChannelSample,
  filterValidSamples,
} from "./predicateGuard.ts";

test("题 1 isNumber：数字谓词，非数字 / null 均为 false", () => {
  assert.equal(isNumber(42), true);
  assert.equal(isNumber(3.14), true);
  assert.equal(isNumber("42"), false);
  assert.equal(isNumber(null), false);
  assert.equal(isNumber(undefined), false);
});

test("题 2 isChannelSample：合法对象通过，字段类型不符返回 false", () => {
  assert.equal(isChannelSample({ name: "cam_front", ok: true }), true);
  assert.equal(isChannelSample({ name: "lidar", ok: false }), true);
  // name 是数字
  assert.equal(isChannelSample({ name: 10, ok: true }), false);
  // ok 是字符串
  assert.equal(isChannelSample({ name: "cam", ok: "yes" }), false);
  // 缺字段
  assert.equal(isChannelSample({ name: "cam" }), false);
  assert.equal(isChannelSample(null), false);
});

test("题 3 filterValidSamples：从混合样本中过滤出合法通道样本", () => {
  const items: unknown[] = [
    { name: "cam_front", ok: true },
    { name: "lidar", ok: false },
    { name: 10, ok: true },
    "not-an-object",
    null,
  ];
  assert.deepEqual(filterValidSamples(items), [
    { name: "cam_front", ok: true },
    { name: "lidar", ok: false },
  ]);
});
