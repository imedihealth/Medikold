import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export const metadata: Metadata = {
    title: "Doctors",
    description:
        "Explore Medikold's doctor network for at-home consultations and specialist support in Jodhpur.",
    alternates: {
        canonical: "/doctor",
    },
    openGraph: {
        title: "Doctors",
        description:
            "Explore Medikold's doctor network for at-home consultations and specialist support in Jodhpur.",
        url: "/doctor",
        type: "website",
    },
};

const doctors = [
    { slug: "dr-rajan-mehta", name: "Dr. Rajan Mehta", role: "Cardiologist", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop" },
    { slug: "dr-priya-sharma", name: "Dr. Priya Sharma", role: "General Physician", img: "https://images.unsplash.com/photo-1594824432257-f679e95ce3a6?q=80&w=600&auto=format&fit=crop" },
    { slug: "dr-arvind-kumar", name: "Dr. Arvind Kumar", role: "Orthopedic Surgeon", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop" },
    { slug: "dr-kavya-iyer", name: "Dr. Kavya Iyer", role: "Pediatrician", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop" },
    { slug: "dr-sunita-rathore", name: "Dr. Sunita Rathore", role: "Dermatologist", img: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?q=80&w=600&auto=format&fit=crop" },
    { slug: "dr-harpreet-singh", name: "Dr. Harpreet Singh", role: "General Surgeon", img: "https://images.unsplash.com/photo-1612276529731-4b21494e6d71?q=80&w=600&auto=format&fit=crop" },
];

export default function DoctorPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Our Doctors"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Doctor" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Team area start */}
                <section className="team-area section-space">
                    <div className="container">
                        <div className="row section-title-spacing justify-content-center">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="section-title-wrapper-2 text-center">
                                    <span className="section-subtitle-2 mb-15">Our Team</span>
                                    <h2 className="section-title">Meet Our Expert Doctors</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row gy-5">
                            {doctors.map((doc, i) => (
                                <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6" key={i}>
                                    <div className="team-item">
                                        <div className="team-thumb w-img">
                                            <a href={`/doctor/${doc.slug}`}>
                                                <img src={doc.img} alt={doc.name} />
                                            </a>
                                        </div>
                                        <div className="team-content">
                                            <h4><a href={`/doctor/${doc.slug}`}>{doc.name}</a></h4>
                                            <span>{doc.role}</span>
                                            <div className="team-social">
                                                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                                                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                                                <a href="#"><i className="fa-brands fa-instagram"></i></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                {/* Team area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
