import Link from "next/link";
import type { TeamMember } from "./types";

const members: TeamMember[] = [
  { img: "team-01.jpg", name: "Keith Griffin" },
  { img: "team-02.jpg", name: "Marie Martinez" },
];

export default function TeamSection() {
  return (
    <section className="hs-section">
      <div className="hs-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {/* Intro column */}
          <div className="pr-10 lg:pr-20 mb-10 md:mb-0">
            <span className="hs-label text-theme-primary">Our team</span>
            <h2 className="text-common-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-text-body leading-relaxed mb-10">
              Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam
            </p>
            <Link href="/contact" className="fill-btn secondary">
              <span className="fill-btn-inner">
                <span className="fill-btn-normal">
                  contact us<i className="fa-regular fa-angle-right ml-2"></i>
                </span>
                <span className="fill-btn-hover">
                  contact us<i className="fa-regular fa-angle-right ml-2"></i>
                </span>
              </span>
            </Link>
          </div>

          {/* Member cards */}
          {members.map((m, i) => (
            <div className="group relative" key={i}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <Link href="/doctor-details">
                  <img
                    src={`/assets/imgs/team/${m.img}`}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </Link>
                <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/80 to-transparent" />

                {/* Social links — reveal on hover */}
                <div className="absolute bottom-32 left-0 w-full flex justify-center gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-theme-primary flex items-center justify-center hover:bg-theme-primary hover:text-white transition-colors"
                  >
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-theme-primary flex items-center justify-center hover:bg-theme-primary hover:text-white transition-colors"
                  >
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-theme-primary flex items-center justify-center hover:bg-theme-primary hover:text-white transition-colors"
                  >
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8 text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    <Link href="/doctor-details" className="hover:text-theme-secondary transition-colors">
                      {m.name}
                    </Link>
                  </h3>
                  <p className="text-white/80 m-0">Cardiologist</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
