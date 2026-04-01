import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";

type BlogSlugPageProps = {
    params: {
        slug: string;
    };
};

function formatSlug(slug: string) {
    return decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export default function BlogSlugPage({ params }: BlogSlugPageProps) {
    const articleTitle = formatSlug(params.slug);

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
