import { useState } from 'react';

// دابەشکەری پانێڵەکان: بکێشە بۆ گۆڕینی پانی، یان بە تیری کیبۆرد
export default function Resizer({ label, onDrag, onStep }) {
  const [active, setActive] = useState(false);

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      tabIndex={0}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setActive(true); }}
      onPointerMove={(e) => { if (active) onDrag(e.clientX); }}
      onPointerUp={() => setActive(false)}
      onPointerCancel={() => setActive(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); onStep(-16); }
        if (e.key === 'ArrowRight') { e.preventDefault(); onStep(16); }
      }}
      className={`group relative z-10 hidden w-px shrink-0 cursor-col-resize touch-none outline-none transition-colors xl:block ${active ? 'bg-sun' : 'bg-line hover:bg-sun/70 focus-visible:bg-sun'}`}
    >
      <span className="absolute inset-y-0 -inset-x-1.5" />
    </div>
  );
}
