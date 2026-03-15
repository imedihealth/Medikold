import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export default function ProjectDetailsPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Project Details"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Project", href: "/project" },
                        { label: "Project Details" },
                    ]}
                />

                {/* Project details area start */}
                <section className="project-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="project-details-thumb w-img mb-40">
                                    <img src="/assets/imgs/blog/blog-01.jpg" alt="" />
                                </div>
                                <div className="project-details-content">
                                    <h2 className="mb-20">Advanced Heart Surgery Center</h2>
                                    <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue.</p>
                                    <p className="mt-20">Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum.</p>

                                    <div className="row mt-40">
                                        <div className="col-md-6">
                                            <img src="/assets/imgs/blog/blog-02.jpg" alt="" className="w-100 mb-20" />
                                        </div>
                                        <div className="col-md-6">
                                            <img src="/assets/imgs/blog/blog-03.jpg" alt="" className="w-100 mb-20" />
                                        </div>
                                    </div>

                                    <h4 className="mt-20 mb-20">Project Objectives</h4>
                                    <ul className="blog-list">
                                        <li>Establish state-of-the-art cardiac surgery suites</li>
                                        <li>Integrate robotic-assisted surgical systems</li>
                                        <li>Develop 24/7 cardiac emergency response unit</li>
                                        <li>Train specialized cardiovascular surgical teams</li>
                                        <li>Implement advanced post-operative monitoring</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <div className="project-info-widget">
                                    <h4 className="mb-25">Project Info</h4>
                                    <ul>
                                        <li className="d-flex justify-content-between mb-15">
                                            <span className="fw-600">Category</span>
                                            <span>Cardiology</span>
                                        </li>
                                        <li className="d-flex justify-content-between mb-15">
                                            <span className="fw-600">Client</span>
                                            <span>Medikold Hospital</span>
                                        </li>
                                        <li className="d-flex justify-content-between mb-15">
                                            <span className="fw-600">Start Date</span>
                                            <span>Jan 2024</span>
                                        </li>
                                        <li className="d-flex justify-content-between mb-15">
                                            <span className="fw-600">Completion</span>
                                            <span>Dec 2024</span>
                                        </li>
                                        <li className="d-flex justify-content-between">
                                            <span className="fw-600">Status</span>
                                            <span>In Progress</span>
                                        </li>
                                    </ul>
                                    <div className="mt-30">
                                        <a href="/contact" className="fill-btn w-100 text-center">
                                            <span className="fill-btn-inner">
                                                <span className="fill-btn-normal">Contact Us</span>
                                                <span className="fill-btn-hover">Contact Us</span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Project details area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
