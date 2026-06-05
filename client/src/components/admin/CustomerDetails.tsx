import { useState } from 'react';
import { X } from 'lucide-react';
import type { AdminOrder, Customer } from '../../types';
import { Button } from '../ui/Button';
import { deliveryBadge, money } from './adminUtils';

type CustomerDetailsProps = {
  customers: Customer[];
  orders: AdminOrder[];
};

export function CustomerDetails({ customers, orders }: CustomerDetailsProps) {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const customerOrders = selectedCustomer ? orders.filter((order) => order.customerId === selectedCustomer.id) : [];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-black text-slate-900">Customer Details</h2>
        <p className="text-sm text-slate-500">View customers and inspect their order history.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr className="border-b border-slate-200">
              <th className="py-3">Customer ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Orders</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr className="border-b border-slate-100 last:border-0" key={customer.id}>
                <td className="py-4 font-black text-slate-900">{customer.id}</td>
                <td className="font-bold text-slate-700">{customer.name}</td>
                <td className="text-slate-500">{customer.email}</td>
                <td className="text-slate-500">{customer.phone}</td>
                <td className="font-bold text-slate-900">{customer.totalOrders}</td>
                <td><Button variant="secondary" onClick={() => setSelectedCustomer(customer)}>View Profile</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside className={`fixed right-0 top-0 z-[70] h-screen w-full max-w-md border-l border-slate-200 bg-white p-6 shadow-2xl transition-transform ${selectedCustomer ? 'translate-x-0' : 'translate-x-full'}`}>
        {selectedCustomer && (
          <>
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase text-blue-600">Customer profile</p>
                <h3 className="mt-1 text-2xl font-black text-slate-900">{selectedCustomer.name}</h3>
                <p className="text-sm text-slate-500">{selectedCustomer.email}</p>
              </div>
              <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100" onClick={() => setSelectedCustomer(null)} aria-label="Close profile">
                <X size={20} />
              </button>
            </div>
            <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Phone</span><strong>{selectedCustomer.phone}</strong></div>
              <div className="flex justify-between"><span className="text-slate-500">Orders</span><strong>{selectedCustomer.totalOrders}</strong></div>
            </div>
            <h4 className="mt-6 font-black text-slate-900">Order History</h4>
            <div className="mt-3 grid gap-3">
              {customerOrders.length ? customerOrders.map((order) => (
                <article className="rounded-2xl border border-slate-200 p-4" key={order.id}>
                  <div className="flex items-center justify-between">
                    <strong>{order.id}</strong>
                    <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${deliveryBadge(order.status)}`}>{order.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{order.items.join(', ')}</p>
                  <p className="mt-2 font-black text-slate-900">{money(order.total)}</p>
                </article>
              )) : <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">No orders yet.</p>}
            </div>
          </>
        )}
      </aside>
    </section>
  );
}
