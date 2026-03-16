import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function ContactPage() {
    return (
        <PageShell>
            <main className="bg-white">
                {/* --- Hero Header with Image --- */}
                <section className="relative h-[450px] md:h-[550px] flex items-center overflow-hidden">
                    {/* Background Image Overlay */}
                    <div className="absolute inset-0 z-0">
                        <img 
                            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2070" 
                            alt="Medical Contact Header" 
                            className="w-full h-full object-cover"
                        />
                        {/* Gradient Overlay for Text Readability */}
                        <div className="absolute inset-0 bg-gradient-to-r from-theme-secondary/90 to-theme-secondary/40"></div>
                    </div>

                    <div className="container mx-auto px-4 z-10 relative">
                        <div className="max-w-3xl">
                            <span className="inline-block py-1 px-4 mb-6 text-sm font-bold text-white bg-theme-primary rounded-full uppercase tracking-widest animate-fade-in">
                                24/7 Medical Support
                            </span>
                            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                                Get in Touch <br /> with <span className="text-theme-primary">Medikold.</span>
                            </h1>
                            <p className="text-xl text-white/90 mb-8 max-w-xl leading-relaxed">
                                Our dedicated team is standing by to assist with your medical inquiries, 
                                appointment scheduling, and urgent healthcare needs.
                            </p>
                            
                            {/* Integrated Breadcrumb with Glass effect */}
                            <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl">
                                <Breadcrumb
                                    title="" // Title hidden here as it's in the H1 above
                                    items={[
                                        { label: "Home", href: "/" },
                                        { label: "Contact Us" },
                                    ]}
                                    className="text-white m-0"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- Info Cards Section --- */}
                <div className="py-24 relative -mt-16 z-20">
                    <div className="container mx-auto px-4 max-w-[1620px]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Location */}
                            <div className="bg-white p-10 lg:p-12 text-center rounded-3xl group hover:bg-theme-secondary transition-all duration-500 hover:-translate-y-2 shadow-xl border border-gray-50">
                                <div className="w-20 h-20 mx-auto rounded-2xl bg-bg-1 flex items-center justify-center text-theme-primary text-3xl mb-8 group-hover:bg-theme-primary group-hover:text-white transition-all duration-500 shadow-sm rotate-3 group-hover:rotate-0">
                                    <i className="fa-light fa-location-dot"></i>
                                </div>
                                <h4 className="text-2xl font-bold text-common-heading mb-4 group-hover:text-white transition-colors">Our Location</h4>
                                <p className="text-lg text-text-body group-hover:text-white/80 transition-colors">
                                    House #5, Street Number #98, <br/> Brasilia, 70000-000, Brazil.
                                </p>
                            </div>
                            
                            {/* Email */}
                            <div className="bg-white p-10 lg:p-12 text-center rounded-3xl group hover:bg-theme-secondary transition-all duration-500 hover:-translate-y-2 shadow-xl border border-gray-50">
                                <div className="w-20 h-20 mx-auto rounded-2xl bg-bg-1 flex items-center justify-center text-theme-primary text-3xl mb-8 group-hover:bg-theme-primary group-hover:text-white transition-all duration-500 shadow-sm -rotate-3 group-hover:rotate-0">
                                    <i className="fa-light fa-envelope"></i>
                                </div>
                                <h4 className="text-2xl font-bold text-common-heading mb-4 group-hover:text-white transition-colors">Email Address</h4>
                                <div className="flex flex-col gap-1 text-lg text-text-body group-hover:text-white/80 transition-colors">
                                    <a href="mailto:contact@medikold.com" className="hover:text-theme-primary group-hover:hover:text-white">contact@medikold.com</a>
                                    <a href="mailto:support@medikold.com" className="hover:text-theme-primary group-hover:hover:text-white">support@medikold.com</a>
                                </div>
                            </div>
                            
                            {/* Phone */}
                            <div className="bg-white p-10 lg:p-12 text-center rounded-3xl group hover:bg-theme-secondary transition-all duration-500 hover:-translate-y-2 shadow-xl border border-gray-50">
                                <div className="w-20 h-20 mx-auto rounded-2xl bg-bg-1 flex items-center justify-center text-theme-primary text-3xl mb-8 group-hover:bg-theme-primary group-hover:text-white transition-all duration-500 shadow-sm rotate-3 group-hover:rotate-0">
                                    <i className="fa-thin fa-phone"></i>
                                </div>
                                <h4 className="text-2xl font-bold text-common-heading mb-4 group-hover:text-white transition-colors">Phone Number</h4>
                                <div className="flex flex-col gap-1 text-lg text-text-body group-hover:text-white/80 transition-colors">
                                    <a href="tel:+380961381876" className="hover:text-theme-primary group-hover:hover:text-white">+380 (96) 138 1876</a>
                                    <a href="tel:+380961381877" className="hover:text-theme-primary group-hover:hover:text-white">+380 (96) 138 1877</a>
                                </div>
                            </div>
                        </div>

                        {/* --- Map and Form Section --- */}
                        <div className="mt-24 p-8 md:p-16 bg-bg-1 rounded-[50px] border border-gray-100 shadow-inner">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-start">
                                {/* Form */}
                                <div className="order-2 xl:order-1">
                                    <div className="mb-12">
                                        <h3 className="text-4xl font-extrabold text-common-heading mb-4">Send a Message</h3>
                                        <div className="w-20 h-1.5 bg-theme-primary rounded-full"></div>
                                    </div>
                                    <form action="#" className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <input type="text" placeholder="Full Name*" className="w-full h-[65px] px-6 rounded-2xl border-none outline-none focus:ring-2 ring-theme-primary bg-white shadow-sm" required />
                                            <input type="email" placeholder="Email Address*" className="w-full h-[65px] px-6 rounded-2xl border-none outline-none focus:ring-2 ring-theme-primary bg-white shadow-sm" required />
                                            <input type="tel" placeholder="Phone Number" className="w-full h-[65px] px-6 rounded-2xl border-none outline-none focus:ring-2 ring-theme-primary bg-white shadow-sm" />
                                            <select className="w-full h-[65px] px-6 rounded-2xl border-none outline-none focus:ring-2 ring-theme-primary bg-white shadow-sm text-text-body appearance-none">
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
                                        <textarea placeholder="How can we help you?" className="w-full h-[180px] p-6 rounded-2xl border-none outline-none focus:ring-2 ring-theme-primary bg-white shadow-sm resize-none"></textarea>
                                        <button className="w-full md:w-auto px-12 py-5 bg-theme-primary text-white font-bold rounded-2xl hover:bg-theme-secondary transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg flex items-center justify-center gap-3" type="submit">
                                            Send Now <i className="fa-regular fa-paper-plane"></i>
                                        </button>
                                    </form>
                                </div>

                                {/* Map Overlay */}
                                <div className="order-1 xl:order-2 h-full min-h-[500px] rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white relative group">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15356.541334690412!2d-47.9292!3d-15.7801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a3bb94086433b%3A0x67399f9111867180!2sBras%C3%ADlia%2C%20Federal%20District%2C%20Brazil!5e0!3m2!1sen!2sus!4v1700000000000"
                                        className="w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                                        loading="lazy"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter & Brands */}
                <div className="pb-24">
                   <Newsletter />
                </div>
            </main>
        </PageShell>
    );
}