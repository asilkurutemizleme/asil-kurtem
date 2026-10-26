export const PRICES: [string, string][] = [
  ["Takım Elbise (gömlekli)", "1.200 ₺"],
  ["Ceket", "600 ₺"],
  ["Pantolon", "400 ₺"],
  ["Gömlek", "300 ₺"],
  ["Kaşe Kaban", "900 ₺"],
  ["Mont", "600 ₺"],
  ["Şişme Mont", "700 ₺"],
  ["Kuştüyü Mont", "1.200 ₺"],
  ["Gelinlik", "3.000 – 5.000 ₺"],
  ["Abiye", "900 – 1.500 ₺"],
  ["Yorgan", "800 ₺"],
  ["Battaniye", "600 ₺"],
];

export const PRICE_TEXT = PRICES.map(([n, p]) => `${n}: ${p}`).join("\n");
