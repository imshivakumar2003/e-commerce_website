import { ArrowRight, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Button } from './ui/Button';

export function Hero() {
  function scrollToProducts() {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="top" className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8 lg:py-20">
      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-black text-blue-600 shadow-sm">
          <Zap size={16} />
          Blocksy-inspired gadget store
        </div>
        <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          Next-Gen Tech is Here
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
          Shop premium electronics, smart accessories, and everyday tech essentials in one fast, polished shopping experience.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button className="h-14 px-8 text-base" onClick={scrollToProducts}>
            Shop Now
            <ArrowRight size={19} />
          </Button>
          <Button className="h-14 px-8 text-base" variant="secondary" onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}>
            Browse Categories
          </Button>
        </div>
        <div className="mt-10 grid gap-4 text-sm font-bold text-slate-500 sm:grid-cols-3">
          <span className="flex items-center gap-2"><Truck className="text-blue-600" size={19} /> Fast delivery</span>
          <span className="flex items-center gap-2"><ShieldCheck className="text-blue-600" size={19} /> Secure checkout</span>
          <span className="flex items-center gap-2"><Zap className="text-blue-600" size={19} /> Latest releases</span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-8 rounded-full bg-blue-100 blur-3xl" />
        <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-soft">
          <img
            className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=85"
            alt="Laptop and modern gadgets on a desk"
          />
          <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur">
            <div>
              <p className="text-xs font-black uppercase text-blue-600">Featured setup</p>
              <p className="font-black text-slate-900">Creator Pro Bundle</p>
            </div>
            <strong className="rounded-full bg-slate-900 px-4 py-2 text-white">$899</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
