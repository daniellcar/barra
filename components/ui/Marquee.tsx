interface Props {
  items: string[];
  speed?: number;
}

export function Marquee({ items, speed = 24 }: Props) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-ink-500 bg-ink-900">
      <div
        className="flex whitespace-nowrap animate-ticker"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 px-6 py-2 font-display text-sm tracking-widest uppercase text-ink-100"
          >
            <span className="text-accent">●</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
