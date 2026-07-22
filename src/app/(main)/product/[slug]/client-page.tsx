"use client";

import { PlusIcon, TomanIcon } from "@liouzad-web/components/icons";
import Chevron from "@liouzad-web/components/icons/chevron";
import FifteenMinutes from "@liouzad-web/components/icons/fifteen-minutes";
import { CartTopping, useCartStore } from "@liouzad-web/state/cart";
import { Product, ToppingGroup, ToppingItem } from "@liouzad-web/types/product";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";

interface ClientPageProps {
  product: Product;
  drinks: Product[];
}

export function ToppingGroupSection({
  group,
  selectedSingle,
  selectedMulti,
  onSelectSingle,
  onToggleMulti,
}: {
  group: ToppingGroup;
  selectedSingle: Record<number, number>;
  selectedMulti: Record<number, number[]>;
  onSelectSingle: (groupId: number, itemId: number) => void;
  onToggleMulti: (groupId: number, itemId: number) => void;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-1 mb-3">
        <h6 className="font-bold text-sm">{group.name}</h6>
        {group.required && (
          <span className="text-xs text-red-400">*اجباری</span>
        )}
        <span className="text-xs text-neutral-400 mr-auto">
          {group.selection_type === "single" ? "یکی انتخاب کن" : "چند تا میشه"}
        </span>
      </div>
      <ul className="space-y-3">
        {group.items.map((item: ToppingItem) => {
          const isSelected =
            group.selection_type === "single"
              ? selectedSingle[group.id] === item.id
              : (selectedMulti[group.id] ?? []).includes(item.id);

          return (
            <li
              key={item.id}
              onClick={() =>
                group.selection_type === "single"
                  ? onSelectSingle(group.id, item.id)
                  : onToggleMulti(group.id, item.id)
              }
              className="bg-neutral-900 border border-neutral-800 rounded-3xl flex items-center relative overflow-visible cursor-pointer"
              style={{
                borderColor: isSelected ? "rgba(70, 92, 80, 0.8)" : undefined,
              }}
            >
              <div className="absolute -right-2 top-1/2 -translate-y-1/2">
                <Image
                  src={item.media_url}
                  alt={item.name}
                  width={88}
                  height={88}
                  className="object-cover"
                  style={{
                    filter:
                      "drop-shadow(0px 5px 10.4px rgba(0, 0, 0, 0.3)) drop-shadow(-5px 5px 20px rgba(90, 95, 96, 0.46))",
                  }}
                />
              </div>
              <div className="p-4 w-full mr-auto pr-24">
                <div className="flex items-center justify-between">
                  <div className="space-y-1.5">
                    <span className="text-sm font-medium">{item.name}</span>
                    <h6 className="text-sm font-normal flex items-center gap-1">
                      {item.price > 0
                        ? `+${item.price.toLocaleString("fa-IR")}`
                        : "رایگان"}
                      {item.price > 0 && <TomanIcon width={16} height={16} />}
                    </h6>
                  </div>
                  {group.selection_type === "single" ? (
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                      style={{
                        borderColor: isSelected ? "#62C574" : "#6b6b6b",
                      }}
                    >
                      {isSelected && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#62C574]" />
                      )}
                    </div>
                  ) : (
                    <div
                      className="w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0"
                      style={{
                        borderColor: isSelected ? "#62C574" : "#6b6b6b",
                        background: isSelected
                          ? "rgba(98,197,116,0.15)"
                          : undefined,
                      }}
                    >
                      {isSelected && (
                        <svg
                          width="12"
                          height="10"
                          viewBox="0 0 12 10"
                          fill="none"
                        >
                          <path
                            d="M1 5L4.5 8.5L11 1"
                            stroke="#62C574"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ClientPage({ product, drinks }: ClientPageProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const {
    addItem,
    items,
    decrementItem,
    incrementItem,
    incrementTopicItem,
    decrementTopicItem,
  } = useCartStore((s) => s);
  const checkAndClearExpired = useCartStore((s) => s.checkAndClearExpired);
  const orders = items.find((item) => item.productId === product.id);

  // single selection: groupId -> itemId
  const [selectedSingle, setSelectedSingle] = useState<Record<number, number>>(
    {}
  );
  // multi selection: groupId -> itemId[]
  const [selectedMulti, setSelectedMulti] = useState<Record<number, number[]>>(
    {}
  );

  useEffect(() => {
    checkAndClearExpired();
  }, [checkAndClearExpired]);

  const handleSelectSingle = (groupId: number, itemId: number) => {
    setSelectedSingle((prev) => ({ ...prev, [groupId]: itemId }));
  };

  const handleToggleMulti = (groupId: number, itemId: number) => {
    setSelectedMulti((prev) => {
      const current = prev[groupId] ?? [];
      const already = current.includes(itemId);
      return {
        ...prev,
        [groupId]: already
          ? current.filter((id) => id !== itemId)
          : [...current, itemId],
      };
    });
  };

  const thumbnailUrl =
    product.media?.find((m) => m.position === "thumbnail")?.url ??
    "/images/temp/thumbnail.png";

  const toppingGroups = product.options ?? [];

  function groupBy<T, K extends keyof T>(
    items: T[],
    key: K
  ): Record<string, T[]> {
    const result: Record<string, T[]> = {};

    for (const item of items) {
      const groupKey = String(item[key]);
      if (!result[groupKey]) {
        result[groupKey] = [];
      }
      result[groupKey].push(item);
    }

    return result;
  }

  const isValid = toppingGroups.every((g) => {
    if (!g.required) return true;
    if (g.selection_type === "single") return !!selectedSingle[g.id];
    return (selectedMulti[g.id] ?? []).length > 0;
  });

  const handleAddToCart = () => {
    if (!isValid) return;
    const toping: ToppingGroup | undefined = toppingGroups.find(
      (item) => item.id == selectedSingle[product.id]
    );

    if (!toping) return;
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

    setOpen(false);
  };

  const drawerStyle = {
    background:
      "linear-gradient(300.06deg, rgba(35, 36, 35, 0.5) 22.97%, rgba(42, 42, 42, 0.5) 54.33%, rgba(35, 74, 52, 0.5) 80.95%, rgba(70, 92, 80, 0.5) 90.43%)",
    backdropFilter: "blur(23px)",
    borderRadius: "40px 40px 0px 0px",
  };
  return (
    <>
      <section className="pb-20">
        <div
          onClick={() => router.push("/menu")}
          className="absolute flex items-center justify-center rounded-full p-2.5 backdrop-blur-2xl
           h-11 w-11 left-10 top-10
           bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0.17)_0%,rgba(153,153,153,0.17)_100%)]"
        >
          <Chevron className="text-white m-auto rotate-180 mr-.5" />
        </div>

        <div>
          <Image
            src={thumbnailUrl}
            alt={product.name}
            height={450}
            width={390}
            loading="eager"
          />
        </div>

        <div className="px-7 -mt-16">
          <div className="space-y-4 rounded-3xl p-4 backdrop-blur-[23px] bg-[linear-gradient(300.06deg,rgba(35,36,35,0.5)_22.97%,rgba(42,42,42,0.5)_54.33%,rgba(94,66,44,0.5)_80.95%,rgba(112,79,53,0.5)_90.43%)] mb-4">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold">{product.name}</h4>
              {/* <div className="flex items-center p-1 rounded-[24px] border border-[#7C7253] gap-1 bg-[radial-gradient(circle,_#5E4809_41%,_#6C591D_100%)]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.69603 1.17672L5.7517 5.23372L1.2927 5.82939C1.01237 5.86672 0.900036 6.21206 1.10504 6.40706L4.3627 9.50972L3.55104 13.9347C3.50004 14.2131 3.7937 14.4264 4.0427 14.2921L8.00004 12.1527L11.9577 14.2921C12.2067 14.4267 12.5004 14.2131 12.4494 13.9347L11.6374 9.51006L14.895 6.40739C15.0997 6.21239 14.9877 5.86706 14.7074 5.82939L10.248 5.23406L8.30404 1.17672C8.1817 0.921724 7.81837 0.921724 7.69603 1.17672Z"
                    fill="#FFA200"
                  />
                </svg>
                <span className="text-xs font-medium ">پیشنهاد لیوزاد</span>
              </div> */}
            </div>
            <p className="text-[#A2A2A2] text-xs">{product.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center ">
                <span className="relative">
                  <FifteenMinutes />
                  <span className="absolute left-1/2 -translate-x-1/2 text-[10px] top-[6px]">{product.preparation_time_minutes}</span>
                </span>
                <span className="text-[#A2A2A2] text-xs pt-1">حدودی</span>
              </div>
              <h6 className="text-sm font-normal flex items-center gap-1">
                {(product.discounted_price || product.price).toLocaleString(
                  "fa-IR"
                )}
                <TomanIcon width={16} height={16} />
              </h6>
            </div>
          </div>
          {orders?.toppings.length ? (
            <ul className="grid gap-2 divide-y  divide-dashed divide-[#6B6B6B]">
              {Object.entries(groupBy(orders?.toppings ?? [], "id"))?.map(
                ([, item]) => (
                  <li
                    key={"order" + item[0].id}
                    className="flex items-center pb-3 justify-between"
                  >
                    <span className="flex gap-1 items-center">
                      <span className="text-xs font-bold">{product.name}</span>
                      <span className="text-xs text-[#8B8B8B]">با</span>
                      <span className="text-xs font-bold">{item[0].name}</span>
                    </span>
                    <span className="flex justify-end bg-[#303636] min-w-50 gap-3 pr-2 rounded-full">
                      <span className="text-sm font-bold flex items-center gap-1">
                        {item[0].price.toLocaleString()}

                        <TomanIcon />
                      </span>

                      <span className="bg-white  rounded-full flex items-center">
                        <button
                          onClick={() =>
                            decrementTopicItem(product.id, item[0].id)
                          }
                          className="w-11 h-11 text-black text-2xl flex items-center justify-center bg-white rounded-full"
                        >
                          <svg
                            width="14"
                            height="2"
                            viewBox="0 0 14 2"
                            fill="none"
                          >
                            <path
                              d="M1 1H13"
                              stroke="#212625"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                        <span className="text-black">{item.length}</span>

                        <button
                          onClick={() =>
                            incrementTopicItem(product.id, item[0].id)
                          }
                          className="w-11 h-11 text-black text-3xl flex items-center justify-center bg-white rounded-full"
                        >
                          <PlusIcon />
                        </button>
                      </span>
                    </span>
                  </li>
                )
              )}
            </ul>
          ) : orders?.quantity ? (
            <li
              key={"order" + orders.id}
              className="flex items-center pb-3 justify-between"
            >
              <span className="flex gap-1 items-center">
                <span className="text-xs font-bold">{product.name}</span>
              </span>
              <span className="flex justify-end bg-[#303636] min-w-50 gap-3 pr-2 rounded-full">
                <span className="text-sm font-bold flex items-center gap-1">
                  {product.price.toLocaleString()}

                  <TomanIcon />
                </span>

                <span className="bg-white  rounded-full flex items-center">
                  <button
                    onClick={() => decrementItem(orders.id)}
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
                  <span className="text-black">{orders.quantity}</span>

                  <button
                    onClick={() => incrementItem(orders.id)}
                    className="w-11 h-11 text-black text-3xl flex items-center justify-center bg-white rounded-full"
                  >
                    <PlusIcon />
                  </button>
                </span>
              </span>
            </li>
          ) : (
            <></>
          )}
          {!orders?.id || (orders?.id && product.options?.length) ? (
            <button
              onClick={() => {
                if (product.option_required) {
                  setOpen(true);
                } else {
                  addItem({
                    productId: product.id,
                    productName: product.name,
                    productDescription: product.description,
                    productImageUrl:
                      product.media?.find((m) => m.position === "logo")?.url ??
                      null,
                    basePrice: product.discounted_price || product.price,
                    toppings: [],
                    id: product.id,
                    quantity: 1,
                  });
                }
              }}
              className="bg-white text-black flex gap-3 items-center font-semibold justify-center rounded-full px-8.75 py-2.5 w-full"
            >
              افزودن بیشتر
              <PlusIcon />
            </button>
          ) : (
            <></>
          )}
        </div>

        {drinks.filter((i) => i.id !== product.id).length ? (
          <div className="mt-8 sticky top-0 z-10 bg-[#151515]/2 backdrop-blur-xs">
            <div className="mb-7 sticky top-0 z-10 bg-[#151515]/2 backdrop-blur-xs">
              <h2 className="font-medium text-base text-neutral-400 mb-4 mr-6">
                نوشیدنی خنک با پیتزا میچسبه
              </h2>
              <ul className="flex gap-2 overflow-x-scroll overscroll-x-contain px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {drinks
                  .filter((i) => i.id !== product.id)
                  .map((d, i) => (
                    <li
                      key={i}
                      className="border border-neutral-800 space-y-2 rounded-3xl p-2 shrink-0"
                    >
                      <div className="rounded-[18px] relative overflow-hidden">
                        <Image
                          src={d?.media?.[0]?.url || ""}
                          alt="drink"
                          height={100}
                          width={100}
                        />
                        <button
                          onClick={() => {
                            router.push(`/product/${d.slug}`);
                          }}
                          className="rounded-full bg-white flex items-center justify-center w-11 h-11 absolute bottom-1.25 left-1.25"
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <div className="space-y-3">
                        <span>{d.name}</span>
                        <h6 className="text-sm font-normal flex items-center gap-1">
                          {(d.discounted_price || d.price).toLocaleString()}
                          <TomanIcon width={16} height={16} />
                        </h6>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        ) : (
          <></>
        )}
      </section>

      <Drawer.Root open={open} onOpenChange={setOpen}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 z-30" />
          <Drawer.Content
            className="fixed bottom-0 left-0 right-0 mx-auto outline-none h-fit z-30"
            style={{ maxWidth: "392px" }}
          >
            <div
              className="relative p-6 max-h-[80vh] overflow-y-auto"
              style={drawerStyle}
            >
              <div className="w-36 h-1.25 bg-black mx-auto mb-8 rounded-full"></div>
              <button
                onClick={() => setOpen(false)}
                className="absolute top-8 right-6 flex items-center justify-center w-8 h-8 text-white"
                aria-label="بستن"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M15 5L5 15M5 5L15 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <Drawer.Title
                className="font-medium text-white mb-4"
                style={{ marginTop: "calc(1.75rem + 10px)" }}
              >
                انتخاب افزودنی | <span>{product.name}</span>
              </Drawer.Title>

              {toppingGroups.length === 0 ? (
                <p className="text-neutral-400 text-sm mb-4">
                  این محصول افزودنی ندارد.
                </p>
              ) : (
                <div className="mb-4">
                  <ToppingGroupSection
                    group={{
                      id: product.id,
                      name: product.name,
                      required: product.option_required,
                      selection_type: "single",
                      price: product.discounted_price || product.price,
                      items: product.options as unknown as ToppingItem[],
                    }}
                    selectedSingle={selectedSingle}
                    selectedMulti={selectedMulti}
                    onSelectSingle={handleSelectSingle}
                    onToggleMulti={handleToggleMulti}
                  />
                </div>
              )}

              <button
                onClick={handleAddToCart}
                disabled={!isValid}
                className="bg-white text-black flex gap-3 items-center justify-center rounded-full px-8.75 py-2.5 w-full disabled:opacity-40 disabled:cursor-not-allowed"
              >
                تایید و افزودن به سفارش
                <PlusIcon />
              </button>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </>
  );
}

export default ClientPage;
