"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className={`border rounded-2xl overflow-hidden transition-colors duration-150 ${
            open === i
              ? "border-indigo-500/40 bg-white/[0.08]"
              : "border-white/10 bg-white/5 hover:border-white/20"
          }`}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 p-5 text-right cursor-pointer"
            aria-expanded={open === i}
            aria-controls={`faq-${i}`}
          >
            <span className={`font-semibold text-base leading-snug ${open === i ? "text-indigo-300" : "text-white"}`}>
              {item.question}
            </span>
            <span
              className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                open === i ? "bg-indigo-500 text-white rotate-45" : "bg-white/10 text-slate-400"
              }`}
              aria-hidden="true"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </span>
          </button>

          <div
            id={`faq-${i}`}
            role="region"
            className={`transition-all duration-200 ease-in-out overflow-hidden ${
              open === i ? "max-h-96" : "max-h-0"
            }`}
          >
            <div className="px-5 pb-5 text-slate-400 leading-relaxed text-base border-t border-white/10 pt-4">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
