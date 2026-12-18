import { GhostWord } from "./GhostWord";
import { ArrowUpRightIcon } from "./Icons";

const WHAT_WE_DO = [
  { label: "Our Story", href: "#about" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Journal", href: "#" },
];

const HOW_WE_WORK = [
  { label: "Our Philosophy", href: "#about" },
  { label: "Design Approach", href: "#collection" },
  { label: "Contact", href: "#" },
];

export function FooterSection() {
  return (
    <footer className="w-full bg-[#0f0f0f] text-white mt-20 sm:mt-28 lg:mt-[130px] overflow-hidden">
      {/* Edge-to-edge Ghost Words at very top */}
      <GhostWord
        text="FIND YOUR SIGNATURE STYLE."
        color="#232323"
        viewBoxWidth={1440}
        viewBoxHeight={150}
        fontSize={165}
        y={136}
      />

      {/* Main Footer Grid */}
      <div className="border-t border-[#262626]">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row">
          {/* Left Half */}
          <div className="lg:w-1/2 px-5 sm:px-7 lg:px-10 py-12 lg:py-16 flex flex-col justify-between lg:border-r border-[#262626]">
            <div>
              <h2 className="font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(34px,4.2vw,60px)] text-white">
                YOUR NEXT CHAPTER
                <br />
                STARTS HERE
              </h2>
              <p className="text-[17px] text-[#a3a3a3] mt-6 max-w-[360px] leading-[1.45]">
                Discover your style. Find your essentials. Make every detail
                count.
              </p>
            </div>

            <div className="mt-12 lg:mt-24 flex justify-end">
              <a
                href="#"
                className="h-[48px] px-7 rounded-full border-[1.5px] border-white text-[16px] font-medium uppercase tracking-wide text-white inline-flex items-center gap-3 hover:bg-white hover:text-[#0f0f0f] btn-press focus-ring"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Half: 2-Column Bordered Table */}
          <div className="lg:w-1/2 grid grid-cols-2 border-t lg:border-t-0 border-[#262626]">
            {/* Column 1: WHAT WE DO */}
            <div className="border-r border-[#262626] divide-y divide-[#262626]">
              <div className="h-[100px] sm:h-[130px] px-5 sm:px-8 flex items-center">
                <span className="text-[18px] sm:text-[26px] xl:text-[32px] font-normal uppercase text-white tracking-tight">
                  WHAT WE DO
                </span>
              </div>
              {WHAT_WE_DO.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="h-[100px] sm:h-[130px] px-5 sm:px-8 flex items-center text-[20px] sm:text-[26px] xl:text-[32px] font-normal text-[#a3a3a3] hover:text-white transition-colors tracking-tight focus-ring"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Column 2: HOW WE WORK */}
            <div className="divide-y divide-[#262626]">
              <div className="h-[100px] sm:h-[130px] px-5 sm:px-8 flex items-center">
                <span className="text-[18px] sm:text-[26px] xl:text-[32px] font-normal uppercase text-white tracking-tight">
                  HOW WE WORK
                </span>
              </div>
              {HOW_WE_WORK.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="h-[100px] sm:h-[130px] px-5 sm:px-8 flex items-center text-[20px] sm:text-[26px] xl:text-[32px] font-normal text-[#a3a3a3] hover:text-white transition-colors tracking-tight focus-ring"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#262626]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 py-6 flex items-center justify-between text-[14px] text-[#a3a3a3]">
          <span>© 2026 Maison Orrel</span>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="inline-flex items-center gap-1 hover:text-white transition-colors focus-ring"
            >
              <span>Instagram</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1 hover:text-white transition-colors focus-ring"
            >
              <span>Pinterest</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
