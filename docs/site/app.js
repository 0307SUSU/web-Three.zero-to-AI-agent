// 仓库内只读浏览站逻辑。学习内容仍在 docs/ 与 career-learning/，本站只做浏览层。
// 路由：#/home 首页；#/map 能力地图嵌入；#/doc/<相对 docs 的路径> 渲染 md。

const GROUPS = [
  {
    title: '结论层 · 知识手册',
    items: [
      { path: 'knowledge/README.md', label: '手册说明（四层沉淀分工）' },
      { path: 'knowledge/01-js.md', label: '01 JavaScript 语言基础' },
      { path: 'knowledge/02-ts.md', label: '02 TypeScript 类型系统' },
      { path: 'knowledge/03-react.md', label: '03 React' },
      { path: 'knowledge/04-dom-browser.md', label: '04 DOM 与浏览器（后置档）' },
      { path: 'knowledge/05-testing.md', label: '05 测试' },
      { path: 'knowledge/06-engineering.md', label: '06 工程化' },
    ],
  },
  {
    title: '复盘层 · 短板分析',
    items: [
      { path: '能力问题分析.md', label: '能力问题分析' },
    ],
  },
  {
    title: '日志层 · 学习轨迹',
    items: [
      { path: '复习文档.md', label: '复习文档（当天轨迹与错误编号）' },
    ],
  },
  {
    title: '路线与计划',
    items: [
      { path: '知识体系.md', label: '知识体系（能力时间线）' },
      { path: '转型主线计划.md', label: '转型主线计划（24 周）' },
      { path: '方向与求职.md', label: '方向与求职' },
    ],
  },
  {
    title: '协作与交接',
    items: [
      { path: '协作协议.md', label: '协作协议（双机 · 多 AI 会话）' },
      { path: '交接记录.md', label: '交接记录（跨机状态）' },
      { path: 'ability-map/README.md', label: '能力地图说明' },
    ],
  },
];

const allDocs = GROUPS.flatMap((g) => g.items);

const $ = (sel) => document.querySelector(sel);
const sidebar = $('#sidebar');
const content = $('#content');

// 将相对链接解析为相对 docs 的路径（不含协议、锚点）。
function resolvePath(baseDocPath, href) {
  const [target] = href.split('#');
  if (!target) return null;
  if (/^https?:\/\//.test(target) || target.startsWith('mailto:')) return null;
  const baseDir = baseDocPath.includes('/') ? baseDocPath.slice(0, baseDocPath.lastIndexOf('/')) : '';
  const segs = baseDir ? baseDir.split('/') : [];
  for (const seg of target.split('/')) {
    if (seg === '..') segs.pop();
    else if (seg === '.' || seg === '') continue;
    else segs.push(seg);
  }
  return segs.join('/');
}

// 渲染后把 md 相对链接改写成站内路由，避免直链 .md 出现 404 / 源码。
function rewriteLinks(container, baseDocPath) {
  container.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (/^https?:\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('#')) return;
    const resolved = resolvePath(baseDocPath, href);
    if (!resolved) return;
    a.setAttribute('href', '#/doc/' + resolved);
    a.removeAttribute('target');
  });
}

function renderSidebar(activePath, activeTop) {
  sidebar.innerHTML = '';
  const top = [
    { route: 'home', label: '概览', href: '#/home' },
    { route: 'map', label: '能力地图', href: '#/map' },
  ];
  top.forEach((t) => {
    const link = document.createElement('a');
    link.className = 'doc-link' + (activeTop === t.route ? ' active' : '');
    link.href = t.href;
    link.textContent = t.label;
    sidebar.appendChild(link);
  });
  GROUPS.forEach((group) => {
    const section = document.createElement('div');
    section.className = 'side-section';
    const title = document.createElement('div');
    title.className = 'group-title';
    title.textContent = group.title;
    section.appendChild(title);
    group.items.forEach((item) => {
      const link = document.createElement('a');
      link.className = 'doc-link' + (item.path === activePath ? ' active' : '');
      link.href = '#/doc/' + item.path;
      link.textContent = item.label;
      section.appendChild(link);
    });
    sidebar.appendChild(section);
  });
}

async function renderDoc(path) {
  content.classList.remove('full-width');
  renderSidebar(path, null);
  let mdText;
  try {
    const res = await fetch('/' + path);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    mdText = await res.text();
  } catch (err) {
    content.innerHTML = '<div class="banner">文档加载失败：' + err.message + '（路径 /' + path + '）。请确认通过本地静态服务打开。</div>';
    return;
  }

  if (!window.marked) {
    content.innerHTML =
      '<div class="banner">marked 渲染库未加载（需联网访问 jsDelivr）。以下为原始 Markdown：</div>' +
      '<pre>' + escapeHtml(mdText) + '</pre>';
    return;
  }
  const html = window.marked.parse(mdText);
  content.innerHTML = '<div class="doc">' + html + '</div>';
  rewriteLinks(content.querySelector('.doc'), path);
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderHome() {
  content.classList.remove('full-width');
  renderSidebar(null, 'home');
  const cards = GROUPS.map((group) => {
    const links = group.items
      .map((item) => `<a href="#/doc/${item.path}">${item.label}</a>`)
      .join('');
    return `<div class="home-card">
      <h3>${group.title}</h3>
      <p>点击右侧条目在站内阅读，无需翻源文件。</p>
      <div class="links">${links}</div>
    </div>`;
  }).join('');
  content.innerHTML = `
    <div class="hero">
      <h1>技术转型 · 学习知识库</h1>
      <p>面向具身智能 / 机器人数据可视化与数据平台方向的个人学习仓库浏览站。</p>
      <p>能力地图看水位，知识手册看结论，问题分析看短板，复习文档看轨迹；练习代码与实现仍在仓库目录中。</p>
    </div>
    <div class="home-grid">
      <div class="home-card">
        <h3>能力地图（思维导图）</h3>
        <p>按掌握状态筛选的交互能力树，点叶子查看状态、证据与卡片链接。</p>
        <div class="links"><a href="#/map">打开能力地图</a></div>
      </div>
      ${cards}
    </div>`;
}

function renderMap() {
  content.classList.add('full-width');
  renderSidebar(null, 'map');
  content.innerHTML = '<iframe class="map-frame" src="/ability-map/ability-map.html"></iframe>';
}

function route() {
  const hash = location.hash || '#/home';
  const parts = hash.replace(/^#\//, '').split('/');
  // 顶栏高亮
  document.querySelectorAll('.topbar nav a').forEach((a) => a.classList.remove('active'));
  if (parts[0] === 'map') {
    renderMap();
    const a = document.querySelector('.topbar nav a[data-route="map"]');
    if (a) a.classList.add('active');
  } else if (parts[0] === 'doc') {
    renderDoc(decodeURIComponent(parts.slice(1).join('/')));
  } else {
    renderHome();
    const a = document.querySelector('.topbar nav a[data-route="home"]');
    if (a) a.classList.add('active');
  }
}

window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);
