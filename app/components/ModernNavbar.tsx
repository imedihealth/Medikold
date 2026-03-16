"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const serviceItems = [
  {
    title: "Nursing & Home Care",
    desc: "Professional nursing care, delivered in your home.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    color: "#E11D48",
    bg: "#FFF1F2",
    href: "/homecare",
  },
  {
    title: "Pharmacy Delivery",
    desc: "Medicines & wellness delivered in 60 mins.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="2" width="18" height="20" rx="2" ry="2" /><line x1="8" y1="10" x2="16" y2="10" /><line x1="12" y1="6" x2="12" y2="14" />
      </svg>
    ),
    color: "#059669",
    bg: "#ECFDF5",
    href: "/pharmacy",
  },
  {
    title: "Medical Equipment",
    desc: "Rent or buy premium diagnostic equipment.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    color: "#4B55FB",
    bg: "#EEF2FF",
    href: "/medical-equipment",
  },
];

export function ModernNavbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
        style={{ paddingTop: scrolled ? "12px" : "24px", paddingBottom: scrolled ? "0" : "0" }}
      >
        <div className="mx-auto max-w-[1380px] px-5 rounded-[18px]">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-between rounded-[18px] px-6 py-3 transition-all duration-500 overflow-visible"
            style={{
              boxShadow: scrolled
                ? "0 8px 40px rgba(0,0,0,0.10), 0 1px 0 rgba(255,255,255,0.8) inset"
                : "0 4px 24px rgba(0,0,0,0.04)",
            }}
          >
            {/* Absolute background perfectly sized to avoid Chromium rendering bugs */}
            <div
              className="absolute inset-0 z-[-1] transition-colors duration-500 rounded-[18px]"
              style={{
                background: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.6)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.5)",
              }}
            />

            {/* ── LOGO ── */}
           <Link href="/" className="flex items-center gap-2 md:gap-4 group flex-shrink-0">
  {/* Logo Image Container */}
  <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
    <img 
      src="https://medikold.com/wp-content/uploads/2020/10/medikold.png" 
      alt="Medikold Logo" 
      className="w-full h-full object-contain drop-shadow-sm"
    />
  </div>
  
  {/* Brand Name */}
  <span className="text-[24px] lg:text-[32px] font-extrabold tracking-tight text-[#0F172A] font-sans">
    Medi<span className="text-[#4B55FB]">kold</span>
  </span>
</Link>

            {/* ── DESKTOP NAV ── */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Services Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsServicesOpen((open) => !open)}
                  className="mk-font-ui flex items-center gap-1.5 px-4 py-2 rounded-xl text-[14px] font-semibold transition-all duration-200"
                  style={{
                    color: isServicesOpen ? "#4B55FB" : "#475569",
                    background: isServicesOpen ? "#EEF2FF" : "transparent",
                  }}
                >
                  Services
                  <motion.svg
                    animate={{ rotate: isServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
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
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[500px] rounded-2xl p-4 z-[110]"
                      style={{
                        background: "white",
                        border: "1px solid #F1F5F9",
                        boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset",
                      }}
                    >
                      {/* Grid */}
                      <div className="flex flex-col gap-1">
                        {serviceItems.map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onMouseEnter={() => setActiveItem(item.title)}
                            onMouseLeave={() => setActiveItem(null)}
                            onClick={() => setIsServicesOpen(false)}
                            className="group flex items-start gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200"
                            style={{
                              background: activeItem === item.title ? "#F8FAFC" : "transparent",
                            }}
                          >
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                              style={{ background: item.bg, color: item.color }}
                            >
                              {item.icon}
                            </div>
                            <div className="pt-0.5">
                              <p
                                className="mk-font-ui text-[14px] leading-tight transition-colors duration-150"
                                style={{
                                  fontWeight: 700,
                                  color: activeItem === item.title ? item.color : "#0F172A",
                                }}
                              >
                                {item.title}
                              </p>
                              <p className="mk-font-ui text-[13px] text-slate-500 leading-snug mt-1">{item.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* Footer strip */}
                      <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between gap-4 px-2">
                        <p className="mk-font-ui text-[12px] text-slate-400 leading-snug">
                          Comprehensive medical services delivered to your door.
                        </p>
                        <Link
                          href="/service"
                          onClick={() => setIsServicesOpen(false)}
                          className="mk-font-ui flex-shrink-0 text-[12px] font-bold text-[#4B55FB] flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          View all
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { label: "About", href: "/about" },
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
              {/* Phone Number */}
              <Link 
                href="tel:+919116146665"
                className="flex items-center gap-2 text-[#0F172A] hover:text-[#4B55FB] font-bold text-[15px] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#EEF2FF] flex items-center justify-center text-[#4B55FB]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                +91 91161 46665
              </Link>
             
              <Link
                href="https://wa.me/918816864694?text=Hello%20Medikold%2C%20I%20would%20like%20to%20know%20more%20about%20the%20services"
                className="mk-font-ui relative inline-flex items-center gap-2 text-white text-[14px] font-bold px-6 py-2.5 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-px active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #4B55FB 0%, #7C3AED 100%)",
                  boxShadow: "0 4px 16px rgba(75,85,251,0.35)",
                }}
              >
                <span>Contact</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
              className="lg:hidden mx-5 mt-2 rounded-2xl p-5 flex flex-col gap-1"
              style={{
                background: "rgba(255,255,255,0.97)",
                border: "1px solid #F1F5F9",
                boxShadow: "0 16px 48px rgba(0,0,0,0.1)",
              }}
            >
              <p className="mk-font-ui text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Services</p>
              {serviceItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: item.bg, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <span className="mk-font-ui text-[14px] font-semibold text-slate-800">{item.title}</span>
                </Link>
              ))}
              <div className="my-2 border-t border-slate-100" />
              {[
                { label: "About", href: "/about" },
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
              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
                {/* Phone Number Mobile */}
                <Link 
                  href="tel:+919116146665"
                  className="flex items-center justify-center gap-2 text-[#0F172A] font-bold text-[15px] py-2 bg-[#EEF2FF] rounded-xl text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B55FB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  +91-9116146665
                </Link>
                <Link
                  href="https://wa.me/918816864694?text=Hello%20Medikold%2C%20I%20would%20like%20to%20know%20more%20about%20the%20services"
                  className="mk-font-ui text-white text-[14px] font-bold px-6 py-3 rounded-xl text-center"
                  style={{ background: "linear-gradient(135deg,#4B55FB,#7C3AED)", boxShadow: "0 4px 16px rgba(75,85,251,0.3)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
