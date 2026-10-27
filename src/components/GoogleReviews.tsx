const REVIEW_URL = "https://g.page/r/Cb93Bfs-e5pPEBM/review";

const reviews: { name: string; tag: string; text: string }[] = [
  {
    name: "Betül Gümüş",
    tag: "Gelinlik Temizliği",
    text: "Düğün sürecinde ve çekim sürecinde mahvolan gelinliğimi o kadar güzel teslim ettiler ki ilk günkü gibiydi. Gerçekten profesyonel ellerden geçtiği çok belliydi, ellerinize sağlık.",
  },
  {
    name: "Özenç Doğan",
    tag: "Damatlık",
    text: "Yıllardır bütün takım elbiselerimi ve benim için en özel, en kıymetli günde giydiğim damatlığımı verdim. Teslim ettiklerinde paketlenmesinden ütüsüne her şeyiyle kusursuzdu.",
  },
  {
    name: "Ercan Barış",
    tag: "Takım Elbise",
    text: "Zor durumdaki takım elbisemi tam zamanında ve kusursuz bir şekilde teslim ettiler. Güler yüzlü, hızlı ve çok profesyonel bir hizmet. Kesinlikle tavsiye ederim!",
  },
  {
    name: "Elif Hayal Şen",
    tag: "Leke Çıkarma",
    text: "Beyaz gömleğim lekelendiği için giyilmez haldeyken verdim, aşırı temizlenmiş, yeni alınmış gibi olmuştu. Çevredeki en iyi kuru temizleme işletmesi.",
  },
  {
    name: "Zeynep Öykü Özbulut",
    tag: "Elbise & Ceket",
    text: "Yıllardır elbise ve ceketlerimi veriyorum, her zaman çok memnun kaldım. İlgi ve alakasından dolayı Koray Bey ve çalışanlarına çok teşekkür ederim.",
  },
  {
    name: "Dilara Dağçayır",
    tag: "Güvenilir Hizmet",
    text: "Kıyafetlerimi gönül rahatlığıyla teslim ediyorum, temizleme işlemleri çok başarılı.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-[var(--star)]" aria-label="5 üzerinden 5 yıldız">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function GoogleReviews() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>
          Müşterilerimiz Ne Diyor?
        </h2>
        <div className="flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-sm">
          <span className="text-lg font-extrabold text-primary">5.0</span>
          <Stars />
          <span className="text-sm text-muted-foreground">Google Yorumları</span>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name} className="flex flex-col rounded-2xl bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <Stars />
              <span className="rounded-full bg-[var(--soft)] px-3 py-1 text-xs font-medium text-primary">{r.tag}</span>
            </div>
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">“{r.text}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {r.name.charAt(0)}
              </span>
              <span className="text-sm font-semibold">{r.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={REVIEW_URL} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">
          Google'da Yorum Yaz
        </a>
        <a href={REVIEW_URL} target="_blank" rel="noreferrer" className="rounded-full border border-primary px-6 py-3 font-medium text-primary">
          Tüm Yorumları Gör
        </a>
      </div>
    </div>
  );
}
