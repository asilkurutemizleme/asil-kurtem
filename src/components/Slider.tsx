import { useEffect, useRef, useState, type ReactNode } from "react";

export function Slider({ items, auto = 5000, label }: { items: ReactNode[]; auto?: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const idx = (n + items.length) % items.length;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
  };
  useEffect(() => {
    if (!auto || items.length < 2) return;
    const t = setInterval(() => go(i + 1), auto);
    return () => clearInterval(t);
  });
  return (
    <div className="relative" aria-label={label} role="region">
      <div
        ref={ref}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none]"
      >
        {items.map((it, k) => (
          <div key={k} className="w-full shrink-0 snap-center">{it}</div>
        ))}
      </div>
      {items.length > 1 && (
        <>
          <button aria-label="Önceki" onClick={() => go(i - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-card/80 px-3 py-1 text-xl text-primary shadow">‹</button>
          <button aria-label="Sonraki" onClick={() => go(i + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-card/80 px-3 py-1 text-xl text-primary shadow">›</button>
          <div className="mt-3 flex justify-center gap-2">
            {items.map((_, k) => (
              <button key={k} aria-label={`${k + 1}. görsel`} onClick={() => go(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
