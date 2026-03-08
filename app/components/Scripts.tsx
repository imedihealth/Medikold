"use client";

import Script from "next/script";

export default function Scripts() {
    return (
        <>
            {/* JS loaded after hydration — order matters because jQuery plugins depend on jQuery */}
            <Script src="/assets/js/jquery-3.6.0.min.js" strategy="beforeInteractive" />
            <Script src="/assets/js/waypoints.min.js" strategy="afterInteractive" />
            <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
            <Script src="/assets/js/meanmenu.min.js" strategy="afterInteractive" />
            <Script src="/assets/js/swiper.min.js" strategy="afterInteractive" />
            <Script src="/assets/js/slick.min.js" strategy="afterInteractive" />
            <Script src="/assets/js/magnific-popup.min.js" strategy="afterInteractive" />
            <Script src="/assets/js/counterup.js" strategy="afterInteractive" />
            <Script src="/assets/js/wow.js" strategy="afterInteractive" />
            <Script src="/assets/js/ajax-form.js" strategy="afterInteractive" />
            <Script src="/assets/js/beforeafter.jquery-1.0.0.min.js" strategy="afterInteractive" />
            {/*
        main.js uses $(window).on('load', ...) to hide the preloader.
        In Next.js, window's load event fires BEFORE afterInteractive scripts run,
        so the callback never executes and the preloader stays forever.
        Fix: use onLoad to explicitly dismiss the preloader after main.js loads.
      */}
            <Script
                src="/assets/js/main.js"
                strategy="afterInteractive"
                onLoad={() => {
                    const jq = (window as any).jQuery;
                    if (jq) {
                        setTimeout(() => {
                            jq("#preloader").fadeOut(500);
                        }, 300);
                    }
                }}
            />
        </>
    );
}
