import { AlertTriangle, DollarSign, ShoppingBag, Users } from 'lucide-react';
import type { AdminOrder, AdminProduct, Customer } from '../../types';
import { deliveryBadge, money } from './adminUtils';

type DashboardOverviewProps = {
  products: AdminProduct[];
  orders: AdminOrder[];
  customers: Customer[];
};

export function DashboardOverview({ products, orders, customers }: DashboardOverviewProps) {
  const revenue = orders.reduce((total, order) => total + order.total, 0);
  const lowStock = products.filter((product) => product.stock <= 5).length;
  const metrics = [
    { label: 'Total Revenue', value: money(revenue), icon: DollarSign },
    { label: 'Total Orders', value: orders.length.toString(), icon: ShoppingBag },
    { label: 'Total Customers', value: customers.length.toString(), icon: Users },
    { label: 'Low Stock Alerts', value: lowStock.toString(), icon: AlertTriangle }
  ];

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon }) => (
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={label}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">{label}</span>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={20} /></span>
            </div>
            <strong className="mt-4 block text-3xl font-black text-slate-900">{value}</strong>
          </article>
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-900">Recent Orders</h2>
            <p className="text-sm text-slate-500">Latest order movement across the store.</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr className="border-b border-slate-200">
                <th className="py-3">Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr className="border-b border-slate-100 last:border-0" key={order.id}>
                  <td className="py-4 font-black text-slate-900">{order.id}</td>
                  <td className="font-bold text-slate-700">{order.customerName}</td>
                  <td className="text-slate-500">{order.date}</td>
                  <td className="font-bold text-slate-900">{money(order.total)}</td>
                  <td><span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${deliveryBadge(order.status)}`}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
