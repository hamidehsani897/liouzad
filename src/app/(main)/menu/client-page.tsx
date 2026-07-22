/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { PlusIcon, SearchIcon, TomanIcon } from "@liouzad-web/components/icons";
import Image from "next/image";
import Container from "@liouzad-web/components/layout/Container";
import SpecialItemsSlider from "@liouzad-web/components/menu/SpecialItemsSlider";
import { Category } from "@liouzad-web/types/category";
import { Product, ToppingGroup, ToppingItem } from "@liouzad-web/types/product";
import { SpecialOffer } from "@liouzad-web/types/special-offer";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@liouzad-web/state/cart";
import { Drawer } from "vaul";
import { ToppingGroupSection } from "../product/[slug]/client-page";

interface ClientPageProps {
  categories: Category[];
  specialOffers: SpecialOffer[];
  groupedProducts: Record<string, Product[]>;
}

function ProductItem() {
  return;
}

function ClientPage({
  categories,
  specialOffers,
  groupedProducts,
}: ClientPageProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const cartItems = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const incrementItem = useCartStore((s) => s.incrementItem);
  const decrementItem = useCartStore((s) => s.decrementItem);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) return;

    const q = query.trim().toLowerCase();

    for (const [slug, products] of Object.entries(groupedProducts)) {
      const matchesCategory = (products[0]?.category_name ?? slug)
        .toLowerCase()
        .includes(q);
      const matchesProduct = products.some(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
      if (matchesCategory || matchesProduct) {
        const el = sectionRefs.current[slug];
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
    }
  };

  const filteredGroupedProducts: Record<string, Product[]> =
    searchQuery.trim() === ""
      ? groupedProducts
      : Object.fromEntries(
          Object.entries(groupedProducts)
            .map(([slug, products]): [string, Product[]] => [
              slug,
              products.filter(
                (p) =>
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  p.description
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                  (p.category_name ?? "")
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
              ),
            ])
            .filter(([, products]) => products.length > 0)
        );

  const drawerStyle = {
    background:
      "linear-gradient(300.06deg, rgba(35, 36, 35, 0.5) 22.97%, rgba(42, 42, 42, 0.5) 54.33%, rgba(35, 74, 52, 0.5) 80.95%, rgba(70, 92, 80, 0.5) 90.43%)",
    backdropFilter: "blur(23px)",
    borderRadius: "40px 40px 0px 0px",
  };
  return (
    <>
      <section className="pb-18">
        <Container>
          <div className="flex items-center gap-4">
            <svg
              width="51"
              height="48"
              viewBox="0 0 51 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.020639 0H0.310413C10.6398 0 20.9727 -5.39745e-08 31.302 0.00353377C32.2244 0.00353377 33.1326 0.162556 34.0337 0.342781C35.8819 0.706764 37.6594 1.28278 39.3415 2.13796C41.3522 3.16277 43.0873 4.51976 44.4337 6.34675C45.5115 7.80975 46.2183 9.44237 46.6282 11.2058C46.9286 12.4991 47.0876 13.8137 47.0912 15.1354C47.0912 17.1355 46.8544 19.1109 45.9957 20.945C45.5999 21.7931 45.1193 22.6023 44.6457 23.408C43.5503 25.2739 42.1933 26.9525 40.7621 28.571C38.7902 30.7973 36.7265 32.9388 34.6768 35.0909C34.5638 35.2075 34.4507 35.2605 34.2846 35.2569C29.9026 35.2463 25.5207 35.2393 21.1388 35.2287C20.4073 35.2287 19.6758 35.2251 18.9443 35.2251C18.8559 35.2251 18.764 35.2145 18.6333 35.2075C18.7181 35.105 18.7676 35.0308 18.8312 34.9636C21.5522 31.974 24.2768 28.9879 26.9978 26.0019C29.1464 23.6448 31.3162 21.309 33.4294 18.9236C34.3941 17.8352 35.0832 16.5595 35.4013 15.1177C35.4825 14.7396 35.5002 14.3544 35.426 13.9727C35.2988 13.3437 34.9313 12.8914 34.3729 12.591C33.9277 12.3507 33.4471 12.227 32.9523 12.1634C32.6166 12.1175 32.2809 12.0927 31.9417 12.0927C26.7893 12.0927 21.637 12.0998 16.4883 12.1033C15.7568 12.1033 15.0217 12.1245 14.2937 12.0857C11.6434 11.9373 9.06369 11.4567 6.63242 10.3506C5.09521 9.65087 3.72055 8.72501 2.58973 7.45637C1.23981 5.94389 0.465901 4.16284 0.130188 2.17684C0.024173 1.54428 -0.0111655 0.911726 0.00296984 0.272104C0.00296984 0.190826 0.0135713 0.109549 0.020639 0Z"
                fill="white"
              />
              <path
                d="M31.5493 12.8278C31.3302 13.0681 31.1147 13.3119 30.8956 13.5522C28.2629 16.4429 25.6302 19.3336 22.9939 22.2207C20.962 24.4505 18.9124 26.6698 16.8981 28.9208C15.8804 30.0587 15.1312 31.3662 14.8025 32.8752C14.7354 33.1897 14.7283 33.5289 14.7566 33.8505C14.8096 34.5255 15.1701 35.0202 15.7496 35.3595C16.1949 35.621 16.6825 35.7588 17.1843 35.8189C17.6296 35.8719 18.0819 35.9107 18.5307 35.9107C23.6053 35.9072 28.6834 35.8931 33.758 35.8895C34.6662 35.8895 35.5814 35.8825 36.4861 35.9531C39.2566 36.1616 41.9388 36.7447 44.416 38.0664C45.9956 38.9109 47.342 40.0206 48.3668 41.5012C49.275 42.8123 49.8192 44.2682 50.063 45.8337C50.1514 46.4062 50.1902 46.9893 50.2468 47.5653C50.2609 47.6925 50.2503 47.8268 50.2503 47.9717C50.162 47.9787 50.0913 47.9893 50.0206 47.9929C49.9464 47.9964 49.8722 47.9929 49.7945 47.9929C39.822 47.9929 29.846 47.9858 19.8736 47.9999C18.4106 48.0035 16.9758 47.8409 15.5517 47.5193C13.6399 47.0847 11.8129 46.4274 10.1061 45.4485C8.11302 44.3036 6.44506 42.8123 5.22235 40.851C4.27529 39.335 3.69928 37.6847 3.39537 35.9284C3.1268 34.3771 3.06319 32.8186 3.17981 31.2496C3.33176 29.2071 3.94311 27.3235 4.97145 25.539C6.33551 23.1678 7.96814 21.0051 9.81279 18.9979C11.7175 16.927 13.6576 14.8916 15.5765 12.8349C15.6825 12.7218 15.7991 12.7147 15.9298 12.7147C17.8805 12.7183 19.8312 12.7218 21.7854 12.7253C23.7643 12.7289 25.7433 12.7359 27.7257 12.743C28.9096 12.7465 30.0899 12.7465 31.2737 12.7501C31.355 12.7501 31.4362 12.7501 31.5211 12.7501C31.5281 12.7854 31.5387 12.8066 31.5493 12.8278Z"
                fill="white"
              />
            </svg>
            <div className="py-3 relative">
              <input
                className="bg-neutral-800 w-full h-full pr-18.25 pl-10.25 py-3 rounded-full placeholder:font-medium placeholder:text-base outline-none text-neutral-400"
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="دنبال چه غذایی میگردی؟"
              />
              <SearchIcon className="absolute top-1/2 transform -translate-y-1/2 right-10.25 text-neutral-400" />
            </div>
          </div>
        </Container>

        {/* Category scroll bar */}
        <div className="mb-7 sticky top-0 z-10 bg-[#151515]/2 backdrop-blur-xs">
          <h2 className="font-medium text-base text-neutral-400 mb-4 mr-6">
            دسته بندی
          </h2>
          <ul className="flex gap-2 overflow-x-scroll overscroll-x-contain px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <li className="shrink-0">
              <a
                href="#section-liouzad-suggestion"
                className="bg-neutral-800 rounded-full inline-flex p-1 pr-2 items-center gap-2"
              >
                <span className="text-white font-medium text-base">
                  پیشنهاد لیوزاد
                </span>
                <div className="bg-black rounded-full w-8.5 h-8.5 flex items-center justify-center">
                  <svg
                    width="26"
                    height="24"
                    viewBox="0 0 26 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.010678 0H0.160599C5.50473 0 10.8507 -2.69873e-08 16.1948 0.00176688C16.672 0.00176688 17.1419 0.0812779 17.6081 0.17139C18.5643 0.353382 19.4839 0.641389 20.3542 1.06898C21.3945 1.58139 22.2922 2.25988 22.9888 3.17337C23.5464 3.90487 23.9121 4.72119 24.1242 5.60288C24.2796 6.24957 24.3619 6.90686 24.3637 7.56768C24.3637 8.56775 24.2412 9.55546 23.7969 10.4725C23.5921 10.8965 23.3435 11.3012 23.0985 11.704C22.5317 12.637 21.8296 13.4762 21.0892 14.2855C20.069 15.3986 19.0013 16.4694 17.9408 17.5454C17.8823 17.6037 17.8238 17.6302 17.7379 17.6285C15.4708 17.6232 13.2037 17.6196 10.9366 17.6143C10.5582 17.6143 10.1797 17.6126 9.80124 17.6126C9.75554 17.6126 9.708 17.6073 9.64035 17.6037C9.68423 17.5525 9.70983 17.5154 9.74274 17.4818C11.1505 15.987 12.5602 14.494 13.9679 13.0009C15.0796 11.8224 16.2021 10.6545 17.2955 9.46181C17.7946 8.9176 18.1511 8.27975 18.3157 7.55885C18.3577 7.36979 18.3668 7.17719 18.3284 6.98637C18.2626 6.67186 18.0725 6.44569 17.7836 6.29551C17.5532 6.17535 17.3046 6.11351 17.0486 6.08171C16.8749 6.05874 16.7013 6.04637 16.5257 6.04637C13.8601 6.04637 11.1944 6.0499 8.53057 6.05167C8.15211 6.05167 7.77183 6.06227 7.3952 6.04284C6.02397 5.96863 4.68931 5.72833 3.43143 5.17528C2.63612 4.82543 1.92491 4.3625 1.33985 3.72818C0.641443 2.97194 0.241044 2.08142 0.0673555 1.08842C0.0125064 0.77214 -0.0057767 0.455863 0.00153651 0.136052C0.00153651 0.0954132 0.00702142 0.0547743 0.010678 0Z"
                      fill="white"
                    />
                    <path
                      d="M16.3227 6.4139C16.2093 6.53405 16.0978 6.65597 15.9845 6.77612C14.6224 8.22145 13.2603 9.66679 11.8964 11.1104C10.8451 12.2253 9.78468 13.3349 8.74254 14.4604C8.21599 15.0294 7.82839 15.6831 7.65836 16.4376C7.62362 16.5948 7.61997 16.7645 7.63459 16.9253C7.66202 17.2627 7.8485 17.5101 8.14835 17.6797C8.37871 17.8105 8.63102 17.8794 8.89064 17.9094C9.121 17.9359 9.35502 17.9554 9.58722 17.9554C12.2127 17.9536 14.8399 17.9465 17.4654 17.9448C17.9353 17.9448 18.4088 17.9412 18.8768 17.9766C20.3102 18.0808 21.6979 18.3724 22.9795 19.0332C23.7968 19.4555 24.4934 20.0103 25.0236 20.7506C25.4935 21.4061 25.775 22.1341 25.9012 22.9169C25.9469 23.2031 25.967 23.4946 25.9962 23.7826C26.0036 23.8462 25.9981 23.9134 25.9981 23.9858C25.9524 23.9894 25.9158 23.9947 25.8792 23.9964C25.8408 23.9982 25.8024 23.9964 25.7622 23.9964C20.6027 23.9964 15.4414 23.9929 10.282 24C9.52506 24.0017 8.78277 23.9205 8.04596 23.7597C7.05685 23.5423 6.11162 23.2137 5.22855 22.7243C4.19738 22.1518 3.33442 21.4061 2.70183 20.4255C2.21185 19.6675 1.91383 18.8424 1.7566 17.9642C1.61765 17.1885 1.58474 16.4093 1.64507 15.6248C1.72369 14.6035 2.03998 13.6618 2.57202 12.7695C3.27775 11.5839 4.12242 10.5025 5.0768 9.49893C6.06225 8.46352 7.06599 7.44578 8.05876 6.41744C8.11361 6.3609 8.17394 6.35736 8.24159 6.35736C9.25081 6.35913 10.26 6.36089 11.2711 6.36266C12.2949 6.36443 13.3188 6.36796 14.3445 6.3715C14.9569 6.37326 15.5676 6.37326 16.1801 6.37503C16.2221 6.37503 16.2642 6.37503 16.3081 6.37503C16.3117 6.3927 16.3172 6.4033 16.3227 6.4139Z"
                      fill="white"
                    />
                  </svg>
                </div>
              </a>
            </li>

            {categories.map((cat) => (
              <li key={cat.id} className="shrink-0">
                <a
                  href={`#section-cat-${cat.id}`}
                  className="bg-neutral-800 rounded-full inline-flex p-1 pr-2 items-center gap-2"
                >
                  <span className="text-white font-medium text-base">
                    {cat.title}
                  </span>
                  <div className="bg-black rounded-full w-8.5 h-8.5 flex items-center justify-center overflow-hidden">
                    <Image
                      src={cat.media_url}
                      width={34}
                      height={34}
                      alt={cat.title}
                      className="object-cover"
                    />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* پیشنهاد لیوزاد section */}
        <div id="section-liouzad-suggestion" className="mb-7">
          <h2 className="font-medium text-base text-neutral-400 mb-4 mr-6">
            پیشنهاد لیوزاد
          </h2>
          <SpecialItemsSlider products={specialOffers} />
        </div>

        {/* Dynamic category sections */}
        <Container>
          {Object.entries(filteredGroupedProducts).length === 0 ? (
            <p className="text-neutral-600 text-sm text-center py-6">
              آیتمی موجود نیست
            </p>
          ) : (
            Object.entries(filteredGroupedProducts).map(
              ([categorySlug, products]) => (
                <div
                  key={categorySlug}
                  id={`section-cat-${products[0].category_id}`}
                  ref={(el) => {
                    sectionRefs.current[categorySlug] = el;
                  }}
                  className="mb-8"
                >
                  <h3 className="font-medium text-base text-neutral-400 mb-4">
                    {products[0]?.category_name ?? categorySlug}
                  </h3>
                  <ul className="space-y-3">
                    {products.map((product) => {
                      const [open, setOpen] = useState(false);
                      // single selection: groupId -> itemId
                      const [selectedSingle, setSelectedSingle] = useState<
                        Record<number, number>
                      >({});
                      // multi selection: groupId -> itemId[]
                      const [selectedMulti, setSelectedMulti] = useState<
                        Record<number, number[]>
                      >({});

                      const cartItem = cartItems.find(
                        (i) => i.productId === product.id
                      );

                      const totalQty = cartItem?.quantity || 0;
                      const handlePlus = (e: React.MouseEvent) => {
                        e.stopPropagation();
                        if (product.option_required) {
                          // router.push(`/product/${product.slug}`);
                          setOpen(true);
                          return;
                        }
                        if (cartItem) {
                          incrementItem(cartItem.id);
                        } else {
                          addItem({
                            productId: product.id,
                            productName: product.name,
                            productDescription: product.description,
                            productImageUrl:
                              product.media?.find((m) => m.position === "logo")
                                ?.url ?? null,
                            basePrice:
                              product.discounted_price || product.price,
                            toppings: [],
                            id: 0,
                            quantity: 1,
                          });
                        }
                      };

                      const handleMinus = (e: React.MouseEvent) => {
                        e.stopPropagation();
                        if (cartItem) decrementItem(cartItem.id);
                      };

                      const handleSelectSingle = (
                        groupId: number,
                        itemId: number
                      ) => {
                        setSelectedSingle((prev) => ({
                          ...prev,
                          [groupId]: itemId,
                        }));
                      };

                      const handleToggleMulti = (
                        groupId: number,
                        itemId: number
                      ) => {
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

                      const toppingGroups = product.options ?? [];

                      const isValid = toppingGroups.every((g) => {
                        if (!g.required) return true;
                        if (g.selection_type === "single")
                          return !!selectedSingle[g.id];
                        return (selectedMulti[g.id] ?? []).length > 0;
                      });

                      const handleAddToCart = () => {
                        if (!isValid) return;
                        const toping: ToppingGroup | undefined =
                          toppingGroups.find(
                            (item) => item.id == selectedSingle[product.id]
                          );

                        if (!toping) return;
                        const exit = cartItems.find(
                          (item) => item.productId === product.id
                        );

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

                      return (
                        <>
                          <li
                            key={product.id}
                            onClick={() =>
                              router.push(`/product/${product.slug}`)
                            }
                            className="bg-neutral-900 border border-neutral-800 rounded-3xl flex items-center justify-between gap-4 relative overflow-visible cursor-pointer"
                          >
                            <div className="absolute flex -right-2 justify-center items-center  w-30  h-30 overflow-hidden top-1/2 -translate-y-1/2">
                              <Image
                                src={
                                  product.media
                                    ?.filter((m) => m.position === "logo")
                                    .at(-1)?.url ??
                                  "/images/main/default-food.png"
                                }
                                alt={product.name}
                                width={120}
                                height={120}
                                className="object-cover overflow-hidden"
                                style={{
                                  filter:
                                    "drop-shadow(0px 5px 10.4px rgba(0, 0, 0, 0.3)) drop-shadow(-5px 5px 20px rgba(90, 95, 96, 0.46))",
                                }}
                              />
                            </div>
                            <div className="p-4  w-2/3 mr-auto">
                              <h6 className="font-black text-base mb-2">
                                {product.name}
                              </h6>
                              <p className="text-xs text-neutral-500 mb-5 font-medium line-clamp-2">
                                {product.description}
                              </p>
                              <div className="flex items-center justify-between">
                                <div className="flex flex-col gap-0.5">
                                  {product.discounted_price != 0 &&
                                    product.discounted_price !==
                                      product.price && (
                                      <span className="text-sm font-medium text-neutral-400 line-through flex items-center gap-1">
                                        {product.price.toLocaleString("fa-IR")}
                                      </span>
                                    )}
                                  <h6 className="text-base font-bold flex items-center gap-1">
                                    {(
                                      product.discounted_price || product.price
                                    ).toLocaleString("fa-IR")}
                                    <TomanIcon width={16} height={16} />
                                  </h6>
                                </div>
                                {totalQty > 0 ? (
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={handleMinus}
                                      className="bg-white rounded-full w-8 h-8 flex items-center justify-center"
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
                                    <span className="text-white font-bold text-sm min-w-4 text-center">
                                      {totalQty.toLocaleString("fa-IR")}
                                    </span>
                                    <button
                                      onClick={handlePlus}
                                      className="bg-white rounded-full w-8 h-8 flex items-center justify-center"
                                    >
                                      <PlusIcon width={16} height={16} />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={handlePlus}
                                    className="bg-white rounded-full w-8 h-8 flex items-center justify-center"
                                  >
                                    <PlusIcon />
                                  </button>
                                )}
                              </div>
                            </div>
                          </li>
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
                                    <svg
                                      width="20"
                                      height="20"
                                      viewBox="0 0 20 20"
                                      fill="none"
                                    >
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
                                    style={{
                                      marginTop: "calc(1.75rem + 10px)",
                                    }}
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
                                          price:
                                            product.discounted_price ||
                                            product.price,
                                          items:
                                            product.options as unknown as ToppingItem[],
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
                    })}
                  </ul>
                </div>
              )
            )
          )}
        </Container>
      </section>
    </>
  );
}

export default ClientPage;
