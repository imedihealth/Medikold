import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/app/components/PageShell";
import Breadcrumb from "@/app/components/Breadcrumb";
import Newsletter from "@/app/components/Newsletter";
import {
    BLOG_POSTS_PER_PAGE,
    buildBlogListPath,
    buildCanonicalUrl,
    fetchBlogPosts,
    formatDisplayDate,
} from "@/lib/blog-seo";

type BlogPageRouteProps = {
    params: Promise<{ page: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
    const firstPage = await fetchBlogPosts({ page: 1, limit: BLOG_POSTS_PER_PAGE });
    const totalPages = Math.max(1, firstPage.totalPages || 1);

    if (totalPages <= 1) {
        return [];
    }

    return Array.from({ length: totalPages - 1 }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: BlogPageRouteProps): Promise<Metadata> {
    const { page } = await params;
    const pageNumber = Number(page);

    return {
        title: `Healthcare Blog - Page ${pageNumber}`,
        description: `Browse page ${pageNumber} of Medikold blog posts on home healthcare, diagnostics, and preventive care.`,
        alternates: {
            canonical: buildCanonicalUrl(buildBlogListPath(pageNumber)),
        },
        openGraph: {
            title: `Healthcare Blog - Page ${pageNumber}`,
            description: `Browse page ${pageNumber} of Medikold blog posts on home healthcare, diagnostics, and preventive care.`,
            url: buildCanonicalUrl(buildBlogListPath(pageNumber)),
            type: "website",
        },
    };
}

export default async function BlogPagePaginationRoute({ params }: BlogPageRouteProps) {
    const { page } = await params;
    const pageNumber = Number(page);

    if (!Number.isFinite(pageNumber) || pageNumber < 2) {
        notFound();
    }

    const response = await fetchBlogPosts({ page: pageNumber, limit: BLOG_POSTS_PER_PAGE });
    const posts = response.data;
    const totalPages = Math.max(1, response.totalPages || 1);

    if (pageNumber > totalPages) {
        notFound();
    }

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title={`Our Blog - Page ${pageNumber}`}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Blog", href: "/blog" },
                        { label: `Page ${pageNumber}` },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="blog-area section-space">
                    <div className="container">
                        <div className="row gy-5">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                {posts.length === 0 && (
                                    <div className="blog-item mb-40">
                                        <div className="blog-content">
                                            <h4>No blog articles found</h4>
                                            <p>There are no posts available on this page yet.</p>
                                        </div>
                                    </div>
                                )}

                                {posts.map((post) => (
                                    <div className="blog-item mb-40" key={post._id || post.slug}>
                                        <div className="blog-thumb w-img">
                                            <Link href={`/blog/${post.slug}`}>
                                                <img
                                                    src={post.coverImage || post.image || post.featuredImage || "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop"}
                                                    alt={`${post.title} cover image`}
                                                    loading="lazy"
                                                    decoding="async"
                                                />
                                            </Link>
                                        </div>
                                        <div className="blog-content">
                                            <div className="blog-meta d-flex align-items-center gap-3 mb-15">
                                                <span><i className="fa-regular fa-calendar"></i> {formatDisplayDate(post.createdAt) || "Updated recently"}</span>
                                                <span><i className="fa-regular fa-tag"></i> {post.category || "General"}</span>
                                            </div>
                                            <h4><Link href={`/blog/${post.slug}`}>{post.title}</Link></h4>
                                            <p>{post.excerpt || post.metaDescription || "Read practical healthcare insights and guidance from the Medikold team."}</p>
                                            <Link href={`/blog/${post.slug}`} className="blog-link">
                                                Read More <i className="fa-regular fa-angle-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                ))}

                                {totalPages > 1 && (
                                    <div className="basic-pagination mt-10 mb-50">
                                        <nav>
                                            <ul>
                                                <li>
                                                    <Link
                                                        href={pageNumber > 2 ? buildBlogListPath(pageNumber - 1) : "/blog"}
                                                        aria-label="Go to previous page"
                                                    >
                                                        <i className="fa-regular fa-angle-left"></i>
                                                    </Link>
                                                </li>
                                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((num) => (
                                                    <li key={num} className={num === pageNumber ? "active" : ""}>
                                                        <Link href={buildBlogListPath(num)}>{num}</Link>
                                                    </li>
                                                ))}
                                                <li>
                                                    <Link
                                                        href={pageNumber < totalPages ? buildBlogListPath(pageNumber + 1) : buildBlogListPath(totalPages)}
                                                        aria-label="Go to next page"
                                                    >
                                                        <i className="fa-regular fa-angle-right"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <Newsletter />
            </main>
        </PageShell>
    );
}
