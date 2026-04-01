import Link from "next/link";
import type { BlogPost } from "./types";

const posts: BlogPost[] = [
  {
    slug: "home-nursing-visit-guide",
    img: "blog/grid/blog-1.jpg",
    cat: "Home Care",
    title: "What to Expect from a Home Nursing Visit: A Complete Guide for Families",
  },
  {
    slug: "safe-prescription-delivery-jodhpur",
    img: "blog/grid/blog-6.jpg",
    cat: "Pharmacy",
    title: "How to Order Prescription Medicines Safely for Delivery in Jodhpur",
  },
  {
    slug: "managing-diabetes-at-home",
    img: "blog/grid/blog-5.jpg",
    cat: "Health",
    title: "Managing Diabetes at Home: Equipment, Medication, and Daily Care Tips",
  },
];

export default function BlogSection() {
  return (
    <section className="bg-[#191919] hs-section">
      <div className="hs-container">
        <div className="text-center mb-16">
          <span className="hs-label text-theme-secondary">Our Blog</span>
          <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight">Latest Blog</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {posts.map((b, i) => (
            <div className="bg-white rounded-2xl overflow-hidden group hover:shadow-2xl transition-shadow" key={i}>
              <div className="relative overflow-hidden aspect-[4/3] lg:aspect-[16/10]">
                <Link href={`/blog/${b.slug}`}>
                  <img
                    src={`/assets/imgs/${b.img}`}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </Link>
                <div className="absolute top-6 left-6">
                  <span className="inline-block px-4 py-1.5 bg-theme-primary text-white text-sm font-bold uppercase tracking-[1px] rounded-md">
                    {b.cat}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-6 mb-4 pb-4 border-b border-gray-100 text-sm text-text-body font-medium">
                  <span className="flex items-center gap-2 text-theme-primary">
                    <i className="fa-regular fa-user"></i> By Admin
                  </span>
                  <span className="flex items-center gap-2">
                    <i className="fa-regular fa-calendar"></i> 07 Jan, 2024
                  </span>
                </div>
                <h4 className="text-xl font-bold mb-6 line-clamp-2">
                  <Link href={`/blog/${b.slug}`} className="hover:text-theme-primary transition-colors">
                    {b.title}
                  </Link>
                </h4>
                <Link
                  href={`/blog/${b.slug}`}
                  className="inline-flex items-center gap-2 text-common-heading font-bold hover:text-theme-primary transition-colors uppercase tracking-[1px] text-sm group/link"
                >
                  Read More
                  <span className="w-8 h-8 rounded-full bg-bg-1 flex items-center justify-center text-theme-primary group-hover/link:bg-theme-primary group-hover/link:text-white transition-colors">
                    <i className="fa-regular fa-arrow-right -rotate-45"></i>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/blog" className="fill-btn">
            <span className="fill-btn-inner">
              <span className="fill-btn-normal">
                More Blog<i className="fa-regular fa-angle-right ml-2"></i>
              </span>
              <span className="fill-btn-hover">
                More Blog<i className="fa-regular fa-angle-right ml-2"></i>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
