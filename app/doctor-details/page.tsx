import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export default function DoctorDetailsPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Doctor Details"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Doctor" },
                        { label: "Doctor Details" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Doctor details area start */}
                <section className="doctor-details-area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-4 col-xl-4 col-lg-4">
                                <div className="doctor-details-thumb w-img">
                                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop" alt="Doctor" className="w-full object-cover rounded-xl" />
                                </div>
                                <div className="doctor-details-info mt-30">
                                    <ul>
                                        <li className="d-flex justify-content-between">
                                            <span>Name</span>
                                            <span>William K. Diaz</span>
                                        </li>
                                        <li className="d-flex justify-content-between">
                                            <span>Specialty</span>
                                            <span>Cardiologist</span>
                                        </li>
                                        <li className="d-flex justify-content-between">
                                            <span>Experience</span>
                                            <span>12+ Years</span>
                                        </li>
                                        <li className="d-flex justify-content-between">
                                            <span>Phone</span>
                                            <span><a href="tel:+380961381876">+38 096 138 1876</a></span>
                                        </li>
                                        <li className="d-flex justify-content-between">
                                            <span>Email</span>
                                            <span><a href="mailto:wkdiaz@medikold.com">wkdiaz@medikold.com</a></span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="doctor-details-social mt-20">
                                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                                    <a href="#"><i className="fa-brands fa-instagram"></i></a>
                                </div>
                            </div>
                            <div className="col-xxl-8 col-xl-8 col-lg-8">
                                <div className="doctor-details-content">
                                    <h2 className="doctor-name">Dr. William K. Diaz</h2>
                                    <span className="doctor-designation">Cardiologist | Heart Specialist</span>
                                    <p className="mt-20">Dr. William K. Diaz is a board-certified cardiologist dedicated to providing compassionate, evidence-based care for patients with complex cardiovascular conditions. With over a decade of clinical experience, he specializes in the diagnosis, treatment, and ongoing management of heart disease.</p>
                                    <p>His patient-centered approach ensures that each treatment plan is tailored to the individual's unique needs, emphasizing preventive strategies, advanced diagnostics, and long-term health optimization.</p>

                                    <div className="doctor-education mt-40">
                                        <h4>Education</h4>
                                        <ul className="mt-20">
                                            <li>
                                                <div className="edu-item d-flex align-items-start gap-3">
                                                    <span className="edu-year">2008</span>
                                                    <div>
                                                        <h6>MBBS — Johns Hopkins University</h6>
                                                        <p>Baltimore, Maryland, USA</p>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="edu-item d-flex align-items-start gap-3">
                                                    <span className="edu-year">2012</span>
                                                    <div>
                                                        <h6>MD Cardiology — Harvard Medical School</h6>
                                                        <p>Boston, Massachusetts, USA</p>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="doctor-expertise mt-40">
                                        <h4>Areas of Expertise</h4>
                                        <div className="row gy-3 mt-10">
                                            {[
                                                "Interventional Cardiology",
                                                "Heart Failure Management",
                                                "Hypertension Treatment",
                                                "Cardiac Imaging",
                                                "Electrophysiology",
                                                "Preventive Cardiology",
                                            ].map((skill, i) => (
                                                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6" key={i}>
                                                    <div className="expertise-item d-flex align-items-center gap-2">
                                                        <i className="fa-regular fa-check"></i>
                                                        <span>{skill}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="appointment-btn mt-40">
                                        <a href="/appointment" className="fill-btn">
                                            <span className="fill-btn-inner">
                                                <span className="fill-btn-normal">Book Appointment<i className="fa-regular fa-angle-right"></i></span>
                                                <span className="fill-btn-hover">Book Appointment<i className="fa-regular fa-angle-right"></i></span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Doctor details area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
