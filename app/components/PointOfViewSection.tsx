import Image from "next/image";
import { GhostWord } from "./GhostWord";

export function PointOfViewSection() {
  return (
    <section className="w-full">
      {/* Edge-to-edge Ghost Word directly under dark panel */}
      <GhostWord
        text="POINT OF VIEW"
        color="#ece8e4"
        viewBoxWidth={1440}
        viewBoxHeight={250}
        fontSize={295}
        y={236}
      />

      {/* Three Pillars */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 mt-12 sm:mt-16 lg:mt-20">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-5">
          {/* [01] Design */}
          <article
            data-reveal
            className="order-2 lg:order-1 w-full max-w-[260px] h-[340px] rounded-full bg-[#ede9e6] px-7 pt-[104px] flex flex-col items-center justify-start text-center"
          >
            <span className="text-[18px] text-[#9a958f] font-normal">
              [01]
            </span>
            <h3 className="text-[32px] font-normal text-[#0f0f0f] mt-2 leading-tight tracking-[-0.02em]">
              Design
            </h3>
            <p className="text-[17px] text-[#5f5b57] mt-3 leading-[1.4]">
              Thoughtful silhouettes with a contemporary perspective.
            </p>
          </article>

          {/* [02] Quality (Centre, starts ~60px higher on desktop, first on mobile) */}
          <article
            data-reveal
            style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
            className="order-1 lg:order-2 lg:-mt-[60px] w-full max-w-[260px] h-[460px] rounded-full bg-[#ede9e6] px-6 pt-3.5 pb-12 flex flex-col items-center justify-between text-center"
          >
            <div className="relative w-[232px] h-[232px] rounded-full overflow-hidden ring-[6px] ring-[#f7f4f1] shrink-0">
              <Image
                src="/images/mannequins.jpg"
                alt="Tailored beige and taupe wool coats displayed on studio mannequins"
                fill
                sizes="232px"
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-[18px] text-[#9a958f] font-normal">
                [02]
              </span>
              <h3 className="text-[32px] font-normal text-[#0f0f0f] mt-1 leading-tight tracking-[-0.02em]">
                Quality
              </h3>
              <p className="text-[17px] text-[#5f5b57] mt-2 leading-[1.4]">
                Carefully considered materials and lasting appeal.
              </p>
            </div>
          </article>

          {/* [03] Identity */}
          <article
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="order-3 w-full max-w-[260px] h-[340px] rounded-full bg-[#ede9e6] px-7 pt-[104px] flex flex-col items-center justify-start text-center"
          >
            <span className="text-[18px] text-[#9a958f] font-normal">
              [03]
            </span>
            <h3 className="text-[32px] font-normal text-[#0f0f0f] mt-2 leading-tight tracking-[-0.02em]">
              Identity
            </h3>
            <p className="text-[17px] text-[#5f5b57] mt-3 leading-[1.4]">
              Fashion designed to express individuality.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
