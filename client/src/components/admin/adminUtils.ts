import type { DeliveryStatus, PaymentStatus } from '../../types';

export function money(value: number) {
  return `$${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
}

export function deliveryBadge(status: DeliveryStatus) {
  const styles: Record<DeliveryStatus, string> = {
    Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    Processing: 'bg-blue-50 text-blue-700 ring-blue-200',
    Shipped: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
    Delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
  };
  return styles[status];
}

export function paymentBadge(status: PaymentStatus) {
  const styles: Record<PaymentStatus, string> = {
    Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    Failed: 'bg-rose-50 text-rose-700 ring-rose-200'
  };
  return styles[status];
}
