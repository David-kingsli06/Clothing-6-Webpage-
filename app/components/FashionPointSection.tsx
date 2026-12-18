import Image from "next/image";
import { ArrowUpRightIcon } from "./Icons";

export function FashionPointSection() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 mt-20 sm:mt-24 lg:mt-[100px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
        {/* Left: Big Circle Portrait */}
        <div
          data-reveal
          className="relative w-full max-w-[670px] aspect-square mx-auto rounded-full overflow-hidden bg-[#e9e8e6]"
        >
          <Image
            src="/images/portrait-bomber.jpg"
            alt="Model wearing a tan cropped bomber jacket layered over a gingham shirt and charcoal henley"
            fill
            sizes="(max-width: 1024px) 92vw, 670px"
            className="object-cover"
          />
        </div>

        {/* Right: Dark Editorial Card */}
        <div
          data-reveal
          style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
          className="w-full max-w-[670px] mx-auto lg:max-w-none bg-[#0f0f0f] text-white rounded-[38px] p-8 sm:p-12 lg:p-14 min-h-[420px] lg:min-h-[540px] xl:h-[670px] flex flex-col justify-between"
        >
          <div>
            <h2 className="headline-editorial text-white">
              FASHION WITH
              <br />A POINT OF VIEW.
            </h2>

            <p className="text-[17px] text-[#a3a3a3] leading-[1.45] max-w-[400px] mt-6 sm:mt-8">
              Maison Orrel brings together modern silhouettes, refined details,
              and effortless versatility to create a wardrobe that feels
              distinctly yours.
            </p>
          </div>

          <div className="mt-12 flex justify-end">
            <a
              href="#collection"
              className="h-[48px] px-7 rounded-full border-[1.5px] border-white text-[16px] font-medium uppercase tracking-wide text-white inline-flex items-center gap-3 hover:bg-white hover:text-[#0f0f0f] btn-press focus-ring"
            >
              <span>DISCOVER MAISON ORREL</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
