import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import { SectionHeader } from './ui/SectionHeader';

type ProductGridProps = {
  products: Product[];
  resultLabel: string;
};

export function ProductGrid({ products, resultLabel }: ProductGridProps) {
  return (
    <section id="products" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow="Featured products"
          title="Trending Gadgets"
          description="Every product card is live: add items to the cart and watch the global badge update instantly."
        />
        <p className="mb-10 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-500 shadow-sm">{resultLabel}</p>
      </div>
      {products.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h3 className="text-xl font-black text-slate-900">No products found</h3>
          <p className="mt-2 text-slate-500">Try a different category or search term.</p>
        </div>
      )}
    </section>
  );
}
