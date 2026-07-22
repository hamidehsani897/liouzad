import { getCategories, getSpecialOffers, getGroupedProducts } from "@liouzad-web/api/menu";
import ClientPage from "./client-page";

// TODO: وقتی API داده واقعی برگردوند این mock‌ها رو پاک کن
// import { Category } from "@liouzad-web/types/category";
// import { Product } from "@liouzad-web/types/product";
// import { SpecialOffer } from "@liouzad-web/types/special-offer";
//
// const MOCK_CATEGORIES: Category[] = [
//   { id: 1, title: "سالاد", description: "", slug: "salad", media_url: "/images/main/default-food.png", is_active: true },
//   { id: 2, title: "پیتزا", description: "", slug: "pizza", media_url: "/images/main/default-food.png", is_active: true },
//   { id: 3, title: "پاستا", description: "", slug: "pasta", media_url: "/images/main/default-food.png", is_active: true },
//   { id: 4, title: "نوشیدنی", description: "", slug: "drink", media_url: "/images/main/default-food.png", is_active: true },
// ];
//
// const MOCK_SPECIAL_OFFERS: SpecialOffer[] = [
//   { id: 1, product_id: 1, product_name: "سالاد سزار ویژه", option_id: 1, option_name: "با مرغ گریل", description: "سس سزار، کروتون، پنیر پارمسان", price: "495000", image_url: "/images/temp/dish.png" },
//   { id: 2, product_id: 2, product_name: "پیتزا مارگاریتا", option_id: 2, option_name: "اکسترا پنیر", description: "سس گوجه، موزارلا، بازیل تازه", price: "620000", image_url: "/images/temp/dish.png" },
//   { id: 3, product_id: 3, product_name: "پاستا آلفردو", option_id: 3, option_name: "با میگو", description: "سس خامه، پنیر پارمسان، سیر", price: "580000", image_url: "/images/temp/dish.png" },
// ];
//
// const MOCK_PRODUCTS: Record<string, Product[]> = {
//   salad: [
//     { id: 1, category_id: 1, category_name: "سالاد", name: "سالاد سزار", description: "سس سزار، کروتون، پنیر پارمسان، کاهو رومن", slug: "caesar-salad", price: 555000, discounted_price: 495000, preparation_time_minutes: 15, option_required: true, allow_multiple_option: true, media: [{ id: 1, url: "/images/temp/dish.png", position: "logo" }] },
//     { id: 2, category_id: 1, category_name: "سالاد", name: "سالاد یونانی", description: "گوجه، خیار، زیتون، پنیر فتا، پیاز قرمز", slug: "greek-salad", price: 480000, discounted_price: 480000, preparation_time_minutes: 10, option_required: false, allow_multiple_option: false, media: [{ id: 2, url: "/images/temp/dish.png", position: "logo" }] },
//   ],
//   pizza: [
//     { id: 3, category_id: 2, category_name: "پیتزا", name: "پیتزا مارگاریتا", description: "سس گوجه، موزارلا، بازیل تازه، روغن زیتون", slug: "margherita-pizza", price: 650000, discounted_price: 620000, preparation_time_minutes: 20, option_required: false, allow_multiple_option: false, media: [{ id: 3, url: "/images/temp/dish.png", position: "logo" }] },
//     { id: 4, category_id: 2, category_name: "پیتزا", name: "پیتزا پپرونی", description: "سس گوجه، موزارلا، پپرونی تند", slug: "pepperoni-pizza", price: 720000, discounted_price: 720000, preparation_time_minutes: 22, option_required: false, allow_multiple_option: false, media: [{ id: 4, url: "/images/temp/dish.png", position: "logo" }] },
//   ],
//   pasta: [
//     { id: 5, category_id: 3, category_name: "پاستا", name: "پاستا آلفردو", description: "سس خامه، پنیر پارمسان، سیر، جعفری", slug: "alfredo-pasta", price: 590000, discounted_price: 580000, preparation_time_minutes: 18, option_required: true, allow_multiple_option: false, media: [{ id: 5, url: "/images/temp/dish.png", position: "logo" }] },
//   ],
//   drink: [
//     { id: 6, category_id: 4, category_name: "نوشیدنی", name: "نوشابه کوکاکولا", description: "نوشابه گازدار ۳۳۰ میلی‌لیتر", slug: "coca-cola", price: 55000, discounted_price: 55000, preparation_time_minutes: 2, option_required: false, allow_multiple_option: false, media: [{ id: 6, url: "/images/temp/soda.png", position: "logo" }] },
//     { id: 7, category_id: 4, category_name: "نوشیدنی", name: "آب معدنی", description: "آب معدنی ۵۰۰ میلی‌لیتر", slug: "water", price: 25000, discounted_price: 25000, preparation_time_minutes: 1, option_required: false, allow_multiple_option: false, media: [{ id: 7, url: "/images/temp/soda.png", position: "logo" }] },
//   ],
// };

async function Page() {
  const [categories, specialOffers, groupedProducts] = await Promise.all([
    getCategories(),
    getSpecialOffers(),
    getGroupedProducts(),
  ]);
  return (
    <ClientPage
      categories={categories}
      specialOffers={specialOffers}
      groupedProducts={groupedProducts}
    />
  );
}

export default Page;
