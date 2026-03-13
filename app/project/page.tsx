import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

const projects = [
    { img: "blog-01.jpg", cat: "Cardiology", title: "Advanced Heart Surgery Center" },
    { img: "blog-02.jpg", cat: "Technology", title: "MRI & Diagnostic Imaging Lab" },
    { img: "blog-03.jpg", cat: "Pediatrics", title: "Children&apos;s Wellness Center" },
    { img: "blog-01.jpg", cat: "Neurology", title: "Brain & Spine Institute" },
    { img: "blog-02.jpg", cat: "Oncology", title: "Cancer Treatment Center" },
    { img: "blog-03.jpg", cat: "Rehabilitation", title: "Physical Therapy & Rehab" },
];

export default function ProjectPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Our Projects"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Project" },
                    ]}
                />

                {/* Project area start */}
                <section className="project-area section-space">
                    <div className="container">
                        <div className="row section-title-spacing justify-content-center">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="section-title-wrapper-2 text-center">
                                    <span className="section-subtitle-2 mb-15">Our Projects</span>
                                    <h2 className="section-title">Recent Medical Projects</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row gy-5">
                            {projects.map((p, i) => (
                                <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6" key={i}>
                                    <div className="project-item">
                                        <div className="project-thumb w-img">
                                            <a href="/project-details">
                                                <img src={`/assets/imgs/blog/${p.img}`} alt="" />
                                            </a>
                                            <div className="project-overlay">
                                                <a href="/project-details" className="project-link">
                                                    <i className="fa-regular fa-angle-right"></i>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="project-content">
                                            <span className="project-cat">{p.cat}</span>
                                            <h4><a href="/project-details" dangerouslySetInnerHTML={{ __html: p.title }}></a></h4>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                {/* Project area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
