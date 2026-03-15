import Link from "next/link";
import { ModernNavbar } from "./ModernNavbar";
import Footer from "./Footer";
import RouteTransition from "./RouteTransition";

interface PageShellProps {
    children: React.ReactNode;
    headerVariant?: "transparent" | "solid";
}

export default function PageShell({ children, headerVariant = "solid" }: PageShellProps) {
    return (
        <>
            <a href="#page-content" className="skip-link">Skip to content</a>
            {/* preloader start */}
            <div id="preloader">
                <div className="bd-loader-inner">
                    <div className="bd-loader">
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                        <span className="bd-loader-item"></span>
                    </div>
                </div>
            </div>
            {/* preloader end */}

            {/* Back to top start */}
            <div className="backtotop-wrap cursor-pointer">
                <svg className="backtotop-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
                    <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
                </svg>
            </div>
            {/* Back to top end */}

            {/* search area start */}
            <div className="df-search-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="df-search-form">
                                <div className="df-search-close text-center mb-20">
                                    <button className="df-search-close-btn df-search-close-btn" aria-label="Close search"></button>
                                </div>
                                <form action="#">
                                    <div className="df-search-input mb-10">
                                        <input type="text" placeholder="Search for product..." aria-label="Search for product" />
                                        <button type="submit" aria-label="Submit search"><i className="flaticon-search-1"></i></button>
                                    </div>
                                    <div className="df-search-category">
                                        <span>Search by : </span>
                                        <Link href="/blog">Healthline, </Link>
                                        <Link href="/blog">COVID-19, </Link>
                                        <Link href="/blog">Surgery, </Link>
                                        <Link href="/blog">Surgeon, </Link>
                                        <Link href="/blog">Medical research</Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="body-overlay"></div>
            {/* search area end */}

            {/* Offcanvas area start */}
            <div className="fix">
                <div className="offcanvas__info">
                    <div className="offcanvas__wrapper">
                        <div className="offcanvas__content">
                            <div className="offcanvas__top mb-40 d-flex justify-content-between align-items-center">
                                <div className="offcanvas__logo">
                                    <Link href="/" className="flex items-center gap-3 group flex-shrink-0" style={{ textDecoration: 'none' }}>
                                        {/* Logo Image Container */}
                                        <div className="relative w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                                            <img 
                                                src="https://medikold.com/wp-content/uploads/2020/10/medikold.png" 
                                                alt="Medikold Logo" 
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        {/* Brand Name */}
                                        <span className="text-[20px] font-bold tracking-tight text-white font-sans">
                                            Medi<span className="text-[#4B55FB]">kold</span>
                                        </span>
                                    </Link>
                                </div>
                                <div className="offcanvas__close">
                                    <button aria-label="Close sidebar">
                                        <i className="fal fa-times"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="offcanvas__search mb-25">
                                <form action="#">
                                    <input type="text" placeholder="What are you searching for?" aria-label="What are you searching for?" />
                                    <button type="submit" aria-label="Submit search"><i className="far fa-search"></i></button>
                                </form>
                            </div>
                            <div className="mobile-menu fix mb-40"></div>
                            <div className="offcanvas__contact mt-30 mb-20">
                                <h4>Contact Info</h4>
                                <ul>
                                    <li className="d-flex align-items-center">
                                        <div className="offcanvas__contact-icon mr-15">
                                            <i className="fal fa-map-marker-alt"></i>
                                        </div>
                                        <div className="offcanvas__contact-text">
                                            <a target="_blank" href="https://www.google.com/maps/place/Dhaka/@23.7806207,90.3492859,12z" rel="noreferrer">
                                                12/A, Mirnada City Tower, NYC
                                            </a>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-center">
                                        <div className="offcanvas__contact-icon mr-15">
                                            <i className="far fa-phone"></i>
                                        </div>
                                        <div className="offcanvas__contact-text">
                                            <a href="tel:+088889797697">+088889797697</a>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-center">
                                        <div className="offcanvas__contact-icon mr-15">
                                            <i className="fal fa-envelope"></i>
                                        </div>
                                        <div className="offcanvas__contact-text">
                                            <a href="mailto:support@mail.com"><span>support@mail.com</span></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="offcanvas__social">
                                <ul>
                                    <li><a href="https://www.facebook.com" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a></li>
                                    <li><a href="https://www.x.com" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></a></li>
                                    <li><a href="https://www.youtube.com" target="_blank" rel="noreferrer"><i className="fab fa-youtube"></i></a></li>
                                    <li><a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="offcanvas__overlay"></div>
            <div className="offcanvas__overlay-white"></div>
            {/* Offcanvas area end */}

            <ModernNavbar />

            <div id="page-content" tabIndex={-1}>
                <RouteTransition>{children}</RouteTransition>
            </div>

            <Footer />
        </>
    );
}
