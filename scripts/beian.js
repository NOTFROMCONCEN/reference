// 构建期注入 ICP 备案号到 dist/ 下所有 HTML 页面
// 由 package.json 的 build 脚本在 refs-cli && npm run cpy 之后调用
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', 'dist');
const SNIPPET = `
<!-- ICP 备案号 -->
<div style="box-sizing:border-box;width:100%;padding:14px 12px;text-align:center;font:12px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;color:inherit;opacity:.75;border-top:1px solid rgba(127,127,127,.25)"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none">鲁ICP备19054621号</a></div>
`;
let count = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(p); continue; }
    if (!entry.isFile() || !/\.html?$/i.test(entry.name)) continue;
    let html = fs.readFileSync(p, 'utf8');
    if (html.includes('ICP备')) continue;
    const i = html.toLowerCase().lastIndexOf('</body>');
    if (i < 0) continue;
    fs.writeFileSync(p, html.slice(0, i) + '\n' + SNIPPET + '\n' + html.slice(i), 'utf8');
    count++;
  }
}
if (fs.existsSync(ROOT)) walk(ROOT);
console.log('[beian] injected into ' + count + ' html file(s)');