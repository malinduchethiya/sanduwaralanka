"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function ProcessPage() {
  const { config, isLoading } = useSiteConfig();
  const { business, processSteps } = config;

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

  const whatsappUrl = `https://wa.me/${business.whatsapp?.replace(/[^0-9]/g, "") || ""}`;
  const whatsappMessage = encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.");

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center bg-white overflow-hidden">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 fade-in-up">
              <span className="eyebrow">HOW IT WORKS</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cocoa leading-[1.1] mb-6 text-balance">
                Simple sourcing.<br />Direct communication.
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
                We keep the purchasing process straightforward — from your first inquiry
                to delivery coordination, you'll deal directly with our team.
              </p>
            </div>
            <div className="lg:col-span-5 relative fade-in-up-delay-1">
              <div className="aspect-square md:aspect-[4/3] relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/process-hero.svg"
                  alt="Coconut coir supply process - from plantation to delivery"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section bg-white" aria-labelledby="steps-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <h2 id="steps-heading" className="sr-only">Our Supply Process</h2>
          </div>

          <div className="relative">
            {/* Connecting line on desktop */}
            <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-0.5 h-[calc(100%-4rem)] bg-divider" aria-hidden="true" />

            <div className="grid md:grid-cols-3 gap-12 lg:gap-16 relative">
              {processSteps.map((step, index) => (
                <div key={step.number} className="relative fade-in-up" style={{ animationDelay: `${(index + 1) * 0.15}s` }}>
                  {/* Step Number */}
                  <div className="text-center md:text-left lg:text-center mb-6">
                    <span className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-chocolate/10 block mb-2">{step.number}</span>
                    <h3 className="text-2xl md:text-3xl text-cocoa mb-4">{step.title}</h3>
                  </div>

                  {/* Step Image */}
                  <div className="aspect-[4/3] relative overflow-hidden rounded-xl mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                    <img
                      src={`/images/process-${step.number}.svg`}
                      alt={`Process step ${step.number}: ${step.title}`}
                      className="absolute inset-0 w-full h-full object-cover opacity-85"
                      loading="lazy"
                    />
                  </div>

                  {/* Step Description */}
                  <div className="text-center md:text-left lg:text-center">
                    <p className="text-muted text-lg leading-relaxed">{step.description}</p>
                  </div>

                  {/* Connector dots on mobile */}
                  {index < processSteps.length - 1 && (
                    <div className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-chocolate/20 rounded-full border-2 border-white z-10" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Process Explanation */}
      <section className="section bg-cream" aria-labelledby="detailed-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 fade-in-up">
              <span className="eyebrow">DETAILED PROCESS</span>
              <h2 id="detailed-heading" className="text-3xl md:text-4xl text-cocoa mb-6 text-balance">
                From inquiry to delivery —<br />what to expect.
              </h2>
            </div>

            <div className="space-y-10">
              <article className="fade-in-up bg-white border border-divider rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-chocolate/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-chocolate">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl text-cocoa mb-3">You Contact Us with Requirements</h3>
                    <p className="text-muted leading-relaxed">
                      Reach out via phone, WhatsApp, email, or our contact form. Tell us what you're looking for —
                      the specific product (coconut husks, coir fibre, or husk chips), estimated quantities,
                      preferred delivery location, and any specific grade or specification requirements.
                    </p>
                    <p className="text-muted leading-relaxed mt-3">
                      The more details you provide upfront, the more accurate our response can be.
                    </p>
                  </div>
                </div>
              </article>

              <article className="fade-in-up-delay-1 bg-white border border-divider rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-chocolate/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-chocolate">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl text-cocoa mb-3">We Confirm Availability &amp; Specifications</h3>
                    <p className="text-muted leading-relaxed">
                      Our team reviews your request against current stock and upcoming collection schedules.
                      We'll confirm what grades are available, provide product specifications for those grades,
                      and let you know realistic timelines for supply.
                    </p>
                    <p className="text-muted leading-relaxed mt-3">
                      If we don't have exactly what you need, we'll be upfront about alternatives or timelines.
                    </p>
                  </div>
                </div>
              </article>

              <article className="fade-in-up-delay-2 bg-white border border-divider rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-chocolate/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-chocolate">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl text-cocoa mb-3">You Receive a Quotation</h3>
                    <p className="text-muted leading-relaxed">
                      Based on your requirements and our current supply situation, we'll provide a quotation
                      covering product pricing (typically per kg or per bale/block), estimated delivery costs
                      to your location, and any applicable terms.
                    </p>
                    <p className="text-muted leading-relaxed mt-3">
                      Pricing varies by grade, quantity, season, and delivery distance — we don't publish
                      fixed price lists because these factors change regularly.
                    </p>
                  </div>
                </div>
              </article>

              <article className="fade-in-up-delay-3 bg-white border border-divider rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-chocolate/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-chocolate">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl text-cocoa mb-3">Agreement on Terms</h3>
                    <p className="text-muted leading-relaxed">
                      Once you review the quotation, we discuss and agree on the final quantity, payment terms,
                      delivery schedule, and any specific packing or documentation requirements.
                    </p>
                    <p className="text-muted leading-relaxed mt-3">
                      This is a direct conversation — we're flexible and aim to find arrangements that work
                      for both parties.
                    </p>
                  </div>
                </div>
              </article>

              <article className="fade-in-up-delay-4 bg-white border border-divider rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-chocolate/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-chocolate">5</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl text-cocoa mb-3">Preparation &amp; Delivery</h3>
                    <p className="text-muted leading-relaxed">
                      We prepare your order according to the agreed specifications — sorting, grading, packing,
                      and loading. We coordinate logistics for delivery to your specified location and keep you
                      informed of the timeline.
                    </p>
                    <p className="text-muted leading-relaxed mt-3">
                      After delivery, we follow up to confirm everything meets your expectations.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* What to Provide When Requesting a Quotation */}
      <section className="section bg-white" aria-labelledby="requirements-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 fade-in-up">
              <span className="eyebrow">GETTING A QUOTE</span>
              <h2 id="requirements-heading" className="text-3xl md:text-4xl text-cocoa mb-6 text-balance">
                What to provide when<br />requesting a quotation.
              </h2>
              <p className="text-muted text-lg leading-relaxed">
                The more information you share upfront, the faster and more accurate our response.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="fade-in-up bg-sky-50 border border-sky-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-5 h-5 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <h3 className="text-xl text-cocoa">Product Required</h3>
                </div>
                <ul className="space-y-2 text-muted text-sm" role="list">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Coconut Husks / Coir Fibre / Husk Chips
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Specific grade if known (e.g., fibre length, chip size)
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Intended application (helps us recommend the right grade)
                  </li>
                </ul>
              </div>

              <div className="fade-in-up-delay-1 bg-green-50 border border-green-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-5 h-5 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl text-cocoa">Estimated Quantity</h3>
                </div>
                <ul className="space-y-2 text-muted text-sm" role="list">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Approximate weight (kg, metric tons) or volume
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    One-time order or recurring supply needs
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Preferred packaging (bales, blocks, loose bulk)
                  </li>
                </ul>
              </div>

              <div className="fade-in-up-delay-2 bg-cream border border-divider rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-5 h-5 text-chocolate" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl text-cocoa">Delivery Location</h3>
                </div>
                <ul className="space-y-2 text-muted text-sm" role="list">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Full delivery address (city, district, country)
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Port of discharge (for international shipments)
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Any access restrictions or special delivery requirements
                  </li>
                </ul>
              </div>

              <div className="fade-in-up-delay-3 bg-sky-50 border border-sky-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-5 h-5 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl text-cocoa">Specific Requirements</h3>
                </div>
                <ul className="space-y-2 text-muted text-sm" role="list">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Moisture content, EC, pH requirements
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Fibre length, impurity limits, chip size distribution
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Documentation needs (certificates, test reports)
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Timeline / urgency of requirement
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white border-t border-divider" aria-labelledby="process-cta-heading">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto fade-in-up">
            <h2 id="process-cta-heading" className="text-3xl md:text-4xl text-cocoa mb-4">
              Ready to start the conversation?
            </h2>
            <p className="text-muted mb-8">
              Share your requirements and we'll respond with availability, specifications, and pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn btn-primary btn-lg focus-visible">
                Send Inquiry Form
              </a>
              <a
                href={`${whatsappUrl}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg focus-visible"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}