"use client";

import { PlusIcon, TomanIcon } from "@liouzad-web/components/icons";
import { useCartStore } from "@liouzad-web/state/cart";
import { Product, ToppingGroup } from "@liouzad-web/types/product";
import { SpecialOffer } from "@liouzad-web/types/special-offer";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";

interface SpecialItemsSliderProps {
  products: SpecialOffer[];
}

export default function SpecialItemsSlider({
  products,
}: SpecialItemsSliderProps) {
  const {
    addItem,
    items,
    decrementTopicItem,
    incrementTopicItem,
    incrementItem,
    decrementItem,
  } = useCartStore((s) => s);
  if (!products || products.length === 0) {
    return (
      <p className="text-neutral-600 text-sm text-center py-6">
        آیتمی موجود نیست
      </p>
    );
  }
  const handleAddToCart = (product: Product, option_id: number) => {
    const toppingGroups = product.options ?? [];
    const toping: ToppingGroup | undefined = toppingGroups.find(
      (item) => item.id == option_id
    );
    if (!toping) {
      addItem({
        productId: product.id,
        productName: product.name,
        productDescription: product.description,
        productImageUrl:
          product.media?.find((m) => m.position === "logo")?.url ?? null,
        basePrice: product.discounted_price || product.price,
        toppings: [],
        id: product.id,
        quantity: 1,
      });
      return;
    }
    const exit = items.find((item) => item.productId === product.id);

    if (exit) {
      exit.toppings.push(toping);
      addItem(exit);
    } else {
      addItem({
        productId: product.id,
        productName: product.name,
        productDescription: product.description,
        productImageUrl: product?.media?.[0]?.url || "",
        basePrice: product.price - product.discounted_price,
        toppings: [toping],
        id: product.id,
        quantity: 1,
      });
    }
  };
console.log(products)
  return (
    <div className="overflow-hidden w-full py-4">
      <Swiper
        centeredSlides
        slidesPerView="auto"
        spaceBetween={-4}
        className="overflow-visible! w-full"
      >
        {products.map((product) => {
          const order = items.find((i) => i.productId === product.product_id);
          return (
            <SwiperSlide
              key={product.id}
              className="w-56.5! h-55.25! rounded-[20px] relative overflow-hidden transition-all duration-300 origin-center [&:not(.swiper-slide-active)]:scale-[0.84] [&:not(.swiper-slide-active)]:opacity-60"
            >
              <Image
                className="absolute inset-0 w-full h-full object-cover"
                src={
                  product.product.media
                    ?.filter((i) => i.position !== "logo")
                    .at(-1)?.url ?? "/images/main/background.png"
                }
                fill
                sizes="226px"
                alt={product.product_name || product.option_name}
              />
              <div className="absolute bottom-0 right-0 w-full p-3 space-y-3">
                {order?.productId &&
                (!order.toppings.length ||
                  order.toppings.find((i) => i.id === product.option_id)) ? (
                  <span className="bg-white rounded-full w-fit  h-11 flex items-center justify-center mr-auto">
                    <button
                      onClick={() =>
                        order.toppings.length
                          ? decrementTopicItem(
                              product.product_id,
                              product.option_id
                            )
                          : decrementItem(product.product_id)
                      }
                      className="w-11 h-11 text-black text-2xl flex items-center justify-center bg-white rounded-full"
                    >
                      <svg width="14" height="2" viewBox="0 0 14 2" fill="none">
                        <path
                          d="M1 1H13"
                          stroke="#212625"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                    <span className="text-black">
                      {!order.toppings.length
                        ? order?.quantity
                        : order.toppings.filter(
                            (i) => i.id === product.option_id
                          ).length}
                    </span>

                    <button
                      onClick={() =>
                        order.toppings.length
                          ? incrementTopicItem(
                              product.product_id,
                              product.option_id
                            )
                          : incrementItem(product.product_id)
                      }
                      className="w-11 h-11 text-black text-3xl flex items-center justify-center bg-white rounded-full"
                    >
                      <PlusIcon />
                    </button>
                  </span>
                ) : (
                  <button
                    onClick={() =>
                      handleAddToCart(product.product, product.option_id)
                    }
                    className="bg-white rounded-full w-11 h-11 flex items-center justify-center mr-auto"
                  >
                    <PlusIcon />
                  </button>
                )}

                <div
                  className="rounded-2xl py-2.5 px-3 backdrop-blur-xl"
                  style={{
                    background:
                      "linear-gradient(300.06deg, rgba(35, 36, 35, 0.5) 22.97%, rgba(42, 42, 42, 0.5) 54.33%, rgba(35, 74, 52, 0.5) 80.95%, rgba(70, 92, 80, 0.5) 90.43%)",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs font-bold">
                      {product.product_name} {product?.option_name}
                    </h5>
                    <h6 className="text-xs font-bold flex items-center gap-1">
                      {(
                        product.product.discounted_price ||
                        product.product.price
                      ).toLocaleString()}
                      <TomanIcon width={16} height={16} />
                    </h6>
                  </div>
                  <p className="text-xs font-medium h-5 truncate">
                    {product.product.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
