import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from './ui/Button';
import { SectionHeader } from './ui/SectionHeader';
import { useGlobalStore } from '../context/GlobalStoreContext';

export function CartSummary() {
  const { cart: items, subtotal, increment, decrement, removeFromCart, clearCart } = useGlobalStore();

  return (
    <section id="cart" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Shopping cart"
        title="Your Tech Bag"
        description="A fully functional cart powered by React Context and reducer state."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          {items.length === 0 ? (
            <div className="grid place-items-center py-12 text-center">
              <ShoppingBag className="text-blue-600" size={42} />
              <h3 className="mt-4 text-xl font-black text-slate-900">Your cart is empty</h3>
              <p className="mt-2 text-slate-500">Add a trending gadget to start checkout.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {items.map(({ product, quantity }) => (
                <article className="grid items-center gap-4 rounded-2xl border border-slate-100 p-3 sm:grid-cols-[84px_1fr_auto_auto]" key={product.id}>
                  <img className="h-20 w-20 rounded-2xl object-cover" src={product.image} alt={product.name} />
                  <div>
                    <h3 className="font-black text-slate-900">{product.name}</h3>
                    <p className="text-sm text-slate-500">${product.price} / {product.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" className="h-9 w-9 px-0" onClick={() => decrement(product.id)} aria-label={`Decrease ${product.name}`}>
                      <Minus size={15} />
                    </Button>
                    <strong className="grid h-9 min-w-9 place-items-center rounded-full bg-slate-50 px-2 text-slate-900">{quantity}</strong>
                    <Button variant="secondary" className="h-9 w-9 px-0" onClick={() => increment(product.id)} aria-label={`Increase ${product.name}`}>
                      <Plus size={15} />
                    </Button>
                  </div>
                  <Button variant="ghost" className="h-9 w-9 px-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name}`}>
                    <Trash2 size={16} />
                  </Button>
                </article>
              ))}
            </div>
          )}
        </div>
        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-black text-slate-900">Order Summary</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-500">
            <div className="flex justify-between"><span>Subtotal</span><strong className="text-slate-900">${subtotal.toFixed(2)}</strong></div>
            <div className="flex justify-between"><span>Shipping</span><strong className="text-slate-900">Free</strong></div>
            <div className="flex justify-between"><span>Tax estimate</span><strong className="text-slate-900">${(subtotal * 0.08).toFixed(2)}</strong></div>
          </div>
          <div className="mt-5 flex justify-between border-t border-slate-200 pt-5 text-lg font-black text-slate-900">
            <span>Total</span>
            <span>${(subtotal * 1.08).toFixed(2)}</span>
          </div>
          <Button className="mt-6 w-full" disabled={items.length === 0}>Checkout</Button>
          <Button className="mt-3 w-full" variant="secondary" disabled={items.length === 0} onClick={clearCart}>Clear Cart</Button>
        </aside>
      </div>
    </section>
  );
}
