import { useEffect, useState } from 'react';
import { Code2, X } from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import LangBadge from './LangBadge';

export default function LanguageModal({ onClose, onSelect }) {
  const [customName, setCustomName] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid animate-fade place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="زمانێک هەڵبژێرە" onClick={(e) => e.stopPropagation()} className="w-full max-w-xl animate-pop rounded-3xl border border-line bg-panel p-6 shadow-pop">
        <div className="mb-1 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">بە چ زمانێک بنووسین؟</h3>
          <button onClick={onClose} aria-label="داخستن" className="icon-btn"><X size={18} /></button>
        </div>
        <p className="mb-5 text-sm text-muted">زمانی پرۆژەکە هەڵبژێرە، هەر کاتێک دەتوانیت چاتێکی نوێ بە زمانێکی تر بکەیتەوە.</p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {LANGUAGES.map((l) => (
            <button key={l.id} onClick={() => onSelect(l.id)} className="group flex items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-line-strong hover:bg-raised">
              <LangBadge lang={l} size={26} /> <bdi dir="ltr">{l.name}</bdi>
            </button>
          ))}
        </div>
        <form
          className="mt-4 rounded-2xl border border-line-strong bg-surface/70 p-3"
          onSubmit={(event) => {
            event.preventDefault();
            const name = customName.trim();
            if (name) onSelect({ id: 'custom', name });
          }}
        >
          <label htmlFor="custom-language" className="mb-2 flex items-center gap-2 text-sm font-medium">
            <Code2 size={16} className="text-sun" /> تەکنەلۆژیاکانی خۆت بنووسە
          </label>
          <div className="flex gap-2">
            <input
              id="custom-language"
              dir="auto"
              value={customName}
              onChange={(event) => setCustomName(event.target.value)}
              placeholder="نموونە: HTML + Tailwind + PHP"
              maxLength={80}
              required
              className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-panel px-3 text-sm outline-none placeholder:text-subtle focus:border-sun/60 focus:ring-4 focus:ring-sun/10"
            />
            <button type="submit" disabled={!customName.trim()} className="btn btn-primary shrink-0 disabled:opacity-50">دەستپێکردن</button>
          </div>
        </form>
      </div>
    </div>
  );
}
