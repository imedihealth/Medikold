import Link from "next/link";
import type { AboutInfoItem } from "./types";

const infoItems: AboutInfoItem[] = [
  { icon: "info-01.svg", title: "More experience", desc: "Medical services required on the spot e.g. for medical" },
  { icon: "info-02.svg", title: "Innovation Impact", desc: "Medical services required on the spot e.g. for medical" },
];

export default function AboutSection() {
  return (
    <section className="relative hs-section overflow-hidden">
      <div className="hs-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <div className="relative z-10">
            <div className="relative w-full rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[700px]">
              <img
                src="/assets/imgs/about/about-thumb-1.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[55%] rounded-2xl overflow-hidden border-8 border-white shadow-2xl hidden md:block">
              <img src="/assets/imgs/about/about-thumb-2.jpg" alt="" className="w-full object-cover" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <a
                  className="popup-video flex items-center justify-center w-20 h-20 bg-theme-primary text-white rounded-full hover:bg-theme-secondary transition-colors"
                  href="https://www.youtube.com/watch?v=gRoleVEwR8c"
                >
                  <i className="fa-solid fa-play text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div className="relative z-10">
            <div className="mb-8">
              <span className="hs-label text-theme-primary">About Us</span>
              <h2 className="text-common-heading text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-6">
                Best Healthcare
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-10">
                Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam in hendr
                Pellentesque sit amet sapiengilla, mattis ligula consectetur, ultrices mauris. Maecenas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {infoItems.map((item, i) => (
                <div className="flex gap-5" key={i}>
                  <div className="w-[60px] h-[60px] rounded-full bg-theme-primary/10 flex items-center justify-center flex-shrink-0 text-theme-primary">
                    <img src={`/assets/imgs/about/${item.icon}`} alt="" className="w-8 object-contain" />
                  </div>
                  <div>
                    <h4 className="text-[22px] font-bold mb-3">{item.title}</h4>
                    <p className="text-text-body leading-relaxed mb-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-10">
              <Link href="/about" className="fill-btn">
                <span className="fill-btn-inner">
                  <span className="fill-btn-normal">
                    Know More<i className="fa-regular fa-angle-right ml-2"></i>
                  </span>
                  <span className="fill-btn-hover">
                    Know More<i className="fa-regular fa-angle-right ml-2"></i>
                  </span>
                </span>
              </Link>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center">
                  <img src="/assets/imgs/svg/phone-call.svg" alt="" className="w-5" />
                </div>
                <a
                  href="tel:+380961381876"
                  className="text-xl font-bold text-common-heading hover:text-theme-primary transition-colors"
                >
                  +380961381876
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
