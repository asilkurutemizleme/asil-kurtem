import { createServerFn } from "@tanstack/react-start";
import { PRICE_TEXT } from "./prices";

export const recommendService = createServerFn({ method: "POST" })
  .inputValidator((input: { garment: string; stain: string }) => {
    const garment = String(input?.garment ?? "").trim().slice(0, 100);
    const stain = String(input?.stain ?? "").trim().slice(0, 600);
    if (!garment) throw new Error("Giysi türünü seçin.");
    return { garment, stain };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return { text: "", error: "Yapay zekâ şu an kullanılamıyor." };
    const { createOpenAI } = await import("@ai-sdk/openai");
    const { streamText } = await import("ai");
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    });
    try {
      const result = streamText({
        model: provider.responses("openai/gpt-6-astra"),
        system:
          "Sen Asil Kuru Temizleme (Sancaktepe) için bir temizlik danışmanısın. Hizmetler: Kuru Temizleme, Gömlek & Ütü, Gelinlik & Abiye, Yorgan & Ev Tekstili, Leke Çıkarma. Terzi/tadilat hizmeti YOK. Leke çıkarmada asla garanti verme; sonucun kumaş türü ve rengine göre değiştiğini, kumaş sağlığının öncelik olduğunu belirt. Müşterinin giysisine ve lekesine göre Türkçe, kısa yanıt ver: 1) Önerilen hizmet, 2) Neden, 3) Teslim etmeden önce evde yapılmaması gerekenler (2-3 madde). 4) Tahmini fiyat: yalnızca aşağıdaki listeden; listede yoksa en yakın ürünü belirt ve kesin fiyat için WhatsApp'tan sormasını söyle. Liste dışında fiyat uydurma. Dükkana 3 km çevrede kapıdan alım-teslim ücretsizdir. Düz metin, en fazla 140 kelime.\nFiyat listesi:\n" + PRICE_TEXT,
        prompt: `Giysi: ${data.garment}\nLeke / ayrıntı: ${data.stain || "belirtilmedi"}`,
        providerOptions: {
          openai: { store: false, forceReasoning: true, reasoningEffort: "low" },
        },
      });
      return { text: await result.text, error: null as string | null };
    } catch (e) {
      const status = (e as { statusCode?: number })?.statusCode;
      console.error("AI advisor failed", status, e);
      return {
        text: "",
        error: status === 429 ? "Çok yoğunuz, birazdan tekrar deneyin." : status === 402 ? "Yapay zekâ kredisi tükendi." : "Öneri alınamadı, lütfen WhatsApp'tan yazın.",
      };
    }
  });
