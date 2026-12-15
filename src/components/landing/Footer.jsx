import Logo from '../Logo';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-9 md:flex-row">
        <Logo />
        <p className="text-sm text-subtle">© 2026 AI Kurdish Code. هەموو مافەکان پارێزراون.</p>
      </div>
    </footer>
  );
}
