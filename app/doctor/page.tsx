import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

const doctors = [
    { name: "William K. Diaz", role: "Cardiologist", img: "user-01.jpg" },
    { name: "Alexsia Jorgina", role: "Neurologist", img: "user-02.jpg" },
    { name: "David R. Trapp", role: "Orthopedic", img: "user-03.jpg" },
    { name: "Jesse M. Hunt", role: "Pediatrician", img: "user-04.jpg" },
    { name: "Sandra P. Moore", role: "Dermatologist", img: "user-05.jpg" },
    { name: "Roberto C. Silva", role: "Surgeon", img: "user-06.jpg" },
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
                                            <a href="/doctor-details">
                                                <img src={`/assets/imgs/user/${doc.img}`} alt={doc.name} />
                                            </a>
                                        </div>
                                        <div className="team-content">
                                            <h4><a href="/doctor-details">{doc.name}</a></h4>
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
