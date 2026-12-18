"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

interface ProductItem {
  id: string;
  name: string;
  shortLines: [string, string];
  description: string;
  price: string;
  image: string;
  alt: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "signature-jacket",
    name: "The Signature Jacket",
    shortLines: ["The Signature", "Jacket"],
    description: "Washed canvas, corduroy collar.",
    price: "$180",
    image: "/images/card-signature-jacket.jpg",
    alt: "Model wearing The Signature Jacket in washed beige canvas with a dark corduroy collar",
  },
  {
    id: "essential-shirt",
    name: "The Essential Shirt",
    shortLines: ["The Essential", "Shirt"],
    description: "Brushed cotton, relaxed cut.",
    price: "$95",
    image: "/images/card-essential-shirt.jpg",
    alt: "Model wearing The Essential Shirt in dark brown brushed cotton with a relaxed silhouette",
  },
  {
    id: "modern-sweater",
    name: "The Modern Sweater",
    shortLines: ["The Modern", "Sweater"],
    description: "Contemporary texture, elevated simplicity.",
    price: "$120",
    image: "/images/card-modern-sweater.jpg",
    alt: "Model wearing The Modern Sweater in ribbed olive-grey knit with a half-zip collar",
  },
  {
    id: "daily-essential",
    name: "The Daily Essential",
    shortLines: ["The Daily", "Essential"],
    description: "A ribbed half-zip for every day.",
    price: "$110",
    image: "/images/card-daily-essential.jpg",
    alt: "Model wearing The Daily Essential dark espresso ribbed half-zip sweater over a white tee",
  },
  {
    id: "accessories",
    name: "Accessories",
    shortLines: ["Accessories", ""],
    description: "Finishing pieces, made to last.",
    price: "From $45",
    image: "/images/card-accessories.jpg",
    alt: "Model wearing an olive heavyweight hoodie from the Maison Orrel accessories and essentials line",
  },
];

