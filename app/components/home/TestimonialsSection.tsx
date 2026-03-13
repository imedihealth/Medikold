import type { TestimonialItem } from "./types";

const testimonials: TestimonialItem[] = [
  { img: "/assets/imgs/user/user-01.png", name: "Alexsia Jorgina", role: "Director" },
  { img: "/assets/imgs/user/user-02.png", name: "Robert Wilson", role: "Patient" },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#191919] hs-section">
      <div className="hs-container">
        <div className="text-center mb-16">
          <span className="hs-label text-theme-secondary">Patients Says</span>
          <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight">What Patients Says</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div className="bg-[#242424] p-10 lg:p-12 rounded-2xl relative" key={i}>
              <div className="absolute top-10 right-10 opacity-10 w-16">
                <img src="/assets/imgs/icons/quote.png" alt="" className="w-full" />
              </div>
              <div className="flex gap-2 text-yellow-400 mb-6 text-sm">
                {Array.from({ length: 5 }).map((_, j) => (
                  <i className="fa-solid fa-star" key={j}></i>
                ))}
              </div>
              <p className="text-xl text-white/90 italic leading-relaxed mb-8">
                &ldquo;Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in
                hendrerit urna. Pellentesque sit amet sap fringilla, mattis ligula consectetur, ultrices
                mauris. Maecenas.&rdquo;
              </p>
              <div className="flex items-center gap-5">
                <img src={t.img} alt="" className="w-16 h-16 rounded-full border-2 border-theme-secondary" />
                <div>
                  <h4 className="text-white text-xl font-bold mb-1">{t.name}</h4>
                  <span className="text-theme-secondary font-medium">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
