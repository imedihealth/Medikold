import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export const metadata: Metadata = {
    title: "Medical Products",
    description:
        "Browse Medikold medical products and home healthcare supplies including monitoring devices and essential kits.",
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: "/product",
    },
    openGraph: {
        title: "Medical Products",
        description:
            "Browse Medikold medical products and home healthcare supplies including monitoring devices and essential kits.",
        url: "/product",
        type: "website",
    },
};

const products = [
    { slug: "digital-stethoscope-pro", name: "Digital Stethoscope Pro", price: "$129.99", oldPrice: "$159.99", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop" },
    { slug: "blood-pressure-monitor", name: "Blood Pressure Monitor", price: "$89.99", oldPrice: "$109.99", img: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?q=80&w=1200&auto=format&fit=crop" },
    { slug: "pulse-oximeter", name: "Pulse Oximeter", price: "$39.99", oldPrice: "$49.99", img: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=1200&auto=format&fit=crop" },
    { slug: "medical-thermometer", name: "Medical Thermometer", price: "$24.99", oldPrice: "$34.99", img: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=1200&auto=format&fit=crop" },
    { slug: "glucometer-kit", name: "Glucometer Kit", price: "$49.99", oldPrice: "$64.99", img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop" },
    { slug: "first-aid-kit", name: "First Aid Kit", price: "$34.99", oldPrice: "$44.99", img: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=1200&auto=format&fit=crop" },
];

export default function ProductPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Our Products"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Product" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Product area start */}
                <section className="product-area section-space">
                    <div className="container">
                        <div className="row section-title-spacing justify-content-center">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="section-title-wrapper-2 text-center">
                                    <span className="section-subtitle-2 mb-15">Our Products</span>
                                    <h2 className="section-title">Medical Products & Supplies</h2>
                                </div>
                            </div>
                        </div>

                        {/* Filter */}
                        <div className="product-filter-btn d-flex justify-content-center gap-3 mb-40">
                            {["All", "Diagnostic", "Monitoring", "First Aid", "Pharmacy"].map((f, i) => (
                                <button className={`filter-btn${i === 0 ? " active" : ""}`} key={i}>{f}</button>
                            ))}
                        </div>

                        <div className="row gy-5">
                            {products.map((p, i) => (
                                <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6" key={i}>
                                    <div className="product-item">
                                        <div className="product-thumb w-img p-relative">
                                            <a href={`/product/${p.slug}`}>
                                                <img src={p.img} alt={p.name} />
                                            </a>
                                            <div className="product-action">
                                                <a href="/wishlist" title="Add to Wishlist"><i className="fa-regular fa-heart"></i></a>
                                                <a href={`/product/${p.slug}`} title="Quick View"><i className="fa-regular fa-eye"></i></a>
                                                <a href="/cart" title="Add to Cart"><i className="fa-regular fa-cart-shopping"></i></a>
                                            </div>
                                        </div>
                                        <div className="product-content text-center">
                                            <h4><a href={`/product/${p.slug}`}>{p.name}</a></h4>
                                            <div className="product-price">
                                                <span className="price">{p.price}</span>
                                                <span className="old-price">{p.oldPrice}</span>
                                            </div>
                                            <div className="product-rating">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <i key={s} className={`fa-${s <= 4 ? "solid" : "regular"} fa-star`}></i>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="basic-pagination mt-50 text-center">
                            <nav>
                                <ul>
                                    <li><a href="#"><i className="fa-regular fa-angle-left"></i></a></li>
                                    <li className="active"><a href="#">1</a></li>
                                    <li><a href="#">2</a></li>
                                    <li><a href="#"><i className="fa-regular fa-angle-right"></i></a></li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </section>
                {/* Product area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
