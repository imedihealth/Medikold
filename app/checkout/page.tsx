import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export const metadata: Metadata = {
    title: "Checkout",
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
        canonical: "/checkout",
    },
};

export default function CheckoutPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Checkout"
                    items={[{ label: "Home", href: "/" }, { label: "Checkout" }]}
                />

                {/* Checkout area start */}
                <section className="checkout-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            {/* Billing Details */}
                            <div className="col-xxl-7 col-xl-7 col-lg-7">
                                <div className="checkout-billing">
                                    <h4 className="mb-30">Billing Details</h4>
                                    <form action="#">
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label>First Name *</label>
                                                <input type="text" className="form-control" placeholder="John" />
                                            </div>
                                            <div className="col-md-6">
                                                <label>Last Name *</label>
                                                <input type="text" className="form-control" placeholder="Doe" />
                                            </div>
                                            <div className="col-12">
                                                <label>Company Name (Optional)</label>
                                                <input type="text" className="form-control" placeholder="Your Company" />
                                            </div>
                                            <div className="col-12">
                                                <label>Country / Region *</label>
                                                <select className="form-select">
                                                    <option>United States</option>
                                                    <option>United Kingdom</option>
                                                    <option>Canada</option>
                                                    <option>Australia</option>
                                                </select>
                                            </div>
                                            <div className="col-12">
                                                <label>Street Address *</label>
                                                <input type="text" className="form-control mb-10" placeholder="House number and street name" />
                                                <input type="text" className="form-control" placeholder="Apartment, suite, unit, etc. (optional)" />
                                            </div>
                                            <div className="col-md-6">
                                                <label>Town / City *</label>
                                                <input type="text" className="form-control" placeholder="City" />
                                            </div>
                                            <div className="col-md-6">
                                                <label>ZIP Code *</label>
                                                <input type="text" className="form-control" placeholder="ZIP" />
                                            </div>
                                            <div className="col-md-6">
                                                <label>Phone *</label>
                                                <input type="tel" className="form-control" placeholder="+1 (555) 000-0000" />
                                            </div>
                                            <div className="col-md-6">
                                                <label>Email *</label>
                                                <input type="email" className="form-control" placeholder="you@example.com" />
                                            </div>
                                            <div className="col-12">
                                                <label>Order Notes (Optional)</label>
                                                <textarea className="form-control" rows={4} placeholder="Notes about your order, e.g. special delivery instructions."></textarea>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="col-xxl-5 col-xl-5 col-lg-5">
                                <div className="checkout-order-summary">
                                    <h4 className="mb-25">Your Order</h4>
                                    <table className="table order-summary-table mb-25">
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th className="text-end">Subtotal</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Digital Stethoscope Pro × 1</td>
                                                <td className="text-end">$129.99</td>
                                            </tr>
                                            <tr>
                                                <td>Blood Pressure Monitor × 2</td>
                                                <td className="text-end">$179.98</td>
                                            </tr>
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <td><strong>Subtotal</strong></td>
                                                <td className="text-end"><strong>$309.97</strong></td>
                                            </tr>
                                            <tr>
                                                <td><strong>Shipping</strong></td>
                                                <td className="text-end">$9.99</td>
                                            </tr>
                                            <tr className="total-row">
                                                <td><strong>Total</strong></td>
                                                <td className="text-end"><strong>$319.96</strong></td>
                                            </tr>
                                        </tfoot>
                                    </table>

                                    <div className="payment-methods mb-25">
                                        <h5 className="mb-15">Payment Method</h5>
                                        <div className="form-check mb-10">
                                            <input className="form-check-input" type="radio" name="payment" id="directBank" defaultChecked />
                                            <label className="form-check-label" htmlFor="directBank">Direct Bank Transfer</label>
                                        </div>
                                        <div className="form-check mb-10">
                                            <input className="form-check-input" type="radio" name="payment" id="cheque" />
                                            <label className="form-check-label" htmlFor="cheque">Cheque Payment</label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="radio" name="payment" id="paypal" />
                                            <label className="form-check-label" htmlFor="paypal">PayPal</label>
                                        </div>
                                    </div>

                                    <button className="fill-btn w-100" type="submit">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Place Order<i className="fa-regular fa-angle-right"></i></span>
                                            <span className="fill-btn-hover">Place Order<i className="fa-regular fa-angle-right"></i></span>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Checkout area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
