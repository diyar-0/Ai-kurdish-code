import { CodeXml } from 'lucide-react';

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid size-7 place-items-center rounded-lg bg-linear-to-br from-[#ffd36b] to-[#eea10a] text-sun-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/.25),0_6px_18px_-4px_rgb(245_184_46/.55)]">
        <CodeXml size={16} strokeWidth={2.75} />
      </span>
      <span dir="ltr" className="font-display text-[15px] font-extrabold tracking-tight">
        AI Kurdish <span className="text-sun">Code</span>
      </span>
    </div>
  );
}
