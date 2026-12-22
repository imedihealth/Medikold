import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import styles from "./blog.module.css";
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

export const revalidate = 60;

const BLOG_LIST_DESCRIPTION =
    "Read Medikold blog updates on preventive care, diagnostics, home nursing, and practical health guidance for families.";

export const metadata: Metadata = buildPageMetadata({
    title: "Healthcare Blog",
    description: BLOG_LIST_DESCRIPTION,
    canonicalPath: buildCanonicalUrl("/blog"),
});

export default async function BlogPage() {
    const response = await fetchBlogPosts({ page: 1, limit: BLOG_POSTS_PER_PAGE });
    const posts = response.data;
    const totalPages = Math.max(1, response.totalPages || 1);
    const categories = Array.from(
        new Set(
            posts
                .map((post) => (post.category || "General").trim())
                .filter(Boolean)
        )
    ).slice(0, 8);
    const canonicalUrl = buildCanonicalUrl("/blog");
    const breadcrumbSchema = generateBreadcrumbSchema([
        { label: "Home", url: BUSINESS_URL },
        { label: "Blog", url: canonicalUrl },
    ]);
    const blogCollectionSchema = generateWebPageSchema({
        name: "Healthcare Blog",
        url: canonicalUrl,
        description: BLOG_LIST_DESCRIPTION,
        pageType: "CollectionPage",
        isPartOf: {
            name: BUSINESS_NAME,
            url: BUSINESS_URL,
        },
        about: {
            "@type": "Blog",
            name: "Medikold Healthcare Blog",
            url: canonicalUrl,
        },
    });
    const blogItemListSchema = generateItemListSchema(
        "Medikold Healthcare Blog Posts",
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
                    id="blog-listing-schema"
                    schema={[breadcrumbSchema, blogCollectionSchema, blogItemListSchema]}
                />
                <Breadcrumb
                    title="Our Blog"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Blog" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Blog area start */}
                <section className="blog-area section-space">
                    <div className="container">
                        <div className="row gy-5">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                {posts.length === 0 && (
                                    <div className={`blog-item mb-40 ${styles.postCard}`}>
                                        <div className="blog-content">
                                            <h4>Blog articles are loading</h4>
                                            <p>We could not fetch blog data right now. Please try again in a moment.</p>
                                        </div>
                                    </div>
                                )}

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

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className={styles.paginationWrap}>
                                        <nav className={styles.paginationNav} aria-label="Blog pagination">
                                            <ul className={styles.paginationList}>
                                                <li>
                                                    <span
                                                        className={`${styles.paginationLink} ${styles.paginationDisabled}`}
                                                        aria-disabled="true"
                                                        aria-label="Previous page unavailable"
                                                    >
                                                        <i className="fa-regular fa-angle-left"></i>
                                                    </span>
                                                </li>
                                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
                                                    <li key={pageNum}>
                                                        <Link
                                                            href={buildBlogListPath(pageNum)}
                                                            className={`${styles.paginationLink} ${pageNum === 1 ? styles.paginationActive : ""}`}
                                                            aria-current={pageNum === 1 ? "page" : undefined}
                                                        >
                                                            {pageNum}
                                                        </Link>
                                                    </li>
                                                ))}
                                                <li>
                                                    <Link
                                                        href={buildBlogListPath(2)}
                                                        className={`${styles.paginationLink} ${styles.paginationArrow}`}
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

                            {/* Sidebar */}
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <aside className={`blog-sidebar ${styles.sidebar}`}>
                                    {/* Categories */}
                                    <div className={`sidebar-widget sidebar-category mb-40 ${styles.sidebarCard}`}>
                                        <div className="sidebar-widget-title"><h4>Categories</h4></div>
                                        <ul className={styles.categoryList}>
                                            {categories.map((category, i) => (
                                                <li key={i}><span>{category}</span></li>
                                            ))}
                                        </ul>
                                    </div>
                                    {/* Recent Posts */}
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
                                    {/* Tags */}
                                    <div className={`sidebar-widget sidebar-tags ${styles.sidebarCard}`}>
                                        <div className="sidebar-widget-title"><h4>Popular Tags</h4></div>
                                        <div className={`tagcloud ${styles.tagCloud}`}>
                                            {["Health", "Home Care", "Diagnostics", "Nursing", "Doctor Visit", "Wellness", "Preventive Care", "Medication"].map((t, i) => (
                                                <span key={i}>{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Blog area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
