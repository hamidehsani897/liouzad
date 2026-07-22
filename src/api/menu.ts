import { apiConfig } from "@liouzad-web/config/api";
import { Category, CategoriesResponse } from "@liouzad-web/types/category";
import { Product, GroupedProductsResponse } from "@liouzad-web/types/product";
import {
  SpecialOffer,
  SpecialOffersResponse,
} from "@liouzad-web/types/special-offer";

// TODO: وقتی API واقعی وصل شد، null fallback‌ها رو handle کن
// فعلاً اگه data.categories/special_offers/products از سرور null بیاد، آرایه خالی برمی‌گرده

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    `${apiConfig.baseUrl}${apiConfig.endpoints.categories}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`categories fetch failed: ${res.status}`);
  const json: CategoriesResponse = await res.json();
  return json.data.categories ?? [];
}

export async function getCategory(id: number): Promise<Category[]> {
  const res = await fetch(
    `${apiConfig.baseUrl}${apiConfig.endpoints.categories}/${id}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`categories fetch failed: ${res.status}`);
  const json: CategoriesResponse = await res.json();
  return json.data.categories ?? [];
}

export async function getSpecialOffers(): Promise<SpecialOffer[]> {
  const res = await fetch(
    `${apiConfig.baseUrl}${apiConfig.endpoints.specialOffers}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`special-offers fetch failed: ${res.status}`);
  const json: SpecialOffersResponse = await res.json();
  return json.data.special_offers ?? [];
}

export async function getGroupedProducts(): Promise<Record<string, Product[]>> {
  const res = await fetch(
    `${apiConfig.baseUrl}${apiConfig.endpoints.groupedProducts}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`grouped-products fetch failed: ${res.status}`);
  const json: GroupedProductsResponse = await res.json();
  return json.data.products ?? {};
}
