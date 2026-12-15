import { useEffect, useState } from 'react';
import { AlertTriangle, ChevronDown, X } from 'lucide-react';

export default function ProviderLimitModal({ currentProvider, excludedProviders = [], onClose, onSelect }) {
  const [providers, setProviders] = useState([]);
  const [selection, setSelection] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadProviders = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/providers');
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      const available = data.providers ?? [];
      const alternatives = available.filter((item) =>
        item.id !== currentProvider && !excludedProviders.includes(item.id)
      );
      setProviders(alternatives);
      if (alternatives.length) {
        const provider = alternatives[0];
        setSelection({ provider: provider.id, model: 'fast' });
      } else {
        setSelection(null);
      }
    } catch (e) {
      setError('نەتوانرا لیستی دابینکەرەکان بهێنرێت: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProviders(); }, [currentProvider, excludedProviders]);

  const provider = providers.find((item) => item.id === selection?.provider);
  const same = provider && provider.fast === provider.smart;

  const selectProvider = (id) => {
    setSelection({ provider: id, model: 'fast' });
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" role="presentation">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="provider-limit-title"
        className="w-full max-w-md rounded-3xl border border-line-strong bg-panel p-5 shadow-2xl"
      >
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-sun/10 text-sun">
            <AlertTriangle size={19} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="provider-limit-title" className="font-display text-base font-bold">سنووری دابینکەر تەواو بوو</h2>
            <p className="mt-1 text-sm leading-7 text-muted">دابینکەرێکی تر و مۆدێلێک هەڵبژێرە؛ گفتوگۆ و داواکارییەکەت دەمێننەوە و لە هەمان شوێنەوە بەردەوام دەبێت.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="داخستن" className="icon-btn -me-2 -mt-2"><X size={16} /></button>
        </div>

        {loading ? (
          <p role="status" className="mt-5 text-sm text-muted">دابینکەرەکان دەهێنرێن…</p>
        ) : error ? (
          <div className="mt-5">
            <p role="alert" className="text-sm text-rose-300">{error}</p>
            <button type="button" onClick={loadProviders} className="btn btn-outline mt-3">هەوڵدانەوە</button>
          </div>
        ) : providers.length === 0 ? (
          <div role="alert" className="mt-5 text-sm leading-7 text-rose-300">
            هیچ دابینکەرێکی بەردەست نییە کە سنووری تەواو نەبووبێت. دابینکەرێکی تر لە <code dir="ltr">.env</code> زیاد بکە یان دواتر هەوڵبدەوە.
          </div>
        ) : (
          <>
            <label className="mt-5 block text-xs text-muted">
              دابینکەر
              <span className="relative mt-1 block">
                <select
                  dir="ltr"
                  value={selection?.provider ?? ''}
                  onChange={(event) => selectProvider(event.target.value)}
                  className="h-10 w-full appearance-none rounded-xl border border-line-strong bg-surface px-3 pe-9 text-sm text-fg outline-none focus:border-sun/60 focus:ring-4 focus:ring-sun/10"
                >
                  {providers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-subtle" />
              </span>
            </label>
            <label className="mt-3 block text-xs text-muted">
              مۆدێل
              <span className="relative mt-1 block">
                <select
                  dir="ltr"
                  value={same ? 'fast' : selection?.model ?? 'fast'}
                  onChange={(event) => setSelection((current) => ({ ...current, model: event.target.value }))}
                  className="h-10 w-full appearance-none rounded-xl border border-line-strong bg-surface px-3 pe-9 text-sm text-fg outline-none focus:border-sun/60 focus:ring-4 focus:ring-sun/10"
                >
                  <option value="fast">{provider?.fast || 'Fast'}</option>
                  {!same && provider?.smart && <option value="smart">{provider.smart}</option>}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-subtle" />
              </span>
            </label>
            <button
              type="button"
              onClick={() => selection && onSelect(selection)}
              disabled={!selection}
              className="btn btn-primary mt-5 w-full disabled:opacity-50"
            >
              هەڵبژاردن و بەردەوامبوون
            </button>
          </>
        )}
      </section>
    </div>
  );
}
