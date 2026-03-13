import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

const wishlistItems = [
    { name: "Digital Stethoscope Pro", price: "$129.99", img: "blog-01.jpg" },
    { name: "Blood Pressure Monitor", price: "$89.99", img: "blog-02.jpg" },
    { name: "Pulse Oximeter", price: "$39.99", img: "blog-03.jpg" },
];

export default function WishlistPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Wishlist"
                    items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
                />

                {/* Wishlist area start */}
                <section className="wishlist-area section-space">
                    <div className="container">
                        <div className="table-responsive">
                            <table className="table wishlist-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Action</th>
                                        <th>Remove</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {wishlistItems.map((item, i) => (
                                        <tr key={i}>
                                            <td>
                                                <div className="wishlist-thumb">
                                                    <img src={`/assets/imgs/blog/${item.img}`} alt={item.name} />
                                                </div>
                                            </td>
                                            <td><a href="/product-details">{item.name}</a></td>
                                            <td>{item.price}</td>
                                            <td><span className="in-stock">In Stock</span></td>
                                            <td>
                                                <Link href="/cart" className="fill-btn sm">
                                                    <span className="fill-btn-inner">
                                                        <span className="fill-btn-normal">Add to Cart</span>
                                                        <span className="fill-btn-hover">Add to Cart</span>
                                                    </span>
                                                </Link>
                                            </td>
                                            <td>
                                                <button className="remove-btn"><i className="fa-regular fa-times"></i></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="wishlist-actions d-flex gap-3 mt-30">
                            <Link href="/product" className="fill-btn">
                                <span className="fill-btn-inner">
                                    <span className="fill-btn-normal">Continue Shopping</span>
                                    <span className="fill-btn-hover">Continue Shopping</span>
                                </span>
                            </Link>
                            <Link href="/cart" className="fill-btn secondary">
                                <span className="fill-btn-inner">
                                    <span className="fill-btn-normal">View Cart</span>
                                    <span className="fill-btn-hover">View Cart</span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </section>
                {/* Wishlist area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
