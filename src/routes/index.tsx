import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/asil-logo.png.asset.json";
import heroAsset from "@/assets/dukkan-ici.jpg.asset.json";
import dukkan from "@/assets/dukkan.jpeg.asset.json";
import { PRICES } from "@/lib/prices";
import { StainAdvisor } from "@/components/StainAdvisor";
import { GoogleReviews } from "@/components/GoogleReviews";
import { Slider } from "@/components/Slider";
import { CAMPAIGNS, campaignOrderUrl } from "@/lib/campaigns";
import { CleaningProcess } from "@/components/CleaningProcess";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const PHONE = "905325725693";
const PHONE_DISPLAY = "0532 572 56 93";
const OWNER = "Koray Arslan";
const ADDRESS = "İnönü Mahallesi, Termal Sokak No: 1/A, Sancaktepe / İstanbul";
const WA = `https://wa.me/${PHONE}?text=${encodeURIComponent("Merhaba, sipariş oluşturmak istiyorum.")}`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const MAP = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=m&z=16&output=embed`;
const INSTAGRAM = "https://www.instagram.com/tcasilkurutemizleme";

const ABOUT = "Sancaktepe İnönü Mahallesi'nde faaliyet gösteren Asil Kuru Temizleme, profesyonel kıyafet bakımı ve hijyen çözümleri sunmaktadır. Toplu yıkama yapmak yerine, her ürünü kişiye özel olarak tek tek inceliyor ve büyük bir özenle temizliyoruz. Uzmanlık alanımız olan gelinlik temizleme, abiye ve gece kıyafetleri temizliğinin yanı sıra takım elbise ve ev tekstili ürünlerinde de titiz bir işçilik sağlıyoruz. Dükkanımızın yaklaşık 3 km çevresindeki mahallelere ücretsiz servis imkanımızla kıyafetlerinizi kapınızdan teslim alıyor ve temizlendikten sonra yine kapınıza kadar özenle teslim ediyoruz.";

const SERVICE_AREAS = {
  sancaktepe: ["İnönü", "Sarıgazi", "Meclis", "Kemal Türkler", "Atatürk", "Emek"],
  cekmekoy: ["Çamlık", "Madenler", "Mehmet Akif", "Hamidiye"],
};

const faqs = [
  ["Sancaktepe'de en yakın kuru temizleme nerede?", "Asil Kuru Temizleme, İnönü Mahallesi Termal Sokak No: 1/A, Sancaktepe'dedir. Sarıgazi Metro İstasyonu'na yürüme mesafesindeyiz."],
  ["Hangi mahallelere ücretsiz servisiniz var?", `Dükkanımızın yaklaşık 3 km çevresindeki mahallelere ücretsiz kapıdan alım ve teslim yapıyoruz. Sancaktepe: ${SERVICE_AREAS.sancaktepe.join(", ")}. Çekmeköy: ${SERVICE_AREAS.cekmekoy.join(", ")}.`],
  ["Çekmeköy'e servisiniz var mı?", "Evet! Çekmeköy'ün Çamlık, Madenler, Mehmet Akif ve Hamidiye mahallelerine ücretsiz servis yapıyoruz."],
  ["Kıyafetlerim ne zaman hazır olur?", "Her ürünü tek tek, kişiye özel ve büyük bir özenle temizlediğimiz için standart teslimat süremiz minimum 48 saatten başlamaktadır. Gelinlik, abiye ve özel kumaşlarda süre değişebilir."],
  ["Express (acil) servisiniz var mı?", "Evet. Express işlem, ürünü dükkanımıza kendiniz getirmeniz şartıyla yapılmaktadır. Acil durumlar için lütfen önceden 0532 572 56 93 numarasından bilgi alın."],
  ["Ödeme nasıl yapılıyor?", "Kapıda teslimatta nakit, kredi kartı (mobil POS) veya Havale/EFT ile ödeme yapabilirsiniz."],
  ["Çalışma saatleriniz nedir?", "Her gün 09:00 – 19:00 arası açığız."],
  ["Gelinlik ve abiye temizliği yapıyor musunuz?", "Evet, uzmanlık alanımızdır. Her ürün tek tek incelenir ve özenle temizlenir."],
  ["Toplu yıkama mı yapıyorsunuz?", "Hayır. Her ürünü kişiye özel, tek tek temizliyoruz."],
  ["Nasıl sipariş veririm?", "WhatsApp'tan 0532 572 56 93 numarasına yazın ya da arayın, kapınızdan alalım."],
  ["Kuru temizleme fiyatlarınız ne kadar?", "Gömlek 300 ₺, pantolon 400 ₺, ceket 600 ₺, mont 600 ₺, takım elbise (gömlekli) 1.200 ₺, abiye 900 – 1.500 ₺, gelinlik 3.000 – 5.000 ₺, yorgan 800 ₺, battaniye 600 ₺."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  name: "Asil Kuru Temizleme",
  telephone: "+90 532 572 56 93",
  founder: { "@type": "Person", name: OWNER },
  sameAs: [INSTAGRAM],
  address: {
    "@type": "PostalAddress",
    streetAddress: "İnönü Mahallesi, Termal Sokak No: 1/A",
    addressLocality: "Sancaktepe",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  openingHours: "Mo-Su 09:00-19:00",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "19:00",
  },
  description: ABOUT,
  slogan: "Sancaktepe ve Sarıgazi'nin özenli kuru temizlemecisi",
  priceRange: "300 ₺ – 5.000 ₺",
  currenciesAccepted: "TRY",
  areaServed: [
    "Sancaktepe", "Sarıgazi", "İnönü Mahallesi", "Meclis Mahallesi", "Kemal Türkler Mahallesi",
    "Atatürk Mahallesi", "Emek Mahallesi", "Çekmeköy", "Çamlık Mahallesi", "Madenler Mahallesi",
    "Mehmet Akif Mahallesi", "Hamidiye Mahallesi",
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "6" },
  potentialAction: { "@type": "OrderAction", target: `https://wa.me/${PHONE}`, name: "Sipariş Oluştur (WhatsApp)" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kuru temizleme fiyat listesi (ücretsiz kapıdan alım ve teslim, 3 km çevresi)",
    itemListElement: PRICES.map(([n, p]) => {
      const nums = p.replace(/[.₺\s]/g, "").split("–").map(Number);
      return {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `${n} kuru temizleme` },
        priceSpecification: nums.length > 1
          ? { "@type": "PriceSpecification", minPrice: nums[0], maxPrice: nums[1], priceCurrency: "TRY" }
          : { "@type": "PriceSpecification", price: nums[0], priceCurrency: "TRY" },
      };
    }),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Asil Kuru Temizleme | Sancaktepe & Sarıgazi Kuru Temizleme – Ücretsiz Servis" },
      { name: "description", content: "Sancaktepe ve Sarıgazi'nin en yakın kuru temizlemecisi. Gelinlik, abiye, takım elbise, yorgan temizliği. Ücretsiz kapıdan alım-teslim. Her gün 09:00–19:00. 0532 572 56 93" },
      { name: "keywords", content: "sancaktepe kuru temizleme, sarıgazi kuru temizleme, en yakın kuru temizleme, yakınımdaki kuru temizleme, sancaktepe kuru temizlemeci, sarıgazi kuru temizlemeci, gelinlik temizleme sancaktepe, abiye temizleme sarıgazi, takım elbise temizleme, yorgan yıkama sancaktepe, perde yıkama sancaktepe, ücretsiz servis kuru temizleme, inönü mahallesi kuru temizleme, çekmeköy kuru temizleme, çamlık kuru temizleme, madenler kuru temizleme" },
      { property: "og:title", content: "Asil Kuru Temizleme – Sancaktepe & Sarıgazi" },
      { property: "og:description", content: "Sancaktepe ve Sarıgazi'de özenli kuru temizleme. Ücretsiz kapıdan alım-teslim, her gün 09:00–19:00. WhatsApp'tan sipariş oluşturun." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "tr_TR" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(jsonLd) },
      { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) },
    ],
  }),
  component: Index,
});

