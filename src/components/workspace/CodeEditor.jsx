import { useMemo, useRef, useState } from 'react';
import { FileCode2, FilePlus2, Plus, X } from 'lucide-react';
import { highlight, fileColor } from '../../utils/highlight';

const LINE = 22; // بەرزی هەر دێڕێک بە پیکسڵ — دەبێت لە gutter و textarea یەک بێت
const PAD = 16;

export default function CodeEditor({ files, activeName, onSelect, onChange, onAdd, onRemove, lang, className = '' }) {
  const file = files.find((f) => f.name === activeName) ?? files[0];
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState(false);
  const taRef = useRef(null);

  const content = file?.content ?? '';
  const fileName = file?.name ?? '';
  const lines = content.split('\n').length;
  // کۆدی هایلایتکراو؛ ئەگەر کۆتایی بە دێڕی نوێ بێت، بۆشاییەک زیاد دەکەین تا دێڕی کۆتایی بژمێردرێت
  const tokens = useMemo(() => highlight(content, fileName), [content, fileName]);

  const track = (t) => {
    const before = t.value.slice(0, t.selectionStart);
    const nl = before.lastIndexOf('\n');
    setCursor({ line: before.split('\n').length, col: t.selectionStart - nl });
  };

  const edit = (t, from, to, insert, caret) => {
    onChange(file.name, t.value.slice(0, from) + insert + t.value.slice(to));
    requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = caret; track(t); });
  };

  const onKeyDown = (e) => {
    const t = e.target;
    const { selectionStart: s, selectionEnd: en, value } = t;
    if (e.key === 'Tab') {
      e.preventDefault();
      edit(t, s, en, '  ', s + 2);
    } else if (e.key === 'Enter' && !e.nativeEvent.isComposing && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      // دێڕی نوێ هەمان بۆشاییی دێڕی پێشوو دەگرێت
      e.preventDefault();
      const start = value.lastIndexOf('\n', s - 1) + 1;
      const indent = value.slice(start, s).match(/^[ \t]*/)[0];
      const extra = /[{([]$/.test(value.slice(start, s).trimEnd()) ? '  ' : '';
      const ins = '\n' + indent + extra;
      edit(t, s, en, ins, s + ins.length);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (onAdd(name)) {
      onSelect(name.trim());
      setName(''); setError(false); setAdding(false);
    } else setError(true);
  };
  const cancel = () => { setAdding(false); setName(''); setError(false); };

  return (
    <div dir="ltr" className={`min-w-0 flex-1 flex-col bg-code ${className}`}>
      {/* تابی فایلەکان */}
      <div className="flex h-11 shrink-0 items-stretch border-b border-line bg-panel">
        <div role="tablist" aria-label="فایلەکان" className="flex min-w-0 items-stretch overflow-x-auto [scrollbar-width:none]">
          {files.map((f) => {
            const on = f.name === file.name;
            return (
              <div
                key={f.name}
                className={`group relative flex shrink-0 items-center border-e border-line transition ${on ? 'bg-code text-fg' : 'text-muted hover:bg-surface/60 hover:text-fg'}`}
              >
                {on && <span className="absolute inset-x-0 top-0 h-0.5 bg-sun" />}
                <button role="tab" aria-selected={on} onClick={() => onSelect(f.name)} className="flex h-full items-center gap-2 ps-3.5 pe-2 font-mono text-[12.5px]">
                  <FileCode2 size={14} style={{ color: fileColor(f.name) }} /> {f.name}
                </button>
                {files.length > 1 && (
                  <button
                    onClick={() => { if (window.confirm('«' + f.name + '» بسڕدرێتەوە؟')) onRemove(f.name); }}
                    aria-label={'سڕینەوەی ' + f.name}
                    className={`me-2 grid size-5 place-items-center rounded text-subtle transition hover:bg-raised hover:text-red-400 focus-visible:opacity-100 group-hover:opacity-100 ${on ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            );
          })}
          {adding && (
            <form onSubmit={submit} className="flex shrink-0 items-center px-2">
              <input
                autoFocus
                dir="ltr"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(false); }}
                onKeyDown={(e) => e.key === 'Escape' && cancel()}
                onBlur={() => !name && cancel()}
                placeholder="file.js"
                aria-label="ناوی فایل"
                aria-invalid={error}
                title={error ? 'ناو بەتاڵە یان دووبارەیە' : undefined}
                className={`h-7 w-32 rounded-md border bg-surface px-2 font-mono text-[12.5px] outline-none ${error ? 'border-red-400' : 'border-line-strong focus:border-sun/60'}`}
              />
            </form>
          )}
        </div>
        <button onClick={() => setAdding(true)} aria-label="فایلی نوێ" className="icon-btn my-auto ms-1.5">
          <Plus size={15} />
        </button>
      </div>

      {file ? (
        <>
      {/* ئیدیتۆر: هایلایت لە ژێرەوە، textarea ی ڕوون لەسەرەوە */}
      <div className="relative min-h-0 flex-1 overflow-auto" onClick={(e) => { if (e.target === e.currentTarget) taRef.current?.focus(); }}>
        <div className="flex min-h-full min-w-max">
          <div
            aria-hidden="true"
            className="sticky left-0 z-10 shrink-0 select-none bg-code pe-3 ps-4 text-right font-mono text-[12.5px] text-subtle/70"
            style={{ paddingTop: PAD, paddingBottom: PAD, lineHeight: LINE + 'px' }}
          >
            {Array.from({ length: lines }, (_, i) => (
              <div key={i} className={i + 1 === cursor.line ? 'text-fg/80' : ''}>{i + 1}</div>
            ))}
          </div>
          <div className="relative grid flex-1 pe-8" style={{ paddingTop: PAD, paddingBottom: PAD }}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bg-white/[.035]"
              style={{ top: PAD + (cursor.line - 1) * LINE, height: LINE }}
            />
            <pre
              aria-hidden="true"
              className="pointer-events-none relative m-0 whitespace-pre font-mono text-[13px] text-[#d3dcd8] [font-variant-ligatures:none] [grid-area:1/1] [tab-size:2]"
              style={{ lineHeight: LINE + 'px' }}
            >
              {tokens}
              {content.endsWith('\n') ? ' ' : ''}
            </pre>
            <textarea
              key={file.name}
              ref={taRef}
              value={content}
              onChange={(e) => { onChange(file.name, e.target.value); track(e.target); }}
              onKeyDown={onKeyDown}
              onSelect={(e) => track(e.target)}
              spellCheck={false}
              wrap="off"
              autoCapitalize="off"
              autoCorrect="off"
              aria-label={'کۆدی ' + file.name}
              className="relative m-0 block h-full w-full resize-none overflow-hidden whitespace-pre border-0 bg-transparent p-0 font-mono text-[13px] text-transparent caret-sun outline-none selection:bg-sun/25 [font-variant-ligatures:none] [grid-area:1/1] [tab-size:2]"
              style={{ lineHeight: LINE + 'px' }}
            />
          </div>
        </div>
      </div>

        </>
      ) : (
        <div dir="rtl" className="grid min-h-0 flex-1 animate-rise place-items-center p-6 text-center">
          <div>
            <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-surface text-subtle ring-1 ring-line"><FilePlus2 size={20} /></span>
            <p className="text-sm font-medium">هێشتا هیچ فایلێک نییە</p>
            <p className="mx-auto mt-1 max-w-56 text-xs leading-6 text-subtle">داواکارییەکەت لە چات بنووسە تا فایلەکان لێرە دروست بن، یان خۆت فایلێک زیاد بکە.</p>
          </div>
        </div>
      )}

      {/* هێڵی دۆخ */}
      <div className="flex h-7 shrink-0 items-center gap-4 border-t border-line bg-panel px-3 font-mono text-[11px] text-subtle">
        <span>Ln {cursor.line}, Col {cursor.col}</span>
        <span className="hidden sm:inline">Spaces: 2</span>
        <span className="ms-auto flex items-center gap-4">
          <span className="hidden sm:inline">UTF-8</span>
          <span style={{ color: lang?.color }}>{lang?.name}</span>
        </span>
      </div>
    </div>
  );
}
