import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export default function BlogDetailsPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Blog Details"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Blog", href: "/blog" },
                        { label: "Blog Details" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Blog details area start */}
                <section className="blog-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="blog-details-wrapper">
                                    <div className="blog-details-thumb w-img mb-40">
                                        <img src="/assets/imgs/blog/blog-01.jpg" alt="" />
                                    </div>
                                    <div className="blog-details-content">
                                        <div className="blog-meta d-flex align-items-center gap-3 mb-20">
                                            <span><i className="fa-regular fa-calendar"></i> January 15, 2024</span>
                                            <span><i className="fa-regular fa-user"></i> Dr. William Diaz</span>
                                            <span><i className="fa-regular fa-tag"></i> Health</span>
                                        </div>
                                        <h2>Best Practices for Mental Wellness in Healthcare Professionals</h2>
                                        <p className="mt-20">Maintaining optimal cardiovascular health is one of the most proactive steps you can take for a longer, more vibrant life. Recent studies have emphasized that an integrative approach — combining nutrition, stress management, and appropriate medical intervention — yields the best long-term outcomes.</p>
                                        <p>Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget tempus orci facilisis id.</p>

                                        <blockquote className="blog-blockquote mt-30 mb-30">
                                            <p>"Healthcare professionals who prioritize mental wellness are better equipped to deliver quality care and maintain sustainable careers."</p>
                                            <footer>— Dr. William K. Diaz</footer>
                                        </blockquote>

                                        <p>Our specialists recommend at least 150 minutes of moderate aerobic activity per week, coupled with routine blood pressure monitoring and a diet rich in omega-3 fatty acids and lean proteins.</p>

                                        <h4 className="mt-30 mb-20">Key Strategies for Mental Wellness</h4>
                                        <ul className="blog-list">
                                            <li>Regular mindfulness and meditation practices</li>
                                            <li>Establishing clear work-life boundaries</li>
                                            <li>Peer support groups and professional counseling</li>
                                            <li>Physical activity and proper nutrition</li>
                                            <li>Adequate sleep and rest periods</li>
                                        </ul>

                                        <div className="row mt-40">
                                            <div className="col-md-6">
                                                <img src="/assets/imgs/blog/blog-02.jpg" alt="" className="w-100" />
                                            </div>
                                            <div className="col-md-6">
                                                <img src="/assets/imgs/blog/blog-03.jpg" alt="" className="w-100" />
                                            </div>
                                        </div>

                                        <p className="mt-30">Furthermore, embracing tele-health options can ensure continuous monitoring without the need for frequent in-person visits, minimizing interruptions to your daily routine while keeping your health data continually updated.</p>

                                        {/* Tags and Share */}
                                        <div className="blog-details-bottom d-flex flex-wrap justify-content-between align-items-center mt-40 pt-20">
                                            <div className="blog-details-tags">
                                                <span>Tags:</span>
                                                {["Health", "Mental", "Wellness", "Doctors"].map((t, i) => (
                                                    <a href="#" key={i}>{t}</a>
                                                ))}
                                            </div>
                                            <div className="blog-details-share">
                                                <span>Share:</span>
                                                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                                                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                                            </div>
                                        </div>

                                        {/* Comments */}
                                        <div className="blog-comments mt-50">
                                            <h4 className="mb-30">2 Comments</h4>
                                            {[
                                                { name: "Sandra P. Moore", date: "Jan 20, 2024", text: "Excellent article! These strategies have been very helpful in my practice." },
                                                { name: "David R. Trapp", date: "Jan 22, 2024", text: "Mental wellness for healthcare workers is so important. Thank you for highlighting this!" },
                                            ].map((c, i) => (
                                                <div className="comment-item d-flex gap-3 mb-30" key={i}>
                                                    <div className="comment-thumb">
                                                        <img src="https://images.unsplash.com/photo-1594824432257-f679e95ce3a6?q=80&w=250&auto=format&fit=crop" alt="Author" />
                                                    </div>
                                                    <div className="comment-content">
                                                        <div className="comment-top d-flex justify-content-between">
                                                            <h6>{c.name}</h6>
                                                            <span>{c.date}</span>
                                                        </div>
                                                        <p>{c.text}</p>
                                                        <a href="#" className="comment-reply">Reply</a>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Comment Form */}
                                        <div className="blog-comment-form mt-50">
                                            <h4 className="mb-30">Leave a Comment</h4>
                                            <form action="#">
                                                <div className="row g-3">
                                                    <div className="col-md-6">
                                                        <input type="text" className="form-control" placeholder="Your Name" />
                                                    </div>
                                                    <div className="col-md-6">
                                                        <input type="email" className="form-control" placeholder="Your Email" />
                                                    </div>
                                                    <div className="col-12">
                                                        <textarea className="form-control" rows={5} placeholder="Your Comment"></textarea>
                                                    </div>
                                                    <div className="col-12">
                                                        <button className="fill-btn" type="submit">
                                                            <span className="fill-btn-inner">
                                                                <span className="fill-btn-normal">Post Comment<i className="fa-regular fa-angle-right"></i></span>
                                                                <span className="fill-btn-hover">Post Comment<i className="fa-regular fa-angle-right"></i></span>
                                                            </span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <div className="blog-sidebar">
                                    <div className="sidebar-widget sidebar-search mb-40">
                                        <form action="#">
                                            <input type="text" placeholder="Search here..." />
                                            <button type="submit"><i className="fa-regular fa-search"></i></button>
                                        </form>
                                    </div>
                                    <div className="sidebar-widget mb-40">
                                        <div className="sidebar-widget-title"><h4>Categories</h4></div>
                                        <ul>
                                            {["Cardiology (04)", "Neurology (06)", "Pediatrics (08)", "Surgery (03)", "Nutrition (05)"].map((c, i) => (
                                                <li key={i}><a href="#">{c}</a></li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="sidebar-widget mb-40">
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
                {/* Blog details area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
