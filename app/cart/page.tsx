import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export const metadata: Metadata = {
    title: "Cart",
    robots: {
        index: false,
        follow: false,
        googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
        },
    },
    alternates: {
        canonical: "/cart",
    },
};

const cartItems = [
    { slug: "digital-stethoscope-pro", name: "Digital Stethoscope Pro", price: 129.99, qty: 1, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop" },
    { slug: "blood-pressure-monitor", name: "Blood Pressure Monitor", price: 89.99, qty: 2, img: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?q=80&w=800&auto=format&fit=crop" },
];

export default function CartPage() {
    const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = 9.99;
    const total = subtotal + shipping;

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Cart"
                    items={[{ label: "Home", href: "/" }, { label: "Cart" }]}
                />

                {/* Cart area start */}
                <section className="cart-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="table-responsive">
                                    <table className="table cart-table">
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Name</th>
                                                <th>Price</th>
                                                <th>Quantity</th>
                                                <th>Subtotal</th>
                                                <th>Remove</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {cartItems.map((item, i) => (
                                                <tr key={i}>
                                                    <td>
                                                        <div className="cart-thumb">
                                                            <img src={item.img} alt={item.name} />
                                                        </div>
                                                    </td>
                                                    <td><a href={`/product/${item.slug}`}>{item.name}</a></td>
                                                    <td>${item.price.toFixed(2)}</td>
                                                    <td>
                                                        <div className="quantity-wrapper d-flex align-items-center">
                                                            <button className="qty-btn qty-minus">-</button>
                                                            <input type="number" className="qty-input" defaultValue={item.qty} min={1} />
                                                            <button className="qty-btn qty-plus">+</button>
                                                        </div>
                                                    </td>
                                                    <td>${(item.price * item.qty).toFixed(2)}</td>
                                                    <td>
                                                        <button className="remove-btn"><i className="fa-regular fa-times"></i></button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="cart-actions d-flex justify-content-between align-items-center mt-20">
                                    <div className="coupon-form d-flex gap-2">
                                        <input type="text" className="form-control" placeholder="Coupon code" />
                                        <button className="fill-btn">Apply Coupon</button>
                                    </div>
                                    <button className="fill-btn">Update Cart</button>
                                </div>
                            </div>
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <div className="cart-summary">
                                    <h4 className="mb-25">Cart Totals</h4>
                                    <ul>
                                        <li className="d-flex justify-content-between mb-15">
                                            <span>Subtotal</span>
                                            <span>${subtotal.toFixed(2)}</span>
                                        </li>
                                        <li className="d-flex justify-content-between mb-15">
                                            <span>Shipping</span>
                                            <span>${shipping.toFixed(2)}</span>
                                        </li>
                                        <li className="d-flex justify-content-between total-row">
                                            <strong>Total</strong>
                                            <strong>${total.toFixed(2)}</strong>
                                        </li>
                                    </ul>
                                    <Link href="/checkout" className="fill-btn w-100 text-center mt-25">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Proceed to Checkout<i className="fa-regular fa-angle-right"></i></span>
                                            <span className="fill-btn-hover">Proceed to Checkout<i className="fa-regular fa-angle-right"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Cart area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
