import Link from "next/link";
import type { SkillItem } from "./types";

const skills: SkillItem[] = [
  { label: "Patient Satisfaction Rate", pct: "96%" },
  { label: "On-Time Medicine Delivery", pct: "98%" },
];

export default function SkillSection() {
  return (
    <section className="hs-section overflow-hidden">
      <div className="hs-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <div className="relative z-10">
            <div className="relative rounded-t-full rounded-b-2xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[700px] border-[15px] border-white shadow-xl">
              <img src="/assets/imgs/skill/skill-01.png" alt="Home healthcare professional assisting a patient" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-10 -left-10 md:bottom-20 md:-left-16 w-40 h-40 md:w-48 md:h-48 rounded-full bg-theme-primary flex items-center justify-center p-4 border-[10px] border-white shadow-xl animate-[pulse_4s_infinite]">
              <h6 className="text-white text-center text-lg md:text-xl font-bold leading-tight m-0">
                <span className="text-3xl md:text-4xl block mb-1">500+</span> Families <br /> Served
              </h6>
            </div>
          </div>

          {/* Content column */}
          <div className="relative z-10">
            <div className="mb-10">
              <span className="hs-label text-theme-primary">Our Track Record</span>
              <h2 className="text-common-heading text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-6">
                Quality you can measure
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-0">
                Every service we deliver is tracked, reviewed, and held to the highest standard — because the families of Jodhpur deserve nothing less than consistent, reliable care.
              </p>
            </div>

            <div className="space-y-8 mb-12">
              {skills.map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-3">
                    <h5 className="text-lg font-bold text-common-heading m-0">{s.label}</h5>
                    <span className="text-theme-primary font-bold">{s.pct}</span>
                  </div>
                  <div className="w-full bg-bg-1 h-3 rounded-full overflow-hidden">
                    <div className="bg-theme-primary h-full rounded-full relative" style={{ width: s.pct }}>
                      <div className="absolute top-0 right-0 w-3 h-3 bg-white rounded-full border-2 border-theme-primary" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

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
          </div>
        </div>
      </div>
    </section>
  );
}
