"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useBgImageLoader } from "@/app/hooks/useBgImageLoader";

export default function HeroSection() {
  const bgStatus = useBgImageLoader("/assets/imgs/hero/hero-1.png");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]">
      {/* Dynamic Background */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-[3000ms] ease-out z-0 ${
          bgStatus === "loaded" ? "scale-100 opacity-60" : "scale-110 opacity-0"
        }`}
        style={{ backgroundImage: "url('/assets/imgs/hero/hero-1.png')" }}
      />
      
      {/* Premium Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-0" />

      <motion.div 
        className="container mx-auto px-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-5xl">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-12 bg-theme-secondary" />
            <span className="text-sm font-bold tracking-[0.3em] text-theme-secondary uppercase">
              The Future of Diagnostics
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-white text-6xl md:text-8xl lg:text-[110px] font-black leading-[0.9] mb-8 tracking-tighter">
            MASTERING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/20">THE NEURAL</span> <br />
            <span className="italic text-theme-secondary">FRONTIER</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-white/50 text-xl md:text-2xl max-w-2xl mb-12 font-light leading-relaxed">
            Harnessing advanced IoT and AI to map the human consciousness with unprecedented clinical precision.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-12">
            <Link 
              href="/service" 
              className="relative group overflow-hidden px-12 py-5 bg-white text-black font-black rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 uppercase tracking-tighter">Start Consultation</span>
              <div className="absolute inset-0 bg-theme-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>

            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-white/20 scale-150 animate-pulse" />
                <a
                  className="relative flex items-center justify-center w-20 h-20 rounded-full border border-white/30 bg-white/5 backdrop-blur-md group-hover:bg-theme-secondary group-hover:border-theme-secondary transition-all duration-500"
                  href="https://www.youtube.com/watch?v=MJMMZvBK6nU"
                >
                  <i className="fa-sharp fa-solid fa-play text-white text-xl ml-1"></i>
                </a>
              </div>
              <div className="flex flex-col">
                <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Virtual Tour</span>
                <span className="text-white text-sm font-bold uppercase tracking-widest border-b border-white/20 group-hover:border-theme-secondary transition-all">Live Surgery</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Modern Bottom Decor */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="flex items-center gap-4 text-white/20 text-xs font-bold rotate-90 origin-right tracking-[0.5em] uppercase">
          <span>Scroll to Explore</span>
          <div className="w-20 h-[1px] bg-white/20" />
        </div>
      </div>
    </section>
  );
}