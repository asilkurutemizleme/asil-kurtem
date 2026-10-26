import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { recommendService } from "@/lib/advisor.functions";

const garments = ["Takım elbise", "Gömlek", "Ceket", "Pantolon", "Kaşe kaban", "Mont", "Şişme mont", "Kuştüyü mont", "Abiye", "Gelinlik", "Yorgan", "Battaniye", "Perde", "Diğer"];

export function StainAdvisor({ waBase }: { waBase: string }) {
  const ask = useServerFn(recommendService);
  const [garment, setGarment] = useState("");
  const [stain, setStain] = useState("");
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<{ text: string; error: string | null } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setRes(null);
    try {
      setRes(await ask({ data: { garment, stain } }));
    } catch {
      setRes({ text: "", error: "Öneri alınamadı, lütfen tekrar deneyin." });
    } finally {
      setLoading(false);
    }
  }

  const wa = `${waBase}?text=${encodeURIComponent(`Merhaba, ${garment} için sipariş oluşturmak istiyorum. ${stain}`)}`;

  return (
    <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl bg-card p-5 shadow-sm">
      <div className="flex flex-wrap gap-2">
        {garments.map((g) => (
          <button type="button" key={g} onClick={() => setGarment(g)}
            className={`rounded-full border px-4 py-2 text-sm ${garment === g ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
            {g}
          </button>
        ))}
      </div>
      <textarea value={stain} onChange={(e) => setStain(e.target.value)} maxLength={600} rows={3}
        placeholder="Leke nedir, ne zamandır var? (ör. kırmızı şarap, yaka kiri, yağ)"
        className="w-full rounded-xl border border-input bg-background p-3" />
      <button disabled={!garment || loading} className="w-full rounded-full bg-primary py-3 font-medium text-primary-foreground disabled:opacity-50">
        {loading ? "Öneri hazırlanıyor..." : "Bana uygun hizmeti öner"}
      </button>
      {res?.error && <p className="text-destructive">{res.error}</p>}
      {res?.text && (
        <div className="rounded-xl bg-[var(--soft)] p-4">
          <p className="whitespace-pre-line">{res.text}</p>
          <a href={wa} target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-full bg-[var(--whatsapp)] px-5 py-2 text-sm font-medium text-primary-foreground">Sipariş Oluştur</a>
        </div>
      )}
    </form>
  );
}
