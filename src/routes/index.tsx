import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/asil-logo.png.asset.json";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Asil Kuru Temizleme | Profesyonel Kuru Temizleme" },
      { name: "description", content: "Takım elbise, gömlek, gelinlik, perde ve halı temizliği. Asil Kuru Temizleme ile kıyafetleriniz özenle temizlenir." },
      { property: "og:title", content: "Asil Kuru Temizleme" },
      { property: "og:description", content: "Kıyafetleriniz için özenli, profesyonel kuru temizleme." },
    ],
  }),
  component: Index,
});

const services = [
  ["Kuru Temizleme", "Takım elbise, ceket, mont ve hassas kumaşlar."],
  ["Gömlek & Ütü", "Kolalı ya da kolasız, jilet gibi ütü."],
  ["Gelinlik & Abiye", "Özel günlük kıyafetlere özel bakım."],
  ["Perde & Ev Tekstili", "Perde, nevresim, battaniye ve yorgan."],
  ["Leke Çıkarma", "Zorlu lekelere profesyonel çözüm."],
  ["Terzi & Tadilat", "Paça, fermuar ve küçük onarımlar."],
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "var(--font-body)" }}>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <img src={logo.url} alt="Asil Kuru Temizleme logosu" className="h-14 w-auto mix-blend-multiply" />
        <a href="#iletisim" className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">İletişim</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-primary md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            Kıyafetleriniz ilk günkü gibi.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">Asil Kuru Temizleme'de her parça özenle temizlenir, ütülenir ve size tertemiz teslim edilir.</p>
          <a href="#hizmetler" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground">Hizmetlerimiz</a>
        </div>
        <img src={hero} alt="Temizlenmiş kıyafetler" width={1600} height={1008} className="rounded-3xl shadow-xl" />
      </section>

      <section id="hizmetler" className="bg-[var(--soft)] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Hizmetlerimiz</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-card p-6 shadow-sm">
                <div className="mb-3 h-1 w-10 rounded bg-[var(--sky)]" />
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Bize Ulaşın</h2>
        <p className="mt-4 text-muted-foreground">Adres ve telefon bilgilerimiz için Google profilimizi ziyaret edin.</p>
        <a href="https://share.google/yMcq9TTsupwo9w7nj" target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground">Google'da Görüntüle</a>
      </section>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Asil Kuru Temizleme</footer>
    </div>
  );
}
