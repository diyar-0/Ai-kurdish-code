import { Sparkles, FileCode2 } from 'lucide-react';

// وێنەیەکی ئاوەڵای پرۆژەکە (تەنها بۆ پیشاندان)
export default function Showcase() {
  return (
    <div className="relative mx-auto max-w-5xl px-6 pb-20">
      <div aria-hidden="true" className="absolute inset-x-24 -top-6 h-40 rounded-full bg-sun/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-pop">
        <div className="flex h-10 items-center gap-2 border-b border-line px-4" dir="ltr">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" /><span className="size-2.5 rounded-full bg-[#febc2e]/80" /><span className="size-2.5 rounded-full bg-[#28c840]/80" />
          <span className="mx-auto rounded-md bg-surface px-10 py-0.5 font-mono text-[11px] text-subtle">kurdish-code</span>
          <span className="w-12" />
        </div>
        <div className="grid h-80 md:grid-cols-[1fr_1.35fr_1fr]">
          <div className="hidden flex-col gap-4 border-e border-line p-4 text-[13px] leading-7 md:flex">
            <div className="max-w-[90%] self-start rounded-2xl rounded-ss-md bg-raised px-3.5 py-2 ring-1 ring-line-strong/60">لاپەڕەیەکی سڵاو دروست بکە</div>
            <div className="flex gap-2.5">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-sun/10 text-sun ring-1 ring-sun/20"><Sparkles size={12} /></span>
              <p className="text-fg/85">باشە! لاپەڕەکەم ئامادە کرد. دەتوانیت کۆدەکە دەستکاری بکەیت.</p>
            </div>
          </div>
          <div dir="ltr" className="border-e border-line bg-code">
            <div className="flex h-9 items-center gap-2 border-b border-line bg-panel px-3 font-mono text-[11.5px]">
              <FileCode2 size={13} className="text-[#f97316]" /> index.html
            </div>
            <pre className="m-0 overflow-hidden p-4 font-mono text-[12px] leading-[22px] text-[#d3dcd8]">
              <span className="tk-tag">&lt;div</span> <span className="tk-a">class</span>=<span className="tk-s">"card"</span><span className="tk-tag">&gt;</span>{'\n'}
              {'  '}<span className="tk-tag">&lt;h1&gt;</span>سڵاو کوردستان!<span className="tk-tag">&lt;/h1&gt;</span>{'\n'}
              {'  '}<span className="tk-tag">&lt;p&gt;</span>ئەمە ئەنجامی کۆدەکەیە<span className="tk-tag">&lt;/p&gt;</span>{'\n'}
              <span className="tk-tag">&lt;/div&gt;</span>{'\n\n'}
              <span className="tk-t">.card</span> {'{'}{'\n'}
              {'  '}<span className="tk-p">padding</span>: <span className="tk-n">28px</span>;{'\n'}
              {'  '}<span className="tk-p">border-radius</span>: <span className="tk-n">16px</span>;{'\n'}
              {'  '}<span className="tk-p">background</span>: <span className="tk-n">#151819</span>;{'\n'}
              {'}'}
            </pre>
          </div>
          <div className="flex flex-col bg-white">
            <div className="flex h-9 items-center gap-2 border-b border-line bg-panel px-3 text-xs font-semibold text-fg">
              <span className="size-2 rounded-full bg-leaf" /> ئەنجام
            </div>
            <div className="grid flex-1 place-items-center bg-[#0b0d0e]">
              <div className="rounded-2xl bg-surface px-8 py-6 text-center ring-1 ring-line-strong">
                <div className="font-display text-lg font-bold text-sun">سڵاو کوردستان!</div>
                <div className="mt-1 text-xs text-muted">ئەمە ئەنجامی کۆدەکەیە</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
