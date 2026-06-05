import { BarChart3, CreditCard, Package, ShoppingBag, Users, X, Zap } from 'lucide-react';

export type AdminTab = 'dashboard' | 'products' | 'orders' | 'customers' | 'payments';

type AdminSidebarProps = {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  isOpen: boolean;
  onClose: () => void;
};

const items = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'payments', label: 'Payments', icon: CreditCard }
] satisfies Array<{ id: AdminTab; label: string; icon: typeof BarChart3 }>;

export function AdminSidebar({ activeTab, onTabChange, isOpen, onClose }: AdminSidebarProps) {
  function selectTab(tab: AdminTab) {
    onTabChange(tab);
    onClose();
  }

  return (
    <>
      <div className={`fixed inset-0 z-40 bg-slate-900/40 transition lg:hidden ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={onClose} />
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-slate-200 bg-white px-4 py-5 shadow-xl transition-transform lg:sticky lg:z-auto lg:translate-x-0 lg:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xl font-black text-slate-900">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 text-white">
              <Zap size={21} />
            </span>
            Admin
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-full text-slate-500 hover:bg-slate-100 lg:hidden" onClick={onClose} aria-label="Close admin menu">
            <X size={20} />
          </button>
        </div>

        <nav className="grid gap-2">
          {items.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-black transition ${
                  active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
                key={id}
                onClick={() => selectTab(id)}
              >
                <Icon size={19} />
                {label}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
