import { Product } from "./product";

export interface SpecialOffer {
  id: number;
  product_id: number;
  product_name: string;
  option_id: number;
  option_name: string;
  description: string;
  price?: string;
  image_url?: string;
  product: Product;
}

export interface SpecialOffersResponse {
  success: boolean;
  message: string;
  data: {
    special_offers: SpecialOffer[];
  };
}
