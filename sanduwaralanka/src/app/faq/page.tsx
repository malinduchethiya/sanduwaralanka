"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";
import FAQItem from "@/components/FAQItem";

export default function FAQPage() {
  const { config, isLoading } = useSiteConfig();
  const { faqData } = config;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-chocolate border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center bg-white overflow-hidden">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 fade-in-up">
              <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cocoa leading-[1.1] mb-6 text-balance">
                Your questions,<br />answered directly.
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
                Quick answers to the most common inquiries we receive.
                Can't find what you're looking for? <a href="/contact" className="text-coconut-green hover:underline font-medium">Contact us directly</a>.
              </p>
            </div>
            <div className="lg:col-span-5 relative fade-in-up-delay-1">
              <div className="aspect-square md:aspect-[4/3] relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/faq-hero.svg"
                  alt="Coconut husks and coir products - frequently asked questions"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section bg-white" aria-labelledby="faq-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12 fade-in-up">
              <h2 id="faq-heading" className="sr-only">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4" role="list">
              {faqData.map((faq, index) => (
                <FAQItem key={index} faq={faq} index={index} />
              ))}
            </div>

            {/* Contact CTA */}
            <div className="text-center mt-16 fade-in-up">
              <div className="inline-flex items-center gap-2 px-6 py-4 bg-sky-50 border border-sky-100 rounded-xl mb-6">
                <svg className="w-6 h-6 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h4m4 0h4m-8-4v4m0-12v4m0 12v4" />
                </svg>
                <span className="text-cocoa font-medium">Didn't find your answer?</span>
              </div>
              <a href="/contact" className="btn btn-primary btn-lg focus-visible">
                Contact Us Directly
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}