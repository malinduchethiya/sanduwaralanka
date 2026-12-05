"use client";

import Link from "next/link";
import { useSiteConfig } from "@/hooks/useSiteConfig";

const whatsappMessage = encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.");

export default function ProductsPage() {
  const { config, isLoading } = useSiteConfig();
  const { business, products } = config;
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
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center bg-white overflow-hidden">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 fade-in-up">
              <span className="eyebrow">PRODUCT CATALOG</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-navy leading-[1.1] mb-6 text-balance">
                Natural coconut materials<br />for your business.
              </h1>
              <p className="text-lg md:text-xl text-slate leading-relaxed max-w-2xl">
                Explore our available coconut-based raw materials and contact us for product specifications and bulk supply inquiries.
              </p>
            </div>
            <div className="lg:col-span-5 relative fade-in-up-delay-1">
              <div className="aspect-square md:aspect-[4/3] relative overflow-hidden organic-mask">
                <div className="absolute inset-0 bg-gradient-to-br from-sky via-green-soft to-white" aria-hidden="true" />
                <img
                  src="/images/products-hero.svg"
                  alt="Assortment of coconut husks, coir fibre, and husk chips in a natural setting"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Listing */}
      <section className="section bg-white" aria-labelledby="products-list-heading">
        <div className="container mx-auto px-6">
          {/* Editorial intro */}
          <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20 fade-in-up">
            <h2 id="products-list-heading" className="sr-only">Our Products</h2>
            <p className="text-lg md:text-xl text-slate leading-relaxed">
              Each material is sourced directly from Sri Lankan coconut-growing regions.
              Click on any product to view detailed specifications and request pricing.
            </p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {products.map((product, index) => (
              <article
                key={product.id}
                className={`relative grid md:grid-cols-12 gap-8 lg:gap-12 items-start ${index % 2 === 1 ? 'md:grid-flow-dense' : ''} fade-in-up`}
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                {/* Product Image - Full width on mobile, alternating sides on desktop */}
                <div
                  className={`relative aspect-4-3 md:aspect-[3/2] overflow-hidden organic-mask ${index % 2 === 0 ? 'md:col-span-7' : 'md:col-span-7 md:col-start-6'}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-sky via-green-soft to-white" aria-hidden="true" />
                  <img
                    src={product.image || "/images/coconut-husks.svg"}
                    alt={`${product.name} - ${product.shortDescription}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded text-xs font-medium text-navy border border-divider">
                    {product.category}
                  </div>
                </div>

                {/* Product Info */}
                <div
                  className={`md:col-span-5 flex flex-col justify-center ${index % 2 === 0 ? 'md:col-start-8' : 'md:col-start-1'}`}
                >
                  <h2 className="text-3xl md:text-4xl text-navy mb-4">{product.name}</h2>
                  <p className="text-slate mb-6 text-lg leading-relaxed">{product.description}</p>

                  {/* Specifications */}
                  {product.specifications && product.specifications.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">Specifications</h3>
                      <ul className="space-y-2 text-slate" role="list">
                        {product.specifications.map((spec, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <svg className="w-4 h-4 mt-0.5 text-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Applications */}
                  {product.applications && product.applications.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">Typical Applications</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.applications.map((app, i) => (
                          <span key={i} className="px-3 py-1 text-sm bg-sky text-green border border-sky/50 rounded">
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Additional Info */}
                  <div className="space-y-3 mb-6 text-sm text-slate border-t border-divider pt-6">
                    {product.packaging && (
                      <p><span className="font-medium text-navy">Packaging:</span> {product.packaging}</p>
                    )}
                    {product.minimumOrder && (
                      <p><span className="font-medium text-navy">Minimum Order:</span> {product.minimumOrder}</p>
                    )}
                    {product.supplyInfo && (
                      <p><span className="font-medium text-navy">Supply Info:</span> {product.supplyInfo}</p>
                    )}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="btn btn-primary btn-lg focus-visible"
                    >
                      View Details
                    </Link>
                    <a
                      href={`https://wa.me/${business.whatsapp?.replace(/[^0-9]/g, "") || ""}?text=${encodeURIComponent(`Hello, I am interested in ${product.name}. I would like to inquire about availability, pricing, and supply quantities.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-lg focus-visible"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                      </svg>
                      Request Pricing
                    </a>
                  </div>
                </div>

                {/* Divider between products */}
                {index < products.length - 1 && (
                  <div className="col-span-12 md:hidden h-px bg-divider my-8" aria-hidden="true" />
                )}
              </article>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16 fade-in-up">
            <div className="inline-flex items-center gap-2 px-6 py-4 bg-sky border border-sky/50 rounded-xl mb-6">
              <svg className="w-6 h-6 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h4m4 0h4m-8-4v4m0-12v4m0 12v4" />
              </svg>
              <span className="text-navy font-medium">Need a custom specification or have specific requirements?</span>
            </div>
            <a
              href={`https://wa.me/${business.whatsapp?.replace(/[^0-9]/g, "") || ""}?text=${encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg focus-visible"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
              </svg>
              Inquire via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}