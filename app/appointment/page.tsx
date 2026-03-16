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
                                            <div className="col-lg-12">
                                                <div className="contact__select mb-20">
                                                    <select>
                                                        <option value="">Select Service</option>
                                                        <option>Injections at home</option>
                                                        <option>Dressing at home</option>
                                                        <option>Post OP dressing at home</option>
                                                        <option>Wound care</option>
                                                        <option>Fracture care</option>
                                                        <option>Stroke/ Paralysis care</option>
                                                        <option>Cardiac care</option>
                                                        <option>Cancer/ oncology care</option>
                                                        <option>Rules tube feeding care</option>
                                                        <option>Eye care</option>
                                                        <option>Burn care</option>
                                                        <option>Post transplant care</option>
                                                        <option>Urinary catheter care, changing, new placement</option>
                                                        <option>Post knee replacement care</option>
                                                        <option>Colostomy care</option>
                                                        <option>Urostomy care</option>
                                                        <option>Diabetic care</option>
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
