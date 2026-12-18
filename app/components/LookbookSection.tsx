import Image from "next/image";
import { ArrowUpRightIcon } from "./Icons";

const LOOKS = [
  {
    id: "look-01",
    image: "/images/look-01.jpg",
    alt: "Look 01: Model in a structured dark brown wool blouson jacket over a crimson knit and denim",
    caption: "Look 01/ The Everyday Edit",
    shapeClass: "rounded-[38px]",
  },
  {
    id: "look-02",
    image: "/images/look-02.jpg",
    alt: "Look 02: Model in an ivory wool zip jacket layered over a textured oatmeal cardigan and sunglasses",
    caption: "Look 02/ The Signature Look",
    shapeClass: "rounded-full",
  },
  {
    id: "look-03",
    image: "/images/look-03.jpg",
    alt: "Look 03: Model in a stone wool overshirt jacket, dark collared shirt, and black tailored trousers",
    caption: "Look 03/ The New Uniform",
    shapeClass: "rounded-[38px]",
  },
];

export function LookbookSection() {
  return (
    <section
      id="lookbook"
      className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 mt-24 sm:mt-36 lg:mt-[250px]"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <p className="text-[18px] sm:text-[20px] font-normal text-[#0f0f0f]">
          The Lookbook 2026
        </p>

        <h2 data-reveal className="headline-editorial text-[#0f0f0f]">
          WEAR YOUR OWN
          <br />
          <span className="inline-block sm:pl-[110px]">PERSPECTIVE.</span>
        </h2>

        <div className="lg:self-center">
          <a
            href="#lookbook"
            className="h-[48px] px-7 rounded-full border-[1.5px] border-[#0f0f0f] text-[16px] font-medium uppercase tracking-wide text-[#0f0f0f] inline-flex items-center gap-3 hover:bg-[#0f0f0f] hover:text-white btn-press focus-ring"
          >
            <span>VIEW THE LOOKBOOK</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Three Lookbook Cards */}
      <div className="mt-12 sm:mt-20 lg:mt-[120px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {LOOKS.map((look, index) => (
          <article
            key={look.id}
            data-reveal
            style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
            className="group"
          >
            <a href="#" className="block focus-ring rounded-[38px]">
              <div
                className={`relative w-full aspect-[440/576] overflow-hidden bg-[#ede9e6] ${look.shapeClass}`}
              >
                <Image
                  src={look.image}
                  alt={look.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 440px"
                  className="object-cover hover-zoom-img"
                />
              </div>
              <h3 className="mt-6 lg:mt-10 text-[20px] sm:text-[22px] xl:text-[24px] font-medium text-[#0f0f0f] tracking-[-0.02em]">
                {look.caption}
              </h3>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
