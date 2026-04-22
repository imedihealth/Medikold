import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import { DOCTOR_PROFILES } from "@/lib/doctors";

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

    return (
        <PageShell>
            <main>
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
