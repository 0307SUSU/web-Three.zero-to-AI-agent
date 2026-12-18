/**
 * 1.2.3 类型守卫 / 类型谓词 · 手写题（2026-12-18）
 * 规则：TODO 处本人手写，不看笔记、不靠 AI 生成解法；样本与预期在测试文件给出。
 * 对应口述点：
 *  - 普通 boolean 不触发收窄；谓词 `x is T` 在 true 分支提供类型证明；
 *  - 谓词是编译期承诺，函数体必须做真实运行时判断，不判断等于说谎；
 *  - 谓词配合 filter 可把 unknown[] 收窄成 T[]。
 */

// 题 1 · 基础谓词：判断 x 是否为 number。
// 要求：返回类型写成谓词形式，函数体用 typeof 做真实判断。
export function isNumber(x: unknown): x is number {
  // TODO: 用 typeof x === "number" 判断；占位先返回 false，写完后删掉占位
  return typeof x === "number";
}

export interface ChannelSample {
  name: string;
  ok: boolean;
}

// 题 2 · 对象谓词：校验 x 形状符合 ChannelSample。
// 要求：返回类型写成谓词形式；函数体依次做：
//   1) typeof === "object" 且 !== null
//   2) "name" in x、"ok" in x
//   3) 断言成中间类型后，分别校验 name 是 string、ok 是 boolean
export function isChannelSample(x: unknown): x is ChannelSample {
  // TODO: 按上面三步校验；占位先返回 false
  if (typeof x === "object" && x !== null) {
    let xval = x as {name: string,ok: boolean}
    if (typeof xval.name === "string" && typeof xval.ok === "boolean") {
      return true;
    }
  }
  return false;
}

// 题 3 · 业务（仿真通道样本过滤）：从 unknown[] 中过滤出合法 ChannelSample[]。
// 要求：用题 2 的谓词配合 filter；返回类型已经标成 ChannelSample[]，
// 这正是谓词在数组层面的收窄——filter 回调是谓词时，返回数组类型会被收窄。
export function filterValidSamples(items: unknown[]): ChannelSample[] {
  // TODO: items.filter(isChannelSample)；占位先返回空数组
  if(typeof items === "object" && items !== null){
    return items.filter(isChannelSample);
  }
  return [];
}
