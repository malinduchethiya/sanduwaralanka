"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white" aria-labelledby="privacy-content">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto fade-in-up prose prose-cocoa max-w-none">
            <p className="text-muted leading-relaxed mb-8">
              Sanduwara Lanka ("we," "our," or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, and safeguard your information
              when you visit our website or contact us for business inquiries.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">1. Information We Collect</h2>
            <p className="text-muted leading-relaxed mb-4">
              We collect information you provide directly to us when you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Fill out our contact or inquiry forms</li>
              <li>Contact us via WhatsApp, email, or phone</li>
              <li>Request quotations or product information</li>
            </ul>
            <p className="text-muted leading-relaxed mb-4">
              The types of personal information we may collect include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Full name</li>
              <li>Business name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Product requirements and specifications</li>
              <li>Delivery location and logistics details</li>
              <li>Any additional information you choose to provide</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">2. How We Use Your Information</h2>
            <p className="text-muted leading-relaxed mb-4">
              We use the information you provide to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Respond to your inquiries and provide quotations</li>
              <li>Discuss product availability, specifications, and pricing</li>
              <li>Coordinate supply and delivery arrangements</li>
              <li>Communicate with you about your orders</li>
              <li>Improve our products and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">3. Information Sharing</h2>
            <p className="text-muted leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third parties.
              We may share your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>With your explicit consent</li>
              <li>With logistics partners to arrange delivery (only necessary contact and delivery details)</li>
              <li>When required by law or to protect our legal rights</li>
              <li>In connection with a business transfer or merger</li>
            </ul>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">4. Data Retention</h2>
            <p className="text-muted leading-relaxed mb-8">
              We retain your inquiry information for as long as necessary to fulfill the purposes
              outlined in this policy, typically for the duration of our business relationship
              plus a reasonable period thereafter for record-keeping and legal compliance.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">5. Data Security</h2>
            <p className="text-muted leading-relaxed mb-8">
              We implement appropriate technical and organizational measures to protect your
              personal information against unauthorized access, alteration, disclosure, or destruction.
              However, no method of transmission over the Internet or electronic storage is 100% secure.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">6. Your Rights</h2>
            <p className="text-muted leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted mb-8">
              <li>Access to your personal information</li>
              <li>Correction of inaccurate data</li>
              <li>Deletion of your data (subject to legal obligations)</li>
              <li>Restriction or objection to processing</li>
              <li>Data portability</li>
            </ul>
            <p className="text-muted leading-relaxed mb-8">
              To exercise these rights, please contact us using the details below.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">7. Third-Party Links</h2>
            <p className="text-muted leading-relaxed mb-8">
              Our website may contain links to third-party services (such as WhatsApp).
              We are not responsible for the privacy practices of these external services.
              We encourage you to review their privacy policies.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">8. Cookies and Analytics</h2>
            <p className="text-muted leading-relaxed mb-8">
              Our website uses minimal cookies essential for functionality. We do not use
              tracking cookies or third-party analytics that collect personally identifiable information.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">9. Changes to This Policy</h2>
            <p className="text-muted leading-relaxed mb-8">
              We may update this Privacy Policy from time to time. The updated version will be
              indicated by the "Last updated" date at the top of this page. We encourage you
              to review this policy periodically.
            </p>

            <h2 className="text-2xl md:text-3xl text-cocoa mb-4 mt-12">10. Contact Us</h2>
            <p className="text-muted leading-relaxed mb-4">
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <address className="not-italic text-muted leading-relaxed mb-8">
              <p><strong>{business.name}</strong></p>
              <p>{business.address}</p>
              <p>Phone: <a href={`tel:${business.phone.replace(/[^0-9+]/g, "")}`} className="text-coconut-green hover:underline">{business.phone}</a></p>
              <p>Email: <a href={`mailto:${business.email}`} className="text-coconut-green hover:underline">{business.email}</a></p>
            </address>

            <hr className="border-divider my-12" />

            <p className="text-sm text-muted text-center">
              This Privacy Policy is effective as of {lastUpdated}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}