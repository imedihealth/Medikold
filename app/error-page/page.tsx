import Link from "next/link";
import PageShell from "../components/PageShell";

export default function ErrorPage() {
    return (
        <PageShell>
            <main>
                {/* Error area start */}
                <section className="error-area section-space">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-xxl-6 col-xl-7 col-lg-8">
                                <div className="error-wrapper text-center">
                                    <div className="error-thumb">
                                        <img src="/assets/imgs/bg/404.png" alt="404 Error" />
                                    </div>
                                    <div className="error-content">
                                        <h2>Oops! Page Not Found</h2>
                                        <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                                        <Link href="/" className="fill-btn mt-30">
                                            <span className="fill-btn-inner">
                                                <span className="fill-btn-normal">Back to Home<i className="fa-regular fa-angle-right"></i></span>
                                                <span className="fill-btn-hover">Back to Home<i className="fa-regular fa-angle-right"></i></span>
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Error area end */}
            </main>
        </PageShell>
    );
}
