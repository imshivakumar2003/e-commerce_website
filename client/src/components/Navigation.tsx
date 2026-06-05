import { useState } from 'react';
import { LogOut, Menu, Search, ShoppingCart, UserRound, X, Zap } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { useAuth } from '../context/AuthContext';
import { useGlobalStore } from '../context/GlobalStoreContext';

type NavigationProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onAuthOpen: (mode: 'login' | 'register') => void;
  onAdminOpen: () => void;
};

const links = ['Home', 'Shop', 'Categories', 'Deals', 'Contact'];

export function Navigation({ searchTerm, onSearchChange, onAuthOpen, onAdminOpen }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useGlobalStore();
  const { user, logout } = useAuth();

  function handleNavClick(label: string) {
    const target = label === 'Home' ? 'top' : label === 'Shop' ? 'products' : label.toLowerCase();
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  }

  function handleAccountClick() {
    if (user) {
      logout();
      setIsOpen(false);
      return;
    }

    onAuthOpen('login');
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900" onClick={() => handleNavClick('Home')}>
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <Zap size={22} />
          </span>
          GadgetStore
        </button>

        <nav className="hidden items-center gap-8 text-sm font-bold text-slate-500 lg:flex">
          {links.map((link) => (
            <button className="transition hover:text-blue-600" key={link} onClick={() => handleNavClick(link)}>
              {link}
            </button>
          ))}
          <button className="transition hover:text-blue-600" onClick={onAdminOpen}>Admin</button>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input
              className="w-56 pl-11"
              placeholder="Search gadgets"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
          <Button variant="secondary" className="h-11 px-4" aria-label={user ? 'Logout' : 'Account'} onClick={handleAccountClick}>
            {user ? <LogOut size={18} /> : <UserRound size={18} />}
            <span className="max-w-28 truncate">{user ? user.name : 'Login'}</span>
          </Button>
          <Button variant="dark" className="relative h-11 w-11 px-0" aria-label="Cart" onClick={() => handleNavClick('Cart')}>
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 text-xs font-black text-white">
                {itemCount}
              </span>
            )}
          </Button>
        </div>

        <Button variant="secondary" className="h-11 w-11 px-0 lg:hidden" onClick={() => setIsOpen((value) => !value)} aria-label="Toggle menu">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      <div className={`grid overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 lg:hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="mx-auto grid w-full max-w-7xl gap-3 px-4 py-5 sm:px-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input
              className="w-full pl-11"
              placeholder="Search gadgets"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
          {links.map((link) => (
            <button className="rounded-2xl px-4 py-3 text-left text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600" key={link} onClick={() => handleNavClick(link)}>
              {link}
            </button>
          ))}
          <button className="rounded-2xl px-4 py-3 text-left text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600" onClick={() => { onAdminOpen(); setIsOpen(false); }}>
            Admin
          </button>
          {user ? (
            <Button variant="secondary" onClick={handleAccountClick}>
              <LogOut size={17} />
              Logout {user.name}
            </Button>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <Button onClick={() => { onAuthOpen('login'); setIsOpen(false); }}>Login</Button>
              <Button variant="secondary" onClick={() => { onAuthOpen('register'); setIsOpen(false); }}>Register</Button>
            </div>
          )}
          <Button variant="dark" onClick={() => handleNavClick('Cart')}>Cart ({itemCount})</Button>
        </div>
      </div>
    </header>
  );
}
