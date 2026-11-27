import React from "react";
import { notFound } from "next/navigation";
import { OFFICIAL_PRODUCTS } from "@/data/products";
import { ProductDetailView } from "@/components/ProductDetailView";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return OFFICIAL_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = OFFICIAL_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} allProducts={OFFICIAL_PRODUCTS} />;
}
