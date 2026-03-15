import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function ContactPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Contact"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Contact" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Contact area start */}
                <div className="py-28 md:py-[120px] bg-white">
                    <div className="container mx-auto px-4 max-w-7xl">
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Location */}
                            <div className="bg-bg-1 p-10 lg:p-12 text-center rounded-2xl group hover:bg-theme-secondary hover:text-white transition-colors duration-300">
                                <div className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center text-theme-primary text-3xl mb-8 group-hover:bg-theme-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                                    <i className="fa-light fa-location-dot"></i>
                                </div>
                                <h4 className="text-2xl font-bold text-common-heading mb-4 group-hover:text-white transition-colors duration-300">Our Location</h4>
                                <p className="text-lg text-text-body m-0 group-hover:text-white/90 transition-colors duration-300">
                                    <a href="#" className="hover:text-theme-primary group-hover:hover:text-white">House #5, Street Number #98, brasilia- 70000-000, Brazil.</a>
                                </p>
                            </div>
                            
                            {/* Email */}
                            <div className="bg-bg-1 p-10 lg:p-12 text-center rounded-2xl group hover:bg-theme-secondary hover:text-white transition-colors duration-300">
                                <div className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center text-theme-primary text-3xl mb-8 group-hover:bg-theme-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                                    <i className="fa-light fa-envelope"></i>
                                </div>
                                <h4 className="text-2xl font-bold text-common-heading mb-4 group-hover:text-white transition-colors duration-300">Our Email Address</h4>
                                <div className="flex flex-col gap-2 text-lg text-text-body group-hover:text-white/90 transition-colors duration-300">
                                    <a href="mailto:contact@medikold.com" className="hover:text-theme-primary group-hover:hover:text-white">contact@medikold.com</a>
                                    <a href="mailto:support@medikold.com" className="hover:text-theme-primary group-hover:hover:text-white">support@medikold.com</a>
                                </div>
                            </div>
                            
                            {/* Phone */}
                            <div className="bg-bg-1 p-10 lg:p-12 text-center rounded-2xl group hover:bg-theme-secondary hover:text-white transition-colors duration-300">
                                <div className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center text-theme-primary text-3xl mb-8 group-hover:bg-theme-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                                    <i className="fa-thin fa-phone"></i>
                                </div>
                                <h4 className="text-2xl font-bold text-common-heading mb-4 group-hover:text-white transition-colors duration-300">Contact Phone Number</h4>
                                <div className="flex flex-col gap-2 text-lg text-text-body group-hover:text-white/90 transition-colors duration-300">
                                    <a href="tel:+380961381876" className="hover:text-theme-primary group-hover:hover:text-white">+380961381876</a>
                                    <a href="tel:+380961381877" className="hover:text-theme-primary group-hover:hover:text-white">+380961381877</a>
                                </div>
                            </div>
                        </div>

                        {/* Map and Form */}
                        <div className="mt-20 lg:mt-24 pt-20 lg:pt-24 border-t border-gray-100">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-16">
                                {/* Map */}
                                <div className="rounded-2xl overflow-hidden h-full min-h-[400px] xl:min-h-0 shadow-lg">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d4216.433331900906!2d90.36996032419312!3d23.83718617432321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1693682874850!5m2!1sen!2sbd"
                                        className="w-full h-full border-0"
                                        loading="lazy"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                                
                                {/* Form */}
                                <div>
                                    <form action="#" className="bg-white">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <input type="text" placeholder="Full Name*" className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1" />
                                            </div>
                                            <div>
                                                <input type="email" placeholder="Email Address*" className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1" />
                                            </div>
                                            <div>
                                                <input type="tel" placeholder="Phone Number" className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1" />
                                            </div>
                                            <div>
                                                <input type="date" className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 text-text-body" />
                                            </div>
                                            <div className="relative">
                                                <select className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 text-text-body appearance-none">
                                                    <option value="0">Pediatric Clinic</option>
                                                    <option value="2">Diagnosis Clinic</option>
                                                    <option value="3">Cardiac Clinic</option>
                                                    <option value="1">Medical Pharmacy</option>
                                                    <option value="1">Rehabilitation Therapy</option>
                                                    <option value="1">Laryngological Clinic</option>
                                                </select>
                                            </div>
                                            <div className="relative">
                                                <select className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 text-text-body appearance-none">
                                                    <option value="0">Choose Doctor</option>
                                                    <option value="2">Dr. Jalen Kothenbeutel</option>
                                                    <option value="3">Dr. Jade Dayal</option>
                                                    <option value="1">Dr. Zander Nishida</option>
                                                    <option value="1">Dr. Mattie Tellers</option>
                                                </select>
                                            </div>
                                            <div className="md:col-span-2">
                                                <textarea name="Message" placeholder="Your Message" className="w-full h-[150px] p-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 resize-none"></textarea>
                                            </div>
                                            <div className="md:col-span-2 mt-2">
                                                <button className="fill-btn" type="submit">
                                                    <span className="fill-btn-inner">
                                                        <span className="fill-btn-normal">send now<i className="fa-regular fa-angle-right ml-2"></i></span>
                                                        <span className="fill-btn-hover">send now<i className="fa-regular fa-angle-right ml-2"></i></span>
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
                {/* Contact area end */}

                {/* Brand area start */}
                <div className="py-20 border-t border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <div className="w-1/3 md:w-auto flex justify-center hover:opacity-100 transition-opacity" key={n}>
                                    <img src={`/assets/imgs/brand/brand-0${n}.png`} alt="" className="max-w-[120px] md:max-w-full" />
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
