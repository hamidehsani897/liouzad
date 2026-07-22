"use client";

import { FoodIcon, NoteIcon } from "@liouzad-web/components/icons";
import { useCartStore } from "@liouzad-web/state/cart";
import cn from "@liouzad-web/utilities/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  const items = useCartStore((s) => s.items);

  const counter = () => {
    let count = 0;
    items.forEach((order) => {
      count = count + order.quantity;
    });

    return count;
  };

  return (
    <section className="relative min-h-full">
      <svg
        className="fixed -top-52.5 z-0 pointer-events-none"
        width="390"
        height="411"
        viewBox="0 0 390 411"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_f_98_7681)">
          <ellipse
            cx="195"
            cy="0.11264"
            rx="115.455"
            ry="139.113"
            fill="#6B6B6B"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_98_7681"
            x="-191.556"
            y="-410.1"
            width="773.111"
            height="820.425"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="135.55"
              result="effect1_foregroundBlur_98_7681"
            />
          </filter>
        </defs>
      </svg>
      {children}
      {/* TODO: add bottom sheet */}
      <div className="z-20 fixed right-1/2 transform translate-x-1/2 bottom-3 flex items-center p-2 rounded-[40px] gap-4 bg-white/25">
        <div className="button-border-mask z-10">
          <div className="button-border-glow"></div>
        </div>
        <div
          className="absolute w-37 h-18 blur-2xl left-0 top-0 z-0"
          style={{
            background: "rgba(98, 197, 116, 0.25)",
            filter: "blur(40px)",
          }}
        />
        <Link
          href={"/note"}
          className={cn(
            "relative p-2 rounded-full text-white bg-white/20 hover:bg-white z-20 group transition-all ease-in",
            {
              "bg-white! text-black!": pathName.includes("note"),
            }
          )}
        >
          <NoteIcon width={40} height={40} className="group-hover:text-black" />
          {counter() > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#62C574] text-black text-xs font-bold flex items-center justify-center z-30">
              {counter()}
            </span>
          )}
        </Link>
        <Link
          href={"/menu"}
          className={cn(
            "p-2 rounded-full text-white bg-white/20 hover:bg-white z-20 group transition-all ease-in",
            {
              "bg-white! text-black!": pathName.includes("menu"),
            }
          )}
        >
          <FoodIcon width={40} height={40} className="group-hover:text-black" />
        </Link>
      </div>
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[390px] h-35 z-10 pointer-events-none"
        style={{
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          maskImage: "linear-gradient(to top, black 40%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, black 40%, transparent 100%)",
        }}
      />
    </section>
  );
}
