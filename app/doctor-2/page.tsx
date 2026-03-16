import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

const doctors = [
    { name: "William K. Diaz", role: "Cardiologist", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop", exp: "12 Years" },
    { name: "Alexsia Jorgina", role: "Neurologist", img: "https://images.unsplash.com/photo-1594824432257-f679e95ce3a6?q=80&w=600&auto=format&fit=crop", exp: "9 Years" },
    { name: "David R. Trapp", role: "Orthopedic", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop", exp: "15 Years" },
    { name: "Jesse M. Hunt", role: "Pediatrician", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop", exp: "7 Years" },
];

export default function Doctor2Page() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Doctor v2"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Doctor v2" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Team area start (alternate layout) */}
                <section className="team-area section-space">
                    <div className="container">
                        <div className="row section-title-spacing justify-content-center">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="section-title-wrapper-2 text-center">
                                    <span className="section-subtitle-2 mb-15">Our Team</span>
                                    <h2 className="section-title">Our Medical Specialists</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row gy-5">
                            {doctors.map((doc, i) => (
                                <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6" key={i}>
                                    <div className="team-item-2">
                                        <div className="team-thumb w-img">
                                            <a href="/doctor-details">
                                                <img src={doc.img} alt={doc.name} />
                                            </a>
                                            <div className="team-overlay">
                                                <div className="team-overlay-content text-center">
                                                    <div className="team-social">
                                                        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                                                        <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                                        <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="team-content text-center">
                                            <h4><a href="/doctor-details">{doc.name}</a></h4>
                                            <span>{doc.role}</span>
                                            <p>Experience: {doc.exp}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                {/* Team area end */}

                {/* Brand area start */}
                <div className="brand-area section-space-bottom">
                    <div className="container">
                        <div className="brand-grid">
                            {[
                                { name: "BTL", logo: "https://www.btlnet.com/btl-logo.png" },
                                { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
                                { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
                                { name: "EMA Aesthetics", logo: "https://a.mktgcdn.com/p/kOemiEWzfkfLGBlRk-iIDjIud-rWSsixJpzT6YcVXEc/308x308.jpg" }
                            ].map((brand, i) => (
                                <div className="brand-item" key={i}>
                                    <div className="brand-thumb">
                                        <img src={brand.logo} alt={brand.name} className="max-w-[120px] object-contain" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Brand area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
