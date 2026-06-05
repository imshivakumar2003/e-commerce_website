import type { Payment } from '../../types';
import { money, paymentBadge } from './adminUtils';

type PaymentsViewProps = {
  payments: Payment[];
};

export function PaymentsView({ payments }: PaymentsViewProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-black text-slate-900">Payments</h2>
        <p className="text-sm text-slate-500">Track transaction methods and payment status.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr className="border-b border-slate-200">
              <th className="py-3">Transaction ID</th>
              <th>Order ID</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr className="border-b border-slate-100 last:border-0" key={payment.id}>
                <td className="py-4 font-black text-slate-900">{payment.id}</td>
                <td className="font-bold text-slate-700">{payment.orderId}</td>
                <td className="text-slate-500">{payment.date}</td>
                <td className="font-bold text-slate-900">{money(payment.amount)}</td>
                <td className="text-slate-500">{payment.method}</td>
                <td><span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${paymentBadge(payment.status)}`}>{payment.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
