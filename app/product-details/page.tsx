import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export default function ProductDetailsPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Product Details"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Product", href: "/product" },
                        { label: "Product Details" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Product details area start */}
                <section className="product-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-5 col-xl-5 col-lg-5">
                                <div className="product-details-thumb">
                                    <div className="product-details-main-thumb w-img mb-20">
                                        <img src="/assets/imgs/blog/blog-01.jpg" alt="Product" />
                                    </div>
                                    <div className="product-thumb-gallery d-flex gap-2">
                                        {["blog-01.jpg", "blog-02.jpg", "blog-03.jpg"].map((img, i) => (
                                            <div className="product-thumb-item" key={i}>
                                                <img src={`/assets/imgs/blog/${img}`} alt="" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="col-xxl-7 col-xl-7 col-lg-7">
                                <div className="product-details-content">
                                    <span className="product-cat mb-10">Diagnostic Equipment</span>
                                    <h2 className="product-title mb-15">Digital Stethoscope Pro</h2>
                                    <div className="product-rating mb-15">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <i key={s} className={`fa-${s <= 4 ? "solid" : "regular"} fa-star`}></i>
                                        ))}
                                        <span className="ml-10">(28 Reviews)</span>
                                    </div>
                                    <div className="product-price mb-20">
                                        <span className="price">$129.99</span>
                                        <span className="old-price">$159.99</span>
                                    </div>
                                    <p className="mb-25">Engineered for comfort and precise performance, this medical device ensures high-fidelity readings while maintaining exceptional durability for daily clinical use. Ideal for medical professionals requiring precision audio quality.</p>

                                    <div className="product-quantity d-flex align-items-center gap-3 mb-25">
                                        <div className="quantity-wrapper d-flex align-items-center">
                                            <button className="qty-btn qty-minus">-</button>
                                            <input type="number" className="qty-input" defaultValue={1} min={1} />
                                            <button className="qty-btn qty-plus">+</button>
                                        </div>
                                        <a href="/cart" className="fill-btn">
                                            <span className="fill-btn-inner">
                                                <span className="fill-btn-normal">Add to Cart<i className="fa-regular fa-cart-shopping ml-5"></i></span>
                                                <span className="fill-btn-hover">Add to Cart<i className="fa-regular fa-cart-shopping ml-5"></i></span>
                                            </span>
                                        </a>
                                        <a href="/wishlist" className="wishlist-btn" title="Add to Wishlist">
                                            <i className="fa-regular fa-heart"></i>
                                        </a>
                                    </div>

                                    <div className="product-meta">
                                        <p><strong>SKU:</strong> DS-PRO-2024</p>
                                        <p><strong>Category:</strong> Diagnostic Equipment</p>
                                        <p><strong>Tags:</strong> Stethoscope, Medical, Professional</p>
                                    </div>

                                    <div className="product-share mt-20">
                                        <span>Share: </span>
                                        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                                        <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                        <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="product-details-tabs mt-60">
                            <ul className="nav nav-tabs" role="tablist">
                                <li className="nav-item">
                                    <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#description">Description</button>
                                </li>
                                <li className="nav-item">
                                    <button className="nav-link" data-bs-toggle="tab" data-bs-target="#reviews">Reviews (28)</button>
                                </li>
                            </ul>
                            <div className="tab-content pt-30">
                                <div id="description" className="tab-pane fade show active">
                                    <p>The Digital Stethoscope Pro offers exceptional acoustic performance with advanced noise cancellation technology. Perfect for cardiologists, general practitioners, and emergency medicine physicians.</p>
                                    <ul className="mt-20">
                                        <li>40x amplification for crystal-clear sounds</li>
                                        <li>Bluetooth connectivity for digital recording</li>
                                        <li>Ambient noise reduction by 85%</li>
                                        <li>8-hour battery life</li>
                                        <li>Compatible with iOS and Android devices</li>
                                    </ul>
                                </div>
                                <div id="reviews" className="tab-pane fade">
                                    <p>28 customer reviews — Average rating: 4/5 stars</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Product details area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
