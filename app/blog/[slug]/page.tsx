import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";

type BlogSlugPageProps = {
    params: {
        slug: string;
    };
};

const BLOG_ENTRIES = [
    {
        slug: "mental-wellness-in-healthcare",
        title: "Best Practices for Mental Wellness in Healthcare",
    },
    {
        slug: "minimally-invasive-surgery-advances",
        title: "Advances in Minimally Invasive Surgery",
    },
    {
        slug: "heart-disease-prevention-strategies",
        title: "Understanding Heart Disease Prevention Strategies",
    },
    {
        slug: "childhood-vaccination-guide",
        title: "Childhood Vaccination: What Parents Need to Know",
    },
    {
        slug: "diet-and-chronic-disease-management",
        title: "The Role of Diet in Managing Chronic Diseases",
    },
    {
        slug: "home-nursing-visit-guide",
        title: "Home Nursing Visit Guide",
    },
    {
        slug: "safe-prescription-delivery-jodhpur",
        title: "Safe Prescription Delivery in Jodhpur",
    },
    {
        slug: "managing-diabetes-at-home",
        title: "Managing Diabetes at Home",
    },
];

const BLOG_ENTRY_BY_SLUG = new Map(
    BLOG_ENTRIES.map((entry) => [entry.slug, entry])
);

export const dynamicParams = false;

export function generateStaticParams() {
    return BLOG_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

function formatSlug(slug: string) {
    return decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export function generateMetadata({ params }: BlogSlugPageProps): Metadata {
    const matchedEntry = BLOG_ENTRY_BY_SLUG.get(params.slug);
    const articleTitle = matchedEntry?.title ?? formatSlug(params.slug);
    const description = `Read ${articleTitle} on Medikold's blog for practical healthcare guidance and home care insights.`;

    return {
        title: articleTitle,
        description,
        alternates: {
            canonical: `/blog/${params.slug}`,
        },
        openGraph: {
            title: articleTitle,
            description,
            url: `/blog/${params.slug}`,
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title: articleTitle,
            description,
        },
    };
}

export default function BlogSlugPage({ params }: BlogSlugPageProps) {
    const matchedEntry = BLOG_ENTRY_BY_SLUG.get(params.slug);

    if (!matchedEntry) {
        notFound();
    }

    const articleTitle = matchedEntry.title;

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title={articleTitle}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Blog", href: "/blog" },
                        { label: articleTitle },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="blog-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="blog-details-wrapper">
                                    <div className="blog-details-thumb w-img mb-40">
                                        <img src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop" alt={`${articleTitle} cover image`} />
                                    </div>
                                    <div className="blog-details-content">
                                        <div className="blog-meta d-flex align-items-center gap-3 mb-20">
                                            <span><i className="fa-regular fa-calendar"></i> January 15, 2024</span>
                                            <span><i className="fa-regular fa-user"></i> Medikold Editorial Team</span>
                                            <span><i className="fa-regular fa-tag"></i> Health</span>
                                        </div>
                                        <h2>{articleTitle}</h2>
                                        <p className="mt-20">This article provides practical guidance from our care team to help families make safer and more informed healthcare decisions at home.</p>
                                        <p>Every recommendation is designed to be simple to follow, clinically relevant, and useful for daily life in Jodhpur and surrounding areas.</p>
                                    </div>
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
