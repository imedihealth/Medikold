import Link from "next/link";

export default function AppointmentCTASection() {
  return (
    <section className="bg-bg-1 relative overflow-hidden">
      {/* Left-half image — positioned at section level to avoid z-index stacking issues */}
      <div className="absolute inset-y-0 left-0 right-1/2 hidden lg:block">
        <img
          src="/assets/imgs/about/about.jpg"
          alt="Healthcare consultation at home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <a
            className="popup-video flex items-center justify-center w-24 h-24 bg-white/20 text-white rounded-full backdrop-blur-sm border border-white/30 hover:bg-theme-secondary hover:border-theme-secondary transition-all duration-300"
            href="https://www.youtube.com/watch?v=Fft5igeEIEM"
          >
            <i className="fa-solid fa-play text-2xl"></i>
            <div className="absolute -inset-4 border border-white/50 rounded-full animate-[spin_10s_linear_infinite]" />
          </a>
        </div>
      </div>

      <div className="hs-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Spacer for image column */}
          <div className="hidden lg:block" />

          {/* Content column */}
          <div className="py-28 lg:py-[150px] lg:pl-16 relative">
            <div
              className="absolute inset-0 bg-cover bg-left shadow-2xl z-[-1]"
              style={{ backgroundImage: "url('/assets/imgs/bg/about-bg.png')" }}
            />
            <div className="relative z-10 sm:p-8">
              <span className="hs-label text-white">Know More</span>
              <h2 className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-6">
                Ready to bring healthcare home?
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-10">
                Whether you need a nurse, a prescription delivery, or medical equipment — Medikold is ready. Book now and we'll be with you the same day.
              </p>
              <div className="flex flex-wrap items-center gap-10">
                <Link
                  href="/about"
                  className="fill-btn bg-white !text-theme-secondary hover:!bg-black hover:!text-white"
                >
                  <span className="fill-btn-inner">
                    <span className="fill-btn-normal">
                      Know More<i className="fa-regular fa-angle-right ml-2"></i>
                    </span>
                    <span className="fill-btn-hover">
                      Know More<i className="fa-regular fa-angle-right ml-2 text-white"></i>
                    </span>
                  </span>
                </Link>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center">
                    <img src="/assets/imgs/icons/call-white.png" alt="Call icon" className="w-5" />
                  </div>
                  <a
                    href="tel:+919116146665"
                    className="text-xl font-bold text-white hover:text-black transition-colors"
                  >
                    +91 91161 46665
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
