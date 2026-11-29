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
import { buildPageMetadata } from "@/lib/seo-metadata";

const DOCTOR_LIST_DESCRIPTION =
    "Read Dr. Ashish Kalla's professional profile, qualifications, medical registration, and clinical interests.";

export const metadata: Metadata = buildPageMetadata({
    title: "Doctor Profile",
    description: DOCTOR_LIST_DESCRIPTION,
    canonicalPath: "/doctor",
});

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
        description: DOCTOR_LIST_DESCRIPTION,
        pageType: "CollectionPage",
        isPartOf: {
            name: BUSINESS_NAME,
            url: BUSINESS_URL,
        },
    });
    const doctorItemListSchema = generateItemListSchema(
        "Doctor Profiles",
        DOCTOR_PROFILES.map((profile) => ({
            name: profile.name,
            url: `${BUSINESS_URL}/doctor/${profile.slug}`,
            description: profile.description,
            image: `${BUSINESS_URL}${profile.image}`,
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
                                    <h2 className="section-title">Dr. Ashish Kalla</h2>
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
                                        <ul className="mt-2 mb-0 text-sm list-none p-0 space-y-1">
                                            {doctor.leadershipRoles.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                        <p className="mt-3 mb-0">{doctor.credentials}</p>
                                        <p className="mt-2 mb-0 text-sm">Medical registration: {doctor.registrationNumber} · {doctor.registrationCouncil}, {doctor.registrationYear} · {doctor.registrationStatus}</p>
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
