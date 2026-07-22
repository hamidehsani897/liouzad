export interface ProductMedia {
  id: number;
  url: string;
  position: "logo" | "thumbnail" | string;
}

export interface ToppingItem {
  description: string;
  discounted_price: number;
  id: number;
  media_url: string;
  name: string;
  preparation_time_minutes: number;
  price: number;
  product_id: number;
}

export interface ToppingGroup {
  price: number;
  id: number;
  name: string;
  selection_type: "single" | "multi";
  required: boolean;
  items: ToppingItem[];
}

export interface Product {
  id: number;
  category_id: number;
  category_name: string;
  name: string;
  description: string;
  slug: string;
  price: number;
  discounted_price: number;
  preparation_time_minutes: number;
  option_required: boolean;
  allow_multiple_option: boolean;
  media: ProductMedia[] | null;
  options?: ToppingGroup[];
}

export interface GroupedProductsResponse {
  success: boolean;
  message: string;
  data: {
    products: Record<string, Product[]>;
  };
}

export interface ProductsResponse {
  success: boolean;
  message: string;
  data: {
    product: Product;
  };
}
