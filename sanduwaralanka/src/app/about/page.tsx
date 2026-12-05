"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function AboutPage() {
  const { config, isLoading } = useSiteConfig();
  const { business, whyChooseUs, processSteps } = config;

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

  const whatsappUrl = `https://wa.me/${business.whatsapp?.replace(/[^0-9]/g, "") || ""}?text=${encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.")}`;

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center bg-white overflow-hidden">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 fade-in-up">
              <span className="eyebrow">ABOUT SANDUWARA LANKA</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cocoa leading-[1.1] mb-6 text-balance">
                Connected to Sri Lanka&apos;s<br />coconut-growing communities.
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
                Our business focuses on collecting and supplying coconut-based raw materials,
                helping customers connect directly with the natural resources of Sri Lanka.
              </p>
            </div>
            <div className="lg:col-span-5 relative fade-in-up-delay-1">
              <div className="aspect-square md:aspect-[4/3] relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/about-hero.svg"
                  alt="Coconut plantation landscape in Sri Lanka with workers collecting husks"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Introduction */}
      <section className="section bg-white" aria-labelledby="intro-heading">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 fade-in-up">
              <h2 id="intro-heading" className="text-3xl md:text-4xl text-cocoa mb-6">Our Business</h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted">
                  Sanduwara Lanka operates as a direct supplier of coconut-based raw materials,
                  specializing in coconut husks, coconut coir fibre, and coconut husk chips.
                  We work closely with local coconut estates and farming communities in Sri Lanka's
                  coconut-growing regions to collect and supply these natural materials.
                </p>
                <p className="text-muted">
                  Our approach is straightforward: we focus on reliable sourcing, clear communication,
                  and flexible supply arrangements that work for our customers' business needs.
                  We don't operate as a traditional retail store — we're a B2B supplier working directly
                  with businesses that need dependable access to quality coconut coir materials.
                </p>
                <p className="text-muted">
                  Whether you're manufacturing coir products, preparing horticultural growing media,
                  or developing erosion control solutions, we aim to be a reliable source for your
                  raw material requirements.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 fade-in-up-delay-1">
              <div className="space-y-6">
                <div className="aspect-[4/3] relative overflow-hidden rounded-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                  <img
                    src="/images/about-business.svg"
                    alt="Coconut husk collection at a local estate"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[4/3] relative overflow-hidden rounded-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                  <img
                    src="/images/about-facility.svg"
                    alt="Processing facility with coir fibre"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The People Behind the Business */}
      <section className="section bg-cream" aria-labelledby="people-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <span className="eyebrow">THE PEOPLE</span>
            <h2 id="people-heading" className="text-4xl md:text-5xl text-cocoa mb-6 text-balance">
              The people behind<br />the business.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="fade-in-up text-center">
              <div className="aspect-square relative overflow-hidden rounded-xl mx-auto max-w-xs mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/team-collection.svg"
                  alt="Team members collecting coconut husks"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl text-cocoa mb-2">Collection Team</h3>
              <p className="text-muted">
                Local workers with generations of experience in coconut cultivation
                and husk collection from estates across the Kurunegala district.
              </p>
            </div>

            <div className="fade-in-up-delay-1 text-center">
              <div className="aspect-square relative overflow-hidden rounded-xl mx-auto max-w-xs mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/team-processing.svg"
                  alt="Processing team sorting and grading coir fibre"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl text-cocoa mb-2">Processing Team</h3>
              <p className="text-muted">
                Skilled operators managing the mechanical extraction, cleaning,
                and grading of coir fibre and husk chips to meet specifications.
              </p>
            </div>

            <div className="fade-in-up-delay-2 text-center">
              <div className="aspect-square relative overflow-hidden rounded-xl mx-auto max-w-xs mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/team-coordination.svg"
                  alt="Coordination team managing orders and logistics"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl text-cocoa mb-2">Coordination & Supply</h3>
              <p className="text-muted">
                Dedicated point of contact for customer inquiries, quotations,
                and delivery arrangements — ensuring clear communication throughout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coconut Sourcing & Collection */}
      <section className="section bg-white" aria-labelledby="sourcing-heading">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 fade-in-up">
              <div className="aspect-[3/4] relative overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/sourcing-plantation.svg"
                  alt="Coconut plantation in Sri Lanka with mature palms"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-7 fade-in-up-delay-1">
              <span className="eyebrow">SOURCING & COLLECTION</span>
              <h2 id="sourcing-heading" className="text-3xl md:text-4xl text-cocoa mb-6">Coconut sourcing and collection</h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted">
                  Our coconut husks are collected from mature coconuts in Sri Lanka's established
                  coconut-growing regions, primarily in the Kurunegala District — one of the country's
                  major coconut production areas.
                </p>
                <p className="text-muted">
                  We work with local coconut estates and smallholder farmers who supply husks
                  as part of the coconut processing chain. This direct relationship allows us to
                  maintain visibility into the source and quality of the materials we supply.
                </p>
                <p className="text-muted">
                  Collection is seasonal and depends on coconut harvest cycles. The husks are
                  gathered after the coconut water and kernel have been extracted for other uses,
                  making this a true utilization of what would otherwise be agricultural byproduct.
                </p>
                <p className="text-muted">
                  We sort collected husks at our facility, separating them by quality and intended
                  use — whether for fibre extraction, chip production, or direct supply as whole husks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment to Reliable Communication */}
      <section className="section bg-sky-soft" aria-labelledby="commitment-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <span className="eyebrow">OUR COMMITMENT</span>
            <h2 id="commitment-heading" className="text-4xl md:text-5xl text-cocoa mb-6 text-balance">
              Our commitment to<br />reliable communication.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="fade-in-up text-center p-6">
              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-white border border-divider rounded-full">
                <svg className="w-7 h-7 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h4m4 0h4m-8-4v4m0-12v4m0 12v4" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl text-cocoa mb-2">Direct Contact</h3>
              <p className="text-muted text-sm md:text-base">
                No automated systems or call centers. When you contact us, you speak directly
                with our team who understand the products and can address your specific needs.
              </p>
            </div>

            <div className="fade-in-up-delay-1 text-center p-6">
              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-white border border-divider rounded-full">
                <svg className="w-7 h-7 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl text-cocoa mb-2">Transparent Information</h3>
              <p className="text-muted text-sm md:text-base">
                We provide clear information about product availability, specifications, and
                realistic timelines. If we can't supply something, we'll tell you directly.
              </p>
            </div>

            <div className="fade-in-up-delay-2 text-center p-6">
              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-white border border-divider rounded-full">
                <svg className="w-7 h-7 text-coconut-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl text-cocoa mb-2">Follow Through</h3>
              <p className="text-muted text-sm md:text-base">
                From initial inquiry to delivery coordination, we aim to be responsive and
                keep you informed at each stage of the supply process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach to Serving Customers */}
      <section className="section bg-white" aria-labelledby="approach-heading">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 fade-in-up">
              <span className="eyebrow">CUSTOMER APPROACH</span>
              <h2 id="approach-heading" className="text-3xl md:text-4xl text-cocoa mb-6">Our approach to serving customers</h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted">
                  We understand that every customer has different requirements — different
                  product specifications, different quantities, different delivery needs,
                  and different timelines. Our approach is to listen first, then respond
                  with what we can realistically supply.
                </p>
                <p className="text-muted">
                  We don't maintain a fixed product catalog with set prices because coconut
                  coir materials vary by season, grade, and availability. Instead, we provide
                  quotations based on your specific requirements and current supply conditions.
                </p>
                <p className="text-muted">
                  This means when you contact us, we'll ask about:
                </p>
                <ul className="space-y-3 text-muted pl-6 list-disc">
                  <li>The specific product and grade you need</li>
                  <li>Estimated quantities and frequency</li>
                  <li>Delivery location and any logistics requirements</li>
                  <li>Any specific quality or specification requirements</li>
                  <li>Your timeline for supply</li>
                </ul>
                <p className="text-muted">
                  With this information, we can provide accurate availability and pricing,
              helping you make informed decisions for your business.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 fade-in-up-delay-1">
              <div className="aspect-[3/4] relative overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/sourcing-plantation.svg"
                  alt="Business discussion about coconut coir supply"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white border-t border-divider" aria-labelledby="about-cta-heading">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto fade-in-up">
            <h2 id="about-cta-heading" className="text-3xl md:text-4xl text-cocoa mb-4">
              Ready to discuss your requirements?
            </h2>
            <p className="text-muted mb-8">
              Contact us directly to learn more about current availability and how we can support your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn btn-primary btn-lg focus-visible">
                Contact Us
              </a>
              <a
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg focus-visible"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}