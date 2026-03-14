"use client";

import Link from "next/link";
import { useBgImageLoader } from "@/app/hooks/useBgImageLoader";

export default function HeroSection() {
  const bgStatus = useBgImageLoader("/assets/imgs/hero/hero-1.png");
  const bgClass =
    bgStatus === "loaded" ? "hero-bg-loaded" : bgStatus === "error" ? "" : "hero-bg-loading";

  return (
    <section className="relative hero-min-h min-h-[700px] flex items-center overflow-hidden z-10 pt-[72px]">
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat z-[-1] ${bgClass}`}
        style={{ backgroundImage: "url('/assets/imgs/hero/hero-1.png')" }}
      />
      <div className="hs-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-9">
            <div className="mb-10">
              <h6 className="text-theme-secondary text-lg md:text-xl font-bold mb-4 uppercase tracking-[2px]">
                Welcome to Diagno
              </h6>
              <h1 className="text-common-heading text-5xl md:text-7xl lg:text-[90px] font-bold leading-[1.1] mb-0">
                Unveiling the <span className="text-theme-secondary">Depths</span> of the{" "}
                <span className="text-theme-secondary">Human</span> Mind
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-8">
              <Link href="/service" className="fill-btn">
                <span className="fill-btn-inner">
                  <span className="fill-btn-normal">
                    Explore Now<i className="fa-regular fa-angle-right ml-2"></i>
                  </span>
                  <span className="fill-btn-hover">
                    Explore Now<i className="fa-regular fa-angle-right ml-2"></i>
                  </span>
                </span>
              </Link>
              <div className="hidden sm:flex items-center gap-4">
                <a
                  className="popup-video flex items-center justify-center w-[60px] h-[60px] rounded-full border-2 border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition-colors"
                  href="https://www.youtube.com/watch?v=MJMMZvBK6nU"
                >
                  <i className="fa-sharp fa-solid fa-play"></i>
                </a>
                <h6 className="text-common-heading text-lg font-bold m-0 uppercase">
                  Watch Our
                  <br />
                  Live Surgery
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
