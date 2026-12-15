import { useState } from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { LANGUAGES } from '../../data/languages';
import { suggestions } from '../../data/content';
import { isolateLtr } from '../../utils/bidi';
import LangBadge from '../LangBadge';
import Showcase from './Showcase';

export default function Hero({ onStart }) {
  const [lang, setLang] = useState('html');
  const [customLang, setCustomLang] = useState('');
  const [prompt, setPrompt] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const selectedLang = lang === 'custom' || customLang.trim()
      ? { id: 'custom', name: customLang.trim() }
      : lang;
    if (lang === 'custom' && !customLang.trim()) return;
    onStart({ lang: selectedLang, prompt: prompt.trim() });
  };

  const startCustom = () => {
    const name = customLang.trim();
    if (!name) return;
    onStart({ lang: { id: 'custom', name }, prompt: prompt.trim() });
  };

  return (
    <header className="relative overflow-hidden">
      {/* تۆڕ و درەوشانەوەی پشتەوە */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 55% 60% at 50% 0%, rgba(245,184,46,.16), transparent 70%), linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
          backgroundSize: 'auto, 56px 56px, 56px 56px',
          maskImage: 'linear-gradient(to bottom, #000 35%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 35%, transparent 95%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 pb-16 pt-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-4 py-1.5 text-[13px] text-muted">
          <span className="relative block size-2 rounded-full bg-leaf">
            <span className="absolute inset-0 animate-ping rounded-full bg-leaf/60" />
          </span>
          یەکەم کۆدنووسی AI بە کوردی
        </span>
        <h1 className="mt-7 bg-linear-to-b from-fg to-fg/55 bg-clip-text font-display text-4xl font-extrabold leading-[1.5] text-transparent md:text-6xl md:leading-[1.45]">
          چی دروست بکەین ئەمڕۆ؟
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-9 text-muted">
          زمانێک هەڵبژێرە، بە کوردی وەسفی بکە، و کۆدەکە لەگەڵ ئەنجامەکەی ئامادە دەبێت.
        </p>

        <form onSubmit={submit} className="mt-10 rounded-3xl border border-line-strong bg-panel p-3 text-start shadow-pop transition focus-within:border-sun/50 focus-within:ring-4 focus-within:ring-sun/10">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e); }}
            rows={3}
            aria-label="داواکاری"
            placeholder="بنووسە چ پرۆژەیەک دەتەوێت... بۆ نموونە: کاڵکوڵەیتەرێک بە ڕەنگی زەرد"
            className="block w-full resize-none bg-transparent px-3 py-2 text-base leading-8 outline-none placeholder:text-subtle"
          />
          <div className="flex flex-col gap-3 border-t border-line pt-3">
            <div role="radiogroup" aria-label="زمان" className="flex flex-wrap gap-1.5">
              {LANGUAGES.map((l) => {
                const on = l.id === lang;
                return (
                  <button
                    key={l.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={l.name}
                    onClick={() => setLang(l.id)}
                    className={`flex items-center gap-1.5 rounded-full border py-1 ps-1.5 pe-3 text-[13px] font-medium transition ${on ? 'border-sun/70 bg-sun/10 text-fg' : 'border-line-strong text-muted hover:border-subtle hover:text-fg'}`}
                  >
                    <LangBadge lang={l} size={20} /> <bdi dir="ltr">{l.name}</bdi>
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={lang === 'custom'}
                aria-label="تەکنەلۆژیاکانی تر"
                onClick={() => setLang('custom')}
                className={`flex items-center gap-1.5 rounded-full border py-1 ps-3 pe-3 text-[13px] font-medium transition ${lang === 'custom' ? 'border-sun/70 bg-sun/10 text-fg' : 'border-line-strong text-muted hover:border-subtle hover:text-fg'}`}
              >
                <bdi dir="ltr">Other</bdi>
              </button>
            </div>
            <div className="flex items-end gap-3">
              <button type="submit" aria-label="دەستپێکردن" disabled={lang === 'custom' && !customLang.trim()} className="btn btn-primary size-10 shrink-0 !p-0 disabled:opacity-50">
                <ArrowUp size={20} strokeWidth={2.75} />
              </button>
            </div>
            <div className="rounded-2xl border border-line-strong bg-surface/50 p-3">
              <label htmlFor="landing-custom-tech" className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Code2 size={15} className="text-sun" />
                تەکنەلۆژیاکانی خۆت بنووسە
              </label>
              <div className="flex gap-2">
                <input
                  id="landing-custom-tech"
                  dir="auto"
                  value={customLang}
                  onChange={(e) => setCustomLang(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      startCustom();
                    }
                  }}
                  placeholder="نموونە: HTML + Tailwind + PHP"
                  maxLength={80}
                  className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-panel/70 px-3 text-sm outline-none placeholder:text-subtle focus:border-sun/60 focus:ring-4 focus:ring-sun/10"
                />
                <button type="button" onClick={startCustom} disabled={!customLang.trim()} className="btn btn-primary shrink-0 disabled:opacity-50">
                  دەستپێکردن
                </button>
              </div>
            </div>
          </div>
        </form>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button key={s} onClick={() => setPrompt(s)} className="rounded-full border border-line-strong px-4 py-1.5 text-sm text-muted transition hover:border-subtle hover:bg-surface hover:text-fg">
              {isolateLtr(s)}
            </button>
          ))}
        </div>
      </div>
      <Showcase />
    </header>
  );
}
