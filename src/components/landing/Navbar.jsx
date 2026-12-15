import Logo from '../Logo';

export default function Navbar({ onStart, onLearn }) {
  return (
    <nav className="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <div className="hidden items-center gap-1 text-sm text-muted md:flex">
          <button type="button" onClick={onLearn} className="rounded-lg px-4 py-2 transition hover:bg-surface hover:text-fg">فێرگە</button>
          {[['#features', 'تایبەتمەندی'], ['#faq', 'پرسیاری باو']].map(([href, label]) => (
            <a key={href} href={href} className="rounded-lg px-4 py-2 transition hover:bg-surface hover:text-fg">{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onLearn} className="btn btn-quiet px-2.5 text-xs md:hidden">فێرگە</button>
          <button onClick={() => onStart()} className="btn btn-primary">دەست پێبکە</button>
        </div>
      </div>
    </nav>
  );
}
