import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import PageShell from "@/app/components/PageShell";
import Breadcrumb from "@/app/components/Breadcrumb";
import Newsletter from "@/app/components/Newsletter";
import { SchemaScript } from "@/app/components/SchemaScript";
import styles from "../../blog.module.css";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import {
    generateBreadcrumbSchema,
    generateItemListSchema,
    generateWebPageSchema,
} from "@/lib/schema";
import {
    BLOG_POSTS_PER_PAGE,
    buildBlogListPath,
    buildCanonicalUrl,
    fetchBlogPosts,
    resolveArticleDates,
} from "@/lib/blog-seo";
import { buildPageMetadata } from "@/lib/seo-metadata";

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

    if (!Number.isInteger(pageNumber) || pageNumber < 2) {
        return buildPageMetadata({
            title: "Healthcare Blog Archive",
            description: "Browse Medikold blog posts on home healthcare, diagnostics, and preventive care.",
            canonicalPath: buildCanonicalUrl("/blog"),
            robots: {
                index: false,
                follow: false,
            },
        });
    }

    return buildPageMetadata({
        title: `Healthcare Blog - Page ${pageNumber}`,
        description: `Browse page ${pageNumber} of Medikold blog posts on home healthcare, diagnostics, and preventive care.`,
        canonicalPath: buildCanonicalUrl(buildBlogListPath(pageNumber)),
    });
}

