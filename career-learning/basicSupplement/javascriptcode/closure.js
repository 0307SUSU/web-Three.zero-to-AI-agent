/**
 * 1.1.5 闭包 / 作用域 · 手写题（2026-12-15）
 * 规则：TODO 处的实现全部本人手写，不看笔记、不靠 AI 生成解法。
 * 样本与预期结果已给；写完由豆包跑 node 断言验收。
 * 对应口述点：闭包形成条件、多实例独立环境、变量私有、共享绑定。
 */

// 题 1 · 闭包工厂
// 需求：createCounter 返回一个内部函数，每调用一次内部计数 +1，返回累加后的当前值。
// 预期：counter1() 依次得到 1、2、3
// TODO: 实现 createCounter（内部用一个 let 计数变量，返回操作它的函数）
function createCounter() {
  // TODO
  let count = 0;
  return function(){
    count++
    return count;
  }
}

const counter1 = createCounter();
const r1 = [counter1(), counter1(), counter1()]; // 预期 [1, 2, 3]

// 题 2 · 多实例隔离
// 需求：基于题 1 的工厂，两次调用生成的计数器各自持有独立计数，互不影响。
// 预期：a 先调两次，第三次 a() 得到 3；b 是全新实例，首次 b() 得到 1（从 0 重新开始）
const a = createCounter();
const b = createCounter();
a();
a();
const aCount = a(); // 预期 3
const bCount = b(); // 预期 1

// 题 3 · 私有变量
// 需求：createBank 返回 { increment, getCount }；内部余额不暴露到外部，
//       外部只能通过这两个方法读写，拿不到内部那个变量本身。
// 预期：getCount() 初始 0；increment() 一次后 getCount() === 1；再 increment() 后 === 2
// TODO: 实现 createBank（返回 increment、getCount 两个方法）
function createBank() {
  // TODO
  let count = 0;
  return {
    increment: function(){
      count++;
    },
    getCount:function(){
      return count;
    }
  }
}

const bank = createBank();
const bankBefore = bank.getCount(); // 预期 0
bank.increment();
const bankAfter1 = bank.getCount(); // 预期 1
bank.increment();
const bankAfter2 = bank.getCount(); // 预期 2

// 题 4 · 共享绑定（闭包抓的是变量绑定，不是创建那一刻的快照）
// 需求：createHolder 返回 { get, set }，get / set 读写同一个内部变量。
// 预期：set(10) 后 get() === 10；再 set(25) 后 get() === 25
// TODO: 实现 createHolder
function createHolder() {
  // TODO
  let value = 0;
  return {
    get: function(){
      return value;
    },
    set: function(newval){
      value = newval;
    }
  }
}

const holder = createHolder();
holder.set(10);
const holderFirst = holder.get(); // 预期 10
holder.set(25);
const holderSecond = holder.get(); // 预期 25
