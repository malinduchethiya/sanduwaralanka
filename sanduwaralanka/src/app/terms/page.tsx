"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function TermsPage() {
  const { config, isLoading } = useSiteConfig();
  const { business } = config;
  const lastUpdated = "December 5, 2026";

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
          <div className="fade-in-up">
            <span className="eyebrow">LEGAL</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cocoa leading-[1.1] mb-6 text-balance">
              Terms of Service
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white" aria-labelledby="terms-content">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto fade-in-up prose prose-cocoa max-w-none">
            <p className="text-muted leading-relaxed mb-8">
              Welcome to Sanduwara Lanka. By accessing and using our website and services,
              you agree to be bound by these Terms of Service. Please read them carefully.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">1. Acceptance of Terms</h2>
            <p className="text-muted leading-relaxed mb-8">
              By accessing our website at sanduwaralanka.com (the "Website") or by contacting
              us for business inquiries, you acknowledge that you have read, understood, and
              agree to be bound by these Terms of Service and our Privacy Policy.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">2. Nature of Our Business</h2>
            <p className="text-muted leading-relaxed mb-4">
              Sanduwara Lanka is a business-to-business (B2B) supplier of coconut-based raw materials
              including coconut husks, coconut coir fibre, and coconut husk chips. We are not a
              retail store or e-commerce platform. All transactions are conducted through direct
              business-to-business communication and agreement.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">3. Inquiries and Quotations</h2>
            <p className="text-muted leading-relaxed mb-4">
              When you submit an inquiry through our website, WhatsApp, email, or phone:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>You are requesting information about product availability and pricing</li>
              <li>Quotations provided are estimates based on current supply conditions</li>
              <li>Prices, availability, and specifications are subject to change without notice</li>
              <li>A quotation does not constitute a binding offer or contract</li>
              <li>Final terms are agreed upon through direct communication between both parties</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">4. Orders and Agreements</h2>
            <p className="text-muted leading-relaxed mb-4">
              Any supply agreement between Sanduwara Lanka and a customer is formed only when:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Both parties explicitly agree on product, quantity, price, and delivery terms</li>
              <li>Payment terms are mutually agreed and documented</li>
              <li>Delivery arrangements are confirmed in writing</li>
            </ul>
            <p className="text-muted leading-relaxed mb-8">
              We reserve the right to decline any order or inquiry at our discretion.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">5. Product Information</h2>
            <p className="text-muted leading-relaxed mb-4">
              Product descriptions, specifications, and images on our website are provided
              for general information purposes. While we strive for accuracy:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Natural materials may vary in appearance, texture, and exact specifications</li>
              <li>Product images are representative and may not match exact current stock</li>
              <li>Specifications provided are typical ranges, not guaranteed values</li>
              <li>Customers should request current specifications for their specific requirements</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">6. Pricing and Payment</h2>
            <p className="text-muted leading-relaxed mb-4">
              Pricing for our products varies based on:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Product type and grade</li>
              <li>Order quantity</li>
              <li>Seasonal availability</li>
              <li>Delivery location and logistics</li>
              <li>Packaging requirements</li>
            </ul>
            <p className="text-muted leading-relaxed mb-8">
              We do not publish fixed price lists. All pricing is provided through individual
              quotations. Payment terms are agreed per order and may include advance payment,
              payment on delivery, or other mutually agreed arrangements.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">7. Delivery and Logistics</h2>
            <p className="text-muted leading-relaxed mb-4">
              Delivery arrangements are negotiated per order. Important considerations:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Delivery timelines are estimates and subject to logistics conditions</li>
              <li>Risk transfer occurs upon delivery to the agreed location</li>
              <li>Customers are responsible for import regulations, duties, and taxes for international shipments</li>
              <li>We are not liable for delays caused by factors beyond our reasonable control</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">8. Limitation of Liability</h2>
            <p className="text-muted leading-relaxed mb-4">
              To the maximum extent permitted by law:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>We provide products "as is" without warranties of any kind, express or implied</li>
              <li>We are not liable for indirect, consequential, or incidental damages</li>
              <li>Our total liability for any claim shall not exceed the value of the specific order in question</li>
              <li>We are not responsible for the suitability of products for any particular application</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">9. Intellectual Property</h2>
            <p className="text-muted leading-relaxed mb-8">
              All content on this website, including text, images, logos, and design, is the
              property of Sanduwara Lanka or used with permission. You may not reproduce,
              distribute, or use our content for commercial purposes without written consent.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">10. Website Use</h2>
            <p className="text-muted leading-relaxed mb-4">
              When using our website, you agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Use the site for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to any systems</li>
              <li>Interfere with the proper functioning of the website</li>
              <li>Scrape, crawl, or extract data without permission</li>
              <li>Transmit viruses or harmful code</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">11. Governing Law</h2>
            <p className="text-muted leading-relaxed mb-8">
              These Terms of Service shall be governed by and construed in accordance with
              the laws of Sri Lanka. Any disputes arising from these terms or our business
              relationship shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">12. Changes to Terms</h2>
            <p className="text-muted leading-relaxed mb-8">
              We may update these Terms of Service from time to time. The updated version will
              be indicated by the "Last updated" date at the top of this page. Continued use
              of our website or services after changes constitutes acceptance of the new terms.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">13. Contact Information</h2>
            <p className="text-muted leading-relaxed mb-4">
              For questions about these Terms of Service, please contact us:
            </p>
            <address className="not-italic text-muted leading-relaxed mb-8">
              <p><strong>{business.name}</strong></p>
              <p>{business.address}</p>
              <p>Phone: <a href={`tel:${business.phone.replace(/[^0-9+]/g, "")}`} className="text-coconut-green hover:underline">{business.phone}</a></p>
              <p>Email: <a href={`mailto:${business.email}`} className="text-coconut-green hover:underline">{business.email}</a></p>
            </address>

            <hr className="border-divider my-12" />

            <p className="text-sm text-muted text-center">
              These Terms of Service are effective as of {lastUpdated}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}