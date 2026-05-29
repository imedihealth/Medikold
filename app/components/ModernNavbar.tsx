"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  HIGH_PRIORITY_JODHPUR_PAGES,
  buildJodhpurPath,
} from "@/lib/jodhpur-keywords";

const SERVICE_COLORS = [
  { color: "#E11D48", bg: "#FFF1F2" },
  { color: "#0EA5E9", bg: "#F0F9FF" },
  { color: "#4B55FB", bg: "#EEF2FF" },
  { color: "#059669", bg: "#ECFDF5" },
  { color: "#D97706", bg: "#FFFBEB" },
  { color: "#7C3AED", bg: "#F5F3FF" },
];

const serviceItems = HIGH_PRIORITY_JODHPUR_PAGES.map((service, index) => {
  const accent = SERVICE_COLORS[index % SERVICE_COLORS.length];
  const badge = service.title
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return {
    title: service.title,
    desc: service.metaDescription,
    href: buildJodhpurPath(service.slug),
    color: accent.color,
    bg: accent.bg,
    badge,
  };
});

export function ModernNavbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isServicesOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!servicesMenuRef.current?.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsServicesOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isServicesOpen]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
        style={{
          paddingTop: scrolled ? "12px" : "24px",
        }}
      >
        <div className="mx-auto max-w-[1380px] px-5">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-between rounded-[18px] px-6 py-3 transition-all duration-500"
            style={{
              boxShadow: scrolled
                ? "0 8px 40px rgba(0,0,0,0.10), 0 1px 0 rgba(255,255,255,0.8) inset"
                : "0 4px 24px rgba(0,0,0,0.04)",
            }}
          >
            {/* Background */}
            <div
              className="absolute inset-0 z-[-1] transition-colors duration-500 rounded-[18px]"
              style={{
                background: scrolled
                  ? "rgba(255,255,255,0.92)"
                  : "rgba(255,255,255,0.6)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.5)",
              }}
            />

            {/* ── LOGO ── */}
            <Link
              href="/"
              className="flex items-center gap-2 md:gap-4 group flex-shrink-0"
            >
              <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/medikold-2.png"
                  alt="Medikold Logo"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <span className="text-[24px] lg:text-[32px] font-extrabold tracking-tight text-[#0F172A] font-sans">
                Medi<span className="text-[#4B55FB]">kold</span>
              </span>
            </Link>

            {/* ── DESKTOP NAV ── */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Services Trigger */}
              <div
                ref={servicesMenuRef}
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsServicesOpen((open) => !open)}
                  onFocus={() => setIsServicesOpen(true)}
                  className="mk-font-ui flex items-center gap-1.5 px-4 py-2 rounded-xl text-[14px] font-semibold transition-all duration-200"
                  aria-expanded={isServicesOpen}
                  aria-haspopup="menu"
                  style={{
                    color: isServicesOpen ? "#4B55FB" : "#475569",
                    background: isServicesOpen ? "#EEF2FF" : "transparent",
                  }}
                >
                  Services
                  <motion.svg
                    animate={{ rotate: isServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>

                {/* ── MEGA MENU ── */}
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-[calc(100%+8px)] rounded-2xl p-3 z-[110]"
                      style={{
                        // Clamp width between 320px and 480px, responsive to viewport
                        width: "min(480px, calc(100vw - 48px))",
                        // Anchor to the left edge of the button; shift left if it would overflow right
                        left: "50%",
                        transform: "translateX(-50%)",
                        // Override transform if it clips — handled via inline below
                        background: "white",
                        border: "1px solid #F1F5F9",
                        boxShadow:
                          "0 24px 80px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset",
                      }}
                    >
                      {/* 2-column grid on wider dropdown */}
                      <div className="grid grid-cols-2 gap-1">
                        {serviceItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onMouseEnter={() => setActiveItem(item.title)}
                            onMouseLeave={() => setActiveItem(null)}
                            onClick={() => setIsServicesOpen(false)}
                            className="group flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all duration-200"
                            style={{
                              background:
                                activeItem === item.title
                                  ? "#F8FAFC"
                                  : "transparent",
                            }}
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                              style={{ background: item.bg, color: item.color }}
                            >
                              <span className="mk-font-ui text-[10px] font-bold tracking-wide">
                                {item.badge}
                              </span>
                            </div>
                            <p
                              className="mk-font-ui text-[13px] leading-tight font-semibold transition-colors duration-150"
                              style={{
                                color:
                                  activeItem === item.title
                                    ? item.color
                                    : "#0F172A",
                              }}
                            >
                              {item.title}
                            </p>
                          </Link>
                        ))}
                      </div>

                      {/* Footer strip */}
                      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-4 px-1">
                        <p className="mk-font-ui text-[11px] text-slate-400 leading-snug">
                          Doorstep healthcare in Jodhpur
                        </p>
                        <Link
                          href="/service"
                          onClick={() => setIsServicesOpen(false)}
                          className="mk-font-ui flex-shrink-0 text-[12px] font-bold text-[#4B55FB] flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          View all
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { label: "Equipment", href: "/equipment" },
                { label: "About", href: "/about" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="mk-font-ui px-4 py-2 rounded-xl text-[14px] font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* ── RIGHT ACTIONS ── */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="tel:+919116146665"
                className="flex items-center gap-2 text-[#0F172A] hover:text-[#4B55FB] font-bold text-[15px] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#EEF2FF] flex items-center justify-center text-[#4B55FB]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                +91 91161 46665
              </Link>

              <Link
                href="https://wa.me/919116146665?text=Hello%20Medikold%2C%20I%20would%20like%20to%20know%20more%20about%20the%20services"
                className="mk-font-ui relative inline-flex items-center gap-2 text-white text-[14px] font-bold px-6 py-2.5 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-px active:scale-95"
                style={{
                  background:
                    "linear-gradient(135deg, #4B55FB 0%, #7C3AED 100%)",
                  boxShadow: "0 4px 16px rgba(75,85,251,0.35)",
                }}
              >
                <span>Contact</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* ── MOBILE HAMBURGER ── */}
            <button
              className="lg:hidden flex flex-col gap-[5px] p-2 rounded-lg hover:bg-slate-50 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }}
                className="block w-5 h-0.5 bg-slate-700 rounded-full origin-center transition-all"
              />
              <motion.span
                animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
                className="block w-5 h-0.5 bg-slate-700 rounded-full"
              />
              <motion.span
                animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0 }}
                className="block w-5 h-0.5 bg-slate-700 rounded-full origin-center transition-all"
              />
            </button>
          </motion.div>
        </div>

        {/* ── MOBILE MENU ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden mx-5 mt-2 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.97)",
                border: "1px solid #F1F5F9",
                boxShadow: "0 16px 48px rgba(0,0,0,0.1)",
                // Cap height and make it scrollable on small screens
                maxHeight: "calc(100dvh - 100px)",
                overflowY: "auto",
              }}
            >
              <div className="p-4 flex flex-col gap-1">
                {/* ── Services accordion ── */}
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <span className="mk-font-ui">Services</span>
                  <motion.svg
                    animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      {/* 2-column grid for services on mobile */}
                      <div className="grid grid-cols-2 gap-1 pt-1 pb-2 px-1">
                        {serviceItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 transition-colors"
                            onClick={() => setMobileOpen(false)}
                          >
                            <div
                              className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: item.bg, color: item.color }}
                            >
                              <span className="mk-font-ui text-[10px] font-bold tracking-wide">
                                {item.badge}
                              </span>
                            </div>
                            <p className="mk-font-ui text-[12px] font-semibold text-slate-800 leading-tight">
                              {item.title}
                            </p>
                          </Link>
                        ))}
                      </div>

                      <Link
                        href="/jodhpur"
                        onClick={() => setMobileOpen(false)}
                        className="mk-font-ui mx-1 mb-2 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[12px] font-bold text-[#4B55FB] bg-[#EEF2FF] transition-colors hover:bg-[#E0E7FF]"
                      >
                        View all services
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="border-t border-slate-100 my-1" />

                {[
                  { label: "Equipment", href: "/equipment" },
                  { label: "About", href: "/about" },
                  { label: "FAQ", href: "/faq" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="mk-font-ui px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-2 pt-2 border-t border-slate-100 flex flex-col gap-2">
                  <Link
                    href="tel:+919116146665"
                    className="flex items-center justify-center gap-2 text-[#0F172A] font-bold text-[15px] py-2.5 bg-[#EEF2FF] rounded-xl text-center"
                    onClick={() => setMobileOpen(false)}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#4B55FB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    +91-9116146665
                  </Link>
                  <Link
                    href="https://wa.me/919116146665?text=Hello%20Medikold%2C%20I%20would%20like%20to%20know%20more%20about%20the%20services"
                    className="mk-font-ui text-white text-[14px] font-bold px-6 py-3 rounded-xl text-center"
                    style={{
                      background: "linear-gradient(135deg,#4B55FB,#7C3AED)",
                      boxShadow: "0 4px 16px rgba(75,85,251,0.3)",
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    Contact via WhatsApp
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
