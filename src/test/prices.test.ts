import { describe, it, expect } from "vitest";
import { PRICES } from "@/lib/prices";

const get = (n: string) => PRICES.find(([k]) => k === n)?.[1];

describe("fiyat listesi", () => {
  it("takım elbise 1200", () => expect(get("Takım Elbise (gömlekli)")).toBe("1.200 ₺"));
  it("gömlek 300", () => expect(get("Gömlek")).toBe("300 ₺"));
  it("kuştüyü mont 1200", () => expect(get("Kuştüyü Mont")).toBe("1.200 ₺"));
  it("gelinlik 3000-5000", () => expect(get("Gelinlik")).toBe("3.000 – 5.000 ₺"));
  it("abiye 900-1500", () => expect(get("Abiye")).toBe("900 – 1.500 ₺"));
  it("battaniye 600", () => expect(get("Battaniye")).toBe("600 ₺"));
});
