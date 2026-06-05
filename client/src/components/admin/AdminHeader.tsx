import { Bell, ChevronDown, Menu, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

type AdminHeaderProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onMenuClick: () => void;
  onBackToStore: () => void;
};

export function AdminHeader({ searchTerm, onSearchChange, onMenuClick, onBackToStore }: AdminHeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="h-11 w-11 px-0 lg:hidden" onClick={onMenuClick} aria-label="Open admin menu">
            <Menu size={20} />
          </Button>
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input className="w-72 pl-11" placeholder="Search dashboard" value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" className="relative h-11 w-11 px-0" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-blue-600" />
          </Button>
          <div className="relative">
            <button className="flex items-center gap-3 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm" onClick={() => setProfileOpen((value) => !value)}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-sm font-black text-white">AD</span>
              <span className="hidden text-left sm:block">
                <span className="block text-sm font-black text-slate-900">Admin User</span>
                <span className="block text-xs font-bold text-slate-500">Store Manager</span>
              </span>
              <ChevronDown size={16} className="text-slate-500" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-soft">
                <button className="w-full rounded-lg px-3 py-2 text-left text-sm font-bold text-slate-600 hover:bg-slate-50" onClick={onBackToStore}>Back to Store</button>
                <button className="w-full rounded-lg px-3 py-2 text-left text-sm font-bold text-slate-600 hover:bg-slate-50">Profile Settings</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 px-4 py-3 sm:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input className="w-full pl-11" placeholder="Search dashboard" value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} />
        </div>
      </div>
    </header>
  );
}
