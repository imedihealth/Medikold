export default function Home() {
  return (
    <>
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
                  <button className="df-search-close-btn df-search-close-btn"></button>
                </div>
                <form action="#">
                  <div className="df-search-input mb-10">
                    <input type="text" placeholder="Search for product..." />
                    <button type="submit"><i className="flaticon-search-1"></i></button>
                  </div>
                  <div className="df-search-category">
                    <span>Search by : </span>
                    <a href="#">Healthline, </a>
                    <a href="#">COVID-19, </a>
                    <a href="#">Surgery, </a>
                    <a href="#">Surgeon, </a>
                    <a href="#">Medical research</a>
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
                  <a href="/">
                    <img src="/assets/imgs/logo/logo-white.svg" alt="logo not found" />
                  </a>
                </div>
                <div className="offcanvas__close">
                  <button>
                    <i className="fal fa-times"></i>
                  </button>
                </div>
              </div>
              <div className="offcanvas__search mb-25">
                <form action="#">
                  <input type="text" placeholder="What are you searching for?" />
                  <button type="submit"><i className="far fa-search"></i></button>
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
                  <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                  <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas__overlay"></div>
      <div className="offcanvas__overlay-white"></div>
      {/* Offcanvas area end */}

      {/* Header area start */}
      <header>
        <div id="header-sticky" className="header-area header-2 header-transparent">
          <div className="container-fluid">
            <div className="mega-menu-wrapper">
              <div className="header-main">
                <div className="header-left">
                  <div className="header-logo">
                    <a href="/">
                      <img src="/assets/imgs/logo/logo.svg" alt="logo not found" />
                    </a>
                  </div>
                  <div className="mean__menu-wrapper d-none d-lg-block">
                    <div className="main-menu">
                      <nav id="mobile-menu">
                        <ul>
                          <li className="has-dropdown active menu-thumb">
                            <a href="/">Home</a>
                            <ul className="submenu has-homemenu">
                              <li>
                                <div className="homemenu-items">
                                  <div className="homemenu">
                                    <div className="homemenu-thumb">
                                      <img src="/assets/imgs/header/home-1.jpg" alt="img" />
                                      <div className="demo-button">
                                        <a href="/" className="theme-btn">Demo Page</a>
                                      </div>
                                    </div>
                                    <div className="homemenu-content text-center">
                                      <h4 className="homemenu-title">Home 01</h4>
                                    </div>
                                  </div>
                                  <div className="homemenu">
                                    <div className="homemenu-thumb mb-15">
                                      <img src="/assets/imgs/header/home-2.jpg" alt="img" />
                                      <div className="demo-button">
                                        <a href="#" className="theme-btn">Demo Page</a>
                                      </div>
                                    </div>
                                    <div className="homemenu-content text-center">
                                      <h4 className="homemenu-title">Home 02</h4>
                                    </div>
                                  </div>
                                  <div className="homemenu">
                                    <div className="homemenu-thumb mb-15">
                                      <img src="/assets/imgs/header/home-3.jpg" alt="img" />
                                      <div className="demo-button">
                                        <a href="#" className="theme-btn">Demo Page</a>
                                      </div>
                                    </div>
                                    <div className="homemenu-content text-center">
                                      <h4 className="homemenu-title">Home 03</h4>
                                    </div>
                                  </div>
                                  <div className="homemenu">
                                    <div className="homemenu-thumb mb-15">
                                      <img src="/assets/imgs/header/home-4.jpg" alt="img" />
                                      <div className="demo-button">
                                        <a href="#" className="theme-btn">Demo Page</a>
                                      </div>
                                    </div>
                                    <div className="homemenu-content text-center">
                                      <h4 className="homemenu-title">Home 04</h4>
                                    </div>
                                  </div>
                                </div>
                              </li>
                            </ul>
                          </li>
                          <li className="has-dropdown d-lg-none">
                            <a href="/">Home</a>
                            <ul className="submenu">
                              <li><a href="/">Medical Center</a></li>
                              <li><a href="#">Diagnostic Center</a></li>
                              <li><a href="#">Plastic Surgery</a></li>
                              <li><a href="#">Medical Shop</a></li>
                            </ul>
                          </li>
                          <li>
                            <a href="#">About</a>
                          </li>
                          <li className="has-dropdown">
                            <a href="#">Services</a>
                            <ul className="submenu">
                              <li><a href="#">Service</a></li>
                              <li><a href="#">Service Details</a></li>
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <a href="#">Pages</a>
                            <ul className="submenu">
                              <li><a href="#">Appointment</a></li>
                              <li className="has-dropdown">
                                <a href="#">Doctor</a>
                                <ul className="submenu">
                                  <li><a href="#">Doctor</a></li>
                                  <li><a href="#">Doctor v2</a></li>
                                  <li><a href="#">Doctor v3</a></li>
                                  <li><a href="#">Doctor Details</a></li>
                                </ul>
                              </li>
                              <li><a href="#">Project</a></li>
                              <li><a href="#">Project Details</a></li>
                              <li><a href="#">Product</a></li>
                              <li><a href="#">Product Details</a></li>
                              <li><a href="#">Wishlist</a></li>
                              <li><a href="#">Cart</a></li>
                              <li><a href="#">Checkout</a></li>
                              <li><a href="#">Error Page</a></li>
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <a href="#">Blog</a>
                            <ul className="submenu">
                              <li><a href="#">Blog Default</a></li>
                              <li><a href="#">Blog Grid</a></li>
                              <li><a href="#">Blog Details</a></li>
                            </ul>
                          </li>
                          <li>
                            <a href="#">Contact</a>
                          </li>
                        </ul>
                      </nav>
                      {/* for wp */}
                      <div className="header__hamburger ml-50 d-none">
                        <button type="button" className="hamburger-btn offcanvas-open-btn">
                          <span>01</span>
                          <span>01</span>
                          <span>01</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="header-right d-flex justify-content-end">
                  <div className="header-action d-none d-xl-inline-flex gap-5">
                    <div className="link-text">
                      <span><img src="/assets/imgs/svg/phone-call.svg" alt="" /></span>
                      <a href="tel:+380961381876">+380961381876</a>
                    </div>
                    <div className="header-link">
                      <a href="#" className="fill-btn">
                        <span className="fill-btn-inner">
                          <span className="fill-btn-normal">appointment</span>
                          <span className="fill-btn-hover">appointment</span>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="header__hamburger d-xl-none">
                    <div className="sidebar__toggle">
                      <a className="bar-icon" href="javascript:void(0)">
                        <span></span>
                        <span><small></small></span>
                        <span></span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Header area end */}

      {/* Body main wrapper start */}
      <main>
        <section className="hero-section">
          <div className="array-button">
            <button className="array-prev"><i className="far fa-chevron-left"></i></button>
            <button className="array-next"><i className="far fa-chevron-right"></i></button>
          </div>
          <div className="swiper hero-slider">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="hero-1">
                  <div className="hero-bg bg-cover" style={{ backgroundImage: "url('/assets/imgs/hero/hero-1.png')" }}></div>
                  <div className="container">
                    <div className="row g-4">
                      <div className="col-lg-9">
                        <div className="hero-content">
                          <h6>Welcome to Diagno</h6>
                          <h1>Unveiling the <span>Depths</span> of the <span>Human</span> Mind</h1>
                        </div>
                        <div className="banner-btn-group">
                          <a href="#" className="fill-btn">
                            <span className="fill-btn-inner">
                              <span className="fill-btn-normal">Explore Now<i className="fa-regular fa-angle-right"></i></span>
                              <span className="fill-btn-hover">Explore Now<i className="fa-regular fa-angle-right"></i></span>
                            </span>
                          </a>
                          <div className="banner-video d-none d-sm-flex">
                            <span><a className="banner-play popup-video" href="https://www.youtube.com/watch?v=MJMMZvBK6nU"><i className="fa-sharp fa-solid fa-play"></i></a></span>
                            <h6>Watch Our Live Surgery</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="hero-1">
                  <div className="hero-bg bg-cover" style={{ backgroundImage: "url('/assets/imgs/hero/hero-2.png')" }}></div>
                  <div className="container">
                    <div className="row g-4">
                      <div className="col-lg-9">
                        <div className="hero-content">
                          <h6>Welcome to Diagno</h6>
                          <h1>Unveiling the <span>Depths</span> of the <span>Human</span> Mind</h1>
                        </div>
                        <div className="banner-btn-group">
                          <a href="#" className="fill-btn">
                            <span className="fill-btn-inner">
                              <span className="fill-btn-normal">Explore Now<i className="fa-regular fa-angle-right"></i></span>
                              <span className="fill-btn-hover">Explore Now<i className="fa-regular fa-angle-right"></i></span>
                            </span>
                          </a>
                          <div className="banner-video d-none d-sm-flex">
                            <span><a className="banner-play popup-video" href="https://www.youtube.com/watch?v=MJMMZvBK6nU"><i className="fa-sharp fa-solid fa-play"></i></a></span>
                            <h6>Watch Our Live Surgery</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Body main wrapper end */}

      {/* Features area start */}
      <section className="features-area theme-bg-1 section-space-medium">
        <div className="container">
          <div className="row g-5 wow fadeInUp" data-wow-delay=".4s">
            <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
              <div className="features-item">
                <div className="features-icon">
                  <span><img src="/assets/imgs/features/01.svg" alt="" /></span>
                </div>
                <div className="features-content">
                  <h4>More experience</h4>
                  <p>Medical services required on the spot e.g. for medical</p>
                </div>
              </div>
            </div>
            <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
              <div className="features-item">
                <div className="features-icon">
                  <span><img src="/assets/imgs/features/02.svg" alt="" /></span>
                </div>
                <div className="features-content">
                  <h4>Daily Innovation</h4>
                  <p>Medical services required on the spot e.g. for medical</p>
                </div>
              </div>
            </div>
            <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
              <div className="features-item">
                <div className="features-icon">
                  <span><img src="/assets/imgs/features/03.svg" alt="" /></span>
                </div>
                <div className="features-content">
                  <h4>You come first</h4>
                  <p>Medical services required on the spot e.g. for medical</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features area end */}

      {/* About area start */}
      <section className="about-area p-relative section-space fix">
        <div className="round-box-2">
          <span className="banner-round-1"></span>
          <span className="banner-round-2"></span>
          <span className="banner-round-3"></span>
        </div>
        <div className="container">
          <div className="row g-60 align-items-center">
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="about-thumb-wrapper p-relative z-index-11">
                <div className="about-thumb w-img">
                  <img src="/assets/imgs/about/about-thumb-1.jpg" alt="" />
                </div>
                <div className="about-thumb-2 w-img">
                  <img src="/assets/imgs/about/about-thumb-2.jpg" alt="" />
                  <div className="play-btn">
                    <a className="popup-video" href="https://www.youtube.com/watch?v=gRoleVEwR8c">
                      <span><i className="fa-solid fa-play"></i></span>
                    </a>
                  </div>
                </div>
                <div className="about-dot">
                  <img src="/assets/imgs/about/dot.svg" alt="" />
                </div>
                <div className="about-rectangle"></div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="about-content-box wow fadeInUp" data-wow-delay=".5s">
                <div className="section-title-wrapper mb-30">
                  <div className="section-subtitle">
                    <span>About Us</span>
                  </div>
                  <h2 className="section-title">Best Healthcare</h2>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam in hendr Pellentesque sit amet sapiengilla, mattis ligula consectetur, ultrices mauris. Maecenas.</p>
                <div className="row gy-3">
                  <div className="col-xl-6 col-lg-6 col-md-6">
                    <div className="about-info-item">
                      <div className="about-info-content">
                        <div className="about-info-icon">
                          <span><img src="/assets/imgs/about/info-01.svg" alt="" /></span>
                        </div>
                        <h4>More experience</h4>
                        <p>Medical services required on the spot e.g. for medical</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-6 col-lg-6 col-md-6">
                    <div className="about-info-item">
                      <div className="about-info-content">
                        <div className="about-info-icon">
                          <span><img src="/assets/imgs/about/info-02.svg" alt="" /></span>
                        </div>
                        <h4>Innovation Impact</h4>
                        <p>Medical services required on the spot e.g. for medical</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="button-wrapper mt-45">
                  <a href="#" className="fill-btn">
                    <span className="fill-btn-inner">
                      <span className="fill-btn-normal">Know More<i className="fa-regular fa-angle-right"></i></span>
                      <span className="fill-btn-hover">Know More<i className="fa-regular fa-angle-right"></i></span>
                    </span>
                  </a>
                  <div className="link-text">
                    <span><img src="/assets/imgs/svg/phone-call.svg" alt="" /></span>
                    <a href="tel:+380961381876">+380961381876</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About area end */}

      {/* Service area start */}
      <section className="service-area theme-bg-2 section-space">
        <div className="container">
          <div className="row section-title-spacing justify-content-center">
            <div className="col-xxl-5 col-xl-5 col-lg-6">
              <div className="section-title-wrapper text-center">
                <div className="section-subtitle">
                  <span>Our Service</span>
                </div>
                <h2 className="section-title">Best Medical Services</h2>
              </div>
            </div>
          </div>
          <div className="row gy-5">
            <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay=".3s">
                <div className="service-thumb w-img">
                  <a href="#"><img src="/assets/imgs/service/service-01.jpg" alt="" /></a>
                </div>
                <div className="service-content">
                  <h4><a href="#">immediate care</a></h4>
                  <p>Medical services required on the spot e.g. for medical</p>
                  <div className="service-link"><a href="#"><i className="fa-regular fa-angle-right"></i></a></div>
                  <div className="service-icon">
                    <span><img src="/assets/imgs/service/service-icon-1.svg" alt="" /></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay=".5s">
                <div className="service-thumb w-img">
                  <a href="#"><img src="/assets/imgs/service/service-02.jpg" alt="" /></a>
                </div>
                <div className="service-content">
                  <h4><a href="#">diagnostic center</a></h4>
                  <p>Medical services required on the spot e.g. for medical</p>
                  <div className="service-link"><a href="#"><i className="fa-regular fa-angle-right"></i></a></div>
                  <div className="service-icon">
                    <span><img src="/assets/imgs/service/service-icon-2.svg" alt="" /></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay=".7s">
                <div className="service-thumb w-img">
                  <a href="#"><img src="/assets/imgs/service/service-03.jpg" alt="" /></a>
                </div>
                <div className="service-content">
                  <h4><a href="#">pediatric services</a></h4>
                  <p>Medical services required on the spot e.g. for medical</p>
                  <div className="service-link"><a href="#"><i className="fa-regular fa-angle-right"></i></a></div>
                  <div className="service-icon">
                    <span><img src="/assets/imgs/service/service-icon-3.svg" alt="" /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="btn-wrapper text-center">
            <a href="#" className="fill-btn">
              <span className="fill-btn-inner">
                <span className="fill-btn-normal">View More<i className="fa-regular fa-angle-right"></i></span>
                <span className="fill-btn-hover">View More<i className="fa-regular fa-angle-right"></i></span>
              </span>
            </a>
          </div>
        </div>
      </section>
      {/* Service area end */}

      {/* Appointment area start */}
      <section className="appointment-area theme-bg-1 p-relative z-index-11 fix">
        <div className="container">
          <div className="row g-0">
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="appointment-thumb-box">
                <div className="appointment-thumb w-img">
                  <img src="/assets/imgs/appointment/appointment.jpg" alt="" />
                </div>
                <div className="appointment-video-shape">
                  <a className="popup-video round-cercle" href="https://www.youtube.com/watch?v=Fft5igeEIEM">
                    <span className="icon-box"><i className="fa-solid fa-play"></i></span>
                    <img className="image-text rotate-circle" src="/assets/imgs/shapes/text-circle.png" alt="" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="appointment-content">
                <div className="appointment-bg" data-background="/assets/imgs/bg/appointment-bg.png"></div>
                <div className="section-title-wrapper is-white mb-30">
                  <div className="section-subtitle">
                    <span>Appointment</span>
                  </div>
                  <h2 className="section-title">Contact us today &amp; feel good again...</h2>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam in hendr Pellentesque sit amet sapiengilla, mattis ligula consectetur, ultrices mauris. Maecenas.</p>
                <div className="button-wrapper mt-45">
                  <a href="#" className="fill-btn secondary">
                    <span className="fill-btn-inner">
                      <span className="fill-btn-normal">appointment<i className="fa-regular fa-angle-right"></i></span>
                      <span className="fill-btn-hover">appointment<i className="fa-regular fa-angle-right"></i></span>
                    </span>
                  </a>
                  <div className="link-text-white">
                    <span><img src="/assets/imgs/icons/call-white.png" alt="" /></span>
                    <a href="tel:+380961381876">+380961381876</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Appointment area end */}

      {/* Why choose area start */}
      <section className="why-choose-area section-space">
        <div className="container">
          <div className="row gy-5">
            <div className="col-xxl-4 col-xl-4 col-lg-4">
              <div className="why-content bd-sticky">
                <div className="section-title-wrapper section-title-spacing">
                  <div className="section-subtitle">
                    <span>why Us</span>
                  </div>
                  <h2 className="section-title mb-30">Why choose Meditek?</h2>
                  <p>Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapiengilla</p>
                  <div className="button-wrapper mt-45">
                    <a href="#" className="fill-btn">
                      <span className="fill-btn-inner">
                        <span className="fill-btn-normal">appointment<i className="fa-regular fa-angle-right"></i></span>
                        <span className="fill-btn-hover">appointment<i className="fa-regular fa-angle-right"></i></span>
                      </span>
                    </a>
                    <div className="link-text">
                      <span><img src="/assets/imgs/svg/phone-call.svg" alt="" /></span>
                      <a href="tel:+380961381876">+380961381876</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-8 col-xl-8 col-lg-8">
              <div className="row g-3">
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="why-choose-item active">
                    <div className="why-choose-icon">
                      <span><img src="/assets/imgs/why/icon-01.png" alt="" /></span>
                    </div>
                    <div className="why-choose-content">
                      <h4><a href="#">More experience</a></h4>
                      <p>Medical services required on the spot e.g. for medical treatment, emergency doctor, etc.</p>
                    </div>
                    <div className="why-choose-serial"><span>01</span></div>
                  </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="why-choose-item">
                    <div className="why-choose-icon">
                      <span><img src="/assets/imgs/why/icon-02.png" alt="" /></span>
                    </div>
                    <div className="why-choose-content">
                      <h4><a href="#">Innovation with impact</a></h4>
                      <p>Medical services required on the spot e.g. for medical treatment, emergency doctor, etc.</p>
                    </div>
                    <div className="why-choose-serial"><span>02</span></div>
                  </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="why-choose-item">
                    <div className="why-choose-icon">
                      <span><img src="/assets/imgs/why/icon-03.png" alt="" /></span>
                    </div>
                    <div className="why-choose-content">
                      <h4><a href="#">The right answers</a></h4>
                      <p>Medical services required on the spot e.g. for medical treatment, emergency doctor, etc.</p>
                    </div>
                    <div className="why-choose-serial"><span>03</span></div>
                  </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="why-choose-item">
                    <div className="why-choose-icon">
                      <span><img src="/assets/imgs/why/icon-04.png" alt="" /></span>
                    </div>
                    <div className="why-choose-content">
                      <h4><a href="#">You come first</a></h4>
                      <p>Medical services required on the spot e.g. for medical treatment, emergency doctor, etc.</p>
                    </div>
                    <div className="why-choose-serial"><span>04</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Why choose area end */}

      {/* Brand area start */}
      <div className="brand-area section-space-bottom">
        <div className="container">
          <div className="brand-grid">
            <div className="brand-item"><div className="brand-thumb"><img src="/assets/imgs/brand/brand-01.png" alt="" /></div></div>
            <div className="brand-item"><div className="brand-thumb"><img src="/assets/imgs/brand/brand-02.png" alt="" /></div></div>
            <div className="brand-item"><div className="brand-thumb"><img src="/assets/imgs/brand/brand-03.png" alt="" /></div></div>
            <div className="brand-item"><div className="brand-thumb"><img src="/assets/imgs/brand/brand-04.png" alt="" /></div></div>
            <div className="brand-item"><div className="brand-thumb"><img src="/assets/imgs/brand/brand-05.png" alt="" /></div></div>
          </div>
        </div>
      </div>
      {/* Brand area end */}

      {/* Testimonial area start */}
      <section className="testimonial-area section-space theme-bg-2 fix">
        <div className="container">
          <div className="row justify-content-center">
            <div className="section-title-wrapper text-center section-title-spacing">
              <div className="section-subtitle"><span>Patients Says</span></div>
              <h2 className="section-title">What Patients Says</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-xxl-12">
              <div className="testimonial-main p-relative">
                <div className="swiper testimonial-active">
                  <div className="swiper-wrapper">
                    {[
                      { img: "/assets/imgs/user/user-01.png", name: "Alexsia Jorgina", role: "Director" },
                      { img: "/assets/imgs/user/user-02.png", name: "Alexsia Jorgina", role: "Director" },
                      { img: "/assets/imgs/user/user-03.png", name: "Alexsia Jorgina", role: "Director" },
                      { img: "/assets/imgs/user/user-04.png", name: "Alexsia Jorgina", role: "Director" },
                    ].map((t, i) => (
                      <div className="swiper-slide" key={i}>
                        <div className="testimonial-item">
                          <div className="testimonial-icon">
                            <img src="/assets/imgs/icons/quote.png" alt="" />
                          </div>
                          <div className="testimonial-content">
                            <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sap fringilla, mattis ligula consectetur, ultrices mauris. Maecenas.</p>
                            <div className="avatar-item">
                              <div className="avatar-thumbnail">
                                <img src={t.img} alt="" />
                              </div>
                              <div className="avatar-info">
                                <h4 className="avatar-name"><a href="#">{t.name}</a></h4>
                                <span className="avatar-designation">{t.role}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="navigation__wrapprer text-center">
                  <div className="common-slider-navigation">
                    <button className="testimonial-button-prev"><i className="fa-regular fa-arrow-left"></i></button>
                    <button className="testimonial-button-next"><i className="fa-regular fa-arrow-right"></i></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonial area end */}

      {/* Skill area start */}
      <section className="skill-area section-space">
        <div className="container">
          <div className="row g-60 align-items-center">
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="skill-thumb-wrapper p-relative">
                <div className="skill-thumb w-img">
                  <img src="/assets/imgs/skill/skill-01.png" alt="" />
                </div>
                <div className="skill-award">
                  <h6>2024 <br />Award <br /> Winning</h6>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="skill-content">
                <div className="section-title-wrapper">
                  <div className="section-subtitle"><span>we are skillfull</span></div>
                  <h2 className="section-title mb-30">Leading healthcare Skill</h2>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisng elit Ut ettole massa mi. Aliquam in hendr Pellentesque</p>
                <div className="bd-skill__progress">
                  <div className="bd-progress__skill-item fix">
                    <h5>IDEA &amp; Concept</h5>
                    <div className="progress">
                      <div className="progress-bar wow slideInLeft" data-wow-duration="1s" data-wow-delay=".3s"
                        role="progressbar" data-width="70%" aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}
                        style={{ width: "70%" }}>
                      </div>
                    </div>
                    <span className="progress-count">70%</span>
                  </div>
                  <div className="bd-progress__skill-item fix">
                    <h5>Design Development Support</h5>
                    <div className="progress">
                      <div className="progress-bar wow slideInLeft" data-wow-duration="1s" data-wow-delay=".3s"
                        role="progressbar" data-width="52%" aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}
                        style={{ width: "52%" }}>
                      </div>
                    </div>
                    <span className="progress-count">52%</span>
                  </div>
                </div>
                <div className="btn-wrapper">
                  <a href="#" className="fill-btn">
                    <span className="fill-btn-inner">
                      <span className="fill-btn-normal">book appointment<i className="fa-regular fa-angle-right"></i></span>
                      <span className="fill-btn-hover">book appointment<i className="fa-regular fa-angle-right"></i></span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Skill area end */}

      {/* section divider */}
      <div className="section-divider">
        <div className="container"><hr /></div>
      </div>

      {/* Team area start */}
      <section className="team-area border-up section-space">
        <div className="container">
          <div className="row gy-5">
            <div className="col-xxl-4 col-xl-4 col-lg-4">
              <div className="section-title-wrapper">
                <div className="section-subtitle"><span>Our team</span></div>
                <h2 className="section-title mb-25">Meet Our Expert Team</h2>
                <p className="mb-35">Lorem ipsum dolor sit amet consectetur adipisng elit Ut et massa mi. Aliquam</p>
                <a href="#" className="fill-btn">
                  <span className="fill-btn-inner">
                    <span className="fill-btn-normal">contact us<i className="fa-regular fa-angle-right"></i></span>
                    <span className="fill-btn-hover">contact us<i className="fa-regular fa-angle-right"></i></span>
                  </span>
                </a>
              </div>
            </div>
            <div className="col-xxl-4 col-xl-4 col-lg-4">
              <div className="team-item text-center">
                <div className="team-thumb fix">
                  <a href="#"><img src="/assets/imgs/team/team-01.jpg" alt="" /></a>
                </div>
                <div className="team-content">
                  <h3 className="team-title"><a href="#">Keith Griffin</a></h3>
                  <p>Medical services required on the spot e.g. for medical</p>
                  <div className="team-social d-flex justify-content-center gap-3">
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-4 col-xl-4 col-lg-4">
              <div className="team-item text-center">
                <div className="team-thumb fix">
                  <a href="#"><img src="/assets/imgs/team/team-02.jpg" alt="" /></a>
                </div>
                <div className="team-content">
                  <h3 className="team-title"><a href="#">Marie Martinez</a></h3>
                  <p>Medical services required on the spot e.g. for medical</p>
                  <div className="team-social d-flex justify-content-center gap-3">
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Team area end */}

      {/* Appointment Form area start */}
      <div className="appointment-form-area theme-bg-1 p-relative">
        <div className="container">
          <div className="row">
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="appointment-thumb-2 w-img">
                <img src="/assets/imgs/appointment/appointment-02.jpg" alt="" />
              </div>
            </div>
            <div className="col-xxl-6 col-xl-6 col-lg-6">
              <div className="appointment-input-wrapper section-space">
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
                          <option value="0">Pediatric Clinic</option>
                          <option value="2">Diagnosis Clinic</option>
                          <option value="3">Cardiac Clinic</option>
                          <option value="1">Medical Pharmacy</option>
                          <option value="1">Rehabilitation Therapy</option>
                          <option value="1">Laryngological Clinic</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="contact__select mb-20">
                        <select>
                          <option value="0">Choose Doctor</option>
                          <option value="2">Dr. Jalen Kothenbeutel</option>
                          <option value="3">Dr. Jade Dayal</option>
                          <option value="1">Dr. Zander Nishida</option>
                          <option value="1">Dr. Mattie Tellers</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="contact__from-input">
                        <textarea name="Message" placeholder="Your Message"></textarea>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="appointment__btn">
                        <button className="fill-btn secondary" type="submit">
                          <span className="fill-btn-inner">
                            <span className="fill-btn-normal">Now Appointment<i className="fa-regular fa-angle-right"></i></span>
                            <span className="fill-btn-hover">Now Appointment<i className="fa-regular fa-angle-right"></i></span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Appointment Form area end */}

      {/* Blog area start */}
      <section className="blog__area theme-bg-2 section-space">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xxl-12">
              <div className="section-title-wrapper text-center section-title-spacing">
                <div className="section-subtitle"><span>Our Blog</span></div>
                <h2 className="section-title">Latest Blog</h2>
              </div>
            </div>
          </div>
          <div className="row section-title-spacing">
            <div className="col-xl-4 col-lg-6 col-md-6">
              <div className="blog-item white-bg">
                <div className="blog-thumb mb-20 w-img">
                  <a href="#"><img src="/assets/imgs/blog/grid/blog-1.jpg" alt="" /></a>
                  <div className="blog-badge"><span>Health</span></div>
                </div>
                <div className="blog-content">
                  <div className="postbox__meta mb-15">
                    <span><a href="#">By Alex Manie</a></span>
                    <span>07 jan, 2024</span>
                  </div>
                  <h4 className="blog-title">
                    <a href="#">Understanding Diabetes: Causes, Symptoms, and Management Strategies</a>
                  </h4>
                  <a className="round-link" href="#"><i className="fa-regular fa-angle-right"></i></a>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6">
              <div className="blog-item white-bg">
                <div className="blog-thumb mb-20 w-img">
                  <a href="#"><img src="/assets/imgs/blog/grid/blog-6.jpg" alt="" /></a>
                  <div className="blog-badge"><span>Nutrition</span></div>
                </div>
                <div className="blog-content">
                  <div className="postbox__meta mb-15">
                    <span><a href="#">By : Martin</a></span>
                    <span>07 jan, 2024</span>
                  </div>
                  <h4 className="blog-title">
                    <a href="#">Fighting Back Against Chronic Illness Strategies for a Healthier Tomorrow</a>
                  </h4>
                  <a className="round-link" href="#"><i className="fa-regular fa-angle-right"></i></a>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6">
              <div className="blog-item white-bg">
                <div className="blog-thumb mb-20 w-img">
                  <a href="#"><img src="/assets/imgs/blog/grid/blog-5.jpg" alt="" /></a>
                  <div className="blog-badge"><span>Nutrition</span></div>
                </div>
                <div className="blog-content">
                  <div className="postbox__meta mb-15">
                    <span><a href="#">By : Martin</a></span>
                    <span>07 jan, 2024</span>
                  </div>
                  <h4 className="blog-title">
                    <a href="#">Fighting Back Against Chronic Illness Strategies for a Healthier Tomorrow</a>
                  </h4>
                  <a className="round-link" href="#"><i className="fa-regular fa-angle-right"></i></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-12 text-center">
            <a href="#" className="fill-btn">
              <span className="fill-btn-inner">
                <span className="fill-btn-normal">More Blog<i className="fa-regular fa-angle-right"></i></span>
                <span className="fill-btn-hover">More Blog<i className="fa-regular fa-angle-right"></i></span>
              </span>
            </a>
          </div>
        </div>
      </section>
      {/* Blog area end */}

      {/* Footer area start */}
      <footer>
        <div className="footer-area footer-bg section-space-medium">
          <div className="container">
            <div className="row gy-50 justify-content-between">
              <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6">
                <div className="footer-widget footer-col-1">
                  <div className="footer-logo mb-35">
                    <a href="/"><img src="/assets/imgs/logo/logo-white.svg" alt="image not found" /></a>
                  </div>
                  <p>It helps designers plan out where the content will sit, the content to be written and approved.</p>
                </div>
                <div className="footer__opening d-flex align-items-start">
                  <div className="footer-opening-icon mr-15">
                    <span>
                      <svg width="36" height="33" viewBox="0 0 36 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M33.3525 8.27969L28.1441 29.1907C27.7732 30.7516 26.3823 31.8335 24.7749 31.8335H4.4667C2.13296 31.8335 0.463822 29.546 1.1593 27.305L7.66595 6.40966C8.11415 4.95687 9.45877 3.95215 10.9734 3.95215H29.9833C31.4516 3.95215 32.6725 4.84856 33.1826 6.08498C33.4762 6.74955 33.538 7.50692 33.3525 8.27969Z" stroke="#EB753B" strokeWidth="2" strokeMiterlimit="10" />
                        <path d="M24.1895 31.8329H31.5771C33.5708 31.8329 35.1318 30.1482 34.9927 28.1545L33.4626 7.10449" stroke="#EB753B" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14.4199 7.69318L16.0273 1.0166" stroke="#EB753B" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M24.7734 7.70752L26.2262 1" stroke="#EB753B" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M11.3594 16.3779H23.7236" stroke="#EB753B" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.81445 22.5596H22.1787" stroke="#EB753B" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <div className="footer-opening-content">
                    <h4>Opening Hours</h4>
                    <p>Mon – Sat 8:00 – 17:30 Sunday – CLOSED</p>
                  </div>
                </div>
              </div>
              <div className="col-xxl-2 col-xl-2 col-lg-2 col-md-6 col-sm-6">
                <div className="footer-widget footer-col-2">
                  <div className="footer-widget-title"><h4>Quick Link</h4></div>
                  <div className="footer-link">
                    <ul>
                      <li><a href="#">Home</a></li>
                      <li><a href="#">About</a></li>
                      <li><a href="#">Service</a></li>
                      <li><a href="#">Portfolio</a></li>
                      <li><a href="#">News</a></li>
                      <li><a href="#">Contact</a></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="footer-widget footer-col-3">
                  <div className="footer-widget-title"><h4>Support Desk</h4></div>
                  <div className="footer-link">
                    <ul>
                      <li><a href="#">Teams</a></li>
                      <li><a href="#">Careers</a></li>
                      <li><a href="#">How its work</a></li>
                      <li><a href="#">Feedback</a></li>
                      <li><a href="#">Technology</a></li>
                      <li><a href="#">Privacy policy</a></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="footer-widget footer-col-4">
                  <div className="footer-widget-title"><h4>Social</h4></div>
                  <div className="footer-info mb-35">
                    <div className="footer-info-item d-flex align-items-start">
                      <div className="footer-info-icon mr-20">
                        <span><i className="fa-solid fa-location-dot"></i></span>
                      </div>
                      <div className="footer-info-text">
                        <a target="_blank" href="https://www.google.com/maps" rel="noreferrer">711-2880 Nulla St.</a>
                      </div>
                    </div>
                    <div className="footer-info-item d-flex align-items-start">
                      <div className="footer-info-icon mr-20">
                        <span><i className="fa-solid fa-envelope"></i></span>
                      </div>
                      <div className="footer-info-text">
                        <a href="mailto:example@gmail.com">example@gmail.com</a>
                      </div>
                    </div>
                    <div className="footer-info-item d-flex align-items-start">
                      <div className="footer-info-icon mr-20">
                        <span><i className="fa-solid fa-phone"></i></span>
                      </div>
                      <div className="footer-info-text">
                        <a href="tel:+96474244763">+964 742 44 763</a>
                      </div>
                    </div>
                  </div>
                  <div className="theme-social">
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                    <a href="#"><i className="fa-brands fa-instagram"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="fotter-bottom theme-bg-1 pt-25 pb-25">
          <div className="footer-copyright-text text-center">
            <p className="mb-0">© All Copyright 2024 by <a href="#">Meditek</a></p>
          </div>
        </div>
      </footer>
      {/* Footer area end */}
    </>
  );
}
