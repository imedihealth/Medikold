"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const platformItems = [
  {
    title: "Move-Ins",
    desc: "Modern, fully-digital move-in experiences.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    color: "#4B55FB",
    bg: "#EEF2FF",
  },
  {
    title: "EHR",
    desc: "Easy-to-use EHR for proactive care strategies.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    title: "eMAR",
    desc: "Smarter medication management & operations.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    color: "#E11D48",
    bg: "#FFF1F2",
  },
  {
    title: "Insights",
    desc: "Proactive intelligence and advanced analytics.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    color: "#EA580C",
    bg: "#FFF7ED",
  },
  {
    title: "Billing & Payments",
    desc: "Integrated platform for billing transparency.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
      </svg>
    ),
    color: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    title: "Care Track",
    desc: "Mobile-first solution for daily care delivery.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
];

export function ModernNavbar() {
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);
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
        <div className="mx-auto max-w-[1380px] px-5">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-between rounded-[18px] px-6 py-3 transition-all duration-500 overflow-hidden"
            style={{
              boxShadow: scrolled
                ? "0 8px 40px rgba(0,0,0,0.10), 0 1px 0 rgba(255,255,255,0.8) inset"
                : "0 4px 24px rgba(0,0,0,0.04)",
            }}
          >
            {/* Absolute background perfectly sized to avoid Chromium rendering bugs */}
            <div 
              className="absolute inset-0 z-[-1] transition-colors duration-500" 
              style={{
                background: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.6)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.5)",
              }}
            />

            {/* ── LOGO ── */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-lg transition-transform duration-200 group-hover:scale-105"
                style={{ background: "linear-gradient(135deg, #4B55FB 0%, #7C3AED 100%)" }}
              >
                M
              </div>
              <span className="text-[22px] font-serif font-bold tracking-tight text-[#0F172A]">
                Medikold
              </span>
            </Link>

            {/* ── DESKTOP NAV ── */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Platform Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsPlatformOpen(true)}
                onMouseLeave={() => setIsPlatformOpen(false)}
              >
                <button
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-[14px] font-semibold transition-all duration-200"
                  style={{
                    color: isPlatformOpen ? "#4B55FB" : "#475569",
                    background: isPlatformOpen ? "#EEF2FF" : "transparent",
                  }}
                >
                  Platform
                  <motion.svg
                    animate={{ rotate: isPlatformOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <path d="M19 9l-7 7-7-7"/>
                  </motion.svg>
                </button>

                {/* ── MEGA MENU ── */}
                <AnimatePresence>
                  {isPlatformOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 -translate-x-1/3 mt-3 w-[680px] rounded-2xl p-6 z-[110]"
                      style={{
                        background: "white",
                        border: "1px solid #F1F5F9",
                        boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset",
                      }}
                    >
                      {/* Grid */}
                      <div className="grid grid-cols-2 gap-2">
                        {platformItems.map((item) => {
                          const slug = `/${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
                          return (
                            <Link href={slug} key={item.title}>
                              <motion.div
                                onHoverStart={() => setActiveItem(item.title)}
                                onHoverEnd={() => setActiveItem(null)}
                                className="group flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200"
                                style={{
                                  background: activeItem === item.title ? "#F8FAFC" : "transparent",
                                }}
                              >
                                <div
                                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                                  style={{ background: item.bg, color: item.color }}
                                >
                                  {item.icon}
                                </div>
                                <div className="pt-0.5">
                                  <p
                                    className="text-[13px] font-700 leading-tight transition-colors duration-150"
                                    style={{
                                      fontWeight: 700,
                                      color: activeItem === item.title ? item.color : "#0F172A",
                                    }}
                                  >
                                    {item.title}
                                  </p>
                                  <p className="text-[12px] text-slate-400 leading-snug mt-0.5">{item.desc}</p>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Footer strip */}
                      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between gap-4">
                        <p className="text-[12px] text-slate-400 leading-snug">
                          A flexible, integrated platform that drives exceptional care.
                        </p>
                        <Link
                          href="/service"
                          className="flex-shrink-0 text-[12px] font-bold text-[#4B55FB] flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          See all features
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                          </svg>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {["About Us", "Services", "Pricing"].map((label) => {
                let href = `/${label.toLowerCase().replace(" ", "-")}`;
                if (label === "About Us") href = "/about";
                if (label === "Services") href = "/service";
                return (
                  <Link
                    key={label}
                    href={href}
                    className="px-4 py-2 rounded-xl text-[14px] font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all duration-200"
                  >
                    {label}
                  </Link>
                );
              })}
            </div>

            {/* ── RIGHT ACTIONS ── */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/login"
                className="text-[14px] font-semibold text-slate-500 hover:text-slate-900 transition-colors px-3 py-2"
              >
                Log in
              </Link>
              <Link
                href="/appointment"
                className="relative inline-flex items-center gap-2 text-white text-[14px] font-bold px-6 py-2.5 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-px active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #4B55FB 0%, #7C3AED 100%)",
                  boxShadow: "0 4px 16px rgba(75,85,251,0.35)",
                }}
              >
                <span>Request demo</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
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
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Platform</p>
              {platformItems.map((item) => {
                const slug = `/${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
                return (
                  <Link
                    key={item.title}
                    href={slug}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: item.bg, color: item.color }}
                    >
                      {item.icon}
                    </div>
                    <span className="text-[14px] font-semibold text-slate-800">{item.title}</span>
                  </Link>
                );
              })}
              <div className="my-2 border-t border-slate-100" />
              {["About Us", "Services", "Pricing"].map((label) => {
                let href = `/${label.toLowerCase().replace(" ", "-")}`;
                if (label === "About Us") href = "/about";
                if (label === "Services") href = "/service";
                return (
                  <Link
                    key={label}
                    href={href}
                    className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </Link>
                );
              })}
              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
                <Link href="/login" className="px-3 py-2.5 text-[14px] font-semibold text-slate-600 text-center">Log in</Link>
                <Link
                  href="/appointment"
                  className="text-white text-[14px] font-bold px-6 py-3 rounded-xl text-center"
                  style={{ background: "linear-gradient(135deg,#4B55FB,#7C3AED)", boxShadow: "0 4px 16px rgba(75,85,251,0.3)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  Request demo
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}