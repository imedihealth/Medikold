import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";

type ProjectSlugPageProps = {
    params: {
        slug: string;
    };
};

function formatSlug(slug: string) {
    return decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export default function ProjectSlugPage({ params }: ProjectSlugPageProps) {
    const projectName = formatSlug(params.slug);

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title={projectName}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Project", href: "/project" },
                        { label: projectName },
                    ]}
                />

                <section className="project-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="project-details-thumb w-img mb-40">
                                    <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1200&auto=format&fit=crop" alt={`${projectName} overview`} />
                                </div>
                                <div className="project-details-content">
                                    <h2 className="mb-20">{projectName}</h2>
                                    <p>This page outlines project goals, execution approach, and expected outcomes for our healthcare initiatives.</p>
                                    <p className="mt-20">Project documentation is maintained with a focus on quality standards, patient impact, and operational safety.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Newsletter />
            </main>
        </PageShell>
    );
}
