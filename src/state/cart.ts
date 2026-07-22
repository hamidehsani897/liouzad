/* eslint-disable @typescript-eslint/no-explicit-any */
import { ToppingGroup, ToppingItem } from "@liouzad-web/types/product";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const CART_TTL_MS = 30 * 60 * 1000; // 30 minutes

export interface CartTopping {
  groupId: number;
  groupName: string;
  item: ToppingItem;
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productDescription: string;
  productImageUrl: string | null;
  basePrice: number;
  toppings: ToppingGroup[];
  quantity: number;
}

interface CartState {
  items: CartItem[];
  createdAt: number | null;
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  incrementItem: (id: number) => void;
  decrementItem: (id: number) => void;
  clearCart: () => void;
  checkAndClearExpired: () => void;
  totalPrice: () => number;
  decrementTopicItem: (product_id: number, topic_id: number) => void;
  incrementTopicItem: (product_id: number, topic_id: number) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      createdAt: null,

      addItem: (item) => {
        const existing = get().items.find(
          (i) => i.productId === item.productId
        );
        if (existing) {
          const newData = get().items.map((i) =>
            i.productId === item.productId
              ? { ...item, quantity: item.quantity + 1 }
              : i
          );
          set((s: { items: any; createdAt: any }) => ({
            items: newData,
            createdAt: s.createdAt ?? Date.now(),
          }));
        } else {
          set((s: { items: any; createdAt: any }) => ({
            items: [...s.items, item],
            createdAt: s.createdAt ?? Date.now(),
          }));
        }
      },

      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

      incrementItem: (id) => {
        set((s) => ({
          items: s.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }));
      },

      decrementTopicItem: (product_id, id) => {
        set((s) => {
          const item = s.items.find((i) => i.productId === product_id);
          if (!item) return s;

          const toppingIndex = item.toppings.findIndex((t) => t.id === id);
          if (toppingIndex === -1) return s;

          // اگه فقط یک topping مونده بود، کل آیتم رو حذف کن
          if (item.toppings.length === 1) {
            return {
              items: s.items.filter((i) => i.productId !== product_id),
            };
          }

          // در غیر این صورت فقط یک نمونه از topping رو کم کن
          const newToppings = [...item.toppings];
          newToppings.splice(toppingIndex, 1);

          return {
            items: s.items.map((i) =>
              i.productId === product_id
                ? {
                    ...i,
                    quantity: Math.max(i.quantity - 1, 0),
                    toppings: newToppings,
                  }
                : i
            ),
          };
        });
      },
      incrementTopicItem: (product_id, id) => {
        set((s) => ({
          items: s.items.map((item) => {
            if (item.productId !== product_id) return item;

            const topping = item.toppings.find((t) => t.id === id);
            if (!topping) return item;

            return {
              ...item,
              quantity: item.quantity + 1,
              toppings: [...item.toppings, topping],
            };
          }),
        }));
      },

      decrementItem: (id) => {
        set((s) => ({
          items: s.items
            .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0),
        }));
      },
      clearCart: () => set({ items: [], createdAt: null }),

      checkAndClearExpired: () => {
        const { createdAt, clearCart } = get();
        if (createdAt && Date.now() - createdAt > CART_TTL_MS) {
          clearCart();
        }
      },

      totalPrice: () => {
        let price = 0;
        const { items } = get();

        items.forEach((order) => {
          if (order.toppings.length) {
            price = order.basePrice * order.toppings.length + price;
            order.toppings.forEach((i) => {
              price = price + i.price;
            });
          } else {
            price = (order.basePrice * order.quantity) + price;
          }
        });
        return price;
      },
    }),
    {
      name: "liouzad-cart",
    }
  )
);
