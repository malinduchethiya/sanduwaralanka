"use client";

import Link from "next/link";
import { useSiteConfig } from "@/hooks/useSiteConfig";

const whatsappMessage = encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.");

export default function HomePage() {
  const { config, isLoading } = useSiteConfig();
  const { business, products, whyChooseUs, processSteps } = config;
  const whatsappUrl = `https://wa.me/${business.whatsapp?.replace(/[^0-9]/g, "") || ""}?text=${whatsappMessage}`;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-green border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section - Asymmetric Split Screen */}
      <section className="relative min-h-[90vh] md:min-h-[100vh] flex items-center overflow-hidden bg-gradient-hero">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Left Side - Content (45%) */}
            <div className="lg:col-span-5 order-2 lg:order-1 fade-in-up slide-in-left">
              <span className="eyebrow">SRI LANKAN COCONUT RAW MATERIALS</span>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-navy leading-[1.1] mb-6 text-balance">
                From Coconut Husks to<br />
                <span className="text-green">Valuable Natural Materials</span>
              </h1>
              <p className="text-lg md:text-xl text-slate leading-relaxed mb-8 max-w-lg">
                {business.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/contact"
                  className="btn btn-primary btn-lg focus-visible"
                >
                  Request a Quotation
                </Link>
                <Link
                  href="/products"
                  className="btn btn-secondary btn-lg focus-visible"
                >
                  Explore Our Products
                </Link>
              </div>
              <p className="text-sm text-slate font-medium">
                Direct supplier &bull; Bulk inquiries welcome
              </p>
            </div>

            {/* Right Side - Image (55%) */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative fade-in-up slide-in-right" style={{ animationDelay: '0.1s' }}>
              <div className="aspect-hero relative overflow-hidden organic-mask-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-sky via-green-soft to-white" aria-hidden="true" />
                <img
                  src="/images/hero-coconut-husks.svg"
                  alt="Naturally collected coconut husks in a Sri Lankan coconut plantation with lush green palms and tropical sunlight"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent" aria-hidden="true" />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-16 w-32 h-32 md:w-48 md:h-48 border-2 border-green/30 rounded-full opacity-50" aria-hidden="true" />
              <div className="absolute -top-8 -left-8 md:-top-12 md:-left-16 w-24 h-24 md:w-32 md:h-32 border-2 border-sky/50 rounded-full opacity-50" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="section-sm bg-white border-y border-divider" aria-labelledby="trust-heading">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {whyChooseUs.map((item, index) => (
              <div key={item.title} className="text-center fade-in-up" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center bg-green/10 rounded-full">
                  <svg className="w-5 h-5 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />}
                    {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />}
                    {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h4m4 0h4m-8-4v4m0-12v4m0 12v4" />}
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-navy mb-1">{item.title}</h3>
                <p className="text-xs text-slate">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Introduction Section */}
      <section className="section bg-white" aria-labelledby="products-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <span className="eyebrow">OUR MATERIALS</span>
            <h2 id="products-heading" className="text-5xl md:text-6xl text-navy mb-6 text-balance">
              Natural Materials.<br />Multiple Possibilities.
            </h2>
            <p className="text-lg md:text-xl text-slate leading-relaxed">
              Discover coconut-based raw materials collected and supplied for businesses across Sri Lanka and beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {products.map((product, index) => (
              <article key={product.id} className="fade-in-up" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                <div className="aspect-4-3 relative overflow-hidden organic-mask mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky via-green-soft to-white" aria-hidden="true" />
                  <img
                    src={product.image || "/images/coconut-husks.svg"}
                    alt={`${product.name} - ${product.shortDescription}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl text-navy mb-3">{product.name}</h3>
                  <p className="text-slate mb-6">{product.shortDescription}</p>
                  <Link
                    href={`/products/${product.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-green hover:text-green-light transition-colors focus-visible"
                  >
                    View Product
                    <svg className="w-4 h-4 transition-transform hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12 fade-in-up-delay-3">
            <Link href="/products" className="btn btn-outline btn-lg focus-visible">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-sky-light" aria-labelledby="why-choose-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <span className="eyebrow">WHY CHOOSE US</span>
            <h2 id="why-choose-heading" className="text-5xl md:text-6xl text-navy mb-6 text-balance">
              Rooted in Nature.<br />Built on Reliability.
            </h2>
            <p className="text-lg md:text-xl text-slate leading-relaxed">
              We connect Sri Lanka&apos;s coconut-growing regions with businesses that depend on quality natural raw materials.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={item.title} className="fade-in-up text-center" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-6 flex items-center justify-center bg-white border border-divider rounded-full">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />}
                    {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />}
                    {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h4m4 0h4m-8-4v4m0-12v4m0 12v4" />}
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl text-navy mb-2">{item.title}</h3>
                <p className="text-sm md:text-base text-slate">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="section bg-white" aria-labelledby="process-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <span className="eyebrow">OUR PROCESS</span>
            <h2 id="process-heading" className="text-5xl md:text-6xl text-navy mb-6 text-balance">
              From Coconut Plantation<br />to Your Business.
            </h2>
          </div>

          <div className="relative">
            {/* Connecting line on desktop */}
            <div className="hidden lg:block absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-[calc(100%-2.5rem)] bg-green/20" aria-hidden="true" />

            <div className="grid md:grid-cols-3 gap-12 lg:gap-16 relative">
              {processSteps.map((step, index) => (
                <div key={step.number} className="relative fade-in-up" style={{ animationDelay: `${(index + 1) * 0.15}s` }}>
                  <div className="text-center md:text-left lg:text-center">
                    <span className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-green/10 block mb-2">{step.number}</span>
                    <h3 className="text-xl md:text-2xl text-navy mb-3">{step.title}</h3>
                    <p className="text-slate">{step.description}</p>
                  </div>

                  {/* Step image placeholder */}
                  <div className="mt-8 aspect-4-3 relative overflow-hidden organic-mask">
                    <div className="absolute inset-0 bg-gradient-to-br from-sky via-green-soft to-white" aria-hidden="true" />
                    <div className="absolute inset-0 w-full h-full object-cover opacity-80 bg-gradient-to-br from-sky via-green-soft to-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="section bg-gradient-green-sky relative overflow-hidden" aria-labelledby="sustainability-heading">
        <div className="container-wide mx-auto px-6">
          <div className="relative aspect-hero md:aspect-[3/1] organic-mask overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky via-green-soft to-white" aria-hidden="true" />
            <img
              src="/images/sustainability.svg"
              alt="Natural coconut husks and tropical greenery in a Sri Lankan coconut plantation"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/40 via-navy/10 to-transparent" aria-hidden="true" />

            <div className="relative z-10 flex items-center h-full p-8 md:p-16 lg:p-24">
              <div className="max-w-2xl">
                <span className="eyebrow text-white/80">SUSTAINABILITY</span>
                <h2 id="sustainability-heading" className="text-5xl md:text-6xl lg:text-7xl text-white font-bold mb-6 leading-tight text-balance">
                  Making More of Nature&apos;s Resources.
                </h2>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                  Coconut husks and coir are natural materials that can be used in suitable agricultural, horticultural, and industrial applications.
                  By utilizing these renewable resources, we help reduce waste from coconut processing while providing sustainable alternatives
                  for growing media, erosion control, and various industrial uses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section bg-white" aria-labelledby="cta-heading">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto fade-in-up">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2 id="cta-heading" className="text-5xl md:text-6xl lg:text-7xl text-navy mb-6 leading-tight text-balance">
              Looking for a Dependable<br />Coconut Raw-Material Supplier?
            </h2>
            <p className="text-lg md:text-xl text-slate mb-10 leading-relaxed">
              Tell us what you need. We&apos;ll help you understand product availability, quantities, and pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn btn-primary btn-lg focus-visible">
                Contact Our Team
              </Link>
              <a
                href={`${whatsappUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg focus-visible"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}