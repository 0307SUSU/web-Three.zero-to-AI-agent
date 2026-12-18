/**
 * 1.2.4 判别联合与类型收窄
 *
 * 业务场景：仿真数据加载流程的四种状态，用判别标签 kind 区分。
 * 实现要求：
 * - 只用判别标签收窄，不写 `as` 断言；
 * - 每个成员的特有字段（progress / frames / message）只能在对应分支内访问；
 * - describeState 用 switch 穷尽四个分支，不写 default。
 */

// TODO 题 1：定义判别联合 SimLoadState，四个成员：
// - idle:    { kind: "idle" }
// - loading: { kind: "loading"; progress: number }
// - success: { kind: "success"; frames: string[] }
// - error:   { kind: "error"; message: string }
export type SimLoadState = never; // TODO: 替换成上面的判别联合

// 题 2：按 kind 穷尽 switch，返回中文描述：
// idle    -> "等待开始"
// loading -> `加载中 ${state.progress}%`
// success -> `已加载 ${state.frames.length} 帧`
// error   -> `加载失败：${state.message}`
export function describeState(state: SimLoadState): string {
  // TODO: switch (state.kind)
  return "";
}

// 题 3：只有 success 成员返回它的 frames，其余三种状态返回 null
export function getSuccessFrames(state: SimLoadState): string[] | null {
  // TODO
  return null;
}

// 题 4：从混合状态数组中，筛出所有 success 成员的 frames，按原顺序收集
export function filterSuccessFrames(states: SimLoadState[]): string[][] {
  // TODO
  return [];
}
