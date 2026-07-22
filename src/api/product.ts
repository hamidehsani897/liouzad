import { Product, ProductsResponse } from "@liouzad-web/types/product";
import { apiConfig } from "@liouzad-web/config/api";

export async function getProduct(_slug: string): Promise<Product> {
  const res = await fetch(
    `${apiConfig.baseUrl}${apiConfig.endpoints.product}/${_slug}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`grouped-products fetch failed: ${res.status}`);
  const json: ProductsResponse = await res.json();
  return json.data.product ?? {};
}
