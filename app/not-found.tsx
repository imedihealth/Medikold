import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "./components/PageShell";

export const metadata: Metadata = {
    title: "Page Not Found",
    description: "The requested page could not be found on Medikold.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function NotFound() {
    const primaryLinks = [
        { label: "Go to Home", href: "/" },
        { label: "Browse Services", href: "/service" },
        { label: "Book Appointment", href: "/appointment" },
        { label: "Contact Support", href: "/contact" },
    ];

    const quickLinks = [
        { label: "Home Care", href: "/homecare" },
        { label: "Doctor at Home", href: "/jodhpur/doctor-at-home" },
        { label: "Pharmacy", href: "/pharmacy" },
        { label: "Equipment Showcase", href: "/equipment" },
        { label: "Medical Equipment", href: "/medical-equipment" },
        { label: "Blog", href: "/blog" },
        { label: "About Medikold", href: "/about" },
    ];

    return (
        <PageShell>
            <main>
                <section className="error-area section-space relative overflow-hidden">
                    <div
                        className="absolute inset-0 z-0 bg-cover bg-center opacity-10"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1920&auto=format&fit=crop')",
                        }}
                    ></div>
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-xxl-10 col-xl-10 col-lg-11">
                                <div className="error-wrapper text-center relative z-10">
                                    <div className="error-content">
                                        <span className="section-subtitle-2 mb-20 inline-block">Error 404</span>
                                        <h1 className="mb-20">We could not find that page</h1>
                                        <p className="mb-40 max-w-[760px] mx-auto">
                                            The link might be outdated or the page may have moved. Use the quick redirects below
                                            to continue browsing Medikold services without interruption.
                                        </p>

                                        <div className="d-flex flex-wrap justify-content-center gap-3 mb-50">
                                            {primaryLinks.map((item) => (
                                                <Link key={item.href} href={item.href} className="fill-btn">
                                                    <span className="fill-btn-inner">
                                                        <span className="fill-btn-normal">
                                                            {item.label}<i className="fa-regular fa-angle-right ml-2"></i>
                                                        </span>
                                                        <span className="fill-btn-hover">
                                                            {item.label}<i className="fa-regular fa-angle-right ml-2"></i>
                                                        </span>
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>

                                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#f0f0f0]">
                                            <h2 className="text-2xl font-bold mb-20">Popular Redirect Links</h2>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
                                                {quickLinks.map((item) => (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        className="inline-flex items-center justify-between px-4 py-3 rounded-lg border border-[#ececec] hover:border-theme-primary hover:text-theme-primary transition-colors"
                                                    >
                                                        <span>{item.label}</span>
                                                        <i className="fa-regular fa-arrow-right"></i>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </PageShell>
    );
}
