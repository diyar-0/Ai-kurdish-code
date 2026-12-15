import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/content';
import { isolateLtr } from '../../utils/bidi';

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-6 pb-24">
      <div className="mb-8">
        <span className="eyebrow">پرسیار</span>
        <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">پرسیاری باو</h2>
      </div>
      <div className="space-y-2.5">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-line bg-panel px-5 py-4 transition open:border-line-strong open:bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown size={18} className="shrink-0 text-muted transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-8 text-muted">{isolateLtr(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
