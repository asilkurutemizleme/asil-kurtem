import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/asil-logo.png.asset.json";
import hero from "@/assets/hero.jpg";
import { StainAdvisor } from "@/components/StainAdvisor";

const PHONE = "905325725693";
const PHONE_DISPLAY = "0532 572 56 93";
const ADDRESS = "İnönü Mahallesi, Termal Sokak No: 1/A, Sancaktepe / İstanbul";
const WA = `https://wa.me/${PHONE}?text=${encodeURIComponent("Merhaba, kuru temizleme hakkında bilgi almak istiyorum.")}`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const MAP = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=k&z=18&output=embed`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  name: "Asil Kuru Temizleme",
  telephone: "+90 532 572 56 93",
  address: {
    "@type": "PostalAddress",
    streetAddress: "İnönü Mahallesi, Termal Sokak No: 1/A",
    addressLocality: "Sancaktepe",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  openingHours: "Mo-Su 09:00-19:00",
  areaServed: ["Sancaktepe", "Sultanbeyli", "Ataşehir", "Ümraniye", "Çekmeköy", "Kartal"],
  makesOffer: ["Takım elbise", "Ceket", "Mont", "Abiye", "Gelinlik", "Yorgan"].map((n) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: `${n} kuru temizleme` },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Asil Kuru Temizleme | Sancaktepe Kuru Temizleme" },
      { name: "description", content: "Sancaktepe İnönü Mahallesi'nde kuru temizleme: takım elbise, mont, abiye, gelinlik, yorgan. 09:00–19:00 açık. WhatsApp: 0532 572 56 93." },
      { name: "keywords", content: "sancaktepe kuru temizleme, kuru temizleme sancaktepe, gelinlik temizleme, yorgan yıkama, mont temizleme, abiye temizleme, takım elbise temizleme" },
      { property: "og:title", content: "Asil Kuru Temizleme – Sancaktepe" },
      { property: "og:description", content: "Sancaktepe'de özenli, profesyonel kuru temizleme. WhatsApp'tan hemen ulaşın." },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

const services = [
  ["Kuru Temizleme", "Takım elbise, ceket, mont ve hassas kumaşlar."],
  ["Gömlek & Ütü", "Kolalı ya da kolasız, jilet gibi ütü."],
  ["Gelinlik & Abiye", "Özel günlük kıyafetlere özel bakım."],
  ["Yorgan & Ev Tekstili", "Yorgan, battaniye, perde ve nevresim."],
  ["Leke Çıkarma", "Zorlu lekelere profesyonel çözüm."],
  ["Terzi & Tadilat", "Paça, fermuar ve küçük onarımlar."],
];

const prices = ["Takım Elbise (gömlekli)", "Ceket", "Mont", "Abiye", "Gelinlik", "Yorgan"];

const faqs = [
  ["Çalışma saatleriniz nedir?", "Her gün 09:00 – 19:00 arası açığız."],
  ["Neredesiniz?", ADDRESS],
  ["Gelinlik temizliği yapıyor musunuz?", "Evet, gelinlik ve abiyeler özel bakımla temizlenir."],
];

function Index() {
  return (
    <div className="min-h-screen bg-background pb-20 text-foreground md:pb-0" style={{ fontFamily: "var(--font-body)" }}>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <img src={logo.url} alt="Asil Kuru Temizleme logosu" className="h-12 w-auto mix-blend-multiply md:h-14" />
        <a href={`tel:+${PHONE}`} className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Ara</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:px-6 md:py-12">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-primary md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            Sancaktepe'de kuru temizleme.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">Kıyafetleriniz özenle temizlenir, ütülenir ve tertemiz teslim edilir. Her gün 09:00 – 19:00.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--whatsapp)] px-6 py-3 font-medium text-primary-foreground">WhatsApp</a>
            <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-full border border-primary px-6 py-3 font-medium text-primary">Yol Tarifi</a>
          </div>
        </div>
        <img src={hero} alt="Temizlenmiş kıyafetler" width={1600} height={1008} className="rounded-3xl shadow-xl" />
      </section>

      <section id="hizmetler" className="bg-[var(--soft)] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Hizmetlerimiz</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-card p-5 shadow-sm">
                <div className="mb-3 h-1 w-10 rounded bg-[var(--sky)]" />
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="danisman" className="mx-auto max-w-3xl px-4 pt-14 md:pt-20">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Lekenizi Anlatın</h2>
        <p className="mt-2 text-muted-foreground">Giysinizi seçin, lekeyi yazın; yapay zekâ size uygun hizmeti önersin.</p>
        <StainAdvisor waBase={`https://wa.me/${PHONE}`} />
      </section>

      <section id="fiyatlar" className="mx-auto max-w-3xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Fiyat Listesi</h2>
        <ul className="mt-6 divide-y rounded-2xl bg-card shadow-sm">
          {prices.map((p) => (
            <li key={p} className="flex items-center justify-between gap-3 px-5 py-4">
              <span className="font-medium">{p}</span>
              <a href={`${WA.split("?")[0]}?text=${encodeURIComponent(`Merhaba, ${p} temizliği fiyatı nedir?`)}`} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-medium text-primary underline">Fiyat sor</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[var(--soft)] py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Sık Sorulanlar</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-2xl bg-card p-5 shadow-sm">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Bize Ulaşın</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-3 text-lg">
            <p><strong>Adres:</strong> {ADDRESS}</p>
            <p><strong>Telefon:</strong> <a href={`tel:+${PHONE}`} className="text-primary underline">{PHONE_DISPLAY}</a></p>
            <p><strong>Saatler:</strong> Her gün 09:00 – 19:00</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--whatsapp)] px-6 py-3 font-medium text-primary-foreground">WhatsApp'tan Yaz</a>
              <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">Yol Tarifi Al</a>
            </div>
          </div>
          <iframe title="Asil Kuru Temizleme uydu haritası" src={MAP} loading="lazy" className="h-80 w-full rounded-3xl border-0 shadow-lg" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Asil Kuru Temizleme · Sancaktepe</footer>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 gap-2 border-t bg-card p-2 md:hidden">
        <a href={`tel:+${PHONE}`} className="rounded-xl bg-primary py-3 text-center text-sm font-medium text-primary-foreground">Ara</a>
        <a href={WA} target="_blank" rel="noreferrer" className="rounded-xl bg-[var(--whatsapp)] py-3 text-center text-sm font-medium text-primary-foreground">WhatsApp</a>
        <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-xl border border-primary py-3 text-center text-sm font-medium text-primary">Yol Tarifi</a>
      </div>
      <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[var(--whatsapp)] text-2xl text-primary-foreground shadow-xl md:flex">✆</a>
    </div>
  );
}
