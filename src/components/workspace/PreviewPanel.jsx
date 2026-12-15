import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Maximize2, Minimize2, RotateCw, SquareTerminal, Download, FolderOpen } from 'lucide-react';
import { buildPreview } from '../../utils/buildPreview';
import RuntimePane from './RuntimePane';

function Step({ n, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-raised font-mono text-xs text-muted ring-1 ring-line-strong">{n}</span>
      <div className="min-w-0 flex-1 pt-0.5 text-sm leading-7 text-muted">{children}</div>
    </li>
  );
}

function RunInfo({ lang }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(lang.run); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* هیچ */ }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-7 overflow-y-auto p-6">
      <div className="text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-surface text-sun ring-1 ring-line-strong">
          <SquareTerminal size={22} />
        </span>
        <h3 className="font-display text-base font-bold leading-8">
          {lang.runtime ? 'ڕەنکردن لە کۆمپیوتەر' : <><bdi dir="ltr">{lang.name}</bdi> لە براوزەر ڕەن ناکرێت</>}
        </h3>
        <p className="mx-auto mt-1 max-w-xs text-sm leading-7 text-muted">بۆ ڕەنکردن، پرۆژەکە لە کۆمپیوتەرەکەت بکەرەوە.</p>
      </div>

      <ol className="w-full max-w-sm space-y-4">
        <Step n="١"><span className="inline-flex items-center gap-1.5"><Download size={14} className="text-subtle" /> دوگمەی «داگرتنی ZIP» لە سەرەوە بکە</span></Step>
        <Step n="٢"><span className="inline-flex items-center gap-1.5"><FolderOpen size={14} className="text-subtle" /> ZIP بکەرەوە و فۆڵدەرەکە لە ترمیناڵ بکەرەوە</span></Step>
        {lang.run && (
          <Step n="٣">
            <span className="mb-2 block">ئەم فەرمانە ڕەن بکە:</span>
            <button
              onClick={copy}
              dir="ltr"
              aria-label="کۆپیکردنی فەرمان"
              className="flex w-full items-center gap-3 rounded-xl border border-line-strong bg-code px-4 py-3 text-left font-mono text-[12.5px] text-[#d3dcd8] transition hover:border-subtle"
            >
              <span className="select-none text-sun">$</span>
              <span className="min-w-0 flex-1 truncate">{lang.run}</span>
              {copied ? <Check size={15} className="shrink-0 text-leaf" /> : <Copy size={15} className="shrink-0 text-subtle" />}
            </button>
          </Step>
        )}
      </ol>
    </div>
  );
}

export default function PreviewPanel({ lang, files, reloadKey, onReload, fullscreen, onToggleFullscreen, onRuntimeResult, className = '' }) {
  // ئەنجامەکە دوای کەمێک وەستانی نووسین نوێ دەبێتەوە، نەک لەسەر هەر پیتێک
  const [settled, setSettled] = useState(files);
  useEffect(() => {
    const t = setTimeout(() => setSettled(files), 150);
    return () => clearTimeout(t);
  }, [files]);
  const srcDoc = useMemo(() => buildPreview(lang.preview, settled), [lang.preview, settled]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e) => e.key === 'Escape' && onToggleFullscreen();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, onToggleFullscreen]);

  const live = Boolean(lang.preview);

  return (
    <aside className={`flex-col bg-panel ${fullscreen ? 'fixed inset-0 z-50 flex animate-fade' : `w-full min-w-0 flex-1 xl:w-(--preview-w) xl:flex-none ${className}`}`}>
      <div className="bar justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className={`relative block size-2 rounded-full ${live ? 'bg-leaf' : 'bg-subtle'}`}>
            {live && <span className="absolute inset-0 animate-ping rounded-full bg-leaf/60" />}
          </span>
          {live ? 'ئەنجام' : 'ڕەنکردن'}
        </div>
        {live && (
          <div className="flex gap-0.5">
            <button onClick={onReload} aria-label="نوێکردنەوە" className="icon-btn"><RotateCw size={15} /></button>
            <button onClick={onToggleFullscreen} aria-label={fullscreen ? 'دەرچوون لە شاشەی تەواو' : 'شاشەی تەواو'} className="icon-btn">
              {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        )}
      </div>
      {live ? (
        <iframe key={reloadKey} title="ئەنجامی کۆد" sandbox="allow-scripts" srcDoc={srcDoc} className="w-full flex-1 border-0 bg-white" />
      ) : (
        lang.runtime ? <RuntimePane lang={lang} files={files} local={<RunInfo lang={lang} />} onRuntimeResult={onRuntimeResult} /> : <RunInfo lang={lang} />
      )}
    </aside>
  );
}
