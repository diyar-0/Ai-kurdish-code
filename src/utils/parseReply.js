// AI replies support explicit <file> tags and ordinary Markdown code fences.
const MARKUP = /\.(html?|xml|svg|md|jsx|tsx)$/i;
const FILE_EXTENSION = /\.(?:html?|css|js|jsx|ts|tsx|json|php|py|sql|md|xml|svg|ya?ml|toml|sh|txt)$/i;

function unescapeCode(name, text) {
  let t = text.replace(/&#x20;|&#32;/gi, ' ');
  if (!MARKUP.test(name)) {
    t = t.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;/gi, "'").replace(/&amp;/g, '&');
  }
  return t;
}

function safeFilename(value) {
  const name = value
    .trim()
    .replace(/^[`'"[{(]+|[`'"\]},;:)]+$/g, '')
    .replace(/\\/g, '/')
    .replace(/^\.\/+/, '');

  if (!name || name.startsWith('/') || /^[a-z]:/i.test(name)) return null;
  const parts = name.split('/');
  if (parts.some((part) => !part || part === '.' || part === '..')) return null;
  if (!FILE_EXTENSION.test(name)) return null;
  return name;
}

function filenameFromText(text) {
  const matches = text.match(/(?:^|[\s`'"([{])([A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.(?:html?|css|js|jsx|ts|tsx|json|php|py|sql|md|xml|svg|ya?ml|toml|sh|txt))(?=$|[\s`'")\]},:])/gim);
  if (!matches?.length) return null;
  const candidate = matches[matches.length - 1].trim().match(/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.[A-Za-z0-9]+$/)?.[0];
  return candidate ? safeFilename(candidate) : null;
}

function languageExtension(language) {
  const value = language.toLowerCase();
  if (/\b(php)\b/.test(value)) return 'php';
  if (/\b(jsx|react)\b/.test(value)) return 'jsx';
  if (/\b(tsx)\b/.test(value)) return 'tsx';
  if (/\b(typescript|ts)\b/.test(value)) return 'ts';
  if (/\b(html|tailwind)\b/.test(value)) return 'html';
  if (/\b(css)\b/.test(value)) return 'css';
  if (/\b(javascript|js)\b/.test(value)) return 'js';
  if (/\b(python|py)\b/.test(value)) return 'py';
  if (/\b(sql)\b/.test(value)) return 'sql';
  if (/\b(json)\b/.test(value)) return 'json';
  return 'txt';
}

function defaultFilename(extension, occurrence, existingFiles) {
  const preferred = {
    php: ['index.php', 'main.php'],
    html: ['index.html'],
    css: ['style.css'],
    js: ['index.js', 'script.js'],
    jsx: ['App.jsx'],
    ts: ['index.ts'],
    tsx: ['App.tsx'],
    py: ['main.py'],
    sql: ['query.sql'],
    json: ['package.json', 'data.json'],
  }[extension] || [];
  const existing = occurrence === 0
    ? preferred.map((name) => existingFiles.find((file) => file.name === name)).find(Boolean)
      || existingFiles.find((file) => file.name.toLowerCase().endsWith('.' + extension))
    : null;
  if (existing) return existing.name;

  const base = {
    php: 'index.php',
    html: 'index.html',
    css: 'style.css',
    js: 'script.js',
    jsx: 'App.jsx',
    ts: 'index.ts',
    tsx: 'App.tsx',
    py: 'main.py',
    sql: 'query.sql',
    json: 'data.json',
    txt: 'output.txt',
  }[extension] || 'output.' + extension;

  if (occurrence === 0) return base;
  const stem = base.slice(0, -(extension.length + 1));
  return `${stem}-${occurrence + 1}.${extension}`;
}

function stripPartialProtocolTag(text) {
  const start = text.lastIndexOf('<');
  if (start === -1) return text;
  const tail = text.slice(start).toLowerCase();
  if (
    '<file'.startsWith(tail) ||
    tail.startsWith('<file ') ||
    '<new_project'.startsWith(tail) ||
    tail.startsWith('<new_project')
  ) return text.slice(0, start);
  return text;
}

function parseCodeFences(raw, language, existingFiles) {
  const files = [];
  let text = '';
  let cursor = 0;
  const extensionCounts = new Map();

  while (cursor < raw.length) {
    const opening = /(^|\n)[ \t]*(```|~~~)([^\r\n]*)\r?\n/g;
    opening.lastIndex = cursor;
    const match = opening.exec(raw);
    if (!match) {
      text += raw.slice(cursor);
      break;
    }

    const start = match.index + match[1].length;
    text += raw.slice(cursor, start);
    const bodyStart = opening.lastIndex;
    const fence = match[2];
    const closing = new RegExp(`(?:^|\\n)[ \\t]*${fence}[ \\t]*(?=\\n|$)`, 'g');
    closing.lastIndex = bodyStart;
    const endMatch = closing.exec(raw);
    const bodyEnd = endMatch ? endMatch.index : raw.length;
    const body = raw.slice(bodyStart, bodyEnd).replace(/\r?\n$/, '');
    const info = match[3].trim();
    const infoName = info.match(/(?:filename|file|path)\s*=\s*["']?([^"'\s"']+)|(?:^|\s)([A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.[A-Za-z0-9]+)(?=\s|$)|(?:^|:)([A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.[A-Za-z0-9]+)$/i);
    const hintedName = safeFilename(infoName?.[1] || infoName?.[2] || infoName?.[3] || '')
      || filenameFromText(raw.slice(Math.max(0, start - 240), start));
    const extension = languageExtension(info || hintedName?.split('.').pop() || language);
    const occurrence = extensionCounts.get(extension) || 0;
    const name = hintedName || defaultFilename(extension, occurrence, existingFiles);

    files.push({ name, content: unescapeCode(name, body) });
    extensionCounts.set(extension, occurrence + 1);
    cursor = endMatch ? closing.lastIndex : raw.length;
  }

  return { text, files };
}

export function parseReply(raw, { lang = '', existingFiles = [] } = {}) {
  const files = [];
  let text = '';
  let i = 0;
  const open = /<file\s+name=["']([^"']+)["']\s*>\r?\n?/g;
  for (;;) {
    open.lastIndex = i;
    const m = open.exec(raw);
    if (!m) { text += raw.slice(i); break; }
    text += raw.slice(i, m.index);
    const end = raw.indexOf('</file>', open.lastIndex);
    const body = end === -1 ? raw.slice(open.lastIndex) : raw.slice(open.lastIndex, end);
    const content = body.replace(/^```[\w-]*\r?\n/, '').replace(/\r?\n```\s*$/, '').replace(/\n$/, '');
    files.push({ name: m[1].trim(), content: unescapeCode(m[1].trim(), content) });
    if (end === -1) break;
    i = end + 7;
  }

  const fresh = /<new_project\s*\/?>/.test(text);
  const clean = stripPartialProtocolTag(text.replace(/<new_project\s*\/?>/g, ''));
  const parsed = parseCodeFences(clean, lang, existingFiles);
  const finalText = stripPartialProtocolTag(parsed.text).trim();

  return { text: finalText, files: [...files, ...parsed.files], fresh };
}
