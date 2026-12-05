"use client";

import Link from "next/link";
import { businessConfig } from "@/lib/config";

interface ProductDetailClientProps {
  product: {
    id: string;
    name: string;
    category: string;
    shortDescription: string;
    description: string;
    image: string;
    specifications?: string[];
    applications?: string[];
    packaging?: string;
    minimumOrder?: string;
    supplyInfo?: string;
  };
  relatedProducts: {
    id: string;
    name: string;
    category: string;
    image: string;
  }[];
}

const whatsappUrl = `https://wa.me/${businessConfig.whatsapp.replace(/[^0-9]/g, "")}`;

interface ProductDetailClientProps {
  product: {
    id: string;
    name: string;
    category: string;
    shortDescription: string;
    description: string;
    image: string;
    specifications?: string[];
    applications?: string[];
    packaging?: string;
    minimumOrder?: string;
    supplyInfo?: string;
  };
  relatedProducts: {
    id: string;
    name: string;
    category: string;
    image: string;
  }[];
}

function getImageUrl(imagePath: string | undefined, fallback: string): string {
  if (!imagePath) return fallback;
  if (imagePath.startsWith("data:")) return imagePath;
  return imagePath;
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in ${product.name}. I would like to inquire about availability, pricing, and supply quantities.`
  );

  return (
    <>
      {/* Hero Section - Asymmetric Layout */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center bg-white overflow-hidden">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Image Side - 55% */}
            <div className="lg:col-span-7 relative fade-in-up">
              <div className="aspect-[4/3] md:aspect-[16/10] relative overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src={product.image?.startsWith("data:") ? product.image : `/images/${product.id}.svg`}
                  alt={`${product.name} - ${product.shortDescription}`}
                  className="absolute inset-0 w-full h-full object-cover opacity-95"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/30 via-transparent to-transparent" aria-hidden="true" />
              </div>
              {/* Category badge */}
              <div className="absolute -bottom-6 left-6 bg-white px-4 py-2 rounded-lg shadow-lg border border-divider">
                <span className="text-xs font-semibold text-chocolate uppercase tracking-wider">{product.category}</span>
              </div>
            </div>

            {/* Info Side - 45% */}
            <div className="lg:col-span-5 fade-in-up-delay-1">
              <span className="eyebrow">PRODUCT DETAILS</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cocoa leading-[1.1] mb-6 text-balance">
                {product.name}
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Quick Info Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {product.packaging && (
                  <span className="px-4 py-2 bg-cream border border-divider rounded-lg text-sm text-cocoa">
                    <span className="font-medium">Packaging:</span> {product.packaging}
                  </span>
                )}
                {product.minimumOrder && (
                  <span className="px-4 py-2 bg-cream border border-divider rounded-lg text-sm text-cocoa">
                    <span className="font-medium">Min. Order:</span> {product.minimumOrder}
                  </span>
                )}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/${businessConfig.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello, I am interested in ${product.name}. I would like to inquire about availability, pricing, and supply quantities.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg focus-visible"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                  </svg>
                  Request Pricing on WhatsApp
                </a>
                <a href="/contact" className="btn btn-primary btn-lg focus-visible">
                  Send Detailed Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Content */}
      <section className="section bg-white" aria-labelledby="details-heading">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Main Content - 8 cols */}
            <div className="lg:col-span-8 space-y-12">
              {/* Specifications */}
              {product.specifications && product.specifications.length > 0 && (
                <div className="fade-in-up">
                  <h2 id="details-heading" className="text-3xl md:text-4xl text-cocoa mb-6">Specifications</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-sky-50/50 border border-sky-100 rounded-xl">
                        <svg className="w-5 h-5 mt-0.5 text-coconut-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-muted">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Applications */}
              {product.applications && product.applications.length > 0 && (
                <div className="fade-in-up border-t border-divider pt-8">
                  <h2 className="text-3xl md:text-4xl text-cocoa mb-6">Typical Applications</h2>
                  <div className="flex flex-wrap gap-3">
                    {product.applications.map((app, i) => (
                      <span key={i} className="px-4 py-2 bg-green-50 border border-green-100 text-coconut-green rounded-lg text-sm font-medium">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Information */}
              <div className="fade-in-up border-t border-divider pt-8">
                <h2 className="text-3xl md:text-4xl text-cocoa mb-6">Additional Information</h2>
                <dl className="space-y-6">
                  {product.packaging && (
                    <div className="grid md:grid-cols-[auto_1fr] gap-4 p-4 bg-cream rounded-xl">
                      <dt className="font-semibold text-cocoa">Packaging</dt>
                      <dd className="text-muted">{product.packaging}</dd>
                    </div>
                  )}
                  {product.minimumOrder && (
                    <div className="grid md:grid-cols-[auto_1fr] gap-4 p-4 bg-cream rounded-xl">
                      <dt className="font-semibold text-cocoa">Minimum Order Quantity</dt>
                      <dd className="text-muted">{product.minimumOrder}</dd>
                    </div>
                  )}
                  {product.supplyInfo && (
                    <div className="grid md:grid-cols-[auto_1fr] gap-4 p-4 bg-cream rounded-xl">
                      <dt className="font-semibold text-cocoa">Supply &amp; Delivery</dt>
                      <dd className="text-muted">{product.supplyInfo}</dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Inquiry CTA within content */}
              <div className="fade-in-up bg-sky-50 border border-sky-100 rounded-2xl p-8 md:p-12 text-center">
                <h3 className="text-2xl md:text-3xl text-cocoa mb-3">Ready to inquire about {product.name}?</h3>
                <p className="text-muted mb-6 max-w-xl mx-auto">
                  Contact us directly to discuss availability, pricing, and supply arrangements for your specific requirements.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={`https://wa.me/${businessConfig.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello, I am interested in ${product.name}. I would like to inquire about availability, pricing, and supply quantities.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-lg focus-visible"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                    </svg>
                    WhatsApp Inquiry
                  </a>
                  <a href="/contact" className="btn btn-primary btn-lg focus-visible">
                    Detailed Inquiry Form
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar - 4 cols */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6 fade-in-up-delay-2">
                {/* Contact Card */}
                <div className="bg-cream border border-divider rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-cocoa mb-4">Contact Supplier</h3>
                  <div className="space-y-4">
                    <a
                      href={`tel:${businessConfig.phone.replace(/[^0-9+]/g, "")}`}
                      className="flex items-center gap-3 text-muted hover:text-coconut-green transition-colors focus-visible p-3 bg-white rounded-xl border border-divider"
                    >
                      <svg className="w-5 h-5 text-chocolate flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>+94 77 123 4567</span>
                    </a>
                    <a
                      href="mailto:info@sanduwaralanka.com"
                      className="flex items-center gap-3 text-muted hover:text-coconut-green transition-colors focus-visible p-3 bg-white rounded-xl border border-divider"
                    >
                      <svg className="w-5 h-5 text-chocolate flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>info@sanduwaralanka.com</span>
                    </a>
                    <a
                      href={`https://wa.me/94771234567?text=${encodeURIComponent(`Hello, I am interested in ${product.name}. I would like to inquire about availability, pricing, and supply quantities.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp w-full focus-visible"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                      </svg>
                      WhatsApp Inquiry
                    </a>
                  </div>
                </div>

                {/* Related Products */}
                <div className="bg-white border border-divider rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-cocoa mb-4">Related Products</h3>
                  <ul className="space-y-3" role="list">
                    {relatedProducts.map((related) => (
                      <li key={related.id}>
                        <Link
                          href={`/products/${related.id}`}
                          className="flex items-center gap-3 p-3 hover:bg-sky-50 rounded-xl transition-colors focus-visible"
                        >
                          <div className="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                            <img
                              src={related.image || "/images/coconut-husks.svg"}
                              alt=""
                              className="absolute inset-0 w-full h-full object-cover"
                              loading="lazy"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-cocoa truncate">{related.name}</p>
                            <p className="text-xs text-muted">{related.category}</p>
                          </div>
                          <svg className="w-4 h-4 text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Inquiry Hint */}
                <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 text-center">
                  <svg className="w-8 h-8 mx-auto text-coconut-green mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h4m4 0h4m-8-4v4m0-12v4m0 12v4" />
                  </svg>
                  <p className="text-sm text-muted">
                    Have specific requirements?<br />
                    <span className="font-medium text-cocoa">Let us know when you inquire.</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Back to Products Link */}
      <section className="section-sm bg-white border-t border-divider">
        <div className="container mx-auto px-6 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-coconut-green font-medium hover:text-coconut-green-light transition-colors focus-visible"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to All Products
          </Link>
        </div>
      </section>
    </>
  );
}