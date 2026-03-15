"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  initialOpenId?: string;
}

export default function FaqAccordion({ items, initialOpenId }: FaqAccordionProps) {
  const defaultOpenId = initialOpenId ?? items[0]?.id ?? "";
  const [openId, setOpenId] = useState(defaultOpenId);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div className="accordion-item" key={item.id}>
            <h2 className="accordion-header" id={`faq-heading-${item.id}`}>
              <button
                className={`accordion-button mk-font-ui${isOpen ? "" : " collapsed"}`}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-collapse-${item.id}`}
              >
                {item.q}
              </button>
            </h2>
            <div
              id={`faq-collapse-${item.id}`}
              className="accordion-collapse"
              aria-labelledby={`faq-heading-${item.id}`}
              style={{ display: isOpen ? "block" : "none" }}
            >
              <div className="accordion-body">
                <p className="mk-font-ui">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
