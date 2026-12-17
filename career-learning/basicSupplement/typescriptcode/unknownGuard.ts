/**
 * 1.2.2 unknown 与运行时校验 · 手写题（2026-12-17）
 * 规则：TODO 处本人手写，不看笔记、不靠 AI 生成解法；样本与预期已在测试文件给出。
 * 对应口述点：
 *  - unknown 未校验前不能访问属性 / 调用方法；
 *  - typeof / instanceof / in 是运行时真验货，编译后仍执行；
 *  - as 只是编译期类型证明，不生成运行时检查，不能替代验货；
 *  - 外部不可信数据（接口 / JSON.parse / localStorage）必须运行时校验。
 */

// 题 1 · 基础收窄：input 若是字符串，返回大写后的字符串；否则返回 null。
export function asString(input: unknown): string | null {
  // TODO: 先用 typeof 收窄成 string，再 toUpperCase；不是字符串就返回 null
  if (typeof input === "string"){
    return input.toUpperCase()
  }else {
    return null
  }
}

// 题 2 · 基础对象校验：形状符合 { id: number; name: string } 时返回该对象，否则返回 null。
export function asNamedRecord(
  input: unknown,
): { id: number; name: string } | null {
  // TODO:
  // 1) 先判 typeof === "object" 且 !== null
  // 2) 用 "id" in input、"name" in input 判字段存在
  // 3) 断言成中间类型后，分别校验 typeof id === "number"、typeof name === "string"
  // 4) 通过则返回该对象，否则 null

  if (typeof input === "object" && input !== null){
    const val = input as {id: number, name: string};
    let id = val.id; let name = val.name;
    if (typeof id === "number" && typeof name === "string"){
      return val
    }else {
      return null
    }
  }else {
    return null
  }
}

export interface Frame {
  frameId: number;
  timestamp: number;
  channels: string[];
}

// 题 3 · 业务（仿真 Parser 帧）：raw 来自解析层，形状不可信，必须运行时校验。
// 校验通过返回规范化 Frame；任一字段缺失 / 类型不符 / channels 含非字符串元素，返回 null。
export function parseFrame(raw: unknown): Frame | null {
  // TODO:
  // 1) 对象且非 null
  // 2) frameId、timestamp 必须是 number
  // 3) channels 必须是数组，且每个元素都是 string（Array.isArray + every）
  // 4) 通过返回 { frameId, timestamp, channels }，否则 null
  if (typeof raw === "object" && raw !== null){
    const raws = raw as Frame;
    const channels = raws.channels;
    if (typeof raws.frameId === "number" && typeof raws.timestamp === "number" && Array.isArray(channels) && channels.every(item => typeof item === "string")) {
      return raws
    }else {
      return null
    }
  }else {
    return null
  }
}
