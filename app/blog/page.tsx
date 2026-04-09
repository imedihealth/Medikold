import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export const metadata: Metadata = {
    title: "Healthcare Blog",
    description:
        "Read Medikold blog updates on preventive care, diagnostics, home nursing, and practical health guidance for families.",
    alternates: {
        canonical: "/blog",
    },
    openGraph: {
        title: "Healthcare Blog",
        description:
            "Read Medikold blog updates on preventive care, diagnostics, home nursing, and practical health guidance for families.",
        url: "/blog",
        type: "website",
    },
};

const posts = [
    { slug: "mental-wellness-in-healthcare", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop", date: "15 Jan, 2024", cat: "Health", title: "Best Practices for Mental Wellness in Healthcare" },
    { slug: "minimally-invasive-surgery-advances", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop", date: "18 Jan, 2024", cat: "Surgery", title: "Advances in Minimally Invasive Surgery" },
    { slug: "heart-disease-prevention-strategies", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop", date: "22 Jan, 2024", cat: "Cardiology", title: "Understanding Heart Disease Prevention Strategies" },
    { slug: "childhood-vaccination-guide", img: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop", date: "28 Jan, 2024", cat: "Pediatrics", title: "Childhood Vaccination: What Parents Need to Know" },
    { slug: "diet-and-chronic-disease-management", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop", date: "02 Feb, 2024", cat: "Nutrition", title: "The Role of Diet in Managing Chronic Diseases" },
];

export default function BlogPage() {
    return (
        <PageShell>
            <main>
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
                                {posts.map((post, i) => (
                                    <div className="blog-item mb-40" key={i}>
                                        <div className="blog-thumb w-img">
                                            <a href={`/blog/${post.slug}`}>
                                                <img src={post.img} alt={`${post.title} cover image`} />
                                            </a>
                                        </div>
                                        <div className="blog-content">
                                            <div className="blog-meta d-flex align-items-center gap-3 mb-15">
                                                <span><i className="fa-regular fa-calendar"></i> {post.date}</span>
                                                <span><i className="fa-regular fa-tag"></i> {post.cat}</span>
                                            </div>
                                            <h4><a href={`/blog/${post.slug}`}>{post.title}</a></h4>
                                            <p>Discover the latest advancements in telehealth, mental wellness strategies, and preventive medicine designed to keep your family healthy year-round.</p>
                                            <a href={`/blog/${post.slug}`} className="blog-link">
                                                Read More <i className="fa-regular fa-angle-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                ))}

                                {/* Pagination */}
                                <div className="basic-pagination mt-10 mb-50">
                                    <nav>
                                        <ul>
                                            <li><a href="#"><i className="fa-regular fa-angle-left"></i></a></li>
                                            <li className="active"><a href="#">1</a></li>
                                            <li><a href="#">2</a></li>
                                            <li><a href="#">3</a></li>
                                            <li><a href="#"><i className="fa-regular fa-angle-right"></i></a></li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <div className="blog-sidebar">
                                    {/* Search */}
                                    <div className="sidebar-widget sidebar-search mb-40">
                                        <div className="sidebar-search-input">
                                            <form action="#">
                                                <input type="text" placeholder="Search here..." />
                                                <button type="submit"><i className="fa-regular fa-search"></i></button>
                                            </form>
                                        </div>
                                    </div>
                                    {/* Categories */}
                                    <div className="sidebar-widget sidebar-category mb-40">
                                        <div className="sidebar-widget-title"><h4>Categories</h4></div>
                                        <ul>
                                            {["Cardiology (04)", "Neurology (06)", "Pediatrics (08)", "Surgery (03)", "Nutrition (05)"].map((c, i) => (
                                                <li key={i}><a href="#">{c}</a></li>
                                            ))}
                                        </ul>
                                    </div>
                                    {/* Recent Posts */}
                                    <div className="sidebar-widget sidebar-recent-post mb-40">
                                        <div className="sidebar-widget-title"><h4>Recent Post</h4></div>
                                        {posts.slice(0, 3).map((post, i) => (
                                            <div className="recent-post-item d-flex align-items-center gap-3 mb-20" key={i}>
                                                <div className="recent-post-thumb">
                                                        <a href={`/blog/${post.slug}`}><img src={post.img} alt={`${post.title} thumbnail`} /></a>
                                                </div>
                                                <div className="recent-post-content">
                                                    <span>{post.date}</span>
                                                    <h6><a href={`/blog/${post.slug}`}>{post.title.substring(0, 40)}...</a></h6>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {/* Tags */}
                                    <div className="sidebar-widget sidebar-tags">
                                        <div className="sidebar-widget-title"><h4>Popular Tags</h4></div>
                                        <div className="tagcloud">
                                            {["Heart", "Surgery", "Pediatric", "Neurology", "Dental", "Eye Care", "Blood", "Cancer"].map((t, i) => (
                                                <a href="#" key={i}>{t}</a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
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
