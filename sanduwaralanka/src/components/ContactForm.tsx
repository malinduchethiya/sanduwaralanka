"use client";

import { useState } from "react";
import { useSiteConfig } from "@/hooks/useSiteConfig";

type FormData = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  deliveryLocation: string;
  additionalRequirements: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function ContactForm() {
  const { config, isLoading } = useSiteConfig();
  const { products } = config;

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    product: "",
    quantity: "",
    deliveryLocation: "",
    additionalRequirements: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="h-10 bg-slate-200 rounded"></div>
          <div className="h-10 bg-slate-200 rounded"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="h-10 bg-slate-200 rounded"></div>
          <div className="h-10 bg-slate-200 rounded"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="h-10 bg-slate-200 rounded"></div>
          <div className="h-10 bg-slate-200 rounded"></div>
        </div>
        <div className="h-10 bg-slate-200 rounded"></div>
        <div className="h-24 bg-slate-200 rounded"></div>
        <div className="h-12 bg-slate-200 rounded"></div>
        <div className="h-12 bg-slate-200 rounded"></div>
      </div>
    );
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.product) {
      newErrors.product = "Please select a product";
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = "Estimated quantity is required";
    }

    if (!formData.deliveryLocation.trim()) {
      newErrors.deliveryLocation = "Delivery location is required";
    }

    if (!formData.consent) {
      newErrors.consent = "You must agree to submit the inquiry";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitStatus("submitting");
    setSubmitMessage("");

    try {
      const whatsappUrl = `https://wa.me/94771234567`;
      const whatsappMessage = encodeURIComponent(
        `New Inquiry from ${formData.fullName} (${formData.businessName || "No business name provided"})\n\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n` +
        `Product: ${formData.product}\n` +
        `Quantity: ${formData.quantity}\n` +
        `Delivery Location: ${formData.deliveryLocation}\n` +
        `Additional Requirements: ${formData.additionalRequirements || "None specified"}\n\n` +
        `Submitted via website contact form.`
      );

      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmitStatus("success");
      setSubmitMessage("Thank you for your inquiry! We'll respond within 1-2 business days. You can also contact us directly via WhatsApp for immediate assistance.");

      setFormData({
        fullName: "",
        businessName: "",
        email: "",
        phone: "",
        product: "",
        quantity: "",
        deliveryLocation: "",
        additionalRequirements: "",
        consent: false,
      });

    } catch (error) {
      setSubmitStatus("error");
      setSubmitMessage("There was an error submitting your inquiry. Please try again or contact us directly via WhatsApp or phone.");
      console.error("Form submission error:", error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const productOptions = [
    { value: "", label: "Select a product..." },
    ...products.map(p => ({ value: p.name, label: `${p.name} (${p.category})` })),
    { value: "Other", label: "Other / Multiple Products" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="fullName" className="form-label">
            Full Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className={`form-input ${errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
            placeholder="Your full name"
            required
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            disabled={submitStatus === "submitting"}
          />
          {errors.fullName && (
            <p id="fullName-error" className="form-error" role="alert">{errors.fullName}</p>
          )}
        </div>

        {/* Business Name */}
        <div className="form-group">
          <label htmlFor="businessName" className="form-label">
            Business Name
          </label>
          <input
            type="text"
            id="businessName"
            name="businessName"
            value={formData.businessName}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Your company or business name (optional)"
            disabled={submitStatus === "submitting"}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`form-input ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
            placeholder="your@email.com"
            required
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={submitStatus === "submitting"}
          />
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone Number <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className={`form-input ${errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
            placeholder="+94 XX XXX XXXX"
            required
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            disabled={submitStatus === "submitting"}
          />
          {errors.phone && (
            <p id="phone-error" className="form-error" role="alert">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Product Required */}
        <div className="form-group">
          <label htmlFor="product" className="form-label">
            Product Required <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="product"
            name="product"
            value={formData.product}
            onChange={handleInputChange}
            className={`form-select ${errors.product ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
            required
            aria-invalid={errors.product ? "true" : "false"}
            aria-describedby={errors.product ? "product-error" : undefined}
            disabled={submitStatus === "submitting"}
          >
            {productOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.product && (
            <p id="product-error" className="form-error" role="alert">{errors.product}</p>
          )}
        </div>

        {/* Estimated Quantity */}
        <div className="form-group">
          <label htmlFor="quantity" className="form-label">
            Estimated Quantity <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleInputChange}
            className={`form-input ${errors.quantity ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
            placeholder="e.g., 5 metric tons, 100 bales, 2000 kg"
            required
            aria-invalid={errors.quantity ? "true" : "false"}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
            disabled={submitStatus === "submitting"}
          />
          {errors.quantity && (
            <p id="quantity-error" className="form-error" role="alert">{errors.quantity}</p>
          )}
        </div>
      </div>

      {/* Delivery Location */}
      <div className="form-group">
        <label htmlFor="deliveryLocation" className="form-label">
          Delivery Location <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="deliveryLocation"
          name="deliveryLocation"
          value={formData.deliveryLocation}
          onChange={handleInputChange}
          className={`form-input ${errors.deliveryLocation ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
          placeholder="City, District, Country (or Port of discharge for international)"
          required
          aria-invalid={errors.deliveryLocation ? "true" : "false"}
          aria-describedby={errors.deliveryLocation ? "deliveryLocation-error" : undefined}
          disabled={submitStatus === "submitting"}
        />
        {errors.deliveryLocation && (
          <p id="deliveryLocation-error" className="form-error" role="alert">{errors.deliveryLocation}</p>
        )}
      </div>

      {/* Additional Requirements */}
      <div className="form-group">
        <label htmlFor="additionalRequirements" className="form-label">
          Additional Requirements
        </label>
        <textarea
          id="additionalRequirements"
          name="additionalRequirements"
          value={formData.additionalRequirements}
          onChange={handleInputChange}
          className="form-textarea"
          placeholder="Specific grade, moisture content, fibre length, chip size, packaging preference, timeline, documentation needs, etc."
          disabled={submitStatus === "submitting"}
        />
      </div>

      {/* Consent */}
      <div className="form-group">
        <div className="form-checkbox">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            checked={formData.consent}
            onChange={handleInputChange}
            className="form-checkbox-input"
            required
            aria-invalid={errors.consent ? "true" : "false"}
            disabled={submitStatus === "submitting"}
          />
          <label htmlFor="consent" className="text-sm text-slate">
            I agree to submit my inquiry details to Sanduwara Lanka for the purpose of receiving a quotation and supply information. Your data will not be shared with third parties. <a href="/privacy" className="text-green hover:underline">View Privacy Policy</a>.
          </label>
        </div>
        {errors.consent && (
          <p className="form-error" role="alert">{errors.consent}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary btn-lg w-full md:w-auto focus-visible"
        disabled={submitStatus === "submitting"}
      >
        {submitStatus === "submitting" ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Sending...
          </>
        ) : (
          "Send Inquiry"
        )}
      </button>

      {submitMessage && (
        <p className={`text-sm ${submitStatus === "success" ? "text-green-600" : submitStatus === "error" ? "text-red-600" : "text-slate"}`} role="alert">
          {submitMessage}
        </p>
      )}
    </form>
  );
}