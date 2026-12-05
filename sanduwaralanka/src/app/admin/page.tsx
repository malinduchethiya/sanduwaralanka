"use client";

import { useState, useEffect } from "react";
import { businessConfig, products, navItems, whyChooseUs, processSteps, faqData } from "@/lib/config";

type BusinessConfig = typeof businessConfig;
type ProductsConfig = typeof products;
type NavigationConfig = typeof navItems;
type WhyChooseUsConfig = typeof whyChooseUs;
type ProcessStepsConfig = typeof processSteps;
type FAQConfig = typeof faqData;

type ConfigData = {
  business: BusinessConfig;
  products: ProductsConfig;
  navigation: NavigationConfig;
  whyChooseUs: WhyChooseUsConfig;
  processSteps: ProcessStepsConfig;
  faqData: FAQConfig;
};

const defaultConfig: ConfigData = {
  business: businessConfig,
  products: products,
  navigation: navItems,
  whyChooseUs: whyChooseUs,
  processSteps: processSteps,
  faqData: faqData,
};

// Determine Firebase availability synchronously from env vars
// This avoids hydration mismatch since it doesn't depend on async state
const isFirebaseAvailable =
  typeof window === "undefined"
    ? false
    : !!(process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);

const STORAGE_KEY = "sanduwaralanka_admin_config";

