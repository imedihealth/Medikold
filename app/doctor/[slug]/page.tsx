import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";

type DoctorSlugPageProps = {
    params: {
        slug: string;
    };
};

function formatDoctorName(slug: string) {
    const cleaned = decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");

    return cleaned.startsWith("Dr ") ? cleaned.replace("Dr ", "Dr. ") : cleaned;
}

export default function DoctorSlugPage({ params }: DoctorSlugPageProps) {
    const doctorName = formatDoctorName(params.slug);

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title={doctorName}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Doctor", href: "/doctor" },
                        { label: doctorName },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="doctor-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <div className="doctor-details-thumb w-img">
                                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop" alt={doctorName} className="w-full object-cover rounded-xl" />
                                </div>
                            </div>
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="doctor-details-content">
                                    <h2 className="doctor-name">{doctorName}</h2>
                                    <span className="doctor-designation">Home Consultation Specialist</span>
                                    <p className="mt-20">{doctorName} provides personalized, evidence-based care with a strong focus on patient education, preventive medicine, and continuity of treatment at home.</p>
                                    <p>Appointments are available for both routine follow-up and urgent consultation based on case priority.</p>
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
