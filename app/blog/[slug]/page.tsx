import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";
import BlogLeadPopup from "../../components/blog/BlogLeadPopup";
import { SchemaScript } from "../../components/SchemaScript";
import styles from "../blog.module.css";
import type { LDJsonSchema } from "@/lib/schema";
import {
    buildBlogPostPath,
    buildCanonicalUrl,
    buildBlogPostingSchema,
    buildBreadcrumbSchema,
    calculateReadingTime,
    extractFaqItems,
    fetchAllBlogSlugs,
    fetchBlogBySlug,
    fetchBlogPosts,
    getPostContent,
    processBlogHtml,
    resolveArticleDates,
} from "@/lib/blog-seo";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const revalidate = 60;

type BlogSlugPageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    const slugs = await fetchAllBlogSlugs();
    return slugs.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: BlogSlugPageProps): Promise<Metadata> {
    const { slug } = await params;
    const response = await fetchBlogBySlug({ slug });

    if (!response.success || !response.data || !getPostContent(response.data)) {
        return {
            title: "Blog Post Not Found",
            description: "The requested blog post could not be found.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const post = response.data;
    const articleTitle = post.metaTitle || post.title;
    const description = post.metaDescription || post.excerpt || `Read ${articleTitle} on Medikold's blog.`;
    const canonicalPath = buildBlogPostPath(slug);
    const canonicalUrl = buildCanonicalUrl(canonicalPath);
    const dates = resolveArticleDates(post);
    const authorName = /ashish\s+kalla/i.test(post.author || "")
        ? "Dr. Ashish Kalla"
        : post.author?.trim() || "Medikold Editorial Team";
    const tags = Array.isArray(post.tags) && post.tags.length > 0
        ? post.tags
        : post.category
            ? [post.category]
            : undefined;
    const keywords = Array.isArray(post.keywords)
        ? post.keywords
        : typeof post.keywords === "string"
            ? post.keywords
            : undefined;
    const imageUrl = post.coverImage || post.image || post.featuredImage;

    return buildPageMetadata({
        title: articleTitle,
        description,
        canonicalPath: canonicalUrl,
        keywords,
        ogType: "article",
        ogTitle: articleTitle,
        publishedTime: dates.publishedIso ?? undefined,
        modifiedTime: dates.modifiedIso ?? undefined,
        authors: [authorName],
        tags,
        images: imageUrl ? [{ url: imageUrl, alt: articleTitle }] : undefined,
    });
}

export default async function BlogSlugPage({ params }: BlogSlugPageProps) {
    const { slug } = await params;
    const response = await fetchBlogBySlug({ slug });

    if (!response.success || !response.data) {
        notFound();
    }

    const post = response.data;
    const postContent = getPostContent(post);
    if (!postContent) {
        notFound();
    }

    const articleTitle = post.title;
    const { safeHtml } = processBlogHtml(postContent);
    const readingTime = calculateReadingTime(safeHtml);
    const faqResult = extractFaqItems(post, safeHtml);
    const dates = resolveArticleDates(post);

    const canonicalPath = buildBlogPostPath(slug);
    const canonicalUrl = buildCanonicalUrl(canonicalPath);
    const breadcrumbItems = [
        { name: "Home", url: buildCanonicalUrl("/") },
        { name: "Blog", url: buildCanonicalUrl("/blog") },
        { name: articleTitle, url: canonicalUrl },
    ];

    const blogPostingSchema = buildBlogPostingSchema({ post, canonicalUrl }) as LDJsonSchema;
    const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems) as LDJsonSchema;
    const faqSchema = faqResult.items.length
        ? {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqResult.items.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: item.answer,
                },
            })),
        } as LDJsonSchema
        : null;

    const relatedPostsResponse = await fetchBlogPosts({ page: 1, limit: 4 });
    const relatedPosts = relatedPostsResponse.data.filter((entry) => entry.slug !== post.slug).slice(0, 3);

    const featureImage = post.coverImage || post.image || post.featuredImage;
    const isDrAshish = /ashish\s+kalla/i.test(post.author || "");

    return (
        <PageShell>
            <main>
                <SchemaScript
                    id="blog-post-schema"
                    schema={faqSchema ? [blogPostingSchema, breadcrumbSchema, faqSchema] : [blogPostingSchema, breadcrumbSchema]}
                />

                <Breadcrumb
                    headingTag="p"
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
                                    {featureImage && (
                                        <div className="blog-details-thumb w-img mb-40">
                                            <img src={featureImage} alt={`${articleTitle} cover image`} />
                                        </div>
                                    )}
                                    <div className={`blog-details-content ${styles.postDetailContent}`}>
                                        <div className="blog-meta d-flex align-items-center flex-wrap gap-3 mb-20">
                                            {dates.isUpdated && dates.modifiedIso && dates.publishedIso ? (
                                                <>
                                                    <span>
                                                        <i className="fa-regular fa-calendar"></i>{" "}
                                                        <strong>Updated on</strong>{" "}
                                                        <time dateTime={dates.modifiedIso}>{dates.modifiedLabel}</time>
                                                    </span>
                                                    <span>
                                                        Originally published on{" "}
                                                        <time dateTime={dates.publishedIso}>{dates.publishedLabel}</time>
                                                    </span>
                                                </>
                                            ) : dates.publishedIso ? (
                                                <span>
                                                    <i className="fa-regular fa-calendar"></i>{" "}
                                                    Published on{" "}
                                                    <time dateTime={dates.publishedIso}>{dates.publishedLabel}</time>
                                                </span>
                                            ) : dates.modifiedIso ? (
                                                <span>
                                                    <i className="fa-regular fa-calendar"></i>{" "}
                                                    Updated on{" "}
                                                    <time dateTime={dates.modifiedIso}>{dates.modifiedLabel}</time>
                                                </span>
                                            ) : null}
                                            <span>
                                                <i className="fa-regular fa-user"></i>{" "}
                                                {isDrAshish ? (
                                                    <>
                                                        <Link href="/doctor/dr-ashish-kalla">Dr. Ashish Kalla</Link>{" "}
                                                        (MBBS, DNB (General Medicine), FCCM · MCI Reg. No. 08/33770, 2008, Active)
                                                    </>
                                                ) : (
                                                    post.author || "Medikold Editorial Team"
                                                )}
                                            </span>
                                            <span><i className="fa-regular fa-tag"></i> {post.category || "Health"}</span>
                                            <span><i className="fa-regular fa-clock"></i> {readingTime} min read</span>
                                        </div>
                                        <h1>{articleTitle}</h1>
                                        {post.excerpt && <p className="mt-20">{post.excerpt}</p>}
                                        <div dangerouslySetInnerHTML={{ __html: safeHtml }} />
                                    </div>

                                    {relatedPosts.length > 0 && (
                                        <div className="mt-40">
                                            <h4 className="mb-20">Related Articles</h4>
                                            <div className="row gy-4">
                                                {relatedPosts.map((entry) => (
                                                    <div className="col-md-4" key={entry._id || entry.slug}>
                                                        <div className="blog-item">
                                                            <div className="blog-content">
                                                                <h6>
                                                                    <Link href={`/blog/${entry.slug}`}>{entry.title}</Link>
                                                                </h6>
                                                                <p>{entry.excerpt || entry.metaDescription || "Read this article"}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {faqResult.source === "structured" && faqResult.items.length > 0 && (
                                        <section className="mt-40" aria-labelledby="faq-heading">
                                            <h4 id="faq-heading" className="mb-20">Frequently Asked Questions</h4>
                                            <div className="space-y-4">
                                                {faqResult.items.map((item) => (
                                                    <div key={item.question} className="mb-20">
                                                        <h6>{item.question}</h6>
                                                        <p>{item.answer}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Newsletter />
                <BlogLeadPopup brand="Medikold" postTitle={post.title} whatsappNumber="919116146665" accent="#086c8c" />
            </main>
        </PageShell>
    );
}
