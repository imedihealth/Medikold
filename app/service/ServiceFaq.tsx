"use client";

import { useState } from "react";

type ServiceFaqItem = {
  id: string;
  q: string;
  a: string;
};

type ServiceFaqProps = {
  items: ServiceFaqItem[];
  initialOpenId?: string;
};

export default function ServiceFaq({ items, initialOpenId }: ServiceFaqProps) {
  const [openFaq, setOpenFaq] = useState(initialOpenId ?? items[0]?.id ?? "");

  const toggleFaq = (id: string) => {
    setOpenFaq((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openFaq === item.id;

        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-theme-primary/25 shadow-lg"
                : "border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleFaq(item.id)}
              className="w-full text-left px-6 py-5 md:px-8 md:py-6 flex justify-between items-center gap-4 group"
            >
              <span
                className={`mk-font-ui text-xl md:text-2xl font-bold leading-snug transition-colors duration-200 ${
                  isOpen
                    ? "text-theme-primary"
                    : "text-gray-900 group-hover:text-theme-primary"
                }`}
              >
                {index + 1}. {item.q}
              </span>
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isOpen
                    ? "bg-theme-primary text-white"
                    : "bg-gray-100 text-gray-400 group-hover:bg-theme-primary/10 group-hover:text-theme-primary"
                }`}
              >
                <i
                  className={`fa-regular ${
                    isOpen ? "fa-minus" : "fa-plus"
                  } text-sm`}
                ></i>
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="mk-font-ui px-6 pb-6 md:px-8 md:pb-7 text-gray-500 leading-relaxed text-xl">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
