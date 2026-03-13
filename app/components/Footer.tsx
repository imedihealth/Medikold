import Link from "next/link";

export default function Footer() {
    return (
        <footer>
            <div className="bg-bg-2 py-20 text-text-4">
                <div className="container mx-auto px-4 max-w-[1620px]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 gap-y-16 lg:gap-8">
                        
                        {/* Column 1 */}
                        <div className="lg:col-span-4">
                            <div className="mb-10 lg:mb-0">
                                <div className="mb-8">
                                    <Link href="/">
                                        <img src="/assets/imgs/logo/logo-white.svg" alt="logo" className="h-10" />
                                    </Link>
                                </div>
                                <p className="text-text-3 font-medium mb-8 pr-4">
                                    It helps designers plan out where the content will sit, the content to be written and approved.
                                </p>
                                
                                <div className="flex items-start gap-4">
                                    <div className="text-theme-secondary flex-shrink-0">
                                        <svg width="36" height="33" viewBox="0 0 36 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M33.3525 8.27969L28.1441 29.1907C27.7732 30.7516 26.3823 31.8335 24.7749 31.8335H4.4667C2.13296 31.8335 0.463822 29.546 1.1593 27.305L7.66595 6.40966C8.11415 4.95687 9.45877 3.95215 10.9734 3.95215H29.9833C31.4516 3.95215 32.6725 4.84856 33.1826 6.08498C33.4762 6.74955 33.538 7.50692 33.3525 8.27969Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" />
                                            <path d="M24.1895 31.8329H31.5771C33.5708 31.8329 35.1318 30.1482 34.9927 28.1545L33.4626 7.10449" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M14.4199 7.69318L16.0273 1.0166" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24.7734 7.70752L26.2262 1" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M11.3594 16.3779H23.7236" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9.81445 22.5596H22.1787" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white text-xl font-bold mb-2">Opening Hours</h4>
                                        <p className="text-text-3 font-medium m-0">Mon – Sat 8:00 – 17:30<br/>Sunday – CLOSED</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="lg:col-span-2">
                            <div>
                                <h4 className="text-white text-2xl font-bold mb-8 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-theme-secondary">Quick Link</h4>
                                <ul className="flex flex-col gap-3">
                                    <li><Link href="/" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Home</Link></li>
                                    <li><Link href="/about" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">About</Link></li>
                                    <li><Link href="/service" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Service</Link></li>
                                    <li><Link href="/project" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Portfolio</Link></li>
                                    <li><Link href="/blog" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">News</Link></li>
                                    <li><Link href="/contact" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Contact</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div className="lg:col-span-3">
                            <div>
                                <h4 className="text-white text-2xl font-bold mb-8 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-theme-secondary">Support Desk</h4>
                                <ul className="flex flex-col gap-3">
                                    <li><Link href="/doctor" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Teams</Link></li>
                                    <li><Link href="/doctor" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Careers</Link></li>
                                    <li><Link href="/about" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">How its work</Link></li>
                                    <li><Link href="/contact" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Feedback</Link></li>
                                    <li><Link href="/service" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Technology</Link></li>
                                    <li><Link href="/contact" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">Privacy policy</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* Column 4 */}
                        <div className="lg:col-span-3">
                            <div>
                                <h4 className="text-white text-2xl font-bold mb-8 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-theme-secondary">Contact Info</h4>
                                <div className="flex flex-col gap-5 mb-8">
                                    <div className="flex items-start gap-4">
                                        <div className="text-theme-secondary mt-1">
                                            <i className="fa-solid fa-location-dot"></i>
                                        </div>
                                        <div>
                                            <a target="_blank" href="https://www.google.com/maps" rel="noreferrer" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">
                                                711-2880 Nulla St.
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="text-theme-secondary mt-1">
                                            <i className="fa-solid fa-envelope"></i>
                                        </div>
                                        <div>
                                            <a href="mailto:example@gmail.com" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">
                                                example@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="text-theme-secondary mt-1">
                                            <i className="fa-solid fa-phone"></i>
                                        </div>
                                        <div>
                                            <a href="tel:+96474244763" className="text-text-3 hover:text-theme-secondary transition-colors font-medium">
                                                +964 742 44 763
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-[45px] h-[45px] rounded-full bg-white/5 text-white hover:bg-theme-secondary hover:text-white transition-all"><i className="fa-brands fa-facebook-f"></i></a>
                                    <a href="https://www.x.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-[45px] h-[45px] rounded-full bg-white/5 text-white hover:bg-theme-secondary hover:text-white transition-all"><i className="fa-brands fa-twitter"></i></a>
                                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-[45px] h-[45px] rounded-full bg-white/5 text-white hover:bg-theme-secondary hover:text-white transition-all"><i className="fa-brands fa-linkedin-in"></i></a>
                                    <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-[45px] h-[45px] rounded-full bg-white/5 text-white hover:bg-theme-secondary hover:text-white transition-all"><i className="fa-brands fa-instagram"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Copyright Bottom */}
            <div className="bg-theme-primary py-6">
                <div className="container mx-auto px-4 max-w-[1620px]">
                    <div className="text-center">
                        <p className="text-white font-medium m-0">
                            © All Copyright {new Date().getFullYear()} by <Link href="/" className="font-bold hover:text-theme-secondary transition-colors">Meditek</Link>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
