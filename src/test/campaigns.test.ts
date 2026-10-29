import { describe, expect, it } from "vitest";
import { CAMPAIGNS, campaignOrderUrl } from "@/lib/campaigns";

describe("approved campaigns", () => {
  it("gifts three shirt ironing services for three suits", () => {
    expect(CAMPAIGNS.find(c => c.id === "takim")).toMatchObject({ quantity: 3, giftQuantity: 3, giftService: "gömlek ütüsü" });
  });
  it("discounts the second of two coats without inventing a rate", () => {
    expect(CAMPAIGNS.find(c => c.id === "kaban")).toMatchObject({ quantity: 2, discountedItem: 2 });
    expect(CAMPAIGNS.find(c => c.id === "kaban")).not.toHaveProperty("discountRate");
  });
  it("gifts one coat cleaning for three coats", () => {
    expect(CAMPAIGNS.find(c => c.id === "mont")).toMatchObject({ quantity: 3, giftQuantity: 1, giftService: "mont temizliği" });
  });
  it("requires wedding dress and groom suit for the evening dress gift", () => {
    expect(CAMPAIGNS.find(c => c.id === "dugun")).toMatchObject({ requiredItems: ["gelinlik", "damatlık"], giftService: "kaynana abiyesi temizliği" });
  });
  it("sends the selected campaign order to the business WhatsApp", () => {
    const url = new URL(campaignOrderUrl("Takım Çalışması!"));
    expect(url.pathname).toBe("/905325725693");
    expect(url.searchParams.get("text")).toBe("Merhaba, Takım Çalışması! kampanyası için sipariş oluşturmak istiyorum.");
  });
});