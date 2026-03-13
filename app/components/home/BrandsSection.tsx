export default function BrandsSection() {
  return (
    <div className="py-20 bg-bg-1 border-y border-gray-200">
      <div className="hs-container">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
          {[1, 2, 3, 4, 5].map((n) => (
            <div className="w-1/3 md:w-auto flex justify-center hover:opacity-100 transition-opacity" key={n}>
              <img src={`/assets/imgs/brand/brand-0${n}.png`} alt="" className="max-w-[120px] md:max-w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
