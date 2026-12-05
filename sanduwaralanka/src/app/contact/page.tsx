"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  const { config, isLoading } = useSiteConfig();
  const { business, products } = config;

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
  const defaultWhatsappMessage = encodeURIComponent("Hello, I am interested in your coconut-based products. I would like to inquire about availability, pricing, and supply quantities.");

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center bg-white overflow-hidden">
        <div className="container-wide mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 fade-in-up">
              <span className="eyebrow">GET IN TOUCH</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cocoa leading-[1.1] mb-6 text-balance">
                Let&apos;s discuss your<br />coconut coir requirements.
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
                Tell us what you need, and contact us directly to discuss availability, pricing, and supply arrangements.
              </p>
            </div>
            <div className="lg:col-span-5 relative fade-in-up-delay-1">
              <div className="aspect-square md:aspect-[4/3] relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-green-50 to-cream" aria-hidden="true" />
                <img
                  src="/images/contact-hero.svg"
                  alt="Coconut husks ready for supply - contact us for availability"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section bg-white" aria-labelledby="contact-heading">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Information - 5 cols */}
            <div className="lg:col-span-5 fade-in-up">
              <h2 id="contact-heading" className="text-3xl md:text-4xl text-cocoa mb-8">Contact Information</h2>

              <div className="space-y-8">
                {/* Phone */}
                <div className="flex items-start gap-4 p-6 bg-cream border border-divider rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-6 h-6 text-chocolate" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-cocoa mb-1">Phone</h3>
                    <a
                      href={`tel:${business.phone.replace(/[^0-9+]/g, "")}`}
                      className="text-muted hover:text-coconut-green transition-colors focus-visible block"
                    >
                      {business.phone}
                    </a>
                    <p className="text-sm text-muted mt-1">Available during business hours</p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4 p-6 bg-sky-50 border border-sky-100 rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-sky-100">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-cocoa mb-1">WhatsApp (Recommended)</h3>
                    <a
                      href={`${whatsappUrl}?text=${defaultWhatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp focus-visible"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                      </svg>
                      Chat on WhatsApp
                    </a>
                    <p className="text-sm text-muted mt-2">Fastest response — typically within hours</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-6 bg-cream border border-divider rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-6 h-6 text-chocolate" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-cocoa mb-1">Email</h3>
                    <a
                      href={`mailto:${business.email}`}
                      className="text-muted hover:text-coconut-green transition-colors focus-visible block"
                    >
                      {business.email}
                    </a>
                    <p className="text-sm text-muted mt-1">For detailed inquiries and documentation</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-6 bg-cream border border-divider rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-divider">
                    <svg className="w-6 h-6 text-chocolate" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-cocoa mb-1">Location</h3>
                    <address className="text-muted not-italic leading-relaxed">
                      {business.address}
                    </address>
                    <p className="text-sm text-muted mt-2">{business.operatingHours}</p>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp with product selection hint */}
              <div className="mt-8 p-6 bg-green-50 border border-green-100 rounded-2xl">
                <h3 className="text-lg font-semibold text-cocoa mb-3">Quick Product Inquiry via WhatsApp</h3>
                <p className="text-sm text-muted mb-4">
                  Select a product below to open WhatsApp with a pre-filled message:
                </p>
                <div className="flex flex-wrap gap-2">
                  {products.map((product) => (
                    <a
                      key={product.id}
                      href={`${whatsappUrl}?text=${encodeURIComponent(`Hello, I am interested in ${product.name}. I would like to inquire about availability, pricing, and supply quantities.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm bg-white border border-green-200 text-coconut-green rounded-lg hover:bg-green-50 transition-colors focus-visible"
                    >
                      {product.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquiry Form - 7 cols */}
            <div className="lg:col-span-7 fade-in-up-delay-1">
              <h2 className="text-3xl md:text-4xl text-cocoa mb-2">Send an Inquiry</h2>
              <p className="text-muted mb-8">Fill out the form below and we'll respond within 1-2 business days.</p>

              <ContactForm />

              {/* Form note */}
              <p className="text-xs text-muted text-center mt-6">
                By submitting this form, you agree to our <a href="/privacy" className="underline hover:text-coconut-green">Privacy Policy</a>.
                We'll respond within 1-2 business days. For urgent inquiries, please use WhatsApp or call us directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="section-sm bg-white border-t border-divider">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted mb-4">Have questions before you inquire?</p>
          <a href="/faq" className="inline-flex items-center gap-2 text-coconut-green font-medium hover:text-coconut-green-light transition-colors focus-visible">
            View Frequently Asked Questions
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}