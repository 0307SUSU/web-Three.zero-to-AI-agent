/**
 * 1.1.5 模块 · 导入方（2026-12-15）
 * 规则：TODO 的 import 语句本人手写。
 * 写法要点：默认导入写在前面，命名导入放进 {}；命名导入名字要和导出方一致。
 */

// TODO: 从 './mathUtils.js' 导入默认导出 triple，以及命名导出 add、double
// import ...
import triple, {add, double} from './mathUtils.js'

const rAdd = add(2, 3);    // 预期 5
const rDouble = double(4); // 预期 8
const rTriple = triple(4); // 预期 12

console.log(rAdd, rDouble, rTriple);
