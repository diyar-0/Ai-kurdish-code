import { Fragment } from 'react';

// هایلایتکەری سووکی سینتاکس — بێ هیچ پاکێجێکی دەرەکی.
// کۆدەکە دەکاتە span ی ڕەنگاوڕەنگ؛ ئیدیتۆرەکە لەسەر textarea ـیەکی ڕوون دایدەنێت.

const set = (s) => new Set(s.split(' '));

const KW = {
  js: set('const let var function return if else for while do switch case break continue new class extends import export default from async await try catch finally throw typeof instanceof in of this super null undefined true false void yield static get set delete interface type enum implements public private protected readonly as'),
  cs: set('using namespace class struct interface enum static void public private protected internal return if else for foreach while do switch case break continue new var const readonly string int bool double float long char object null true false try catch finally throw async await get set override virtual abstract in is as out ref params this base'),
  java: set('import package class interface enum extends implements public private protected static final void return if else for while do switch case break continue new int boolean double float long char String null true false try catch finally throw throws this super abstract synchronized'),
  cpp: set('include define using namespace class struct enum template typename public private protected static const void return if else for while do switch case break continue new delete int bool double float long char auto null nullptr true false try catch throw this virtual override std'),
  php: set('function return if else elseif foreach for while do switch case break continue new class extends implements public private protected static echo print null true false try catch finally throw use namespace as require include const var array'),
  go: set('package import func return if else for range switch case break continue go defer chan select struct interface map type var const nil true false default fallthrough'),
  rust: set('fn let mut const return if else for while loop match break continue struct enum impl trait pub use mod crate self Self as in where move ref static true false Some None Ok Err unsafe async await dyn type'),
  py: set('def class return if elif else for while in not and or is import from as try except finally raise with lambda pass break continue None True False yield global nonlocal async await del assert'),
  sql: set('select from where insert into values update set delete create table drop alter add primary key foreign references order by group having join left right inner outer on as and or not null limit offset distinct count sum avg min max like in between is default unique index view varchar int integer text boolean date asc desc'),
  kotlin: set('val var fun return if else when for in while do break continue class object interface enum data sealed abstract final open override private public protected internal package import null true false this super is as try catch finally throw suspend'),
  swift: set('let var func return if else guard switch case break continue for in while repeat class struct enum protocol extension import public private internal static final override nil true false self super defer throw throws try catch async await'),
  sh: set('if then else elif fi for while do done case esac in function return exit export local readonly source alias cd echo printf pwd ls cat grep find mkdir rm cp mv touch chmod chown sudo apt brew npm npx node python pip git docker curl'),
  docker: set('from as run cmd label expose env add copy entrypoint volume user workdir arg healthcheck shell stopsignal'),
};

const FAMILY = {
  js: 'js', jsx: 'jsx', ts: 'js', tsx: 'jsx', mjs: 'js', cjs: 'js', json: 'json',
  html: 'html', htm: 'html', css: 'css',
  py: 'py', cs: 'cs', java: 'java', cpp: 'cpp', cc: 'cpp', c: 'cpp', h: 'cpp', hpp: 'cpp',
  php: 'php', go: 'go', rs: 'rust', sql: 'sql', kt: 'kotlin', swift: 'swift',
  sh: 'sh', bash: 'sh', dockerfile: 'docker',
};

export const familyOf = (name) => FAMILY[name.split('.').pop().toLowerCase()] ?? 'text';

const span = (cls, text, key) => <span key={key} className={cls}>{text}</span>;

