"use client";

import { useState, useEffect, useCallback } from "react";
import { businessConfig as defaultBusinessConfig, products as defaultProducts, whyChooseUs as defaultWhyChooseUs, processSteps as defaultProcessSteps, navItems as defaultNavItems, faqData as defaultFaqData } from "@/lib/config";

interface SiteConfig {
  business: typeof defaultBusinessConfig;
  products: typeof defaultProducts;
  whyChooseUs: typeof defaultWhyChooseUs;
  processSteps: typeof defaultProcessSteps;
  navigation: typeof defaultNavItems;
  faqData: typeof defaultFaqData;
}

const defaultConfig: SiteConfig = {
  business: defaultBusinessConfig,
  products: defaultProducts,
  whyChooseUs: defaultWhyChooseUs,
  processSteps: defaultProcessSteps,
  navigation: defaultNavItems,
  faqData: defaultFaqData,
};

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig>(defaultConfig);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchConfig = useCallback(async () => {
    try {
      // Add cache-busting timestamp
      const res = await fetch(`/api/admin/config?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const { data } = await res.json();
        if (data) {
          setConfig(prev => ({
            ...prev,
            business: { ...prev.business, ...data.business },
            products: data.products || prev.products,
            whyChooseUs: data.whyChooseUs || prev.whyChooseUs,
            processSteps: data.processSteps || prev.processSteps,
            navigation: data.navigation || prev.navigation,
            faqData: data.faqData || prev.faqData,
          }));
        }
      }
    } catch (err) {
      console.error("Failed to fetch site config:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  // Expose refresh function
  const refresh = useCallback(() => {
    setIsLoading(true);
    fetchConfig();
  }, [fetchConfig]);

  return { config, isLoading, error: null, refresh };
}

// Helper to get image URL with fallback
export function getImageUrl(imagePath: string | undefined, fallback: string): string {
  if (!imagePath) return fallback;
  if (imagePath.startsWith("data:")) return imagePath;
  return imagePath;
}