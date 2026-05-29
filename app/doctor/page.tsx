import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import { DOCTOR_PROFILES } from "@/lib/doctors";
import {
    generateBreadcrumbSchema,
    generateItemListSchema,
    generateWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
    title: "Doctor Profile",
    description:
        "Explore the doctor profile available on Medikold for consultation support and specialist guidance.",
    alternates: {
        canonical: "/doctor",
    },
    openGraph: {
        title: "Doctor Profile",
        description:
            "View the available doctor profile and consultation details.",
        url: "/doctor",
        type: "website",
    },
};

export default function DoctorPage() {
    const doctor = DOCTOR_PROFILES[0];
    const canonicalUrl = `${BUSINESS_URL}/doctor`;
    const breadcrumbSchema = generateBreadcrumbSchema([
        { label: "Home", url: BUSINESS_URL },
        { label: "Doctor", url: canonicalUrl },
    ]);
    const collectionPageSchema = generateWebPageSchema({
        name: "Doctor Profile",
        url: canonicalUrl,
        description: metadata.description as string,
        pageType: "CollectionPage",
        isPartOf: {
            name: BUSINESS_NAME,
            url: BUSINESS_URL,
        },
    });
    const doctorItemListSchema = generateItemListSchema(
        "Medikold Consultation Specialists",
        DOCTOR_PROFILES.map((profile) => ({
            name: profile.name,
            url: `${BUSINESS_URL}/doctor/${profile.slug}`,
            description: profile.description,
            image: profile.image,
        }))
    );

    return (
        <PageShell>
            <main>
                <SchemaScript
                    id="doctor-listing-schema"
                    schema={[breadcrumbSchema, collectionPageSchema, doctorItemListSchema]}
                />
                <Breadcrumb
                    title="Doctor Profile"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Doctor" },
                    ]}
                    bgImage={doctor.coverImage}
                />

                {/* Team area start */}
                <section className="team-area section-space">
                    <div className="container">
                        <div className="row section-title-spacing justify-content-center">
                            <div className="col-xxl-7 col-xl-8 col-lg-8">
                                <div className="section-title-wrapper-2 text-center">
                                    <span className="section-subtitle-2 mb-15">Doctor Profile</span>
                                    <h2 className="section-title">Available Consultation Specialist</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row gy-5 justify-content-center">
                            <div className="col-xxl-5 col-xl-6 col-lg-7 col-md-10">
                                <div className="team-item">
                                    <div className="team-thumb w-img">
                                        <Link href={`/doctor/${doctor.slug}`}>
                                            <img src={doctor.image} alt={doctor.name} />
                                        </Link>
                                    </div>
                                    <div className="team-content">
                                        <h4>
                                            <Link href={`/doctor/${doctor.slug}`}>{doctor.name}</Link>
                                        </h4>
                                        <span>{doctor.role}</span>
                                        <p className="mt-3 mb-0">{doctor.credentials}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Team area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
