import type { Storefront } from "../model/storefront";

const demoStorefronts = new Map<string, Storefront>([
  ["clothbrand.summerlie.space", {
    name: "Clothbrand",
    description: "Одежда на каждый день из натуральных тканей.",
    theme: { background: "#f6efe3", foreground: "#31271e", surface: "#fffaf2" },
    catalog: [
      { id: "linen-shirt", name: "Льняная рубашка", description: "Свободный крой и мягкий воротник." },
      { id: "cotton-tote", name: "Хлопковая сумка", description: "Плотная ткань и длинные ручки." },
    ],
  }],
  ["formastudio.summerlie.space", {
    name: "Forma Studio",
    description: "Студия ухода и оформления бровей.",
    theme: { background: "#e9edf8", foreground: "#232841", surface: "#f9faff" },
    catalog: [
      { id: "brow-shaping", name: "Оформление бровей", description: "Подбор и коррекция формы." },
      { id: "brow-tint", name: "Окрашивание бровей", description: "Подбор оттенка и окрашивание." },
    ],
  }],
]);

export function findStorefrontByHostname(hostname: string): Storefront | undefined {
  return demoStorefronts.get(hostname);
}
