import { notFound } from 'next/navigation';
import {
  PRODUCT_CATEGORIES,
  getVariantBySlugs,
} from '@/data/productsCatalog';
import ProductDetailView from '@/components/products/ProductDetailView';

export function generateStaticParams() {
  const params = [];
  for (const category of PRODUCT_CATEGORIES) {
    for (const variant of category.variants) {
      params.push({
        slug: category.slug,
        variantSlug: variant.variantSlug,
      });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const data = getVariantBySlugs(resolved.slug, resolved.variantSlug);
  if (!data) {
    return { title: 'Product Details Not Found | MCS Fasteners India Ltd' };
  }

  return {
    title: `${data.variant.name} (${data.variant.code}) | ${data.category.name}`,
    description: data.variant.highlight,
  };
}

export default async function ProductVariantDetailPage({ params }) {
  const resolved = await params;
  const data = getVariantBySlugs(resolved.slug, resolved.variantSlug);

  if (!data) {
    notFound();
  }

  return (
    <ProductDetailView
      category={data.category}
      variant={data.variant}
    />
  );
}