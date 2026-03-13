import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

const posts = [
    { img: "blog-01.jpg", date: "15 Jan, 2024", cat: "Health", title: "Best Practices for Mental Wellness in Healthcare" },
    { img: "blog-02.jpg", date: "18 Jan, 2024", cat: "Surgery", title: "Advances in Minimally Invasive Surgery" },
    { img: "blog-03.jpg", date: "22 Jan, 2024", cat: "Cardiology", title: "Understanding Heart Disease Prevention Strategies" },
    { img: "blog-01.jpg", date: "28 Jan, 2024", cat: "Pediatrics", title: "Childhood Vaccination: What Parents Need to Know" },
    { img: "blog-02.jpg", date: "02 Feb, 2024", cat: "Nutrition", title: "The Role of Diet in Managing Chronic Diseases" },
    { img: "blog-03.jpg", date: "09 Feb, 2024", cat: "Neurology", title: "New Breakthroughs in Alzheimer Treatment" },
];

export default function BlogGridPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Blog Grid"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Blog Grid" },
                    ]}
                />

                {/* Blog grid area start */}
                <section className="blog-area section-space">
                    <div className="container">
                        <div className="row gy-5">
                            {posts.map((post, i) => (
                                <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6" key={i}>
                                    <div className="blog-item">
                                        <div className="blog-thumb w-img">
                                            <a href="/blog-details">
                                                <img src={`/assets/imgs/blog/${post.img}`} alt="" />
                                            </a>
                                        </div>
                                        <div className="blog-content">
                                            <div className="blog-meta d-flex align-items-center gap-3 mb-15">
                                                <span><i className="fa-regular fa-calendar"></i> {post.date}</span>
                                                <span><i className="fa-regular fa-tag"></i> {post.cat}</span>
                                            </div>
                                            <h4><a href="/blog-details">{post.title}</a></h4>
                                            <a href="/blog-details" className="blog-link">
                                                Read More <i className="fa-regular fa-angle-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="basic-pagination mt-50 text-center">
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
                </section>
                {/* Blog grid area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
