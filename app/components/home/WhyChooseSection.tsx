import Link from "next/link";
import type { WhyItem } from "./types";

const items: WhyItem[] = [
  { icon: "icon-01.png", title: "More experience", n: "01", active: true },
  { icon: "icon-02.png", title: "Innovation with impact", n: "02" },
  { icon: "icon-03.png", title: "The right answers", n: "03" },
  { icon: "icon-04.png", title: "You come first", n: "04" },
];

export default function WhyChooseSection() {
  return (
    <section className="hs-section">
      <div className="hs-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <span className="hs-label text-theme-primary">why Us</span>
              <h2 className="text-common-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
                Why choose Meditek?
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-10">
                Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam in hendrerit
                urna. Pellentesque sit amet sapiengilla
              </p>
              <div className="flex flex-wrap flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link href="/appointment" className="fill-btn">
                  <span className="fill-btn-inner">
                    <span className="fill-btn-normal">
                      appointment<i className="fa-regular fa-angle-right ml-2"></i>
                    </span>
                    <span className="fill-btn-hover">
                      appointment<i className="fa-regular fa-angle-right ml-2"></i>
                    </span>
                  </span>
                </Link>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-theme-secondary bg-theme-secondary/10">
                    <img src="/assets/imgs/svg/phone-call.svg" alt="" className="w-4" />
                  </div>
                  <a
                    href="tel:+380961381876"
                    className="text-lg font-bold text-common-heading hover:text-theme-primary transition-colors"
                  >
                    +380961381876
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Cards grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {items.map((w, i) => (
                <div
                  className={`relative p-8 lg:p-10 rounded-2xl border transition-all duration-300 overflow-hidden group ${
                    w.active
                      ? "bg-theme-secondary border-theme-secondary text-white shadow-xl"
                      : "bg-white border-gray-100 hover:border-theme-secondary hover:shadow-xl"
                  }`}
                  key={i}
                >
                  {/* Number overlay */}
                  <div
                    className={`absolute -right-4 -bottom-10 text-[120px] font-black leading-none opacity-5 transition-transform duration-500 group-hover:scale-110 ${
                      w.active ? "text-white" : "text-common-heading"
                    }`}
                  >
                    {w.n}
                  </div>

                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center mb-8 transition-colors duration-300 ${
                      w.active
                        ? "bg-white/20 shadow-[0_0_0_10px_rgba(255,255,255,0.1)]"
                        : "bg-theme-primary/10 shadow-[0_0_0_10px_rgba(7,108,236,0.05)] text-theme-primary group-hover:bg-theme-secondary group-hover:text-white group-hover:shadow-[0_0_0_10px_rgba(28,88,239,0.1)]"
                    }`}
                  >
                    <img
                      src={`/assets/imgs/why/${w.icon}`}
                      alt=""
                      className={`w-10 ${w.active ? "brightness-0 invert" : "group-hover:brightness-0 group-hover:invert transition-all"}`}
                    />
                  </div>

                  <h4
                    className={`text-2xl font-bold mb-4 ${
                      w.active ? "text-white" : "text-common-heading group-hover:text-theme-secondary transition-colors"
                    }`}
                  >
                    {w.title}
                  </h4>
                  <p
                    className={`relative pb-6 mb-6 border-b border-dashed ${
                      w.active ? "text-white/80 border-white/30" : "text-text-body border-gray-200"
                    } leading-relaxed`}
                  >
                    Medical services required on the spot e.g. for medical treatment, emergency doctor, etc.
                  </p>

                  <div className="flex items-center justify-between">
                    <span
                      className={`font-semibold ${
                        w.active ? "text-white" : "text-theme-primary group-hover:text-theme-secondary transition-colors"
                      }`}
                    >
                      Learn More
                    </span>
                    <a
                      href="#"
                      className={`w-12 h-12 rounded-full inline-flex items-center justify-center transition-all ${
                        w.active
                          ? "bg-white text-theme-secondary hover:bg-black hover:text-white"
                          : "bg-bg-1 text-common-heading hover:bg-theme-secondary hover:text-white"
                      }`}
                    >
                      <i className="fa-regular fa-arrow-right -rotate-45"></i>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
