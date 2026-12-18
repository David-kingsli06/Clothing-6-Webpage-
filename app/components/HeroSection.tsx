import Image from "next/image";
import { ArrowUpRightIcon } from "./Icons";
import { MobileMenu } from "./MobileMenu";

const NAV_LINKS = [
  { label: "Shop", href: "#collection" },
  { label: "Collections", href: "#collection" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "About", href: "#about" },
];

export function HeroSection() {
  return (
    <>
      <section className="relative w-full h-[100svh] min-h-[640px] max-h-[1080px] overflow-hidden bg-[#0f0f0f]">
        <Image
          src="/images/hero.jpg"
          alt="Two models walking together through a misty garden in tailored wool overcoats, striped shirting, and textured knitwear by Maison Orrel"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-[68%_center]"
        />

        {/* Subtle contrast scrims on left third and bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"
        />

        {/* Content container */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 pt-6 sm:pt-7 lg:pt-10 pb-8 lg:pb-10 flex flex-col justify-between">
          {/* Header Row */}
          <header className="flex items-center justify-between gap-4">
            <a
              href="#"
              className="font-display text-[30px] sm:text-[32px] leading-none tracking-tight text-white inline-flex items-start focus-ring"
            >
              ORREL
              <span className="font-sans text-[12px] font-normal ml-0.5 mt-0.5">
                ®
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="hidden sm:flex items-center gap-2"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="h-[30px] px-3.5 rounded-full border border-white/80 text-[15px] leading-none text-white/95 inline-flex items-center justify-center hover:bg-white hover:text-[#0f0f0f] btn-press focus-ring"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#"
                className="hidden sm:inline-flex h-[30px] px-3.5 rounded-full border border-white/80 text-[15px] leading-none text-white/95 items-center justify-center hover:bg-white hover:text-[#0f0f0f] btn-press focus-ring"
              >
                Search
              </a>
              <MobileMenu />
              <a
                href="#"
                className="min-h-[44px] sm:min-h-0 sm:h-[30px] px-4 sm:px-3.5 rounded-full border border-white/80 text-[15px] leading-none text-white/95 inline-flex items-center justify-center hover:bg-white hover:text-[#0f0f0f] btn-press focus-ring"
              >
                Bag — 0
              </a>
            </div>
          </header>

          {/* Middle Hero Area: Wordmark + Coordinates */}
          <div className="relative flex-1 flex flex-col justify-start pt-10 sm:pt-14 lg:pt-[70px]">
            <div className="flex items-start justify-between gap-6">
              <div className="relative">
                <h1 className="font-display uppercase text-white leading-[0.94] tracking-[-0.01em] text-[24vw] sm:text-[14.5vw] xl:text-[208px]">
                  <span className="inline-flex items-start">
                    <span>MAISON</span>
                    <span className="font-sans font-normal text-[13px] sm:text-[16px] lg:text-[18px] tracking-normal normal-case text-white/90 ml-2 sm:ml-3 mt-1 sm:mt-2">
                      (2026)
                    </span>
                  </span>
                  <br />
                  <span>ORREL</span>
                </h1>

                <div className="mt-6 sm:mt-8 lg:mt-6 lg:ml-[290px]">
                  <a
                    href="#collection"
                    className="h-[48px] px-7 rounded-full border-[1.5px] border-white text-[18px] sm:text-[20px] font-normal text-white inline-flex items-center gap-3 hover:bg-white hover:text-[#0f0f0f] btn-press focus-ring"
                  >
                    <span>Explore Collection</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="hidden sm:block text-right shrink-0 pt-1">
                <p className="font-medium text-[32px] md:text-[40px] lg:text-[48px] leading-none tracking-[-0.02em] text-white">
                  °EST.24
                </p>
                <p className="text-[14px] md:text-[16px] lg:text-[18px] text-white/80 mt-1.5 tracking-tight">
                  40.7128°N 74.0060°W
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="hidden sm:flex items-center gap-4 text-[16px] lg:text-[20px] text-white/90 font-normal">
              <span>[ Live in my head</span>
              <span
                aria-hidden="true"
                className="inline-block w-[60px] h-px bg-white/75"
              />
              <span>You live there too ]</span>
            </p>

            <div className="max-w-[480px] sm:ml-auto">
              <p className="font-extrabold text-[19px] sm:text-[22px] lg:text-[26px] uppercase tracking-[-0.02em] leading-[1.15] text-white">
                MAISON ORREL IS AN ART &amp; CLOTHING HOUSE BASED IN NEW YORK
                CITY
              </p>
              <p className="text-[15px] sm:text-[17px] text-white/80 mt-2.5 leading-[1.4]">
                Maison Orrel is nontraditional — a meeting of artwork, fashion,
                music &amp; video.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collection intro bar below hero */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 pt-16 sm:pt-24 lg:pt-[120px] flex items-center justify-between text-[18px] sm:text-[20px] font-normal text-[#0f0f0f]">
        <span>The New Collection</span>
        <span>(5 forms / 26)</span>
      </div>
    </>
  );
}
