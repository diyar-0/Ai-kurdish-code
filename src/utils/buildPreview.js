const safe = (code) => code.replace(/<\/script/gi, '<\\/script');

function htmlPreview(files) {
  const get = (n) => files.find((f) => f.name === n)?.content;
  let html = get('index.html') ?? '<p style="font-family:sans-serif">index.html نییە</p>';
  html = html.replace(/<link[^>]*href=["']([^"']+)["'][^>]*>/g, (m, h) => {
    const c = get(h);
    return c == null ? m : '<style>' + c + '</style>';
  });
  html = html.replace(/<script[^>]*src=["']([^"']+)["'][^>]*><\/script>/g, (m, s) => {
    const c = get(s);
    return c == null ? m : '<script>' + safe(c) + '<\/script>';
  });
  return html;
}

function jsPreview(files) {
  const code = files.find((f) => f.name.endsWith('.js'))?.content ?? '';
  return `<body style="margin:0;background:#0a0f0e;color:#cfe3d8;font:14px/1.9 ui-monospace,Consolas,monospace">
<pre id="o" style="margin:0;padding:16px;white-space:pre-wrap"></pre>
<script>
const o = document.getElementById('o');
const show = (c, a) => { const d = document.createElement('div'); d.style.color = c; d.textContent = a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' '); o.appendChild(d); };
['log', 'info', 'warn', 'error'].forEach(k => { console[k] = (...a) => show(k === 'error' ? '#f87171' : k === 'warn' ? '#fbbf24' : '#cfe3d8', a); });
window.onerror = (m) => show('#f87171', [m]);
try {
${safe(code)}
} catch (e) { show('#f87171', [e.message]); }
<\/script></body>`;
}

function reactPreview(files) {
  const raw = files.find((f) => f.name.endsWith('.jsx'))?.content ?? '';
  const name = (raw.match(/export default (?:function|class) (\w+)/) || raw.match(/export default (\w+);?/) || [])[1] || 'App';
  const code = raw
    .replace(/^import .*$/gm, '')
    .replace(/^export default \w+;?\s*$/gm, '')
    .replace(/export default (function|class)/, '$1');
  return `<body style="margin:0;font-family:sans-serif;background:#fff"><div id="root"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"><\/script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"><\/script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.24.7/babel.min.js"><\/script>
<script type="text/babel">
const { useState, useEffect, useRef, useMemo, useCallback } = React;
${safe(code)}
ReactDOM.createRoot(document.getElementById('root')).render(<${name} />);
<\/script></body>`;
}

const SHIM = `const o = document.getElementById('o');
const show = (c, a) => { const d = document.createElement('div'); d.style.color = c; d.textContent = a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' '); o.appendChild(d); };
['log', 'info', 'warn', 'error'].forEach(k => { console[k] = (...a) => show(k === 'error' ? '#f87171' : k === 'warn' ? '#fbbf24' : '#cfe3d8', a); });
window.onerror = (m) => show('#f87171', [m]);`;
const lit = (t) => JSON.stringify(t).replace(/</g, '\\u003c');

function tsPreview(files) {
  const f = files.find((x) => x.name === 'index.ts') ?? files.find((x) => /\.tsx?$/.test(x.name));
  return `<body style="margin:0;background:#0a0f0e;color:#cfe3d8;font:14px/1.9 ui-monospace,Consolas,monospace">
<pre id="o" style="margin:0;padding:16px;white-space:pre-wrap"></pre>
<script src="https://cdn.jsdelivr.net/npm/typescript@5.4.5/lib/typescript.js"><\/script>
<script>
${SHIM}
try {
  if (typeof ts === 'undefined') throw new Error('TypeScript بار نەکرا — ئینتەرنێتەکەت بپشکنە');
  const js = ts.transpileModule(${lit(f?.content ?? '')}, { compilerOptions: { target: 99, module: 1 } }).outputText;
  const module = { exports: {} };
  new Function('exports', 'module', js)(module.exports, module);
} catch (e) { show('#f87171', [e.message]); }
<\/script></body>`;
}

function sqlPreview(files) {
  const f = files.find((x) => /\.sql$/i.test(x.name));
  const base = 'https://cdn.jsdelivr.net/npm/sql.js@1.8.0/dist/';
  return `<body dir="rtl" style="margin:0;padding:16px;background:#0f1412;color:#e6efe9;font:13px Vazirmatn,Tahoma,sans-serif">
<style>table{direction:ltr;border-collapse:collapse;margin:0 0 16px;font:12.5px ui-monospace,Consolas,monospace}th,td{border:1px solid #2c3a35;padding:6px 12px;text-align:left}th{background:#1b2421;color:#f3c15f}</style>
<div id="o"></div>
<script src="${base}sql-wasm.js"><\/script>
<script>
const o = document.getElementById('o');
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
if (typeof initSqlJs === 'undefined') o.textContent = 'sql.js بار نەکرا — ئینتەرنێتەکەت بپشکنە';
else initSqlJs({ locateFile: (n) => '${base}' + n }).then((SQL) => {
  try {
    const res = new SQL.Database().exec(${lit(f?.content ?? '')});
    if (!res.length) o.innerHTML = '<p style="color:#8ea39b">فەرمانەکان بە سەرکەوتوویی جێبەجێ بوون.</p>';
    res.forEach((r) => {
      o.insertAdjacentHTML('beforeend', '<table><tr>' + r.columns.map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr>' + r.values.map((v) => '<tr>' + v.map((x) => '<td>' + esc(x === null ? 'NULL' : x) + '</td>').join('') + '</tr>').join('') + '</table>');
    });
  } catch (e) { o.innerHTML = '<pre style="color:#fca5a5;white-space:pre-wrap">' + esc(e.message) + '</pre>'; }
});
<\/script></body>`;
}

const EMPTY = '<body dir="rtl" style="margin:0;display:grid;place-items:center;min-height:100vh;font:14px Vazirmatn,Tahoma,sans-serif;color:#6b7b75;background:#fff"><p>ئەنجامەکە لێرە دەردەکەوێت</p></body>';

export function buildPreview(type, files) {
  if (!files.length) return EMPTY;
  if (type === 'html') return htmlPreview(files);
  if (type === 'js') return jsPreview(files);
  if (type === 'react') return reactPreview(files);
  if (type === 'ts') return tsPreview(files);
  if (type === 'sql') return sqlPreview(files);
  return '';
}
