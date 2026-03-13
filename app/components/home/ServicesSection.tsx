import Link from "next/link";
import type { ServiceItem } from "./types";

const services: ServiceItem[] = [
  { img: "service-01.jpg", icon: "service-icon-1.svg", title: "immediate care" },
  { img: "service-02.jpg", icon: "service-icon-2.svg", title: "diagnostic center" },
  { img: "service-03.jpg", icon: "service-icon-3.svg", title: "pediatric services" },
];

export default function ServicesSection() {
  return (
    <section className="bg-[#191919] hs-section">
      <div className="hs-container">
        <div className="text-center mb-16">
          <span className="hs-label text-theme-secondary">Our Service</span>
          <h2 className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight">
            Best Medical Services
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              key={i}
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <Link href="/service-details">
                  <img
                    src={`/assets/imgs/service/${s.img}`}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </Link>
                <div className="absolute inset-0 bg-theme-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-10 right-8 w-20 h-20 bg-theme-secondary text-white rounded-xl rotate-45 flex items-center justify-center group-hover:bg-theme-primary transition-colors duration-300 shadow-lg">
                  <div className="-rotate-45">
                    <img src={`/assets/imgs/service/${s.icon}`} alt="" className="w-10 invert" />
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-4 capitalize pr-16">
                  <Link href="/service-details" className="hover:text-theme-primary transition-colors">
                    {s.title}
                  </Link>
                </h4>
                <p className="text-text-body mb-6 pb-6 border-b border-gray-200">
                  Medical services required on the spot e.g. for medical
                </p>
                <Link
                  href="/service-details"
                  className="inline-flex items-center text-theme-primary font-bold hover:text-theme-secondary transition-colors"
                >
                  Read More <i className="fa-regular fa-angle-right ml-2"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link href="/service" className="fill-btn">
            <span className="fill-btn-inner">
              <span className="fill-btn-normal">
                View More<i className="fa-regular fa-angle-right ml-2"></i>
              </span>
              <span className="fill-btn-hover">
                View More<i className="fa-regular fa-angle-right ml-2"></i>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
