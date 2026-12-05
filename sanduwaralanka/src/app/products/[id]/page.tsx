import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdminDb } from "@/lib/firebase";
import ProductDetailClient from "./ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Force dynamic rendering for Firestore access
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const db = getAdminDb();

  if (!db) {
    return { title: "Product Not Found" };
  }

  const doc = await db.collection("site_config").doc("main").get();
  if (!doc.exists) {
    return { title: "Product Not Found" };
  }

  const data = doc.data();
  const product = data?.products?.find((p: any) => p.id === resolvedParams.id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Sanduwara Lanka`,
      description: product.shortDescription,
      images: product.image ? [product.image] : [],
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  const db = getAdminDb();

  if (!db) return [];

  const doc = await db.collection("site_config").doc("main").get();
  if (!doc.exists) return [];

  const data = doc.data();
  return data?.products?.map((product: any) => ({
    id: product.id,
  })) || [];
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const db = getAdminDb();

  if (!db) {
    notFound();
  }

  const doc = await db.collection("site_config").doc("main").get();
  if (!doc.exists) {
    notFound();
  }

  const data = doc.data();
  const product = data?.products?.find((p: any) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  // Get related products
  const relatedProducts = data?.products?.filter((p: any) => p.id !== product.id) || [];

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}