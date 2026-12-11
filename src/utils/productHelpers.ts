import { Product } from "../types/Product";

export const MENU_CATEGORIES = [
  "Todos",
  "Cafés",
  "Gelados",
  "Especiais",
  "Sobremesas",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

const CATEGORY_BY_KEYWORD: Array<{ category: Exclude<MenuCategory, "Todos">; keywords: string[] }> = [
  { category: "Sobremesas", keywords: ["affogato", "affogatto", "torta", "bolo", "cookie", "brownie", "sobremesa", "doce"] },
  { category: "Gelados", keywords: ["gelado", "glace", "iced", "frappe", "sorvete", "cold"] },
  { category: "Especiais", keywords: ["con panna", "mocha", "dalgona", "marocchino", "caramelo", "especia"] },
];

/**
 * Resolve a categoria do produto priorizando o valor vindo do banco,
 * com fallback determinístico por nome/descrição.
 */
export function getProductCategory(product: Product): Exclude<MenuCategory, "Todos"> {
  if (product.category) {
    const normalized = product.category.trim();
    const match = MENU_CATEGORIES.find(
      (cat) => cat !== "Todos" && cat.toLowerCase() === normalized.toLowerCase()
    );
    if (match && match !== "Todos") return match;
  }

  const text = `${product.name} ${product.description}`.toLowerCase();
  for (const rule of CATEGORY_BY_KEYWORD) {
    if (rule.keywords.some((kw) => text.includes(kw))) {
      return rule.category;
    }
  }

  return "Cafés";
}

export function formatPriceBRL(price?: number | string): string {
  const numeric = Number(price);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return "Consulte";
  }
  return numeric.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
