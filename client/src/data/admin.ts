import type { AdminOrder, AdminProduct, Customer, Payment } from '../types';

export const adminProducts: AdminProduct[] = [
  {
    id: 'prd-1001',
    name: 'Nova Ultrabook 14',
    description: 'Slim performance laptop with all-day battery.',
    price: 1099,
    category: 'Laptops',
    rating: 5,
    stock: 7,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=240&q=80'
  },
  {
    id: 'prd-1002',
    name: 'Aero Wireless Headphones',
    description: 'Noise-isolating wireless headphones.',
    price: 129,
    category: 'Audio',
    rating: 5,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=240&q=80'
  },
  {
    id: 'prd-1003',
    name: 'Pulse Smart Watch',
    description: 'GPS smartwatch with health tracking.',
    price: 199,
    category: 'Wearables',
    rating: 5,
    stock: 16,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=240&q=80'
  },
  {
    id: 'prd-1004',
    name: 'Vertex Pro Phone',
    description: 'Flagship phone with fast charging.',
    price: 849,
    category: 'Smartphones',
    rating: 4,
    stock: 11,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=240&q=80'
  }
];

export const adminOrders: AdminOrder[] = [
  { id: 'ORD-7401', customerId: 'CUS-3001', customerName: 'Anika Rao', date: '2026-05-20', total: 1228, status: 'Processing', items: ['Nova Ultrabook 14', 'Aero Wireless Headphones'] },
  { id: 'ORD-7402', customerId: 'CUS-3002', customerName: 'Rahul Mehta', date: '2026-05-21', total: 199, status: 'Pending', items: ['Pulse Smart Watch'] },
  { id: 'ORD-7403', customerId: 'CUS-3003', customerName: 'Maya Chen', date: '2026-05-22', total: 849, status: 'Shipped', items: ['Vertex Pro Phone'] },
  { id: 'ORD-7404', customerId: 'CUS-3001', customerName: 'Anika Rao', date: '2026-05-23', total: 129, status: 'Delivered', items: ['Aero Wireless Headphones'] }
];

export const customers: Customer[] = [
  { id: 'CUS-3001', name: 'Anika Rao', email: 'anika@example.com', phone: '+91 98765 43210', totalOrders: 2 },
  { id: 'CUS-3002', name: 'Rahul Mehta', email: 'rahul@example.com', phone: '+91 99887 76655', totalOrders: 1 },
  { id: 'CUS-3003', name: 'Maya Chen', email: 'maya@example.com', phone: '+1 415 555 0119', totalOrders: 1 },
  { id: 'CUS-3004', name: 'Dev Sharma', email: 'dev@example.com', phone: '+91 91234 56780', totalOrders: 0 }
];

export const payments: Payment[] = [
  { id: 'TXN-9101', orderId: 'ORD-7401', date: '2026-05-20', amount: 1228, method: 'Card', status: 'Completed' },
  { id: 'TXN-9102', orderId: 'ORD-7402', date: '2026-05-21', amount: 199, method: 'UPI', status: 'Pending' },
  { id: 'TXN-9103', orderId: 'ORD-7403', date: '2026-05-22', amount: 849, method: 'Wallet', status: 'Completed' },
  { id: 'TXN-9104', orderId: 'ORD-7404', date: '2026-05-23', amount: 129, method: 'Net Banking', status: 'Failed' }
];
