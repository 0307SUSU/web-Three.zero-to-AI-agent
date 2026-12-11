// 本地静态服务：打开仓库内只读浏览站（门户 + 能力地图 + 文档阅读）。
// 用法：在仓库根目录执行 `npm run site`（兼容别名 `npm run map`）。
// 不引入额外依赖，只用 Node 内置模块；浏览器通过 http:// 访问，避免 file:// 的 fetch 限制。

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const root = path.join(__dirname, '..', 'docs');
const PORT = 4173;
const INDEX = '/site/index.html';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/' || urlPath === '/index.html') urlPath = INDEX;

  const file = path.join(root, urlPath);
  if (!file.startsWith(root)) {
    res.writeHead(403);
    res.end('403 Forbidden');
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('404 Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  const url = `http://localhost:${PORT}${INDEX}`;
  console.log(`浏览站已启动：${url}`);
  console.log('能力地图：http://localhost:' + PORT + '/ability-map/ability-map.html');
  console.log('关闭服务：在本终端按 Ctrl+C');
  // 自动在默认浏览器打开（Windows）；其他系统可手动访问上面的地址。
  exec(`start "" "${url}"`);
});