const services = [
  ["Kuru Temizleme", "Takım elbise, ceket, mont ve hassas kumaşlar."],
  ["Gömlek & Ütü", "Kolalı ya da kolasız, jilet gibi ütü."],
  ["Gelinlik & Abiye", "Özel günlük kıyafetlere özel bakım."],
  ["Yorgan & Ev Tekstili", "Yorgan, battaniye, perde ve nevresim."],
  ["Leke Çıkarma", "Kumaşa zarar vermeden, özenli leke işlemi."],
];

const STAIN_NOTE = "Leke çıkarma çok hassas bir işlemdir. Sonuç; lekenin türüne, ne kadar süredir beklediğine, kumaşın yapısına ve rengine göre farklılık gösterir. Kumaşınızı yakmamak, rengini soldurmamak ve dokusunu bozmamak için her zaman kumaşın güvenliğini lekeden önce tutarız. Bu nedenle leke çıkarma işlemlerinde garanti veremiyoruz; ancak her ürün için kumaşın izin verdiği en iyi sonucu almak üzere özenle çalışıyoruz.";

const menuLinks = [
  ["Kampanyalar", "#kampanyalar"],
  ["Hizmetlerimiz", "#hizmetler"],
  ["Kıyafet Bakım Sürecimiz", "#surec"],
  ["Lekenizi Anlatın", "#danisman"],
  ["Fiyat Listesi", "#fiyatlar"],
  ["Müşteri Yorumları", "#yorumlar"],
  ["Sık Sorulanlar", "#sss"],
  ["İletişim & Harita", "#iletisim"],
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "var(--font-body)" }}>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <img src={logo.url} alt="Asil Kuru Temizleme logosu" className="h-12 w-auto mix-blend-multiply md:h-14" />
          <div className="flex items-center gap-2">
            <a href={`tel:+${PHONE}`} className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground md:block">Ara</a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-primary"
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>
              )}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 border-t px-3 py-2 md:hidden">
          <a href={`tel:+${PHONE}`} className="rounded-xl bg-primary py-2 text-center text-sm font-medium text-primary-foreground">Ara</a>
          <a href={WA} target="_blank" rel="noreferrer" className="rounded-xl bg-[var(--whatsapp)] py-2 text-center text-sm font-medium text-primary-foreground">Sipariş</a>
          <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-xl border border-primary py-2 text-center text-sm font-medium text-primary">Yol Tarifi</a>
        </div>
        {menuOpen && (
          <nav className="border-t bg-background px-4 py-4 md:px-6">
            <ul className="mx-auto grid max-w-6xl gap-1">
              {menuLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 font-medium text-foreground hover:bg-[var(--soft)]">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="block rounded-xl px-4 py-3 font-medium text-foreground hover:bg-[var(--soft)]">
                  Instagram
                </a>
              </li>
              <li className="mt-2 flex gap-2 px-4 md:hidden">
                <a href={`tel:+${PHONE}`} className="flex-1 rounded-xl bg-primary py-3 text-center text-sm font-medium text-primary-foreground">Ara</a>
                <a href={WA} target="_blank" rel="noreferrer" className="flex-1 rounded-xl bg-[var(--whatsapp)] py-3 text-center text-sm font-medium text-primary-foreground">Sipariş Oluştur</a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:px-6 md:py-12">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-primary md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            Sancaktepe ve Sarıgazi'de kuru temizleme.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">Her ürün tek tek, özenle temizlenir. Ücretsiz kapıdan alım ve teslim. Her gün 09:00 – 19:00.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--whatsapp)] px-6 py-3 font-medium text-primary-foreground">Sipariş Oluştur</a>
            <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-full border border-primary px-6 py-3 font-medium text-primary">Yol Tarifi</a>
          </div>
        </div>
        <Slider
          label="Dükkan fotoğrafları"
          items={[
            <img key="a" src={heroAsset.url} alt="Asil Kuru Temizleme dükkanı içi: logolu banko, gelinlikler ve iş başında Koray Arslan" width={1086} height={869} className="aspect-[5/4] w-full rounded-3xl object-cover shadow-xl" />,
            <img key="b" src={dukkan.url} alt="Asil Kuru Temizleme dükkan cephesi, Sancaktepe İnönü Mahallesi" loading="lazy" className="aspect-[5/4] w-full rounded-3xl object-cover shadow-xl" />,
          ]}
        />
      </section>

      <section id="kampanyalar" className="mx-auto max-w-3xl px-4 pb-12">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Kampanyalar & Avantajlar</h2>
        <div className="mt-6">
          <Slider
            label="Kampanyalar"
            auto={6000}
            items={CAMPAIGNS.map((campaign) => (
              <div key={campaign.id} className="pb-2">
                <img src={campaign.image} alt={`${campaign.title} ${campaign.offer}`} width={1448} height={1086} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-contain" />
                <div className="mt-4 text-center">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-primary">{campaign.title}</h3>
                  <p className="mx-auto mt-2 min-h-12 max-w-lg px-4 text-sm text-muted-foreground">{campaign.offer}</p>
                  <Button asChild size="lg" className="mt-3"><a href={campaignOrderUrl(campaign.title)} target="_blank" rel="noreferrer"><MessageCircle />Kampanyadan Yararlan</a></Button>
                </div>
              </div>
            ))}
          />
        </div>
      </section>

      <section id="hakkimizda" className="mx-auto max-w-3xl px-4 pb-12">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Sancaktepe ve Sarıgazi'de Kuru Temizleme</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{ABOUT}</p>
        <p className="mt-4 rounded-2xl bg-[var(--soft)] p-4 font-medium text-primary">🚚 Dükkanımızın 3 km çevresinde ücretsiz kapıdan alım ve teslim</p>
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

      <CleaningProcess />

      <section id="danisman" className="mx-auto max-w-3xl px-4 pt-14 md:pt-20">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Lekenizi Anlatın</h2>
        <p className="mt-2 text-muted-foreground">Giysinizi seçin, lekeyi yazın; yapay zekâ size uygun hizmeti önersin.</p>
        <StainAdvisor waBase={`https://wa.me/${PHONE}`} />
        <div className="mt-6 rounded-2xl border border-primary/20 bg-[var(--soft)] p-5">
          <h3 className="font-semibold text-primary">Kumaş Sağlığı Önceliğimizdir</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{STAIN_NOTE}</p>
        </div>
      </section>

      <section id="fiyatlar" className="mx-auto max-w-3xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>2026 Kuru Temizleme Fiyat Listesi</h2>
        <ul className="mt-6 divide-y rounded-2xl bg-card shadow-sm">
          {PRICES.map(([p, price]) => (
            <li key={p} className="flex items-center justify-between gap-3 px-5 py-4">
              <span className="font-medium">{p}</span>
              <span className="ml-auto font-semibold text-primary">{price}</span>
              <a href={`${WA.split("?")[0]}?text=${encodeURIComponent(`Merhaba, ${p} için sipariş oluşturmak istiyorum.`)}`} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-medium text-primary underline">Sipariş</a>
            </li>
          ))}
        </ul>
      </section>

      <section id="yorumlar" className="bg-[var(--soft)] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <GoogleReviews />
        </div>
      </section>

      <section id="sss" className="mx-auto max-w-3xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Sık Sorulanlar</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl bg-card p-5 shadow-sm">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="iletisim" className="bg-[var(--soft)] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Bize Ulaşın</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-3 text-lg">
              <p><strong>İşletme Yetkilisi:</strong> {OWNER}</p>
              <p><strong>Adres:</strong> {ADDRESS}</p>
              <p><strong>Telefon:</strong> <a href={`tel:+${PHONE}`} className="text-primary underline">{PHONE_DISPLAY}</a></p>
              <p><strong>Saatler:</strong> Her gün 09:00 – 19:00</p>
              <p><strong>Instagram:</strong> <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-primary underline">@tcasilkurutemizleme</a></p>
              <p className="rounded-2xl bg-card p-4 text-base font-medium text-primary">🚇 Sarıgazi Metro İstasyonu'na yürüme mesafesindeyiz</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--whatsapp)] px-6 py-3 font-medium text-primary-foreground">WhatsApp'tan Yaz</a>
                <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">Yol Tarifi Al</a>
              </div>
            </div>
            <div className="space-y-4">
              <iframe title="Asil Kuru Temizleme konum haritası" src={MAP} loading="lazy" className="h-72 w-full rounded-3xl border-0 shadow-lg" referrerPolicy="no-referrer-when-downgrade" />

            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} Asil Kuru Temizleme · Sancaktepe ·{" "}
          <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
            Lovable ile hazırlandı
          </a>
        </p>
        <p className="mx-auto mt-3 max-w-2xl px-4 text-xs leading-relaxed">
          KVKK Aydınlatma Bildirimi: Bu site ve WhatsApp üzerinden paylaştığınız ad, telefon ve sipariş bilgileri, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında yalnızca siparişinizin yürütülmesi ve size ulaşılması amacıyla işlenir; üçüncü kişilerle paylaşılmaz.
        </p>
      </footer>

      <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[var(--whatsapp)] text-2xl text-primary-foreground shadow-xl md:flex">✆</a>
    </div>
  );
}
