import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export default function AppointmentPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Appointment"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Appointment" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Appointment area start */}
                <div
                    className="appointment-area-start include-bg section-space"
                    style={{ backgroundImage: "url('/assets/imgs/bg/appointment-bg.jpg')" }}
                >
                    <div className="container">
                        <div className="row">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="appointment-input-wrapper-2">
                                    <form action="#">
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <div className="contact__from-input">
                                                    <input type="text" placeholder="Full Name*" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="contact__from-input">
                                                    <input type="text" placeholder="Email Address*" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="contact__from-input">
                                                    <input type="tel" placeholder="Phone Number" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="contact__from-input">
                                                    <input type="date" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="contact__select mb-20">
                                                    <select>
                                                        <option value="0">Select Service</option>
                                                        <option value="1">Home Care Nursing</option>
                                                        <option value="2">Pharmacy Delivery</option>
                                                        <option value="3">Medical Equipment</option>
                                                        <option value="4">General Consultation</option>
                                                        <option value="5">Lab & Diagnostics</option>
                                                        <option value="6">Specialist Visit</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="contact__select mb-20">
                                                    <select>
                                                        <option value="0">Choose Doctor</option>
                                                        <option value="1">Dr. Rajan Mehta – Cardiology</option>
                                                        <option value="2">Dr. Priya Sharma – General Medicine</option>
                                                        <option value="3">Dr. Kavya Iyer – Pediatrics</option>
                                                        <option value="4">Dr. Harpreet Singh – Surgery</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="contact__from-input">
                                                    <textarea name="Message" placeholder="Your Message"></textarea>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <button className="fill-btn" type="submit">
                                                    <span className="fill-btn-inner">
                                                        <span className="fill-btn-normal">submit now</span>
                                                        <span className="fill-btn-hover">submit now</span>
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Appointment area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
