import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "See Medikold's healthcare projects and initiative highlights focused on practical outcomes and safer care delivery.",
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: "/project",
    },
    openGraph: {
        title: "Projects",
        description:
            "See Medikold's healthcare projects and initiative highlights focused on practical outcomes and safer care delivery.",
        url: "/project",
        type: "website",
    },
};

const projects = [
    { slug: "advanced-heart-surgery-center", img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1200&auto=format&fit=crop", cat: "Cardiology", title: "Advanced Heart Surgery Center" },
    { slug: "mri-diagnostic-imaging-lab", img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1200&auto=format&fit=crop", cat: "Technology", title: "MRI & Diagnostic Imaging Lab" },
    { slug: "childrens-wellness-center", img: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop", cat: "Pediatrics", title: "Children&apos;s Wellness Center" },
    { slug: "brain-and-spine-institute", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop", cat: "Neurology", title: "Brain & Spine Institute" },
    { slug: "cancer-treatment-center", img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop", cat: "Oncology", title: "Cancer Treatment Center" },
    { slug: "physical-therapy-and-rehab", img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1200&auto=format&fit=crop", cat: "Rehabilitation", title: "Physical Therapy & Rehab" },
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
                                            <a href={`/project/${p.slug}`}>
                                                <img src={p.img} alt={`${p.title.replace(/&apos;/g, "'")} project preview`} />
                                            </a>
                                            <div className="project-overlay">
                                                <a href={`/project/${p.slug}`} className="project-link">
                                                    <i className="fa-regular fa-angle-right"></i>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="project-content">
                                            <span className="project-cat">{p.cat}</span>
                                            <h4><a href={`/project/${p.slug}`} dangerouslySetInnerHTML={{ __html: p.title }}></a></h4>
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
