import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";

type ProductSlugPageProps = {
    params: {
        slug: string;
    };
};

const PRODUCT_ENTRIES = [
    { slug: "digital-stethoscope-pro", name: "Digital Stethoscope Pro" },
    { slug: "blood-pressure-monitor", name: "Blood Pressure Monitor" },
    { slug: "pulse-oximeter", name: "Pulse Oximeter" },
    { slug: "medical-thermometer", name: "Medical Thermometer" },
    { slug: "glucometer-kit", name: "Glucometer Kit" },
    { slug: "first-aid-kit", name: "First Aid Kit" },
];

const PRODUCT_BY_SLUG = new Map(
    PRODUCT_ENTRIES.map((entry) => [entry.slug, entry])
);

export const dynamicParams = false;

export function generateStaticParams() {
    return PRODUCT_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

function formatSlug(slug: string) {
    return decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export function generateMetadata({ params }: ProductSlugPageProps): Metadata {
    const matchedProduct = PRODUCT_BY_SLUG.get(params.slug);
    const productName = matchedProduct?.name ?? formatSlug(params.slug);
    const description = `${productName} is available through Medikold for dependable home healthcare and diagnostics support.`;

    return {
        title: productName,
        description,
        robots: {
            index: false,
            follow: true,
        },
        alternates: {
            canonical: `/product/${params.slug}`,
        },
        openGraph: {
            title: productName,
            description,
            url: `/product/${params.slug}`,
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: productName,
            description,
        },
    };
}

export default function ProductSlugPage({ params }: ProductSlugPageProps) {
    const matchedProduct = PRODUCT_BY_SLUG.get(params.slug);

    if (!matchedProduct) {
        notFound();
    }

    const productName = matchedProduct.name;

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title={productName}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Product", href: "/product" },
                        { label: productName },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="product-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-5 col-xl-5 col-lg-5">
                                <div className="product-details-main-thumb w-img mb-20">
                                    <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop" alt={productName} />
                                </div>
                            </div>
                            <div className="col-xxl-7 col-xl-7 col-lg-7">
                                <div className="product-details-content">
                                    <span className="product-cat mb-10">Medical Equipment</span>
                                    <h2 className="product-title mb-15">{productName}</h2>
                                    <div className="product-price mb-20">
                                        <span className="price">$129.99</span>
                                    </div>
                                    <p className="mb-25">This product is curated for safe, reliable, and practical usage in home healthcare workflows.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Newsletter />
            </main>
        </PageShell>
    );
}
