# AI 应用与具身数据可视化转型练习区

这个目录用于个人学习和作品开发。

所有学到的知识点统一记录在 [`../docs/复习文档.md`](../docs/复习文档.md)，不创建每日独立复习文件。

规则：

- 不使用公司源码、内部 topic、业务数据或配置；
- 不把公司项目代码复制到个人设备；
- 家庭电脑使用公开资料、合成数据和独立实现；
- 所有练习先自己完成，AI 只用于提示、解释和审查；
- 测试通过不代表真正掌握，还要能够不看代码解释实现。
- 当天未完成“解释、实现、测试/示例”三项验收，不开始下一天；
- 犯错后必须纠正并重新验收，不能记录后直接跳过。
- 一天有多个任务时，每个任务必须单独通过验收；
- 单个任务通过不能代替当天其他任务通过。

## 当前进度

| 任务 | 日期 | 状态 | 交付物 |
|---|---|---|---|
| 第 1 周第 1 天 | 2026-11-16 至 2026-11-17 | 已完成 | `countUsablePoints`、7 个测试、口头验收 |
| 第 1 周第 2 天任务一 | 2026-11-19 | 已完成 | 宏任务/微任务与事件循环 |
| 第 1 周第 2 天任务二 | 2026-11-19 | 已完成 | 请求取消、loading、错误处理与示例验证 |
| 第 1 周第 3 天 | 2026-11-19 至 2026-11-23 | 已完成 | TypeScript 数据建模、五种数组方法、`for...of` 重构、7 个测试、口述验收 |
| 第 1 周剩余任务 | 2026-11-23 至 2026-12-02 | 已完成 | 仿真日志浏览器、17 个数据测试、7 个组件测试和构建 |
| JS 基础巩固 | 2026-12-10 | 进行中 | `basicSupplement/javascriptcode/arraysmethod.js`：filter 边界与 reduce 聚合，口头验收，待补样本与断言测试 |

## 运行练习

在 `career-learning` 目录执行：

```bash
npm run test:day01
```

如果本机没有安装依赖，也可以执行：

```bash
node --experimental-strip-types --test week01/day01/countUsablePoints.test.ts
```

第 2 天请求与取消演示：

```bash
npm run demo:day02
npm run demo:abort
```

第 3 天测试与方法练习：

```bash
npm run test:day03
npm run practice:day03
```

TypeScript 严格检查：

```bash
npm run typecheck
```

仿真日志校验测试：

```bash
npm run test:simulation-log
```

`week01/day02/fetchreq.ts` 依赖 React 运行时和类型包，在当前无 React 依赖的环境中暂不纳入 `typecheck`；进入真实 React 项目阶段后再启用。

## 转移方式

GitHub 仓库是唯一进度来源。公司电脑和家庭电脑都通过 Git 同步，不把公司代码、数据或配置提交到此仓库。
