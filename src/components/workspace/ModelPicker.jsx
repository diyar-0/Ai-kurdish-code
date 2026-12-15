import { useEffect, useState } from 'react';
import { ChevronDown, Wand2 } from 'lucide-react';

const field = 'h-8 w-full appearance-none rounded-xl border border-line bg-surface/70 ps-3 pe-8 text-xs text-fg outline-none transition hover:border-line-strong focus:border-sun/60 focus:ring-4 focus:ring-sun/10';

function Select({ value, onChange, label, children }) {
  return (
    <div className="relative min-w-0 flex-1">
      <select dir="ltr" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={field}>{children}</select>
      <ChevronDown size={13} className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-subtle" />
    </div>
  );
}

// تەنها ئەو دابینکەر و مۆدێلانەی لە .env دانراون پیشان دەدرێن
export default function ModelPicker({ value, onChange }) {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    fetch('/api/providers').then((r) => r.json()).then(setInfo).catch(() => setInfo({ providers: [], offline: true }));
  }, []);

  const list = info?.providers ?? [];
  const p = list.find((x) => x.id === value.provider);

  // ئەگەر دابینکەری هەڵبژێردراو چیتر لە .env نەما، دەگەڕێتەوە سەر Auto
  useEffect(() => {
    if (info && value.provider !== 'auto' && !p) onChange({ provider: 'auto', model: 'fast' });
  }, [info]); // eslint-disable-line react-hooks/exhaustive-deps

  const same = p && p.fast === p.smart;
  const model = same || value.model !== 'smart' ? 'fast' : 'smart';

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex gap-1.5">
        <Select label="دابینکەر" value={p ? value.provider : 'auto'} onChange={(provider) => onChange({ provider, model: 'fast' })}>
          <option value="auto">Auto</option>
          {list.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </Select>
        <Select label="مۆدێل" value={model} onChange={(m) => onChange({ ...value, model: m })}>
          {p ? (
            <>
              <option value="fast">{p.fast || 'Fast'}</option>
              {!same && p.smart && <option value="smart">{p.smart}</option>}
            </>
          ) : (
            <>
              <option value="fast">Fast</option>
              <option value="smart">Smart</option>
            </>
          )}
        </Select>
      </div>
      {info?.offline && <p className="flex items-center gap-1.5 text-[11px] text-rose-300"><Wand2 size={11} /> سێرڤەری AI کار ناکات — بە npm run dev بیکەرەوە.</p>}
      {info && !info.offline && !list.length && <p className="text-[11px] text-rose-300">هیچ دابینکەرێک لە .env دانەنراوە.</p>}
    </div>
  );
}
