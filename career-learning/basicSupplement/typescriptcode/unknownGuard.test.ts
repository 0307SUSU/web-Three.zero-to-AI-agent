/**
 * 1.2.2 验收：unknownGuard 样本断言。写完练习文件后运行：
 *   node --experimental-strip-types --test career-learning/basicSupplement/typescriptcode/unknownGuard.test.ts
 */

import assert from "node:assert/strict";
import test from "node:test";

import {
  asString,
  asNamedRecord,
  parseFrame,
} from "./unknownGuard.ts";

test("题 1 asString：字符串收窄大写，其余返回 null", () => {
  assert.equal(asString("log"), "LOG");
  assert.equal(asString(123), null);
  assert.equal(asString(null), null);
});

test("题 2 asNamedRecord：字段类型不符返回 null", () => {
  assert.deepEqual(asNamedRecord({ id: 1, name: "ok" }), {
    id: 1,
    name: "ok",
  });
  assert.equal(asNamedRecord({ id: "1", name: "x" }), null);
  assert.equal(asNamedRecord(null), null);
});

test("题 3 parseFrame：仿真帧运行时校验", () => {
  assert.deepEqual(
    parseFrame({
      frameId: 10,
      timestamp: 1700000000,
      channels: ["cam_front", "lidar"],
    }),
    { frameId: 10, timestamp: 1700000000, channels: ["cam_front", "lidar"] },
  );
  // frameId 是字符串
  assert.equal(
    parseFrame({ frameId: "10", timestamp: 1, channels: [] }),
    null,
  );
  // channels 含非字符串元素
  assert.equal(
    parseFrame({ frameId: 2, timestamp: 3, channels: ["a", 1] }),
    null,
  );
  assert.equal(parseFrame(null), null);
});
