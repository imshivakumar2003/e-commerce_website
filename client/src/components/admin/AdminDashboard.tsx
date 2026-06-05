import { useMemo, useState } from 'react';
import type { DeliveryStatus } from '../../types';
import { useToast } from '../../context/ToastContext';
import { useGlobalStore } from '../../context/GlobalStoreContext';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar, type AdminTab } from './AdminSidebar';
import { CustomerDetails } from './CustomerDetails';
import { DashboardOverview } from './DashboardOverview';
import { OrderManagement } from './OrderManagement';
import { PaymentsView } from './PaymentsView';
import { ProductManagement } from './ProductManagement';

type AdminDashboardProps = {
  onBackToStore: () => void;
};

const titles: Record<AdminTab, string> = {
  dashboard: 'Dashboard Overview',
  products: 'Product Management',
  orders: 'Order & Delivery Management',
  customers: 'Customer Details',
  payments: 'Payments'
};

export function AdminDashboard({ onBackToStore }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { products, users, orders, payments, addProduct: addStoreProduct, updateProduct: updateStoreProduct, updateStock: updateStoreStock, updateOrderStatus: updateStoreOrderStatus } = useGlobalStore();
  const { showToast } = useToast();

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleProducts = useMemo(
    () => products.filter((product) => !normalizedSearch || `${product.name} ${product.category}`.toLowerCase().includes(normalizedSearch)),
    [products, normalizedSearch]
  );
  const visibleOrders = useMemo(
    () => orders.filter((order) => !normalizedSearch || `${order.id} ${order.customerName} ${order.status}`.toLowerCase().includes(normalizedSearch)),
    [orders, normalizedSearch]
  );
  const visibleCustomers = useMemo(
    () => users.filter((customer) => !normalizedSearch || `${customer.id} ${customer.name} ${customer.email}`.toLowerCase().includes(normalizedSearch)),
    [users, normalizedSearch]
  );
  const visiblePayments = useMemo(
    () => payments.filter((payment) => !normalizedSearch || `${payment.id} ${payment.orderId} ${payment.method} ${payment.status}`.toLowerCase().includes(normalizedSearch)),
    [payments, normalizedSearch]
  );

  function addProduct(product: Parameters<typeof addStoreProduct>[0]) {
    addStoreProduct(product);
    showToast('Product added');
  }

  function updateStock(productId: string, stock: number) {
    updateStoreStock(productId, stock);
    showToast('Stock updated');
  }

  function updateProduct(product: Parameters<typeof updateStoreProduct>[0]) {
    updateStoreProduct(product);
    showToast('Product updated');
  }

  function updateOrderStatus(orderId: string, status: DeliveryStatus) {
    updateStoreOrderStatus(orderId, status);
    showToast(`${orderId} marked ${status}`);
  }

  function renderView() {
    switch (activeTab) {
      case 'products':
        return <ProductManagement products={visibleProducts} onAddProduct={addProduct} onUpdateProduct={updateProduct} onUpdateStock={updateStock} />;
      case 'orders':
        return <OrderManagement orders={visibleOrders} onUpdateStatus={updateOrderStatus} />;
      case 'customers':
        return <CustomerDetails customers={visibleCustomers} orders={orders} />;
      case 'payments':
        return <PaymentsView payments={visiblePayments} />;
      case 'dashboard':
      default:
        return <DashboardOverview products={products} orders={orders} customers={users} />;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:grid lg:grid-cols-[288px_1fr]">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0">
        <AdminHeader searchTerm={searchTerm} onSearchChange={setSearchTerm} onMenuClick={() => setSidebarOpen(true)} onBackToStore={onBackToStore} />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mb-6">
            <p className="text-sm font-black uppercase tracking-wide text-blue-600">GadgetStore Admin</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">{titles[activeTab]}</h1>
          </div>
          {renderView()}
        </main>
      </div>
    </div>
  );
}
