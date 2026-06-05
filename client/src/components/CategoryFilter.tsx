import { categories } from '../data/products';
import type { ProductCategory } from '../types';
import { SectionHeader } from './ui/SectionHeader';

type CategoryFilterProps = {
  selectedCategory: ProductCategory | 'All';
  onCategoryChange: (category: ProductCategory | 'All') => void;
};

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Shop by category"
        title="Browse Categories"
        description="Filter the catalog instantly by choosing the device family you want to explore."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-7">
        {categories.map(({ name, label, icon: Icon }) => {
          const active = selectedCategory === name;
          return (
            <button
              className={`group rounded-3xl border p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft ${
                active ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-900 hover:border-blue-200'
              }`}
              key={name}
              onClick={() => onCategoryChange(name)}
            >
              <span className={`mx-auto grid h-14 w-14 place-items-center rounded-full ${active ? 'bg-white/15 text-white' : 'bg-blue-50 text-blue-600'}`}>
                <Icon size={26} />
              </span>
              <span className="mt-4 block font-black">{label}</span>
              <span className={active ? 'mt-1 block text-sm text-blue-100' : 'mt-1 block text-sm text-slate-500'}>Filter products</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
