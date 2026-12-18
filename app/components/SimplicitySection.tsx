import Image from "next/image";
import { GhostWord } from "./GhostWord";
import { ArrowUpRightIcon } from "./Icons";

export function SimplicitySection() {
  return (
    <section
      id="about"
      className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 mt-24 sm:mt-36 lg:mt-[240px]"
    >
      {/* Top headline area */}
      <div className="relative">
        <p className="text-[18px] sm:text-[20px] font-normal text-[#0f0f0f] mb-8 lg:mb-0 lg:absolute lg:left-0 lg:top-1">
          The Art of Simplicity
        </p>

        {/* Right-aligned ink lines ending at ~70% width */}
        <div data-reveal className="lg:w-[70%]">
          <h2 className="font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(40px,5vw,72px)] text-[#0f0f0f] lg:text-right">
            LESS NOISE.
            <br />
            MORE CHARACTER.
          </h2>
        </div>

        {/* Grey lines starting at ~51% from the left */}
        <div
          data-reveal
          style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
          className="lg:pl-[51%]"
        >
          <p
            aria-hidden="true"
            className="font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(40px,5vw,72px)] text-[#e4e0dc]"
          >
            DESIGNED
            <br />
            WITH PURPOSE.
          </p>
        </div>
      </div>

      {/* Portrait + Story Copy Row */}
      <div className="mt-10 sm:mt-14 lg:mt-12 grid grid-cols-1 lg:grid-cols-[51%_1fr] gap-10 lg:gap-0 items-start">
        <div>
          <div className="relative w-[220px] h-[300px] rounded-full overflow-hidden bg-[#ede9e6]">
            <Image
              src="/images/portrait-knit.jpg"
              alt="Model in a cream V-neck knit sweater layered over a dark collared shirt and grey tailored trousers"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
        </div>

        <div
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="max-w-[470px]"
        >
          <p className="text-[17px] text-[#5f5b57] leading-[1.45]">
            Every piece blends clean lines, refined details, and timeless
            elegance, celebrating your unique style with confidence, comfort,
            and effortless sophistication every day.
          </p>

          <a
            href="#"
            className="mt-10 sm:mt-14 lg:mt-[70px] h-[48px] px-7 rounded-full border-[1.5px] border-[#0f0f0f] text-[16px] font-medium uppercase tracking-wide text-[#0f0f0f] inline-flex items-center gap-3 hover:bg-[#0f0f0f] hover:text-white btn-press focus-ring"
          >
            <span>EXPLORE OUR STORY</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Giant Ghost Word */}
      <GhostWord
        text="DESIGNED"
        color="#ece8e4"
        viewBoxWidth={1360}
        viewBoxHeight={380}
        fontSize={445}
        y={360}
        className="mt-10"
      />
    </section>
  );
}
