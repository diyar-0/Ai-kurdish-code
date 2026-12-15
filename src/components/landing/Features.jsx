import { Sparkles, Play, Package } from 'lucide-react';
import { features } from '../../data/content';

const icons = [Sparkles, Play, Package];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
      <div className="mb-10 max-w-xl">
        <span className="eyebrow">تایبەتمەندییەکان</span>
        <h2 className="mt-2 font-display text-2xl font-bold leading-[1.6] md:text-3xl">هەموو شتێک بۆ نووسینی کۆد، لە یەک شوێن</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((f, i) => {
          const Icon = icons[i];
          return (
            <div key={f.title} className="group rounded-2xl border border-line bg-panel p-7 transition hover:border-line-strong hover:bg-surface">
              <span className="mb-5 grid size-10 place-items-center rounded-xl bg-sun/10 text-sun ring-1 ring-sun/20 transition group-hover:bg-sun/15"><Icon size={19} /></span>
              <h3 className="mb-2 font-display text-lg font-bold">{f.title}</h3>
              <p className="leading-8 text-muted">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
