import type { FeatureItem } from "./types";

const features: FeatureItem[] = [
  { icon: "01.svg", title: "More experience", desc: "Medical services required on the spot e.g. for medical" },
  { icon: "02.svg", title: "Daily Innovation", desc: "Medical services required on the spot e.g. for medical" },
  { icon: "03.svg", title: "You come first", desc: "Medical services required on the spot e.g. for medical" },
];

export default function FeaturesSection() {
  return (
    <section className="bg-bg-1 py-20">
      <div className="hs-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              className="bg-white p-10 lg:p-[50px] rounded-xl flex items-start gap-6 hover:shadow-xl transition-shadow duration-300"
              key={i}
            >
              <div className="w-[70px] h-[70px] rounded-full bg-theme-primary/10 flex items-center justify-center flex-shrink-0">
                <img src={`/assets/imgs/features/${f.icon}`} alt="" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3 hover:text-theme-primary transition-colors cursor-pointer">
                  {f.title}
                </h4>
                <p className="text-text-body mb-0 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