// ڕێکخەرێکی گشتی بۆ زمانە C-ئاسا و پایتۆن و SQL
function codeTokens(code, fam) {
  const kws = KW[fam === 'jsx' ? 'js' : fam];
  const lineComment = ['py', 'sh', 'docker'].includes(fam) ? '#' : fam === 'sql' ? '--' : fam === 'php' ? '(?:\\/\\/|#)' : '\\/\\/';
  const blockComment = fam === 'py' ? '"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'' : '\\/\\*[\\s\\S]*?\\*\\/';
  const jsxTag = fam === 'jsx' ? '|(<\\/?)([A-Za-z][\\w.-]*)(?=[\\s/>])' : '|(?!)()()';
  const re = new RegExp(
    `(${blockComment}|${lineComment}[^\\n]*)` +      // 1 comment
    `|("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`)` + // 2 string
    `|\\b(\\d[\\d_]*(?:\\.\\d+)?)\\b` +                // 3 number
    jsxTag +                                          // 4,5 jsx tag
    `|([A-Za-z_$][\\w$]*)`,                           // 6 identifier
    'g'
  );
  const out = [];
  let last = 0, m, i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [txt, com, str, num, lt, tag, id] = m;
    if (com) out.push(span('tk-c', txt, i++));
    else if (str) out.push(span('tk-s', txt, i++));
    else if (num) out.push(span('tk-n', txt, i++));
    else if (tag) { out.push(lt); out.push(span('tk-tag', tag, i++)); }
    else if (id) {
      const w = fam === 'sql' ? id.toLowerCase() : id;
      const rest = code.slice(re.lastIndex, re.lastIndex + 1);
      if (kws.has(w)) out.push(span('tk-k', txt, i++));
      else if (rest === '(') out.push(span('tk-f', txt, i++));
      else if (/^[A-Z][a-z]/.test(id)) out.push(span('tk-t', txt, i++));
      else out.push(txt);
    } else out.push(txt);
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

function cssTokens(code) {
  const re = /(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|vh|vw|vmin|s|ms|deg|fr|ch)?)(?![\w-])|(@[\w-]+)|([\w-]+)(?=\s*:(?!:))|(\.[\w-]+|#[\w-]+|::?[\w-]+)/g;
  const out = [];
  let last = 0, m, i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [txt, com, str, hex, num, at, prop, sel] = m;
    const cls = com ? 'tk-c' : str ? 'tk-s' : hex ? 'tk-n' : num ? 'tk-n' : at ? 'tk-k' : prop ? 'tk-p' : sel ? 'tk-a' : null;
    out.push(cls ? span(cls, txt, i++) : txt);
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

function htmlTokens(code) {
  const out = [];
  // <script> و <style> ناوەڕۆکەکەیان بە زمانی خۆیان هایلایت دەکرێت
  const block = /(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi;
  let last = 0, m, k = 0;
  const push = (arr) => out.push(<Fragment key={k++}>{arr}</Fragment>);
  while ((m = block.exec(code))) {
    push(markup(code.slice(last, m.index)));
    push(markup(m[1]));
    push(m[2].toLowerCase() === 'script' ? codeTokens(m[3], 'js') : cssTokens(m[3]));
    push(markup(m[4]));
    last = block.lastIndex;
  }
  push(markup(code.slice(last)));
  return out;
}

function markup(code) {
  const re = /(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w-]*)|("[^"]*"|'[^']*')|([A-Za-z_:@][\w:.-]*)(?==)|(\/?>)|(<!doctype[^>]*>)/gi;
  const out = [];
  let last = 0, m, i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [txt, com, lt, tag, str, attr, gt, doc] = m;
    if (com || doc) out.push(span('tk-c', txt, i++));
    else if (tag) { out.push(lt); out.push(span('tk-tag', tag, i++)); }
    else if (str) out.push(span('tk-s', txt, i++));
    else if (attr) out.push(span('tk-a', txt, i++));
    else if (gt) out.push(txt);
    else out.push(txt);
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

function jsonTokens(code) {
  const re = /("(?:\\.|[^"\\\n])*")(\s*:)?|\b(-?\d+(?:\.\d+)?)\b|\b(true|false|null)\b/g;
  const out = [];
  let last = 0, m, i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    if (m[1]) { out.push(span(m[2] ? 'tk-p' : 'tk-s', m[1], i++)); if (m[2]) out.push(m[2]); }
    else out.push(span(m[3] ? 'tk-n' : 'tk-k', m[0], i++));
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function highlight(code, fileName) {
  const fam = familyOf(fileName);
  if (fam === 'text') return code;
  if (fam === 'html') return htmlTokens(code);
  if (fam === 'css') return cssTokens(code);
  if (fam === 'json') return jsonTokens(code);
  return codeTokens(code, fam);
}

// ڕەنگی ئایکۆنی فایل بەپێی پاشگر
const COLORS = {
  html: '#f97316', css: '#60a5fa', js: '#facc15', jsx: '#38bdf8', ts: '#60a5fa', tsx: '#38bdf8',
  json: '#e9c46a', py: '#3b82f6', cs: '#a78bfa', java: '#f87171', cpp: '#818cf8', php: '#8b5cf6',
  go: '#22d3ee', rs: '#fb923c', sql: '#2dd4bf',
};
export const fileColor = (name) => COLORS[name.split('.').pop().toLowerCase()] ?? '#8a9a95';