export default async function BlogPagePaginationRoute({ params }: BlogPageRouteProps) {
    const { page } = await params;
    const pageNumber = Number(page);

    if (pageNumber === 1) {
        permanentRedirect("/blog");
    }

    if (!Number.isInteger(pageNumber) || pageNumber < 2) {
        notFound();
    }

    const response = await fetchBlogPosts({ page: pageNumber, limit: BLOG_POSTS_PER_PAGE });
    const posts = response.data;
    const totalPages = Math.max(1, response.totalPages || 1);
    const categories = Array.from(
        new Set(
            posts
                .map((post) => (post.category || "General").trim())
                .filter(Boolean)
        )
    ).slice(0, 8);

    if (pageNumber > totalPages || posts.length === 0) {
        notFound();
    }

    const canonicalUrl = buildCanonicalUrl(buildBlogListPath(pageNumber));
    const description = `Browse page ${pageNumber} of Medikold blog posts on home healthcare, diagnostics, and preventive care.`;
    const breadcrumbSchema = generateBreadcrumbSchema([
        { label: "Home", url: BUSINESS_URL },
        { label: "Blog", url: buildCanonicalUrl("/blog") },
        { label: `Page ${pageNumber}`, url: canonicalUrl },
    ]);
    const blogCollectionSchema = generateWebPageSchema({
        name: `Healthcare Blog - Page ${pageNumber}`,
        url: canonicalUrl,
        description,
        pageType: "CollectionPage",
        isPartOf: {
            name: BUSINESS_NAME,
            url: BUSINESS_URL,
        },
        about: {
            "@type": "Blog",
            name: "Medikold Healthcare Blog",
            url: buildCanonicalUrl("/blog"),
        },
    });
    const blogItemListSchema = generateItemListSchema(
        `Medikold Healthcare Blog Posts - Page ${pageNumber}`,
        posts.map((post) => ({
            name: post.title,
            url: buildCanonicalUrl(`/blog/${post.slug}`),
            description: post.excerpt || post.metaDescription,
            image: post.coverImage || post.image || post.featuredImage,
        }))
    );

    return (
        <PageShell>
            <main>
                <SchemaScript
                    id="blog-paginated-listing-schema"
                    schema={[breadcrumbSchema, blogCollectionSchema, blogItemListSchema]}
                />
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
                                {posts.map((post) => {
                                    const dates = resolveArticleDates(post);
                                    return (
                                        <div className={`blog-item mb-40 ${styles.postCard}`} key={post._id || post.slug}>
                                            <div className={`blog-thumb w-img ${styles.postThumb}`}>
                                                <Link href={`/blog/${post.slug}`}>
                                                    <img
                                                        className={styles.postImage}
                                                        src={post.coverImage || post.image || post.featuredImage || "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop"}
                                                        alt={`${post.title} cover image`}
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                </Link>
                                            </div>
                                            <div className="blog-content">
                                                <div className="blog-meta d-flex align-items-center flex-wrap gap-3 mb-15">
                                                    {dates.isUpdated && dates.modifiedIso && dates.publishedIso ? (
                                                        <span>
                                                            <i className="fa-regular fa-calendar"></i>{" "}
                                                            Updated <time dateTime={dates.modifiedIso}>{dates.shortModifiedLabel}</time>
                                                            {" · "}Published <time dateTime={dates.publishedIso}>{dates.shortPublishedLabel}</time>
                                                        </span>
                                                    ) : dates.publishedIso ? (
                                                        <span>
                                                            <i className="fa-regular fa-calendar"></i>{" "}
                                                            <time dateTime={dates.publishedIso}>{dates.shortPublishedLabel}</time>
                                                        </span>
                                                    ) : dates.modifiedIso ? (
                                                        <span>
                                                            <i className="fa-regular fa-calendar"></i>{" "}
                                                            Updated <time dateTime={dates.modifiedIso}>{dates.shortModifiedLabel}</time>
                                                        </span>
                                                    ) : null}
                                                    <span><i className="fa-regular fa-tag"></i> {post.category || "General"}</span>
                                                </div>
                                                <h4><Link href={`/blog/${post.slug}`}>{post.title}</Link></h4>
                                                <p>{post.excerpt || post.metaDescription || "Read practical healthcare insights and guidance from the Medikold team."}</p>
                                                <Link href={`/blog/${post.slug}`} className="blog-link">
                                                    Read More <i className="fa-regular fa-angle-right"></i>
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })}

                                {totalPages > 1 && (
                                    <div className={styles.paginationWrap}>
                                        <nav className={styles.paginationNav} aria-label="Blog pagination">
                                            <ul className={styles.paginationList}>
                                                <li>
                                                    <Link
                                                        href={pageNumber > 2 ? buildBlogListPath(pageNumber - 1) : "/blog"}
                                                        className={`${styles.paginationLink} ${styles.paginationArrow}`}
                                                        aria-label="Go to previous page"
                                                    >
                                                        <i className="fa-regular fa-angle-left"></i>
                                                    </Link>
                                                </li>
                                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((num) => (
                                                    <li key={num}>
                                                        <Link
                                                            href={buildBlogListPath(num)}
                                                            className={`${styles.paginationLink} ${num === pageNumber ? styles.paginationActive : ""}`}
                                                            aria-current={num === pageNumber ? "page" : undefined}
                                                        >
                                                            {num}
                                                        </Link>
                                                    </li>
                                                ))}
                                                <li>
                                                    {pageNumber < totalPages ? (
                                                        <Link
                                                            href={buildBlogListPath(pageNumber + 1)}
                                                            className={`${styles.paginationLink} ${styles.paginationArrow}`}
                                                            aria-label="Go to next page"
                                                        >
                                                            <i className="fa-regular fa-angle-right"></i>
                                                        </Link>
                                                    ) : (
                                                        <span
                                                            className={`${styles.paginationLink} ${styles.paginationDisabled}`}
                                                            aria-disabled="true"
                                                            aria-label="Next page unavailable"
                                                        >
                                                            <i className="fa-regular fa-angle-right"></i>
                                                        </span>
                                                    )}
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                )}
                            </div>

                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <aside className={`blog-sidebar ${styles.sidebar}`}>
                                    <div className={`sidebar-widget sidebar-category mb-40 ${styles.sidebarCard}`}>
                                        <div className="sidebar-widget-title"><h4>Categories</h4></div>
                                        <ul className={styles.categoryList}>
                                            {categories.map((category, i) => (
                                                <li key={i}><span>{category}</span></li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className={`sidebar-widget sidebar-recent-post mb-40 ${styles.sidebarCard}`}>
                                        <div className="sidebar-widget-title"><h4>Recent Post</h4></div>
                                        <div className={styles.recentList}>
                                            {posts.slice(0, 3).map((post) => {
                                                const dates = resolveArticleDates(post);
                                                return (
                                                    <div className="recent-post-item d-flex align-items-center gap-3" key={post._id || post.slug}>
                                                        <div className={`recent-post-thumb ${styles.recentThumb}`}>
                                                            <Link href={`/blog/${post.slug}`}>
                                                                <img
                                                                    className={styles.recentImage}
                                                                    src={post.coverImage || post.image || post.featuredImage || "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=600&auto=format&fit=crop"}
                                                                    alt={`${post.title} thumbnail`}
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                />
                                                            </Link>
                                                        </div>
                                                        <div className="recent-post-content">
                                                            {dates.isUpdated && dates.modifiedIso ? (
                                                                <span>
                                                                    Updated <time dateTime={dates.modifiedIso}>{dates.shortModifiedLabel}</time>
                                                                </span>
                                                            ) : dates.publishedIso ? (
                                                                <time dateTime={dates.publishedIso}>{dates.shortPublishedLabel}</time>
                                                            ) : dates.modifiedIso ? (
                                                                <span>
                                                                    Updated <time dateTime={dates.modifiedIso}>{dates.shortModifiedLabel}</time>
                                                                </span>
                                                            ) : null}
                                                            <h6><Link href={`/blog/${post.slug}`}>{post.title.length > 42 ? `${post.title.substring(0, 42)}...` : post.title}</Link></h6>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className={`sidebar-widget sidebar-tags ${styles.sidebarCard}`}>
                                        <div className="sidebar-widget-title"><h4>Popular Tags</h4></div>
                                        <div className={`tagcloud ${styles.tagCloud}`}>
                                            {["Health", "Home Care", "Diagnostics", "Nursing", "Doctor Visit", "Wellness", "Preventive Care", "Medication"].map((tag, i) => (
                                                <span key={i}>{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>
                </section>

                <Newsletter />
            </main>
        </PageShell>
    );
}
