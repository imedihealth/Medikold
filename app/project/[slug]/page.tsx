import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";
import { buildPageMetadata } from "@/lib/seo-metadata";

type ProjectSlugPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

const PROJECT_ENTRIES = [
    { slug: "advanced-heart-surgery-center", name: "Advanced Heart Surgery Center" },
    { slug: "mri-diagnostic-imaging-lab", name: "MRI & Diagnostic Imaging Lab" },
    { slug: "childrens-wellness-center", name: "Children's Wellness Center" },
    { slug: "brain-and-spine-institute", name: "Brain & Spine Institute" },
    { slug: "cancer-treatment-center", name: "Cancer Treatment Center" },
    { slug: "physical-therapy-and-rehab", name: "Physical Therapy & Rehab" },
];

const PROJECT_BY_SLUG = new Map(
    PROJECT_ENTRIES.map((entry) => [entry.slug, entry])
);

export const dynamicParams = false;

export function generateStaticParams() {
    return PROJECT_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

function formatSlug(slug: string) {
    return decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export async function generateMetadata({ params }: ProjectSlugPageProps): Promise<Metadata> {
    const { slug } = await params;
    const matchedProject = PROJECT_BY_SLUG.get(slug);
    const projectName = matchedProject?.name ?? formatSlug(slug);
    const description = `Explore ${projectName} and how Medikold delivers practical healthcare impact for families in Jodhpur.`;

    return buildPageMetadata({
        title: projectName,
        description,
        canonicalPath: `/project/${slug}`,
        ogType: "article",
        robots: {
            index: false,
            follow: true,
        },
    });
}

export default async function ProjectSlugPage({ params }: ProjectSlugPageProps) {
    const { slug } = await params;
    const matchedProject = PROJECT_BY_SLUG.get(slug);

    if (!matchedProject) {
        notFound();
    }

    const projectName = matchedProject.name;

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
