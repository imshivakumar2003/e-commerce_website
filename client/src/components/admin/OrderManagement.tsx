import type { AdminOrder, DeliveryStatus } from '../../types';
import { deliveryBadge, money } from './adminUtils';

type OrderManagementProps = {
  orders: AdminOrder[];
  onUpdateStatus: (orderId: string, status: DeliveryStatus) => void;
};

const statuses: DeliveryStatus[] = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export function OrderManagement({ orders, onUpdateStatus }: OrderManagementProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-black text-slate-900">Order & Delivery Management</h2>
        <p className="text-sm text-slate-500">Update delivery status directly from the orders table.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr className="border-b border-slate-200">
              <th className="py-3">Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Items</th>
              <th>Delivery Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr className="border-b border-slate-100 last:border-0" key={order.id}>
                <td className="py-4 font-black text-slate-900">{order.id}</td>
                <td className="font-bold text-slate-700">{order.customerName}</td>
                <td className="text-slate-500">{order.date}</td>
                <td className="font-bold text-slate-900">{money(order.total)}</td>
                <td className="max-w-xs truncate text-slate-500">{order.items.join(', ')}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${deliveryBadge(order.status)}`}>{order.status}</span>
                    <select
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                      value={order.status}
                      onChange={(event) => onUpdateStatus(order.id, event.target.value as DeliveryStatus)}
                    >
                      {statuses.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
