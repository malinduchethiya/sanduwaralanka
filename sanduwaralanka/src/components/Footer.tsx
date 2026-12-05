"use client";

import Link from "next/link";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function Footer() {
  const { config, isLoading } = useSiteConfig();
  const currentYear = 2026;

  if (isLoading) {
    return (
      <footer className="bg-sky-light border-t border-divider" role="contentinfo">
        <div className="container mx-auto px-6 py-16">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 bg-slate-200 rounded"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-full bg-slate-200 rounded"></div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  const { business, navigation, products } = config;
  const whatsappUrl = `https://wa.me/${business.whatsapp?.replace(/[^0-9]/g, "") || ""}`;

  const footerNavItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ];

  return (
    <footer className="bg-white border-t border-divider" role="contentinfo">
      <div className="container mx-auto px-6">
        <div className="py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-16">
            {/* Brand Column */}
            <div className="lg:col-span-2 md:col-span-2">
              <Link
                href="/"
                className="flex items-center gap-2 text-navy font-display font-bold text-2xl md:text-3xl mb-6 focus-visible inline-block"
                ariaLabel={`${business.name} - Home`}
              >
                <span className="text-green font-extrabold">Sanduwara</span>
                <span className="text-navy">Lanka</span>
              </Link>
              <p className="text-slate text-base max-w-xs leading-relaxed mb-6">
                {business.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp focus-visible"
                  aria-label="Contact us on WhatsApp"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Navigation */}
            <nav className="md:col-span-1" aria-label="Footer navigation">
              <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-4">Quick Links</h3>
              <ul className="space-y-3" role="list">
                {footerNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate hover:text-green transition-colors focus-visible"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Products */}
            <nav className="md:col-span-1" aria-label="Product links">
              <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-4">Our Products</h3>
              <ul className="space-y-3" role="list">
                {products.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/products/${product.id}`}
                      className="text-sm text-slate hover:text-green transition-colors focus-visible"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="md:col-span-1" aria-label="Contact information">
              <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-4">Contact Us</h3>
              <address className="not-italic space-y-3 text-sm text-slate">
                <p>{business.address}</p>
                <div>
                  <a
                    href={`tel:${business.phone.replace(/[^0-9+]/g, "")}`}
                    className="hover:text-green transition-colors focus-visible"
                  >
                    {business.phone}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${business.email}`}
                    className="hover:text-green transition-colors focus-visible"
                  >
                    {business.email}
                  </a>
                </div>
                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green transition-colors focus-visible flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403c-.818 0-1.595-.15-2.357-.466-.774-.324-1.666-.837-2.478-1.778-.812-.94-1.37-2.167-1.666-3.073-.296-.906-.21-1.76-.11-2.127.148-.36.446-.626.694-.79.248-.164.535-.227.833-.227.297 0 .57.124.803.373.233.247.387.635.57.99.227.36.412.719.412 1.08 0 .296-.123.57-.324.74-.202.174-.732.472-1.244.882-.51.41-1.162.97-1.518 1.482-.356.512-.604 1.123-.72 1.587-.115.464-.115.928 0 1.438.074.348.202.694.324.832.15.198.25.396.474.57.224.224.51.297.792.297.41 0 .82-.15 1.09-.272.372-.15.772-.374 1.07-.674.247-.247.396-.604.47-1.023.074-.446.05-.892-.025-1.188-.074-.298-.224-.447-.448-.547-.324-.124-.597-.074-.895.05-.323.125-.763.374-1.043.723-.28.347-.587.774-.79.966-.202.198-.47.323-.792.323-.323 0-.674-.15-.872-.374-.198-.224-.324-.497-.423-.79.149-.074.348-.223.547-.397.202-.174.448-.373.547-.547.099-.174.148-.398.148-.626 0-.273-.123-.547-.397-.79-.273-.248-.62-.323-.94-.224-.373.099-.718.373-1.043.883-.324.512-.673 1.05-.845 1.482-.173.432-.223.816-.223 1.07 0 .224.049.447.123.62.199.497.695 1.646 1.163 2.94.447 1.243.724 2.273.845 3.098.149 1.074-.074 1.842-.373 2.293-.198.398-.447.723-.845.94-.397.198-.82.148-1.118.074-.248-.05-.57-.123-.792-.298-.174-.198-.297-.446-.323-.693l-.025-.274c-.074-.297-.173-.624-.297-.894-.15-.298-.274-.472-.498-.62-.224-.148-.498-.173-.747-.173-.297 0-.57.025-.843.1-.273.074-.52.174-.743.324-.224.148-.397.323-.52.547-.099.224-.149.497-.174.793-.024.324-.025.647-.025.97 0 1.094.099 2.263.373 3.018.223.615.497 1.13.845 1.518.347.397.724.723 1.14.94.465.247.978.373 1.517.373.712 0 1.37-.223 1.843-.596.545-.423.998-1.017 1.32-1.761.323-.743.497-1.647.497-2.572 0-.928-.173-1.76-.423-2.478-.248-.719-.547-1.337-.94-1.842-.397-.51-.894-.882-1.437-1.13-.544-.248-1.114-.373-1.71-.373-.545 0-1.017.148-1.414.423-.397.248-.723.57-1.07.894-.348.323-.62.719-.818 1.137-.198.41-.323.942-.273 1.364.05.397.174.744.47.99.247.247.547.323.82.323.223 0 .497-.074.743-.223.247-.148.42-.372.52-.57z" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
                <p className="pt-2">{business.operatingHours}</p>
              </address>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-divider">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate">
                &copy; {currentYear} {business.name}. All rights reserved.
              </p>
              <nav aria-label="Legal links" className="flex items-center gap-6">
                <Link
                  href="/privacy"
                  className="text-sm text-slate hover:text-green transition-colors focus-visible"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-sm text-slate hover:text-green transition-colors focus-visible"
                >
                  Terms of Service
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}