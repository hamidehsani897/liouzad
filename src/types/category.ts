export interface Category {
  id: number;
  title: string;
  description: string;
  slug: string;
  media_url: string;
  is_active: boolean;
}

export interface CategoriesResponse {
  success: boolean;
  message: string;
  data: {
    categories: Category[];
  };
}

