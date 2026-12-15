export default function LangBadge({ lang, size = 22 }) {
  return (
    <span
      dir="ltr"
      className="inline-grid shrink-0 place-items-center rounded-md font-mono font-medium leading-none"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, size * 0.4),
        background: lang.color + '1f',
        color: lang.color,
        boxShadow: 'inset 0 0 0 1px ' + lang.color + '33',
      }}
    >
      {lang.badge}
    </span>
  );
}