export function CollectionSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const total = PRODUCTS.length;

  const getItem = (offset: number) =>
    PRODUCTS[(activeIndex + offset + total) % total];

  const prev2 = getItem(-2);
  const prev1 = getItem(-1);
  const current = getItem(0);
  const next1 = getItem(1);
  const next2 = getItem(2);

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIndex((i) => (i + 1) % total);
  const selectById = (id: string) => {
    const idx = PRODUCTS.findIndex((p) => p.id === id);
    if (idx !== -1) setActiveIndex(idx);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      id="collection"
      className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 pt-8 sm:pt-10"
    >
      <h2 data-reveal className="headline-editorial text-[#0f0f0f]">
        Designed with purpose
        <br />
        defined by style.
      </h2>

      {/* Screen-reader live region for active product */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {current.name} — {current.price}
      </div>

      {/* Carousel Row */}
      <div
        role="region"
        aria-label="New collection product carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="mt-10 sm:mt-16 lg:mt-[110px] outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-4 rounded-3xl"
      >
        <div
          style={{ "--u": "min(1px, calc((100vw - 95px) / 1344))" } as React.CSSProperties}
          className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-5 lg:gap-[calc(16*var(--u))]"
        >
          {/* Left column: 2 small cards top-aligned + bottom-left arrows */}
          <div className="hidden sm:flex lg:flex-col justify-between items-center lg:items-start">
            <div className="flex items-start gap-5 lg:gap-[calc(16*var(--u))]">
              {/* Outer left card (hidden on tablet, shown on desktop) */}
              <SmallPillCard
                item={prev2}
                onSelect={() => selectById(prev2.id)}
                className="hidden lg:block"
              />
              {/* Inner left card (shown on tablet & desktop) */}
              <SmallPillCard
                item={prev1}
                onSelect={() => selectById(prev1.id)}
              />
            </div>

            {/* Desktop arrows aligned with bottom of large card */}
            <div className="hidden lg:flex items-center gap-5 mt-8">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous product"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0f0f0f] hover:opacity-60 transition-opacity btn-press focus-ring cursor-pointer"
              >
                <ArrowLeftIcon className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next product"
                className="w-[88px] h-[64px] rounded-full bg-[#0f0f0f] text-white inline-flex items-center justify-center hover:bg-[#262626] btn-press focus-ring cursor-pointer"
              >
                <ArrowRightIcon className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Center: Large active card */}
          <div className="relative w-full max-w-[360px] sm:w-[340px] sm:max-w-none lg:w-[calc(400*var(--u))] h-[520px] sm:h-[510px] lg:h-[calc(600*var(--u))] rounded-full overflow-hidden shrink-0 bg-[#ede9e6]">
            <Image
              key={current.id}
              src={current.image}
              alt={current.alt}
              fill
              sizes="(max-width: 640px) 360px, (max-width: 1280px) 340px, 400px"
              className="object-cover transition-opacity duration-250 ease-out"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"
            />

            {/* Frosted action circle in center */}
            <a
              href="#"
              aria-label={`View ${current.name}`}
              className="group absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-white inline-flex items-center justify-center hover:bg-white/30 btn-press focus-ring"
            >
              <ArrowUpRightIcon className="w-5 h-5" />
            </a>

            {/* Product details near bottom */}
            <div
              key={`${current.id}-meta`}
              className="absolute inset-x-6 bottom-10 sm:bottom-11 text-center text-white transition-opacity duration-250 ease-out"
            >
              <h3 className="text-[24px] lg:text-[max(18px,calc(28*var(--u)))] font-medium leading-tight tracking-[-0.02em]">
                {current.name}
              </h3>
              <p className="text-[15px] lg:text-[max(13px,calc(16*var(--u)))] text-white/85 mt-1.5 leading-snug max-w-[260px] mx-auto">
                {current.description}
              </p>
              <p className="text-[28px] lg:text-[max(22px,calc(32*var(--u)))] font-semibold mt-3 leading-none tracking-tight">
                {current.price}
              </p>
            </div>
          </div>

          {/* Right column: top-right copy + 2 small cards bottom-aligned */}
          <div className="hidden sm:flex lg:flex-col justify-between items-center lg:items-start">
            <p className="hidden lg:block text-[16px] text-[#5f5b57] leading-[1.45] max-w-[320px] pt-6">
              Discover everyday essentials and statement pieces designed for a
              modern wardrobe.
            </p>

            <div className="flex items-end gap-5 lg:gap-[calc(16*var(--u))]">
              {/* Inner right card (shown on tablet & desktop) */}
              <SmallPillCard
                item={next1}
                onSelect={() => selectById(next1.id)}
              />
              {/* Outer right card (hidden on tablet, shown on desktop) */}
              <SmallPillCard
                item={next2}
                onSelect={() => selectById(next2.id)}
                className="hidden lg:block"
              />
            </div>
          </div>
        </div>

        {/* Mobile & Tablet arrows + copy */}
        <div className="flex lg:hidden flex-col items-center gap-5 mt-8">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0f0f0f] hover:opacity-60 btn-press focus-ring cursor-pointer"
            >
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product"
              className="w-[88px] h-[64px] rounded-full bg-[#0f0f0f] text-white inline-flex items-center justify-center hover:bg-[#262626] btn-press focus-ring cursor-pointer"
            >
              <ArrowRightIcon className="w-6 h-6" />
            </button>
          </div>
          <p className="text-[16px] text-[#5f5b57] leading-[1.45] max-w-[320px] text-center">
            Discover everyday essentials and statement pieces designed for a
            modern wardrobe.
          </p>
        </div>
      </div>
    </section>
  );
}

function SmallPillCard({
  item,
  onSelect,
  className = "",
}: {
  item: ProductItem;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Select ${item.name}`}
      className={`group relative w-[180px] h-[245px] lg:w-[calc(220*var(--u))] lg:h-[calc(300*var(--u))] rounded-full overflow-hidden bg-[#ede9e6] shrink-0 text-center cursor-pointer btn-press focus-ring ${className}`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 1024px) 180px, 220px"
        className="object-cover hover-zoom-img"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"
      />
      <span className="absolute inset-x-4 bottom-6 xl:bottom-7 text-white text-[18px] lg:text-[max(14px,calc(24*var(--u)))] font-normal leading-[1.1] tracking-tight">
        {item.shortLines[0]}
        {item.shortLines[1] ? (
          <>
            <br />
            {item.shortLines[1]}
          </>
        ) : null}
      </span>
    </button>
  );
}
