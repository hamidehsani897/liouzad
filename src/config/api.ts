const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ;

export const apiConfig = {
  baseUrl: API_BASE_URL,
  endpoints: {
    categories: "/storefront/category",
    category: "/storefront/category/get-by-slug",
    specialOffers: "/storefront/special-offer",
    groupedProducts: "/storefront/product/grouped",
    product: "/storefront/product/get-by-slug",
  },
} as const;
