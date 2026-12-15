import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Play, Square, Eraser, Globe, Laptop, Eye, Terminal, Maximize2, Minimize2 } from 'lucide-react';
import { createPyRunner } from '../../utils/pyRunner';

const tone = { out: 'text-fg', err: 'text-rose-300', sys: 'text-subtle italic' };
const EXT = { python: /\.py$/, cpp: /\.(cpp|cc|cxx)$/i, java: /\.java$/i, csharp: /\.cs$/i, go: /\.go$/i, rust: /\.rs$/i, php: /\.php$/i };
const HTML_OUTPUT = /<\/?(?:a|article|aside|b|blockquote|br|button|code|div|em|fieldset|footer|form|h[1-6]|header|hr|i|img|input|label|li|main|nav|ol|option|p|pre|section|small|span|strong|table|tbody|td|textarea|tfoot|th|thead|tr|u|ul)\b[^>]*\/?>/i;

const isHtmlOutput = (output) => /^\s*(?:<!doctype\s+html|<html\b|<body\b)/i.test(output)
  || HTML_OUTPUT.test(output);

// ڕەنکردن لێرە (Python لەناو براوزەر، زمانە کۆمپایلکراوەکان لە ڕێگای /api/run) یان لە کۆمپیوتەر (ZIP + ترمیناڵ)
export default function RuntimePane({ lang, files, local, onRuntimeResult }) {
  const [mode, setMode] = useState('here');
  const [lines, setLines] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | running
  const [input, setInput] = useState('');
  const [htmlOutput, setHtmlOutput] = useState('');
  const [outputView, setOutputView] = useState('preview');
  const [previewFullscreen, setPreviewFullscreen] = useState(false);
  const [runner] = useState(createPyRunner);
  const abortRef = useRef(null);
  const endRef = useRef(null);
  const live = useRef({ files, input });
  live.current = { files, input };

  const run = () => {
    const { files: fs, input: stdin } = live.current;
    const runtimeId = lang.id === 'custom' && /(^|[^a-z0-9])php([^a-z0-9]|$)/i.test(lang.name)
      ? 'php'
      : lang.id;
    const src = fs.filter((f) => EXT[runtimeId]?.test(f.name));
    setMode('here');
    if (!src.length) { setLines([{ k: 'sys', s: 'هێشتا فایلی ' + lang.name + ' نییە.' }]); return; }
    const t0 = performance.now();
    const secs = () => ((performance.now() - t0) / 1000).toFixed(2) + ' چرکە';
    const add = (k, s) => setLines((l) => [...l, { k, s }]);
    setLines([]);
    setHtmlOutput('');
    setStatus('loading');
    let pyStdout = '';
    let pyStderr = '';

    if (runtimeId === 'python') {
      const entry = (src.find((f) => f.name === 'main.py') ?? src[0]).name;
      runner.run(fs, entry, stdin, (m) => {
        if (m.t === 'ready') setStatus('running');
        else if (m.t === 'out') { pyStdout += m.s + '\n'; add('out', m.s); }
        else if (m.t === 'err') { pyStderr += m.s + '\n'; add('err', m.s); }
        else if (m.t === 'done') {
          add('sys', (m.ok ? 'تەواو بوو' : 'بە هەڵە کۆتایی هات') + ' · ' + secs());
          setStatus('idle');
          onRuntimeResult?.({ status: m.ok ? '0' : '1', stdout: pyStdout, stderr: pyStderr, compiler: '' });
        }
        else if (m.t === 'stopped') { add('sys', 'وەستێنرا'); setStatus('idle'); }
      });
      return;
    }

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    fetch('/api/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal, body: JSON.stringify({ lang: runtimeId, files: fs, stdin }) })
      .then((r) => r.json())
      .then((d) => {
        if (d.error) {
          add('err', d.error);
          add('sys', 'بە هەڵە کۆتایی هات · ' + secs());
          onRuntimeResult?.({ status: '1', stdout: '', stderr: d.error, compiler: '' });
          return;
        }
        if (d.compiler) add('err', d.compiler);
        const html = runtimeId === 'php' && isHtmlOutput(d.stdout || '');
        if (html) {
          setHtmlOutput(d.stdout);
          setOutputView('preview');
        } else if (d.stdout) add('out', d.stdout);
        if (d.stderr) add('err', d.stderr);
        const ok = d.status === '0' && !d.compiler;
        add('sys', (ok ? 'تەواو بوو' : 'بە هەڵە کۆتایی هات') + ' · ' + secs() + (d.via ? ' · ' + d.via : ''));
        onRuntimeResult?.({
          status: d.status,
          stdout: d.stdout || '',
          stderr: d.stderr || '',
          compiler: d.compiler || '',
        });
      })
      .catch((e) => add(ctrl.signal.aborted ? 'sys' : 'err', ctrl.signal.aborted ? 'وەستێنرا' : 'پەیوەندی نەکرا: ' + e.message))
      .finally(() => setStatus('idle'));
  };

  const runtimeId = lang.id === 'custom' && /(^|[^a-z0-9])php([^a-z0-9]|$)/i.test(lang.name) ? 'php' : lang.id;
  const isPyRuntime = runtimeId === 'python';
  const stop = () => (isPyRuntime ? runner.stop() : abortRef.current?.abort());

  useEffect(() => {
    window.addEventListener('akc-run', run);
    return () => { window.removeEventListener('akc-run', run); runner.dispose(); abortRef.current?.abort(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [lines]);

  useEffect(() => {
    if (!previewFullscreen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setPreviewFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewFullscreen]);

  const busy = status !== 'idle';
  const seg = (id, Icon, label) => (
    <button onClick={() => setMode(id)} aria-pressed={mode === id} className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition ${mode === id ? 'bg-raised text-fg shadow-sm' : 'text-muted hover:text-fg'}`}>
      <Icon size={13} /> {label}
    </button>
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="p-3 pb-0">
        <div className="flex gap-1 rounded-xl bg-surface p-1 ring-1 ring-line">
          {seg('here', Globe, 'لێرە ڕەن بکە')}
          {seg('local', Laptop, 'لە کۆمپیوتەر')}
        </div>
      </div>

      <div className={`min-h-0 flex-1 flex-col ${mode === 'here' ? 'flex' : 'hidden'}`}>
        <div className="flex items-center gap-2 p-3">
          {busy ? (
            <button onClick={stop} className="btn btn-outline h-8 flex-1"><Square size={12} fill="currentColor" /> وەستاندن</button>
          ) : (
            <button onClick={run} className="btn btn-primary h-8 flex-1"><Play size={12} fill="currentColor" /> ڕەنکردن</button>
          )}
          <button onClick={() => setLines([])} aria-label="پاککردنەوە" className="icon-btn"><Eraser size={15} /></button>
        </div>

        <div dir="ltr" className="mx-3 min-h-0 flex-1 overflow-y-auto rounded-2xl border border-line bg-code p-4 font-mono text-[12.5px] leading-6">
          {status === 'loading' && (
            <div className="flex items-center gap-2 text-subtle">
              <span className="size-1.5 animate-pulse rounded-full bg-sun" />
              {isPyRuntime ? 'Python ئامادە دەکرێت… (یەکەمجار چەند چرکەیەک دەخایەنێت)' : 'کۆمپایل و ڕەنکردن…'}
            </div>
          )}
          {htmlOutput && (
            <div className="mb-3 flex items-center gap-1 rounded-xl bg-surface p-1 ring-1 ring-line">
              <button type="button" onClick={() => setOutputView('preview')} aria-pressed={outputView === 'preview'} className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs ${outputView === 'preview' ? 'bg-raised text-fg' : 'text-muted'}`}><Eye size={13} /> پێشبینین</button>
              <button type="button" onClick={() => setOutputView('output')} aria-pressed={outputView === 'output'} className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs ${outputView === 'output' ? 'bg-raised text-fg' : 'text-muted'}`}><Terminal size={13} /> دەرئەنجام</button>
              {outputView === 'preview' && (
                <button type="button" onClick={() => setPreviewFullscreen(true)} aria-label="پێشبینین بە شاشەی تەواو" title="شاشەی تەواو" className="icon-btn size-7">
                  <Maximize2 size={14} />
                </button>
              )}
            </div>
          )}
          {htmlOutput && outputView === 'preview' ? (
            <iframe title="پێشبینینی دەرئەنجامی PHP" sandbox="allow-scripts" srcDoc={htmlOutput} className="min-h-64 w-full flex-1 rounded-xl border border-line bg-white" />
          ) : !lines.length && status === 'idle' ? (
            <div className="text-subtle">
              ئەنجامی کۆدەکە لێرە دەردەکەوێت.
              {!isPyRuntime && <div className="mt-1 text-[11px]">کۆدەکە بۆ Wandbox دەنێردرێت تا کۆمپایل بکرێت.</div>}
            </div>
          ) : (!htmlOutput || outputView === 'output') && lines.map((l, i) => (
            <div key={i} dir="auto" style={{ unicodeBidi: 'plaintext' }} className={`animate-rise whitespace-pre-wrap break-words ${tone[l.k]}`}>{l.s}</div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="p-3">
          <textarea
            dir="auto"
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="ورودی stdin"
            placeholder="ورودی (stdin) — هەر دێڕێک بۆ یەک خوێندنەوە"
            className="block w-full resize-none rounded-xl border border-line bg-surface/70 px-3 py-2 font-mono text-xs outline-none transition placeholder:text-subtle focus:border-sun/60 focus:ring-4 focus:ring-sun/10"
          />
        </div>
      </div>

      <div className={`min-h-0 flex-1 overflow-y-auto ${mode === 'local' ? 'flex' : 'hidden'}`}>{local}</div>
      {previewFullscreen && createPortal(
        <div className="fixed inset-0 z-[60] flex animate-fade flex-col bg-panel">
          <div className="bar justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <Eye size={15} className="text-leaf" />
              پێشبینینی ئەنجام
            </span>
            <button type="button" onClick={() => setPreviewFullscreen(false)} aria-label="گەڕانەوە لە شاشەی تەواو" title="گەڕانەوە" className="icon-btn">
              <Minimize2 size={15} />
            </button>
          </div>
          <iframe title="پێشبینینی تەواوی PHP" sandbox="allow-scripts" srcDoc={htmlOutput} className="w-full flex-1 border-0 bg-white" />
        </div>,
        document.body
      )}
    </div>
  );
}
