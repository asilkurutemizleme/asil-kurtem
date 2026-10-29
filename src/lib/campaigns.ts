import takim from "@/assets/kampanya-takim.webp.asset.json";
import kaban from "@/assets/kampanya-kaban.webp.asset.json";
import mont from "@/assets/kampanya-mont.webp.asset.json";
import dugun from "@/assets/kampanya-dugun.webp.asset.json";

export const CAMPAIGNS = [
  { id: "takim", title: "Takım Çalışması!", offer: "3 takım getir, 3 gömlek ütüsü hediye!", quantity: 3, giftQuantity: 3, giftService: "gömlek ütüsü", image: takim.url },
  { id: "kaban", title: "Kabanlar Kışa Hazır, Cüzdanlar Rahat!", offer: "2 kaban temizlet, ikincisine özel indirim!", quantity: 2, discountedItem: 2, image: kaban.url },
  { id: "mont", title: "Kar Tatili Başladı!", offer: "3 mont getir, 1 mont temizliği hediye!", quantity: 3, giftQuantity: 1, giftService: "mont temizliği", image: mont.url },
  { id: "dugun", title: "Gelin, Damat, Kaynana!", offer: "Gelinlik ve damatlığı birlikte getirene kaynana abiyesi temizliği hediye!", requiredItems: ["gelinlik", "damatlık"], giftService: "kaynana abiyesi temizliği", image: dugun.url },
];

export function campaignOrderUrl(title: string) {
  return `https://wa.me/905325725693?text=${encodeURIComponent(`Merhaba, ${title} kampanyası için sipariş oluşturmak istiyorum.`)}`;
}