"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRightIcon } from "./Icons";

interface CategoryItem {
  id: string;
  num: string;
  label: string;
  count: number;
  mobileImage: string;
  mobileAlt: string;
  isCircleOnMobile?: boolean;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: "shirt",
    num: "[01]",
    label: "SHIRT",
    count: 186,
    mobileImage: "/images/cat-jacket-brown.jpg",
    mobileAlt: "Model wearing a brown tailored jacket over dark shirting",
  },
  {
    id: "jacket",
    num: "[02]",
    label: "JACKET",
    count: 240,
    mobileImage: "/images/cat-jacket-blond.jpg",
    mobileAlt: "Model with blond hair wearing a cropped beige double-breasted jacket and striped tie",
  },
  {
    id: "outer",
    num: "[03]",
    label: "OUTER",
    count: 76,
    mobileImage: "/images/cat-jacket-brown.jpg",
    mobileAlt: "Model wearing a brown wool outerwear jacket",
  },
  {
    id: "jeans",
    num: "[04]",
    label: "JEANS",
    count: 128,
    mobileImage: "/images/cat-jacket-brown.jpg",
    mobileAlt: "Model styled in dark trousers and structured brown outerwear",
  },
  {
    id: "shoes",
    num: "[05]",
    label: "SHOES",
    count: 94,
    mobileImage: "/images/cat-shoes.jpg",
    mobileAlt: "Model in sunglasses and beige utility jacket",
    isCircleOnMobile: true,
  },
];

const INACTIVE_COLORS = [
  "text-[#777777]",
  "text-[#666666]",
  "text-[#555555]",
  "text-[#4a4a4a]",
  "text-[#333333]",
];

export function SelectedPiecesSection() {
  const [activeId, setActiveId] = useState("jacket");
  const activeCategory =
    CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[1];

  return (
    <section className="mx-3 mt-4 bg-[#0f0f0f] text-white rounded-[32px] sm:rounded-[48px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 pt-16 sm:pt-24 lg:pt-[120px] pb-16 sm:pb-24 lg:pb-[120px] lg:min-h-[1200px]">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-start gap-8">
          <p className="text-[18px] sm:text-[20px] font-normal text-white">
            Selected Pieces
          </p>

          <h2
            data-reveal
            className="headline-editorial text-white lg:text-left"
          >
            YOUR STYLE.
            <br />
            <span className="inline-block sm:pl-[95px]">YOUR RULES.</span>
          </h2>

          <p className="text-[16px] text-[#a3a3a3] leading-[1.45] max-w-[290px] lg:ml-auto">
            Explore considered essentials designed for everyday expression.
          </p>
        </div>

        {/* Mobile active photo above list */}
        <div className="mt-10 flex justify-center lg:hidden">
          <div
            className={`relative overflow-hidden bg-[#1a1a1a] ${
              activeCategory.isCircleOnMobile
                ? "w-[190px] h-[190px] rounded-full"
                : "w-[220px] h-[310px] rounded-full"
            }`}
          >
            <Image
              src={activeCategory.mobileImage}
              alt={activeCategory.mobileAlt}
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Category List + Desktop Floating Photos */}
        <div className="relative mt-12 sm:mt-16 lg:mt-[120px]">
          {/* Decorative Desktop Floating Photos */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 top-0 w-[248px] h-[360px] rounded-full overflow-hidden pointer-events-none"
          >
            <Image
              src="/images/cat-jacket-blond.jpg"
              alt=""
              fill
              sizes="248px"
              className="object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="hidden lg:block absolute right-0 -top-10 w-[248px] h-[340px] rounded-full overflow-hidden pointer-events-none"
          >
            <Image
              src="/images/cat-jacket-brown.jpg"
              alt=""
              fill
              sizes="248px"
              className="object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[16%] bottom-8 w-[190px] h-[190px] rounded-full overflow-hidden pointer-events-none"
          >
            <Image
              src="/images/cat-shoes.jpg"
              alt=""
              fill
              sizes="190px"
              className="object-cover"
            />
          </div>

          {/* Centred Category List */}
          <div className="relative z-10 max-w-[560px] mx-auto divide-y divide-[#262626]">
            {CATEGORIES.map((cat, idx) => {
              const isActive = cat.id === activeId;
              const inactiveColor = INACTIVE_COLORS[idx] ?? "text-[#555555]";

              return (
                <div key={cat.id} className="py-5 sm:py-7">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveId(cat.id)}
                    onMouseEnter={() => setActiveId(cat.id)}
                    onFocus={() => setActiveId(cat.id)}
                    className={`w-full flex items-baseline justify-center gap-3 text-center transition-colors duration-200 cursor-pointer focus-ring rounded-lg py-1 ${
                      isActive
                        ? "text-white"
                        : `${inactiveColor} hover:text-white/80`
                    }`}
                  >
                    <span className="text-[15px] sm:text-[18px] font-normal tracking-normal self-start mt-1 sm:mt-2">
                      {cat.num}
                    </span>
                    <span className="font-extrabold text-[34px] sm:text-[50px] uppercase leading-[0.95] tracking-[-0.03em]">
                      {cat.label} ({cat.count})
                    </span>
                  </button>

                  {isActive && (
                    <div className="mt-4 text-center px-4">
                      <p className="text-[15px] sm:text-[16px] text-[#a3a3a3] leading-[1.45] max-w-[380px] mx-auto">
                        Four expressions of the Maison Orrel point of view, from
                        the everyday to the unexpected.
                      </p>
                      <a
                        href="#collection"
                        className="mt-5 min-h-[44px] sm:min-h-0 sm:h-[38px] px-5 rounded-full bg-[#161616] border border-[#333333] text-[14px] text-white inline-flex items-center gap-2 hover:border-white/60 btn-press focus-ring"
                      >
                        <span>See Product</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
