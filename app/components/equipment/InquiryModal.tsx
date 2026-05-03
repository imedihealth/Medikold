"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipmentName?: string;
}

export default function InquiryModal({ isOpen, onClose, equipmentName }: InquiryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end font-inter overflow-hidden">
          {/* Backdrop blur overlay */}
          <motion.div 
            className="absolute inset-0 bg-[#141414]/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          
          {/* Modal Panel */}
          <motion.div 
            className="relative w-full max-w-[500px] h-full bg-white flex flex-col border-l border-[#262626]/[0.12] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-[#262626]/[0.12]">
              <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#262626]">
                Initiate Inquiry
              </div>
              <button 
                onClick={onClose} 
                className="p-2 transition-colors hover:bg-[#262626]/5 rounded-none"
              >
                <X size={20} className="text-[#262626]" />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-8 flex-1 overflow-y-auto">
              {equipmentName && (
                <div className="mb-10 p-6 bg-[#f8f8f8] border border-[#262626]/[0.08]">
                  <div className="text-[11px] text-[#757575] font-bold uppercase tracking-[0.1em] mb-2">
                    Selected Product
                  </div>
                  <div className="text-2xl font-light text-[#262626] uppercase">
                    {equipmentName}
                  </div>
                </div>
              )}
              
              <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.1em] text-[#757575] mb-2 uppercase">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-[#262626]/20 py-3 text-[15px] text-[#262626] placeholder-[#bbbbbb] focus:outline-none focus:border-[#1c69d4] transition-colors rounded-none" 
                    placeholder="Dr. John Doe" 
                  />
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.1em] text-[#757575] mb-2 uppercase">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-[#262626]/20 py-3 text-[15px] text-[#262626] placeholder-[#bbbbbb] focus:outline-none focus:border-[#1c69d4] transition-colors rounded-none" 
                    placeholder="john@clinic.com" 
                  />
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.1em] text-[#757575] mb-2 uppercase">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-b border-[#262626]/20 py-3 text-[15px] text-[#262626] placeholder-[#bbbbbb] focus:outline-none focus:border-[#1c69d4] transition-colors rounded-none" 
                    placeholder="+1 (...) ..." 
                  />
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.1em] text-[#757575] mb-2 uppercase">Message</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-[#f8f8f8] border border-[#262626]/10 p-4 text-[15px] text-[#262626] placeholder-[#bbbbbb] focus:outline-none focus:border-[#1c69d4] transition-colors resize-none rounded-none" 
                    placeholder="I would like to receive clinical data and pricing..." 
                  />
                </div>
              </form>
            </div>
            
            {/* Footer */}
            <div className="p-8 border-t border-[#262626]/[0.12] bg-[#f8f8f8]">
              <button 
                type="button" 
                onClick={onClose}
                className="w-full py-4 bg-[#262626] text-white text-[13px] font-bold tracking-[0.14em] uppercase hover:bg-[#1c69d4] transition-colors rounded-none border-none shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(28,105,212,0.23)]"
              >
                Submit Inquiry
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
