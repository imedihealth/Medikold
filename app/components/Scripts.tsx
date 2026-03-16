/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

function initPlugins() {
  const jq = (window as any).jQuery;
  if (!jq) {
    return;
  }

  const setBodyOverlayState = () => {
    const hasOpenLayer =
      jq(".offcanvas__overlay").hasClass("overlay-open") ||
      jq(".df-search-area").hasClass("opened") ||
      jq(".body-overlay").hasClass("opened");

    document.body.classList.toggle("ui-overlay-open", hasOpenLayer);
  };

  const closeLayers = () => {
    jq(".offcanvas__info").removeClass("info-open");
    jq(".offcanvas__overlay").removeClass("overlay-open");
    jq(".df-search-area").removeClass("opened");
    jq(".body-overlay").removeClass("opened");
    setBodyOverlayState();
  };

  jq("#preloader").fadeOut(350);

  jq(".offcanvas__close, .offcanvas__overlay")
    .off("click.codexOffcanvasClose")
    .on("click.codexOffcanvasClose", function () {
      jq(".offcanvas__info").removeClass("info-open");
      jq(".offcanvas__overlay").removeClass("overlay-open");
      setBodyOverlayState();
    });

  jq(".sidebar__toggle, .offcanvas-open-btn")
    .off("click.codexOffcanvasOpen")
    .on("click.codexOffcanvasOpen", function () {
      jq(".offcanvas__info").addClass("info-open");
      jq(".offcanvas__overlay").addClass("overlay-open");
      setBodyOverlayState();
    });

  jq(".search-toggle-open")
    .off("click.codexSearchOpen")
    .on("click.codexSearchOpen", function () {
      jq(".df-search-area").addClass("opened");
      jq(".body-overlay").addClass("opened");
      setBodyOverlayState();
    });

  jq(".df-search-close-btn, .tp-search-close-btn, .body-overlay")
    .off("click.codexSearchClose")
    .on("click.codexSearchClose", function () {
      closeLayers();
    });

  jq(document)
    .off("keydown.codexEscape")
    .on("keydown.codexEscape", function (event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeLayers();
      }
    });

  jq("a[href='#']")
    .off("click.codexNoopAnchor")
    .on("click.codexNoopAnchor", function (event: Event) {
      event.preventDefault();
    });

  jq("form[action='#']")
    .off("submit.codexNoopForm")
    .on("submit.codexNoopForm", function (event: Event) {
      event.preventDefault();
    });

  jq("[data-background]").each(function (this: HTMLElement) {
    jq(this).css("background-image", "url(" + jq(this).attr("data-background") + ")");
  });

  const progressPath = document.querySelector(".backtotop-wrap path") as SVGPathElement | null;
  if (progressPath) {
    const pathLength = progressPath.getTotalLength();
    progressPath.style.transition = "none";
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = String(pathLength);
    progressPath.getBoundingClientRect();
    progressPath.style.transition = "stroke-dashoffset 10ms linear";

    const updateProgress = () => {
      const scroll = jq(window).scrollTop();
      const height = jq(document).height() - jq(window).height();
      const progress = pathLength - (scroll * pathLength) / height;
      progressPath.style.strokeDashoffset = String(progress);
    };

    updateProgress();
    jq(window).off("scroll.codexBttProgress").on("scroll.codexBttProgress", updateProgress);
    jq(window)
      .off("scroll.codexBttVisibility")
      .on("scroll.codexBttVisibility", function () {
        if (jq(window as any).scrollTop() > 150) {
          jq(".backtotop-wrap").addClass("active-progress");
        } else {
          jq(".backtotop-wrap").removeClass("active-progress");
        }
      });
    jq(".backtotop-wrap")
      .off("click.codexBttClick")
      .on("click.codexBttClick", function (event: Event) {
        event.preventDefault();
        jq("html, body").animate({ scrollTop: 0 }, 550);
      });
  }

  if (jq(".counter").length && typeof (jq.fn as any).counterUp === "function") {
    jq(".counter").counterUp({ delay: 10, time: 1000 });
  }

  const win = window as any;
  if (typeof win.WOW !== "undefined") {
    if (win.__wowInstance) {
      win.__wowInstance.sync?.();
    } else {
      win.__wowInstance = new win.WOW({ mobile: false, live: false });
      win.__wowInstance.init();
    }
  }

  if (typeof jq.fn.magnificPopup === "function") {
    jq(".popup-image").magnificPopup({ type: "image", gallery: { enabled: true } });
    jq(".popup-video").magnificPopup({ type: "iframe" });
  }
}

export default function Scripts() {
  const pathname = usePathname();
  const [loadedAssets, setLoadedAssets] = useState<Record<string, boolean>>({});

  const pluginScripts = useMemo(
    () => [
      "/assets/js/meanmenu.min.js",
      "/assets/js/waypoints.min.js",
      "/assets/js/bootstrap.bundle.min.js",
      "/assets/js/swiper.min.js",
      "/assets/js/slick.min.js",
      "/assets/js/magnific-popup.min.js",
      "/assets/js/counterup.js",
      "/assets/js/wow.js",
      "/assets/js/ajax-form.js",
      "/assets/js/beforeafter.jquery-1.0.0.min.js",
    ],
    []
  );

  const pluginsReady = pluginScripts.every((src) => loadedAssets[src]);

  const markLoaded = (src: string) => {
    setLoadedAssets((prev) => {
      if (prev[src]) {
        return prev;
      }
      return { ...prev, [src]: true };
    });
  };

  useEffect(() => {
    if (!pluginsReady) {
      return;
    }

    const timer = setTimeout(() => {
      initPlugins();
    }, 140);

    return () => clearTimeout(timer);
  }, [pathname, pluginsReady]);

  return (
    <>
      <Script src="/assets/js/jquery-3.6.0.min.js" strategy="beforeInteractive" />
      {pluginScripts.map((src) => (
        <Script
          key={src}
          src={src}
          strategy="lazyOnload"
          onLoad={() => {
            markLoaded(src);
          }}
        />
      ))}
      {pluginsReady ? (
        <Script
          src="/assets/js/main.js"
          strategy="lazyOnload"
          onLoad={() => {
            const jq = (window as any).jQuery;
            if (!jq) {
              return;
            }

            setTimeout(() => {
              jq("#preloader").fadeOut(350);
            }, 180);
          }}
        />
      ) : null}
    </>
  );
}
