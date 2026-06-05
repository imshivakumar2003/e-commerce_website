import { useState } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../types';
import { useToast } from '../context/ToastContext';
import { Button } from './ui/Button';
import { useGlobalStore } from '../context/GlobalStoreContext';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const { addToCart } = useGlobalStore();
  const { showToast } = useToast();

  function handleAddToCart() {
    const addedToCart = addToCart(product);
    if (!addedToCart) {
      showToast(`${product.name} is out of stock`);
      return;
    }
    setAdded(true);
    showToast(`${product.name} added to cart`);
    window.setTimeout(() => setAdded(false), 1300);
  }

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-soft">
      <div className="relative overflow-hidden">
        {product.badge && <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-black text-white">{product.badge}</span>}
        {product.stock > 0 && product.stock <= 5 && <span className="absolute right-4 top-4 z-10 rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-800">Limited Stock</span>}
        {product.stock === 0 && <span className="absolute right-4 top-4 z-10 rounded-full bg-rose-100 px-3 py-1 text-xs font-black text-rose-700">Out of Stock</span>}
        <img className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" src={product.image} alt={product.name} />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-0.5 text-amber-400">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={15} fill={index < product.rating ? 'currentColor' : 'none'} />
          ))}
        </div>
        <p className="mt-3 text-xs font-black uppercase text-blue-600">{product.category}</p>
        <h3 className="mt-1 min-h-14 text-lg font-black leading-snug text-slate-900">{product.name}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{product.description}</p>
        <p className={product.stock <= 5 ? 'mt-3 text-sm font-black text-rose-600' : 'mt-3 text-sm font-bold text-slate-500'}>
          {product.stock === 0 ? 'Out of Stock' : `${product.stock} in stock`}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <strong className="text-2xl font-black text-slate-900">${product.price}</strong>
          <Button className="min-w-32" variant={added ? 'dark' : 'primary'} onClick={handleAddToCart} disabled={product.stock === 0}>
            <ShoppingCart size={17} />
            {product.stock === 0 ? 'Sold Out' : added ? 'Added!' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </article>
  );
}
