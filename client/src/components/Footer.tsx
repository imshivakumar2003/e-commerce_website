import { FormEvent, useState } from 'react';
import { Facebook, Instagram, Mail, Twitter, Zap } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { useToast } from '../context/ToastContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your email first');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed successfully');
    setEmail('');
  }

  return (
    <footer id="contact" className="mt-10 bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-xl font-black">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600"><Zap size={22} /></span>
            GadgetStore
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">Modern electronics, essential accessories, and smart devices selected for everyday performance.</p>
        </div>
        <div>
          <h3 className="font-black">Quick Links</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <button className="text-left hover:text-white" onClick={() => document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })}>Home</button>
            <button className="text-left hover:text-white" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>Shop</button>
            <button className="text-left hover:text-white" onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}>Categories</button>
            <button className="text-left hover:text-white" onClick={() => document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth' })}>Deals</button>
          </div>
        </div>
        <div>
          <h3 className="font-black">Customer Service</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <button className="text-left hover:text-white">Shipping Info</button>
            <button className="text-left hover:text-white">Returns</button>
            <button className="text-left hover:text-white">Warranty</button>
            <button className="text-left hover:text-white">Support</button>
          </div>
        </div>
        <div>
          <h3 className="font-black">Newsletter</h3>
          <p className="mt-4 text-sm text-slate-400">Get product drops and weekly deals in your inbox.</p>
          <form className="mt-5 grid gap-3" onSubmit={handleSubmit}>
            <Input
              className="w-full border-white/10 bg-white text-slate-900"
              placeholder="Email address"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Button className="w-full" type="submit">
              <Mail size={16} />
              Subscribe
            </Button>
          </form>
          {subscribed && <p className="mt-3 text-sm font-bold text-blue-300">Subscribed successfully.</p>}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Copyright 2026 GadgetStore. All rights reserved.</p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Instagram].map((Icon, index) => (
              <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-blue-600" key={index} aria-label="Social link">
                <Icon size={17} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