// Image Upload Component
function ImageUploader({
  value,
  onChange,
  uploadPath,
  label = "Image",
  previewWidth = 200
}: {
  value: string;
  onChange: (url: string) => void;
  uploadPath: string;
  label?: string;
  previewWidth?: number;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      setUploadError("Invalid file type. Allowed: JPEG, PNG, WebP, SVG");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("File too large. Max size: 5MB");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      // Preview the file immediately
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      // Upload to server
      const formData = new FormData();
      formData.append("file", file);
      formData.append("path", uploadPath);

      const res = await fetch("/api/admin/upload-image", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      // Use the returned public URL
      onChange(data.url);
      URL.revokeObjectURL(objectUrl);
      setPreview(null);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
      if (preview) {
        URL.revokeObjectURL(preview);
        setPreview(null);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    onChange("");
    setPreview(null);
  };

  const displayImage = preview || value;

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>

      {/* Current Image Preview */}
      {displayImage && (
        <div className="relative inline-block">
          <img
            src={displayImage}
            alt={`${label} preview`}
            className="max-w-[300px] max-h-[200px] rounded-lg border border-gray-200"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
          >
            ×
          </button>
        </div>
      )}

      {/* Upload Input */}
      <div className="flex items-center gap-4">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          onChange={handleFileSelect}
          disabled={isUploading}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chocolate focus:border-chocolate file:mr-4 file:py-1.5 file:px-3 file:border-0 file:text-sm file:font-medium file:bg-chocolate file:text-white hover:file:bg-chocolate-dark"
        />
        {isUploading && (
          <span className="text-sm text-chocolate animate-pulse">Uploading...</span>
        )}
      </div>

      {uploadError && (
        <p className="text-sm text-red-500">{uploadError}</p>
      )}

      {/* Current URL (read-only) */}
      {value && !displayImage && (
        <p className="text-xs text-gray-500 font-mono truncate max-w-[300px]">{value}</p>
      )}
    </div>
  );
}

export default function AdminPanel() {
  const [config, setConfig] = useState<ConfigData>(defaultConfig);
  const [activeSection, setActiveSection] = useState<string>("business");
  const [isDirty, setIsDirty] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [isLoading, setIsLoading] = useState(true);

  // Load config on mount - check Firebase first, then fallback to localStorage
  useEffect(() => {
    const loadConfig = async () => {
      try {
        // Try Firebase first if available
        if (isFirebaseAvailable) {
          const res = await fetch("/api/admin/config");
          if (res.ok) {
            const { data } = await res.json();
            if (data) {
              setConfig(data);
              setIsLoading(false);
              return;
            }
          }
        }
        // Fallback to localStorage
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          try {
            setConfig(JSON.parse(stored));
          } catch (e) {
            console.error("Failed to parse stored config:", e);
          }
        }
      } catch (e) {
        console.log("Firebase not available, using localStorage");
        // Fallback to localStorage on error
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          try {
            setConfig(JSON.parse(stored));
          } catch (e) {
            console.error("Failed to parse stored config:", e);
          }
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadConfig();
  }, [isFirebaseAvailable]);

  // Determine display mode after config is loaded
  const useFirebase = isFirebaseAvailable && isLoading === false;

  const handleChange = (section: string, field: string, value: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...(prev[section as keyof ConfigData] as object),
        [field]: value,
      },
    }));
    setIsDirty(true);
  };

  const handleArrayChange = (section: "products" | "navigation" | "whyChooseUs" | "processSteps" | "faqData", index: number, field: string, value: any) => {
    setConfig(prev => {
      const arr = [...(prev[section] as any[])];
      arr[index] = { ...arr[index], [field]: value };
      return { ...prev, [section]: arr };
    });
    setIsDirty(true);
  };

  const handleAddItem = (section: "products" | "navigation" | "whyChooseUs" | "processSteps" | "faqData", newItem: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: [...(prev[section] as any[]), newItem],
    }));
    setIsDirty(true);
  };

  const handleRemoveItem = (section: "products" | "navigation" | "whyChooseUs" | "processSteps" | "faqData", index: number) => {
    setConfig(prev => {
      const arr = [...(prev[section] as any[])];
      arr.splice(index, 1);
      return { ...prev, [section]: arr };
    });
    setIsDirty(true);
  };

  const handleSave = async () => {
    setSaveStatus("saving");
    try {
      console.log("Saving with useFirebase:", useFirebase, "isFirebaseAvailable:", isFirebaseAvailable);
      if (useFirebase) {
        const res = await fetch("/api/admin/config", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: config }),
        });
        console.log("Save response:", res.status, await res.text());
        if (!res.ok) throw new Error("Failed to save to Firebase");
      } else {
        // Fallback to localStorage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      }
      setSaveStatus("saved");
      setIsDirty(false);
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (e) {
      setSaveStatus("error");
      console.error("Save failed:", e);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sanduwaralanka-config.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        setConfig(imported);
        setIsDirty(true);
      } catch (err) {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm("Reset all changes to defaults? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEY);
      setConfig(defaultConfig);
      setIsDirty(false);
    }
  };

  const sections = [
    { id: "business", label: "Business Info", icon: "🏢" },
    { id: "navigation", label: "Navigation", icon: "🧭" },
    { id: "products", label: "Products", icon: "📦" },
    { id: "whyChooseUs", label: "Why Choose Us", icon: "✨" },
    { id: "processSteps", label: "Process Steps", icon: "🔄" },
    { id: "faqData", label: "FAQ", icon: "❓" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-chocolate">Admin Panel</h1>
              {/* Display mode badge - no async state dependency */}
              {isLoading ? (
                <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded animate-pulse">Loading...</span>
              ) : isFirebaseAvailable ? (
                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Firebase Connected
                </span>
              ) : (
                <span className="px-2 py-1 text-xs bg-sky-100 text-sky-800 rounded">LocalStorage Mode</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleExport}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50"
              >
                Export JSON
              </button>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
                id="import-file"
              />
              <label
                htmlFor="import-file"
                className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50 cursor-pointer"
              >
                Import JSON
              </label>
              <button
                onClick={handleReset}
                className="px-3 py-1.5 text-sm border border-red-300 text-red-700 rounded hover:bg-red-50"
              >
                Reset
              </button>
              <button
                onClick={handleSave}
                disabled={!isDirty || saveStatus === "saving"}
                className={`px-4 py-1.5 text-sm rounded font-medium ${
                  saveStatus === "saved"
                    ? "bg-green-600 text-white"
                    : isDirty
                    ? "bg-chocolate text-white hover:bg-chocolate-dark"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                {saveStatus === "saving" ? "Saving..." : saveStatus === "saved" ? "Saved!" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0">
            <nav className="bg-white rounded-xl border border-gray-200 p-4 sticky top-24 h-fit">
              <ul className="space-y-1" role="list">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                        activeSection === section.id
                          ? "bg-chocolate text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span>{section.icon}</span>
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Changes saved to localStorage. Connect to backend API for persistence.
                </p>
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeSection === "business" && (
              <BusinessSection config={config.business} onChange={handleChange} />
            )}
            {activeSection === "navigation" && (
              <NavigationSection config={config.navigation} onChange={handleArrayChange as any} onAdd={handleAddItem as any} onRemove={handleRemoveItem as any} />
            )}
            {activeSection === "products" && (
              <ProductsSection config={config.products} onChange={handleArrayChange as any} onAdd={handleAddItem as any} onRemove={handleRemoveItem as any} />
            )}
            {activeSection === "whyChooseUs" && (
              <WhyChooseUsSection config={config.whyChooseUs} onChange={handleArrayChange as any} onAdd={handleAddItem as any} onRemove={handleRemoveItem as any} />
            )}
            {activeSection === "processSteps" && (
              <ProcessStepsSection config={config.processSteps} onChange={handleArrayChange as any} onAdd={handleAddItem as any} onRemove={handleRemoveItem as any} />
            )}
            {activeSection === "faqData" && (
              <FAQSection config={config.faqData} onChange={handleArrayChange as any} onAdd={handleAddItem as any} onRemove={handleRemoveItem as any} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// ============= Section Components =============

function BusinessSection({ config, onChange }: { config: typeof businessConfig; onChange: (section: string, field: string, value: any) => void }) {
  const fields = [
    { key: "name", label: "Business Name", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "phone", label: "Phone", type: "text" },
    { key: "whatsapp", label: "WhatsApp Number", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "address", label: "Address", type: "textarea" },
    { key: "operatingHours", label: "Operating Hours", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-cocoa mb-6">Business Information</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {fields.map((field) => (
          <div key={field.key} className={field.type === "textarea" ? "md:col-span-2" : ""}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                value={config[field.key as keyof typeof config] as string}
                onChange={(e) => onChange("business", field.key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chocolate focus:border-chocolate min-h-[100px]"
                rows={4}
              />
            ) : (
              <input
                type={field.type}
                value={config[field.key as keyof typeof config] as string}
                onChange={(e) => onChange("business", field.key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chocolate focus:border-chocolate"
              />
            )}
          </div>
        ))}
      </div>

      {/* Hero Image */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-cocoa mb-4">Hero Image</h3>
        <ImageUploader
          value={config.heroImage || ""}
          onChange={(url) => onChange("business", "heroImage", url)}
          uploadPath="hero"
          label="Hero Background Image"
        />
      </div>

      {/* Social Links */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-cocoa mb-4">Social Links</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {["facebook", "instagram", "linkedin"].map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{key.charAt(0).toUpperCase() + key.slice(1)}</label>
              <input
                type="url"
                value={config.socialLinks[key as keyof typeof config.socialLinks] || ""}
                onChange={(e) => onChange("business", "socialLinks", { ...config.socialLinks, [key]: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chocolate focus:border-chocolate"
                placeholder={`https://${key}.com/...`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NavigationSection({ config, onChange, onAdd, onRemove }: {
  config: typeof navItems;
  onChange: (section: string, index: number, field: string, value: any) => void;
  onAdd: (section: string, newItem: any) => void;
  onRemove: (section: string, index: number) => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-cocoa">Navigation Menu</h2>
        <button
          onClick={() => onAdd("navigation", { label: "New Link", href: "/new-page" })}
          className="px-3 py-1.5 text-sm bg-chocolate text-white rounded hover:bg-chocolate-dark"
        >
          + Add Menu Item
        </button>
      </div>
      <div className="space-y-3">
        {config.map((item, index) => (
          <div key={index} className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg">
            <span className="text-gray-400 w-8 text-center">{index + 1}</span>
            <input
              value={item.label}
              onChange={(e) => onChange("navigation", index, "label", e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate"
              placeholder="Label"
            />
            <input
              value={item.href}
              onChange={(e) => onChange("navigation", index, "href", e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate"
              placeholder="/href"
            />
            <button
              onClick={() => onRemove("navigation", index)}
              className="p-2 text-red-500 hover:bg-red-50 rounded"
              title="Remove"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductsSection({ config, onChange, onAdd, onRemove }: {
  config: typeof products;
  onChange: (section: string, index: number, field: string, value: any) => void;
  onAdd: (section: string, newItem: any) => void;
  onRemove: (section: string, index: number) => void;
}) {
  const productFields = [
    { key: "id", label: "ID (slug)", type: "text" },
    { key: "name", label: "Name", type: "text" },
    { key: "category", label: "Category", type: "text" },
    { key: "shortDescription", label: "Short Description", type: "textarea" },
    { key: "description", label: "Full Description", type: "textarea" },
    { key: "packaging", label: "Packaging", type: "text" },
    { key: "minimumOrder", label: "Min Order", type: "text" },
    { key: "supplyInfo", label: "Supply Info", type: "textarea" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-cocoa">Products</h2>
        <button
          onClick={() => onAdd("products", {
            id: "new-product",
            name: "New Product",
            category: "Category",
            shortDescription: "",
            description: "",
            image: "",
            specifications: [],
            applications: [],
            packaging: "",
            minimumOrder: "",
            supplyInfo: ""
          })}
          className="px-3 py-1.5 text-sm bg-chocolate text-white rounded hover:bg-chocolate-dark"
        >
          + Add Product
        </button>
      </div>
      <div className="space-y-6">
        {config.map((product, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-cocoa">{product.name} ({product.id})</h3>
              <button
                onClick={() => onRemove("products", index)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Remove
              </button>
            </div>
            <div className="p-4 space-y-4">
              {/* Product Image */}
              <div>
                <ImageUploader
                  value={product.image || ""}
                  onChange={(url) => onChange("products", index, "image", url)}
                  uploadPath={`products/${product.id}`}
                  label="Product Image"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {productFields.map((field) => (
                  <div key={field.key} className={field.type === "textarea" ? "md:col-span-2" : ""}>
                    <label className="block text-xs font-medium text-gray-600 mb-1">{field.label}</label>
                    {field.type === "textarea" ? (
                      <textarea
                        value={product[field.key as keyof typeof product] as string}
                        onChange={(e) => onChange("products", index, field.key, e.target.value)}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-chocolate min-h-[80px]"
                        rows={3}
                      />
                    ) : (
                      <input
                        type={field.type}
                        value={product[field.key as keyof typeof product] as string}
                        onChange={(e) => onChange("products", index, field.key, e.target.value)}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-chocolate"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Specifications Array */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-700">Specifications</h4>
                  <button
                    onClick={() => onChange("products", index, "specifications", [...(product.specifications || []), ""])}
                    className="text-sm text-chocolate hover:underline"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {(product.specifications || []).map((spec, sIndex) => (
                    <div key={sIndex} className="flex gap-2">
                      <input
                        value={spec}
                        onChange={(e) => {
                          const newSpecs = [...(product.specifications || [])];
                          newSpecs[sIndex] = e.target.value;
                          onChange("products", index, "specifications", newSpecs);
                        }}
                        className="flex-1 px-2 py-1.5 border border-gray-300 rounded text-sm"
                      />
                      <button
                        onClick={() => {
                          const newSpecs = [...(product.specifications || [])];
                          newSpecs.splice(sIndex, 1);
                          onChange("products", index, "specifications", newSpecs);
                        }}
                        className="px-2 text-red-500 hover:bg-red-50 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications Array */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-700">Applications</h4>
                  <button
                    onClick={() => onChange("products", index, "applications", [...(product.applications || []), ""])}
                    className="text-sm text-chocolate hover:underline"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {(product.applications || []).map((app, aIndex) => (
                    <div key={aIndex} className="flex gap-2">
                      <input
                        value={app}
                        onChange={(e) => {
                          const newApps = [...(product.applications || [])];
                          newApps[aIndex] = e.target.value;
                          onChange("products", index, "applications", newApps);
                        }}
                        className="flex-1 px-2 py-1.5 border border-gray-300 rounded text-sm"
                      />
                      <button
                        onClick={() => {
                          const newApps = [...(product.applications || [])];
                          newApps.splice(aIndex, 1);
                          onChange("products", index, "applications", newApps);
                        }}
                        className="px-2 text-red-500 hover:bg-red-50 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhyChooseUsSection({ config, onChange, onAdd, onRemove }: {
  config: typeof whyChooseUs;
  onChange: (section: string, index: number, field: string, value: any) => void;
  onAdd: (section: string, newItem: any) => void;
  onRemove: (section: string, index: number) => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-cocoa">Why Choose Us</h2>
        <button
          onClick={() => onAdd("whyChooseUs", { title: "New Benefit", description: "" })}
          className="px-3 py-1.5 text-sm bg-chocolate text-white rounded hover:bg-chocolate-dark"
        >
          + Add Benefit
        </button>
      </div>
      <div className="space-y-3">
        {config.map((item, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-gray-400 mt-1 w-8 text-center">{index + 1}</span>
              <div className="flex-1 space-y-2">
                <input
                  value={item.title}
                  onChange={(e) => onChange("whyChooseUs", index, "title", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate"
                  placeholder="Title"
                />
                <textarea
                  value={item.description}
                  onChange={(e) => onChange("whyChooseUs", index, "description", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate min-h-[60px]"
                  rows={2}
                  placeholder="Description"
                />
              </div>
              <button
                onClick={() => onRemove("whyChooseUs", index)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProcessStepsSection({ config, onChange, onAdd, onRemove }: {
  config: typeof processSteps;
  onChange: (section: string, index: number, field: string, value: any) => void;
  onAdd: (section: string, newItem: any) => void;
  onRemove: (section: string, index: number) => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-cocoa">Process Steps</h2>
        <button
          onClick={() => onAdd("processSteps", { number: String(config.length + 1).padStart(2, "0"), title: "New Step", description: "" })}
          className="px-3 py-1.5 text-sm bg-chocolate text-white rounded hover:bg-chocolate-dark"
        >
          + Add Step
        </button>
      </div>
      <div className="space-y-3">
        {config.map((item, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-gray-400 mt-1 w-8 text-center">{index + 1}</span>
              <div className="flex-1 space-y-2">
                <div className="grid md:grid-cols-3 gap-2">
                  <input
                    value={item.number}
                    onChange={(e) => onChange("processSteps", index, "number", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate w-20"
                    placeholder="01"
                  />
                  <input
                    value={item.title}
                    onChange={(e) => onChange("processSteps", index, "title", e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate"
                    placeholder="Title"
                  />
                </div>
                <textarea
                  value={item.description}
                  onChange={(e) => onChange("processSteps", index, "description", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate min-h-[60px]"
                  rows={2}
                  placeholder="Description"
                />
              </div>
              <button
                onClick={() => onRemove("processSteps", index)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQSection({ config, onChange, onAdd, onRemove }: {
  config: typeof faqData;
  onChange: (section: string, index: number, field: string, value: any) => void;
  onAdd: (section: string, newItem: any) => void;
  onRemove: (section: string, index: number) => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-cocoa">FAQ</h2>
        <button
          onClick={() => onAdd("faqData", { question: "New Question?", answer: "Answer here." })}
          className="px-3 py-1.5 text-sm bg-chocolate text-white rounded hover:bg-chocolate-dark"
        >
          + Add FAQ
        </button>
      </div>
      <div className="space-y-3">
        {config.map((item, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-gray-400 mt-1 w-8 text-center">{index + 1}</span>
              <div className="flex-1 space-y-2">
                <input
                  value={item.question}
                  onChange={(e) => onChange("faqData", index, "question", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate font-medium"
                  placeholder="Question"
                />
                <textarea
                  value={item.answer}
                  onChange={(e) => onChange("faqData", index, "answer", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-chocolate min-h-[80px]"
                  rows={3}
                  placeholder="Answer"
                />
              </div>
              <button
                onClick={() => onRemove("faqData", index)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}