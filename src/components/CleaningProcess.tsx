import { ClipboardCheck, Droplets, Shirt, Wind, PackageCheck } from "lucide-react";

const steps = [
  { title: "Kabul & İnceleme", text: "Kıyafetinizi tek tek inceler; kumaşını, bakım etiketini ve lekelerini değerlendiririz.", icon: ClipboardCheck },
  { title: "Ön Leke İşlemi", text: "Kumaşın yapısına ve rengine uygun hassas müdahale yaparız. Leke çıkarma garantisi vermeyiz; kumaş sağlığı önceliğimizdir.", icon: Droplets },
  { title: "Özenli Temizleme", text: "Her ürüne kişiye özel, kumaşına uygun temizlik uygularız.", icon: Shirt },
  { title: "Form Ütüsü", text: "Kıyafetinizin formunu koruyarak özenle ütüleriz.", icon: Wind },
  { title: "Kontrol & Kılıflı Teslim", text: "Son kontrolleri tamamlar, kıyafetlerinizi koruyucu kılıflarıyla teslimata hazırlarız.", icon: PackageCheck },
];

export function CleaningProcess() {
  return (
    <section id="surec" className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-primary">Kıyafetleriniz Bize Emanet</h2>
        <p className="mt-2 text-muted-foreground">5 adımda özenli kıyafet bakımı</p>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ title, text, icon: Icon }, index) => (
            <li key={title} className="border-t-2 border-primary/20 pt-5">
              <div className="flex items-center justify-between text-primary"><Icon className="h-7 w-7" aria-hidden="true" /><span className="text-sm font-semibold">0{index + 1}</span></div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}