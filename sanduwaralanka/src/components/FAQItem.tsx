"use client";

import { useState } from "react";

interface FAQItemProps {
  faq: {
    question: string;
    answer: string;
  };
  index: number;
}

export default function FAQItem({ faq, index }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="fade-in-up border border-divider rounded-xl overflow-hidden" style={{ animationDelay: `${(index + 1) * 0.05}s` }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 md:py-6 text-left flex items-center justify-between gap-4 focus-visible"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <h3 className="text-lg md:text-xl font-semibold text-cocoa pr-8">{faq.question}</h3>
        <svg
          className={`w-5 h-5 text-muted flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        className="overflow-hidden transition-all duration-300"
      >
        <div className={`px-6 pb-5 md:pb-6 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
          <p className="text-muted leading-relaxed">{faq.answer}</p>
        </div>
      </div>
    </article>
  );
}