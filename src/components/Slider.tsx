import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Slider({ items, auto = 5000, label }: { items: ReactNode[]; auto?: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const idx = (n + items.length) % items.length;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
  };
  useEffect(() => {
    if (!auto || paused || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(i + 1), auto);
    return () => clearInterval(t);
  }, [auto, paused, i, items.length]);
  return (
    <div className="relative" aria-label={label} role="region" onPointerDown={() => setPaused(true)} onFocusCapture={() => setPaused(true)}>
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
          <Button variant="outline" size="icon" title="Önceki" aria-label="Önceki" onClick={() => go(i - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-card/90 text-primary"><ChevronLeft /></Button>
          <Button variant="outline" size="icon" title="Sonraki" aria-label="Sonraki" onClick={() => go(i + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-card/90 text-primary"><ChevronRight /></Button>
          <div className="mt-3 flex justify-center gap-2">
            {items.map((_, k) => (
              <Button key={k} variant="ghost" size="icon" aria-label={`${k + 1}. görsel`} aria-pressed={k === i} onClick={() => go(k)} className="h-8 w-8 p-0"><span className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40"}`} /></Button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
