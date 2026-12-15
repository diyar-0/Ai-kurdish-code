import { ArrowRight, Download, Play } from 'lucide-react';
import Logo from '../Logo';
import LangBadge from '../LangBadge';

export default function WorkspaceHeader({ lang, title, canRun, canDownload, onBack, onZip, onRun }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="hidden sm:block"><Logo /></div>
        <span aria-hidden="true" className="hidden h-5 w-px bg-line-strong sm:block" />
        <button onClick={onBack} className="btn btn-quiet h-8 px-2.5">
          <ArrowRight size={15} /> <span className="max-sm:sr-only">سەرەتا</span>
        </button>
        <div className="hidden min-w-0 items-center gap-2.5 text-sm md:flex">
          <LangBadge lang={lang} size={20} />
          <bdi dir="ltr" className="text-muted">{lang.name}</bdi>
          <span aria-hidden="true" className="text-line-strong">/</span>
          <span className="max-w-[280px] truncate font-medium">{title}</span>
        </div>
      </div>
      <div className="ms-auto flex items-center gap-2">
        <button
          onClick={onZip}
          disabled={!canDownload}
          title={canDownload ? 'داگرتنی پڕۆژە' : 'سەرەتا پڕۆژەیەک دروست بکە'}
          className="btn btn-outline disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Download size={15} /> <span className="max-sm:sr-only">داگرتنی ZIP</span>
        </button>
        {canRun && (
          <button onClick={onRun} aria-label="ڕەن" className="btn btn-primary max-sm:px-2.5">
            <Play size={13} fill="currentColor" /> <span className="max-sm:sr-only">ڕەن</span>
          </button>
        )}
      </div>
    </header>
  );
}
