import { useMemo, useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { GlobalStoreProvider, useGlobalStore } from './context/GlobalStoreContext';
import { ToastProvider } from './context/ToastContext';
import type { ProductCategory } from './types';
import { CartSummary } from './components/CartSummary';
import { CategoryFilter } from './components/CategoryFilter';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navigation } from './components/Navigation';
import { ProductGrid } from './components/ProductGrid';
import { PromoBanner } from './components/PromoBanner';
import { AuthPage } from './components/AuthPage';
import { AdminDashboard } from './components/admin/AdminDashboard';

type ViewMode = 'store' | 'login' | 'register' | 'admin';

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('store');
  const { products } = useGlobalStore();

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const resultLabel = `${filteredProducts.length} product${filteredProducts.length === 1 ? '' : 's'} found`;

  return (
    <ToastProvider>
      {viewMode === 'admin' ? (
        <AdminDashboard onBackToStore={() => setViewMode('store')} />
      ) : viewMode === 'store' ? (
        <div className="min-h-screen bg-slate-50 text-slate-900">
          <Navigation searchTerm={searchTerm} onSearchChange={setSearchTerm} onAuthOpen={setViewMode} onAdminOpen={() => setViewMode('admin')} />
          <main>
            <Hero />
            <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
            <ProductGrid products={filteredProducts} resultLabel={resultLabel} />
            <PromoBanner />
            <CartSummary />
          </main>
          <Footer />
        </div>
      ) : (
        <AuthPage mode={viewMode} onModeChange={setViewMode} onBackToStore={() => setViewMode('store')} />
      )}
    </ToastProvider>
  );
}

export default function App() {
  return (
    <GlobalStoreProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </GlobalStoreProvider>
  );
}
