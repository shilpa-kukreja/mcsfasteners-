import { notFound } from 'next/navigation';
import {
  PRODUCT_CATEGORIES,
  getCategoryBySlug,
} from '@/data/productsCatalog';
import CategoryProductsView from '@/components/products/CategoryProductsView';

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const category = getCategoryBySlug(resolvedParams.slug);

  if (!category) {
    return { title: 'Product Category Not Found | MCS Fasteners India Ltd' };
  }

  return {
    title: `${category.name} (${category.badge}) | MCS Fasteners India Ltd`,
    description: category.summary,
  };
}

export default async function CategoryProductsPage({ params }) {
  const resolvedParams = await params;
  const category = getCategoryBySlug(resolvedParams.slug);

  if (!category) {
    notFound();
  }

  return <CategoryProductsView category={category} />;
}