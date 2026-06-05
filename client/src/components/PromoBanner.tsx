import { ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

export function PromoBanner() {
  return (
    <section id="deals" className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-900 px-6 py-12 text-white shadow-soft sm:px-10 lg:px-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-black uppercase text-blue-300">Limited offer</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">Get 20% off all Audio Gear this week</h2>
            <p className="mt-4 max-w-2xl text-slate-300">Upgrade your sound with headphones, microphones, and smart speakers before the sale ends.</p>
          </div>
          <Button variant="secondary" className="border-white/40 bg-transparent text-white hover:border-blue-300 hover:bg-blue-600 hover:text-white" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            Shop Audio Deals
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
